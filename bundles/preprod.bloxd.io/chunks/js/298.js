/*! For license information please see teh2lt.298.44bc2cca.chunk.js.LICENSE.txt */
export const id = 298;
export const ids = [298];
export const modules = {
  42732: (VV, GV, FV) => {
    function kV() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function iV(VV) {
      return VV instanceof Uint8Array && (!kV() || !Buffer.isBuffer(VV))
    }

    function lV(VV) {
      return VV instanceof ArrayBuffer
    }

    function fV(VV) {
      return !!kV() && Buffer.isBuffer(VV)
    }
    var KV = FV(42735).b,
      yV = FV(42740).e,
      IV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    GV.b = function(VV) {
      if (!iV(VV) && !lV(VV) && !fV(VV)) throw new TypeError(IV);
      var GV = !1,
        FV = !1;
      iV(VV) ? GV = !0 : lV(VV) && (FV = !0, VV = new Uint8Array(VV));
      var kV, KV, dV, XV = new yV(VV),
        MV = XV.maxCompressedLength();
      if (GV ? (kV = new Uint8Array(MV), dV = XV.compressToBuffer(kV)) : FV ? (kV = new ArrayBuffer(MV), KV = new Uint8Array(kV), dV = XV.compressToBuffer(KV)) : (kV = Buffer.alloc(MV), dV = XV.compressToBuffer(kV)), !kV.slice) {
        var LV = new Uint8Array(Array.prototype.slice.call(kV, 0, dV));
        if (GV) return LV;
        if (FV) return LV.buffer;
        throw new Error("Not implemented")
      }
      return kV.slice(0, dV)
    }
  },
  42740: (VV, GV) => {
    var FV = new Array(15);

    function kV(VV, GV) {
      return 506832829 * VV >>> GV
    }

    function iV(VV, GV) {
      return VV[GV] + (VV[GV + 1] << 8) + (VV[GV + 2] << 16) + (VV[GV + 3] << 24)
    }

    function lV(VV, GV, FV) {
      return VV[GV] === VV[FV] && VV[GV + 1] === VV[FV + 1] && VV[GV + 2] === VV[FV + 2] && VV[GV + 3] === VV[FV + 3]
    }

    function fV(VV, GV, FV, kV, iV) {
      return FV <= 60 ? (kV[iV] = FV - 1 << 2, iV += 1) : FV < 256 ? (kV[iV] = 240, kV[iV + 1] = FV - 1, iV += 2) : (kV[iV] = 244, kV[iV + 1] = FV - 1 & 255, kV[iV + 2] = FV - 1 >>> 8, iV += 3),
        function(VV, GV, FV, kV, iV) {
          var lV;
          for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
        }(VV, GV, kV, iV, FV), iV + FV
    }

    function KV(VV, GV, FV, kV) {
      return kV < 12 && FV < 2048 ? (VV[GV] = 1 + (kV - 4 << 2) + (FV >>> 8 << 5), VV[GV + 1] = 255 & FV, GV + 2) : (VV[GV] = 2 + (kV - 1 << 2), VV[GV + 1] = 255 & FV, VV[GV + 2] = FV >>> 8, GV + 3)
    }

    function yV(VV, GV, FV, kV) {
      for (; kV >= 68;) GV = KV(VV, GV, FV, 64), kV -= 64;
      return kV > 64 && (GV = KV(VV, GV, FV, 60), kV -= 60), KV(VV, GV, FV, kV)
    }

    function IV(VV, GV, KV, IV, dV) {
      for (var XV = 1; 1 << XV <= KV && XV <= 14;) XV += 1;
      var MV = 32 - (XV -= 1);
      "undefined" === typeof FV[XV] && (FV[XV] = new Uint16Array(1 << XV));
      var LV, jV = FV[XV];
      for (LV = 0; LV < jV.length; LV++) jV[LV] = 0;
      var RV, eV, gV, YV, wV, oV, OV, tV, qV, AV, TV = GV + KV,
        cV = GV,
        pV = GV,
        aV = !0;
      if (KV >= 15)
        for (RV = TV - 15, gV = kV(iV(VV, GV += 1), MV); aV;) {
          oV = 32, YV = GV;
          do {
            if (eV = gV, OV = oV >>> 5, oV += 1, YV = (GV = YV) + OV, GV > RV) {
              aV = !1;
              break
            }
            gV = kV(iV(VV, YV), MV), wV = cV + jV[eV], jV[eV] = GV - cV
          } while (!lV(VV, GV, wV));
          if (!aV) break;
          dV = fV(VV, pV, GV - pV, IV, dV);
          do {
            for (tV = GV, qV = 4; GV + qV < TV && VV[GV + qV] === VV[wV + qV];) qV += 1;
            if (GV += qV, dV = yV(IV, dV, tV - wV, qV), pV = GV, GV >= RV) {
              aV = !1;
              break
            }
            jV[kV(iV(VV, GV - 1), MV)] = GV - 1 - cV, wV = cV + jV[AV = kV(iV(VV, GV), MV)], jV[AV] = GV - cV
          } while (lV(VV, GV, wV));
          if (!aV) break;
          gV = kV(iV(VV, GV += 1), MV)
        }
      return pV < TV && (dV = fV(VV, pV, TV - pV, IV, dV)), dV
    }

    function dV(VV) {
      this.array = VV
    }
    dV.prototype.maxCompressedLength = function() {
      var VV = this.array.length;
      return 32 + VV + Math.floor(VV / 6)
    }, dV.prototype.compressToBuffer = function(VV) {
      var GV, FV = this.array,
        kV = FV.length,
        iV = 0,
        lV = 0;
      for (lV = function(VV, GV, FV) {
          do {
            GV[FV] = 127 & VV, (VV >>>= 7) > 0 && (GV[FV] += 128), FV += 1
          } while (VV > 0);
          return FV
        }(kV, VV, lV); iV < kV;) lV = IV(FV, iV, GV = Math.min(kV - iV, 65536), VV, lV), iV += GV;
      return lV
    }, GV.e = dV
  },
  42735: (VV, GV) => {
    var FV = [0, 255, 65535, 16777215, 4294967295];

    function kV(VV, GV, FV, kV, iV) {
      var lV;
      for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
    }

    function iV(VV, GV, FV, kV) {
      var iV;
      for (iV = 0; iV < kV; iV++) VV[GV + iV] = VV[GV - FV + iV]
    }

    function lV(VV) {
      this.array = VV, this.pos = 0
    }
    lV.prototype.readUncompressedLength = function() {
      for (var VV, GV, FV = 0, kV = 0; kV < 32 && this.pos < this.array.length;) {
        if (VV = this.array[this.pos], this.pos += 1, (GV = 127 & VV) << kV >>> kV !== GV) return -1;
        if (FV |= GV << kV, VV < 128) return FV;
        kV += 7
      }
      return -1
    }, lV.prototype.uncompressToBuffer = function(VV) {
      for (var GV, lV, fV, KV, yV = this.array, IV = yV.length, dV = this.pos, XV = 0; dV < yV.length;)
        if (GV = yV[dV], dV += 1, 0 === (3 & GV)) {
          if ((lV = 1 + (GV >>> 2)) > 60) {
            if (dV + 3 >= IV) return !1;
            fV = lV - 60, lV = 1 + ((lV = yV[dV] + (yV[dV + 1] << 8) + (yV[dV + 2] << 16) + (yV[dV + 3] << 24)) & FV[fV]), dV += fV
          }
          if (dV + lV > IV) return !1;
          kV(yV, dV, VV, XV, lV), dV += lV, XV += lV
        } else {
          switch (3 & GV) {
            case 1:
              lV = 4 + (GV >>> 2 & 7), KV = yV[dV] + (GV >>> 5 << 8), dV += 1;
              break;
            case 2:
              if (dV + 1 >= IV) return !1;
              lV = 1 + (GV >>> 2), KV = yV[dV] + (yV[dV + 1] << 8), dV += 2;
              break;
            case 3:
              if (dV + 3 >= IV) return !1;
              lV = 1 + (GV >>> 2), KV = yV[dV] + (yV[dV + 1] << 8) + (yV[dV + 2] << 16) + (yV[dV + 3] << 24), dV += 4
          }
          if (0 === KV || KV > XV) return !1;
          iV(VV, XV, KV, lV), XV += lV
        } return !0
    }, GV.b = lV
  },
  41449: VV => {
    VV.exports = function(VV, GV, FV, kV) {
      var iV = self || window;
      try {
        try {
          var lV;
          try {
            lV = new iV.Blob([VV])
          } catch (IV) {
            (lV = new(iV.BlobBuilder || iV.WebKitBlobBuilder || iV.MozBlobBuilder || iV.MSBlobBuilder)).append(VV), lV = lV.getBlob()
          }
          var fV = iV.URL || iV.webkitURL,
            KV = fV.createObjectURL(lV),
            yV = new iV[GV](KV, FV);
          return fV.revokeObjectURL(KV), yV
        } catch (IV) {
          return new iV[GV]("data:application/javascript,".concat(encodeURIComponent(VV)), FV)
        }
      } catch (IV) {
        if (!kV) throw Error("Inline worker is not supported");
        return new iV[GV](kV, FV)
      }
    }
  },
  42896: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => iV,
      d: () => IV,
      g: () => LV,
      j: () => fV,
      m: () => jV
    });
    var kV = FV(42903);
    const iV = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      lV = [-1, 1, 2, 3, 4, 5, 6, 8],
      fV = VV => {
        if (!VV || VV.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const GV = new kV.c(VV),
          FV = KV(GV),
          {
            frequencyIndex: iV,
            sampleRate: fV
          } = yV(GV),
          IV = GV.readBits(4);
        let dV = null;
        IV >= 1 && IV <= 7 && (dV = lV[IV]);
        let XV = FV,
          MV = !1,
          LV = fV;
        if (5 === FV || 29 === FV) MV = 29 === FV, LV = yV(GV).sampleRate, XV = KV(GV), 22 === XV && GV.skipBits(4);
        else
          for (; GV.getBitsLeft() > 15;) {
            const VV = GV.pos;
            if (695 === GV.readBits(11)) {
              5 === KV(GV) && GV.readBits(1) && (LV = yV(GV).sampleRate, GV.getBitsLeft() > 11 && 1352 === GV.readBits(11) && (MV = !!GV.readBits(1)));
              break
            }
            GV.pos = VV + 1
          }
        return null !== dV && dV > 1 && (MV = !1), {
          objectType: FV,
          coreObjectType: XV,
          frequencyIndex: iV,
          channelConfiguration: IV,
          outputSampleRate: LV,
          outputNumberOfChannels: MV && 1 === dV ? 2 : dV
        }
      },
      KV = VV => {
        const GV = VV.readBits(5);
        return 31 === GV ? 32 + VV.readBits(6) : GV
      },
      yV = VV => {
        const GV = VV.readBits(4);
        return 15 === GV ? {
          frequencyIndex: GV,
          sampleRate: VV.readBits(24)
        } : {
          frequencyIndex: GV,
          sampleRate: GV < iV.length ? iV[GV] : null
        }
      },
      IV = VV => {
        const GV = 5 === VV.objectType || 29 === VV.objectType,
          FV = 29 === VV.objectType,
          iV = GV ? VV.outputSampleRate / 2 : VV.outputSampleRate,
          fV = FV ? 1 : VV.outputNumberOfChannels,
          KV = lV.indexOf(fV);
        if (-1 === KV) throw new TypeError(`Unsupported number of channels: ${VV.outputNumberOfChannels}`);
        let yV = 16;
        VV.objectType >= 32 && (yV += 6), 15 === MV(iV) && (yV += 24), GV && (yV += 9, 15 === MV(VV.outputSampleRate) && (yV += 24));
        const IV = Math.ceil(yV / 8),
          LV = new Uint8Array(IV),
          jV = new kV.c(LV);
        return dV(jV, VV.objectType), XV(jV, iV), jV.writeBits(4, KV), GV && (XV(jV, VV.outputSampleRate), dV(jV, 2)), jV.writeBits(3, 0), LV
      },
      dV = (VV, GV) => {
        GV < 32 ? VV.writeBits(5, GV) : (VV.writeBits(5, 31), VV.writeBits(6, GV - 32))
      },
      XV = (VV, GV) => {
        const FV = MV(GV);
        VV.writeBits(4, FV), 15 === FV && VV.writeBits(24, GV)
      },
      MV = VV => {
        const GV = iV.indexOf(VV);
        return -1 === GV ? 15 : GV
      },
      LV = VV => {
        const GV = new Uint8Array(7),
          FV = new kV.c(GV),
          {
            coreObjectType: iV,
            frequencyIndex: lV,
            channelConfiguration: fV
          } = VV,
          KV = iV - 1;
        return FV.writeBits(12, 4095), FV.writeBits(1, 0), FV.writeBits(2, 0), FV.writeBits(1, 1), FV.writeBits(2, KV), FV.writeBits(4, lV), FV.writeBits(1, 0), FV.writeBits(3, fV), FV.writeBits(1, 0), FV.writeBits(1, 0), FV.writeBits(1, 0), FV.writeBits(1, 0), FV.skipBits(13), FV.writeBits(11, 2047), FV.writeBits(2, 0), {
          header: GV,
          bitstream: FV
        }
      },
      jV = (VV, GV) => {
        VV.pos = 30, VV.writeBits(13, GV)
      }
  },
  42903: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    class kV {
      constructor(VV) {
        this.bytes = VV, this.pos = 0
      }
      seekToByte(VV) {
        this.pos = 8 * VV
      }
      readBit() {
        const VV = Math.floor(this.pos / 8),
          GV = this.bytes[VV] ?? 0,
          FV = 7 - (7 & this.pos),
          kV = (GV & 1 << FV) >> FV;
        return this.pos++, kV
      }
      readBits(VV) {
        if (1 === VV) return this.readBit();
        let GV = 0;
        for (let FV = 0; FV < VV; FV++) GV <<= 1, GV |= this.readBit();
        return GV
      }
      writeBits(VV, GV) {
        const FV = this.pos + VV;
        for (let kV = this.pos; kV < FV; kV++) {
          const VV = Math.floor(kV / 8);
          let iV = this.bytes[VV];
          const lV = 7 - (7 & kV);
          iV &= ~(1 << lV), iV |= (GV & 1 << FV - kV - 1) >> FV - kV - 1 << lV, this.bytes[VV] = iV
        }
        this.pos = FV
      }
      copyBits(VV, GV) {
        let FV = 0;
        for (; FV < VV - 7; FV += 8) this.writeBits(8, GV.readBits(8));
        const kV = VV - FV;
        kV > 0 && this.writeBits(kV, GV.readBits(kV))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const VV = this.pos / 8,
          GV = this.bytes[VV] ?? 0;
        return this.pos += 8, GV
      }
      skipBits(VV) {
        this.pos += VV
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const VV = new kV(this.bytes);
        return VV.pos = this.pos, VV
      }
    }
  },
  42915: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => QV,
      f: () => yV,
      g: () => VG,
      i: () => zV,
      m: () => IV,
      n: () => PV,
      o: () => jG,
      r: () => gV,
      t: () => YV,
      v: () => bV,
      y: () => OV,
      C: () => uV,
      D: () => NV,
      K: () => SV,
      H: () => wV,
      M: () => pV,
      P: () => jV,
      T: () => cV,
      U: () => WV,
      Y: () => MV,
      $: () => LV,
      ab: () => hV,
      db: () => XG,
      fb: () => FG,
      hb: () => sV,
      ib: () => HV,
      mb: () => xV,
      pb: () => oV,
      sb: () => EV
    });
    var kV = FV(42912),
      iV = FV(42876),
      lV = FV(42921);
    const fV = [48e3, 44100, 32e3],
      KV = [24e3, 22050, 16e3];
    var yV, IV, dV = FV(42903),
      XV = FV(42928);
    ! function(VV) {
      VV[VV.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", VV[VV.SLICE_DPA = 2] = "SLICE_DPA", VV[VV.SLICE_DPB = 3] = "SLICE_DPB", VV[VV.SLICE_DPC = 4] = "SLICE_DPC", VV[VV.IDR = 5] = "IDR", VV[VV.SEI = 6] = "SEI", VV[VV.SPS = 7] = "SPS", VV[VV.PPS = 8] = "PPS", VV[VV.AUD = 9] = "AUD", VV[VV.SPS_EXT = 13] = "SPS_EXT"
    }(yV || (yV = {})),
    function(VV) {
      VV[VV.RASL_N = 8] = "RASL_N", VV[VV.RASL_R = 9] = "RASL_R", VV[VV.BLA_W_LP = 16] = "BLA_W_LP", VV[VV.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", VV[VV.VPS_NUT = 32] = "VPS_NUT", VV[VV.SPS_NUT = 33] = "SPS_NUT", VV[VV.PPS_NUT = 34] = "PPS_NUT", VV[VV.AUD_NUT = 35] = "AUD_NUT", VV[VV.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", VV[VV.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(IV || (IV = {}));
    const MV = function*(VV) {
        let GV = 0,
          FV = -1;
        for (; GV < VV.length - 2;) {
          const kV = VV.indexOf(0, GV);
          if (-1 === kV || kV >= VV.length - 2) break;
          GV = kV;
          let iV = 0;
          GV + 3 < VV.length && 0 === VV[GV + 1] && 0 === VV[GV + 2] && 1 === VV[GV + 3] ? iV = 4 : 0 === VV[GV + 1] && 1 === VV[GV + 2] && (iV = 3), 0 !== iV ? (-1 !== FV && GV > FV && (yield {
            offset: FV,
            length: GV - FV
          }), FV = GV + iV, GV = FV) : GV++
        } - 1 !== FV && FV < VV.length && (yield {
          offset: FV,
          length: VV.length - FV
        })
      },
      LV = function*(VV, GV) {
        let FV = 0;
        const kV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
        for (; FV + GV <= VV.length;) {
          let VV;
          1 === GV ? VV = kV.getUint8(FV) : 2 === GV ? VV = kV.getUint16(FV, !1) : 3 === GV ? VV = (0, iV.rb)(kV, FV, !1) : ((0, iV.N)(4 === GV), VV = kV.getUint32(FV, !1)), FV += GV, yield {
            offset: FV,
            length: VV
          }, FV += VV
        }
      },
      jV = VV => 31 & VV,
      RV = VV => {
        const GV = [],
          FV = VV.length;
        for (let kV = 0; kV < FV; kV++) kV + 2 < FV && 0 === VV[kV] && 0 === VV[kV + 1] && 3 === VV[kV + 2] ? (GV.push(0, 0), kV += 2) : GV.push(VV[kV]);
        return new Uint8Array(GV)
      },
      eV = new Uint8Array([0, 0, 0, 1]),
      gV = VV => {
        const GV = VV.reduce(((VV, GV) => VV + eV.byteLength + GV.byteLength), 0),
          FV = new Uint8Array(GV);
        let kV = 0;
        for (const iV of VV) FV.set(eV, kV), kV += eV.byteLength, FV.set(iV, kV), kV += iV.byteLength;
        return FV
      },
      YV = (VV, GV) => {
        const FV = VV.reduce(((VV, FV) => VV + GV + FV.byteLength), 0),
          kV = new Uint8Array(FV);
        let lV = 0;
        for (const fV of VV) {
          const VV = new DataView(kV.buffer, kV.byteOffset, kV.byteLength);
          switch (GV) {
            case 1:
              VV.setUint8(lV, fV.byteLength);
              break;
            case 2:
              VV.setUint16(lV, fV.byteLength, !1);
              break;
            case 3:
              (0, iV.Yc)(VV, lV, fV.byteLength, !1);
              break;
            case 4:
              VV.setUint32(lV, fV.byteLength, !1)
          }
          lV += GV, kV.set(fV, lV), lV += fV.byteLength
        }
        return kV
      },
      wV = VV => {
        try {
          const GV = [],
            FV = [],
            kV = [];
          for (const iV of MV(VV)) {
            const lV = VV.subarray(iV.offset, iV.offset + iV.length),
              fV = jV(lV[0]);
            fV === yV.SPS ? GV.push(lV) : fV === yV.PPS ? FV.push(lV) : fV === yV.SPS_EXT && kV.push(lV)
          }
          if (0 === GV.length) return null;
          if (0 === FV.length) return null;
          const lV = GV[0],
            fV = qV(lV);
          (0, iV.N)(null !== fV);
          const KV = 100 === fV.profileIdc || 110 === fV.profileIdc || 122 === fV.profileIdc || 144 === fV.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: fV.profileIdc,
            profileCompatibility: fV.constraintFlags,
            avcLevelIndication: fV.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: GV,
            pictureParameterSets: FV,
            chromaFormat: KV ? fV.chromaFormatIdc : null,
            bitDepthLumaMinus8: KV ? fV.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: KV ? fV.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: KV ? kV : null
          }
        } catch (GV) {
          return lV.e._error("Error building AVC Decoder Configuration Record:", GV), null
        }
      },
      oV = VV => {
        const GV = [];
        GV.push(VV.configurationVersion), GV.push(VV.avcProfileIndication), GV.push(VV.profileCompatibility), GV.push(VV.avcLevelIndication), GV.push(252 | 3 & VV.lengthSizeMinusOne), GV.push(224 | 31 & VV.sequenceParameterSets.length);
        for (const FV of VV.sequenceParameterSets) {
          const VV = FV.byteLength;
          GV.push(VV >> 8), GV.push(255 & VV);
          for (let kV = 0; kV < VV; kV++) GV.push(FV[kV])
        }
        GV.push(VV.pictureParameterSets.length);
        for (const FV of VV.pictureParameterSets) {
          const VV = FV.byteLength;
          GV.push(VV >> 8), GV.push(255 & VV);
          for (let kV = 0; kV < VV; kV++) GV.push(FV[kV])
        }
        if ((100 === VV.avcProfileIndication || 110 === VV.avcProfileIndication || 122 === VV.avcProfileIndication || 144 === VV.avcProfileIndication) && null !== VV.chromaFormat) {
          (0, iV.N)(null !== VV.bitDepthLumaMinus8), (0, iV.N)(null !== VV.bitDepthChromaMinus8), (0, iV.N)(null !== VV.sequenceParameterSetExt), GV.push(252 | 3 & VV.chromaFormat), GV.push(248 | 7 & VV.bitDepthLumaMinus8), GV.push(248 | 7 & VV.bitDepthChromaMinus8), GV.push(VV.sequenceParameterSetExt.length);
          for (const FV of VV.sequenceParameterSetExt) {
            const VV = FV.byteLength;
            GV.push(VV >> 8), GV.push(255 & VV);
            for (let kV = 0; kV < VV; kV++) GV.push(FV[kV])
          }
        }
        return new Uint8Array(GV)
      },
      OV = VV => {
        try {
          const GV = (0, iV.id)(VV);
          let FV = 0;
          const kV = GV.getUint8(FV++),
            lV = GV.getUint8(FV++),
            fV = GV.getUint8(FV++),
            KV = GV.getUint8(FV++),
            yV = 3 & GV.getUint8(FV++),
            IV = 31 & GV.getUint8(FV++),
            dV = [];
          for (let iV = 0; iV < IV; iV++) {
            const kV = GV.getUint16(FV, !1);
            FV += 2, dV.push(VV.subarray(FV, FV + kV)), FV += kV
          }
          const XV = GV.getUint8(FV++),
            MV = [];
          for (let iV = 0; iV < XV; iV++) {
            const kV = GV.getUint16(FV, !1);
            FV += 2, MV.push(VV.subarray(FV, FV + kV)), FV += kV
          }
          const LV = {
            configurationVersion: kV,
            avcProfileIndication: lV,
            profileCompatibility: fV,
            avcLevelIndication: KV,
            lengthSizeMinusOne: yV,
            sequenceParameterSets: dV,
            pictureParameterSets: MV,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === lV || 110 === lV || 122 === lV || 144 === lV) && FV + 4 <= VV.length) {
            const kV = 3 & GV.getUint8(FV++),
              iV = 7 & GV.getUint8(FV++),
              lV = 7 & GV.getUint8(FV++),
              fV = GV.getUint8(FV++);
            LV.chromaFormat = kV, LV.bitDepthLumaMinus8 = iV, LV.bitDepthChromaMinus8 = lV;
            const KV = [];
            for (let yV = 0; yV < fV; yV++) {
              const kV = GV.getUint16(FV, !1);
              FV += 2, KV.push(VV.subarray(FV, FV + kV)), FV += kV
            }
            LV.sequenceParameterSetExt = KV
          }
          return LV
        } catch (GV) {
          return lV.e._error("Error deserializing AVC Decoder Configuration Record:", GV), null
        }
      },
      tV = {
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
      qV = VV => {
        try {
          const GV = RV(VV),
            FV = new dV.c(GV);
          FV.skipBits(1), FV.skipBits(2);
          if (7 !== FV.readBits(5)) return null;
          const lV = FV.readAlignedByte(),
            fV = FV.readAlignedByte(),
            KV = FV.readAlignedByte();
          (0, iV.zc)(FV);
          let yV = 1,
            IV = 0,
            XV = 0,
            MV = 0;
          if (100 === lV || 110 === lV || 122 === lV || 244 === lV || 44 === lV || 83 === lV || 86 === lV || 118 === lV || 128 === lV) {
            yV = (0, iV.zc)(FV), 3 === yV && (MV = FV.readBits(1)), IV = (0, iV.zc)(FV), XV = (0, iV.zc)(FV), FV.skipBits(1);
            if (FV.readBits(1))
              for (let VV = 0; VV < (3 !== yV ? 8 : 12); VV++) {
                if (FV.readBits(1)) {
                  const GV = VV < 6 ? 16 : 64;
                  let kV = 8,
                    lV = 8;
                  for (let VV = 0; VV < GV; VV++) {
                    if (0 !== lV) {
                      lV = (kV + (0, iV.Cc)(FV) + 256) % 256
                    }
                    kV = 0 === lV ? kV : lV
                  }
                }
              }
          }(0, iV.zc)(FV);
          const LV = (0, iV.zc)(FV);
          if (0 === LV)(0, iV.zc)(FV);
          else if (1 === LV) {
            FV.skipBits(1), (0, iV.Cc)(FV), (0, iV.Cc)(FV);
            const VV = (0, iV.zc)(FV);
            for (let GV = 0; GV < VV; GV++)(0, iV.Cc)(FV)
          }(0, iV.zc)(FV), FV.skipBits(1);
          const jV = (0, iV.zc)(FV),
            eV = (0, iV.zc)(FV),
            gV = 16 * (jV + 1),
            YV = 16 * (eV + 1);
          let wV = gV,
            oV = YV;
          const OV = FV.readBits(1);
          OV || FV.skipBits(1), FV.skipBits(1);
          if (FV.readBits(1)) {
            const VV = (0, iV.zc)(FV),
              GV = (0, iV.zc)(FV),
              kV = (0, iV.zc)(FV),
              lV = (0, iV.zc)(FV);
            let fV, KV;
            if (0 === (0 === MV ? yV : 0)) fV = 1, KV = 2 - OV;
            else {
              fV = 3 === yV ? 1 : 2, KV = (1 === yV ? 2 : 1) * (2 - OV)
            }
            wV -= fV * (VV + GV), oV -= KV * (kV + lV)
          }
          let qV = 2,
            TV = 2,
            cV = 2,
            pV = 0,
            aV = {
              num: 1,
              den: 1
            },
            BV = null,
            mV = null,
            DV = null,
            CV = null;
          const UV = FV.pos;
          if (FV.readBits(1)) {
            if (FV.readBits(1)) {
              const VV = FV.readBits(8);
              if (255 === VV) aV = {
                num: FV.readBits(16),
                den: FV.readBits(16)
              };
              else {
                const GV = tV[VV];
                GV && (aV = GV)
              }
            }
            FV.readBits(1) && FV.skipBits(1);
            if (FV.readBits(1)) {
              FV.skipBits(3), pV = FV.readBits(1);
              FV.readBits(1) && (qV = FV.readBits(8), TV = FV.readBits(8), cV = FV.readBits(8))
            }
            FV.readBits(1) && ((0, iV.zc)(FV), (0, iV.zc)(FV));
            FV.readBits(1) && (FV.skipBits(32), FV.skipBits(32), FV.skipBits(1));
            const VV = FV.readBits(1);
            VV && AV(FV);
            const GV = FV.readBits(1);
            GV && AV(FV), (VV || GV) && FV.skipBits(1), FV.skipBits(1), DV = FV.pos, CV = FV.readBits(1), CV && (FV.skipBits(1), (0, iV.zc)(FV), (0, iV.zc)(FV), (0, iV.zc)(FV), (0, iV.zc)(FV), BV = (0, iV.zc)(FV), mV = (0, iV.zc)(FV))
          }
          if (null === BV) {
            (0, iV.N)(null === mV);
            if (44 !== lV && 86 !== lV && 100 !== lV && 110 !== lV && 122 !== lV && 244 !== lV || !(16 & fV)) {
              const VV = jV + 1,
                GV = (2 - OV) * (eV + 1),
                FV = kV.g.find((VV => VV.level >= KV)) ?? (0, iV.cc)(kV.g),
                lV = Math.min(Math.floor(FV.maxDpbMbs / (VV * GV)), 16);
              BV = lV, mV = lV
            } else BV = 0, mV = 0
          }
          return (0, iV.N)(null !== mV), {
            emulationUnpreventedBytes: GV,
            profileIdc: lV,
            constraintFlags: fV,
            levelIdc: KV,
            frameMbsOnlyFlag: OV,
            chromaFormatIdc: yV,
            bitDepthLumaMinus8: IV,
            bitDepthChromaMinus8: XV,
            codedWidth: gV,
            codedHeight: YV,
            displayWidth: wV,
            displayHeight: oV,
            pixelAspectRatio: aV,
            colourPrimaries: qV,
            matrixCoefficients: cV,
            transferCharacteristics: TV,
            fullRangeFlag: pV,
            numReorderFrames: BV,
            maxDecFrameBuffering: mV,
            vuiParametersFlagBitOffset: UV,
            bitstreamRestrictionFlagBitOffset: DV,
            bitstreamRestrictionFlag: CV
          }
        } catch (GV) {
          return lV.e._error("Error parsing AVC SPS:", GV), null
        }
      },
      AV = VV => {
        const GV = (0, iV.zc)(VV);
        VV.skipBits(4), VV.skipBits(4);
        for (let FV = 0; FV <= GV; FV++)(0, iV.zc)(VV), (0, iV.zc)(VV), VV.skipBits(1);
        VV.skipBits(5), VV.skipBits(5), VV.skipBits(5), VV.skipBits(5)
      },
      TV = (VV, GV) => {
        if (GV.description) {
          const FV = 3 & (0, iV.ld)(GV.description)[21];
          return LV(VV, FV + 1)
        }
        return MV(VV)
      },
      cV = VV => VV >> 1 & 63,
      pV = VV => {
        try {
          const GV = [],
            FV = [],
            kV = [],
            fV = [];
          for (const iV of MV(VV)) {
            const lV = VV.subarray(iV.offset, iV.offset + iV.length),
              KV = cV(lV[0]);
            KV === IV.VPS_NUT ? GV.push(lV) : KV === IV.SPS_NUT ? FV.push(lV) : KV === IV.PPS_NUT ? kV.push(lV) : KV !== IV.PREFIX_SEI_NUT && KV !== IV.SUFFIX_SEI_NUT || fV.push(lV)
          }
          if (0 === FV.length || 0 === kV.length) return null;
          const KV = (VV => {
            try {
              const GV = new dV.c(RV(VV));
              GV.skipBits(16), GV.readBits(4);
              const FV = GV.readBits(3),
                kV = GV.readBits(1),
                {
                  general_profile_space: lV,
                  general_tier_flag: fV,
                  general_profile_idc: KV,
                  general_profile_compatibility_flags: yV,
                  general_constraint_indicator_flags: IV,
                  general_level_idc: XV
                } = aV(GV, FV);
              (0, iV.zc)(GV);
              const MV = (0, iV.zc)(GV);
              let LV = 0;
              3 === MV && (LV = GV.readBits(1));
              const jV = (0, iV.zc)(GV),
                eV = (0, iV.zc)(GV);
              let gV = jV,
                YV = eV;
              if (GV.readBits(1)) {
                const VV = (0, iV.zc)(GV),
                  FV = (0, iV.zc)(GV),
                  kV = (0, iV.zc)(GV),
                  lV = (0, iV.zc)(GV);
                let fV = 1,
                  KV = 1;
                const yV = 0 === LV ? MV : 0;
                1 === yV ? (fV = 2, KV = 2) : 2 === yV && (fV = 2, KV = 1), gV -= (VV + FV) * fV, YV -= (kV + lV) * KV
              }
              const wV = (0, iV.zc)(GV),
                oV = (0, iV.zc)(GV);
              (0, iV.zc)(GV);
              const OV = GV.readBits(1);
              let tV = 0;
              for (let VV = OV ? 0 : FV; VV <= FV; VV++)(0, iV.zc)(GV), tV = (0, iV.zc)(GV), (0, iV.zc)(GV);
              (0, iV.zc)(GV), (0, iV.zc)(GV), (0, iV.zc)(GV), (0, iV.zc)(GV), (0, iV.zc)(GV), (0, iV.zc)(GV), GV.readBits(1) && GV.readBits(1) && BV(GV), GV.skipBits(1), GV.skipBits(1), GV.readBits(1) && (GV.skipBits(4), GV.skipBits(4), (0, iV.zc)(GV), (0, iV.zc)(GV), GV.skipBits(1));
              const qV = (0, iV.zc)(GV);
              if (mV(GV, qV), GV.readBits(1)) {
                const VV = (0, iV.zc)(GV);
                for (let FV = 0; FV < VV; FV++)(0, iV.zc)(GV), GV.skipBits(1)
              }
              GV.skipBits(1), GV.skipBits(1);
              let AV = 2,
                TV = 2,
                cV = 2,
                pV = 0,
                DV = 0,
                UV = {
                  num: 1,
                  den: 1
                };
              if (GV.readBits(1)) {
                const VV = CV(GV, FV);
                UV = VV.pixelAspectRatio, AV = VV.colourPrimaries, TV = VV.transferCharacteristics, cV = VV.matrixCoefficients, pV = VV.fullRangeFlag, DV = VV.minSpatialSegmentationIdc
              }
              return {
                displayWidth: gV,
                displayHeight: YV,
                pixelAspectRatio: UV,
                colourPrimaries: AV,
                transferCharacteristics: TV,
                matrixCoefficients: cV,
                fullRangeFlag: pV,
                maxDecFrameBuffering: tV + 1,
                spsMaxSubLayersMinus1: FV,
                spsTemporalIdNestingFlag: kV,
                generalProfileSpace: lV,
                generalTierFlag: fV,
                generalProfileIdc: KV,
                generalProfileCompatibilityFlags: yV,
                generalConstraintIndicatorFlags: IV,
                generalLevelIdc: XV,
                chromaFormatIdc: MV,
                bitDepthLumaMinus8: wV,
                bitDepthChromaMinus8: oV,
                minSpatialSegmentationIdc: DV
              }
            } catch (GV) {
              return lV.e._error("Error parsing HEVC SPS:", GV), null
            }
          })(FV[0]);
          if (!KV) return null;
          let yV = 0;
          if (kV.length > 0) {
            const VV = kV[0],
              GV = new dV.c(RV(VV));
            GV.skipBits(16), (0, iV.zc)(GV), (0, iV.zc)(GV), GV.skipBits(1), GV.skipBits(1), GV.skipBits(3), GV.skipBits(1), GV.skipBits(1), (0, iV.zc)(GV), (0, iV.zc)(GV), (0, iV.Cc)(GV), GV.skipBits(1), GV.skipBits(1), GV.readBits(1) && (0, iV.zc)(GV), (0, iV.Cc)(GV), (0, iV.Cc)(GV), GV.skipBits(1), GV.skipBits(1), GV.skipBits(1), GV.skipBits(1);
            const FV = GV.readBits(1),
              lV = GV.readBits(1);
            yV = FV || lV ? FV && !lV ? 2 : !FV && lV ? 3 : 0 : 0
          }
          const XV = [...GV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: IV.VPS_NUT,
            nalUnits: GV
          }] : [], ...FV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: IV.SPS_NUT,
            nalUnits: FV
          }] : [], ...kV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: IV.PPS_NUT,
            nalUnits: kV
          }] : [], ...fV.length ? [{
            arrayCompleteness: 1,
            nalUnitType: cV(fV[0][0]),
            nalUnits: fV
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: KV.generalProfileSpace,
            generalTierFlag: KV.generalTierFlag,
            generalProfileIdc: KV.generalProfileIdc,
            generalProfileCompatibilityFlags: KV.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: KV.generalConstraintIndicatorFlags,
            generalLevelIdc: KV.generalLevelIdc,
            minSpatialSegmentationIdc: KV.minSpatialSegmentationIdc,
            parallelismType: yV,
            chromaFormatIdc: KV.chromaFormatIdc,
            bitDepthLumaMinus8: KV.bitDepthLumaMinus8,
            bitDepthChromaMinus8: KV.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: KV.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: KV.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: XV
          }
        } catch (GV) {
          return lV.e._error("Error building HEVC Decoder Configuration Record:", GV), null
        }
      },
      aV = (VV, GV) => {
        const FV = VV.readBits(2),
          kV = VV.readBits(1),
          iV = VV.readBits(5);
        let lV = 0;
        for (let dV = 0; dV < 32; dV++) lV = lV << 1 | VV.readBits(1);
        const fV = new Uint8Array(6);
        for (let dV = 0; dV < 6; dV++) fV[dV] = VV.readBits(8);
        const KV = VV.readBits(8),
          yV = [],
          IV = [];
        for (let dV = 0; dV < GV; dV++) yV.push(VV.readBits(1)), IV.push(VV.readBits(1));
        if (GV > 0)
          for (let dV = GV; dV < 8; dV++) VV.skipBits(2);
        for (let dV = 0; dV < GV; dV++) yV[dV] && VV.skipBits(88), IV[dV] && VV.skipBits(8);
        return {
          general_profile_space: FV,
          general_tier_flag: kV,
          general_profile_idc: iV,
          general_profile_compatibility_flags: lV,
          general_constraint_indicator_flags: fV,
          general_level_idc: KV
        }
      },
      BV = VV => {
        for (let GV = 0; GV < 4; GV++)
          for (let FV = 0; FV < (3 === GV ? 2 : 6); FV++) {
            if (VV.readBits(1)) {
              const FV = Math.min(64, 1 << 4 + (GV << 1));
              GV > 1 && (0, iV.Cc)(VV);
              for (let GV = 0; GV < FV; GV++)(0, iV.Cc)(VV)
            } else(0, iV.zc)(VV)
          }
      },
      mV = (VV, GV) => {
        const FV = [];
        for (let kV = 0; kV < GV; kV++) FV[kV] = DV(VV, kV, GV, FV)
      },
      DV = (VV, GV, FV, kV) => {
        let lV = 0,
          fV = 0,
          KV = 0;
        if (0 !== GV && (fV = VV.readBits(1)), fV) {
          if (GV === FV) {
            KV = GV - ((0, iV.zc)(VV) + 1)
          } else KV = GV - 1;
          VV.readBits(1), (0, iV.zc)(VV);
          const fV = kV[KV] ?? 0;
          for (let GV = 0; GV <= fV; GV++) {
            VV.readBits(1) || VV.readBits(1)
          }
          lV = kV[KV]
        } else {
          const GV = (0, iV.zc)(VV),
            FV = (0, iV.zc)(VV);
          for (let kV = 0; kV < GV; kV++)(0, iV.zc)(VV), VV.readBits(1);
          for (let kV = 0; kV < FV; kV++)(0, iV.zc)(VV), VV.readBits(1);
          lV = GV + FV
        }
        return lV
      },
      CV = (VV, GV) => {
        let FV = 2,
          kV = 2,
          lV = 2,
          fV = 0,
          KV = 0,
          yV = {
            num: 1,
            den: 1
          };
        if (VV.readBits(1)) {
          const GV = VV.readBits(8);
          if (255 === GV) yV = {
            num: VV.readBits(16),
            den: VV.readBits(16)
          };
          else {
            const VV = tV[GV];
            VV && (yV = VV)
          }
        }
        return VV.readBits(1) && VV.readBits(1), VV.readBits(1) && (VV.readBits(3), fV = VV.readBits(1), VV.readBits(1) && (FV = VV.readBits(8), kV = VV.readBits(8), lV = VV.readBits(8))), VV.readBits(1) && ((0, iV.zc)(VV), (0, iV.zc)(VV)), VV.readBits(1), VV.readBits(1), VV.readBits(1), VV.readBits(1) && ((0, iV.zc)(VV), (0, iV.zc)(VV), (0, iV.zc)(VV), (0, iV.zc)(VV)), VV.readBits(1) && (VV.readBits(32), VV.readBits(32), VV.readBits(1) && (0, iV.zc)(VV), VV.readBits(1) && UV(VV, !0, GV)), VV.readBits(1) && (VV.readBits(1), VV.readBits(1), VV.readBits(1), KV = (0, iV.zc)(VV), (0, iV.zc)(VV), (0, iV.zc)(VV), (0, iV.zc)(VV), (0, iV.zc)(VV)), {
          pixelAspectRatio: yV,
          colourPrimaries: FV,
          transferCharacteristics: kV,
          matrixCoefficients: lV,
          fullRangeFlag: fV,
          minSpatialSegmentationIdc: KV
        }
      },
      UV = (VV, GV, FV) => {
        let kV = !1,
          lV = !1,
          fV = !1;
        GV && (kV = 1 === VV.readBits(1), lV = 1 === VV.readBits(1), (kV || lV) && (fV = 1 === VV.readBits(1), fV && (VV.readBits(8), VV.readBits(5), VV.readBits(1), VV.readBits(5)), VV.readBits(4), VV.readBits(4), fV && VV.readBits(4), VV.readBits(5), VV.readBits(5), VV.readBits(5)));
        for (let KV = 0; KV <= FV; KV++) {
          let GV = !0;
          1 === VV.readBits(1) || (GV = 1 === VV.readBits(1));
          let FV = !1;
          GV ? (0, iV.zc)(VV) : FV = 1 === VV.readBits(1);
          let KV = 1;
          if (!FV) {
            KV = (0, iV.zc)(VV) + 1
          }
          kV && JV(VV, KV, fV), lV && JV(VV, KV, fV)
        }
      },
      JV = (VV, GV, FV) => {
        for (let kV = 0; kV < GV; kV++)(0, iV.zc)(VV), (0, iV.zc)(VV), FV && ((0, iV.zc)(VV), (0, iV.zc)(VV)), VV.readBits(1)
      },
      EV = VV => {
        const GV = [];
        GV.push(VV.configurationVersion), GV.push((3 & VV.generalProfileSpace) << 6 | (1 & VV.generalTierFlag) << 5 | 31 & VV.generalProfileIdc), GV.push(VV.generalProfileCompatibilityFlags >>> 24 & 255), GV.push(VV.generalProfileCompatibilityFlags >>> 16 & 255), GV.push(VV.generalProfileCompatibilityFlags >>> 8 & 255), GV.push(255 & VV.generalProfileCompatibilityFlags), GV.push(...VV.generalConstraintIndicatorFlags), GV.push(255 & VV.generalLevelIdc), GV.push(240 | VV.minSpatialSegmentationIdc >> 8 & 15), GV.push(255 & VV.minSpatialSegmentationIdc), GV.push(252 | 3 & VV.parallelismType), GV.push(252 | 3 & VV.chromaFormatIdc), GV.push(248 | 7 & VV.bitDepthLumaMinus8), GV.push(248 | 7 & VV.bitDepthChromaMinus8), GV.push(VV.avgFrameRate >> 8 & 255), GV.push(255 & VV.avgFrameRate), GV.push((3 & VV.constantFrameRate) << 6 | (7 & VV.numTemporalLayers) << 3 | (1 & VV.temporalIdNested) << 2 | 3 & VV.lengthSizeMinusOne), GV.push(255 & VV.arrays.length);
        for (const FV of VV.arrays) {
          GV.push((1 & FV.arrayCompleteness) << 7 | 63 & FV.nalUnitType), GV.push(FV.nalUnits.length >> 8 & 255), GV.push(255 & FV.nalUnits.length);
          for (const VV of FV.nalUnits) {
            GV.push(VV.length >> 8 & 255), GV.push(255 & VV.length);
            for (let FV = 0; FV < VV.length; FV++) GV.push(VV[FV])
          }
        }
        return new Uint8Array(GV)
      },
      uV = VV => {
        try {
          const GV = (0, iV.id)(VV);
          let FV = 0;
          const kV = GV.getUint8(FV++),
            lV = GV.getUint8(FV++),
            fV = lV >> 6 & 3,
            KV = lV >> 5 & 1,
            yV = 31 & lV,
            IV = GV.getUint32(FV, !1);
          FV += 4;
          const dV = VV.subarray(FV, FV + 6);
          FV += 6;
          const XV = GV.getUint8(FV++),
            MV = (15 & GV.getUint8(FV++)) << 8 | GV.getUint8(FV++),
            LV = 3 & GV.getUint8(FV++),
            jV = 3 & GV.getUint8(FV++),
            RV = 7 & GV.getUint8(FV++),
            eV = 7 & GV.getUint8(FV++),
            gV = GV.getUint16(FV, !1);
          FV += 2;
          const YV = GV.getUint8(FV++),
            wV = YV >> 6 & 3,
            oV = YV >> 3 & 7,
            OV = YV >> 2 & 1,
            tV = 3 & YV,
            qV = GV.getUint8(FV++),
            AV = [];
          for (let iV = 0; iV < qV; iV++) {
            const kV = GV.getUint8(FV++),
              iV = kV >> 7 & 1,
              lV = 63 & kV,
              fV = GV.getUint16(FV, !1);
            FV += 2;
            const KV = [];
            for (let yV = 0; yV < fV; yV++) {
              const kV = GV.getUint16(FV, !1);
              FV += 2, KV.push(VV.subarray(FV, FV + kV)), FV += kV
            }
            AV.push({
              arrayCompleteness: iV,
              nalUnitType: lV,
              nalUnits: KV
            })
          }
          return {
            configurationVersion: kV,
            generalProfileSpace: fV,
            generalTierFlag: KV,
            generalProfileIdc: yV,
            generalProfileCompatibilityFlags: IV,
            generalConstraintIndicatorFlags: dV,
            generalLevelIdc: XV,
            minSpatialSegmentationIdc: MV,
            parallelismType: LV,
            chromaFormatIdc: jV,
            bitDepthLumaMinus8: RV,
            bitDepthChromaMinus8: eV,
            avgFrameRate: gV,
            constantFrameRate: wV,
            numTemporalLayers: oV,
            temporalIdNested: OV,
            lengthSizeMinusOne: tV,
            arrays: AV
          }
        } catch (GV) {
          return lV.e._error("Error deserializing HEVC Decoder Configuration Record:", GV), null
        }
      };
    var rV;
    ! function(VV) {
      VV[VV.audAllowed = 0] = "audAllowed", VV[VV.beforeFirstVcl = 1] = "beforeFirstVcl", VV[VV.afterFirstVcl = 2] = "afterFirstVcl", VV[VV.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", VV[VV.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(rV || (rV = {}));
    const ZV = {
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
      WV = VV => {
        const GV = new dV.c(VV);
        if (2 !== GV.readBits(2)) return null;
        const FV = GV.readBits(1),
          lV = (GV.readBits(1) << 1) + FV;
        3 === lV && GV.skipBits(1);
        if (1 === GV.readBits(1)) return null;
        if (0 !== GV.readBits(1)) return null;
        GV.skipBits(2);
        if (4817730 !== GV.readBits(24)) return null;
        let fV = 8;
        if (lV >= 2) {
          fV = GV.readBits(1) ? 12 : 10
        }
        const KV = GV.readBits(3);
        let yV = 0,
          IV = 0;
        if (7 !== KV) {
          if (IV = GV.readBits(1), 1 === lV || 3 === lV) {
            const VV = GV.readBits(1),
              FV = GV.readBits(1);
            yV = VV || FV ? VV && !FV ? 2 : 1 : 3, GV.skipBits(1)
          } else yV = 1
        } else yV = 3, IV = 1;
        const XV = (GV.readBits(16) + 1) * (GV.readBits(16) + 1);
        let MV = (0, iV.cc)(kV.z).level;
        for (const iV of kV.z)
          if (XV <= iV.maxPictureSize) {
            MV = iV.level;
            break
          } const LV = ZV[KV];
        return {
          profile: lV,
          level: MV,
          bitDepth: fV,
          chromaSubsampling: yV,
          videoFullRangeFlag: IV,
          colourPrimaries: LV?.colourPrimaries ?? 2,
          transferCharacteristics: LV?.transferCharacteristics ?? 2,
          matrixCoefficients: LV?.matrixCoefficients ?? 2
        }
      },
      vV = function*(VV) {
        const GV = new dV.c(VV),
          FV = () => {
            let VV = 0;
            for (let FV = 0; FV < 8; FV++) {
              const kV = GV.readAlignedByte();
              if (VV += (127 & kV) * 2 ** (7 * FV), !(128 & kV)) break;
              if (7 === FV && 128 & kV) return null
            }
            return VV > 2 ** 32 - 1 ? null : VV
          };
        for (; GV.getBitsLeft() >= 8;) {
          GV.skipBits(1);
          const kV = GV.readBits(4),
            lV = GV.readBits(1),
            fV = GV.readBits(1);
          let KV;
          if (GV.skipBits(1), lV && GV.skipBits(8), fV) {
            const VV = FV();
            if (null === VV) return;
            KV = VV
          } else KV = Math.floor(GV.getBitsLeft() / 8);
          (0, iV.N)(GV.pos % 8 === 0), yield {
            type: kV,
            data: VV.subarray(GV.pos / 8, GV.pos / 8 + KV)
          }, GV.skipBits(8 * KV)
        }
      },
      SV = VV => {
        for (const {
            type: GV,
            data: FV
          }
          of vV(VV)) {
          if (1 !== GV) continue;
          const VV = new dV.c(FV),
            kV = VV.readBits(3),
            iV = (VV.readBits(1), VV.readBits(1));
          let lV = 0,
            fV = 0,
            KV = 0;
          if (iV) lV = VV.readBits(5);
          else {
            let GV = 0;
            if (VV.readBits(1)) {
              VV.skipBits(32), VV.skipBits(32);
              if (VV.readBits(1)) {
                let GV = 0;
                for (; GV < 32 && !VV.readBits(1);) GV++;
                GV < 32 && VV.skipBits(GV)
              }
              GV = VV.readBits(1), GV && (KV = VV.readBits(5), VV.skipBits(32), VV.skipBits(5), VV.skipBits(5))
            }
            const FV = VV.readBits(1),
              kV = VV.readBits(5);
            for (let iV = 0; iV <= kV; iV++) {
              VV.skipBits(12);
              const kV = VV.readBits(5);
              if (0 === iV && (lV = kV), kV > 7) {
                const GV = VV.readBits(1);
                0 === iV && (fV = GV)
              }
              if (GV) {
                if (VV.readBits(1)) {
                  const GV = KV + 1;
                  VV.skipBits(GV), VV.skipBits(GV), VV.skipBits(1)
                }
              }
              if (FV) {
                VV.readBits(1) && VV.skipBits(4)
              }
            }
          }
          const yV = VV.readBits(4),
            IV = VV.readBits(4),
            XV = yV + 1;
          VV.skipBits(XV);
          const MV = IV + 1;
          VV.skipBits(MV);
          let LV = 0;
          if (LV = iV ? 0 : VV.readBits(1), LV && (VV.skipBits(4), VV.skipBits(3)), VV.skipBits(1), VV.skipBits(1), VV.skipBits(1), !iV) {
            VV.skipBits(1), VV.skipBits(1), VV.skipBits(1), VV.skipBits(1);
            const GV = VV.readBits(1);
            GV && (VV.skipBits(1), VV.skipBits(1));
            let FV = 0;
            if (FV = VV.readBits(1) ? 2 : VV.readBits(1), FV > 0) {
              VV.readBits(1) || VV.skipBits(1)
            }
            GV && VV.skipBits(3)
          }
          VV.skipBits(1), VV.skipBits(1), VV.skipBits(1);
          const jV = VV.readBits(1);
          let RV = 8;
          if (2 === kV && jV) {
            RV = VV.readBits(1) ? 12 : 10
          } else kV <= 2 && (RV = jV ? 10 : 8);
          let eV = 0;
          1 !== kV && (eV = VV.readBits(1));
          let gV = 2,
            YV = 2,
            wV = 2;
          VV.readBits(1) && (gV = VV.readBits(8), YV = VV.readBits(8), wV = VV.readBits(8));
          let oV = 0,
            OV = 1,
            tV = 1,
            qV = 0;
          return eV ? oV = VV.readBits(1) : 1 === gV && 13 === YV && 0 === wV ? (oV = 1, OV = 0, tV = 0) : (oV = VV.readBits(1), 0 === kV ? (OV = 1, tV = 1) : 1 === kV ? (OV = 0, tV = 0) : 12 === RV ? (OV = VV.readBits(1), tV = OV ? VV.readBits(1) : 0) : (OV = 1, tV = 0), OV && tV && (qV = VV.readBits(2))), {
            profile: kV,
            level: lV,
            tier: fV,
            bitDepth: RV,
            monochrome: eV,
            chromaSubsamplingX: OV,
            chromaSubsamplingY: tV,
            chromaSamplePosition: qV,
            videoFullRangeFlag: oV,
            colourPrimaries: gV,
            transferCharacteristics: YV,
            matrixCoefficients: wV
          }
        }
        return null
      },
      PV = VV => 2 !== VV.colourPrimaries || 2 !== VV.transferCharacteristics || 2 !== VV.matrixCoefficients,
      HV = VV => {
        const GV = (0, iV.id)(VV),
          FV = GV.getUint8(9),
          kV = GV.getUint16(10, !0),
          lV = GV.getUint32(12, !0),
          fV = GV.getInt16(16, !0),
          KV = GV.getUint8(18);
        let yV = null;
        return KV && (yV = VV.subarray(19, 21 + FV)), {
          outputChannelCount: FV,
          preSkip: kV,
          inputSampleRate: lV,
          outputGain: fV,
          channelMappingFamily: KV,
          channelMappingTable: yV
        }
      },
      nV = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      xV = VV => {
        const GV = VV[0] >> 3,
          FV = 3 & VV[0];
        let kV;
        return kV = 0 === FV ? 1 : 1 === FV || 2 === FV ? 2 : 63 & VV[1], {
          durationInSamples: nV[GV] * kV
        }
      },
      sV = VV => {
        if (VV.length < 7) throw new Error("Setup header is too short.");
        if (5 !== VV[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...VV.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const GV = VV.length,
          FV = new Uint8Array(GV);
        for (let dV = 0; dV < GV; dV++) FV[dV] = VV[GV - 1 - dV];
        const kV = new dV.c(FV);
        let iV = 0;
        for (; kV.getBitsLeft() > 97;)
          if (1 === kV.readBits(1)) {
            iV = kV.pos;
            break
          } if (0 === iV) throw new Error("Invalid Setup header: framing bit not found.");
        let lV = 0,
          fV = !1,
          KV = 0;
        for (; kV.getBitsLeft() >= 97;) {
          const VV = kV.pos,
            GV = kV.readBits(8),
            FV = kV.readBits(16),
            iV = kV.readBits(16);
          if (GV > 63 || 0 !== FV || 0 !== iV) {
            kV.pos = VV;
            break
          }
          if (kV.skipBits(1), lV++, lV > 64) break;
          kV.clone().readBits(6) + 1 === lV && (fV = !0, KV = lV)
        }
        if (!fV) throw new Error("Invalid Setup header: mode header not found.");
        if (KV > 63) throw new Error(`Unsupported mode count: ${KV}.`);
        const yV = KV;
        kV.pos = 0, kV.skipBits(iV);
        const IV = Array(yV).fill(0);
        for (let dV = yV - 1; dV >= 0; dV--) kV.skipBits(40), IV[dV] = kV.readBits(1);
        return {
          modeBlockflags: IV
        }
      },
      NV = (VV, GV, FV) => {
        switch (VV) {
          case "avc":
            for (const VV of ((VV, GV) => {
                if (GV.description) {
                  const FV = 3 & (0, iV.ld)(GV.description)[4];
                  return LV(VV, FV + 1)
                }
                return MV(VV)
              })(FV, GV)) {
              const GV = FV[VV.offset],
                kV = jV(GV);
              if (kV >= yV.NON_IDR_SLICE && kV <= yV.SLICE_DPC) return "delta";
              if (kV === yV.IDR) return "key";
              if (kV === yV.SEI && !(0, iV.xb)()) {
                const GV = FV.subarray(VV.offset, VV.offset + VV.length),
                  kV = RV(GV);
                let lV = 1;
                do {
                  let VV = 0;
                  for (;;) {
                    const GV = kV[lV++];
                    if (void 0 === GV) break;
                    if (VV += GV, GV < 255) break
                  }
                  let GV = 0;
                  for (;;) {
                    const VV = kV[lV++];
                    if (void 0 === VV) break;
                    if (GV += VV, VV < 255) break
                  }
                  if (VV === 6) {
                    const VV = new dV.c(kV);
                    VV.pos = 8 * lV;
                    const GV = (0, iV.zc)(VV),
                      FV = VV.readBits(1);
                    if (0 === GV && 1 === FV) return "key"
                  }
                  lV += GV
                } while (lV < kV.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const VV of TV(FV, GV)) {
              const GV = cV(FV[VV.offset]);
              if (GV < IV.BLA_W_LP) return "delta";
              if (GV <= IV.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & FV[0]) ? "key" : "delta";
          case "vp9": {
            const VV = new dV.c(FV);
            if (2 !== VV.readBits(2)) return null;
            const GV = VV.readBits(1);
            3 === (VV.readBits(1) << 1) + GV && VV.skipBits(1);
            if (VV.readBits(1)) return null;
            return 0 === VV.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let VV = !1;
            for (const {
                type: GV,
                data: kV
              }
              of vV(FV))
              if (1 === GV) {
                const GV = new dV.c(kV);
                GV.skipBits(4), VV = !!GV.readBits(1)
              } else if (3 === GV || 6 === GV || 7 === GV) {
              if (VV) return "key";
              const GV = new dV.c(kV);
              if (GV.readBits(1)) return null;
              return 0 === GV.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, iV.L)(VV), (0, iV.N)(!1)
        }
      };
    var zV;
    ! function(VV) {
      VV[VV.STREAMINFO = 0] = "STREAMINFO", VV[VV.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", VV[VV.PICTURE = 6] = "PICTURE"
    }(zV || (zV = {}));
    const bV = (VV, GV, FV) => {
        const kV = [VV],
          lV = iV.cd.encode(XV.e);
        let fV = new Uint8Array(4 + lV.length),
          KV = new DataView(fV.buffer);
        KV.setUint32(0, lV.length, !0), fV.set(lV, 4), kV.push(fV);
        const yV = [],
          IV = (VV, GV) => {
            const FV = `${VV}=${GV}`,
              lV = iV.cd.encode(FV);
            fV = new Uint8Array(4 + lV.length), KV = new DataView(fV.buffer), KV.setUint32(0, lV.length, !0), fV.set(lV, 4), kV.push(fV), yV.push(VV)
          };
        for (const {
            key: XV,
            value: RV
          }
          of(0, iV.$b)(GV)) switch (XV) {
          case "title":
            IV("TITLE", RV);
            break;
          case "description":
            IV("DESCRIPTION", RV);
            break;
          case "artist":
            IV("ARTIST", RV);
            break;
          case "album":
            IV("ALBUM", RV);
            break;
          case "albumArtist":
            IV("ALBUMARTIST", RV);
            break;
          case "genre":
            IV("GENRE", RV);
            break;
          case "date":
            IV("DATE", RV.toISOString().slice(0, 10));
            break;
          case "comment":
            IV("COMMENT", RV);
            break;
          case "lyrics":
            IV("LYRICS", RV);
            break;
          case "trackNumber":
            IV("TRACKNUMBER", RV.toString());
            break;
          case "tracksTotal":
            IV("TRACKTOTAL", RV.toString());
            break;
          case "discNumber":
            IV("DISCNUMBER", RV.toString());
            break;
          case "discsTotal":
            IV("DISCTOTAL", RV.toString());
            break;
          case "beatsPerMinute":
            IV("BPM", RV.toString());
            break;
          case "images":
            if (!FV) break;
            for (const VV of RV) {
              const GV = "coverFront" === VV.kind ? 3 : "coverBack" === VV.kind ? 4 : 0,
                FV = new Uint8Array(VV.mimeType.length);
              for (let iV = 0; iV < VV.mimeType.length; iV++) FV[iV] = VV.mimeType.charCodeAt(iV);
              const kV = iV.cd.encode(VV.description ?? ""),
                lV = new Uint8Array(8 + FV.length + 4 + kV.length + 16 + 4 + VV.data.length),
                fV = (0, iV.id)(lV);
              fV.setUint32(0, GV, !1), fV.setUint32(4, FV.length, !1), lV.set(FV, 8), fV.setUint32(8 + FV.length, kV.length, !1), lV.set(kV, 12 + FV.length), fV.setUint32(28 + FV.length + kV.length, VV.data.length, !1), lV.set(VV.data, 32 + FV.length + kV.length);
              IV("METADATA_BLOCK_PICTURE", (0, iV.Q)(lV))
            }
            break;
          case "raw":
            break;
          default:
            (0, iV.L)(XV)
        }
        if (GV.raw)
          for (const iV in GV.raw) {
            const VV = GV.raw[iV] ?? GV.raw[iV.toLowerCase()];
            if ("vendor" !== iV && null != VV && !yV.includes(iV))
              if ("string" === typeof VV) IV(iV, VV);
              else if (Array.isArray(VV)) {
              if (VV.every((VV => "string" === typeof VV)))
                for (const GV of VV) IV(iV, GV)
            }
          }
        const dV = new Uint8Array(4);
        (0, iV.id)(dV).setUint32(0, yV.length, !0), kV.splice(2, 0, dV);
        const MV = kV.reduce(((VV, GV) => VV + GV.length), 0),
          LV = new Uint8Array(MV);
        let jV = 0;
        for (const iV of kV) LV.set(iV, jV), jV += iV.length;
        return LV
      },
      hV = VV => {
        if (VV.length < 7) return null;
        if (11 !== VV[0] || 119 !== VV[1]) return null;
        const GV = new dV.c(VV);
        GV.skipBits(16), GV.skipBits(16);
        const FV = GV.readBits(2);
        if (3 === FV) return null;
        const kV = GV.readBits(6),
          iV = GV.readBits(5);
        if (iV > 8) return null;
        const lV = GV.readBits(3),
          fV = GV.readBits(3);
        0 !== (1 & fV) && 1 !== fV && GV.skipBits(2), 0 !== (4 & fV) && GV.skipBits(2), 2 === fV && GV.skipBits(2);
        return {
          fscod: FV,
          bsid: iV,
          bsmod: lV,
          acmod: fV,
          lfeon: GV.readBits(1),
          bitRateCode: Math.floor(kV / 2)
        }
      },
      QV = new Uint8Array([5, 4, 65, 67, 45, 51]),
      VG = new Uint8Array([5, 4, 69, 65, 67, 51]),
      GG = [1, 2, 3, 6],
      FG = VV => {
        if (VV.length < 6) return null;
        if (11 !== VV[0] || 119 !== VV[1]) return null;
        const GV = new dV.c(VV);
        GV.skipBits(16);
        const FV = GV.readBits(2);
        if (GV.skipBits(3), 0 !== FV && 2 !== FV) return null;
        const kV = GV.readBits(11),
          iV = GV.readBits(2);
        let lV, yV = 0;
        3 === iV ? (yV = GV.readBits(2), lV = 3) : lV = GV.readBits(2);
        const IV = GV.readBits(3),
          XV = GV.readBits(1),
          MV = GV.readBits(5);
        if (MV < 11 || MV > 16) return null;
        const LV = GG[lV];
        let jV;
        jV = iV < 3 ? fV[iV] / 1e3 : KV[yV] / 1e3;
        return {
          dataRate: Math.round((kV + 1) * jV / (16 * LV)),
          substreams: [{
            fscod: iV,
            fscod2: yV,
            bsid: MV,
            bsmod: 0,
            acmod: IV,
            lfeon: XV,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      kG = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      iG = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      lG = [16, 16, 20, 20, 0, 24, 24, 0],
      fG = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      KG = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      yG = [32e3, 44100, 48e3, 0],
      IG = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      dG = [512, 1024, 2048, 4096],
      XG = VV => {
        const GV = MG(VV),
          FV = (0, iV.id)(VV);
        let kV = GV ? 4 * Math.ceil(GV.frameSize / 4) : 0,
          lV = null;
        for (; kV + 4 <= VV.length && 1683496997 === FV.getUint32(kV);) {
          const GV = LG(VV.subarray(kV));
          if (!GV) break;
          lV ??= GV, kV += GV.frameSize
        }
        if (GV) return {
          frameSize: lV ? kV : GV.frameSize,
          sampleRate: GV.sampleRate,
          numberOfChannels: GV.numberOfChannels,
          sampleCount: GV.sampleCount,
          channelLayout: GV.channelLayout,
          pcmResolution: GV.pcmResolution,
          bitRate: GV.bitRate,
          core: GV,
          hasExtensions: null !== lV
        };
        if (!lV?.asset) return null;
        const {
          asset: fV
        } = lV;
        return {
          frameSize: kV,
          sampleRate: fV.sampleRate,
          numberOfChannels: fV.numberOfChannels,
          sampleCount: fV.sampleCount,
          channelLayout: fV.channelLayout,
          pcmResolution: fV.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      MG = VV => {
        if (VV.length < 18) return null;
        if (127 !== VV[0] || 254 !== VV[1] || 128 !== VV[2] || 1 !== VV[3]) return null;
        const GV = new dV.c(VV);
        if (GV.skipBits(32), GV.skipBits(1), 31 !== GV.readBits(5)) return null;
        const FV = GV.readBits(1),
          kV = GV.readBits(7) + 1;
        if (kV % 8 !== 0) return null;
        const iV = GV.readBits(14) + 1;
        if (iV < 96) return null;
        const lV = GV.readBits(6);
        if (lV >= fG.length) return null;
        const fV = kG[GV.readBits(4)];
        if (0 === fV) return null;
        const KV = iG[GV.readBits(5)];
        if (0 !== GV.readBits(1)) return null;
        GV.skipBits(4), GV.skipBits(5);
        const yV = GV.readBits(2);
        if (3 === yV) return null;
        GV.skipBits(1), FV && GV.skipBits(16), GV.skipBits(7);
        const IV = lG[GV.readBits(3)];
        if (0 === IV) return null;
        const XV = 0 !== yV;
        return {
          frameSize: iV,
          sampleRate: fV,
          numberOfChannels: fG[lV] + (XV ? 1 : 0),
          sampleCount: 32 * kV,
          channelLayout: KG[lV] | (XV ? 8 : 0),
          amode: lV,
          lfePresent: XV,
          bitRate: KV,
          pcmResolution: IV
        }
      },
      LG = VV => {
        if (VV.length < 10) return null;
        if (100 !== VV[0] || 88 !== VV[1] || 32 !== VV[2] || 37 !== VV[3]) return null;
        const GV = new dV.c(VV);
        GV.skipBits(32), GV.skipBits(8);
        const FV = GV.readBits(2),
          kV = GV.readBits(1),
          lV = 8 + 4 * kV,
          fV = 16 + 4 * kV;
        GV.skipBits(lV);
        const KV = GV.readBits(fV) + 1,
          yV = {
            frameSize: KV,
            asset: null
          };
        if (!GV.readBits(1)) return yV;
        const IV = yG[GV.readBits(2)],
          XV = 512 * (GV.readBits(3) + 1);
        GV.readBits(1) && GV.skipBits(36);
        const MV = GV.readBits(3) + 1,
          LV = GV.readBits(3) + 1,
          jV = [];
        for (let iV = 0; iV < MV; iV++) jV.push(GV.readBits(FV + 1));
        for (const dV of jV) GV.skipBits(8 * (0, iV.vc)(dV));
        if (GV.readBits(1)) {
          GV.skipBits(2);
          const VV = GV.readBits(2) + 1 << 2,
            FV = GV.readBits(2) + 1;
          GV.skipBits(FV * VV)
        }
        for (let iV = 0; iV < LV; iV++) GV.skipBits(fV);
        GV.skipBits(9), GV.skipBits(3), GV.readBits(1) && GV.skipBits(4), GV.readBits(1) && GV.skipBits(24), GV.readBits(1) && GV.skipBits(8 * (GV.readBits(10) + 1));
        const RV = GV.readBits(5) + 1,
          eV = IG[GV.readBits(4)],
          gV = GV.readBits(8) + 1;
        let YV = 0;
        if (GV.readBits(1) && (gV > 2 && GV.skipBits(1), gV > 6 && GV.skipBits(1), GV.readBits(1))) {
          const VV = GV.readBits(2) + 1 << 2;
          YV = GV.readBits(VV)
        }
        return 0 === IV || GV.getBitsLeft() < 0 ? yV : {
          frameSize: KV,
          asset: {
            sampleRate: eV,
            numberOfChannels: gV,
            sampleCount: Math.round(XV * eV / IV),
            channelLayout: YV,
            pcmResolution: RV
          }
        }
      },
      jG = VV => {
        const GV = new Uint8Array(20),
          FV = (0, iV.id)(GV);
        FV.setUint32(0, VV.sampleRate), FV.setUint32(4, VV.bitRate), FV.setUint32(8, VV.bitRate), GV[12] = VV.pcmResolution;
        const kV = VV.core && !VV.hasExtensions ? 1 : 0,
          lV = new dV.c(GV);
        return lV.seekToByte(13), lV.writeBits(2, Math.max(dG.indexOf(VV.sampleCount), 0)), lV.writeBits(5, kV), lV.writeBits(1, VV.core?.lfePresent ? 1 : 0), lV.writeBits(6, VV.core?.amode ?? 0), lV.writeBits(14, VV.core ? VV.core.frameSize - 1 : 0), lV.writeBits(1, 0), lV.writeBits(3, 0), lV.writeBits(16, VV.channelLayout), lV.writeBits(1, 0), lV.writeBits(1, 0), lV.writeBits(1, 0), lV.writeBits(5, 0), GV
      }
  },
  42912: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => qV,
      D: () => wV,
      F: () => tV,
      I: () => OV,
      J: () => oV,
      K: () => BV,
      N: () => aV,
      R: () => pV,
      V: () => cV,
      X: () => rV,
      Z: () => ZV,
      _: () => EV,
      d: () => yV,
      g: () => dV,
      i: () => KV,
      l: () => AV,
      o: () => fV,
      s: () => IV,
      v: () => lV,
      z: () => MV
    });
    var kV = FV(42915),
      iV = FV(42876);
    const lV = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      fV = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      KV = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      yV = [...KV, ...fV],
      IV = ["webvtt"],
      dV = [{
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
      XV = [{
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
      MV = [{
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
      LV = [{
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
      jV = ".01.01.01.01.00",
      RV = ".0.110.01.01.01.0",
      eV = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      gV = ["dtsc", "dtsh", "dtsl", "dtse"],
      YV = [{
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
      wV = (VV, GV, FV, kV, lV) => {
        if ("avc" === VV) {
          const VV = 100,
            lV = Math.ceil(GV / 16) * Math.ceil(FV / 16),
            fV = dV.find((VV => lV <= VV.maxMacroblocks && kV <= VV.maxBitrate)) ?? (0, iV.cc)(dV),
            KV = fV ? fV.level : 0;
          return `avc1.${VV.toString(16).padStart(2,"0")}${"00"}${KV.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === VV) {
          const VV = "",
            lV = 1,
            fV = "6",
            KV = GV * FV,
            yV = XV.find((VV => KV <= VV.maxPictureSize && kV <= VV.maxBitrate)) ?? (0, iV.cc)(XV),
            IV = "B0";
          return `hev1.${VV}${lV}.${fV}.${yV.tier}${yV.level}.${IV}`
        }
        if ("vp8" === VV) return "vp8";
        if ("vp9" === VV) {
          const VV = GV * FV,
            lV = "08";
          return `vp09.${"00"}.${(MV.find((GV=>VV<=GV.maxPictureSize&&kV<=GV.maxBitrate))??(0,iV.cc)(MV)).level.toString().padStart(2,"0")}.${lV}`
        }
        if ("av1" === VV) {
          const VV = 0,
            lV = GV * FV,
            fV = LV.find((VV => lV <= VV.maxPictureSize && kV <= VV.maxBitrate)) ?? (0, iV.cc)(LV),
            KV = "08";
          return `av01.${VV}.${fV.level.toString().padStart(2,"0")}${fV.tier}.${KV}`
        }
        if ("prores" === VV) {
          const VV = 2073600,
            iV = Math.pow(GV * FV / VV, .95),
            fV = YV.filter((VV => VV.alpha === lV));
          let KV = fV[0].fourCc,
            yV = 1 / 0;
          for (const {
              fourCc: GV,
              bitrate: FV
            }
            of fV) {
            const VV = Math.abs(FV * iV - kV);
            VV < yV && (yV = VV, KV = GV)
          }
          return KV
        }
        throw (0, iV.L)(VV), new TypeError(`Unhandled codec '${String(VV)}'.`)
      },
      oV = VV => {
        const GV = VV.split(".");
        return [1, 1, Number(GV[1]), 2, 1, Number(GV[2]), 3, 1, Number(GV[3]), 4, 1, GV[4] ? Number(GV[4]) : 1]
      },
      OV = VV => {
        const GV = VV.split("."),
          FV = Number(GV[1]),
          kV = GV[2],
          iV = (FV << 5) + Number(kV.slice(0, -1)),
          lV = "H" === kV.slice(-1) ? 1 : 0,
          fV = Number(GV[3]);
        return [129, iV, (lV << 7) + ((8 === fV ? 0 : 1) << 6) + ((12 === fV ? 1 : 0) << 5) + ((GV[4] ? Number(GV[4]) : 0) << 4) + ((GV[5] ? Number(GV[5][0]) : 1) << 3) + ((GV[5] ? Number(GV[5][1]) : 1) << 2) + (GV[5] ? Number(GV[5][2]) : 0), 0]
      },
      tV = VV => {
        const {
          codec: GV,
          codecDescription: FV,
          colorSpace: lV,
          avcCodecInfo: fV,
          hevcCodecInfo: KV,
          vp9CodecInfo: yV,
          av1CodecInfo: IV,
          proresFormat: dV
        } = VV;
        if ("avc" === GV) {
          if ((0, iV.N)(null !== VV.avcType), fV) {
            const GV = new Uint8Array([fV.avcProfileIndication, fV.profileCompatibility, fV.avcLevelIndication]);
            return `avc${VV.avcType}.${(0,iV.T)(GV)}`
          }
          if (!FV || FV.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${VV.avcType}.${(0,iV.T)(FV.subarray(1,4))}`
        }
        if ("hevc" === GV) {
          let VV, GV, kV, lV, fV, yV;
          if (KV) VV = KV.generalProfileSpace, GV = KV.generalProfileIdc, kV = (0, iV.Dc)(KV.generalProfileCompatibilityFlags), lV = KV.generalTierFlag, fV = KV.generalLevelIdc, yV = [...KV.generalConstraintIndicatorFlags];
          else {
            if (!FV || FV.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const KV = (0, iV.id)(FV),
              IV = KV.getUint8(1);
            VV = IV >> 6 & 3, GV = 31 & IV, kV = (0, iV.Dc)(KV.getUint32(2)), lV = IV >> 5 & 1, fV = KV.getUint8(12), yV = [];
            for (let VV = 0; VV < 6; VV++) yV.push(KV.getUint8(6 + VV))
          }
          let IV = "hev1.";
          for (IV += ["", "A", "B", "C"][VV] + GV, IV += ".", IV += kV.toString(16).toUpperCase(), IV += ".", IV += 0 === lV ? "L" : "H", IV += fV; yV.length > 0 && 0 === yV[yV.length - 1];) yV.pop();
          return yV.length > 0 && (IV += ".", IV += yV.map((VV => VV.toString(16).toUpperCase())).join(".")), IV
        }
        if ("vp8" === GV) return "vp8";
        if ("vp9" === GV) {
          if (!yV) {
            const GV = VV.width * VV.height;
            let FV = (0, iV.cc)(MV).level;
            for (const VV of MV)
              if (GV <= VV.maxPictureSize) {
                FV = VV.level;
                break
              } return `vp09.00.${FV.toString().padStart(2,"0")}.08`
          }
          let GV = `vp09.${yV.profile.toString().padStart(2,"0")}.${yV.level.toString().padStart(2,"0")}.${yV.bitDepth.toString().padStart(2,"0")}.${yV.chromaSubsampling.toString().padStart(2,"0")}`;
          return GV += `.${yV.colourPrimaries.toString().padStart(2,"0")}.${yV.transferCharacteristics.toString().padStart(2,"0")}.${yV.matrixCoefficients.toString().padStart(2,"0")}.${yV.videoFullRangeFlag.toString().padStart(2,"0")}`, GV.endsWith(jV) && (GV = GV.slice(0, -15)), GV
        }
        if ("av1" === GV) {
          if (!IV) {
            const GV = VV.width * VV.height;
            let FV = (0, iV.cc)(MV).level;
            for (const VV of MV)
              if (GV <= VV.maxPictureSize) {
                FV = VV.level;
                break
              } return `av01.0.${FV.toString().padStart(2,"0")}M.08`
          }
          const GV = IV.profile,
            FV = IV.level.toString().padStart(2, "0"),
            fV = IV.tier ? "H" : "M",
            KV = IV.bitDepth.toString().padStart(2, "0"),
            yV = IV.monochrome ? "1" : "0",
            dV = 100 * IV.chromaSubsamplingX + 10 * IV.chromaSubsamplingY + 1 * (IV.chromaSubsamplingX && IV.chromaSubsamplingY ? IV.chromaSamplePosition : 0);
          let XV, LV, jV, eV;
          (0, kV.n)(IV) ? (XV = IV.colourPrimaries, LV = IV.transferCharacteristics, jV = IV.matrixCoefficients, eV = IV.videoFullRangeFlag) : (XV = lV?.primaries ? iV.i[lV.primaries] : 1, LV = lV?.transfer ? iV.z[lV.transfer] : 1, jV = lV?.matrix ? iV.s[lV.matrix] : 1, eV = lV?.fullRange ? 1 : 0);
          let gV = `av01.${GV}.${FV}${fV}.${KV}`;
          return gV += `.${yV}.${dV.toString().padStart(3,"0")}`, gV += `.${XV.toString().padStart(2,"0")}`, gV += `.${LV.toString().padStart(2,"0")}`, gV += `.${jV.toString().padStart(2,"0")}`, gV += `.${eV}`, gV.endsWith(RV) && (gV = gV.slice(0, -17)), gV
        }
        if ("prores" === GV) return dV ?? "apch";
        throw null !== GV && (0, iV.L)(GV), new TypeError(`Unhandled codec '${GV}'.`)
      },
      qV = (VV, GV, FV) => {
        if ("aac" === VV) return GV >= 2 && FV <= 24e3 ? "mp4a.40.29" : FV <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === VV) return "mp3";
        if ("opus" === VV) return "opus";
        if ("vorbis" === VV) return "vorbis";
        if ("flac" === VV) return "flac";
        if ("ac3" === VV) return "ac-3";
        if ("eac3" === VV) return "ec-3";
        if ("dts" === VV) return "dtsc";
        if (fV.includes(VV)) return VV;
        throw new TypeError(`Unhandled codec '${VV}'.`)
      },
      AV = 48e3,
      TV = /^pcm-([usf])(\d+)(be)?$/,
      cV = VV => {
        if ((0, iV.N)(fV.includes(VV)), "ulaw" === VV) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === VV) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const GV = TV.exec(VV);
        let FV;
        (0, iV.N)(GV), FV = "u" === GV[1] ? "unsigned" : "s" === GV[1] ? "signed" : "float";
        return {
          dataType: FV,
          sampleSize: Number(GV[2]) / 8,
          littleEndian: "be" !== GV[3],
          silentValue: "pcm-u8" === VV ? 128 : 0
        }
      },
      pV = VV => VV.startsWith("avc1") || VV.startsWith("avc3") ? "avc" : VV.startsWith("hev1") || VV.startsWith("hvc1") ? "hevc" : "vp8" === VV ? "vp8" : VV.startsWith("vp09") ? "vp9" : VV.startsWith("av01") ? "av1" : eV.includes(VV) ? "prores" : "mp3" === VV || "mp4a.69" === VV || "mp4a.6B" === VV || "mp4a.6b" === VV || "mp4a.40.34" === VV ? "mp3" : VV.startsWith("mp4a.40.") || "mp4a.67" === VV ? "aac" : "opus" === VV || "Opus" === VV ? "opus" : "vorbis" === VV ? "vorbis" : "flac" === VV ? "flac" : "ac-3" === VV || "ac3" === VV ? "ac3" : "ec-3" === VV || "eac3" === VV ? "eac3" : gV.includes(VV) ? "dts" : "ulaw" === VV ? "ulaw" : "alaw" === VV ? "alaw" : TV.test(VV) ? VV : "webvtt" === VV ? "webvtt" : null,
      aV = VV => "avc" === VV ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === VV ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      BV = VV => "aac" === VV ? {
        aac: {
          format: "aac"
        }
      } : "opus" === VV ? {
        opus: {
          format: "opus"
        }
      } : {},
      mV = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...eV],
      DV = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      CV = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      UV = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      JV = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      EV = (VV, GV) => {
        if (!VV) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof VV) throw new TypeError("Video chunk metadata must be an object.");
        if (!VV.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof VV.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof VV.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!mV.some((GV => VV.decoderConfig.codec.startsWith(GV)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(VV.decoderConfig.codedWidth) || VV.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(VV.decoderConfig.codedHeight) || VV.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== VV.decoderConfig.displayAspectWidth && (!Number.isInteger(VV.decoderConfig.displayAspectWidth) || VV.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== VV.decoderConfig.displayAspectHeight && (!Number.isInteger(VV.decoderConfig.displayAspectHeight) || VV.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== VV.decoderConfig.displayAspectWidth !== (void 0 !== VV.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== VV.decoderConfig.description && !(0, iV.wb)(VV.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== VV.decoderConfig.colorSpace) {
          const {
            colorSpace: GV
          } = VV.decoderConfig;
          if ("object" !== typeof GV) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const FV = Object.keys(iV.i);
          if (null != GV.primaries && !FV.includes(GV.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${FV.join(", ")}.`);
          const kV = Object.keys(iV.z);
          if (null != GV.transfer && !kV.includes(GV.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kV.join(", ")}.`);
          const lV = Object.keys(iV.s);
          if (null != GV.matrix && !lV.includes(GV.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${lV.join(", ")}.`);
          if (null != GV.fullRange && "boolean" !== typeof GV.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (VV.decoderConfig.codec.startsWith("avc1") || VV.decoderConfig.codec.startsWith("avc3")) {
          if (!DV.test(VV.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (VV.decoderConfig.codec.startsWith("hev1") || VV.decoderConfig.codec.startsWith("hvc1")) {
          if (!CV.test(VV.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (VV.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== VV.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (VV.decoderConfig.codec.startsWith("vp09")) {
          if (!UV.test(VV.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (VV.decoderConfig.codec.startsWith("av01")) {
          if (!JV.test(VV.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (eV.some((GV => VV.decoderConfig.codec.startsWith(GV))) && !eV.some((GV => VV.decoderConfig.codec === GV))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${eV.join(", ")}.`);
        if (null !== GV && pV(VV.decoderConfig.codec) !== GV) throw new TypeError(`Video chunk metadata decoder configuration codec string '${VV.decoderConfig.codec}' does not fit to the track codec '${GV}'.`)
      },
      uV = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      rV = (VV, GV) => {
        if (!VV) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof VV) throw new TypeError("Audio chunk metadata must be an object.");
        if (!VV.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof VV.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof VV.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!uV.some((GV => VV.decoderConfig.codec.startsWith(GV)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(VV.decoderConfig.sampleRate) || VV.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(VV.decoderConfig.numberOfChannels) || VV.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== VV.decoderConfig.description && !(0, iV.wb)(VV.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (VV.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== VV.decoderConfig.codec && "mp4a.6B" !== VV.decoderConfig.codec && "mp4a.6b" !== VV.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(VV.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (VV.decoderConfig.codec.startsWith("mp3") || VV.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== VV.decoderConfig.codec && "mp4a.69" !== VV.decoderConfig.codec && "mp4a.6B" !== VV.decoderConfig.codec && "mp4a.6b" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (VV.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (VV.decoderConfig.description && VV.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (VV.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!VV.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (VV.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const GV = 42;
          if (!VV.decoderConfig.description || VV.decoderConfig.description.byteLength < GV) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (VV.decoderConfig.codec.startsWith("ac-3") || VV.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (VV.decoderConfig.codec.startsWith("ec-3") || VV.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== VV.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (VV.decoderConfig.codec.startsWith("dts")) {
          if (!gV.includes(VV.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${gV.join(", ")}.`)
        } else if ((VV.decoderConfig.codec.startsWith("pcm") || VV.decoderConfig.codec.startsWith("ulaw") || VV.decoderConfig.codec.startsWith("alaw")) && !fV.includes(VV.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${fV.join(", ")}).`);
        if (null !== GV && pV(VV.decoderConfig.codec) !== GV) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${VV.decoderConfig.codec}' does not fit to the track codec '${GV}'.`)
      },
      ZV = VV => {
        if (!VV) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof VV) throw new TypeError("Subtitle metadata must be an object.");
        if (!VV.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof VV.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof VV.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42962: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      f: () => XV,
      j: () => gV,
      n: () => yV,
      q: () => YV,
      s: () => IV,
      v: () => fV
    });
    var kV = FV(42912),
      iV = FV(42876),
      lV = FV(42968);
    new Map, new Map;
    const fV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("Encoding config must be an object.");
        if (!kV.v.includes(VV.codec)) throw new TypeError(`Invalid video codec '${VV.codec}'. Must be one of: ${kV.v.join(", ")}.`);
        const GV = VV.bitrate;
        if (void 0 === VV.quality && void 0 === GV) throw new TypeError("config.quality must be provided.");
        if (void 0 !== VV.quality && void 0 !== GV) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== VV.quality && !(VV.quality instanceof MV)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== GV && !(GV instanceof MV) && (!Number.isInteger(GV) || GV <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== VV.keyFrameInterval && (!Number.isFinite(VV.keyFrameInterval) || VV.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== VV.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(VV.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== VV.transform) {
          if ("object" !== typeof VV.transform || !VV.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== VV.transform.width && (!Number.isInteger(VV.transform.width) || VV.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.height && (!Number.isInteger(VV.transform.height) || VV.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.fit && !["fill", "contain", "cover"].includes(VV.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== VV.transform.width && void 0 !== VV.transform.height && void 0 === VV.transform.fit && !["fill", "contain", "cover"].includes(VV.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== VV.transform.fit && ["fill", "contain", "cover"].includes(VV.sizeChangeBehavior) && VV.transform.fit !== VV.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== VV.transform.rotate && ![0, 90, 180, 270].includes(VV.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== VV.transform.flip && "boolean" !== typeof VV.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== VV.transform.crop && (0, lV.l)(VV.transform.crop, "config.transform."), void 0 !== VV.transform.process && "function" !== typeof VV.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== VV.transform.frameRate && (!Number.isFinite(VV.transform.frameRate) || VV.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== VV.transform.force && "boolean" !== typeof VV.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== VV.onEncodedPacket && "function" !== typeof VV.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== VV.onEncoderConfig && "function" !== typeof VV.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== VV.onEncodedSample && "function" !== typeof VV.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        KV(VV.codec, VV)
      },
      KV = (VV, GV) => {
        if (!GV || "object" !== typeof GV) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== GV.alpha && !["discard", "keep"].includes(GV.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const FV = GV.bitrateMode;
        if (void 0 !== FV && !["constant", "variable"].includes(FV)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== GV.latencyMode && !["quality", "realtime"].includes(GV.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== GV.fullCodecString && "string" !== typeof GV.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== GV.fullCodecString && (0, kV.R)(GV.fullCodecString) !== VV) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${VV}).`);
        if (void 0 !== GV.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(GV.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== GV.scalabilityMode && "string" !== typeof GV.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== GV.contentHint && "string" !== typeof GV.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      yV = VV => {
        const GV = VV.bitrateMode,
          FV = VV.quality._toVideoRateControl(VV.codec, VV.width, VV.height, GV),
          lV = (GV, FV, iV) => ({
            codec: VV.fullCodecString ?? (0, kV.D)(VV.codec, VV.width, VV.height, iV, "keep" === VV.alpha),
            width: VV.width,
            height: VV.height,
            displayWidth: VV.squarePixelWidth,
            displayHeight: VV.squarePixelHeight,
            bitrate: GV,
            bitrateMode: FV,
            alpha: VV.alpha ?? "discard",
            framerate: VV.framerate,
            latencyMode: VV.latencyMode,
            hardwareAcceleration: VV.hardwareAcceleration,
            scalabilityMode: VV.scalabilityMode,
            contentHint: VV.contentHint,
            ...(0, kV.N)(VV.codec)
          }),
          fV = [];
        return null !== FV.quantizer && fV.push({
          config: lV(void 0, "quantizer", FV.bitrate),
          quantizer: FV.quantizer
        }), "quantizer" !== FV.bitrateMode && fV.push({
          config: lV(FV.bitrate, FV.bitrateMode, FV.bitrate),
          quantizer: null
        }), (0, iV.N)(fV.length > 0), fV
      },
      IV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("Encoding config must be an object.");
        if (!kV.d.includes(VV.codec)) throw new TypeError(`Invalid audio codec '${VV.codec}'. Must be one of: ${kV.d.join(", ")}.`);
        const GV = VV.bitrate;
        if (void 0 === VV.quality && void 0 === GV && !kV.o.includes(VV.codec) && "flac" !== VV.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== VV.quality && void 0 !== GV) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== VV.quality && !(VV.quality instanceof MV)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== GV && !(GV instanceof MV) && (!Number.isInteger(GV) || GV <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== VV.transform) {
          if ("object" !== typeof VV.transform || !VV.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== VV.transform.numberOfChannels && (!Number.isInteger(VV.transform.numberOfChannels) || VV.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.sampleRate && (!Number.isInteger(VV.transform.sampleRate) || VV.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== VV.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(VV.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== VV.transform.process && "function" !== typeof VV.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== VV.onEncodedPacket && "function" !== typeof VV.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== VV.onEncoderConfig && "function" !== typeof VV.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== VV.onEncodedSample && "function" !== typeof VV.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        dV(VV.codec, VV)
      },
      dV = (VV, GV) => {
        if (!GV || "object" !== typeof GV) throw new TypeError("Encoding options must be an object.");
        const FV = GV.bitrateMode;
        if (void 0 !== FV && !["constant", "variable"].includes(FV)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== GV.fullCodecString && "string" !== typeof GV.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== GV.fullCodecString && (0, kV.R)(GV.fullCodecString) !== VV) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${VV}).`)
      },
      XV = VV => {
        const GV = VV.bitrateMode;
        return {
          codec: VV.fullCodecString ?? (0, kV.C)(VV.codec, VV.numberOfChannels, VV.sampleRate),
          numberOfChannels: VV.numberOfChannels,
          sampleRate: VV.sampleRate,
          bitrate: VV.quality?._toAudioBitrate(VV.codec),
          bitrateMode: VV.quality?._bitrateMode ?? GV,
          ...(0, kV.K)(VV.codec)
        }
      };
    class MV {
      constructor(VV) {
        if ("number" !== typeof VV && "string" !== typeof VV || (VV = {
            quality: VV
          }), !VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.bitrateMode && !["constant", "variable"].includes(VV.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in VV) {
          if ("string" === typeof VV.quality ? !(VV.quality in LV) : "number" !== typeof VV.quality || Number.isNaN(VV.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== VV.preferBitrate && "boolean" !== typeof VV.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in VV || "quantizer" in VV) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof VV.quality ? LV[VV.quality] : VV.quality, this._preferBitrate = VV.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== VV.bitrate && (!Number.isInteger(VV.bitrate) || VV.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== VV.quantizer && (!Number.isInteger(VV.quantizer) || VV.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === VV.bitrate && void 0 === VV.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in VV) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = VV.bitrate, this._quantizer = VV.quantizer
        }
        this._bitrateMode = VV.bitrateMode
      }
      _toVideoRateControl(VV, GV, FV, kV) {
        const lV = jV[VV];
        let fV, KV = null,
          yV = this._bitrateMode ?? kV ?? "variable";
        if (void 0 !== this._quantizer) {
          if (lV)
            if (this._quantizer < lV.min || this._quantizer > lV.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${VV}'; must be between ${lV.min} and ${lV.max}.`)
            } else KV = this._quantizer, void 0 === this._bitrate && (yV = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${VV}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && lV && !this._preferBitrate && ((0, iV.N)(void 0 !== this._quality), KV = (0, iV.V)(Math.round((0, iV.dc)(lV.worst, lV.best, this._quality)), lV.min, lV.max));
        if (void 0 !== this._bitrate) fV = this._bitrate;
        else {
          let kV = this._quality;
          void 0 === kV && ((0, iV.N)(null !== KV && lV), kV = (0, iV.V)((KV - lV.worst) / (lV.best - lV.worst), 0, 1)), fV = eV(VV, GV, FV, RV(kV))
        }
        return {
          quantizer: KV,
          bitrate: fV,
          bitrateMode: yV
        }
      }
      _toVideoBitrate(VV, GV, FV) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, iV.N)(void 0 !== this._quality), eV(VV, GV, FV, RV(this._quality)))
      }
      _toAudioBitrate(VV) {
        if (kV.o.includes(VV) || "flac" === VV) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const GV = RV(this._quality),
          FV = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [VV];
        if (!FV) throw new Error(`Unhandled codec: ${VV}`);
        let iV = FV * GV;
        if ("aac" === VV) {
          iV = [96e3, 128e3, 16e4, 192e3].reduce(((VV, GV) => Math.abs(GV - iV) < Math.abs(VV - iV) ? GV : VV))
        } else if ("opus" === VV || "vorbis" === VV) iV = Math.max(6e3, iV);
        else if ("mp3" === VV) {
          iV = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((VV, GV) => Math.abs(GV - iV) < Math.abs(VV - iV) ? GV : VV))
        }
        return 1e3 * Math.round(iV / 1e3)
      }
    }
    const LV = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      jV = {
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
      RV = VV => .3 * Math.exp(2.5538 * VV),
      eV = (VV, GV, FV, kV) => {
        const iV = GV * FV,
          lV = 3e6,
          fV = lV * Math.pow(iV / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [VV] * kV;
        return 1e3 * Math.ceil(fV / 1e3)
      },
      gV = (VV, GV) => "avc" === VV ? {
        avc: {
          quantizer: GV
        }
      } : "hevc" === VV ? {
        hevc: {
          quantizer: GV
        }
      } : "vp9" === VV ? {
        vp9: {
          quantizer: GV
        }
      } : "av1" === VV ? {
        av1: {
          quantizer: GV
        }
      } : void(0, iV.N)(!1),
      YV = (VV, GV) => void 0 !== VV ? VV : void 0 !== GV ? GV instanceof MV ? GV : new MV({
        bitrate: GV
      }) : void 0
  },
  42921: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    var kV, iV = FV(42876);
    ! function(VV) {
      VV[VV.Silent = 0] = "Silent", VV[VV.Errors = 1] = "Errors", VV[VV.Warnings = 2] = "Warnings", VV[VV.Info = 3] = "Info"
    }(kV || (kV = {}));
    class lV {
      constructor() {}
      static get level() {
        return lV._level
      }
      static set level(VV) {
        if (VV !== kV.Silent && VV !== kV.Errors && VV !== kV.Warnings && VV !== kV.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        lV._level = VV
      }
      static get _emitter() {
        return lV._emitterInstance ??= new iV.n
      }
      static on(VV, GV, FV) {
        return lV._emitter.on(VV, GV, FV)
      }
      static _error() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        lV._emitter._emit("error", GV), lV._level >= kV.Errors && console.error(...GV)
      }
      static _warn() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        lV._emitter._emit("warn", GV), lV._level >= kV.Warnings && console.warn(...GV)
      }
      static _info() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        lV._emitter._emit("info", GV), lV._level >= kV.Info && console.info(...GV)
      }
    }
    lV._level = kV.Info, lV._emitterInstance = null
  },
  42976: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV,
      e: () => dV,
      i: () => yV,
      k: () => XV,
      n: () => fV
    });
    FV(42896);
    var kV = FV(42912);
    FV(42876), FV(42937);
    var iV = FV(42959);
    FV(42968), FV(42962);
    FV(42915), FV(42921), "function" === typeof SuppressedError && SuppressedError;
    class lV {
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
      async _flushAndClose(VV) {}
      close() {
        if (this._closingPromise) return;
        const VV = this._connectedTrack;
        if (!VV) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === VV.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== VV.output.state && "finalized" !== VV.output.state && VV.output._muxer.onTrackClose(VV)
        })()
      }
      async _flushOrWaitForOngoingClose(VV) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(VV), this._closed = !0
        })()
      }
    }
    class fV extends lV {
      constructor(VV) {
        if (super(), !kV.v.includes(VV)) throw new TypeError(`Invalid video codec '${VV}'. Must be one of: ${kV.v.join(", ")}.`);
        this._codec = VV
      }
    }
    const KV = (VV, GV) => {
      if (VV.metadata.hasOnlyKeyPackets && "key" !== GV.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class yV extends fV {
      constructor(VV) {
        super(VV)
      }
      add(VV, GV) {
        if (!(VV instanceof iV.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (VV.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== GV && (!GV || "object" !== typeof GV)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), KV(this._connectedTrack, VV), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, VV, GV)
      }
    }
    class IV extends lV {
      constructor(VV) {
        if (super(), !kV.d.includes(VV)) throw new TypeError(`Invalid audio codec '${VV}'. Must be one of: ${kV.d.join(", ")}.`);
        this._codec = VV
      }
    }
    class dV extends IV {
      constructor(VV) {
        super(VV)
      }
      add(VV, GV) {
        if (!(VV instanceof iV.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (VV.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== GV && (!GV || "object" !== typeof GV)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, VV, GV)
      }
    }
    class XV extends lV {
      constructor(VV) {
        if (super(), !kV.s.includes(VV)) throw new TypeError(`Invalid subtitle codec '${VV}'. Must be one of: ${kV.s.join(", ")}.`);
        this._codec = VV
      }
    }
  },
  42881: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      f: () => yV,
      j: () => iV,
      n: () => KV,
      r: () => fV,
      s: () => IV
    });
    var kV = FV(42876);
    class iV {
      constructor(VV, GV) {
        if (this.data = VV, this.mimeType = GV, !(VV instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof GV) throw new TypeError("mimeType must be a string.")
      }
    }
    class lV {
      constructor(VV, GV, FV, kV) {
        if (this.data = VV, this.mimeType = GV, this.name = FV, this.description = kV, !(VV instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== GV && "string" !== typeof GV) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== FV && "string" !== typeof FV) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== kV && "string" !== typeof kV) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const fV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("tags must be an object.");
        if (void 0 !== VV.title && "string" !== typeof VV.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== VV.description && "string" !== typeof VV.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== VV.artist && "string" !== typeof VV.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== VV.album && "string" !== typeof VV.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== VV.albumArtist && "string" !== typeof VV.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== VV.trackNumber && (!Number.isInteger(VV.trackNumber) || VV.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== VV.tracksTotal && (!Number.isInteger(VV.tracksTotal) || VV.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== VV.discNumber && (!Number.isInteger(VV.discNumber) || VV.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== VV.discsTotal && (!Number.isInteger(VV.discsTotal) || VV.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== VV.genre && "string" !== typeof VV.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== VV.date && (!(VV.date instanceof Date) || Number.isNaN(VV.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== VV.beatsPerMinute && (!Number.isInteger(VV.beatsPerMinute) || VV.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== VV.lyrics && "string" !== typeof VV.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== VV.images) {
          if (!Array.isArray(VV.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const GV of VV.images) {
            if (!GV || "object" !== typeof GV) throw new TypeError("Each image in tags.images must be an object.");
            if (!(GV.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof GV.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(GV.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== VV.comment && "string" !== typeof VV.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== VV.raw) {
          if (!VV.raw || "object" !== typeof VV.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const GV of Object.values(VV.raw))
            if (null !== GV && "string" !== typeof GV && (!Array.isArray(GV) || !GV.every((VV => "string" === typeof VV))) && !(GV instanceof Uint8Array) && !(GV instanceof iV) && !(GV instanceof lV) && !(0, kV.Ob)(GV)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      KV = VV => void 0 === VV.title && void 0 === VV.description && void 0 === VV.artist && void 0 === VV.album && void 0 === VV.albumArtist && void 0 === VV.trackNumber && void 0 === VV.tracksTotal && void 0 === VV.discNumber && void 0 === VV.discsTotal && void 0 === VV.genre && void 0 === VV.beatsPerMinute && void 0 === VV.date && void 0 === VV.lyrics && (!VV.images || 0 === VV.images.length) && void 0 === VV.comment && (void 0 === VV.raw || 0 === Object.keys(VV.raw).length),
      yV = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      IV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("disposition must be an object.");
        if (void 0 !== VV.default && "boolean" !== typeof VV.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== VV.primary && "boolean" !== typeof VV.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== VV.forced && "boolean" !== typeof VV.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== VV.original && "boolean" !== typeof VV.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== VV.commentary && "boolean" !== typeof VV.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== VV.hearingImpaired && "boolean" !== typeof VV.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== VV.visuallyImpaired && "boolean" !== typeof VV.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42876: (VV, GV, FV) => {
    function kV(VV) {
      if (!VV) throw new Error("Assertion failed.")
    }
    FV.d(GV, {
      $b: () => YG,
      Bb: () => jG,
      Cb: () => dG,
      Cc: () => oV,
      D: () => TV,
      Dc: () => uV,
      Eb: () => kG,
      F: () => zV,
      H: () => cG,
      Hb: () => aV,
      Hc: () => XV,
      Jb: () => YV,
      K: () => TG,
      L: () => vV,
      Lb: () => qG,
      Lc: () => hV,
      Mc: () => bV,
      N: () => kV,
      Ob: () => SG,
      P: () => rV,
      Pb: () => eG,
      Pc: () => LV,
      Q: () => oG,
      Sb: () => gV,
      Sc: () => uG,
      T: () => EV,
      U: () => yV,
      V: () => xV,
      Wb: () => yG,
      Wc: () => HV,
      Xb: () => AG,
      Xc: () => nV,
      Y: () => rG,
      Yc: () => PV,
      Zc: () => pG,
      ab: () => gG,
      ad: () => cV,
      cc: () => eV,
      cd: () => pV,
      dc: () => sV,
      e: () => JV,
      eb: () => CV,
      ed: () => WG,
      gc: () => LG,
      i: () => BV,
      ib: () => RV,
      id: () => qV,
      kc: () => NV,
      l: () => fG,
      ld: () => tV,
      mb: () => lG,
      n: () => vG,
      nb: () => IV,
      o: () => KV,
      ob: () => WV,
      oc: () => jV,
      pd: () => OG,
      qb: () => QV,
      rb: () => SV,
      s: () => DV,
      sb: () => VG,
      sc: () => fV,
      sd: () => aG,
      tb: () => wG,
      tc: () => tG,
      u: () => lV,
      v: () => iG,
      vc: () => GG,
      wb: () => UV,
      wd: () => ZG,
      xb: () => MG,
      xc: () => ZV,
      xd: () => OV,
      z: () => mV,
      zc: () => wV
    });
    const iV = Math.PI / 180,
      lV = 180 / Math.PI,
      fV = VV => {
        const GV = (VV % 360 + 360) % 360;
        if (0 === GV || 90 === GV || 180 === GV || 270 === GV) return GV;
        throw new Error(`Invalid rotation ${VV}.`)
      },
      KV = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      yV = (VV, GV, FV) => {
        const [kV, iV, , lV, fV] = VV, KV = Math.abs(kV) * GV + Math.abs(lV) * FV, yV = Math.abs(iV) * GV + Math.abs(fV) * FV;
        return jV(jV(MV(-GV / 2, -FV / 2), VV), MV(KV / 2, yV / 2))
      },
      IV = VV => {
        const [GV, FV] = VV, kV = Math.atan2(FV, dV(VV) ? -GV : GV);
        return fV(bV(kV * lV, 90))
      },
      dV = VV => {
        const [GV, FV, , kV, iV] = VV;
        return GV * iV - FV * kV < 0
      },
      XV = VV => {
        const GV = VV * iV,
          FV = Math.round(Math.cos(GV)),
          kV = Math.round(Math.sin(GV));
        return [FV, kV, 0, -kV, FV, 0, 0, 0, 1]
      },
      MV = (VV, GV) => [1, 0, 0, 0, 1, 0, VV, GV, 1],
      LV = (VV, GV) => [VV, 0, 0, 0, GV, 0, 0, 0, 1],
      jV = (VV, GV) => {
        const FV = new Array(9);
        for (let kV = 0; kV < 3; kV++)
          for (let iV = 0; iV < 3; iV++) FV[3 * kV + iV] = VV[3 * kV] * GV[iV] + VV[3 * kV + 1] * GV[3 + iV] + VV[3 * kV + 2] * GV[6 + iV];
        return FV
      },
      RV = (VV, GV, FV, kV) => ({
        rotation: fV(VV + (GV ? -FV : FV)),
        flip: GV !== kV
      }),
      eV = VV => VV && VV[VV.length - 1],
      gV = VV => VV >= 0 && VV < 2 ** 32,
      YV = VV => VV >= -(2 ** 31) && VV < 2 ** 31,
      wV = VV => {
        let GV = 0;
        for (; 0 === VV.readBits(1) && GV < 32;) GV++;
        if (GV >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << GV) - 1 + VV.readBits(GV)
      },
      oV = VV => {
        const GV = wV(VV);
        return 0 === (1 & GV) ? -(GV >> 1) : GV + 1 >> 1
      },
      OV = (VV, GV, FV, kV) => {
        for (let iV = GV; iV < FV; iV++) {
          const GV = Math.floor(iV / 8);
          let lV = VV[GV];
          const fV = 7 - (7 & iV);
          lV &= ~(1 << fV), lV |= (kV & 1 << FV - iV - 1) >> FV - iV - 1 << fV, VV[GV] = lV
        }
      },
      tV = VV => VV.constructor === Uint8Array ? VV : ArrayBuffer.isView(VV) ? new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength) : new Uint8Array(VV),
      qV = VV => VV.constructor === DataView ? VV : ArrayBuffer.isView(VV) ? new DataView(VV.buffer, VV.byteOffset, VV.byteLength) : new DataView(VV),
      AV = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const GV = new Uint8Array(3 * VV.length);
          let FV = 0;
          for (let kV = 0; kV < VV.length; kV++) {
            let iV = VV.charCodeAt(kV);
            if (iV < 128) GV[FV++] = iV;
            else if (iV < 2048) GV[FV++] = 192 | iV >> 6, GV[FV++] = 128 | 63 & iV;
            else if (iV < 55296 || iV > 57343) GV[FV++] = 224 | iV >> 12, GV[FV++] = 128 | iV >> 6 & 63, GV[FV++] = 128 | 63 & iV;
            else {
              const lV = kV + 1 < VV.length ? VV.charCodeAt(kV + 1) : 0;
              iV < 56320 && lV >= 56320 && lV <= 57343 ? (iV = 65536 + (iV - 55296 << 10) + (lV - 56320), kV++, GV[FV++] = 240 | iV >> 18, GV[FV++] = 128 | iV >> 12 & 63, GV[FV++] = 128 | iV >> 6 & 63, GV[FV++] = 128 | 63 & iV) : (GV[FV++] = 239, GV[FV++] = 191, GV[FV++] = 189)
            }
          }
          return GV.slice(0, FV)
        }
      },
      TV = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const GV = VV.trim().toLowerCase();
          if ("utf-8" === GV || "utf8" === GV || "unicode-1-1-utf-8" === GV) this.encoding = "utf-8";
          else if ("utf-16le" === GV || "utf-16" === GV) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== GV) throw new RangeError(`The encoding label provided ('${VV}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(VV) {
          const GV = VV ? tV(VV) : new Uint8Array(0),
            FV = [];
          if ("utf-8" === this.encoding) {
            let VV = GV.length >= 3 && 239 === GV[0] && 187 === GV[1] && 191 === GV[2] ? 3 : 0;
            for (; VV < GV.length;) {
              const kV = GV[VV];
              if (kV < 128) {
                FV.push(kV), VV++;
                continue
              }
              let iV, lV;
              if (kV >= 194 && kV < 224) iV = 1, lV = 31 & kV;
              else if (kV >= 224 && kV < 240) iV = 2, lV = 15 & kV;
              else {
                if (!(kV >= 240 && kV < 245)) {
                  FV.push(65533), VV++;
                  continue
                }
                iV = 3, lV = 7 & kV
              }
              let fV = 224 === kV ? 160 : 240 === kV ? 144 : 128,
                KV = 237 === kV ? 159 : 244 === kV ? 143 : 191,
                yV = 1;
              for (; yV <= iV; yV++) {
                const FV = VV + yV < GV.length ? GV[VV + yV] : 0;
                if (FV < fV || FV > KV) break;
                lV = lV << 6 | 63 & FV, fV = 128, KV = 191
              }
              VV += yV, yV <= iV ? FV.push(65533) : lV >= 65536 ? (lV -= 65536, FV.push(55296 | lV >> 10, 56320 | 1023 & lV)) : FV.push(lV)
            }
          } else {
            const VV = "utf-16le" === this.encoding,
              kV = VV ? 255 : 254,
              iV = VV ? 254 : 255;
            let lV = GV.length >= 2 && GV[0] === kV && GV[1] === iV ? 2 : 0;
            for (; lV + 1 < GV.length;) {
              const kV = VV ? GV[lV] | GV[lV + 1] << 8 : GV[lV] << 8 | GV[lV + 1];
              if (lV += 2, kV >= 55296 && kV <= 56319) {
                const iV = lV + 1 < GV.length ? VV ? GV[lV] | GV[lV + 1] << 8 : GV[lV] << 8 | GV[lV + 1] : -1;
                iV >= 56320 && iV <= 57343 ? (FV.push(kV, iV), lV += 2) : FV.push(65533)
              } else kV >= 56320 && kV <= 57343 ? FV.push(65533) : FV.push(kV)
            }
            lV < GV.length && FV.push(65533)
          }
          let kV = "";
          for (let iV = 0; iV < FV.length; iV += 8192) kV += String.fromCharCode(...FV.slice(iV, iV + 8192));
          return kV
        }
      },
      cV = new TV,
      pV = new AV,
      aV = VV => {
        for (let GV = 0; GV < VV.length; GV++) {
          if (VV.charCodeAt(GV) > 255) return !1
        }
        return !0
      },
      BV = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      mV = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      DV = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      CV = VV => !VV || null == VV.primaries && null == VV.transfer && null == VV.matrix && null == VV.fullRange,
      UV = VV => VV instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && VV instanceof SharedArrayBuffer || ArrayBuffer.isView(VV);
    class JV {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let VV;
        const GV = new Promise((GV => {
            let FV = !1;
            VV = () => {
              FV || (GV(), this.pending--, FV = !0)
            }
          })),
          FV = this.currentPromise;
        return this.currentPromise = GV, this.pending++, await FV, VV
      }
    }
    const EV = VV => [...VV].map((VV => VV.toString(16).padStart(2, "0"))).join(""),
      uV = VV => (VV = (VV = (VV = (VV = (VV = VV >> 1 & 1431655765 | (1431655765 & VV) << 1) >> 2 & 858993459 | (858993459 & VV) << 2) >> 4 & 252645135 | (252645135 & VV) << 4) >> 8 & 16711935 | (16711935 & VV) << 8) >> 16 & 65535 | (65535 & VV) << 16) >>> 0,
      rV = (VV, GV, FV) => {
        let kV = 0,
          iV = VV.length - 1,
          lV = -1;
        for (; kV <= iV;) {
          const fV = kV + (iV - kV + 1) / 2 | 0;
          FV(VV[fV]) <= GV ? (lV = fV, kV = fV + 1) : iV = fV - 1
        }
        return lV
      },
      ZV = () => {
        let VV, GV;
        return {
          promise: new Promise(((FV, kV) => {
            VV = FV, GV = kV
          })),
          resolve: VV,
          reject: GV
        }
      },
      WV = (VV, GV) => {
        for (let FV = VV.length - 1; FV >= 0; FV--)
          if (GV(VV[FV])) return FV;
        return -1
      },
      vV = VV => {
        throw new Error(`Unexpected value: ${VV}`)
      },
      SV = (VV, GV, FV) => {
        const kV = VV.getUint8(GV),
          iV = VV.getUint8(GV + 1),
          lV = VV.getUint8(GV + 2);
        return FV ? kV | iV << 8 | lV << 16 : kV << 16 | iV << 8 | lV
      },
      PV = (VV, GV, FV, kV) => {
        FV >>>= 0, FV &= 16777215, kV ? (VV.setUint8(GV, 255 & FV), VV.setUint8(GV + 1, FV >>> 8 & 255), VV.setUint8(GV + 2, FV >>> 16 & 255)) : (VV.setUint8(GV, FV >>> 16 & 255), VV.setUint8(GV + 1, FV >>> 8 & 255), VV.setUint8(GV + 2, 255 & FV))
      },
      HV = (VV, GV, FV, kV) => {
        (FV = xV(FV, -8388608, 8388607)) < 0 && (FV = FV + 16777216 & 16777215), PV(VV, GV, FV, kV)
      },
      nV = (VV, GV, FV, kV) => {
        kV ? (VV.setUint32(GV + 0, FV, !0), VV.setInt32(GV + 4, Math.floor(FV / 2 ** 32), !0)) : (VV.setInt32(GV + 0, Math.floor(FV / 2 ** 32), !0), VV.setUint32(GV + 4, FV, !0))
      },
      xV = (VV, GV, FV) => Math.max(GV, Math.min(FV, VV)),
      sV = (VV, GV, FV) => VV + (GV - VV) * FV,
      NV = (VV, GV) => VV - Math.floor(VV / GV) * GV,
      zV = "und",
      bV = (VV, GV) => Math.round(VV / GV) * GV,
      hV = (VV, GV) => Math.round(VV * GV) / GV,
      QV = (VV, GV) => Math.floor(VV * GV) / GV,
      VG = VV => {
        let GV = 0;
        for (; VV;) GV++, VV >>= 1;
        return GV
      },
      GG = VV => {
        let GV = 0;
        for (; 0 !== VV;) VV &= VV - 1, GV++;
        return GV
      },
      FG = /^[a-z]{3}$/,
      kG = VV => FG.test(VV),
      iG = 1e6 * (1 + Number.EPSILON),
      lG = (VV, GV) => {
        const FV = VV < 0 ? -1 : 1;
        let kV = 0,
          iV = 1,
          lV = 1,
          fV = 0,
          KV = VV = Math.abs(VV);
        for (;;) {
          const VV = Math.floor(KV),
            yV = VV * lV + kV,
            IV = VV * fV + iV;
          if (IV > GV) return {
            num: FV * lV,
            den: fV
          };
          if (kV = lV, iV = fV, lV = yV, fV = IV, KV = 1 / (KV - VV), !isFinite(KV)) break
        }
        return {
          num: FV * lV,
          den: fV
        }
      };
    class fG {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(VV) {
        return this.currentPromise = this.currentPromise.then(VV)
      }
    }
    let KG = null;
    const yG = () => null !== KG ? KG : KG = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let IG = null;
    const dG = () => null !== IG ? IG : IG = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let XG = null;
    const MG = () => null !== XG ? XG : XG = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const LG = VV => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${VV} is not available in this environment.` : `${VV} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      jG = VV => VV instanceof DOMException && "QuotaExceededError" === VV.name && /reclaimed/i.test(VV.message),
      RG = (async () => {})().constructor,
      eG = VV => VV instanceof RG || VV instanceof Promise || "function" === typeof VV?.then,
      gG = (VV, GV) => -1 !== VV ? VV : GV,
      YG = function*(VV) {
        for (const GV in VV) {
          const FV = VV[GV];
          void 0 !== FV && (yield {
            key: GV,
            value: FV
          })
        }
      },
      wG = VV => {
        switch (VV.toLowerCase()) {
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
      oG = VV => {
        let GV = "";
        for (let FV = 0; FV < VV.length; FV++) GV += String.fromCharCode(VV[FV]);
        return btoa(GV)
      },
      OG = (VV, GV) => {
        if (VV.length !== GV.length) return !1;
        for (let FV = 0; FV < VV.length; FV++)
          if (VV[FV] !== GV[FV]) return !1;
        return !0
      },
      tG = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      qG = VV => "number" === typeof VV && !Number.isNaN(VV),
      AG = (VV, GV) => {
        if (GV.includes("://")) return GV;
        if (VV.includes("://")) {
          const GV = VV.indexOf("?"); - 1 !== GV && (VV = VV.slice(0, GV))
        }
        let FV;
        if (GV.startsWith("/")) {
          const kV = VV.indexOf("://");
          if (-1 === kV) FV = GV;
          else {
            const iV = VV.indexOf("/", kV + 3);
            FV = -1 === iV ? VV + GV : VV.slice(0, iV) + GV
          }
        } else {
          const kV = VV.lastIndexOf("/");
          FV = -1 === kV ? GV : VV.slice(0, kV + 1) + GV
        }
        let kV = "";
        const iV = FV.indexOf("://");
        if (-1 !== iV) {
          const VV = FV.indexOf("/", iV + 3); - 1 !== VV && (kV = FV.slice(0, VV), FV = FV.slice(VV))
        }
        const lV = FV.split("/"),
          fV = [];
        for (const KV of lV) ".." === KV ? fV.pop() : "." !== KV && fV.push(KV);
        return kV + fV.join("/")
      },
      TG = (VV, GV) => {
        let FV = -1,
          kV = 1 / 0;
        for (let iV = 0; iV < VV.length; iV++) {
          const lV = GV(VV[iV]);
          lV < kV && (kV = lV, FV = iV)
        }
        return FV
      },
      cG = (VV, GV) => {
        let FV = -1,
          kV = -1 / 0;
        for (let iV = 0; iV < VV.length; iV++) {
          const lV = GV(VV[iV]);
          lV > kV && (kV = lV, FV = iV)
        }
        return FV
      },
      pG = VV => {
        kV(Number.isInteger(VV.num)), kV(Number.isInteger(VV.den)), kV(0 !== VV.den);
        let GV = Math.abs(VV.num),
          FV = Math.abs(VV.den);
        for (; 0 !== FV;) {
          const VV = GV % FV;
          GV = FV, FV = VV
        }
        const iV = GV || 1;
        return {
          num: VV.num / iV,
          den: VV.den / iV
        }
      },
      aG = (VV, GV) => {
        if ("object" !== typeof VV || !VV) throw new TypeError(`${GV} must be an object.`);
        if (!Number.isInteger(VV.left) || VV.left < 0) throw new TypeError(`${GV}.left must be a non-negative integer.`);
        if (!Number.isInteger(VV.top) || VV.top < 0) throw new TypeError(`${GV}.top must be a non-negative integer.`);
        if (!Number.isInteger(VV.width) || VV.width < 0) throw new TypeError(`${GV}.width must be a non-negative integer.`);
        if (!Number.isInteger(VV.height) || VV.height < 0) throw new TypeError(`${GV}.height must be a non-negative integer.`)
      };
    let BG, mG = 1;
    const DG = new Map,
      CG = new Map,
      UG = () => "undefined" === typeof window,
      JG = () => {
        const VV = new Map,
          GV = new Map;
        self.onmessage = FV => {
          const kV = FV.data;
          switch (kV.type) {
            case "set-timeout": {
              const GV = setTimeout((() => {
                VV.delete(kV.timerId), self.postMessage({
                  type: "fire",
                  timerId: kV.timerId
                })
              }), kV.delay);
              VV.set(kV.timerId, GV)
            }
            break;
            case "set-interval": {
              const VV = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: kV.timerId
                })
              }), kV.delay);
              GV.set(kV.timerId, VV)
            }
            break;
            case "clear-timeout": {
              const GV = VV.get(kV.timerId);
              void 0 !== GV && (clearTimeout(GV), VV.delete(kV.timerId))
            }
            break;
            case "clear-interval": {
              const VV = GV.get(kV.timerId);
              void 0 !== VV && (clearInterval(VV), GV.delete(kV.timerId))
            }
          }
        }
      },
      EG = () => {
        if (BG) return BG;
        const VV = `(${JG.toString()})();`,
          GV = URL.createObjectURL(new Blob([VV], {
            type: "text/javascript"
          }));
        return BG = new Worker(GV), URL.revokeObjectURL(GV), BG.onmessage = VV => {
          const GV = VV.data,
            FV = DG.get(GV.timerId);
          if (FV) return DG.delete(GV.timerId), void FV();
          const kV = CG.get(GV.timerId);
          kV && kV()
        }, BG
      },
      uG = (VV, GV) => {
        if (UG()) return {
          id: setInterval(VV, GV)
        };
        const FV = mG++;
        return CG.set(FV, (() => {
          VV()
        })), EG().postMessage({
          type: "set-interval",
          timerId: FV,
          delay: GV
        }), {
          id: FV
        }
      },
      rG = VV => {
        UG() ? clearInterval(VV.id) : (kV("number" === typeof VV.id), CG.delete(VV.id), EG().postMessage({
          type: "clear-interval",
          timerId: VV.id
        }))
      },
      ZG = VV => new Promise((GV => setTimeout(GV, VV))),
      WG = VV => Array.isArray(VV) ? VV : [VV];
    class vG {
      constructor() {
        this._listeners = new Map
      }
      on(VV, GV, FV) {
        this._listeners.has(VV) || this._listeners.set(VV, new Set);
        const kV = {
          cX: GV,
          once: FV?.once ?? !1
        };
        return this._listeners.get(VV).add(kV), () => {
          this._listeners.get(VV)?.delete(kV)
        }
      }
      _emit() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        const [kV, iV] = GV, lV = this._listeners.get(kV);
        if (lV)
          for (const KV of lV) {
            try {
              KV.cX(iV)
            } catch (fV) {
              console.error(fV)
            }
            KV.once && lV.delete(KV)
          }
      }
    }
    const SG = VV => null !== VV && "object" === typeof VV && Object.getPrototypeOf(VV) === Object.prototype && Object.values(VV).every((VV => "string" === typeof VV))
  },
  42889: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => EF,
      e: () => uF,
      h: () => JF,
      j: () => CF,
      k: () => ZF
    });
    var kV = FV(42896),
      iV = FV(42912);
    var lV;
    ! function(VV) {
      VV[VV.FrameCount = 1] = "FrameCount", VV[VV.FileSize = 2] = "FileSize", VV[VV.Toc = 4] = "Toc"
    }(lV || (lV = {}));
    var fV = FV(42921),
      KV = FV(42876);
    class yV {
      constructor(VV, GV, FV, kV, iV) {
        this.bytes = VV, this.view = GV, this.offset = FV, this.start = kV, this.end = iV, this.bufferPos = kV - FV
      }
      static tempFromBytes(VV) {
        return new yV(VV, (0, KV.id)(VV), 0, 0, VV.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(VV) {
        this.bufferPos = VV - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(VV) {
        this.bufferPos += VV
      }
      slice(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - VV;
        if (VV < this.start || VV + GV > this.end) throw new RangeError("Slicing outside of original slice.");
        return new yV(this.bytes, this.view, this.offset, VV, VV + GV)
      }
    }
    const IV = (VV, GV) => {
        if (VV.filePos < VV.start || VV.filePos + GV > VV.end) throw new RangeError(`Tried reading [${VV.filePos}, ${VV.filePos+GV}), but slice is [${VV.start}, ${VV.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      dV = (VV, GV) => {
        IV(VV, GV);
        const FV = VV.bytes.subarray(VV.bufferPos, VV.bufferPos + GV);
        return VV.bufferPos += GV, FV
      };
    var XV, MV;
    ! function(VV) {
      VV[VV.Unsynchronisation = 128] = "Unsynchronisation", VV[VV.ExtendedHeader = 64] = "ExtendedHeader", VV[VV.ExperimentalIndicator = 32] = "ExperimentalIndicator", VV[VV.Footer = 16] = "Footer"
    }(XV || (XV = {})),
    function(VV) {
      VV[VV.ISO_8859_1 = 0] = "ISO_8859_1", VV[VV.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", VV[VV.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", VV[VV.UTF_8 = 3] = "UTF_8"
    }(MV || (MV = {}));
    var LV = FV(42881);
    class jV {
      constructor(VV) {
        this.mutex = new KV.e, this.trackTimestampInfo = new WeakMap, this.output = VV
      }
      onTrackClose(VV) {}
      validateTimestamp(VV, GV, FV) {
        let kV = this.trackTimestampInfo.get(VV);
        if (kV) {
          if (FV && (kV.maxTimestampBeforeLastKeyPacket = kV.maxTimestamp), null !== kV.maxTimestampBeforeLastKeyPacket && GV < kV.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${GV}s, but largest timestamp is ${kV.maxTimestampBeforeLastKeyPacket}s.`);
          kV.maxTimestamp = Math.max(kV.maxTimestamp, GV)
        } else {
          if (!FV) throw new Error("First packet must be a key packet.");
          kV = {
            maxTimestamp: GV,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(VV, kV)
        }
      }
    }
    var RV = FV(42915),
      eV = FV(42903);
    var gV = FV(42937),
      YV = FV(42928);
    class wV {
      constructor(VV) {
        this.writer = VV, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(VV) {
        this.helperView.setUint32(0, VV, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(VV) {
        this.helperView.setUint32(0, Math.floor(VV / 2 ** 32), !1), this.helperView.setUint32(4, VV, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(VV) {
        for (let GV = 0; GV < VV.length; GV++) this.helperView.setUint8(GV % 8, VV.charCodeAt(GV)), GV % 8 === 7 && this.writer.write(this.helper);
        VV.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, VV.length % 8))
      }
      writeBox(VV) {
        if (this.offsets.set(VV, this.writer.getPos()), VV.contents && !VV.children) this.writeBoxHeader(VV, VV.size ?? VV.contents.byteLength + 8), this.writer.write(VV.contents);
        else {
          const GV = this.writer.getPos();
          if (this.writeBoxHeader(VV, 0), VV.contents && this.writer.write(VV.contents), VV.children)
            for (const iV of VV.children) iV && this.writeBox(iV);
          const FV = this.writer.getPos(),
            kV = VV.size ?? FV - GV;
          this.writer.seek(GV), this.writeBoxHeader(VV, kV), this.writer.seek(FV)
        }
      }
      writeBoxHeader(VV, GV) {
        this.writeU32(VV.largeSize ? 1 : GV), this.writeAscii(VV.type), VV.largeSize && this.writeU64(GV)
      }
      measureBoxHeader(VV) {
        return 8 + (VV.largeSize ? 8 : 0)
      }
      patchBox(VV) {
        const GV = this.offsets.get(VV);
        (0, KV.N)(void 0 !== GV);
        const FV = this.writer.getPos();
        this.writer.seek(GV), this.writeBox(VV), this.writer.seek(FV)
      }
      measureBox(VV) {
        if (VV.contents && !VV.children) {
          return this.measureBoxHeader(VV) + VV.contents.byteLength
        } {
          let GV = this.measureBoxHeader(VV);
          if (VV.contents && (GV += VV.contents.byteLength), VV.children)
            for (const FV of VV.children) FV && (GV += this.measureBox(FV));
          return GV
        }
      }
    }
    const oV = new Uint8Array(8),
      OV = new DataView(oV.buffer),
      tV = VV => [(VV % 256 + 256) % 256],
      qV = VV => (OV.setUint16(0, VV, !1), [oV[0], oV[1]]),
      AV = VV => (OV.setInt16(0, VV, !1), [oV[0], oV[1]]),
      TV = VV => (OV.setUint32(0, VV, !1), [oV[1], oV[2], oV[3]]),
      cV = VV => (OV.setUint32(0, VV, !1), [oV[0], oV[1], oV[2], oV[3]]),
      pV = VV => (OV.setInt32(0, VV, !1), [oV[0], oV[1], oV[2], oV[3]]),
      aV = VV => (OV.setUint32(0, Math.floor(VV / 2 ** 32), !1), OV.setUint32(4, VV, !1), [oV[0], oV[1], oV[2], oV[3], oV[4], oV[5], oV[6], oV[7]]),
      BV = VV => (OV.setInt32(0, Math.floor(VV / 2 ** 32), !1), OV.setUint32(4, VV, !1), [oV[0], oV[1], oV[2], oV[3], oV[4], oV[5], oV[6], oV[7]]),
      mV = VV => (OV.setInt16(0, 256 * VV, !1), [oV[0], oV[1]]),
      DV = VV => (OV.setInt32(0, 65536 * VV, !1), [oV[0], oV[1], oV[2], oV[3]]),
      CV = VV => (OV.setInt32(0, 2 ** 30 * VV, !1), [oV[0], oV[1], oV[2], oV[3]]),
      UV = (VV, GV) => {
        const FV = [];
        let kV = VV;
        do {
          let VV = 127 & kV;
          kV >>= 7, FV.length > 0 && (VV |= 128), FV.push(VV), void 0 !== GV && GV--
        } while (kV > 0 || GV);
        return FV.reverse()
      },
      JV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FV = Array(VV.length).fill(null).map(((GV, FV) => VV.charCodeAt(FV)));
        return GV && FV.push(0), FV
      },
      EV = VV => [DV(VV[0]), DV(VV[1]), CV(VV[2]), DV(VV[3]), DV(VV[4]), CV(VV[5]), DV(VV[6]), DV(VV[7]), CV(VV[8])],
      uV = (VV, GV, FV) => ({
        type: VV,
        contents: GV && new Uint8Array(GV.flat(10)),
        children: FV
      }),
      rV = (VV, GV, FV, kV, iV) => uV(VV, [tV(GV), TV(FV), kV ?? []], iV),
      ZV = () => uV("styp", [JV("iso5"), cV(0), JV("iso5"), JV("iso6"), JV("mp41"), JV("cmfc"), JV("dash")]),
      WV = (VV, GV) => {
        const FV = Math.max(0, VV.minWrittenTimestamp);
        let kV = Math.max(0, VV.maxWrittenEndTimestamp - FV);
        return Number.isFinite(kV) || (kV = 0), rV("sidx", 1, 0, [cV(1), cV(dF), aV(MF(FV, dF)), aV(0), qV(0), qV(1), cV(2147483647 & GV), cV(MF(kV, dF)), cV(0)])
      },
      vV = VV => ({
        type: "mdat",
        largeSize: VV
      }),
      SV = VV => uV("moov", void 0, [PV(VV.creationTime, VV.trackDatas), ...VV.trackDatas.map((GV => HV(GV, VV.creationTime))), VV.isFragmented ? mG(VV.trackDatas) : null, nG(VV)]),
      PV = (VV, GV) => {
        const FV = Math.max(0, ...GV.map((VV => Math.max(0, MF(LF(VV), dF) + MF(VV.startTimestampOffset ?? 0, dF))))),
          kV = Math.max(0, ...GV.map((VV => VV.track.id))) + 1,
          iV = !(0, KV.Sb)(VV) || !(0, KV.Sb)(FV),
          lV = iV ? aV : cV;
        return rV("mvhd", +iV, 0, [lV(VV), lV(VV), cV(dF), lV(FV), DV(1), mV(1), Array(10).fill(0), EV(KV.o), Array(24).fill(0), cV(kV)])
      },
      HV = (VV, GV) => {
        const FV = XF(VV),
          kV = null !== VV.startTimestampOffset && 0 !== VV.startTimestampOffset;
        return uV("trak", void 0, [nV(VV, GV), kV ? xV(VV) : null, sV(VV, GV), void 0 !== FV.name ? uV("udta", void 0, [uV("name", [...KV.cd.encode(FV.name)])]) : null])
      },
      nV = (VV, GV) => {
        const FV = Math.max(0, MF(LF(VV), dF) + MF(VV.startTimestampOffset ?? 0, dF)),
          kV = !(0, KV.Sb)(GV) || !(0, KV.Sb)(FV),
          iV = kV ? aV : cV;
        let lV;
        if ("video" === VV.type && VV.track.metadata.transformationMatrix) lV = VV.track.metadata.transformationMatrix;
        else if ("video" === VV.type) {
          const {
            rotation: GV,
            flip: FV
          } = VV.track.metadata, kV = (0, KV.oc)((0, KV.Hc)(GV ?? 0), (0, KV.Pc)(FV ? -1 : 1, 1));
          lV = (0, KV.U)(kV, VV.info.width, VV.info.height)
        } else lV = KV.o;
        let fV = 2;
        !1 !== VV.track.metadata.disposition?.default && (fV |= 1);
        const yV = "video" === VV.type ? 0 : "audio" === VV.type ? 1 : "subtitle" === VV.type ? 2 : (0, KV.L)(VV);
        return rV("tkhd", +kV, fV, [iV(GV), iV(GV), cV(VV.track.id), cV(0), iV(FV), Array(8).fill(0), qV(0), qV(yV), mV("audio" === VV.type ? 1 : 0), qV(0), EV(lV), DV("video" === VV.type ? VV.info.width : 0), DV("video" === VV.type ? VV.info.height : 0)])
      },
      xV = VV => {
        const GV = VV.startTimestampOffset;
        if ((0, KV.N)(null !== GV), GV > 0) {
          const FV = MF(GV, dF),
            kV = MF(LF(VV), dF),
            iV = !(0, KV.Sb)(FV) || !(0, KV.Sb)(kV),
            lV = iV ? aV : cV,
            fV = iV ? BV : pV;
          return uV("edts", void 0, [rV("elst", iV ? 1 : 0, 0, [cV(2), lV(FV), fV(-1), DV(1), lV(kV), fV(0), DV(1)])])
        } {
          const FV = MF(-GV, VV.timescale),
            kV = Math.max(0, MF(LF(VV), dF) + MF(GV, dF)),
            iV = !(0, KV.Jb)(FV) || !(0, KV.Sb)(kV),
            lV = iV ? aV : cV,
            fV = iV ? BV : pV;
          return uV("edts", void 0, [rV("elst", iV ? 1 : 0, 0, [cV(1), lV(kV), fV(FV), DV(1)])])
        }
      },
      sV = (VV, GV) => uV("mdia", void 0, [NV(VV, GV), hV(!0, zV[VV.type], bV[VV.type]), QV(VV)]),
      NV = (VV, GV) => {
        const FV = MF(LF(VV), VV.timescale),
          kV = !(0, KV.Sb)(GV) || !(0, KV.Sb)(FV),
          iV = kV ? aV : cV;
        return rV("mdhd", +kV, 0, [iV(GV), iV(GV), cV(VV.timescale), iV(FV), qV(fF(VV.track.metadata.languageCode ?? KV.F)), qV(0)])
      },
      zV = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      bV = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      hV = function(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return rV("hdlr", 0, 0, [VV ? JV("mhlr") : cV(0), JV(GV), JV(kV), cV(0), cV(0), JV(FV, !0)])
      },
      QV = VV => uV("minf", void 0, [VG[VV.type](), GG(), iG(VV)]),
      VG = {
        video: () => rV("vmhd", 0, 1, [qV(0), qV(0), qV(0), qV(0)]),
        audio: () => rV("smhd", 0, 0, [qV(0), qV(0)]),
        subtitle: () => rV("nmhd", 0, 0)
      },
      GG = () => uV("dinf", void 0, [FG()]),
      FG = () => rV("dref", 0, 0, [cV(1)], [kG()]),
      kG = () => rV("url ", 0, 1),
      iG = VV => {
        const GV = VV.compositionTimeOffsetTable.length > 1 || VV.compositionTimeOffsetTable.some((VV => 0 !== VV.sampleCompositionTimeOffset));
        return uV("stbl", void 0, [lG(VV), qG(VV), GV ? aG(VV) : null, GV ? BG(VV) : null, TG(VV), cG(VV), pG(VV), AG(VV)])
      },
      lG = VV => {
        let GV;
        if ("video" === VV.type) GV = fG(VF(VV.track.source._codec, VV.info.decoderConfig.codec), VV);
        else if ("audio" === VV.type) {
          const FV = FF(VV.track.source._codec, VV.info.decoderConfig.codec, VV.muxer.isQuickTime);
          (0, KV.N)(FV), GV = XG(FV, VV)
        } else "subtitle" === VV.type && (GV = tG(iF[VV.track.source._codec], VV));
        return (0, KV.N)(GV), rV("stsd", 0, 0, [cV(1)], [GV])
      },
      fG = (VV, GV) => uV(VV, [Array(6).fill(0), qV(1), qV(0), qV(0), Array(12).fill(0), qV(GV.info.width), qV(GV.info.height), cV(4718592), cV(4718592), cV(0), qV(1), tV(YV.e.length), JV(YV.e), Array(31 - YV.e.length).fill(0), qV(GV.info.hasAlphaChannel ? 32 : 24), AV(65535)], [GF[GV.track.source._codec]?.(GV) ?? null, yG(GV), (0, KV.eb)(GV.info.decoderConfig.colorSpace) ? null : IG(GV), KG(GV)]),
      KG = VV => 0 === VV.avgBitrate && 0 === VV.maxBitrate ? null : uV("btrt", [cV(0), cV(VV.maxBitrate), cV(VV.avgBitrate)]),
      yG = VV => VV.info.pixelAspectRatio.num === VV.info.pixelAspectRatio.den ? null : uV("pasp", [cV(VV.info.pixelAspectRatio.num), cV(VV.info.pixelAspectRatio.den)]),
      IG = VV => {
        const GV = VV.info.decoderConfig.colorSpace;
        return uV("colr", [JV(VV.muxer.isQuickTime ? "nclc" : "nclx"), qV(null != GV?.primaries ? KV.i[GV.primaries] : 2), qV(null != GV?.transfer ? KV.z[GV.transfer] : 2), qV(null != GV?.matrix ? KV.s[GV.matrix] : 2), VV.muxer.isQuickTime ? [] : tV((GV?.fullRange ? 1 : 0) << 7)])
      },
      dG = VV => {
        if (!VV.info.decoderConfig) return null;
        const GV = VV.info.decoderConfig,
          FV = GV.codec.split("."),
          kV = Number(FV[1]),
          iV = Number(FV[2]),
          lV = (Number(FV[3]) << 4) + ((FV[4] ? Number(FV[4]) : 1) << 1) + (FV[8] ? Number(FV[8]) : Number(GV.colorSpace?.fullRange ?? 0)),
          fV = FV[5] ? Number(FV[5]) : GV.colorSpace?.primaries ? KV.i[GV.colorSpace.primaries] : 1,
          yV = FV[6] ? Number(FV[6]) : GV.colorSpace?.transfer ? KV.z[GV.colorSpace.transfer] : 1,
          IV = FV[7] ? Number(FV[7]) : GV.colorSpace?.matrix ? KV.s[GV.colorSpace.matrix] : 1;
        return rV("vpcC", 1, 0, [tV(kV), tV(iV), tV(lV), tV(fV), tV(yV), tV(IV), qV(0)])
      },
      XG = (VV, GV) => {
        let FV, kV = 0,
          lV = 16;
        const fV = iV.o.includes(GV.track.source._codec);
        if (fV) {
          const VV = GV.track.source._codec,
            {
              sampleSize: FV
            } = (0, iV.V)(VV);
          lV = 8 * FV, lV > 16 && (kV = 1)
        }
        if (GV.muxer.isQuickTime && (kV = 1), 0 === kV) FV = [Array(6).fill(0), qV(1), qV(kV), qV(0), cV(0), qV(GV.info.numberOfChannels), qV(lV), qV(0), qV(0), qV(GV.info.sampleRate < 65536 ? GV.info.sampleRate : 0), qV(0)];
        else {
          const VV = fV ? 0 : -2;
          FV = [Array(6).fill(0), qV(1), qV(kV), qV(0), cV(0), qV(GV.info.numberOfChannels), qV(Math.min(lV, 16)), AV(VV), qV(0), qV(GV.info.sampleRate < 65536 ? GV.info.sampleRate : 0), qV(0), fV ? [cV(1), cV(lV / 8), cV(GV.info.numberOfChannels * lV / 8)] : [cV(0), cV(0), cV(0)], cV(2)]
        }
        return uV(VV, FV, [kF(GV.track.source._codec, GV.muxer.isQuickTime)?.(GV) ?? null, KG(GV)])
      },
      MG = VV => {
        let GV;
        switch (VV.track.source._codec) {
          case "aac":
            GV = 64;
            break;
          case "mp3":
            GV = 107;
            break;
          case "vorbis":
            GV = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${VV.track.source._codec}`)
        }
        let FV = [...tV(GV), ...tV(21), ...TV(0), ...cV(VV.maxBitrate), ...cV(VV.avgBitrate)];
        if (VV.info.decoderConfig.description) {
          const GV = (0, KV.ld)(VV.info.decoderConfig.description);
          FV = [...FV, ...tV(5), ...UV(GV.byteLength), ...GV]
        }
        return FV = [...qV(1), ...tV(0), ...tV(4), ...UV(FV.length), ...FV, ...tV(6), ...tV(1), ...tV(2)], FV = [...tV(3), ...UV(FV.length), ...FV], rV("esds", 0, 0, FV)
      },
      LG = VV => uV("wave", void 0, [jG(VV), RG(VV), uV("\0\0\0\0")]),
      jG = VV => uV("frma", [JV(FF(VV.track.source._codec, VV.info.decoderConfig.codec, VV.muxer.isQuickTime))]),
      RG = VV => {
        const {
          littleEndian: GV
        } = (0, iV.V)(VV.track.source._codec);
        return uV("enda", [qV(+GV)])
      },
      eG = VV => {
        let GV = VV.info.numberOfChannels,
          FV = 3840,
          kV = VV.info.sampleRate,
          iV = 0,
          lV = 0,
          fV = new Uint8Array(0);
        const yV = VV.info.decoderConfig?.description;
        if (yV) {
          (0, KV.N)(yV.byteLength >= 18);
          const VV = (0, KV.ld)(yV),
            IV = (0, RV.ib)(VV);
          GV = IV.outputChannelCount, FV = IV.preSkip, kV = IV.inputSampleRate, iV = IV.outputGain, lV = IV.channelMappingFamily, IV.channelMappingTable && (fV = IV.channelMappingTable)
        }
        return uV("dOps", [tV(0), tV(GV), qV(FV), cV(kV), AV(iV), tV(lV), ...fV])
      },
      gG = VV => {
        const GV = VV.info.decoderConfig?.description;
        (0, KV.N)(GV);
        const FV = (0, KV.ld)(GV);
        return rV("dfLa", 0, 0, [...FV.subarray(4)])
      },
      YG = VV => {
        const {
          littleEndian: GV,
          sampleSize: FV
        } = (0, iV.V)(VV.track.source._codec);
        return rV("pcmC", 0, 0, [tV(+GV), tV(8 * FV)])
      },
      wG = VV => {
        (0, KV.N)(VV.info.primingPacket);
        const GV = (0, RV.ab)(VV.info.primingPacket.data);
        if (!GV) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const FV = new Uint8Array(3),
          kV = new eV.c(FV);
        return kV.writeBits(2, GV.fscod), kV.writeBits(5, GV.bsid), kV.writeBits(3, GV.bsmod), kV.writeBits(3, GV.acmod), kV.writeBits(1, GV.lfeon), kV.writeBits(5, GV.bitRateCode), kV.writeBits(5, 0), uV("dac3", [...FV])
      },
      oG = VV => {
        (0, KV.N)(VV.info.primingPacket);
        const GV = (0, RV.fb)(VV.info.primingPacket.data);
        if (!GV) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let FV = 16;
        for (const fV of GV.substreams) FV += 23, fV.numDepSub > 0 ? FV += 9 : FV += 1;
        const kV = Math.ceil(FV / 8),
          iV = new Uint8Array(kV),
          lV = new eV.c(iV);
        lV.writeBits(13, GV.dataRate), lV.writeBits(3, GV.substreams.length - 1);
        for (const fV of GV.substreams) lV.writeBits(2, fV.fscod), lV.writeBits(5, fV.bsid), lV.writeBits(1, 0), lV.writeBits(1, 0), lV.writeBits(3, fV.bsmod), lV.writeBits(3, fV.acmod), lV.writeBits(1, fV.lfeon), lV.writeBits(3, 0), lV.writeBits(4, fV.numDepSub), fV.numDepSub > 0 ? lV.writeBits(9, fV.chanLoc) : lV.writeBits(1, 0);
        return uV("dec3", [...iV])
      },
      OG = VV => {
        (0, KV.N)(VV.info.primingPacket);
        const GV = (0, RV.db)(VV.info.primingPacket.data);
        if (!GV) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return uV("ddts", [...(0, RV.o)(GV)])
      },
      tG = (VV, GV) => uV(VV, [Array(6).fill(0), qV(1)], [lF[GV.track.source._codec](GV), KG(GV)]),
      qG = VV => rV("stts", 0, 0, [cV(VV.timeToSampleTable.length), VV.timeToSampleTable.map((VV => [cV(VV.sampleCount), cV(VV.sampleDelta)]))]),
      AG = VV => {
        if (VV.samples.every((VV => "key" === VV.type))) return null;
        const GV = [...VV.samples.entries()].filter((VV => {
          let [, GV] = VV;
          return "key" === GV.type
        }));
        return rV("stss", 0, 0, [cV(GV.length), GV.map((VV => {
          let [GV] = VV;
          return cV(GV + 1)
        }))])
      },
      TG = VV => rV("stsc", 0, 0, [cV(VV.compactlyCodedChunkTable.length), VV.compactlyCodedChunkTable.map((VV => [cV(VV.firstChunk), cV(VV.samplesPerChunk), cV(1)]))]),
      cG = VV => {
        if ("audio" === VV.type && VV.info.requiresPcmTransformation) {
          const {
            sampleSize: GV
          } = (0, iV.V)(VV.track.source._codec);
          return rV("stsz", 0, 0, [cV(GV * VV.info.numberOfChannels), cV(VV.samples.reduce(((GV, FV) => GV + MF(FV.duration, VV.timescale)), 0))])
        }
        return rV("stsz", 0, 0, [cV(0), cV(VV.samples.length), VV.samples.map((VV => cV(VV.size)))])
      },
      pG = VV => VV.finalizedChunks.length > 0 && (0, KV.cc)(VV.finalizedChunks).offset >= 2 ** 32 ? rV("co64", 0, 0, [cV(VV.finalizedChunks.length), VV.finalizedChunks.map((VV => aV(VV.offset)))]) : rV("stco", 0, 0, [cV(VV.finalizedChunks.length), VV.finalizedChunks.map((VV => cV(VV.offset)))]),
      aG = VV => rV("ctts", 1, 0, [cV(VV.compositionTimeOffsetTable.length), VV.compositionTimeOffsetTable.map((VV => [cV(VV.sampleCount), pV(VV.sampleCompositionTimeOffset)]))]),
      BG = VV => {
        let GV = 1 / 0,
          FV = -1 / 0,
          kV = 1 / 0,
          iV = -1 / 0;
        (0, KV.N)(VV.compositionTimeOffsetTable.length > 0), (0, KV.N)(VV.samples.length > 0);
        for (let fV = 0; fV < VV.compositionTimeOffsetTable.length; fV++) {
          const kV = VV.compositionTimeOffsetTable[fV];
          GV = Math.min(GV, kV.sampleCompositionTimeOffset), FV = Math.max(FV, kV.sampleCompositionTimeOffset)
        }
        for (let fV = 0; fV < VV.samples.length; fV++) {
          const GV = VV.samples[fV];
          kV = Math.min(kV, MF(GV.timestamp, VV.timescale)), iV = Math.max(iV, MF(GV.timestamp + GV.duration, VV.timescale))
        }
        const lV = Math.max(-GV, 0);
        return iV >= 2 ** 31 ? null : rV("cslg", 0, 0, [pV(lV), pV(GV), pV(FV), pV(kV), pV(iV)])
      },
      mG = VV => uV("mvex", void 0, VV.map(DG)),
      DG = VV => rV("trex", 0, 0, [cV(VV.track.id), cV(1), cV(0), cV(0), cV(0)]),
      CG = (VV, GV) => uV("moof", void 0, [UG(VV), ...GV.map(EG)]),
      UG = VV => rV("mfhd", 0, 0, [cV(VV)]),
      JG = VV => {
        let GV = 0,
          FV = 0;
        const kV = "delta" === VV.type;
        return FV |= +kV, GV |= kV ? 1 : 2, GV << 24 | FV << 16
      },
      EG = VV => uV("traf", void 0, [uG(VV), rG(VV), ZG(VV)]),
      uG = VV => {
        (0, KV.N)(VV.currentChunk);
        let GV = 0;
        GV |= 8, GV |= 16, GV |= 32, GV |= 131072;
        const FV = VV.currentChunk.samples[1] ?? VV.currentChunk.samples[0],
          kV = {
            duration: FV.timescaleUnitsToNextSample,
            size: FV.size,
            flags: JG(FV)
          };
        return rV("tfhd", 0, 131128, [cV(VV.track.id), cV(kV.duration), cV(kV.size), cV(kV.flags)])
      },
      rG = VV => ((0, KV.N)(VV.currentChunk), rV("tfdt", 1, 0, [aV(MF(VV.currentChunk.startTimestamp, VV.timescale))])),
      ZG = VV => {
        (0, KV.N)(VV.currentChunk);
        const GV = VV.currentChunk.samples.map((VV => VV.timescaleUnitsToNextSample)),
          FV = VV.currentChunk.samples.map((VV => VV.size)),
          kV = VV.currentChunk.samples.map(JG),
          iV = VV.currentChunk.samples.map((GV => MF(GV.timestamp - GV.decodeTimestamp, VV.timescale))),
          lV = new Set(GV),
          fV = new Set(FV),
          yV = new Set(kV),
          IV = new Set(iV),
          dV = 2 === yV.size && kV[0] !== kV[1],
          XV = lV.size > 1,
          MV = fV.size > 1,
          LV = !dV && yV.size > 1,
          jV = IV.size > 1 || [...IV].some((VV => 0 !== VV));
        let RV = 0;
        return RV |= 1, RV |= 4 * +dV, RV |= 256 * +XV, RV |= 512 * +MV, RV |= 1024 * +LV, RV |= 2048 * +jV, rV("trun", 1, RV, [cV(VV.currentChunk.samples.length), cV(VV.currentChunk.offset - VV.currentChunk.moofOffset || 0), dV ? cV(kV[0]) : [], VV.currentChunk.samples.map(((VV, lV) => [XV ? cV(GV[lV]) : [], MV ? cV(FV[lV]) : [], LV ? cV(kV[lV]) : [], jV ? pV(iV[lV]) : []]))])
      },
      WG = VV => rV("tfra", 1, 0, [cV(VV.track.id), cV(63), cV(VV.finalizedChunks.length), VV.finalizedChunks.map((GV => [aV(MF(GV.samples[0].timestamp, VV.timescale)), aV(GV.moofOffset), cV(GV.trafIndex + 1), cV(1), cV(1)]))]),
      vG = () => rV("mfro", 0, 0, [cV(0)]),
      SG = () => uV("vtte"),
      PG = (VV, GV, FV, kV, iV) => uV("vttc", void 0, [null !== iV ? uV("vsid", [pV(iV)]) : null, null !== FV ? uV("iden", [...KV.cd.encode(FV)]) : null, null !== GV ? uV("ctim", [...KV.cd.encode((0, gV.f)(GV))]) : null, null !== kV ? uV("sttg", [...KV.cd.encode(kV)]) : null, uV("payl", [...KV.cd.encode(VV)])]),
      HG = VV => uV("vtta", [...KV.cd.encode(VV)]),
      nG = VV => {
        const GV = [],
          FV = VV.format._options.metadataFormat ?? "auto",
          kV = VV.output._metadataTags;
        if ("mdir" === FV || "auto" === FV && !VV.isQuickTime) {
          const VV = bG(kV);
          VV && GV.push(VV)
        } else if ("mdta" === FV) {
          const VV = hG(kV);
          VV && GV.push(VV)
        } else("udta" === FV || "auto" === FV && VV.isQuickTime) && xG(GV, VV.output._metadataTags);
        return 0 === GV.length ? null : uV("udta", void 0, GV)
      },
      xG = (VV, GV) => {
        for (const {
            key: FV,
            value: kV
          }
          of(0, KV.$b)(GV)) switch (FV) {
          case "title":
            VV.push(sG("\xa9nam", kV));
            break;
          case "description":
            VV.push(sG("\xa9des", kV));
            break;
          case "artist":
            VV.push(sG("\xa9ART", kV));
            break;
          case "album":
            VV.push(sG("\xa9alb", kV));
            break;
          case "albumArtist":
            VV.push(sG("albr", kV));
            break;
          case "genre":
            VV.push(sG("\xa9gen", kV));
            break;
          case "date":
            VV.push(sG("\xa9day", kV.toISOString().slice(0, 10)));
            break;
          case "comment":
            VV.push(sG("\xa9cmt", kV));
            break;
          case "lyrics":
            VV.push(sG("\xa9lyr", kV));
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
            (0, KV.L)(FV)
        }
        if (GV.raw)
          for (const FV in GV.raw) {
            const kV = GV.raw[FV];
            null == kV || 4 !== FV.length || VV.some((VV => VV.type === FV)) || ("string" === typeof kV ? VV.push(sG(FV, kV)) : kV instanceof Uint8Array && VV.push(uV(FV, Array.from(kV))))
          }
      },
      sG = (VV, GV) => {
        const FV = KV.cd.encode(GV);
        return uV(VV, [qV(FV.length), qV(fF("und")), Array.from(FV)])
      },
      NG = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      zG = (VV, GV) => {
        const FV = [];
        for (const {
            key: kV,
            value: iV
          }
          of(0, KV.$b)(VV)) switch (kV) {
          case "title":
            FV.push({
              key: GV ? "title" : "\xa9nam",
              value: QG(iV)
            });
            break;
          case "description":
            FV.push({
              key: GV ? "description" : "\xa9des",
              value: QG(iV)
            });
            break;
          case "artist":
            FV.push({
              key: GV ? "artist" : "\xa9ART",
              value: QG(iV)
            });
            break;
          case "album":
            FV.push({
              key: GV ? "album" : "\xa9alb",
              value: QG(iV)
            });
            break;
          case "albumArtist":
            FV.push({
              key: GV ? "album_artist" : "aART",
              value: QG(iV)
            });
            break;
          case "comment":
            FV.push({
              key: GV ? "comment" : "\xa9cmt",
              value: QG(iV)
            });
            break;
          case "genre":
            FV.push({
              key: GV ? "genre" : "\xa9gen",
              value: QG(iV)
            });
            break;
          case "beatsPerMinute":
            GV || FV.push({
              key: "tmpo",
              value: uV("data", [cV(21), cV(0), qV(iV)])
            });
            break;
          case "lyrics":
            FV.push({
              key: GV ? "lyrics" : "\xa9lyr",
              value: QG(iV)
            });
            break;
          case "date":
            FV.push({
              key: GV ? "date" : "\xa9day",
              value: QG(iV.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const VV of iV) "coverFront" === VV.kind && FV.push({
              key: "covr",
              value: uV("data", [cV(NG[VV.mimeType] ?? 0), cV(0), Array.from(VV.data)])
            });
            break;
          case "trackNumber":
            if (GV) {
              const GV = void 0 !== VV.tracksTotal ? `${iV}/${VV.tracksTotal}` : iV.toString();
              FV.push({
                key: "track",
                value: QG(GV)
              })
            } else FV.push({
              key: "trkn",
              value: uV("data", [cV(0), cV(0), qV(0), qV(iV), qV(VV.tracksTotal ?? 0), qV(0)])
            });
            break;
          case "discNumber":
            GV || FV.push({
              key: "disc",
              value: uV("data", [cV(0), cV(0), qV(0), qV(iV), qV(VV.discsTotal ?? 0), qV(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, KV.L)(kV)
        }
        if (VV.raw)
          for (const kV in VV.raw) {
            const iV = VV.raw[kV];
            null == iV || !GV && 4 !== kV.length || FV.some((VV => VV.key === kV)) || ("string" === typeof iV ? FV.push({
              key: kV,
              value: QG(iV)
            }) : iV instanceof Uint8Array ? FV.push({
              key: kV,
              value: uV("data", [cV(0), cV(0), Array.from(iV)])
            }) : iV instanceof LV.j && FV.push({
              key: kV,
              value: uV("data", [cV(NG[iV.mimeType] ?? 0), cV(0), Array.from(iV.data)])
            }))
          }
        return FV
      },
      bG = VV => {
        const GV = zG(VV, !1);
        return 0 === GV.length ? null : rV("meta", 0, 0, void 0, [hV(!1, "mdir", "", "appl"), uV("ilst", void 0, GV.map((VV => uV(VV.key, void 0, [VV.value]))))])
      },
      hG = VV => {
        const GV = zG(VV, !0);
        return 0 === GV.length ? null : uV("meta", void 0, [hV(!1, "mdta", ""), rV("keys", 0, 0, [cV(GV.length)], GV.map((VV => uV("mdta", [...KV.cd.encode(VV.key)])))), uV("ilst", void 0, GV.map(((VV, GV) => {
          const FV = String.fromCharCode(...cV(GV + 1));
          return uV(FV, void 0, [VV.value])
        })))])
      },
      QG = VV => uV("data", [cV(1), cV(0), ...KV.cd.encode(VV)]),
      VF = (VV, GV) => {
        switch (VV) {
          case "avc":
            return GV.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return GV
        }
      },
      GF = {
        avc: VV => VV.info.decoderConfig && uV("avcC", [...(0, KV.ld)(VV.info.decoderConfig.description)]),
        hevc: VV => VV.info.decoderConfig && uV("hvcC", [...(0, KV.ld)(VV.info.decoderConfig.description)]),
        vp8: dG,
        vp9: dG,
        av1: VV => uV("av1C", (0, iV.I)(VV.info.decoderConfig.codec)),
        prores: null
      },
      FF = (VV, GV, FV) => {
        switch (VV) {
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
            return GV
        }
        if (FV) switch (VV) {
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
        } else switch (VV) {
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
      kF = (VV, GV) => {
        switch (VV) {
          case "aac":
          case "mp3":
          case "vorbis":
            return MG;
          case "opus":
            return eG;
          case "flac":
            return gG;
          case "ac3":
            return wG;
          case "eac3":
            return oG;
          case "dts":
            return OG
        }
        if (GV) switch (VV) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return LG
        } else switch (VV) {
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
            return YG
        }
        return null
      },
      iF = {
        webvtt: "wvtt"
      },
      lF = {
        webvtt: VV => uV("vttC", [...KV.cd.encode(VV.info.config.description)])
      },
      fF = VV => {
        (0, KV.N)(3 === VV.length);
        let GV = 0;
        for (let FV = 0; FV < 3; FV++) GV <<= 5, GV += VV.charCodeAt(FV) - 96;
        return GV
      };
    var KF = FV(42943),
      yF = FV(42951);
    const IF = VV => {
        const GV = VV.filePos,
          FV = dV(VV, 9),
          kV = new eV.c(FV);
        if (4095 !== kV.readBits(12)) return null;
        kV.skipBits(1);
        if (0 !== kV.readBits(2)) return null;
        const iV = kV.readBits(1),
          lV = kV.readBits(2) + 1,
          fV = kV.readBits(4);
        if (15 === fV) return null;
        kV.skipBits(1);
        const KV = kV.readBits(3);
        if (0 === KV) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        kV.skipBits(1), kV.skipBits(1), kV.skipBits(1), kV.skipBits(1);
        const yV = kV.readBits(13);
        kV.skipBits(11);
        const IV = kV.readBits(2) + 1;
        if (1 !== IV) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let XV = null;
        return 1 === iV ? VV.filePos -= 2 : XV = kV.readBits(16), {
          objectType: lV,
          samplingFrequencyIndex: fV,
          channelConfiguration: KV,
          frameLength: yV,
          numberOfAacFrames: IV,
          crcCheck: XV,
          startPos: GV
        }
      },
      dF = 57600,
      XF = VV => {
        const GV = {},
          FV = VV.track;
        return void 0 !== FV.metadata.name && (GV.name = FV.metadata.name), GV
      },
      MF = function(VV, GV) {
        const FV = VV * GV;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(FV) : FV
      },
      LF = VV => {
        if (0 === VV.samples.length) return 0;
        let GV = 1 / 0,
          FV = -1 / 0;
        for (let kV = 0; kV < VV.samples.length; kV++) {
          const iV = VV.samples[kV];
          iV.timestamp < GV && (GV = iV.timestamp), iV.timestamp + iV.duration > FV && (FV = iV.timestamp + iV.duration)
        }
        return GV === 1 / 0 ? 0 : FV - GV
      };
    class jF extends jV {
      constructor(VV, GV) {
        super(VV), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new yF.d, this.auxWriter = new KF.d(this.auxTarget, !1), this.auxBoxWriter = new wV(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, KV.xc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = GV, this.formatOptions = {
          ...GV._options
        }, this.isQuickTime = GV instanceof uF, this.isCmaf = GV instanceof EF, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (GV instanceof EF ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const VV = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((VV => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : VV instanceof yF.d)), this.boxWriter = new wV(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof yF.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const VV = await this.output._getInitTarget(),
            GV = new KF.d(VV, !0);
          GV.start(), this.initWriter = GV, this.initBoxWriter = new wV(GV)
        }
        const GV = this.output.tracks.some((VV => VV.isVideoTrack() && "avc" === VV.source._codec));
        {
          const VV = this.initBoxWriter ?? this.boxWriter;
          if ((0, KV.N)(VV), this.formatOptions.onFtyp && VV.writer.startTrackingWrites(), VV.writeBox((VV => {
              const GV = 512;
              return VV.isQuickTime ? uV("ftyp", [JV("qt  "), cV(GV), JV("qt  ")]) : VV.fragmented ? VV.cmaf ? uV("ftyp", [JV("iso5"), cV(GV), JV("iso5"), JV("iso6"), JV("mp41"), JV("cmfc"), JV("dash")]) : uV("ftyp", [JV("iso5"), cV(GV), JV("iso5"), JV("iso6"), JV("mp41")]) : uV("ftyp", [JV("isom"), cV(GV), JV("isom"), VV.holdsAvc ? JV("avc1") : [], JV("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: GV,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: GV,
              start: FV
            } = VV.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(GV, FV)
          }
          this.ftypSize = VV.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const FV of this.output.tracks)
            if (void 0 === FV.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, KV.N)(this.writer), (0, KV.N)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = vV(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const FV of this.output.tracks) FV.isVideoTrack() && FV.metadata.decoderConfig ? this.getVideoTrackData(FV, FV.metadata.primingPacket ?? null, {
          decoderConfig: FV.metadata.decoderConfig
        }) : FV.isAudioTrack() && FV.metadata.decoderConfig && this.getAudioTrackData(FV, FV.metadata.primingPacket ?? null, {
          decoderConfig: FV.metadata.decoderConfig
        });
        VV()
      }
      allTracksAreKnown() {
        for (const VV of this.output.tracks)
          if (!VV.source._closed && !this.trackDatas.some((GV => GV.track === VV))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const VV = this.trackDatas.map((VV => {
          if ("video" === VV.type) return VV.info.decoderConfig.codec;
          if ("audio" === VV.type) return VV.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [VV.track.source._codec]
        }));
        return (VV => {
          let GV = (VV.hasVideo ? "video/" : VV.hasAudio ? "audio/" : "application/") + (VV.isQuickTime ? "quicktime" : "mp4");
          VV.codecStrings.length > 0 && (GV += `; codecs="${[...new Set(VV.codecStrings)].join(", ")}"`);
          return GV
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((VV => "video" === VV.type)),
          hasAudio: this.trackDatas.some((VV => "audio" === VV.type)),
          codecStrings: VV
        })
      }
      getVideoTrackData(VV, GV, FV) {
        const kV = this.trackDatas.find((GV => GV.track === VV));
        if (kV) return kV;
        (0, iV._)(FV, VV.source._codec), (0, KV.N)(FV), (0, KV.N)(FV.decoderConfig);
        const lV = {
          ...FV.decoderConfig
        };
        (0, KV.N)(void 0 !== lV.codedWidth), (0, KV.N)(void 0 !== lV.codedHeight);
        let fV = !1;
        if ("avc" !== VV.source._codec || lV.description) {
          if ("hevc" === VV.source._codec && !lV.description) {
            if (!GV) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const VV = (0, RV.M)(GV.data);
            if (!VV) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            lV.description = (0, RV.sb)(VV), fV = !0
          }
        } else {
          if (!GV) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const VV = (0, RV.H)(GV.data);
          if (!VV) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          lV.description = (0, RV.pb)(VV), fV = !0
        }
        const yV = (0, KV.mb)(1 / (VV.metadata.frameRate ?? dF), 1e6).den,
          IV = lV.displayAspectWidth,
          dV = lV.displayAspectHeight,
          XV = void 0 === IV || void 0 === dV ? {
            num: 1,
            den: 1
          } : (0, KV.Zc)({
            num: IV * lV.codedHeight,
            den: dV * lV.codedWidth
          }),
          MV = "ap4h" === lV.codec || "ap4x" === lV.codec,
          LV = {
            muxer: this,
            track: VV,
            type: "video",
            info: {
              width: lV.codedWidth,
              height: lV.codedHeight,
              pixelAspectRatio: XV,
              decoderConfig: lV,
              requiresAnnexBTransformation: fV,
              hasAlphaChannel: MV
            },
            timescale: yV,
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
            avgBitrate: VV.source._nominalBitrate ?? VV.metadata.averageBitrate ?? 0,
            maxBitrate: VV.source._nominalBitrate ?? VV.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(LV), this.trackDatas.sort(((VV, GV) => VV.track.id - GV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), LV
      }
      getAudioTrackData(VV, GV, FV) {
        const lV = this.trackDatas.find((GV => GV.track === VV));
        if (lV) return lV;
        (0, iV.X)(FV, VV.source._codec), (0, KV.N)(FV), (0, KV.N)(FV.decoderConfig);
        const fV = {
          ...FV.decoderConfig
        };
        let IV = !1;
        if ("aac" === VV.source._codec && !fV.description) {
          if (!GV) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const VV = IF(yV.tempFromBytes(GV.data));
          if (!VV) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const FV = kV.c[VV.samplingFrequencyIndex],
            iV = kV.b[VV.channelConfiguration];
          if (void 0 === FV || void 0 === iV) throw new Error("Invalid ADTS frame header.");
          fV.description = (0, kV.d)({
            objectType: VV.objectType,
            outputSampleRate: FV,
            outputNumberOfChannels: iV
          }), IV = !0
        }
        if (!GV) {
          if ("ac3" === VV.source._codec || "eac3" === VV.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === VV.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const dV = {
          muxer: this,
          track: VV,
          type: "audio",
          info: {
            numberOfChannels: FV.decoderConfig.numberOfChannels,
            sampleRate: FV.decoderConfig.sampleRate,
            decoderConfig: fV,
            requiresPcmTransformation: !this.isFragmented && iV.o.includes(VV.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: IV,
            primingPacket: GV
          },
          timescale: fV.sampleRate,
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
          avgBitrate: VV.source._nominalBitrate ?? VV.metadata.averageBitrate ?? 0,
          maxBitrate: VV.source._nominalBitrate ?? VV.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(dV), this.trackDatas.sort(((VV, GV) => VV.track.id - GV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dV
      }
      getSubtitleTrackData(VV, GV) {
        const FV = this.trackDatas.find((GV => GV.track === VV));
        if (FV) return FV;
        (0, iV.Z)(GV), (0, KV.N)(GV), (0, KV.N)(GV.config);
        const kV = {
          muxer: this,
          track: VV,
          type: "subtitle",
          info: {
            config: GV.config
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
          avgBitrate: VV.source._nominalBitrate ?? VV.metadata.averageBitrate ?? 0,
          maxBitrate: VV.source._nominalBitrate ?? VV.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(kV), this.trackDatas.sort(((VV, GV) => VV.track.id - GV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kV
      }
      async addEncodedVideoPacket(VV, GV, FV) {
        const kV = await this.mutex.acquire();
        try {
          const kV = this.getVideoTrackData(VV, GV, FV);
          let iV = GV.data;
          if (kV.info.requiresAnnexBTransformation) {
            const VV = [...(0, RV.Y)(iV)].map((VV => iV.subarray(VV.offset, VV.offset + VV.length)));
            if (0 === VV.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            iV = (0, RV.t)(VV, 4)
          }
          this.validateTimestamp(kV.track, GV.timestamp, "key" === GV.type);
          const lV = this.createSampleForTrack(kV, iV, GV.timestamp, GV.duration, GV.type);
          await this.registerSample(kV, lV)
        } finally {
          kV()
        }
      }
      async addEncodedAudioPacket(VV, GV, FV) {
        const kV = await this.mutex.acquire();
        try {
          const kV = this.getAudioTrackData(VV, GV, FV);
          let lV = GV.data;
          if (kV.info.requiresAdtsStripping) {
            const VV = IF(yV.tempFromBytes(lV));
            if (!VV) throw new Error("Expected ADTS frame, didn't get one.");
            const GV = null === VV.crcCheck ? 7 : 9;
            lV = lV.subarray(GV)
          }
          this.validateTimestamp(kV.track, GV.timestamp, "key" === GV.type);
          let fV = GV.timestamp,
            KV = GV.duration;
          if (kV.info.requiresPcmTransformation) {
            const VV = (0, iV.V)(kV.info.decoderConfig.codec).sampleSize * kV.info.numberOfChannels;
            if (KV = lV.byteLength / VV / kV.info.sampleRate, null !== kV.info.expectedNextPcmPacketTimestamp) {
              const VV = fV - kV.info.expectedNextPcmPacketTimestamp;
              if (VV < .01) fV = kV.info.expectedNextPcmPacketTimestamp;
              else {
                const GV = await this.padWithSilence(kV, kV.info.expectedNextPcmPacketTimestamp, VV);
                fV = kV.info.expectedNextPcmPacketTimestamp + GV
              }
            }
            kV.info.expectedNextPcmPacketTimestamp = fV + KV
          }
          const IV = this.createSampleForTrack(kV, lV, fV, KV, GV.type);
          await this.registerSample(kV, IV)
        } finally {
          kV()
        }
      }
      async padWithSilence(VV, GV, FV) {
        const kV = MF(FV, VV.timescale);
        if (FV = kV / VV.timescale, kV > 0) {
          const {
            sampleSize: lV,
            silentValue: fV
          } = (0, iV.V)(VV.info.decoderConfig.codec), KV = kV * VV.info.numberOfChannels, yV = new Uint8Array(lV * KV).fill(fV), IV = this.createSampleForTrack(VV, new Uint8Array(yV.buffer), GV, FV, "key");
          await this.registerSample(VV, IV)
        }
        return FV
      }
      async addSubtitleCue(VV, GV, FV) {
        const kV = await this.mutex.acquire();
        try {
          const kV = this.getSubtitleTrackData(VV, FV);
          this.validateTimestamp(kV.track, GV.timestamp, !0), "webvtt" === VV.source._codec && (kV.cueQueue.push(GV), await this.processWebVTTCues(kV, GV.timestamp))
        } finally {
          kV()
        }
      }
      async processWebVTTCues(VV, GV) {
        for (; VV.cueQueue.length > 0;) {
          VV.lastCueEndTimestamp ??= Math.min(0, VV.cueQueue[0].timestamp);
          const FV = new Set([]);
          for (const IV of VV.cueQueue)(0, KV.N)(IV.timestamp <= GV), (0, KV.N)(VV.lastCueEndTimestamp <= IV.timestamp + IV.duration), FV.add(Math.max(IV.timestamp, VV.lastCueEndTimestamp)), FV.add(IV.timestamp + IV.duration);
          const kV = [...FV].sort(((VV, GV) => VV - GV)),
            iV = kV[0],
            lV = kV[1] ?? iV;
          if (GV < lV) break;
          if (VV.lastCueEndTimestamp < iV) {
            this.auxWriter.seek(0);
            const GV = SG();
            this.auxBoxWriter.writeBox(GV);
            const FV = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              kV = this.createSampleForTrack(VV, FV, VV.lastCueEndTimestamp, iV - VV.lastCueEndTimestamp, "key");
            await this.registerSample(VV, kV), VV.lastCueEndTimestamp = iV
          }
          this.auxWriter.seek(0);
          for (let GV = 0; GV < VV.cueQueue.length; GV++) {
            const FV = VV.cueQueue[GV];
            if (FV.timestamp >= lV) break;
            gV.j.lastIndex = 0;
            const kV = gV.j.test(FV.text),
              fV = FV.timestamp + FV.duration;
            let KV = VV.cueToSourceId.get(FV);
            if (void 0 === KV && lV < fV && (KV = VV.nextSourceId++, VV.cueToSourceId.set(FV, KV)), FV.notes) {
              const VV = HG(FV.notes);
              this.auxBoxWriter.writeBox(VV)
            }
            const yV = PG(FV.text, kV ? iV : null, FV.identifier ?? null, FV.settings ?? null, KV ?? null);
            this.auxBoxWriter.writeBox(yV), fV === lV && VV.cueQueue.splice(GV--, 1)
          }
          const fV = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            yV = this.createSampleForTrack(VV, fV, iV, lV - iV, "key");
          await this.registerSample(VV, yV), VV.lastCueEndTimestamp = lV
        }
      }
      createSampleForTrack(VV, GV, FV, kV, iV) {
        return {
          timestamp: FV,
          decodeTimestamp: FV,
          duration: kV,
          data: GV,
          size: GV.byteLength,
          type: iV,
          timescaleUnitsToNextSample: MF(kV, VV.timescale)
        }
      }
      processTimestamps(VV, GV) {
        if (0 === VV.timestampProcessingQueue.length) return;
        if ("audio" === VV.type && VV.info.requiresPcmTransformation) {
          (0, KV.N)(!this.isFragmented), VV.startTimestampOffset ??= VV.timestampProcessingQueue[0].timestamp;
          let GV = 0;
          for (let FV = 0; FV < VV.timestampProcessingQueue.length; FV++) {
            const kV = VV.timestampProcessingQueue[FV];
            GV += MF(kV.duration, VV.timescale)
          }
          if (0 === VV.timeToSampleTable.length) VV.timeToSampleTable.push({
            sampleCount: GV,
            sampleDelta: 1
          });
          else {
            (0, KV.cc)(VV.timeToSampleTable).sampleCount += GV
          }
          return void(VV.timestampProcessingQueue.length = 0)
        }
        const FV = VV.timestampProcessingQueue.map((VV => VV.timestamp)).sort(((VV, GV) => VV - GV));
        this.isFragmented ? VV.startTimestampOffset ??= Math.min(FV[0], 0) : VV.startTimestampOffset ??= FV[0];
        for (let kV = 0; kV < VV.timestampProcessingQueue.length; kV++) {
          const GV = VV.timestampProcessingQueue[kV];
          GV.decodeTimestamp = FV[kV];
          const iV = MF(GV.timestamp - GV.decodeTimestamp, VV.timescale),
            lV = MF(GV.duration, VV.timescale);
          if (null !== VV.lastTimescaleUnits) {
            (0, KV.N)(VV.lastSample);
            const FV = MF(GV.decodeTimestamp, VV.timescale, !1),
              kV = Math.round(FV - VV.lastTimescaleUnits);
            if ((0, KV.N)(kV >= 0), VV.lastTimescaleUnits += kV, VV.lastSample.timescaleUnitsToNextSample = kV, !this.isFragmented) {
              let GV = (0, KV.cc)(VV.timeToSampleTable);
              if ((0, KV.N)(GV), 1 === GV.sampleCount) {
                GV.sampleDelta = kV;
                const FV = VV.timeToSampleTable[VV.timeToSampleTable.length - 2];
                FV && FV.sampleDelta === kV && (FV.sampleCount++, VV.timeToSampleTable.pop(), GV = FV)
              } else GV.sampleDelta !== kV && (GV.sampleCount--, VV.timeToSampleTable.push(GV = {
                sampleCount: 1,
                sampleDelta: kV
              }));
              GV.sampleDelta === lV ? GV.sampleCount++ : VV.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: lV
              });
              const FV = (0, KV.cc)(VV.compositionTimeOffsetTable);
              (0, KV.N)(FV), FV.sampleCompositionTimeOffset === iV ? FV.sampleCount++ : VV.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: iV
              })
            }
          } else VV.lastTimescaleUnits = MF(GV.decodeTimestamp, VV.timescale, !1), this.isFragmented || (VV.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: lV
          }), VV.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: iV
          }));
          VV.lastSample = GV
        }
        if (VV.timestampProcessingQueue.length = 0, (0, KV.N)(VV.lastSample), (0, KV.N)(null !== VV.lastTimescaleUnits), void 0 !== GV && 0 === VV.lastSample.timescaleUnitsToNextSample) {
          (0, KV.N)("key" === GV.type);
          const FV = MF(GV.timestamp, VV.timescale, !1),
            kV = Math.round(FV - VV.lastTimescaleUnits);
          VV.lastSample.timescaleUnitsToNextSample = kV
        }
      }
      async registerSample(VV, GV) {
        "key" === GV.type && this.processTimestamps(VV, GV), VV.timestampProcessingQueue.push(GV), this.isFragmented ? (VV.sampleQueue.push(GV), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(VV, GV) : await this.addSampleToTrack(VV, GV)
      }
      async addSampleToTrack(VV, GV) {
        if (!this.isFragmented && (VV.samples.push(GV), "reserve" === this.fastStart)) {
          const GV = VV.track.metadata.maximumPacketCount;
          if ((0, KV.N)(void 0 !== GV), VV.samples.length > GV) throw new Error(`Track #${VV.track.id} has already reached the maximum packet count (${GV}). Either add less packets or increase the maximum packet count.`)
        }
        let FV = !1;
        if (VV.currentChunk) {
          VV.currentChunk.startTimestamp = Math.min(VV.currentChunk.startTimestamp, GV.timestamp);
          const kV = GV.timestamp - VV.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const iV = this.trackDatas.every((FV => {
              if (VV === FV) return "key" === GV.type;
              const kV = FV.sampleQueue[0];
              return kV ? "key" === kV.type : FV.closed
            }));
            kV >= this.minimumFragmentDuration && iV && GV.timestamp > this.maxWrittenTimestamp && (FV = !0, await this.finalizeFragment())
          } else FV = kV >= .5
        } else FV = !0;
        FV && (VV.currentChunk && await this.finalizeCurrentChunk(VV), VV.currentChunk = {
          startTimestamp: GV.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, KV.N)(VV.currentChunk), VV.currentChunk.samples.push(GV), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, GV.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, GV.timestamp + GV.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, GV.timestamp))
      }
      async finalizeCurrentChunk(VV) {
        if ((0, KV.N)(!this.isFragmented), (0, KV.N)(this.writer), !VV.currentChunk) return;
        VV.finalizedChunks.push(VV.currentChunk), this.finalizedChunks.push(VV.currentChunk);
        let GV = VV.currentChunk.samples.length;
        if ("audio" === VV.type && VV.info.requiresPcmTransformation && (GV = VV.currentChunk.samples.reduce(((GV, FV) => GV + MF(FV.duration, VV.timescale)), 0)), 0 !== VV.compactlyCodedChunkTable.length && (0, KV.cc)(VV.compactlyCodedChunkTable).samplesPerChunk === GV || VV.compactlyCodedChunkTable.push({
            firstChunk: VV.finalizedChunks.length,
            samplesPerChunk: GV
          }), "in-memory" !== this.fastStart) {
          VV.currentChunk.offset = this.writer.getPos();
          for (const GV of VV.currentChunk.samples)(0, KV.N)(GV.data), this.writer.write(GV.data), GV.data = null;
          await this.writer.flush()
        } else VV.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, KV.N)(this.isFragmented), VV || this.allTracksAreKnown()) VV: for (;;) {
          let GV = null,
            FV = 1 / 0;
          for (const iV of this.trackDatas) {
            if (!VV && 0 === iV.sampleQueue.length && !iV.closed) break VV;
            iV.sampleQueue.length > 0 && iV.sampleQueue[0].timestamp < FV && (GV = iV, FV = iV.sampleQueue[0].timestamp)
          }
          if (!GV) break;
          const kV = GV.sampleQueue.shift();
          await this.addSampleToTrack(GV, kV)
        }
      }
      async finalizeFragment() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, KV.N)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const VV = this.initBoxWriter ?? this.boxWriter;
          (0, KV.N)(VV), this.formatOptions.onMoov && VV.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const GV = SV(this);
          if (VV.writeBox(GV), this.formatOptions.onMoov) {
            const {
              data: GV,
              start: FV
            } = VV.writer.stopTrackingWrites();
            this.formatOptions.onMoov(GV, FV)
          }
          if (this.isCmaf) {
            (0, KV.N)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new wV(this.writer);
            const VV = this.boxWriter.measureBox(ZV()),
              GV = this.boxWriter.measureBox(WV(this, 0));
            this.segmentHeaderSize = VV + GV, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, KV.N)(this.writer), (0, KV.N)(this.boxWriter);
        const GV = this.trackDatas.filter((VV => VV.currentChunk));
        if (0 === GV.length) return void(VV && await this.writer.flush());
        const FV = this.nextFragmentNumber++,
          kV = CG(FV, GV),
          iV = this.writer.getPos(),
          lV = iV + this.boxWriter.measureBox(kV);
        let fV = lV + 8,
          yV = 1 / 0;
        for (let LV = 0; LV < GV.length; LV++) {
          const VV = GV[LV];
          (0, KV.N)(VV.currentChunk), (0, KV.N)(null !== VV.startTimestampOffset), VV.currentChunk.offset = fV, VV.currentChunk.moofOffset = iV, VV.currentChunk.trafIndex = LV, VV.currentChunk.startTimestamp -= VV.startTimestampOffset;
          for (const GV of VV.currentChunk.samples) fV += GV.size, GV.timestamp -= VV.startTimestampOffset, GV.decodeTimestamp -= VV.startTimestampOffset;
          yV = Math.min(yV, VV.currentChunk.startTimestamp)
        }
        const IV = fV - lV,
          dV = IV >= 2 ** 32;
        if (dV)
          for (const KV of GV) KV.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const XV = CG(FV, GV);
        if (this.boxWriter.writeBox(XV), this.formatOptions.onMoof) {
          const {
            data: VV,
            start: GV
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(VV, GV, yV)
        }(0, KV.N)(this.writer.getPos() === lV), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const MV = vV(dV);
        MV.size = IV, this.boxWriter.writeBox(MV), this.writer.seek(lV + (dV ? 16 : 8));
        for (const KV of GV)
          for (const VV of KV.currentChunk.samples) this.writer.write(VV.data), VV.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: VV,
            start: GV
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(VV, GV)
        }
        for (const KV of GV) KV.finalizedChunks.push(KV.currentChunk), this.finalizedChunks.push(KV.currentChunk), KV.currentChunk = null;
        VV && await this.writer.flush()
      }
      async registerSampleFastStartReserve(VV, GV) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(VV, GV)) : VV.sampleQueue.push(GV)
      }
      async createFastStartReserveMdat() {
        (0, KV.N)(this.writer), (0, KV.N)(this.boxWriter), this.ensureOneEnabledTrack();
        const VV = SV(this),
          GV = this.boxWriter.measureBox(VV) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, KV.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize + GV), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = vV(!0), this.boxWriter.writeBox(this.mdat);
        for (const FV of this.trackDatas) {
          for (const VV of FV.sampleQueue) await this.addSampleToTrack(FV, VV);
          FV.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, KV.N)("reserve" === this.fastStart);
        let VV = 0;
        for (const GV of this.trackDatas) {
          const FV = GV.track.metadata.maximumPacketCount;
          (0, KV.N)(void 0 !== FV), VV += 8 * Math.ceil(2 / 3 * FV), VV += 4 * FV, VV += 8 * Math.ceil(2 / 3 * FV), VV += 12 * Math.ceil(2 / 3 * FV), VV += 4 * FV, VV += 8 * FV
        }
        return VV
      }
      async onTrackClose(VV) {
        const GV = await this.mutex.acquire(),
          FV = this.trackDatas.find((GV => GV.track === VV));
        FV && (FV.closed = !0, "subtitle" === FV.type && "webvtt" === VV.source._codec && await this.processWebVTTCues(FV, 1 / 0), this.processTimestamps(FV)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), GV()
      }
      ensureOneEnabledTrack() {
        for (const VV of ["video", "audio", "subtitle"]) {
          const GV = this.trackDatas.filter((GV => GV.type === VV));
          if (0 === GV.length) continue;
          if (!GV.some((VV => !1 !== VV.track.metadata.disposition?.default))) {
            const VV = GV[0];
            VV.track.metadata.disposition = {
              ...VV.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, KV.N)(this.isFragmented);
        const VV = await this.mutex.acquire();
        try {
          for (const VV of this.trackDatas) "subtitle" === VV.type && "webvtt" === VV.track.source._codec && await this.processWebVTTCues(VV, 1 / 0), this.processTimestamps(VV);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          VV()
        }
      }
      async finalize() {
        const VV = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const FV of this.trackDatas) FV.closed = !0, "subtitle" === FV.type && "webvtt" === FV.track.source._codec && await this.processWebVTTCues(FV, 1 / 0), this.processTimestamps(FV);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const FV of this.trackDatas) {
            await this.finalizeCurrentChunk(FV);
            const VV = LF(FV);
            if (VV > 0) {
              let GV = 0;
              for (const VV of FV.samples) GV += VV.size;
              FV.avgBitrate = Math.round(8 * GV / VV)
            } else FV.avgBitrate = 0;
            let GV = 0,
              kV = 0,
              iV = 0;
            for (let lV = 0; lV < FV.samples.length; lV++) {
              const VV = FV.samples[lV];
              for (kV += VV.size; VV.decodeTimestamp - FV.samples[GV].decodeTimestamp >= 1;) kV -= FV.samples[GV].size, GV++;
              iV = Math.max(iV, kV)
            }
            if (FV.maxBitrate = 8 * iV, null !== FV.startTimestampOffset)
              for (let lV = 0; lV < FV.samples.length; lV++) {
                const VV = FV.samples[lV];
                VV.timestamp -= FV.startTimestampOffset, VV.decodeTimestamp -= FV.startTimestampOffset
              }
          }
        if ((0, KV.N)(this.writer), (0, KV.N)(this.boxWriter), "in-memory" === this.fastStart) {
          let VV;
          this.mdat = vV(!1);
          for (let FV = 0; FV < 2; FV++) {
            const GV = SV(this),
              FV = this.boxWriter.measureBox(GV);
            VV = this.boxWriter.measureBox(this.mdat);
            let kV = this.writer.getPos() + FV + VV;
            for (const iV of this.finalizedChunks) {
              iV.offset = kV;
              for (const {
                  data: GV
                }
                of iV.samples)(0, KV.N)(GV), kV += GV.byteLength, VV += GV.byteLength
            }
            if (kV < 2 ** 32) break;
            VV >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const GV = SV(this);
          if (this.boxWriter.writeBox(GV), this.formatOptions.onMoov) {
            const {
              data: VV,
              start: GV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(VV, GV)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = VV, this.boxWriter.writeBox(this.mdat);
          for (const FV of this.finalizedChunks)
            for (const VV of FV.samples)(0, KV.N)(VV.data), this.writer.write(VV.data), VV.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: VV,
              start: GV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(VV, GV)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const VV = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(ZV()), this.boxWriter.writeBox(WV(this, VV))
          } else {
            const VV = this.writer.getPos(),
              FV = (GV = this.trackDatas, uV("mfra", void 0, [...GV.map(WG), vG()]));
            this.boxWriter.writeBox(FV);
            const kV = this.writer.getPos() - VV;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(kV)
          }
        else {
          (0, KV.N)(this.mdat);
          const VV = this.boxWriter.offsets.get(this.mdat);
          (0, KV.N)(void 0 !== VV);
          const GV = this.writer.getPos() - VV;
          if (this.mdat.size = GV, this.mdat.largeSize = GV >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: VV,
              start: GV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(VV, GV)
          }
          const FV = SV(this);
          if ("reserve" === this.fastStart) {
            (0, KV.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FV);
            const VV = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: VV
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FV);
          if (this.formatOptions.onMoov) {
            const {
              data: VV,
              start: GV
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(VV, GV)
          }
        }
        var GV;
        VV()
      }
    }
    class RF {
      constructor(VV) {
        this.value = VV
      }
    }
    class eF {
      constructor(VV) {
        this.value = VV
      }
    }
    class gF {
      constructor(VV) {
        this.value = VV
      }
    }
    class YF {
      constructor(VV) {
        this.value = VV
      }
    }
    var wF;
    ! function(VV) {
      VV[VV.EBML = 440786851] = "EBML", VV[VV.EBMLVersion = 17030] = "EBMLVersion", VV[VV.EBMLReadVersion = 17143] = "EBMLReadVersion", VV[VV.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", VV[VV.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", VV[VV.DocType = 17026] = "DocType", VV[VV.DocTypeVersion = 17031] = "DocTypeVersion", VV[VV.DocTypeReadVersion = 17029] = "DocTypeReadVersion", VV[VV.Void = 236] = "Void", VV[VV.Segment = 408125543] = "Segment", VV[VV.SeekHead = 290298740] = "SeekHead", VV[VV.Seek = 19899] = "Seek", VV[VV.SeekID = 21419] = "SeekID", VV[VV.SeekPosition = 21420] = "SeekPosition", VV[VV.Duration = 17545] = "Duration", VV[VV.Info = 357149030] = "Info", VV[VV.TimestampScale = 2807729] = "TimestampScale", VV[VV.MuxingApp = 19840] = "MuxingApp", VV[VV.WritingApp = 22337] = "WritingApp", VV[VV.Tracks = 374648427] = "Tracks", VV[VV.TrackEntry = 174] = "TrackEntry", VV[VV.TrackNumber = 215] = "TrackNumber", VV[VV.TrackUID = 29637] = "TrackUID", VV[VV.TrackType = 131] = "TrackType", VV[VV.FlagEnabled = 185] = "FlagEnabled", VV[VV.FlagDefault = 136] = "FlagDefault", VV[VV.FlagForced = 21930] = "FlagForced", VV[VV.FlagOriginal = 21934] = "FlagOriginal", VV[VV.FlagHearingImpaired = 21931] = "FlagHearingImpaired", VV[VV.FlagVisualImpaired = 21932] = "FlagVisualImpaired", VV[VV.FlagCommentary = 21935] = "FlagCommentary", VV[VV.FlagLacing = 156] = "FlagLacing", VV[VV.Name = 21358] = "Name", VV[VV.Language = 2274716] = "Language", VV[VV.LanguageBCP47 = 2274717] = "LanguageBCP47", VV[VV.CodecID = 134] = "CodecID", VV[VV.CodecPrivate = 25506] = "CodecPrivate", VV[VV.CodecDelay = 22186] = "CodecDelay", VV[VV.SeekPreRoll = 22203] = "SeekPreRoll", VV[VV.DefaultDuration = 2352003] = "DefaultDuration", VV[VV.Video = 224] = "Video", VV[VV.PixelWidth = 176] = "PixelWidth", VV[VV.PixelHeight = 186] = "PixelHeight", VV[VV.DisplayWidth = 21680] = "DisplayWidth", VV[VV.DisplayHeight = 21690] = "DisplayHeight", VV[VV.DisplayUnit = 21682] = "DisplayUnit", VV[VV.AlphaMode = 21440] = "AlphaMode", VV[VV.Audio = 225] = "Audio", VV[VV.SamplingFrequency = 181] = "SamplingFrequency", VV[VV.Channels = 159] = "Channels", VV[VV.BitDepth = 25188] = "BitDepth", VV[VV.SimpleBlock = 163] = "SimpleBlock", VV[VV.BlockGroup = 160] = "BlockGroup", VV[VV.Block = 161] = "Block", VV[VV.BlockAdditions = 30113] = "BlockAdditions", VV[VV.BlockMore = 166] = "BlockMore", VV[VV.BlockAdditional = 165] = "BlockAdditional", VV[VV.BlockAddID = 238] = "BlockAddID", VV[VV.BlockDuration = 155] = "BlockDuration", VV[VV.ReferenceBlock = 251] = "ReferenceBlock", VV[VV.Cluster = 524531317] = "Cluster", VV[VV.Timestamp = 231] = "Timestamp", VV[VV.Cues = 475249515] = "Cues", VV[VV.CuePoint = 187] = "CuePoint", VV[VV.CueTime = 179] = "CueTime", VV[VV.CueTrackPositions = 183] = "CueTrackPositions", VV[VV.CueTrack = 247] = "CueTrack", VV[VV.CueClusterPosition = 241] = "CueClusterPosition", VV[VV.Colour = 21936] = "Colour", VV[VV.MatrixCoefficients = 21937] = "MatrixCoefficients", VV[VV.TransferCharacteristics = 21946] = "TransferCharacteristics", VV[VV.Primaries = 21947] = "Primaries", VV[VV.Range = 21945] = "Range", VV[VV.Projection = 30320] = "Projection", VV[VV.ProjectionType = 30321] = "ProjectionType", VV[VV.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", VV[VV.ProjectionPosePitch = 30324] = "ProjectionPosePitch", VV[VV.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", VV[VV.Attachments = 423732329] = "Attachments", VV[VV.AttachedFile = 24999] = "AttachedFile", VV[VV.FileDescription = 18046] = "FileDescription", VV[VV.FileName = 18030] = "FileName", VV[VV.FileMediaType = 18016] = "FileMediaType", VV[VV.FileData = 18012] = "FileData", VV[VV.FileUID = 18094] = "FileUID", VV[VV.Chapters = 272869232] = "Chapters", VV[VV.Tags = 307544935] = "Tags", VV[VV.Tag = 29555] = "Tag", VV[VV.Targets = 25536] = "Targets", VV[VV.TargetTypeValue = 26826] = "TargetTypeValue", VV[VV.TargetType = 25546] = "TargetType", VV[VV.TagTrackUID = 25541] = "TagTrackUID", VV[VV.TagEditionUID = 25545] = "TagEditionUID", VV[VV.TagChapterUID = 25540] = "TagChapterUID", VV[VV.TagAttachmentUID = 25542] = "TagAttachmentUID", VV[VV.SimpleTag = 26568] = "SimpleTag", VV[VV.TagName = 17827] = "TagName", VV[VV.TagLanguage = 17530] = "TagLanguage", VV[VV.TagString = 17543] = "TagString", VV[VV.TagBinary = 17541] = "TagBinary", VV[VV.ContentEncodings = 28032] = "ContentEncodings", VV[VV.ContentEncoding = 25152] = "ContentEncoding", VV[VV.ContentEncodingOrder = 20529] = "ContentEncodingOrder", VV[VV.ContentEncodingScope = 20530] = "ContentEncodingScope", VV[VV.ContentCompression = 20532] = "ContentCompression", VV[VV.ContentCompAlgo = 16980] = "ContentCompAlgo", VV[VV.ContentCompSettings = 16981] = "ContentCompSettings", VV[VV.ContentEncryption = 20533] = "ContentEncryption"
    }(wF || (wF = {}));
    wF.EBML, wF.Segment, wF.SeekHead, wF.Info, wF.Cluster, wF.Tracks, wF.Cues, wF.Attachments, wF.Chapters, wF.Tags;
    const oF = VV => VV < 256 ? 1 : VV < 65536 ? 2 : VV < 1 << 24 ? 3 : VV < 2 ** 32 ? 4 : VV < 2 ** 40 ? 5 : 6,
      OF = VV => VV < 256n ? 1 : VV < 65536n ? 2 : VV < 1n << 24n ? 3 : VV < 1n << 32n ? 4 : VV < 1n << 40n ? 5 : VV < 1n << 48n ? 6 : VV < 1n << 56n ? 7 : 8,
      tF = VV => VV >= -64 && VV < 64 ? 1 : VV >= -8192 && VV < 8192 ? 2 : VV >= -1048576 && VV < 1 << 20 ? 3 : VV >= -(1 << 27) && VV < 1 << 27 ? 4 : VV >= -(2 ** 34) && VV < 2 ** 34 ? 5 : 6;
    class qF {
      constructor(VV) {
        this.writer = VV, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(VV) {
        this.helperView.setUint8(0, VV), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(VV) {
        this.helperView.setFloat32(0, VV, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(VV) {
        this.helperView.setFloat64(0, VV, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF(VV),
          FV = 0;
        switch (GV) {
          case 6:
            this.helperView.setUint8(FV++, VV / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(FV++, VV / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(FV++, VV >> 24);
          case 3:
            this.helperView.setUint8(FV++, VV >> 16);
          case 2:
            this.helperView.setUint8(FV++, VV >> 8);
          case 1:
            this.helperView.setUint8(FV++, VV);
            break;
          default:
            throw new Error("Bad unsigned int size " + GV)
        }
        this.writer.write(this.helper.subarray(0, FV))
      }
      writeUnsignedBigInt(VV) {
        let GV = 0;
        for (let FV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OF(VV)) - 1; FV >= 0; FV--) this.helperView.setUint8(GV++, Number(VV >> BigInt(8 * FV) & 0xffn));
        this.writer.write(this.helper.subarray(0, GV))
      }
      writeSignedInt(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tF(VV);
        VV < 0 && (VV += 2 ** (8 * GV)), this.writeUnsignedInt(VV, GV)
      }
      writeVarInt(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (VV => {
            if (VV < 127) return 1;
            if (VV < 16383) return 2;
            if (VV < 2097151) return 3;
            if (VV < 268435455) return 4;
            if (VV < 2 ** 35 - 1) return 5;
            if (VV < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + VV)
          })(VV),
          FV = 0;
        switch (GV) {
          case 1:
            this.helperView.setUint8(FV++, 128 | VV);
            break;
          case 2:
            this.helperView.setUint8(FV++, 64 | VV >> 8), this.helperView.setUint8(FV++, VV);
            break;
          case 3:
            this.helperView.setUint8(FV++, 32 | VV >> 16), this.helperView.setUint8(FV++, VV >> 8), this.helperView.setUint8(FV++, VV);
            break;
          case 4:
            this.helperView.setUint8(FV++, 16 | VV >> 24), this.helperView.setUint8(FV++, VV >> 16), this.helperView.setUint8(FV++, VV >> 8), this.helperView.setUint8(FV++, VV);
            break;
          case 5:
            this.helperView.setUint8(FV++, 8 | VV / 2 ** 32 & 7), this.helperView.setUint8(FV++, VV >> 24), this.helperView.setUint8(FV++, VV >> 16), this.helperView.setUint8(FV++, VV >> 8), this.helperView.setUint8(FV++, VV);
            break;
          case 6:
            this.helperView.setUint8(FV++, 4 | VV / 2 ** 40 & 3), this.helperView.setUint8(FV++, VV / 2 ** 32 | 0), this.helperView.setUint8(FV++, VV >> 24), this.helperView.setUint8(FV++, VV >> 16), this.helperView.setUint8(FV++, VV >> 8), this.helperView.setUint8(FV++, VV);
            break;
          default:
            throw new Error("Bad EBML varint size " + GV)
        }
        this.writer.write(this.helper.subarray(0, FV))
      }
      writeAsciiString(VV) {
        this.writer.write(new Uint8Array(VV.split("").map((VV => VV.charCodeAt(0)))))
      }
      writeEBML(VV) {
        if (null !== VV)
          if (VV instanceof Uint8Array) this.writer.write(VV);
          else if (Array.isArray(VV))
          for (const GV of VV) this.writeEBML(GV);
        else if (this.offsets.set(VV, this.writer.getPos()), this.writeUnsignedInt(VV.id), Array.isArray(VV.data)) {
          const GV = this.writer.getPos(),
            FV = -1 === VV.size ? 1 : VV.size ?? 4; - 1 === VV.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + FV);
          const kV = this.writer.getPos();
          if (this.dataOffsets.set(VV, kV), this.writeEBML(VV.data), -1 !== VV.size) {
            const VV = this.writer.getPos() - kV,
              iV = this.writer.getPos();
            this.writer.seek(GV), this.writeVarInt(VV, FV), this.writer.seek(iV)
          }
        } else if ("number" === typeof VV.data) {
          const GV = VV.size ?? oF(VV.data);
          this.writeVarInt(GV), this.writeUnsignedInt(VV.data, GV)
        } else if ("bigint" === typeof VV.data) {
          const GV = VV.size ?? OF(VV.data);
          this.writeVarInt(GV), this.writeUnsignedBigInt(VV.data, GV)
        } else if ("string" === typeof VV.data) this.writeVarInt(VV.data.length), this.writeAsciiString(VV.data);
        else if (VV.data instanceof Uint8Array) this.writeVarInt(VV.data.byteLength, VV.size), this.writer.write(VV.data);
        else if (VV.data instanceof RF) this.writeVarInt(4), this.writeFloat32(VV.data.value);
        else if (VV.data instanceof eF) this.writeVarInt(8), this.writeFloat64(VV.data.value);
        else if (VV.data instanceof gF) {
          const GV = VV.size ?? tF(VV.data.value);
          this.writeVarInt(GV), this.writeSignedInt(VV.data.value, GV)
        } else if (VV.data instanceof YF) {
          const GV = KV.cd.encode(VV.data.value);
          this.writeVarInt(GV.length), this.writer.write(GV)
        } else(0, KV.L)(VV.data)
      }
    }
    const AF = {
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
    const TF = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class cF extends jV {
      constructor(VV, GV) {
        super(VV), this.trackDatas = [], this.allTracksKnown = (0, KV.xc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = GV
      }
      async start() {
        const VV = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new qF(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const GV of this.output.tracks) GV.isVideoTrack() && GV.metadata.decoderConfig ? this.getVideoTrackData(GV, GV.metadata.primingPacket ?? null, {
          decoderConfig: GV.metadata.decoderConfig
        }) : GV.isAudioTrack() && GV.metadata.decoderConfig && this.getAudioTrackData(GV, GV.metadata.primingPacket ?? null, {
          decoderConfig: GV.metadata.decoderConfig
        });
        VV()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const VV = {
          id: wF.EBML,
          data: [{
            id: wF.EBMLVersion,
            data: 1
          }, {
            id: wF.EBMLReadVersion,
            data: 1
          }, {
            id: wF.EBMLMaxIDLength,
            data: 4
          }, {
            id: wF.EBMLMaxSizeLength,
            data: 8
          }, {
            id: wF.DocType,
            data: this.format instanceof ZF ? "webm" : "matroska"
          }, {
            id: wF.DocTypeVersion,
            data: 4
          }, {
            id: wF.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(VV), this.format._options.onEbmlHeader) {
          const {
            data: VV,
            start: GV
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(VV, GV)
        }
      }
      maybeCreateSeekHead(VV) {
        if (this.format._options.appendOnly) return;
        const GV = new Uint8Array([28, 83, 187, 107]),
          FV = new Uint8Array([21, 73, 169, 102]),
          kV = new Uint8Array([22, 84, 174, 107]),
          iV = new Uint8Array([25, 65, 164, 105]),
          lV = new Uint8Array([18, 84, 195, 103]),
          fV = {
            id: wF.SeekHead,
            data: [{
              id: wF.Seek,
              data: [{
                id: wF.SeekID,
                data: FV
              }, {
                id: wF.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: wF.Seek,
              data: [{
                id: wF.SeekID,
                data: kV
              }, {
                id: wF.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: wF.Seek,
              data: [{
                id: wF.SeekID,
                data: iV
              }, {
                id: wF.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: wF.Seek,
              data: [{
                id: wF.SeekID,
                data: lV
              }, {
                id: wF.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: wF.Seek,
              data: [{
                id: wF.SeekID,
                data: GV
              }, {
                id: wF.SeekPosition,
                size: 5,
                data: VV ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = fV
      }
      createSegmentInfo() {
        const VV = {
          id: wF.Duration,
          data: new eF(0)
        };
        this.segmentDuration = VV;
        const GV = {
          id: wF.Info,
          data: [{
            id: wF.TimestampScale,
            data: 1e6
          }, {
            id: wF.MuxingApp,
            data: YV.e
          }, {
            id: wF.WritingApp,
            data: YV.e
          }, this.format._options.appendOnly ? null : VV]
        };
        this.segmentInfo = GV
      }
      createTracks() {
        const VV = {
          id: wF.Tracks,
          data: []
        };
        this.tracksElement = VV;
        for (const GV of this.trackDatas) {
          let FV = AF[GV.track.source._codec];
          (0, KV.N)(FV), "audio" === GV.type && "dts" === GV.track.source._codec && ("dtse" === GV.info.decoderConfig.codec ? FV = "A_DTS/EXPRESS" : "dtsl" === GV.info.decoderConfig.codec && (FV = "A_DTS/LOSSLESS"));
          let kV = 0;
          if ("audio" === GV.type && "opus" === GV.track.source._codec) {
            kV = 8e7;
            const VV = GV.info.decoderConfig.description;
            if (VV) {
              const GV = (0, KV.ld)(VV),
                FV = (0, RV.ib)(GV);
              kV = Math.round(FV.preSkip / iV.l * 1e9)
            }
          }
          VV.data.push({
            id: wF.TrackEntry,
            data: [{
              id: wF.TrackNumber,
              data: GV.track.id
            }, {
              id: wF.TrackUID,
              data: GV.track.id
            }, {
              id: wF.TrackType,
              data: TF[GV.type]
            }, !1 === GV.track.metadata.disposition?.default ? {
              id: wF.FlagDefault,
              data: 0
            } : null, GV.track.metadata.disposition?.forced ? {
              id: wF.FlagForced,
              data: 1
            } : null, GV.track.metadata.disposition?.hearingImpaired ? {
              id: wF.FlagHearingImpaired,
              data: 1
            } : null, GV.track.metadata.disposition?.visuallyImpaired ? {
              id: wF.FlagVisualImpaired,
              data: 1
            } : null, GV.track.metadata.disposition?.original ? {
              id: wF.FlagOriginal,
              data: 1
            } : null, GV.track.metadata.disposition?.commentary ? {
              id: wF.FlagCommentary,
              data: 1
            } : null, {
              id: wF.FlagLacing,
              data: 0
            }, {
              id: wF.Language,
              data: GV.track.metadata.languageCode ?? KV.F
            }, {
              id: wF.CodecID,
              data: FV
            }, GV.codecPrivate ? {
              id: wF.CodecPrivate,
              data: (0, KV.ld)(GV.codecPrivate)
            } : null, kV > 0 ? {
              id: wF.SeekPreRoll,
              data: kV
            } : null, void 0 !== GV.track.metadata.name ? {
              id: wF.Name,
              data: new YF(GV.track.metadata.name)
            } : null, "video" === GV.type ? this.videoSpecificTrackInfo(GV) : null, "audio" === GV.type ? this.audioSpecificTrackInfo(GV) : null, "subtitle" === GV.type ? this.subtitleSpecificTrackInfo(GV) : null]
          })
        }
      }
      videoSpecificTrackInfo(VV) {
        const {
          frameRate: GV,
          transformationMatrix: FV
        } = VV.track.metadata, kV = [GV ? {
          id: wF.DefaultDuration,
          data: 1e9 / GV
        } : null];
        let iV, lV, fV;
        if (FV) {
          iV = (0, KV.nb)(FV);
          const VV = (0, KV.oc)((0, KV.Hc)(-iV), FV);
          lV = Math.sign(VV[0]), fV = Math.sign(VV[4]), -1 === fV && (fV = 1, lV = -lV, iV = (0, KV.sc)(iV + 180))
        } else iV = VV.track.metadata.rotation ?? 0, lV = VV.track.metadata.flip ? -1 : 1, fV = 1;
        const yV = iV ? (0, KV.sc)(-1 === lV ? iV : -iV) : 0,
          IV = Math.round(Math.acos(lV) * KV.u),
          dV = Math.round(Math.acos(fV) * KV.u),
          XV = !!VV.info.aspectRatio && VV.info.aspectRatio.num * VV.info.height !== VV.info.aspectRatio.den * VV.info.width,
          MV = VV.info.decoderConfig.colorSpace,
          LV = {
            id: wF.Video,
            data: [{
              id: wF.PixelWidth,
              data: VV.info.width
            }, {
              id: wF.PixelHeight,
              data: VV.info.height
            }, XV ? {
              id: wF.DisplayWidth,
              data: VV.info.aspectRatio.num
            } : null, XV ? {
              id: wF.DisplayHeight,
              data: VV.info.aspectRatio.den
            } : null, XV ? {
              id: wF.DisplayUnit,
              data: 3
            } : null, VV.info.alphaMode ? {
              id: wF.AlphaMode,
              data: 1
            } : null, (0, KV.eb)(MV) ? null : {
              id: wF.Colour,
              data: [{
                id: wF.MatrixCoefficients,
                data: null != MV?.matrix ? KV.s[MV.matrix] : 2
              }, {
                id: wF.TransferCharacteristics,
                data: null != MV?.transfer ? KV.z[MV.transfer] : 2
              }, {
                id: wF.Primaries,
                data: null != MV?.primaries ? KV.i[MV.primaries] : 2
              }, {
                id: wF.Range,
                data: null != MV?.fullRange ? MV.fullRange ? 2 : 1 : 0
              }]
            }, yV || IV || dV ? {
              id: wF.Projection,
              data: [{
                id: wF.ProjectionType,
                data: 0
              }, IV ? {
                id: wF.ProjectionPoseYaw,
                data: new RF(IV)
              } : null, dV ? {
                id: wF.ProjectionPosePitch,
                data: new RF(dV)
              } : null, yV ? {
                id: wF.ProjectionPoseRoll,
                data: new RF((yV + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return kV.push(LV), kV
      }
      audioSpecificTrackInfo(VV) {
        const GV = iV.o.includes(VV.track.source._codec) ? (0, iV.V)(VV.track.source._codec) : null;
        return [{
          id: wF.Audio,
          data: [{
            id: wF.SamplingFrequency,
            data: new RF(VV.info.sampleRate)
          }, {
            id: wF.Channels,
            data: VV.info.numberOfChannels
          }, GV ? {
            id: wF.BitDepth,
            data: 8 * GV.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(VV) {
        return []
      }
      maybeCreateTags() {
        const VV = [],
          GV = (GV, FV) => {
            VV.push({
              id: wF.SimpleTag,
              data: [{
                id: wF.TagName,
                data: new YF(GV)
              }, "string" === typeof FV ? {
                id: wF.TagString,
                data: new YF(FV)
              } : {
                id: wF.TagBinary,
                data: FV
              }]
            })
          },
          FV = this.output._metadataTags,
          kV = new Set;
        for (const {
            key: iV,
            value: lV
          }
          of(0, KV.$b)(FV)) switch (iV) {
          case "title":
            GV("TITLE", lV), kV.add("TITLE");
            break;
          case "description":
            GV("DESCRIPTION", lV), kV.add("DESCRIPTION");
            break;
          case "artist":
            GV("ARTIST", lV), kV.add("ARTIST");
            break;
          case "album":
            GV("ALBUM", lV), kV.add("ALBUM");
            break;
          case "albumArtist":
            GV("ALBUM_ARTIST", lV), kV.add("ALBUM_ARTIST");
            break;
          case "genre":
            GV("GENRE", lV), kV.add("GENRE");
            break;
          case "beatsPerMinute":
            GV("BPM", lV.toString()), kV.add("BPM");
            break;
          case "comment":
            GV("COMMENT", lV), kV.add("COMMENT");
            break;
          case "lyrics":
            GV("LYRICS", lV), kV.add("LYRICS");
            break;
          case "date":
            GV("DATE", lV.toISOString().slice(0, 10)), kV.add("DATE");
            break;
          case "trackNumber":
            GV("PART_NUMBER", void 0 !== FV.tracksTotal ? `${lV}/${FV.tracksTotal}` : lV.toString()), kV.add("PART_NUMBER");
            break;
          case "discNumber":
            GV("DISC", void 0 !== FV.discsTotal ? `${lV}/${FV.discsTotal}` : lV.toString()), kV.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, KV.L)(iV)
        }
        if (FV.raw)
          for (const iV in FV.raw) {
            const VV = FV.raw[iV];
            null == VV || kV.has(iV) || ("string" === typeof VV || VV instanceof Uint8Array) && GV(iV, VV)
          }
        0 !== VV.length && (this.tagsElement = {
          id: wF.Tags,
          data: [{
            id: wF.Tag,
            data: [{
              id: wF.Targets,
              data: [{
                id: wF.TargetTypeValue,
                data: 50
              }, {
                id: wF.TargetType,
                data: "MOVIE"
              }]
            }, ...VV]
          }]
        })
      }
      maybeCreateAttachments() {
        const VV = this.output._metadataTags,
          GV = [],
          FV = new Set,
          kV = VV.images ?? [];
        for (const iV of kV) {
          let VV, kV = iV.name;
          if (void 0 === kV) {
            kV = ("coverFront" === iV.kind ? "cover" : "coverBack" === iV.kind ? "back" : "image") + ((0, KV.tb)(iV.mimeType) ?? "")
          }
          for (;;) {
            VV = 0n;
            for (let GV = 0; GV < 8; GV++) VV <<= 8n, VV |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== VV && !FV.has(VV)) break
          }
          FV.add(VV), GV.push({
            id: wF.AttachedFile,
            data: [void 0 !== iV.description ? {
              id: wF.FileDescription,
              data: new YF(iV.description)
            } : null, {
              id: wF.FileName,
              data: new YF(kV)
            }, {
              id: wF.FileMediaType,
              data: iV.mimeType
            }, {
              id: wF.FileData,
              data: iV.data
            }, {
              id: wF.FileUID,
              data: VV
            }]
          })
        }
        for (const [iV, lV] of Object.entries(VV.raw ?? {})) {
          if (!(lV instanceof LV.c)) continue;
          /^\d+$/.test(iV) && (kV.find((VV => VV.mimeType === lV.mimeType && (0, KV.pd)(VV.data, lV.data))) || GV.push({
            id: wF.AttachedFile,
            data: [void 0 !== lV.description ? {
              id: wF.FileDescription,
              data: new YF(lV.description)
            } : null, {
              id: wF.FileName,
              data: new YF(lV.name ?? "")
            }, {
              id: wF.FileMediaType,
              data: lV.mimeType ?? ""
            }, {
              id: wF.FileData,
              data: lV.data
            }, {
              id: wF.FileUID,
              data: BigInt(iV)
            }]
          }))
        }
        0 !== GV.length && (this.attachmentsElement = {
          id: wF.Attachments,
          data: GV
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const VV = {
          id: wF.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = VV, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(VV), this.format._options.onSegmentHeader) {
          const {
            data: VV,
            start: GV
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(VV, GV)
        }
      }
      createCues() {
        this.cues = {
          id: wF.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, KV.N)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const VV of this.output.tracks)
          if (!VV.source._closed && !this.trackDatas.some((GV => GV.track === VV))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const VV = this.trackDatas.map((VV => {
          if ("video" === VV.type) return VV.info.decoderConfig.codec;
          if ("audio" === VV.type) return VV.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [VV.track.source._codec]
        }));
        return (VV => {
          let GV = (VV.hasVideo ? "video/" : VV.hasAudio ? "audio/" : "application/") + (VV.isWebM ? "webm" : "x-matroska");
          VV.codecStrings.length > 0 && (GV += `; codecs="${[...new Set(VV.codecStrings.filter(Boolean))].join(", ")}"`);
          return GV
        })({
          isWebM: this.format instanceof ZF,
          hasVideo: this.trackDatas.some((VV => "video" === VV.type)),
          hasAudio: this.trackDatas.some((VV => "audio" === VV.type)),
          codecStrings: VV
        })
      }
      getVideoTrackData(VV, GV, FV) {
        const kV = this.trackDatas.find((GV => GV.track === VV));
        if (kV) return kV;
        (0, iV._)(FV, VV.source._codec), (0, KV.N)(FV), (0, KV.N)(FV.decoderConfig), (0, KV.N)(void 0 !== FV.decoderConfig.codedWidth), (0, KV.N)(void 0 !== FV.decoderConfig.codedHeight);
        const lV = FV.decoderConfig.displayAspectWidth,
          fV = FV.decoderConfig.displayAspectHeight,
          yV = void 0 === lV || void 0 === fV ? null : (0, KV.Zc)({
            num: lV,
            den: fV
          }),
          IV = {
            track: VV,
            type: "video",
            info: {
              width: FV.decoderConfig.codedWidth,
              height: FV.decoderConfig.codedHeight,
              aspectRatio: yV,
              decoderConfig: FV.decoderConfig,
              alphaMode: VV.metadata.canBeTransparent || (GV ? !!GV.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: FV.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === VV.source._codec ? IV.codecPrivate = new Uint8Array((0, iV.J)(IV.info.decoderConfig.codec)) : "av1" === VV.source._codec ? IV.codecPrivate = new Uint8Array((0, iV.I)(IV.info.decoderConfig.codec)) : "prores" === VV.source._codec && (IV.codecPrivate = KV.cd.encode(FV.decoderConfig.codec)), this.trackDatas.push(IV), this.trackDatas.sort(((VV, GV) => VV.track.id - GV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), IV
      }
      getAudioTrackData(VV, GV, FV) {
        const lV = this.trackDatas.find((GV => GV.track === VV));
        if (lV) return lV;
        (0, iV.X)(FV, VV.source._codec), (0, KV.N)(FV), (0, KV.N)(FV.decoderConfig);
        const fV = {
          ...FV.decoderConfig
        };
        let IV = !1;
        if ("aac" === VV.source._codec && !fV.description) {
          if (!GV) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const VV = IF(yV.tempFromBytes(GV.data));
          if (!VV) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const FV = kV.c[VV.samplingFrequencyIndex],
            iV = kV.b[VV.channelConfiguration];
          if (void 0 === FV || void 0 === iV) throw new Error("Invalid ADTS frame header.");
          fV.description = (0, kV.d)({
            objectType: VV.objectType,
            outputSampleRate: FV,
            outputNumberOfChannels: iV
          }), IV = !0
        }
        const dV = {
          track: VV,
          type: "audio",
          info: {
            numberOfChannels: FV.decoderConfig.numberOfChannels,
            sampleRate: FV.decoderConfig.sampleRate,
            decoderConfig: fV,
            requiresAdtsStripping: IV
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: fV.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(dV), this.trackDatas.sort(((VV, GV) => VV.track.id - GV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dV
      }
      getSubtitleTrackData(VV, GV) {
        const FV = this.trackDatas.find((GV => GV.track === VV));
        if (FV) return FV;
        (0, iV.Z)(GV), (0, KV.N)(GV), (0, KV.N)(GV.config);
        const kV = {
          track: VV,
          type: "subtitle",
          info: {
            config: GV.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: KV.cd.encode(GV.config.description),
          closed: !1
        };
        return this.trackDatas.push(kV), this.trackDatas.sort(((VV, GV) => VV.track.id - GV.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kV
      }
      async addEncodedVideoPacket(VV, GV, FV) {
        const kV = await this.mutex.acquire();
        try {
          const kV = this.getVideoTrackData(VV, GV, FV);
          kV.info.alphaMode ??= !!GV.sideData.alpha;
          let iV = GV.data;
          if ("prores" === VV.source._codec) {
            if (iV.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            iV = iV.subarray(8)
          }
          const lV = "key" === GV.type;
          this.validateTimestamp(kV.track, GV.timestamp, lV);
          let fV = GV.timestamp,
            yV = GV.duration;
          void 0 !== VV.metadata.frameRate && (fV = (0, KV.Lc)(fV, VV.metadata.frameRate), yV = (0, KV.Lc)(yV, VV.metadata.frameRate));
          const IV = kV.info.alphaMode ? GV.sideData.alpha ?? null : null,
            dV = this.createInternalChunk(iV, fV, yV, GV.type, IV);
          "vp9" === VV.source._codec && this.fixVP9ColorSpace(kV, dV), kV.chunkQueue.push(dV), await this.interleaveChunks()
        } finally {
          kV()
        }
      }
      async addEncodedAudioPacket(VV, GV, FV) {
        const kV = await this.mutex.acquire();
        try {
          const kV = this.getAudioTrackData(VV, GV, FV);
          let iV = GV.data;
          if (kV.info.requiresAdtsStripping) {
            const VV = IF(yV.tempFromBytes(iV));
            if (!VV) throw new Error("Expected ADTS frame, didn't get one.");
            const GV = null === VV.crcCheck ? 7 : 9;
            iV = iV.subarray(GV)
          }
          const lV = "key" === GV.type;
          this.validateTimestamp(kV.track, GV.timestamp, lV);
          const fV = this.createInternalChunk(iV, GV.timestamp, GV.duration, GV.type);
          kV.chunkQueue.push(fV), await this.interleaveChunks()
        } finally {
          kV()
        }
      }
      async addSubtitleCue(VV, GV, FV) {
        const kV = await this.mutex.acquire();
        try {
          const kV = this.getSubtitleTrackData(VV, FV);
          this.validateTimestamp(kV.track, GV.timestamp, !0);
          let iV = GV.text;
          const lV = Math.round(1e3 * GV.timestamp);
          gV.j.lastIndex = 0, iV = iV.replace(gV.j, (VV => {
            const GV = (0, gV.n)(VV.slice(1, -1)) - lV;
            return `<${(0,gV.f)(GV)}>`
          }));
          const fV = KV.cd.encode(iV),
            yV = `${GV.settings??""}\n${GV.identifier??""}\n${GV.notes??""}`,
            IV = this.createInternalChunk(fV, GV.timestamp, GV.duration, "key", yV.trim() ? KV.cd.encode(yV) : null);
          kV.chunkQueue.push(IV), await this.interleaveChunks()
        } finally {
          kV()
        }
      }
      async interleaveChunks() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (VV || this.allTracksAreKnown()) {
          VV: for (;;) {
            let GV = null,
              FV = 1 / 0;
            for (const iV of this.trackDatas) {
              if (!VV && 0 === iV.chunkQueue.length && !iV.closed) break VV;
              iV.chunkQueue.length > 0 && iV.chunkQueue[0].timestamp < FV && (GV = iV, FV = iV.chunkQueue[0].timestamp)
            }
            if (!GV) break;
            const kV = GV.chunkQueue.shift();
            this.writeBlock(GV, kV)
          }
          VV || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(VV, GV) {
        if ("key" !== GV.type) return;
        if (!VV.info.decoderConfig.colorSpace || !VV.info.decoderConfig.colorSpace.matrix) return;
        const FV = new eV.c(GV.data);
        FV.skipBits(2);
        const kV = FV.readBits(1),
          iV = (FV.readBits(1) << 1) + kV;
        3 === iV && FV.skipBits(1);
        if (FV.readBits(1)) return;
        if (0 !== FV.readBits(1)) return;
        FV.skipBits(2);
        if (4817730 !== FV.readBits(24)) return;
        iV >= 2 && FV.skipBits(1);
        const lV = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [VV.info.decoderConfig.colorSpace.matrix];
        (0, KV.xd)(GV.data, FV.pos, FV.pos + 3, lV)
      }
      createInternalChunk(VV, GV, FV, kV) {
        return {
          data: VV,
          type: kV,
          timestamp: GV,
          duration: FV,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(VV, GV) {
        this.segment || this.createSegment();
        const FV = Math.round(1e3 * GV.timestamp),
          kV = this.trackDatas.every((FV => {
            if (VV === FV) return "key" === GV.type;
            const kV = FV.chunkQueue[0];
            return kV ? "key" === kV.type : FV.closed
          }));
        let iV = !1;
        if (this.currentCluster) {
          (0, KV.N)(null !== this.currentClusterStartMsTimestamp), (0, KV.N)(null !== this.currentClusterMaxMsTimestamp);
          const VV = FV - this.currentClusterStartMsTimestamp;
          iV = kV && FV > this.currentClusterMaxMsTimestamp && VV >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || VV > 32767
        } else iV = !0;
        iV && this.createNewCluster(FV);
        const lV = FV - this.currentClusterStartMsTimestamp;
        if (lV < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const VV = this.format instanceof ZF ? "WebM" : "Matroska";
            fV.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${VV}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const yV = new Uint8Array(4),
          IV = new DataView(yV.buffer);
        IV.setUint8(0, 128 | VV.track.id), IV.setInt16(1, lV, !1);
        const dV = Math.round(1e3 * GV.duration);
        if (!!GV.additions || "subtitle" === VV.type) {
          const kV = {
            id: wF.BlockGroup,
            data: [{
              id: wF.Block,
              data: [yV, GV.data]
            }, "delta" === GV.type ? {
              id: wF.ReferenceBlock,
              data: new gF(VV.lastWrittenMsTimestamp - FV)
            } : null, GV.additions ? {
              id: wF.BlockAdditions,
              data: [{
                id: wF.BlockMore,
                data: [{
                  id: wF.BlockAddID,
                  data: 1
                }, {
                  id: wF.BlockAdditional,
                  data: GV.additions
                }]
              }]
            } : null, dV > 0 ? {
              id: wF.BlockDuration,
              data: dV
            } : null]
          };
          this.ebmlWriter.writeEBML(kV)
        } else {
          IV.setUint8(3, Number("key" === GV.type) << 7);
          const VV = {
            id: wF.SimpleBlock,
            data: [yV, GV.data]
          };
          this.ebmlWriter.writeEBML(VV)
        }
        this.startTimestamp = Math.min(this.startTimestamp, FV), this.endTimestamp = Math.max(this.endTimestamp, FV + dV), VV.lastWrittenMsTimestamp = FV, this.trackDatasInCurrentCluster.has(VV) || this.trackDatasInCurrentCluster.set(VV, {
          firstMsTimestamp: FV
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, FV)
      }
      createNewCluster(VV) {
        VV = Math.max(0, VV), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: wF.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: wF.Timestamp,
            data: VV
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = VV, this.currentClusterMaxMsTimestamp = VV, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, KV.N)(this.currentCluster), !this.format._options.appendOnly) {
          const VV = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            GV = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(VV, 5), this.writer.seek(GV)
        }
        if (this.format._options.onCluster) {
          (0, KV.N)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: VV,
            start: GV
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(VV, GV, this.currentClusterStartMsTimestamp / 1e3)
        }
        const VV = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          GV = new Map;
        for (const [kV, {
            firstMsTimestamp: iV
          }] of this.trackDatasInCurrentCluster) GV.has(iV) || GV.set(iV, []), GV.get(iV).push(kV);
        const FV = [...GV.entries()].sort(((VV, GV) => VV[0] - GV[0]));
        for (const [kV, iV] of FV)(0, KV.N)(this.cues), this.cues.data.push({
          id: wF.CuePoint,
          data: [{
            id: wF.CueTime,
            data: Math.max(0, kV)
          }, ...iV.map((GV => ({
            id: wF.CueTrackPositions,
            data: [{
              id: wF.CueTrack,
              data: GV.track.id
            }, {
              id: wF.CueClusterPosition,
              data: VV
            }]
          })))]
        })
      }
      async onTrackClose(VV) {
        const GV = await this.mutex.acquire(),
          FV = this.trackDatas.find((GV => GV.track === VV));
        FV && (FV.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), GV()
      }
      async finalize() {
        const VV = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const GV of this.trackDatas) GV.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, KV.N)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const VV = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(VV, 6);
          const GV = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new eF(GV), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, KV.N)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        VV()
      }
    }
    const pF = new Uint32Array(256);
    for (let WF = 0; WF < 256; WF++) {
      let VV = WF << 24;
      for (let GV = 0; GV < 8; GV++) VV = 2147483648 & VV ? VV << 1 ^ 79764919 : VV << 1;
      pF[WF] = VV >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const aF = new Uint32Array(256);
    for (let WF = 0; WF < 256; WF++) {
      let VV = WF << 24;
      for (let GV = 0; GV < 8; GV++) VV = 2147483648 & VV ? VV << 1 ^ 79764919 : VV << 1;
      aF[WF] = VV >>> 0 & 4294967295
    }
    const BF = VV => {
        let GV = 4294967295;
        for (let FV = 0; FV < VV.length; FV++) {
          const kV = VV[FV];
          GV = (GV << 8 ^ aF[GV >>> 24 ^ kV]) >>> 0
        }
        return GV
      },
      mF = new Uint8Array(16);
    {
      const VV = (0, KV.id)(mF);
      mF[0] = 0, VV.setUint16(1, 45069, !1), VV.setUint16(3, 1, !1), mF[5] = 193, mF[6] = 0, mF[7] = 0, VV.setUint16(8, 1, !1), VV.setUint16(10, 61440, !1), VV.setUint32(12, BF(mF.subarray(0, 12)), !1)
    }
    var DF;
    FV(42959);
    ! function(VV) {
      VV[VV.PCM = 1] = "PCM", VV[VV.IEEE_FLOAT = 3] = "IEEE_FLOAT", VV[VV.ALAW = 6] = "ALAW", VV[VV.MULAW = 7] = "MULAW", VV[VV.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(DF || (DF = {}));
    FV(42962), FV(42976), FV(42870);
    class CF {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((VV => iV.v.includes(VV)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((VV => iV.d.includes(VV)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((VV => iV.s.includes(VV)))
      }
      _codecUnsupportedHint(VV) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class UF extends CF {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(VV.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== VV.minimumFragmentDuration && (!(0, KV.Lb)(VV.minimumFragmentDuration) || VV.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== VV.onFtyp && "function" !== typeof VV.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== VV.onMoov && "function" !== typeof VV.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== VV.onMdat && "function" !== typeof VV.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== VV.onMoof && "function" !== typeof VV.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== VV.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(VV.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = VV
      }
      getSupportedTrackCounts() {
        const VV = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: VV
          },
          audio: {
            min: 0,
            max: VV
          },
          subtitle: {
            min: 0,
            max: VV
          },
          total: {
            min: 0,
            max: VV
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
      _createMuxer(VV) {
        return new jF(VV, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class JF extends UF {
      constructor(VV) {
        super(VV)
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
        return [...iV.v, ...iV.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...iV.s]
      }
      _codecUnsupportedHint(VV) {
        return (new uF).getSupportedCodecs().includes(VV) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class EF extends UF {
      constructor(VV) {
        super(VV)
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
        return [...iV.v, ...iV.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...iV.s]
      }
    }
    class uF extends UF {
      constructor(VV) {
        super(VV)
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
        return [...iV.v, ...iV.d]
      }
      _codecUnsupportedHint(VV) {
        return (new JF).getSupportedCodecs().includes(VV) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class rF extends CF {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.appendOnly && "boolean" !== typeof VV.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== VV.minimumClusterDuration && (!(0, KV.Lb)(VV.minimumClusterDuration) || VV.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== VV.onEbmlHeader && "function" !== typeof VV.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== VV.onSegmentHeader && "function" !== typeof VV.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== VV.onCluster && "function" !== typeof VV.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = VV
      }
      _createMuxer(VV) {
        return new cF(VV, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const VV = 127;
        return {
          video: {
            min: 0,
            max: VV
          },
          audio: {
            min: 0,
            max: VV
          },
          subtitle: {
            min: 0,
            max: VV
          },
          total: {
            min: 0,
            max: VV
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
        return [...iV.v, ...iV.i, ...iV.o.filter((VV => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(VV))), ...iV.s]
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
    class ZF extends rF {
      constructor(VV) {
        super(VV)
      }
      getSupportedCodecs() {
        return [...iV.v.filter((VV => ["vp8", "vp9", "av1"].includes(VV))), ...iV.d.filter((VV => ["opus", "vorbis"].includes(VV))), ...iV.s]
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
      _codecUnsupportedHint(VV) {
        return (new rF).getSupportedCodecs().includes(VV) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42870: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => wV
    });
    var kV = FV(42876),
      iV = FV(42881),
      lV = FV(42889),
      fV = FV(42976),
      KV = FV(42951),
      yV = FV(42943),
      IV = FV(42921),
      dV = FV(42959),
      XV = FV(42912);
    const MV = ["video", "audio", "subtitle"];
    class LV {
      constructor(VV, GV, FV, kV, iV) {
        this.id = VV, this.output = GV, this.type = FV, this.source = kV, this.metadata = iV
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
      canBePairedWith(VV) {
        if (!(VV instanceof LV)) throw new TypeError("other must be an OutputTrack.");
        if (this === VV) return !1;
        const GV = (0, kV.ed)(this.metadata.group),
          FV = (0, kV.ed)(VV.metadata.group);
        for (const kV of GV) {
          if (this.type !== VV.type && FV.some((VV => kV === VV))) return !0;
          if (FV.some((VV => kV._pairedGroups.has(VV)))) return !0
        }
        return !1
      }
    }
    class jV extends LV {
      constructor(VV, GV, FV, kV) {
        super(VV, GV, "video", FV, kV)
      }
    }
    class RV extends LV {
      constructor(VV, GV, FV, kV) {
        super(VV, GV, "audio", FV, kV)
      }
    }
    class eV extends LV {
      constructor(VV, GV, FV, kV) {
        super(VV, GV, "subtitle", FV, kV)
      }
    }
    class gV {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(VV) {
        if (!(VV instanceof gV)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === VV) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(VV), VV._pairedGroups.add(this)
      }
    }
    const YV = VV => {
      if (!VV || "object" !== typeof VV) throw new TypeError("metadata must be an object.");
      if (void 0 !== VV.languageCode && !(0, kV.Eb)(VV.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== VV.name && "string" !== typeof VV.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== VV.disposition && (0, iV.s)(VV.disposition), void 0 !== VV.maximumPacketCount && (!Number.isInteger(VV.maximumPacketCount) || VV.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== VV.bitrate && (!Number.isFinite(VV.bitrate) || VV.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== VV.averageBitrate && (!Number.isFinite(VV.averageBitrate) || VV.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== VV.group && !(VV.group instanceof gV) && (!Array.isArray(VV.group) || VV.group.some((VV => !(VV instanceof gV))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class wV extends kV.n {
      get target() {
        const VV = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(VV);
        const GV = this._getRootTarget();
        if ((0, kV.Pb)(GV)) throw new TypeError(VV);
        return GV
      }
      constructor(VV) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new gV, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new kV.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (!(VV.format instanceof lV.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(VV.target instanceof KV.n || VV.target instanceof KV.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (VV.target instanceof KV.n && this._rememberTarget(VV.target), void 0 !== VV.initTarget && !(VV.initTarget instanceof KV.n) && "function" !== typeof VV.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== VV.onFinalize && "function" !== typeof VV.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = VV.format, this.HX = VV.target, this._onFinalize = VV.onFinalize ?? null, this._initTarget = VV.initTarget ?? null, this._initTarget instanceof KV.n && this._rememberTarget(this._initTarget), this._muxer = VV.format._createMuxer(this)
      }
      _getTargetValidated(VV) {
        (0, kV.N)(this.HX instanceof KV.j);
        const GV = this.HX.getTarget(VV),
          FV = VV => {
            if (!(VV instanceof KV.n)) throw new TypeError("getTarget must return a Target.");
            return VV
          };
        return (0, kV.Pb)(GV) ? GV.then(FV) : FV(GV)
      }
      async _getTarget(VV) {
        (0, kV.N)(this.HX instanceof KV.j);
        const GV = await this._getTargetValidated(VV);
        return this._emit("target", {
          target: GV,
          request: VV,
          isRoot: VV.isRoot
        }), "canceled" === this.state ? await GV._close() : this._rememberTarget(GV), GV
      }
      _rememberTarget(VV) {
        this._unfinalizedTargets.add(VV), VV.on("finalized", (() => this._unfinalizedTargets.delete(VV)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, kV.N)(null !== this._initTarget), this._initTarget instanceof KV.n) return this._initTarget;
        const VV = await this._initTarget();
        return "canceled" === this.state ? await VV._close() : this._rememberTarget(VV), VV
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.HX instanceof KV.n) return this._emit("target", {
          target: this.HX,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.HX, this.HX;
        const VV = {
            path: this.HX.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          GV = this._getTargetValidated(VV),
          FV = GV => ("canceled" === this.state ? GV._close() : this._rememberTarget(GV), this._emit("target", {
            target: GV,
            request: VV,
            isRoot: !0
          }), this._rootTarget = GV, GV);
        return (0, kV.Pb)(GV) ? this._rootTargetPromise = GV.then(FV) : FV(GV)
      }
      _getRootWriter(VV) {
        return this._rootWriterPromise ??= (async () => {
          const GV = await this._getRootTarget(),
            FV = new yV.d(GV, "boolean" === typeof VV ? VV : VV(GV));
          return FV.start(), FV
        })()
      }
      addVideoTrack(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(VV instanceof fV.n)) throw new TypeError("source must be a VideoSource.");
        if (YV(GV), void 0 !== GV.rotation && ![0, 90, 180, 270].includes(GV.rotation)) throw new TypeError(`Invalid video rotation: ${GV.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== GV.flip && "boolean" !== typeof GV.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== GV.transformationMatrix && (!Array.isArray(GV.transformationMatrix) || 9 !== GV.transformationMatrix.length || !GV.transformationMatrix.every((VV => Number.isFinite(VV))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== GV.frameRate && (!Number.isFinite(GV.frameRate) || GV.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${GV.frameRate}. Must be a positive number.`);
        if (void 0 !== GV.hasOnlyKeyPackets && "boolean" !== typeof GV.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== GV.canBeTransparent && "boolean" !== typeof GV.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== GV.decoderConfig && (0, XV._)({
            decoderConfig: GV.decoderConfig
          }, VV._codec), void 0 !== GV.primingPacket) {
          if (!(GV.primingPacket instanceof dV.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === GV.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const FV = {
          ...GV
        };
        return FV.group ??= this.defaultTrackGroup, this._addTrack(new jV(this.tracks.length + 1, this, VV, FV))
      }
      addAudioTrack(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(VV instanceof fV.b)) throw new TypeError("source must be an AudioSource.");
        if (YV(GV), void 0 !== GV.decoderConfig && (0, XV.X)({
            decoderConfig: GV.decoderConfig
          }, VV._codec), void 0 !== GV.primingPacket) {
          if (!(GV.primingPacket instanceof dV.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === GV.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const FV = {
          ...GV
        };
        return FV.group ??= this.defaultTrackGroup, this._addTrack(new RV(this.tracks.length + 1, this, VV, FV))
      }
      addSubtitleTrack(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(VV instanceof fV.k)) throw new TypeError("source must be a SubtitleSource.");
        YV(GV);
        const FV = {
          ...GV
        };
        return FV.group ??= this.defaultTrackGroup, this._addTrack(new eV(this.tracks.length + 1, this, VV, FV))
      }
      setMetadataTags(VV) {
        if ((0, iV.r)(VV), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = VV
      }
      _addTrack(VV) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (VV.source._connectedTrack) throw new Error("Source is already used for a track.");
        const GV = this.format.getSupportedTrackCounts(),
          FV = this.tracks.reduce(((GV, FV) => GV + (FV.type === VV.type ? 1 : 0)), 0),
          kV = GV[VV.type].max;
        if (FV === kV) throw new Error(0 === kV ? `${this.format._name} does not support ${VV.type} tracks.` : `${this.format._name} does not support more than ${kV} ${VV.type} track` + (1 === kV ? "" : "s") + ".");
        const iV = GV.total.max;
        if (this.tracks.length === iV) throw new Error(`${this.format._name} does not support more than ${iV} tracks` + (1 === iV ? "" : "s") + " in total.");
        if (VV.isVideoTrack()) {
          const GV = this.format.getSupportedVideoCodecs();
          if (0 === GV.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(VV.source._codec));
          if (!GV.includes(VV.source._codec)) throw new Error(`Codec '${VV.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${GV.map((VV=>`'${VV}'`)).join(", ")}.` + this.format._codecUnsupportedHint(VV.source._codec))
        } else if (VV.isAudioTrack()) {
          const GV = this.format.getSupportedAudioCodecs();
          if (0 === GV.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(VV.source._codec));
          if (!GV.includes(VV.source._codec)) throw new Error(`Codec '${VV.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${GV.map((VV=>`'${VV}'`)).join(", ")}.` + this.format._codecUnsupportedHint(VV.source._codec))
        } else if (VV.isSubtitleTrack()) {
          const GV = this.format.getSupportedSubtitleCodecs();
          if (0 === GV.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(VV.source._codec));
          if (!GV.includes(VV.source._codec)) throw new Error(`Codec '${VV.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${GV.map((VV=>`'${VV}'`)).join(", ")}.` + this.format._codecUnsupportedHint(VV.source._codec))
        }
        return this.tracks.push(VV), VV.source._connectedTrack = VV, VV
      }
      hasEnoughTracks() {
        const VV = this.format.getSupportedTrackCounts();
        for (const FV of MV) {
          if (this.tracks.reduce(((VV, GV) => VV + (GV.type === FV ? 1 : 0)), 0) < VV[FV].min) return !1
        }
        const GV = VV.total.min;
        return !(this.tracks.length < GV)
      }
      async start() {
        const VV = this.format.getSupportedTrackCounts();
        for (const FV of MV) {
          const GV = this.tracks.reduce(((VV, GV) => VV + (GV.type === FV ? 1 : 0)), 0),
            kV = VV[FV].min;
          if (GV < kV) throw new Error(kV === VV[FV].max ? `${this.format._name} requires exactly ${kV} ${FV} track${1===kV?"":"s"}.` : `${this.format._name} requires at least ${kV} ${FV} track${1===kV?"":"s"}.`)
        }
        const GV = VV.total.min;
        if (this.tracks.length < GV) throw new Error(GV === VV.total.max ? `${this.format._name} requires exactly ${GV} track` + (1 === GV ? "" : "s") + "." : `${this.format._name} requires at least ${GV} track` + (1 === GV ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (IV.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const VV = this._mutex.acquire();
          try {
            await this._muxer.start();
            const VV = this.tracks.map((VV => VV.source._start()));
            await Promise.all(VV)
          } finally {
            (await VV)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const VV = await this._mutex.acquire();
          try {
            const VV = this.tracks.map((VV => VV.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(VV), await Promise.all([...this._unfinalizedTargets].map((VV => VV._close()))), this._unfinalizedTargets.clear()
          } finally {
            VV()
          }
        })() : void("finalized" === this.state && IV.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (IV.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const VV = await this._mutex.acquire();
          try {
            const VV = this.tracks.map((VV => VV.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(VV), await this._muxer.finalize(), this._rootWriterPromise) {
              const VV = await this._rootWriterPromise;
              VV.finalized || (await VV.flush(), await VV.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (GV) {
            throw this.state = "canceled", GV
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((VV => VV._close().catch((() => {}))))), this._unfinalizedTargets.clear(), VV()
          }
        })()
      }
    }
  },
  42959: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => iV
    });
    var kV = FV(42876);
    const iV = new Uint8Array(0);
    class lV {
      constructor(VV, GV, FV, kV) {
        let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          fV = arguments.length > 5 ? arguments[5] : void 0,
          KV = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = VV, this.type = GV, this.timestamp = FV, this.duration = kV, this.sequenceNumber = lV, VV === iV && void 0 === fV) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === fV && (fV = VV.byteLength), !(VV instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== GV && "delta" !== GV) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(FV)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(kV) || kV < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(lV)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(fV) || fV < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== KV && ("object" !== typeof KV || !KV)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== KV?.alpha && !(KV.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== KV?.alphaByteLength && (!Number.isInteger(KV.alphaByteLength) || KV.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = fV, this.sideData = KV ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === iV
      }
      get microsecondTimestamp() {
        return Math.trunc(kV.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kV.v * this.duration)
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
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: VV,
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
      static fromEncodedChunk(VV, GV) {
        if (!(VV instanceof EncodedVideoChunk || VV instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const FV = new Uint8Array(VV.byteLength);
        return VV.copyTo(FV), new lV(FV, VV.type, VV.timestamp / 1e6, (VV.duration ?? 0) / 1e6, void 0, void 0, GV)
      }
      clone(VV) {
        if (void 0 !== VV && ("object" !== typeof VV || null === VV)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== VV?.data && !(VV.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== VV?.type && "key" !== VV.type && "delta" !== VV.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== VV?.timestamp && !Number.isFinite(VV.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== VV?.duration && !Number.isFinite(VV.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== VV?.sequenceNumber && !Number.isFinite(VV.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== VV?.sideData && ("object" !== typeof VV.sideData || null === VV.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new lV(VV?.data ?? this.data, VV?.type ?? this.type, VV?.timestamp ?? this.timestamp, VV?.duration ?? this.duration, VV?.sequenceNumber ?? this.sequenceNumber, this.byteLength, VV?.sideData ?? this.sideData)
      }
    }
  },
  42968: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => DV,
      c: () => LV,
      e: () => WV,
      h: () => rV,
      l: () => OV
    });
    var kV = FV(42876),
      iV = FV(42921),
      lV = function(VV, GV, FV) {
        if (null !== GV && void 0 !== GV) {
          if ("object" !== typeof GV && "function" !== typeof GV) throw new TypeError("Object expected.");
          var kV, iV;
          if (FV) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            kV = GV[Symbol.asyncDispose]
          }
          if (void 0 === kV) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            kV = GV[Symbol.dispose], FV && (iV = kV)
          }
          if ("function" !== typeof kV) throw new TypeError("Object not disposable.");
          iV && (kV = function() {
            try {
              iV.call(this)
            } catch (VV) {
              return Promise.reject(VV)
            }
          }), VV.stack.push({
            value: GV,
            dispose: kV,
            async: FV
          })
        } else FV && VV.stack.push({
          async: !0
        });
        return GV
      },
      fV = function(VV) {
        return function(GV) {
          function FV(FV) {
            GV.error = GV.hasError ? new VV(FV, GV.error, "An error was suppressed during disposal.") : FV, GV.hasError = !0
          }
          var kV, iV = 0;
          return function VV() {
            for (; kV = GV.stack.pop();) try {
              if (!kV.async && 1 === iV) return iV = 0, GV.stack.push(kV), Promise.resolve().then(VV);
              if (kV.dispose) {
                var lV = kV.dispose.call(kV.value);
                if (kV.async) return iV |= 2, Promise.resolve(lV).then(VV, (function(GV) {
                  return FV(GV), VV()
                }))
              } else iV |= 1
            } catch (fV) {
              FV(fV)
            }
            if (1 === iV) return GV.hasError ? Promise.reject(GV.error) : Promise.resolve();
            if (GV.hasError) throw GV.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(VV, GV, FV) {
        var kV = new Error(FV);
        return kV.name = "SuppressedError", kV.error = VV, kV.suppressed = GV, kV
      });
    (0, kV.tc)();
    let KV = -1 / 0,
      yV = -1 / 0,
      IV = null;
    "undefined" !== typeof FinalizationRegistry && (IV = new FinalizationRegistry((VV => {
      const GV = performance.now();
      "video" === VV.type ? (GV - KV >= 1e3 && (iV.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), KV = GV), "undefined" !== typeof VideoFrame && VV.data instanceof VideoFrame && VV.data.close()) : (GV - yV >= 1e3 && (iV.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), yV = GV), "undefined" !== typeof AudioData && VV.data instanceof AudioData && VV.data.close())
    })));
    class dV {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const XV = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      MV = new Set(XV);
    class LV {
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
        return Math.trunc(kV.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kV.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(VV, GV) {
        if (this._closed = !1, VV instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && VV instanceof SharedArrayBuffer || ArrayBuffer.isView(VV)) {
          if (!GV || "object" !== typeof GV) throw new TypeError("init must be an object.");
          if (void 0 === GV.format || !MV.has(GV.format)) throw new TypeError("init.format must be one of: " + XV.join(", "));
          if (!Number.isInteger(GV.codedWidth) || GV.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(GV.codedHeight) || GV.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== GV.rotation && ![0, 90, 180, 270].includes(GV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== GV.flip && "boolean" !== typeof GV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(GV.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== GV.duration && (!Number.isFinite(GV.duration) || GV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== GV.layout) {
            if (!Array.isArray(GV.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const VV of GV.layout) {
              if (!VV || "object" !== typeof VV || Array.isArray(VV)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(VV.offset) || VV.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(VV.stride) || VV.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== GV.visibleRect && (0, kV.sd)(GV.visibleRect, "init.visibleRect"), void 0 !== GV.displayWidth && (!Number.isInteger(GV.displayWidth) || GV.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== GV.displayHeight && (!Number.isInteger(GV.displayHeight) || GV.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== GV.displayWidth !== (void 0 !== GV.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = GV.format, this.rotation = GV.rotation ?? 0, this.flip = GV.flip ?? !1, this.timestamp = GV.timestamp, this.duration = GV.duration ?? 0;
          const FV = GV.layout ?? qV(GV.format, GV.codedWidth, GV.codedHeight);
          let iV = GV.colorSpace ?? null;
          null === iV && (iV = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: GV.visibleRect?.left ?? 0,
            top: GV.visibleRect?.top ?? 0,
            width: GV.visibleRect?.width ?? GV.codedWidth,
            height: GV.visibleRect?.height ?? GV.codedHeight
          }, void 0 !== GV.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? GV.displayWidth : GV.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? GV.displayHeight : GV.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = GV._doNotCopy ? (0, kV.ld)(VV) : (0, kV.ld)(VV).slice(), this._layout = FV, this.colorSpace = new YV(iV)
        } else if ("undefined" !== typeof VideoFrame && VV instanceof VideoFrame) {
          if (void 0 !== GV?.rotation && ![0, 90, 180, 270].includes(GV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== GV?.flip && "boolean" !== typeof GV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== GV?.timestamp && !Number.isFinite(GV?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== GV?.duration && (!Number.isFinite(GV.duration) || GV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== GV?.visibleRect && (0, kV.sd)(GV.visibleRect, "init.visibleRect"), this._data = VV, this._layout = null, this.format = VV.format, this.visibleRect = {
            left: VV.visibleRect?.x ?? 0,
            top: VV.visibleRect?.y ?? 0,
            width: VV.visibleRect?.width ?? VV.codedWidth,
            height: VV.visibleRect?.height ?? VV.codedHeight
          }, this.rotation = GV?.rotation ?? 0, this.flip = GV?.flip ?? !1, this.squarePixelWidth = VV.displayWidth, this.squarePixelHeight = VV.displayHeight, this.timestamp = GV?.timestamp ?? VV.timestamp / 1e6, this.duration = GV?.duration ?? (VV.duration ?? 0) / 1e6, this.colorSpace = new YV(VV.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && VV instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && VV instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && VV instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && VV instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && VV instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && VV instanceof OffscreenCanvas) {
          if (!GV || "object" !== typeof GV) throw new TypeError("init must be an object.");
          if (void 0 !== GV.rotation && ![0, 90, 180, 270].includes(GV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== GV.flip && "boolean" !== typeof GV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(GV.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== GV.duration && (!Number.isFinite(GV.duration) || GV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== GV.visibleRect && (0, kV.sd)(GV.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new LV(new VideoFrame(VV, {
            timestamp: Math.trunc(GV.timestamp * kV.v),
            duration: Math.trunc((GV.duration ?? 0) * kV.v) || void 0,
            visibleRect: GV.visibleRect && {
              x: GV.visibleRect.left,
              y: GV.visibleRect.top,
              width: GV.visibleRect.width,
              height: GV.visibleRect.height
            }
          }), GV);
          let FV = 0,
            iV = 0;
          if ("naturalWidth" in VV ? (FV = VV.naturalWidth, iV = VV.naturalHeight) : "videoWidth" in VV ? (FV = VV.videoWidth, iV = VV.videoHeight) : "width" in VV && (FV = Number(VV.width), iV = Number(VV.height)), !FV || !iV) throw new TypeError("Could not determine dimensions.");
          const lV = GV.visibleRect ?? {
              left: 0,
              top: 0,
              width: FV,
              height: iV
            },
            fV = new OffscreenCanvas(lV.width, lV.height),
            KV = fV.getContext("2d", {
              alpha: (0, kV.Cb)(),
              willReadFrequently: !0
            });
          if (!KV) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          KV.drawImage(VV, -lV.left, -lV.top), this._data = fV, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: lV.width,
            height: lV.height
          }, this.squarePixelWidth = lV.width, this.squarePixelHeight = lV.height, this.rotation = GV.rotation ?? 0, this.flip = GV.flip ?? !1, this.timestamp = GV.timestamp, this.duration = GV.duration ?? 0, this.colorSpace = new YV({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(VV instanceof dV)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!GV || "object" !== typeof GV) throw new TypeError("init must be an object.");
          if (void 0 !== GV.rotation && ![0, 90, 180, 270].includes(GV.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== GV.flip && "boolean" !== typeof GV.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(GV.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== GV.duration && (!Number.isFinite(GV.duration) || GV.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = VV, VV._referenceCount++, this.format = VV.getFormat(), null !== this.format && !XV.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: VV.getCodedWidth(),
              height: VV.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = VV.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = VV.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = GV.rotation ?? 0, this.flip = GV.flip ?? !1, this.timestamp = GV.timestamp, this.duration = GV.duration ?? 0, this.colorSpace = VV.getColorSpace()
        }
        this.encodeOptions = GV?.encodeOptions ?? {}, this.pixelAspectRatio = (0, kV.Zc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), IV?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, kV.N)(null !== this._data), this._data instanceof dV ? new LV(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : wV(this._data) ? new LV(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, kV.N)(this._layout), new LV(this._data, {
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
        })) : new LV(this._data, {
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
        this._closed || (IV?.unregister(this), this._data instanceof dV ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : wV(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (tV(VV), this._closed) throw new Error("VideoSample is closed.");
        if (null == (VV.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (wV(this._data)) return this._data.allocationSize(VV);
        return TV(this, VV).allocationSize
      }
      async copyTo(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, kV.wb)(VV)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (tV(GV), this._closed) throw new Error("VideoSample is closed.");
        if (null == (GV.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, kV.N)(null !== this._data), wV(this._data)) return this._data.copyTo(VV, GV);
        if (GV.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(GV.format)) {
          if (!(this._data instanceof dV)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const FV = this.toVideoFrame(),
              kV = await FV.copyTo(VV, GV);
            return FV.close(), kV
          } {
            const FV = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const kV = lV(FV, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, GV.colorSpace ?? "srgb"), !1);
              if (!(kV instanceof LV)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(kV.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${kV.format}' instead.`);
              return await kV.copyTo(VV, GV)
            } catch (MV) {
              FV.error = MV, FV.hasError = !0
            } finally {
              fV(FV)
            }
          }
        }
        const FV = TV(this, GV);
        (0, kV.N)(this.format);
        const iV = (0, kV.ld)(VV);
        if (iV.byteLength < FV.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${FV.allocationSize}, Available: ${iV.byteLength}`);
        const KV = AV(this.format);
        let yV;
        if (this._data instanceof dV) {
          let VV = this._data.getDataPlanes();
          if ((0, kV.Pb)(VV) && (VV = await VV), !Array.isArray(VV) || VV.some((VV => !(VV.data instanceof Uint8Array) || !Number.isInteger(VV.stride) || VV.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          yV = VV
        } else if (this._data instanceof Uint8Array)(0, kV.N)(this._layout), (0, kV.N)(this._layout.length === KV.length), yV = this._layout.map(((VV, GV) => {
          const FV = Math.ceil(this.codedHeight / KV[GV].heightDivisor);
          return {
            data: this._data.subarray(VV.offset, VV.offset + VV.stride * FV),
            stride: VV.stride
          }
        }));
        else {
          const VV = this._data.getContext("2d");
          (0, kV.N)(VV);
          const GV = VV.getImageData(0, 0, this.codedWidth, this.codedHeight);
          yV = [{
            data: (0, kV.ld)(GV.data),
            stride: 4 * this.codedWidth
          }]
        }
        const IV = [],
          XV = KV.length;
        for (let kV = 0; kV < XV; kV++) {
          const VV = FV.computedLayouts[kV],
            GV = yV[kV].stride,
            lV = yV[kV].data;
          let fV = VV.sourceTop * GV;
          fV += VV.sourceLeftBytes;
          let KV = VV.destinationOffset;
          const dV = VV.sourceWidthBytes,
            XV = {
              offset: KV,
              stride: VV.destinationStride
            };
          for (let FV = 0; FV < VV.sourceHeight; FV++) {
            if (fV + dV > lV.byteLength) throw new Error("Source buffer OOB read.");
            if (KV + dV > iV.byteLength) throw new Error("Destination buffer OOB write.");
            const FV = lV.subarray(fV, fV + dV);
            iV.set(FV, KV), fV += GV, KV += VV.destinationStride
          }
          IV.push(XV)
        }
        if (void 0 !== GV.format) {
          const VV = this.format.startsWith("RGB") !== GV.format.startsWith("RGB"),
            kV = this.format.includes("X") && GV.format.includes("A");
          if (VV || kV)
            for (let GV = 0; GV < FV.allocationSize; GV += 4) {
              if (VV) {
                const VV = iV[GV],
                  FV = iV[GV + 2];
                iV[GV] = FV, iV[GV + 2] = VV
              }
              kV && (iV[GV + 3] = 255)
            }
        }
        return IV
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kV.N)(null !== this._data), this._data instanceof dV) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const VV = this._data.getDataPlanes();
          if ((0, kV.Pb)(VV)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const GV = VV.reduce(((VV, GV) => VV + GV.data.byteLength), 0),
            FV = new Uint8Array(GV);
          let iV = 0;
          const lV = [];
          for (const kV of VV) FV.set(kV.data, iV), lV.push(iV), iV += kV.data.byteLength;
          return new VideoFrame(FV, {
            format: this.format,
            layout: VV.map(((VV, GV) => ({
              offset: lV[GV],
              stride: VV.stride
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
        return wV(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, kV.N)(this._layout), new VideoFrame(this._data, {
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
      draw(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
        let IV = 0,
          dV = 0,
          XV = this.displayWidth,
          MV = this.displayHeight,
          LV = 0,
          jV = 0,
          RV = this.displayWidth,
          eV = this.displayHeight;
        if (void 0 !== lV ? (IV = GV, dV = FV, XV = kV, MV = iV, LV = lV, jV = fV, void 0 !== KV ? (RV = KV, eV = yV) : (RV = XV, eV = MV)) : (LV = GV, jV = FV, void 0 !== kV && (RV = kV, eV = iV)), !("undefined" !== typeof CanvasRenderingContext2D && VV instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && VV instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(IV)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(dV)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(XV) || XV < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(MV) || MV < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(LV)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(jV)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(RV) || RV < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(eV) || eV < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: IV,
          sy: dV,
          sWidth: XV,
          sHeight: MV
        } = this._unmapSourceRegion(IV, dV, XV, MV, this.rotation, this.flip));
        const gV = this.toCanvasImageSource();
        VV.save();
        const YV = LV + RV / 2,
          wV = jV + eV / 2;
        VV.translate(YV, wV), this.flip && VV.scale(-1, 1), VV.rotate(this.rotation * Math.PI / 180);
        const oV = this.rotation % 180 === 0 ? 1 : RV / eV;
        VV.scale(1 / oV, oV), VV.drawImage(gV, IV, dV, XV, MV, -RV / 2, -eV / 2, RV, eV), VV.restore()
      }
      drawWithFit(VV, GV) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && VV instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && VV instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!GV || "object" !== typeof GV) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(GV.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== GV.rotation && ![0, 90, 180, 270].includes(GV.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== GV.flip && "boolean" !== typeof GV.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== GV.crop && OV(GV.crop, "options.");
        const FV = VV.canvas.width,
          kV = VV.canvas.height,
          iV = GV.rotation ?? this.rotation,
          lV = GV.flip ?? this.flip,
          [fV, KV] = iV % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let yV, IV, dV, XV, MV = GV.crop;
        MV && (MV = oV(MV, fV, KV));
        const {
          sx: LV,
          sy: jV,
          sWidth: RV,
          sHeight: eV
        } = this._unmapSourceRegion(GV.crop?.left ?? 0, GV.crop?.top ?? 0, GV.crop?.width ?? fV, GV.crop?.height ?? KV, iV, lV);
        if ("fill" === GV.fit) yV = 0, IV = 0, dV = FV, XV = kV;
        else {
          const [VV, iV] = GV.crop ? [GV.crop.width, GV.crop.height] : [fV, KV], lV = "contain" === GV.fit ? Math.min(FV / VV, kV / iV) : Math.max(FV / VV, kV / iV);
          dV = VV * lV, XV = iV * lV, yV = (FV - dV) / 2, IV = (kV - XV) / 2
        }
        VV.save();
        const gV = iV % 180 === 0 ? 1 : dV / XV;
        VV.translate(FV / 2, kV / 2), lV && VV.scale(-1, 1), VV.rotate(iV * Math.PI / 180), VV.scale(1 / gV, gV), VV.translate(-FV / 2, -kV / 2), VV.drawImage(this.toCanvasImageSource(), LV, jV, RV, eV, yV, IV, dV, XV), VV.restore()
      }
      _unmapSourceRegion(VV, GV, FV, kV, iV, lV) {
        if (lV) {
          VV = (iV % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - VV - FV
        }
        return 90 === iV ? [VV, GV, FV, kV] = [GV, this.squarePixelHeight - VV - FV, kV, FV] : 180 === iV ? [VV, GV] = [this.squarePixelWidth - VV - FV, this.squarePixelHeight - GV - kV] : 270 === iV && ([VV, GV, FV, kV] = [this.squarePixelWidth - GV - kV, VV, kV, FV]), {
          sx: VV,
          sy: GV,
          sWidth: FV,
          sHeight: kV
        }
      }
      _drawWithFitAndMipmapping(VV, GV, FV) {
        const kV = VV.width,
          iV = VV.height,
          [lV, fV] = FV.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          KV = FV.crop ? FV.crop.width : lV,
          yV = FV.crop ? FV.crop.height : fV;
        let IV = 0;
        2 * kV < KV && 2 * iV < yV && (IV = Math.floor(Math.log2(Math.min(KV / kV, yV / iV))));
        const dV = kV * 2 ** IV,
          XV = iV * 2 ** IV,
          {
            canvas: MV,
            context: LV,
            isNew: jV
          } = IV > 0 ? gV(dV, XV) : {
            canvas: VV,
            context: GV,
            isNew: FV.targetIsFresh
          };
        LV.imageSmoothingQuality = "high", FV.fillBlack ? (LV.fillStyle = "black", LV.fillRect(0, 0, dV, XV)) : jV || LV.clearRect(0, 0, dV, XV), this.drawWithFit(LV, {
          fit: FV.fit,
          rotation: FV.rotation,
          flip: FV.flip,
          crop: FV.crop
        }), LV.globalCompositeOperation = "copy";
        for (let RV = IV; RV > 1; RV--) {
          const VV = kV * 2 ** RV,
            GV = iV * 2 ** RV;
          LV.drawImage(MV, 0, 0, VV, GV, 0, 0, VV / 2, GV / 2)
        }
        LV.globalCompositeOperation = "source-over", IV > 0 && (GV.imageSmoothingQuality = "high", GV.globalCompositeOperation = "copy", GV.drawImage(MV, 0, 0, 2 * kV, 2 * iV, 0, 0, kV, iV), GV.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kV.N)(null !== this._data), this._data instanceof dV || this._data instanceof Uint8Array) {
          const VV = this.toVideoFrame();
          return queueMicrotask((() => VV.close())), VV
        }
        return this._data
      }
      async transform(VV) {
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.width && (!Number.isInteger(VV.width) || VV.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== VV.height && (!Number.isInteger(VV.height) || VV.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== VV.roundDimensionsTo && (!Number.isInteger(VV.roundDimensionsTo) || VV.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== VV.fit && !["fill", "contain", "cover"].includes(VV.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== VV.width && void 0 !== VV.height && void 0 === VV.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== VV.rotate && ![0, 90, 180, 270].includes(VV.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== VV.flip && "boolean" !== typeof VV.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== VV.crop && OV(VV.crop, "options."), void 0 !== VV.alpha && !["keep", "discard"].includes(VV.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: GV,
          flip: FV
        } = (0, kV.ib)(this.rotation, this.flip, VV.rotate ?? 0, VV.flip ?? !1), [iV, lV] = GV % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let fV = VV.crop;
        fV && (fV = oV(fV, iV, lV));
        const KV = fV ? fV.width : iV,
          yV = fV ? fV.height : lV,
          IV = KV / yV;
        let dV, XV;
        void 0 !== VV.width && void 0 === VV.height ? (dV = VV.width, XV = dV / IV) : void 0 === VV.width && void 0 !== VV.height ? (XV = VV.height, dV = XV * IV) : void 0 !== VV.width && void 0 !== VV.height ? (dV = VV.width, XV = VV.height) : (dV = KV, XV = yV), dV = (0, kV.Mc)(dV, VV.roundDimensionsTo ?? 1), XV = (0, kV.Mc)(XV, VV.roundDimensionsTo ?? 1);
        const MV = {
          width: dV,
          height: XV,
          fit: VV.fit ?? "fill",
          rotation: GV,
          flip: FV,
          crop: fV ?? {
            left: 0,
            top: 0,
            width: iV,
            height: lV
          },
          alpha: VV.alpha ?? "keep"
        };
        for (const LV of jV) {
          let VV = LV(this, MV);
          if ((0, kV.Pb)(VV) && (VV = await VV), null !== VV) return VV
        }
        const {
          canvas: RV,
          context: eV,
          isNew: YV
        } = gV(MV.width, MV.height);
        return this._drawWithFitAndMipmapping(RV, eV, {
          fit: MV.fit,
          rotation: MV.rotation,
          flip: MV.flip,
          crop: MV.crop,
          targetIsFresh: YV,
          fillBlack: "discard" === MV.alpha
        }), new LV(RV, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(VV) {
        if (![0, 90, 180, 270].includes(VV)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = VV
      }
      setFlip(VV) {
        if ("boolean" !== typeof VV) throw new TypeError("newFlip must be a boolean.");
        this.flip = VV
      }
      setTimestamp(VV) {
        if (!Number.isFinite(VV)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = VV
      }
      setDuration(VV) {
        if (!Number.isFinite(VV) || VV < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = VV
      }
      setEncodeOptions(VV) {
        if (!VV || "object" !== typeof VV) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = VV
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const jV = [],
      RV = [];
    let eV = 0;
    const gV = (VV, GV) => {
      for (const kV of RV)
        if (kV.canvas.width === VV && kV.canvas.height === GV) return kV.age = eV++, {
          canvas: kV.canvas,
          context: kV.context,
          isNew: !1
        };
      let FV;
      if ("undefined" !== typeof OffscreenCanvas) FV = new OffscreenCanvas(VV, GV);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        FV = document.createElement("canvas"), FV.width = VV, FV.height = GV
      }
      const iV = FV.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!iV) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return RV.length >= 3 && RV.splice((0, kV.K)(RV, (VV => VV.age)), 1), RV.push({
        canvas: FV,
        context: iV,
        age: eV++
      }), {
        canvas: FV,
        context: iV,
        isNew: !0
      }
    };
    class YV {
      constructor(VV) {
        if (void 0 !== VV) {
          if (!VV || "object" !== typeof VV) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const GV = Object.keys(kV.i);
          if (null != VV.primaries && !GV.includes(VV.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${GV.join(", ")}.`);
          const FV = Object.keys(kV.z);
          if (null != VV.transfer && !FV.includes(VV.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${FV.join(", ")}.`);
          const iV = Object.keys(kV.s);
          if (null != VV.matrix && !iV.includes(VV.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${iV.join(", ")}.`);
          if (null != VV.fullRange && "boolean" !== typeof VV.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = VV?.primaries ?? null, this.transfer = VV?.transfer ?? null, this.matrix = VV?.matrix ?? null, this.fullRange = VV?.fullRange ?? null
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
    const wV = VV => "undefined" !== typeof VideoFrame && VV instanceof VideoFrame,
      oV = (VV, GV, FV) => {
        const iV = Math.min(VV.left, GV),
          lV = Math.min(VV.top, FV),
          fV = Math.min(VV.width, GV - iV),
          KV = Math.min(VV.height, FV - lV);
        return (0, kV.N)(fV >= 0), (0, kV.N)(KV >= 0), {
          left: iV,
          top: lV,
          width: fV,
          height: KV
        }
      },
      OV = (VV, GV) => {
        if (!VV || "object" !== typeof VV) throw new TypeError(GV + "crop, when provided, must be an object.");
        if (!Number.isInteger(VV.left) || VV.left < 0) throw new TypeError(GV + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(VV.top) || VV.top < 0) throw new TypeError(GV + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(VV.width) || VV.width < 0) throw new TypeError(GV + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(VV.height) || VV.height < 0) throw new TypeError(GV + "crop.height must be a non-negative integer.")
      },
      tV = VV => {
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (void 0 !== VV.colorSpace && !["display-p3", "srgb"].includes(VV.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== VV.format && "string" !== typeof VV.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== VV.layout) {
          if (!Array.isArray(VV.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const GV of VV.layout) {
            if (!GV || "object" !== typeof GV) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(GV.offset) || GV.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(GV.stride) || GV.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== VV.rect) {
          if (!VV.rect || "object" !== typeof VV.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== VV.rect.x && (!Number.isInteger(VV.rect.x) || VV.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== VV.rect.y && (!Number.isInteger(VV.rect.y) || VV.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== VV.rect.width && (!Number.isInteger(VV.rect.width) || VV.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== VV.rect.height && (!Number.isInteger(VV.rect.height) || VV.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      qV = (VV, GV, FV) => {
        const kV = AV(VV),
          iV = [];
        let lV = 0;
        for (const fV of kV) {
          const VV = Math.ceil(GV / fV.widthDivisor),
            kV = Math.ceil(FV / fV.heightDivisor),
            KV = VV * fV.sampleBytes,
            yV = KV * kV;
          iV.push({
            offset: lV,
            stride: KV
          }), lV += yV
        }
        return iV
      },
      AV = VV => {
        const GV = (VV, GV, FV, kV, iV) => {
          const lV = [{
            sampleBytes: VV,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: GV,
            widthDivisor: FV,
            heightDivisor: kV
          }, {
            sampleBytes: GV,
            widthDivisor: FV,
            heightDivisor: kV
          }];
          return iV && lV.push({
            sampleBytes: VV,
            widthDivisor: 1,
            heightDivisor: 1
          }), lV
        };
        switch (VV) {
          case "I420":
            return GV(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return GV(2, 2, 2, 2, !1);
          case "I420A":
            return GV(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return GV(2, 2, 2, 2, !0);
          case "I422":
            return GV(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return GV(2, 2, 2, 1, !1);
          case "I422A":
            return GV(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return GV(2, 2, 2, 1, !0);
          case "I444":
            return GV(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return GV(2, 2, 1, 1, !1);
          case "I444A":
            return GV(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return GV(2, 2, 1, 1, !0);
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
            (0, kV.L)(VV), (0, kV.N)(!1)
        }
      },
      TV = (VV, GV) => {
        const FV = {
            left: 0,
            top: 0,
            width: VV.codedWidth,
            height: VV.codedHeight
          },
          kV = GV.rect,
          iV = cV(FV, kV, VV.codedWidth, VV.codedHeight, VV.format),
          lV = GV.layout;
        let fV;
        if (GV.format && GV.format !== VV.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(GV.format)) throw new Error("NotSupportedError: Invalid destination format.");
          fV = GV.format
        } else fV = VV.format;
        return aV(iV, fV, lV)
      },
      cV = (VV, GV, FV, kV, iV) => {
        const lV = {
          ...VV
        };
        if (void 0 !== GV) {
          if (0 === GV.width || 0 === GV.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((GV.x || 0) + (GV.width || 0) > FV) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((GV.y || 0) + (GV.height || 0) > kV) throw new TypeError("visibleRect exceeds codedHeight.");
          lV.x = GV.x || 0, lV.y = GV.y || 0, lV.width = GV.width || 0, lV.height = GV.height || 0
        }
        if (!pV(iV, lV)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return lV
      },
      pV = (VV, GV) => {
        if (null === VV) return !0;
        const FV = AV(VV);
        for (let kV = 0; kV < FV.length; kV++) {
          const VV = FV[kV],
            iV = VV.widthDivisor,
            lV = VV.heightDivisor;
          if ((GV.x || 0) % iV !== 0) return !1;
          if ((GV.y || 0) % lV !== 0) return !1
        }
        return !0
      },
      aV = (VV, GV, FV) => {
        const kV = AV(GV),
          iV = kV.length;
        if (void 0 !== FV && FV.length !== iV) throw new TypeError(`Layout must have ${iV} planes.`);
        let lV = 0;
        const fV = [],
          KV = [];
        for (let yV = 0; yV < iV; yV++) {
          const GV = kV[yV],
            iV = GV.sampleBytes,
            IV = GV.widthDivisor,
            dV = GV.heightDivisor,
            XV = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (XV.sourceTop = Math.ceil(Math.trunc(VV.y || 0) / dV), XV.sourceHeight = Math.ceil(Math.trunc(VV.height || 0) / dV), XV.sourceLeftBytes = Math.floor(Math.trunc(VV.x || 0) / IV) * iV, XV.sourceWidthBytes = Math.floor(Math.trunc(VV.width || 0) / IV) * iV, void 0 !== FV) {
            const VV = FV[yV];
            if (VV.stride < XV.sourceWidthBytes) throw new TypeError(`Stride for plane ${yV} is too small.`);
            XV.destinationOffset = VV.offset, XV.destinationStride = VV.stride
          } else XV.destinationOffset = lV, XV.destinationStride = XV.sourceWidthBytes;
          const MV = XV.destinationStride * XV.sourceHeight + XV.destinationOffset;
          if (MV > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          KV.push(MV), lV = Math.max(lV, MV);
          for (let VV = 0; VV < yV; VV++) {
            const GV = fV[VV];
            if (!(KV[yV] <= GV.destinationOffset || KV[VV] <= XV.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          fV.push(XV)
        }
        return {
          allocationSize: lV,
          computedLayouts: fV
        }
      },
      BV = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class mV {
      constructor() {
        this._referenceCount = 0
      }
    }
    class DV {
      get microsecondTimestamp() {
        return Math.trunc(kV.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kV.v * this.duration)
      }
      constructor(VV) {
        if (this._closed = !1, uV(VV)) {
          if (null === VV.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = VV, this.format = VV.format, this.sampleRate = VV.sampleRate, this.numberOfFrames = VV.numberOfFrames, this.numberOfChannels = VV.numberOfChannels, this.timestamp = VV.timestamp / 1e6, this.duration = VV.numberOfFrames / VV.sampleRate
        } else if (VV instanceof mV) {
          if (this._data = VV, VV._referenceCount++, this.format = VV.getFormat(), !BV.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = VV.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = VV.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = VV.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = VV.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!VV || "object" !== typeof VV) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!BV.has(VV.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(VV.sampleRate) || VV.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(VV.numberOfChannels) || 0 === VV.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(VV?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const GV = VV.data.byteLength / (CV(VV.format) * VV.numberOfChannels);
          if (!Number.isInteger(GV)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let FV;
          if (this.format = VV.format, this.sampleRate = VV.sampleRate, this.numberOfFrames = GV, this.numberOfChannels = VV.numberOfChannels, this.timestamp = VV.timestamp, this.duration = GV / VV.sampleRate, VV.data instanceof ArrayBuffer) FV = new Uint8Array(VV.data);
          else {
            if (!ArrayBuffer.isView(VV.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            FV = new Uint8Array(VV.data.buffer, VV.data.byteOffset, VV.data.byteLength)
          }
          const kV = this.numberOfFrames * this.numberOfChannels * CV(this.format);
          if (FV.byteLength < kV) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = FV
        }
        IV?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(VV) {
        if (!VV || "object" !== typeof VV) throw new TypeError("options must be an object.");
        if (!Number.isInteger(VV.planeIndex) || VV.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== VV.format && !BV.has(VV.format)) throw new TypeError("Invalid format.");
        if (void 0 !== VV.frameOffset && (!Number.isInteger(VV.frameOffset) || VV.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== VV.frameCount && (!Number.isInteger(VV.frameCount) || VV.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const GV = VV.format ?? this.format,
          FV = VV.frameOffset ?? 0;
        if (FV >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const kV = void 0 !== VV.frameCount ? VV.frameCount : this.numberOfFrames - FV;
        if (kV > this.numberOfFrames - FV) throw new RangeError("frameCount out of range");
        const iV = CV(GV),
          lV = UV(GV);
        if (lV && VV.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!lV && 0 !== VV.planeIndex) throw new RangeError("planeIndex out of range");
        return (lV ? kV : kV * this.numberOfChannels) * iV
      }
      copyTo(VV, GV) {
        if (!(0, kV.wb)(VV)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!GV || "object" !== typeof GV) throw new TypeError("options must be an object.");
        if (!Number.isInteger(GV.planeIndex) || GV.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== GV.format && !BV.has(GV.format)) throw new TypeError("Invalid format.");
        if (void 0 !== GV.frameOffset && (!Number.isInteger(GV.frameOffset) || GV.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== GV.frameCount && (!Number.isInteger(GV.frameCount) || GV.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: FV,
          frameCount: iV,
          frameOffset: lV
        } = GV;
        let {
          planeIndex: fV
        } = GV, KV = this.format;
        const yV = FV ?? this.format;
        if (!yV) throw new Error("Destination format not determined");
        const IV = this.numberOfFrames,
          dV = this.numberOfChannels,
          XV = lV ?? 0;
        if (XV >= IV) throw new RangeError("frameOffset out of range");
        const MV = void 0 !== iV ? iV : IV - XV;
        if (MV > IV - XV) throw new RangeError("frameCount out of range");
        const LV = CV(yV),
          jV = UV(yV);
        if (jV && fV >= dV) throw new RangeError("planeIndex out of range");
        if (!jV && 0 !== fV) throw new RangeError("planeIndex out of range");
        const RV = (jV ? MV : MV * dV) * LV;
        if (VV.byteLength < RV) throw new RangeError("Destination buffer is too small");
        const eV = (0, kV.id)(VV),
          gV = EV(yV);
        if (uV(this._data)) {
          if ((0, kV.Wb)() && dV > 2 && yV !== KV) return void ZV(this._data, eV, KV, yV, dV, fV, XV, MV);
          try {
            return void this._data.copyTo(VV, {
              planeIndex: fV,
              frameOffset: XV,
              frameCount: MV,
              format: yV
            })
          } catch (qV) {
            if ("f32-planar" === yV) throw qV;
            KV = "f32-planar"
          }
        }
        const YV = JV(KV),
          wV = CV(KV),
          oV = UV(KV);
        let OV;
        if (this._data instanceof mV) {
          const VV = VV => {
            const GV = this._data.getDataPlane(VV);
            if (!(GV instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const FV = IV * wV * (oV ? 1 : dV);
            if (GV.byteLength !== FV) throw new TypeError(`Data plane ${VV} has invalid size. Expected exactly ${FV} bytes, got ${GV.byteLength} bytes.`);
            return GV
          };
          if (oV)
            if (jV) OV = VV(fV), fV = 0;
            else {
              OV = new Uint8Array(IV * wV * dV);
              for (let GV = 0; GV < dV; GV++) {
                const FV = VV(GV);
                OV.set(FV, GV * IV * wV)
              }
            }
          else OV = VV(0)
        } else if (this._data instanceof Uint8Array) OV = this._data;
        else if ((0, kV.N)("f32-planar" === KV), jV) OV = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: fV
        })), this._data.copyTo(OV, {
          format: "f32-planar",
          planeIndex: fV
        }), fV = 0;
        else {
          OV = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * dV);
          for (let VV = 0; VV < dV; VV++) this._data.copyTo(OV.subarray(VV * IV * wV, (VV + 1) * IV * wV), {
            format: "f32-planar",
            planeIndex: VV
          })
        }
        const tV = (0, kV.id)(OV);
        for (let kV = 0; kV < MV; kV++)
          if (jV) {
            let VV;
            VV = oV ? (fV * IV + (kV + XV)) * wV : ((kV + XV) * dV + fV) * wV;
            gV(eV, kV * LV, YV(tV, VV))
          } else
            for (let VV = 0; VV < dV; VV++) {
              let GV;
              GV = oV ? (VV * IV + (kV + XV)) * wV : ((kV + XV) * dV + VV) * wV;
              gV(eV, (kV * dV + VV) * LV, YV(tV, GV))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof mV) {
          const VV = new DV(this._data);
          return VV.setTimestamp(this.timestamp), VV
        }
        if (uV(this._data)) {
          const VV = new DV(this._data.clone());
          return VV.setTimestamp(this.timestamp), VV
        }
        return new DV({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(VV) || VV < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(GV) || GV < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (VV > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (GV > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (GV < VV) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const FV = GV - VV,
          kV = CV(this.format);
        let iV;
        if (UV(this.format)) {
          const GV = FV * kV;
          if (iV = new Uint8Array(GV * this.numberOfChannels), FV > 0)
            for (let kV = 0; kV < this.numberOfChannels; kV++) this.copyTo(iV.subarray(kV * GV, (kV + 1) * GV), {
              planeIndex: kV,
              format: this.format,
              frameOffset: VV,
              frameCount: FV
            })
        } else iV = new Uint8Array(FV * this.numberOfChannels * kV), FV > 0 && this.copyTo(iV, {
          planeIndex: 0,
          format: this.format,
          frameOffset: VV,
          frameCount: FV
        });
        return new DV({
          data: iV,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + VV / this.sampleRate
        })
      }
      close() {
        this._closed || (IV?.unregister(this), this._data instanceof mV ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : uV(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof mV ? this._createAudioDataFromData() : uV(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (UV(this.format)) {
          const VV = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            GV = new ArrayBuffer(VV * this.numberOfChannels);
          for (let FV = 0; FV < this.numberOfChannels; FV++) this.copyTo(new Uint8Array(GV, FV * VV, VV), {
            planeIndex: FV,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: GV
          })
        } {
          const VV = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(VV, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: VV
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const VV = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          GV = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let FV = 0; FV < this.numberOfChannels; FV++) this.copyTo(GV, {
          planeIndex: FV,
          format: "f32-planar"
        }), VV.copyToChannel(GV, FV);
        return VV
      }
      setTimestamp(VV) {
        if (!Number.isFinite(VV)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = VV
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(VV, GV) {
        if (!(VV instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const FV = VV.numberOfChannels,
          kV = VV.sampleRate,
          iV = VV.length,
          lV = Math.floor(24e4 / FV);
        let fV = 0,
          KV = iV;
        for (; KV > 0;) {
          const iV = Math.min(lV, KV),
            yV = new Float32Array(FV * iV);
          for (let GV = 0; GV < FV; GV++) VV.copyFromChannel(yV.subarray(GV * iV, (GV + 1) * iV), GV, fV);
          yield new DV({
            format: "f32-planar",
            sampleRate: kV,
            numberOfFrames: iV,
            numberOfChannels: FV,
            timestamp: GV + fV / kV,
            data: yV
          }), fV += iV, KV -= iV
        }
      }
      static fromAudioBuffer(VV, GV) {
        if (!(VV instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const FV = VV.numberOfChannels,
          kV = VV.sampleRate,
          iV = VV.length,
          lV = Math.floor(24e4 / FV);
        let fV = 0,
          KV = iV;
        const yV = [];
        for (; KV > 0;) {
          const iV = Math.min(lV, KV),
            IV = new Float32Array(FV * iV);
          for (let GV = 0; GV < FV; GV++) VV.copyFromChannel(IV.subarray(GV * iV, (GV + 1) * iV), GV, fV);
          const dV = new DV({
            format: "f32-planar",
            sampleRate: kV,
            numberOfFrames: iV,
            numberOfChannels: FV,
            timestamp: GV + fV / kV,
            data: IV
          });
          yV.push(dV), fV += iV, KV -= iV
        }
        return yV
      }
    }
    const CV = VV => {
        switch (VV) {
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
      UV = VV => {
        switch (VV) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      JV = VV => {
        switch (VV) {
          case "u8":
          case "u8-planar":
            return (VV, GV) => (VV.getUint8(GV) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (VV, GV) => VV.getInt16(GV, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (VV, GV) => VV.getInt32(GV, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (VV, GV) => VV.getFloat32(GV, !0)
        }
      },
      EV = VV => {
        switch (VV) {
          case "u8":
          case "u8-planar":
            return (VV, GV, FV) => VV.setUint8(GV, (0, kV.V)(Math.round(128 * FV) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (VV, GV, FV) => VV.setInt16(GV, (0, kV.V)(Math.round(32768 * FV), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (VV, GV, FV) => VV.setInt32(GV, (0, kV.V)(Math.round(2147483648 * FV), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (VV, GV, FV) => VV.setFloat32(GV, FV, !0)
        }
      },
      uV = VV => "undefined" !== typeof AudioData && VV instanceof AudioData,
      rV = VV => {
        switch (VV) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return VV
        }
      },
      ZV = (VV, GV, FV, iV, lV, fV, KV, yV) => {
        const IV = JV(FV),
          dV = EV(iV),
          XV = CV(FV),
          MV = CV(iV),
          LV = UV(FV);
        if (UV(iV))
          if (LV) {
            const iV = new ArrayBuffer(yV * XV),
              lV = (0, kV.id)(iV);
            VV.copyTo(iV, {
              planeIndex: fV,
              frameOffset: KV,
              frameCount: yV,
              format: FV
            });
            for (let VV = 0; VV < yV; VV++) {
              dV(GV, VV * MV, IV(lV, VV * XV))
            }
          } else {
            const iV = new ArrayBuffer(yV * lV * XV),
              LV = (0, kV.id)(iV);
            VV.copyTo(iV, {
              planeIndex: 0,
              frameOffset: KV,
              frameCount: yV,
              format: FV
            });
            for (let VV = 0; VV < yV; VV++) {
              dV(GV, VV * MV, IV(LV, (VV * lV + fV) * XV))
            }
          }
        else if (LV) {
          const iV = new ArrayBuffer(yV * XV),
            fV = (0, kV.id)(iV);
          for (let kV = 0; kV < lV; kV++) {
            VV.copyTo(iV, {
              planeIndex: kV,
              frameOffset: KV,
              frameCount: yV,
              format: FV
            });
            for (let VV = 0; VV < yV; VV++) {
              dV(GV, (VV * lV + kV) * MV, IV(fV, VV * XV))
            }
          }
        } else {
          const iV = new ArrayBuffer(yV * lV * XV),
            fV = (0, kV.id)(iV);
          VV.copyTo(iV, {
            planeIndex: 0,
            frameOffset: KV,
            frameCount: yV,
            format: FV
          });
          for (let VV = 0; VV < yV; VV++)
            for (let FV = 0; FV < lV; FV++) {
              const kV = VV * lV + FV;
              dV(GV, kV * MV, IV(fV, kV * XV))
            }
        }
      },
      WV = (VV, GV) => {
        const FV = VV.allocationSize({
            format: GV,
            planeIndex: 0
          }),
          kV = new ArrayBuffer(FV);
        return VV.copyTo(kV, {
          format: GV,
          planeIndex: 0
        }), new DV({
          data: kV,
          format: GV,
          numberOfChannels: VV.numberOfChannels,
          sampleRate: VV.sampleRate,
          timestamp: VV.timestamp,
          duration: VV.duration
        })
      }
  },
  42937: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      f: () => IV,
      j: () => lV,
      n: () => yV
    });
    const kV = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      iV = /^WEBVTT(.|\n)*?\n{2}/,
      lV = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class fV {
      constructor(VV) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = VV
      }
      parse(VV) {
        let GV;
        if (VV = VV.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), kV.lastIndex = 0, !this.preambleText) {
          if (!iV.test(VV)) throw new Error("WebVTT preamble incorrect.");
          GV = kV.exec(VV);
          const FV = VV.slice(0, GV?.index ?? VV.length).trimEnd();
          if (!FV) throw new Error("No WebVTT preamble provided.");
          this.preambleText = FV, GV && (VV = VV.slice(GV.index), kV.lastIndex = 0)
        }
        for (; GV = kV.exec(VV);) {
          const FV = VV.slice(0, GV.index),
            iV = GV[1],
            lV = GV.index + GV[0].length,
            fV = VV.indexOf("\n", lV) + 1,
            KV = VV.slice(lV, fV).trim();
          let IV = VV.indexOf("\n\n", lV); - 1 === IV && (IV = VV.length);
          const dV = yV(GV[2]),
            XV = yV(GV[3]) - dV,
            MV = VV.slice(fV, IV).trim();
          VV = VV.slice(IV).trimStart(), kV.lastIndex = 0;
          const LV = {
              timestamp: dV / 1e3,
              duration: XV / 1e3,
              text: MV,
              identifier: iV,
              settings: KV,
              notes: FV
            },
            jV = {};
          this.preambleEmitted || (jV.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(LV, jV)
        }
      }
    }
    const KV = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      yV = VV => {
        const GV = KV.exec(VV);
        if (!GV) throw new Error("Expected match.");
        return 36e5 * Number(GV[1] || "0") + 6e4 * Number(GV[2]) + 1e3 * Number(GV[3]) + Number(GV[4])
      },
      IV = VV => {
        const GV = Math.floor(VV / 36e5),
          FV = Math.floor(VV % 36e5 / 6e4),
          kV = Math.floor(VV % 6e4 / 1e3),
          iV = VV % 1e3;
        return GV.toString().padStart(2, "0") + ":" + FV.toString().padStart(2, "0") + ":" + kV.toString().padStart(2, "0") + "." + iV.toString().padStart(3, "0")
      }
  },
  42951: (VV, GV, FV) => {
    var kV;
    FV.d(GV, {
      d: () => IV,
      f: () => dV,
      j: () => MV,
      n: () => fV
    });
    var iV = FV(42956),
      lV = FV(42876);
    "undefined" !== typeof(kV || (kV = FV.t(iV, 2))) && (kV || (kV = FV.t(iV, 2)));
    class fV extends lV.n {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(VV) {
        !1 !== this._monotonicity && (this._monotonicity = VV)
      }
      _dispatchWrite(VV, GV) {
        this.onwrite?.(VV, GV), this._emit("write", {
          start: VV,
          end: GV
        })
      }
      slice(VV) {
        if (!Number.isInteger(VV) || VV < 0) throw new TypeError("offset must be a non-negative integer.");
        return new XV(this, VV)
      }
    }
    const KV = 65536,
      yV = 2 ** 32;
    class IV extends fV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !VV || "object" !== typeof VV) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== VV.onFinalize && "function" !== typeof VV.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = VV, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(KV, {
            maxByteLength: yV
          })
        } catch {
          this._buffer = new ArrayBuffer(KV), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(KV);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(VV) {
        let GV = this._buffer.byteLength;
        for (; GV < VV;) GV *= 2;
        if (GV !== this._buffer.byteLength) {
          if (GV > yV) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(GV);
          else {
            const VV = new ArrayBuffer(GV),
              FV = new Uint8Array(VV);
            FV.set(this._bytes, 0), this._buffer = VV, this._bytes = FV
          }
        }
      }
      _start() {}
      _write(VV, GV) {
        this._ensureSize(GV + VV.byteLength), this._bytes.set(VV, GV), this._maxPos = Math.max(this._maxPos, GV + VV.byteLength), this._dispatchWrite(GV, GV + VV.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(VV, GV) {
        return this._bytes.slice(VV, GV)
      }
    }
    class dV extends fV {
      _start() {}
      _write(VV, GV) {
        this._dispatchWrite(GV, GV + VV.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class XV extends fV {
      constructor(VV, GV) {
        super(), this._baseTarget = VV, this._offset = GV
      }
      _start() {}
      _write(VV, GV) {
        this._baseTarget._write(VV, this._offset + GV), this._dispatchWrite(GV, GV + VV.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(VV) {
        super._setMonotonicity(VV), this._baseTarget._setMonotonicity(VV)
      }
    }
    class MV {
      constructor(VV, GV) {
        if (this.rootPath = VV, this.getTarget = GV, "string" !== typeof VV) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof GV) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42928: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = "Mediabunny v1.61.3"
  },
  42943: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    var kV = FV(42876);
    class iV {
      constructor(VV, GV) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, VV._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = VV, VV._setMonotonicity(GV), VV._writerAcquired = !0
      }
      start() {
        (0, kV.N)(!this.started), this.target._start(), this.started = !0
      }
      write(VV) {
        (0, kV.N)(this.started && !this.finalized), this.maybeTrackWrites(VV), this.target._write(VV, this.pos), this.pos += VV.byteLength
      }
      seek(VV) {
        this.pos = VV
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, kV.N)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, kV.N)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(VV) {
        if (!this.trackedWrites) return;
        let GV = this.getPos();
        if (GV < this.trackedStart) {
          if (GV + VV.byteLength <= this.trackedStart) return;
          VV = VV.subarray(this.trackedStart - GV), GV = 0
        }
        const FV = GV + VV.byteLength - this.trackedStart;
        let kV = this.trackedWrites.byteLength;
        for (; kV < FV;) kV *= 2;
        if (kV !== this.trackedWrites.byteLength) {
          const VV = new Uint8Array(kV);
          VV.set(this.trackedWrites, 0), this.trackedWrites = VV
        }
        this.trackedWrites.set(VV, GV - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, GV + VV.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const VV = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, VV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);