/*! For license information please see 49qi7v.302.050ab0e0.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  43191: (KK, wK, iK) => {
    function pK() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aK(KK) {
      return KK instanceof Uint8Array && (!pK() || !Buffer.isBuffer(KK))
    }

    function AK(KK) {
      return KK instanceof ArrayBuffer
    }

    function XK(KK) {
      return !!pK() && Buffer.isBuffer(KK)
    }
    var VK = iK(43195).d,
      rK = iK(43199).b,
      QK = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    wK.e = function(KK) {
      if (!aK(KK) && !AK(KK) && !XK(KK)) throw new TypeError(QK);
      var wK = !1,
        iK = !1;
      aK(KK) ? wK = !0 : AK(KK) && (iK = !0, KK = new Uint8Array(KK));
      var pK, VK, WK, UK = new rK(KK),
        vK = UK.maxCompressedLength();
      if (wK ? (pK = new Uint8Array(vK), WK = UK.compressToBuffer(pK)) : iK ? (pK = new ArrayBuffer(vK), VK = new Uint8Array(pK), WK = UK.compressToBuffer(VK)) : (pK = Buffer.alloc(vK), WK = UK.compressToBuffer(pK)), !pK.slice) {
        var sK = new Uint8Array(Array.prototype.slice.call(pK, 0, WK));
        if (wK) return sK;
        if (iK) return sK.buffer;
        throw new Error("Not implemented")
      }
      return pK.slice(0, WK)
    }
  },
  43199: (KK, wK) => {
    var iK = new Array(15);

    function pK(KK, wK) {
      return 506832829 * KK >>> wK
    }

    function aK(KK, wK) {
      return KK[wK] + (KK[wK + 1] << 8) + (KK[wK + 2] << 16) + (KK[wK + 3] << 24)
    }

    function AK(KK, wK, iK) {
      return KK[wK] === KK[iK] && KK[wK + 1] === KK[iK + 1] && KK[wK + 2] === KK[iK + 2] && KK[wK + 3] === KK[iK + 3]
    }

    function XK(KK, wK, iK, pK, aK) {
      return iK <= 60 ? (pK[aK] = iK - 1 << 2, aK += 1) : iK < 256 ? (pK[aK] = 240, pK[aK + 1] = iK - 1, aK += 2) : (pK[aK] = 244, pK[aK + 1] = iK - 1 & 255, pK[aK + 2] = iK - 1 >>> 8, aK += 3),
        function(KK, wK, iK, pK, aK) {
          var AK;
          for (AK = 0; AK < aK; AK++) iK[pK + AK] = KK[wK + AK]
        }(KK, wK, pK, aK, iK), aK + iK
    }

    function VK(KK, wK, iK, pK) {
      return pK < 12 && iK < 2048 ? (KK[wK] = 1 + (pK - 4 << 2) + (iK >>> 8 << 5), KK[wK + 1] = 255 & iK, wK + 2) : (KK[wK] = 2 + (pK - 1 << 2), KK[wK + 1] = 255 & iK, KK[wK + 2] = iK >>> 8, wK + 3)
    }

    function rK(KK, wK, iK, pK) {
      for (; pK >= 68;) wK = VK(KK, wK, iK, 64), pK -= 64;
      return pK > 64 && (wK = VK(KK, wK, iK, 60), pK -= 60), VK(KK, wK, iK, pK)
    }

    function QK(KK, wK, VK, QK, WK) {
      for (var UK = 1; 1 << UK <= VK && UK <= 14;) UK += 1;
      var vK = 32 - (UK -= 1);
      "undefined" === typeof iK[UK] && (iK[UK] = new Uint16Array(1 << UK));
      var sK, jK = iK[UK];
      for (sK = 0; sK < jK.length; sK++) jK[sK] = 0;
      var tK, RK, cK, PK, uK, YK, qK, gK, IK, LK, HK = wK + VK,
        hK = wK,
        NK = wK,
        bK = !0;
      if (VK >= 15)
        for (tK = HK - 15, cK = pK(aK(KK, wK += 1), vK); bK;) {
          YK = 32, PK = wK;
          do {
            if (RK = cK, qK = YK >>> 5, YK += 1, PK = (wK = PK) + qK, wK > tK) {
              bK = !1;
              break
            }
            cK = pK(aK(KK, PK), vK), uK = hK + jK[RK], jK[RK] = wK - hK
          } while (!AK(KK, wK, uK));
          if (!bK) break;
          WK = XK(KK, NK, wK - NK, QK, WK);
          do {
            for (gK = wK, IK = 4; wK + IK < HK && KK[wK + IK] === KK[uK + IK];) IK += 1;
            if (wK += IK, WK = rK(QK, WK, gK - uK, IK), NK = wK, wK >= tK) {
              bK = !1;
              break
            }
            jK[pK(aK(KK, wK - 1), vK)] = wK - 1 - hK, uK = hK + jK[LK = pK(aK(KK, wK), vK)], jK[LK] = wK - hK
          } while (AK(KK, wK, uK));
          if (!bK) break;
          cK = pK(aK(KK, wK += 1), vK)
        }
      return NK < HK && (WK = XK(KK, NK, HK - NK, QK, WK)), WK
    }

    function WK(KK) {
      this.array = KK
    }
    WK.prototype.maxCompressedLength = function() {
      var KK = this.array.length;
      return 32 + KK + Math.floor(KK / 6)
    }, WK.prototype.compressToBuffer = function(KK) {
      var wK, iK = this.array,
        pK = iK.length,
        aK = 0,
        AK = 0;
      for (AK = function(KK, wK, iK) {
          do {
            wK[iK] = 127 & KK, (KK >>>= 7) > 0 && (wK[iK] += 128), iK += 1
          } while (KK > 0);
          return iK
        }(pK, KK, AK); aK < pK;) AK = QK(iK, aK, wK = Math.min(pK - aK, 65536), KK, AK), aK += wK;
      return AK
    }, wK.b = WK
  },
  43195: (KK, wK) => {
    var iK = [0, 255, 65535, 16777215, 4294967295];

    function pK(KK, wK, iK, pK, aK) {
      var AK;
      for (AK = 0; AK < aK; AK++) iK[pK + AK] = KK[wK + AK]
    }

    function aK(KK, wK, iK, pK) {
      var aK;
      for (aK = 0; aK < pK; aK++) KK[wK + aK] = KK[wK - iK + aK]
    }

    function AK(KK) {
      this.array = KK, this.pos = 0
    }
    AK.prototype.readUncompressedLength = function() {
      for (var KK, wK, iK = 0, pK = 0; pK < 32 && this.pos < this.array.length;) {
        if (KK = this.array[this.pos], this.pos += 1, (wK = 127 & KK) << pK >>> pK !== wK) return -1;
        if (iK |= wK << pK, KK < 128) return iK;
        pK += 7
      }
      return -1
    }, AK.prototype.uncompressToBuffer = function(KK) {
      for (var wK, AK, XK, VK, rK = this.array, QK = rK.length, WK = this.pos, UK = 0; WK < rK.length;)
        if (wK = rK[WK], WK += 1, 0 === (3 & wK)) {
          if ((AK = 1 + (wK >>> 2)) > 60) {
            if (WK + 3 >= QK) return !1;
            XK = AK - 60, AK = 1 + ((AK = rK[WK] + (rK[WK + 1] << 8) + (rK[WK + 2] << 16) + (rK[WK + 3] << 24)) & iK[XK]), WK += XK
          }
          if (WK + AK > QK) return !1;
          pK(rK, WK, KK, UK, AK), WK += AK, UK += AK
        } else {
          switch (3 & wK) {
            case 1:
              AK = 4 + (wK >>> 2 & 7), VK = rK[WK] + (wK >>> 5 << 8), WK += 1;
              break;
            case 2:
              if (WK + 1 >= QK) return !1;
              AK = 1 + (wK >>> 2), VK = rK[WK] + (rK[WK + 1] << 8), WK += 2;
              break;
            case 3:
              if (WK + 3 >= QK) return !1;
              AK = 1 + (wK >>> 2), VK = rK[WK] + (rK[WK + 1] << 8) + (rK[WK + 2] << 16) + (rK[WK + 3] << 24), WK += 4
          }
          if (0 === VK || VK > UK) return !1;
          aK(KK, UK, VK, AK), UK += AK
        } return !0
    }, wK.d = AK
  },
  42011: KK => {
    KK.exports = function(KK, wK, iK, pK) {
      var aK = self || window;
      try {
        try {
          var AK;
          try {
            AK = new aK.Blob([KK])
          } catch (QK) {
            (AK = new(aK.BlobBuilder || aK.WebKitBlobBuilder || aK.MozBlobBuilder || aK.MSBlobBuilder)).append(KK), AK = AK.getBlob()
          }
          var XK = aK.URL || aK.webkitURL,
            VK = XK.createObjectURL(AK),
            rK = new aK[wK](VK, iK);
          return XK.revokeObjectURL(VK), rK
        } catch (QK) {
          return new aK[wK]("data:application/javascript,".concat(encodeURIComponent(KK)), iK)
        }
      } catch (QK) {
        if (!pK) throw Error("Inline worker is not supported");
        return new aK[wK](pK, iK)
      }
    }
  },
  43344: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      g: () => aK,
      j: () => QK,
      k: () => sK,
      n: () => XK,
      p: () => jK
    });
    var pK = iK(43351);
    const aK = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      AK = [-1, 1, 2, 3, 4, 5, 6, 8],
      XK = KK => {
        if (!KK || KK.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const wK = new pK.e(KK),
          iK = VK(wK),
          {
            frequencyIndex: aK,
            sampleRate: XK
          } = rK(wK),
          QK = wK.readBits(4);
        let WK = null;
        QK >= 1 && QK <= 7 && (WK = AK[QK]);
        let UK = iK,
          vK = !1,
          sK = XK;
        if (5 === iK || 29 === iK) vK = 29 === iK, sK = rK(wK).sampleRate, UK = VK(wK), 22 === UK && wK.skipBits(4);
        else
          for (; wK.getBitsLeft() > 15;) {
            const KK = wK.pos;
            if (695 === wK.readBits(11)) {
              5 === VK(wK) && wK.readBits(1) && (sK = rK(wK).sampleRate, wK.getBitsLeft() > 11 && 1352 === wK.readBits(11) && (vK = !!wK.readBits(1)));
              break
            }
            wK.pos = KK + 1
          }
        return null !== WK && WK > 1 && (vK = !1), {
          objectType: iK,
          coreObjectType: UK,
          frequencyIndex: aK,
          channelConfiguration: QK,
          outputSampleRate: sK,
          outputNumberOfChannels: vK && 1 === WK ? 2 : WK
        }
      },
      VK = KK => {
        const wK = KK.readBits(5);
        return 31 === wK ? 32 + KK.readBits(6) : wK
      },
      rK = KK => {
        const wK = KK.readBits(4);
        return 15 === wK ? {
          frequencyIndex: wK,
          sampleRate: KK.readBits(24)
        } : {
          frequencyIndex: wK,
          sampleRate: wK < aK.length ? aK[wK] : null
        }
      },
      QK = KK => {
        const wK = 5 === KK.objectType || 29 === KK.objectType,
          iK = 29 === KK.objectType,
          aK = wK ? KK.outputSampleRate / 2 : KK.outputSampleRate,
          XK = iK ? 1 : KK.outputNumberOfChannels,
          VK = AK.indexOf(XK);
        if (-1 === VK) throw new TypeError(`Unsupported number of channels: ${KK.outputNumberOfChannels}`);
        let rK = 16;
        KK.objectType >= 32 && (rK += 6), 15 === vK(aK) && (rK += 24), wK && (rK += 9, 15 === vK(KK.outputSampleRate) && (rK += 24));
        const QK = Math.ceil(rK / 8),
          sK = new Uint8Array(QK),
          jK = new pK.e(sK);
        return WK(jK, KK.objectType), UK(jK, aK), jK.writeBits(4, VK), wK && (UK(jK, KK.outputSampleRate), WK(jK, 2)), jK.writeBits(3, 0), sK
      },
      WK = (KK, wK) => {
        wK < 32 ? KK.writeBits(5, wK) : (KK.writeBits(5, 31), KK.writeBits(6, wK - 32))
      },
      UK = (KK, wK) => {
        const iK = vK(wK);
        KK.writeBits(4, iK), 15 === iK && KK.writeBits(24, wK)
      },
      vK = KK => {
        const wK = aK.indexOf(KK);
        return -1 === wK ? 15 : wK
      },
      sK = KK => {
        const wK = new Uint8Array(7),
          iK = new pK.e(wK),
          {
            coreObjectType: aK,
            frequencyIndex: AK,
            channelConfiguration: XK
          } = KK,
          VK = aK - 1;
        return iK.writeBits(12, 4095), iK.writeBits(1, 0), iK.writeBits(2, 0), iK.writeBits(1, 1), iK.writeBits(2, VK), iK.writeBits(4, AK), iK.writeBits(1, 0), iK.writeBits(3, XK), iK.writeBits(1, 0), iK.writeBits(1, 0), iK.writeBits(1, 0), iK.writeBits(1, 0), iK.skipBits(13), iK.writeBits(11, 2047), iK.writeBits(2, 0), {
          header: wK,
          bitstream: iK
        }
      },
      jK = (KK, wK) => {
        KK.pos = 30, KK.writeBits(13, wK)
      }
  },
  43351: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    class pK {
      constructor(KK) {
        this.bytes = KK, this.pos = 0
      }
      seekToByte(KK) {
        this.pos = 8 * KK
      }
      readBit() {
        const KK = Math.floor(this.pos / 8),
          wK = this.bytes[KK] ?? 0,
          iK = 7 - (7 & this.pos),
          pK = (wK & 1 << iK) >> iK;
        return this.pos++, pK
      }
      readBits(KK) {
        if (1 === KK) return this.readBit();
        let wK = 0;
        for (let iK = 0; iK < KK; iK++) wK <<= 1, wK |= this.readBit();
        return wK
      }
      writeBits(KK, wK) {
        const iK = this.pos + KK;
        for (let pK = this.pos; pK < iK; pK++) {
          const KK = Math.floor(pK / 8);
          let aK = this.bytes[KK];
          const AK = 7 - (7 & pK);
          aK &= ~(1 << AK), aK |= (wK & 1 << iK - pK - 1) >> iK - pK - 1 << AK, this.bytes[KK] = aK
        }
        this.pos = iK
      }
      copyBits(KK, wK) {
        let iK = 0;
        for (; iK < KK - 7; iK += 8) this.writeBits(8, wK.readBits(8));
        const pK = KK - iK;
        pK > 0 && this.writeBits(pK, wK.readBits(pK))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const KK = this.pos / 8,
          wK = this.bytes[KK] ?? 0;
        return this.pos += 8, wK
      }
      skipBits(KK) {
        this.pos += KK
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const KK = new pK(this.bytes);
        return KK.pos = this.pos, KK
      }
    }
  },
  43366: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => BK,
      e: () => rK,
      g: () => Kw,
      i: () => kK,
      l: () => QK,
      o: () => zK,
      q: () => jw,
      r: () => cK,
      v: () => PK,
      w: () => lK,
      y: () => qK,
      z: () => eK,
      D: () => EK,
      F: () => yK,
      E: () => uK,
      H: () => NK,
      L: () => jK,
      O: () => hK,
      S: () => ZK,
      U: () => vK,
      W: () => sK,
      _: () => nK,
      bb: () => Uw,
      cb: () => iw,
      fb: () => GK,
      jb: () => SK,
      lb: () => TK,
      ob: () => YK,
      sb: () => fK
    });
    var pK = iK(43360),
      aK = iK(43325),
      AK = iK(43368);
    const XK = [48e3, 44100, 32e3],
      VK = [24e3, 22050, 16e3];
    var rK, QK, WK = iK(43351),
      UK = iK(43370);
    ! function(KK) {
      KK[KK.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", KK[KK.SLICE_DPA = 2] = "SLICE_DPA", KK[KK.SLICE_DPB = 3] = "SLICE_DPB", KK[KK.SLICE_DPC = 4] = "SLICE_DPC", KK[KK.IDR = 5] = "IDR", KK[KK.SEI = 6] = "SEI", KK[KK.SPS = 7] = "SPS", KK[KK.PPS = 8] = "PPS", KK[KK.AUD = 9] = "AUD", KK[KK.SPS_EXT = 13] = "SPS_EXT"
    }(rK || (rK = {})),
    function(KK) {
      KK[KK.RASL_N = 8] = "RASL_N", KK[KK.RASL_R = 9] = "RASL_R", KK[KK.BLA_W_LP = 16] = "BLA_W_LP", KK[KK.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", KK[KK.VPS_NUT = 32] = "VPS_NUT", KK[KK.SPS_NUT = 33] = "SPS_NUT", KK[KK.PPS_NUT = 34] = "PPS_NUT", KK[KK.AUD_NUT = 35] = "AUD_NUT", KK[KK.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", KK[KK.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(QK || (QK = {}));
    const vK = function*(KK) {
        let wK = 0,
          iK = -1;
        for (; wK < KK.length - 2;) {
          const pK = KK.indexOf(0, wK);
          if (-1 === pK || pK >= KK.length - 2) break;
          wK = pK;
          let aK = 0;
          wK + 3 < KK.length && 0 === KK[wK + 1] && 0 === KK[wK + 2] && 1 === KK[wK + 3] ? aK = 4 : 0 === KK[wK + 1] && 1 === KK[wK + 2] && (aK = 3), 0 !== aK ? (-1 !== iK && wK > iK && (yield {
            offset: iK,
            length: wK - iK
          }), iK = wK + aK, wK = iK) : wK++
        } - 1 !== iK && iK < KK.length && (yield {
          offset: iK,
          length: KK.length - iK
        })
      },
      sK = function*(KK, wK) {
        let iK = 0;
        const pK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
        for (; iK + wK <= KK.length;) {
          let KK;
          1 === wK ? KK = pK.getUint8(iK) : 2 === wK ? KK = pK.getUint16(iK, !1) : 3 === wK ? KK = (0, aK.xb)(pK, iK, !1) : ((0, aK.N)(4 === wK), KK = pK.getUint32(iK, !1)), iK += wK, yield {
            offset: iK,
            length: KK
          }, iK += KK
        }
      },
      jK = KK => 31 & KK,
      tK = KK => {
        const wK = [],
          iK = KK.length;
        for (let pK = 0; pK < iK; pK++) pK + 2 < iK && 0 === KK[pK] && 0 === KK[pK + 1] && 3 === KK[pK + 2] ? (wK.push(0, 0), pK += 2) : wK.push(KK[pK]);
        return new Uint8Array(wK)
      },
      RK = new Uint8Array([0, 0, 0, 1]),
      cK = KK => {
        const wK = KK.reduce(((KK, wK) => KK + RK.byteLength + wK.byteLength), 0),
          iK = new Uint8Array(wK);
        let pK = 0;
        for (const aK of KK) iK.set(RK, pK), pK += RK.byteLength, iK.set(aK, pK), pK += aK.byteLength;
        return iK
      },
      PK = (KK, wK) => {
        const iK = KK.reduce(((KK, iK) => KK + wK + iK.byteLength), 0),
          pK = new Uint8Array(iK);
        let AK = 0;
        for (const XK of KK) {
          const KK = new DataView(pK.buffer, pK.byteOffset, pK.byteLength);
          switch (wK) {
            case 1:
              KK.setUint8(AK, XK.byteLength);
              break;
            case 2:
              KK.setUint16(AK, XK.byteLength, !1);
              break;
            case 3:
              (0, aK.ed)(KK, AK, XK.byteLength, !1);
              break;
            case 4:
              KK.setUint32(AK, XK.byteLength, !1)
          }
          AK += wK, pK.set(XK, AK), AK += XK.byteLength
        }
        return pK
      },
      uK = KK => {
        try {
          const wK = [],
            iK = [],
            pK = [];
          for (const aK of vK(KK)) {
            const AK = KK.subarray(aK.offset, aK.offset + aK.length),
              XK = jK(AK[0]);
            XK === rK.SPS ? wK.push(AK) : XK === rK.PPS ? iK.push(AK) : XK === rK.SPS_EXT && pK.push(AK)
          }
          if (0 === wK.length) return null;
          if (0 === iK.length) return null;
          const AK = wK[0],
            XK = IK(AK);
          (0, aK.N)(null !== XK);
          const VK = 100 === XK.profileIdc || 110 === XK.profileIdc || 122 === XK.profileIdc || 144 === XK.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: XK.profileIdc,
            profileCompatibility: XK.constraintFlags,
            avcLevelIndication: XK.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: wK,
            pictureParameterSets: iK,
            chromaFormat: VK ? XK.chromaFormatIdc : null,
            bitDepthLumaMinus8: VK ? XK.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: VK ? XK.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: VK ? pK : null
          }
        } catch (wK) {
          return AK.c._error("Error building AVC Decoder Configuration Record:", wK), null
        }
      },
      YK = KK => {
        const wK = [];
        wK.push(KK.configurationVersion), wK.push(KK.avcProfileIndication), wK.push(KK.profileCompatibility), wK.push(KK.avcLevelIndication), wK.push(252 | 3 & KK.lengthSizeMinusOne), wK.push(224 | 31 & KK.sequenceParameterSets.length);
        for (const iK of KK.sequenceParameterSets) {
          const KK = iK.byteLength;
          wK.push(KK >> 8), wK.push(255 & KK);
          for (let pK = 0; pK < KK; pK++) wK.push(iK[pK])
        }
        wK.push(KK.pictureParameterSets.length);
        for (const iK of KK.pictureParameterSets) {
          const KK = iK.byteLength;
          wK.push(KK >> 8), wK.push(255 & KK);
          for (let pK = 0; pK < KK; pK++) wK.push(iK[pK])
        }
        if ((100 === KK.avcProfileIndication || 110 === KK.avcProfileIndication || 122 === KK.avcProfileIndication || 144 === KK.avcProfileIndication) && null !== KK.chromaFormat) {
          (0, aK.N)(null !== KK.bitDepthLumaMinus8), (0, aK.N)(null !== KK.bitDepthChromaMinus8), (0, aK.N)(null !== KK.sequenceParameterSetExt), wK.push(252 | 3 & KK.chromaFormat), wK.push(248 | 7 & KK.bitDepthLumaMinus8), wK.push(248 | 7 & KK.bitDepthChromaMinus8), wK.push(KK.sequenceParameterSetExt.length);
          for (const iK of KK.sequenceParameterSetExt) {
            const KK = iK.byteLength;
            wK.push(KK >> 8), wK.push(255 & KK);
            for (let pK = 0; pK < KK; pK++) wK.push(iK[pK])
          }
        }
        return new Uint8Array(wK)
      },
      qK = KK => {
        try {
          const wK = (0, aK.qd)(KK);
          let iK = 0;
          const pK = wK.getUint8(iK++),
            AK = wK.getUint8(iK++),
            XK = wK.getUint8(iK++),
            VK = wK.getUint8(iK++),
            rK = 3 & wK.getUint8(iK++),
            QK = 31 & wK.getUint8(iK++),
            WK = [];
          for (let aK = 0; aK < QK; aK++) {
            const pK = wK.getUint16(iK, !1);
            iK += 2, WK.push(KK.subarray(iK, iK + pK)), iK += pK
          }
          const UK = wK.getUint8(iK++),
            vK = [];
          for (let aK = 0; aK < UK; aK++) {
            const pK = wK.getUint16(iK, !1);
            iK += 2, vK.push(KK.subarray(iK, iK + pK)), iK += pK
          }
          const sK = {
            configurationVersion: pK,
            avcProfileIndication: AK,
            profileCompatibility: XK,
            avcLevelIndication: VK,
            lengthSizeMinusOne: rK,
            sequenceParameterSets: WK,
            pictureParameterSets: vK,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === AK || 110 === AK || 122 === AK || 144 === AK) && iK + 4 <= KK.length) {
            const pK = 3 & wK.getUint8(iK++),
              aK = 7 & wK.getUint8(iK++),
              AK = 7 & wK.getUint8(iK++),
              XK = wK.getUint8(iK++);
            sK.chromaFormat = pK, sK.bitDepthLumaMinus8 = aK, sK.bitDepthChromaMinus8 = AK;
            const VK = [];
            for (let rK = 0; rK < XK; rK++) {
              const pK = wK.getUint16(iK, !1);
              iK += 2, VK.push(KK.subarray(iK, iK + pK)), iK += pK
            }
            sK.sequenceParameterSetExt = VK
          }
          return sK
        } catch (wK) {
          return AK.c._error("Error deserializing AVC Decoder Configuration Record:", wK), null
        }
      },
      gK = {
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
      IK = KK => {
        try {
          const wK = tK(KK),
            iK = new WK.e(wK);
          iK.skipBits(1), iK.skipBits(2);
          if (7 !== iK.readBits(5)) return null;
          const AK = iK.readAlignedByte(),
            XK = iK.readAlignedByte(),
            VK = iK.readAlignedByte();
          (0, aK.Lc)(iK);
          let rK = 1,
            QK = 0,
            UK = 0,
            vK = 0;
          if (100 === AK || 110 === AK || 122 === AK || 244 === AK || 44 === AK || 83 === AK || 86 === AK || 118 === AK || 128 === AK) {
            rK = (0, aK.Lc)(iK), 3 === rK && (vK = iK.readBits(1)), QK = (0, aK.Lc)(iK), UK = (0, aK.Lc)(iK), iK.skipBits(1);
            if (iK.readBits(1))
              for (let KK = 0; KK < (3 !== rK ? 8 : 12); KK++) {
                if (iK.readBits(1)) {
                  const wK = KK < 6 ? 16 : 64;
                  let pK = 8,
                    AK = 8;
                  for (let KK = 0; KK < wK; KK++) {
                    if (0 !== AK) {
                      AK = (pK + (0, aK.Mc)(iK) + 256) % 256
                    }
                    pK = 0 === AK ? pK : AK
                  }
                }
              }
          }(0, aK.Lc)(iK);
          const sK = (0, aK.Lc)(iK);
          if (0 === sK)(0, aK.Lc)(iK);
          else if (1 === sK) {
            iK.skipBits(1), (0, aK.Mc)(iK), (0, aK.Mc)(iK);
            const KK = (0, aK.Lc)(iK);
            for (let wK = 0; wK < KK; wK++)(0, aK.Mc)(iK)
          }(0, aK.Lc)(iK), iK.skipBits(1);
          const jK = (0, aK.Lc)(iK),
            RK = (0, aK.Lc)(iK),
            cK = 16 * (jK + 1),
            PK = 16 * (RK + 1);
          let uK = cK,
            YK = PK;
          const qK = iK.readBits(1);
          qK || iK.skipBits(1), iK.skipBits(1);
          if (iK.readBits(1)) {
            const KK = (0, aK.Lc)(iK),
              wK = (0, aK.Lc)(iK),
              pK = (0, aK.Lc)(iK),
              AK = (0, aK.Lc)(iK);
            let XK, VK;
            if (0 === (0 === vK ? rK : 0)) XK = 1, VK = 2 - qK;
            else {
              XK = 3 === rK ? 1 : 2, VK = (1 === rK ? 2 : 1) * (2 - qK)
            }
            uK -= XK * (KK + wK), YK -= VK * (pK + AK)
          }
          let IK = 2,
            HK = 2,
            hK = 2,
            NK = 0,
            bK = {
              num: 1,
              den: 1
            },
            CK = null,
            DK = null,
            JK = null,
            MK = null;
          const OK = iK.pos;
          if (iK.readBits(1)) {
            if (iK.readBits(1)) {
              const KK = iK.readBits(8);
              if (255 === KK) bK = {
                num: iK.readBits(16),
                den: iK.readBits(16)
              };
              else {
                const wK = gK[KK];
                wK && (bK = wK)
              }
            }
            iK.readBits(1) && iK.skipBits(1);
            if (iK.readBits(1)) {
              iK.skipBits(3), NK = iK.readBits(1);
              iK.readBits(1) && (IK = iK.readBits(8), HK = iK.readBits(8), hK = iK.readBits(8))
            }
            iK.readBits(1) && ((0, aK.Lc)(iK), (0, aK.Lc)(iK));
            iK.readBits(1) && (iK.skipBits(32), iK.skipBits(32), iK.skipBits(1));
            const KK = iK.readBits(1);
            KK && LK(iK);
            const wK = iK.readBits(1);
            wK && LK(iK), (KK || wK) && iK.skipBits(1), iK.skipBits(1), JK = iK.pos, MK = iK.readBits(1), MK && (iK.skipBits(1), (0, aK.Lc)(iK), (0, aK.Lc)(iK), (0, aK.Lc)(iK), (0, aK.Lc)(iK), CK = (0, aK.Lc)(iK), DK = (0, aK.Lc)(iK))
          }
          if (null === CK) {
            (0, aK.N)(null === DK);
            if (44 !== AK && 86 !== AK && 100 !== AK && 110 !== AK && 122 !== AK && 244 !== AK || !(16 & XK)) {
              const KK = jK + 1,
                wK = (2 - qK) * (RK + 1),
                iK = pK.c.find((KK => KK.level >= VK)) ?? (0, aK.oc)(pK.c),
                AK = Math.min(Math.floor(iK.maxDpbMbs / (KK * wK)), 16);
              CK = AK, DK = AK
            } else CK = 0, DK = 0
          }
          return (0, aK.N)(null !== DK), {
            emulationUnpreventedBytes: wK,
            profileIdc: AK,
            constraintFlags: XK,
            levelIdc: VK,
            frameMbsOnlyFlag: qK,
            chromaFormatIdc: rK,
            bitDepthLumaMinus8: QK,
            bitDepthChromaMinus8: UK,
            codedWidth: cK,
            codedHeight: PK,
            displayWidth: uK,
            displayHeight: YK,
            pixelAspectRatio: bK,
            colourPrimaries: IK,
            matrixCoefficients: hK,
            transferCharacteristics: HK,
            fullRangeFlag: NK,
            numReorderFrames: CK,
            maxDecFrameBuffering: DK,
            vuiParametersFlagBitOffset: OK,
            bitstreamRestrictionFlagBitOffset: JK,
            bitstreamRestrictionFlag: MK
          }
        } catch (wK) {
          return AK.c._error("Error parsing AVC SPS:", wK), null
        }
      },
      LK = KK => {
        const wK = (0, aK.Lc)(KK);
        KK.skipBits(4), KK.skipBits(4);
        for (let iK = 0; iK <= wK; iK++)(0, aK.Lc)(KK), (0, aK.Lc)(KK), KK.skipBits(1);
        KK.skipBits(5), KK.skipBits(5), KK.skipBits(5), KK.skipBits(5)
      },
      HK = (KK, wK) => {
        if (wK.description) {
          const iK = 3 & (0, aK.sd)(wK.description)[21];
          return sK(KK, iK + 1)
        }
        return vK(KK)
      },
      hK = KK => KK >> 1 & 63,
      NK = KK => {
        try {
          const wK = [],
            iK = [],
            pK = [],
            XK = [];
          for (const aK of vK(KK)) {
            const AK = KK.subarray(aK.offset, aK.offset + aK.length),
              VK = hK(AK[0]);
            VK === QK.VPS_NUT ? wK.push(AK) : VK === QK.SPS_NUT ? iK.push(AK) : VK === QK.PPS_NUT ? pK.push(AK) : VK !== QK.PREFIX_SEI_NUT && VK !== QK.SUFFIX_SEI_NUT || XK.push(AK)
          }
          if (0 === iK.length || 0 === pK.length) return null;
          const VK = (KK => {
            try {
              const wK = new WK.e(tK(KK));
              wK.skipBits(16), wK.readBits(4);
              const iK = wK.readBits(3),
                pK = wK.readBits(1),
                {
                  general_profile_space: AK,
                  general_tier_flag: XK,
                  general_profile_idc: VK,
                  general_profile_compatibility_flags: rK,
                  general_constraint_indicator_flags: QK,
                  general_level_idc: UK
                } = bK(wK, iK);
              (0, aK.Lc)(wK);
              const vK = (0, aK.Lc)(wK);
              let sK = 0;
              3 === vK && (sK = wK.readBits(1));
              const jK = (0, aK.Lc)(wK),
                RK = (0, aK.Lc)(wK);
              let cK = jK,
                PK = RK;
              if (wK.readBits(1)) {
                const KK = (0, aK.Lc)(wK),
                  iK = (0, aK.Lc)(wK),
                  pK = (0, aK.Lc)(wK),
                  AK = (0, aK.Lc)(wK);
                let XK = 1,
                  VK = 1;
                const rK = 0 === sK ? vK : 0;
                1 === rK ? (XK = 2, VK = 2) : 2 === rK && (XK = 2, VK = 1), cK -= (KK + iK) * XK, PK -= (pK + AK) * VK
              }
              const uK = (0, aK.Lc)(wK),
                YK = (0, aK.Lc)(wK);
              (0, aK.Lc)(wK);
              const qK = wK.readBits(1);
              let gK = 0;
              for (let KK = qK ? 0 : iK; KK <= iK; KK++)(0, aK.Lc)(wK), gK = (0, aK.Lc)(wK), (0, aK.Lc)(wK);
              (0, aK.Lc)(wK), (0, aK.Lc)(wK), (0, aK.Lc)(wK), (0, aK.Lc)(wK), (0, aK.Lc)(wK), (0, aK.Lc)(wK), wK.readBits(1) && wK.readBits(1) && CK(wK), wK.skipBits(1), wK.skipBits(1), wK.readBits(1) && (wK.skipBits(4), wK.skipBits(4), (0, aK.Lc)(wK), (0, aK.Lc)(wK), wK.skipBits(1));
              const IK = (0, aK.Lc)(wK);
              if (DK(wK, IK), wK.readBits(1)) {
                const KK = (0, aK.Lc)(wK);
                for (let iK = 0; iK < KK; iK++)(0, aK.Lc)(wK), wK.skipBits(1)
              }
              wK.skipBits(1), wK.skipBits(1);
              let LK = 2,
                HK = 2,
                hK = 2,
                NK = 0,
                JK = 0,
                OK = {
                  num: 1,
                  den: 1
                };
              if (wK.readBits(1)) {
                const KK = MK(wK, iK);
                OK = KK.pixelAspectRatio, LK = KK.colourPrimaries, HK = KK.transferCharacteristics, hK = KK.matrixCoefficients, NK = KK.fullRangeFlag, JK = KK.minSpatialSegmentationIdc
              }
              return {
                displayWidth: cK,
                displayHeight: PK,
                pixelAspectRatio: OK,
                colourPrimaries: LK,
                transferCharacteristics: HK,
                matrixCoefficients: hK,
                fullRangeFlag: NK,
                maxDecFrameBuffering: gK + 1,
                spsMaxSubLayersMinus1: iK,
                spsTemporalIdNestingFlag: pK,
                generalProfileSpace: AK,
                generalTierFlag: XK,
                generalProfileIdc: VK,
                generalProfileCompatibilityFlags: rK,
                generalConstraintIndicatorFlags: QK,
                generalLevelIdc: UK,
                chromaFormatIdc: vK,
                bitDepthLumaMinus8: uK,
                bitDepthChromaMinus8: YK,
                minSpatialSegmentationIdc: JK
              }
            } catch (wK) {
              return AK.c._error("Error parsing HEVC SPS:", wK), null
            }
          })(iK[0]);
          if (!VK) return null;
          let rK = 0;
          if (pK.length > 0) {
            const KK = pK[0],
              wK = new WK.e(tK(KK));
            wK.skipBits(16), (0, aK.Lc)(wK), (0, aK.Lc)(wK), wK.skipBits(1), wK.skipBits(1), wK.skipBits(3), wK.skipBits(1), wK.skipBits(1), (0, aK.Lc)(wK), (0, aK.Lc)(wK), (0, aK.Mc)(wK), wK.skipBits(1), wK.skipBits(1), wK.readBits(1) && (0, aK.Lc)(wK), (0, aK.Mc)(wK), (0, aK.Mc)(wK), wK.skipBits(1), wK.skipBits(1), wK.skipBits(1), wK.skipBits(1);
            const iK = wK.readBits(1),
              AK = wK.readBits(1);
            rK = iK || AK ? iK && !AK ? 2 : !iK && AK ? 3 : 0 : 0
          }
          const UK = [...wK.length ? [{
            arrayCompleteness: 1,
            nalUnitType: QK.VPS_NUT,
            nalUnits: wK
          }] : [], ...iK.length ? [{
            arrayCompleteness: 1,
            nalUnitType: QK.SPS_NUT,
            nalUnits: iK
          }] : [], ...pK.length ? [{
            arrayCompleteness: 1,
            nalUnitType: QK.PPS_NUT,
            nalUnits: pK
          }] : [], ...XK.length ? [{
            arrayCompleteness: 1,
            nalUnitType: hK(XK[0][0]),
            nalUnits: XK
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: VK.generalProfileSpace,
            generalTierFlag: VK.generalTierFlag,
            generalProfileIdc: VK.generalProfileIdc,
            generalProfileCompatibilityFlags: VK.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: VK.generalConstraintIndicatorFlags,
            generalLevelIdc: VK.generalLevelIdc,
            minSpatialSegmentationIdc: VK.minSpatialSegmentationIdc,
            parallelismType: rK,
            chromaFormatIdc: VK.chromaFormatIdc,
            bitDepthLumaMinus8: VK.bitDepthLumaMinus8,
            bitDepthChromaMinus8: VK.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: VK.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: VK.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: UK
          }
        } catch (wK) {
          return AK.c._error("Error building HEVC Decoder Configuration Record:", wK), null
        }
      },
      bK = (KK, wK) => {
        const iK = KK.readBits(2),
          pK = KK.readBits(1),
          aK = KK.readBits(5);
        let AK = 0;
        for (let WK = 0; WK < 32; WK++) AK = AK << 1 | KK.readBits(1);
        const XK = new Uint8Array(6);
        for (let WK = 0; WK < 6; WK++) XK[WK] = KK.readBits(8);
        const VK = KK.readBits(8),
          rK = [],
          QK = [];
        for (let WK = 0; WK < wK; WK++) rK.push(KK.readBits(1)), QK.push(KK.readBits(1));
        if (wK > 0)
          for (let WK = wK; WK < 8; WK++) KK.skipBits(2);
        for (let WK = 0; WK < wK; WK++) rK[WK] && KK.skipBits(88), QK[WK] && KK.skipBits(8);
        return {
          general_profile_space: iK,
          general_tier_flag: pK,
          general_profile_idc: aK,
          general_profile_compatibility_flags: AK,
          general_constraint_indicator_flags: XK,
          general_level_idc: VK
        }
      },
      CK = KK => {
        for (let wK = 0; wK < 4; wK++)
          for (let iK = 0; iK < (3 === wK ? 2 : 6); iK++) {
            if (KK.readBits(1)) {
              const iK = Math.min(64, 1 << 4 + (wK << 1));
              wK > 1 && (0, aK.Mc)(KK);
              for (let wK = 0; wK < iK; wK++)(0, aK.Mc)(KK)
            } else(0, aK.Lc)(KK)
          }
      },
      DK = (KK, wK) => {
        const iK = [];
        for (let pK = 0; pK < wK; pK++) iK[pK] = JK(KK, pK, wK, iK)
      },
      JK = (KK, wK, iK, pK) => {
        let AK = 0,
          XK = 0,
          VK = 0;
        if (0 !== wK && (XK = KK.readBits(1)), XK) {
          if (wK === iK) {
            VK = wK - ((0, aK.Lc)(KK) + 1)
          } else VK = wK - 1;
          KK.readBits(1), (0, aK.Lc)(KK);
          const XK = pK[VK] ?? 0;
          for (let wK = 0; wK <= XK; wK++) {
            KK.readBits(1) || KK.readBits(1)
          }
          AK = pK[VK]
        } else {
          const wK = (0, aK.Lc)(KK),
            iK = (0, aK.Lc)(KK);
          for (let pK = 0; pK < wK; pK++)(0, aK.Lc)(KK), KK.readBits(1);
          for (let pK = 0; pK < iK; pK++)(0, aK.Lc)(KK), KK.readBits(1);
          AK = wK + iK
        }
        return AK
      },
      MK = (KK, wK) => {
        let iK = 2,
          pK = 2,
          AK = 2,
          XK = 0,
          VK = 0,
          rK = {
            num: 1,
            den: 1
          };
        if (KK.readBits(1)) {
          const wK = KK.readBits(8);
          if (255 === wK) rK = {
            num: KK.readBits(16),
            den: KK.readBits(16)
          };
          else {
            const KK = gK[wK];
            KK && (rK = KK)
          }
        }
        return KK.readBits(1) && KK.readBits(1), KK.readBits(1) && (KK.readBits(3), XK = KK.readBits(1), KK.readBits(1) && (iK = KK.readBits(8), pK = KK.readBits(8), AK = KK.readBits(8))), KK.readBits(1) && ((0, aK.Lc)(KK), (0, aK.Lc)(KK)), KK.readBits(1), KK.readBits(1), KK.readBits(1), KK.readBits(1) && ((0, aK.Lc)(KK), (0, aK.Lc)(KK), (0, aK.Lc)(KK), (0, aK.Lc)(KK)), KK.readBits(1) && (KK.readBits(32), KK.readBits(32), KK.readBits(1) && (0, aK.Lc)(KK), KK.readBits(1) && OK(KK, !0, wK)), KK.readBits(1) && (KK.readBits(1), KK.readBits(1), KK.readBits(1), VK = (0, aK.Lc)(KK), (0, aK.Lc)(KK), (0, aK.Lc)(KK), (0, aK.Lc)(KK), (0, aK.Lc)(KK)), {
          pixelAspectRatio: rK,
          colourPrimaries: iK,
          transferCharacteristics: pK,
          matrixCoefficients: AK,
          fullRangeFlag: XK,
          minSpatialSegmentationIdc: VK
        }
      },
      OK = (KK, wK, iK) => {
        let pK = !1,
          AK = !1,
          XK = !1;
        wK && (pK = 1 === KK.readBits(1), AK = 1 === KK.readBits(1), (pK || AK) && (XK = 1 === KK.readBits(1), XK && (KK.readBits(8), KK.readBits(5), KK.readBits(1), KK.readBits(5)), KK.readBits(4), KK.readBits(4), XK && KK.readBits(4), KK.readBits(5), KK.readBits(5), KK.readBits(5)));
        for (let VK = 0; VK <= iK; VK++) {
          let wK = !0;
          1 === KK.readBits(1) || (wK = 1 === KK.readBits(1));
          let iK = !1;
          wK ? (0, aK.Lc)(KK) : iK = 1 === KK.readBits(1);
          let VK = 1;
          if (!iK) {
            VK = (0, aK.Lc)(KK) + 1
          }
          pK && dK(KK, VK, XK), AK && dK(KK, VK, XK)
        }
      },
      dK = (KK, wK, iK) => {
        for (let pK = 0; pK < wK; pK++)(0, aK.Lc)(KK), (0, aK.Lc)(KK), iK && ((0, aK.Lc)(KK), (0, aK.Lc)(KK)), KK.readBits(1)
      },
      fK = KK => {
        const wK = [];
        wK.push(KK.configurationVersion), wK.push((3 & KK.generalProfileSpace) << 6 | (1 & KK.generalTierFlag) << 5 | 31 & KK.generalProfileIdc), wK.push(KK.generalProfileCompatibilityFlags >>> 24 & 255), wK.push(KK.generalProfileCompatibilityFlags >>> 16 & 255), wK.push(KK.generalProfileCompatibilityFlags >>> 8 & 255), wK.push(255 & KK.generalProfileCompatibilityFlags), wK.push(...KK.generalConstraintIndicatorFlags), wK.push(255 & KK.generalLevelIdc), wK.push(240 | KK.minSpatialSegmentationIdc >> 8 & 15), wK.push(255 & KK.minSpatialSegmentationIdc), wK.push(252 | 3 & KK.parallelismType), wK.push(252 | 3 & KK.chromaFormatIdc), wK.push(248 | 7 & KK.bitDepthLumaMinus8), wK.push(248 | 7 & KK.bitDepthChromaMinus8), wK.push(KK.avgFrameRate >> 8 & 255), wK.push(255 & KK.avgFrameRate), wK.push((3 & KK.constantFrameRate) << 6 | (7 & KK.numTemporalLayers) << 3 | (1 & KK.temporalIdNested) << 2 | 3 & KK.lengthSizeMinusOne), wK.push(255 & KK.arrays.length);
        for (const iK of KK.arrays) {
          wK.push((1 & iK.arrayCompleteness) << 7 | 63 & iK.nalUnitType), wK.push(iK.nalUnits.length >> 8 & 255), wK.push(255 & iK.nalUnits.length);
          for (const KK of iK.nalUnits) {
            wK.push(KK.length >> 8 & 255), wK.push(255 & KK.length);
            for (let iK = 0; iK < KK.length; iK++) wK.push(KK[iK])
          }
        }
        return new Uint8Array(wK)
      },
      eK = KK => {
        try {
          const wK = (0, aK.qd)(KK);
          let iK = 0;
          const pK = wK.getUint8(iK++),
            AK = wK.getUint8(iK++),
            XK = AK >> 6 & 3,
            VK = AK >> 5 & 1,
            rK = 31 & AK,
            QK = wK.getUint32(iK, !1);
          iK += 4;
          const WK = KK.subarray(iK, iK + 6);
          iK += 6;
          const UK = wK.getUint8(iK++),
            vK = (15 & wK.getUint8(iK++)) << 8 | wK.getUint8(iK++),
            sK = 3 & wK.getUint8(iK++),
            jK = 3 & wK.getUint8(iK++),
            tK = 7 & wK.getUint8(iK++),
            RK = 7 & wK.getUint8(iK++),
            cK = wK.getUint16(iK, !1);
          iK += 2;
          const PK = wK.getUint8(iK++),
            uK = PK >> 6 & 3,
            YK = PK >> 3 & 7,
            qK = PK >> 2 & 1,
            gK = 3 & PK,
            IK = wK.getUint8(iK++),
            LK = [];
          for (let aK = 0; aK < IK; aK++) {
            const pK = wK.getUint8(iK++),
              aK = pK >> 7 & 1,
              AK = 63 & pK,
              XK = wK.getUint16(iK, !1);
            iK += 2;
            const VK = [];
            for (let rK = 0; rK < XK; rK++) {
              const pK = wK.getUint16(iK, !1);
              iK += 2, VK.push(KK.subarray(iK, iK + pK)), iK += pK
            }
            LK.push({
              arrayCompleteness: aK,
              nalUnitType: AK,
              nalUnits: VK
            })
          }
          return {
            configurationVersion: pK,
            generalProfileSpace: XK,
            generalTierFlag: VK,
            generalProfileIdc: rK,
            generalProfileCompatibilityFlags: QK,
            generalConstraintIndicatorFlags: WK,
            generalLevelIdc: UK,
            minSpatialSegmentationIdc: vK,
            parallelismType: sK,
            chromaFormatIdc: jK,
            bitDepthLumaMinus8: tK,
            bitDepthChromaMinus8: RK,
            avgFrameRate: cK,
            constantFrameRate: uK,
            numTemporalLayers: YK,
            temporalIdNested: qK,
            lengthSizeMinusOne: gK,
            arrays: LK
          }
        } catch (wK) {
          return AK.c._error("Error deserializing HEVC Decoder Configuration Record:", wK), null
        }
      };
    var oK;
    ! function(KK) {
      KK[KK.audAllowed = 0] = "audAllowed", KK[KK.beforeFirstVcl = 1] = "beforeFirstVcl", KK[KK.afterFirstVcl = 2] = "afterFirstVcl", KK[KK.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", KK[KK.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(oK || (oK = {}));
    const FK = {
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
      ZK = KK => {
        const wK = new WK.e(KK);
        if (2 !== wK.readBits(2)) return null;
        const iK = wK.readBits(1),
          AK = (wK.readBits(1) << 1) + iK;
        3 === AK && wK.skipBits(1);
        if (1 === wK.readBits(1)) return null;
        if (0 !== wK.readBits(1)) return null;
        wK.skipBits(2);
        if (4817730 !== wK.readBits(24)) return null;
        let XK = 8;
        if (AK >= 2) {
          XK = wK.readBits(1) ? 12 : 10
        }
        const VK = wK.readBits(3);
        let rK = 0,
          QK = 0;
        if (7 !== VK) {
          if (QK = wK.readBits(1), 1 === AK || 3 === AK) {
            const KK = wK.readBits(1),
              iK = wK.readBits(1);
            rK = KK || iK ? KK && !iK ? 2 : 1 : 3, wK.skipBits(1)
          } else rK = 1
        } else rK = 3, QK = 1;
        const UK = (wK.readBits(16) + 1) * (wK.readBits(16) + 1);
        let vK = (0, aK.oc)(pK.s).level;
        for (const aK of pK.s)
          if (UK <= aK.maxPictureSize) {
            vK = aK.level;
            break
          } const sK = FK[VK];
        return {
          profile: AK,
          level: vK,
          bitDepth: XK,
          chromaSubsampling: rK,
          videoFullRangeFlag: QK,
          colourPrimaries: sK?.colourPrimaries ?? 2,
          transferCharacteristics: sK?.transferCharacteristics ?? 2,
          matrixCoefficients: sK?.matrixCoefficients ?? 2
        }
      },
      xK = function*(KK) {
        const wK = new WK.e(KK),
          iK = () => {
            let KK = 0;
            for (let iK = 0; iK < 8; iK++) {
              const pK = wK.readAlignedByte();
              if (KK += (127 & pK) * 2 ** (7 * iK), !(128 & pK)) break;
              if (7 === iK && 128 & pK) return null
            }
            return KK > 2 ** 32 - 1 ? null : KK
          };
        for (; wK.getBitsLeft() >= 8;) {
          wK.skipBits(1);
          const pK = wK.readBits(4),
            AK = wK.readBits(1),
            XK = wK.readBits(1);
          let VK;
          if (wK.skipBits(1), AK && wK.skipBits(8), XK) {
            const KK = iK();
            if (null === KK) return;
            VK = KK
          } else VK = Math.floor(wK.getBitsLeft() / 8);
          (0, aK.N)(wK.pos % 8 === 0), yield {
            type: pK,
            data: KK.subarray(wK.pos / 8, wK.pos / 8 + VK)
          }, wK.skipBits(8 * VK)
        }
      },
      yK = KK => {
        for (const {
            type: wK,
            data: iK
          }
          of xK(KK)) {
          if (1 !== wK) continue;
          const KK = new WK.e(iK),
            pK = KK.readBits(3),
            aK = (KK.readBits(1), KK.readBits(1));
          let AK = 0,
            XK = 0,
            VK = 0;
          if (aK) AK = KK.readBits(5);
          else {
            let wK = 0;
            if (KK.readBits(1)) {
              KK.skipBits(32), KK.skipBits(32);
              if (KK.readBits(1)) {
                let wK = 0;
                for (; wK < 32 && !KK.readBits(1);) wK++;
                wK < 32 && KK.skipBits(wK)
              }
              wK = KK.readBits(1), wK && (VK = KK.readBits(5), KK.skipBits(32), KK.skipBits(5), KK.skipBits(5))
            }
            const iK = KK.readBits(1),
              pK = KK.readBits(5);
            for (let aK = 0; aK <= pK; aK++) {
              KK.skipBits(12);
              const pK = KK.readBits(5);
              if (0 === aK && (AK = pK), pK > 7) {
                const wK = KK.readBits(1);
                0 === aK && (XK = wK)
              }
              if (wK) {
                if (KK.readBits(1)) {
                  const wK = VK + 1;
                  KK.skipBits(wK), KK.skipBits(wK), KK.skipBits(1)
                }
              }
              if (iK) {
                KK.readBits(1) && KK.skipBits(4)
              }
            }
          }
          const rK = KK.readBits(4),
            QK = KK.readBits(4),
            UK = rK + 1;
          KK.skipBits(UK);
          const vK = QK + 1;
          KK.skipBits(vK);
          let sK = 0;
          if (sK = aK ? 0 : KK.readBits(1), sK && (KK.skipBits(4), KK.skipBits(3)), KK.skipBits(1), KK.skipBits(1), KK.skipBits(1), !aK) {
            KK.skipBits(1), KK.skipBits(1), KK.skipBits(1), KK.skipBits(1);
            const wK = KK.readBits(1);
            wK && (KK.skipBits(1), KK.skipBits(1));
            let iK = 0;
            if (iK = KK.readBits(1) ? 2 : KK.readBits(1), iK > 0) {
              KK.readBits(1) || KK.skipBits(1)
            }
            wK && KK.skipBits(3)
          }
          KK.skipBits(1), KK.skipBits(1), KK.skipBits(1);
          const jK = KK.readBits(1);
          let tK = 8;
          if (2 === pK && jK) {
            tK = KK.readBits(1) ? 12 : 10
          } else pK <= 2 && (tK = jK ? 10 : 8);
          let RK = 0;
          1 !== pK && (RK = KK.readBits(1));
          let cK = 2,
            PK = 2,
            uK = 2;
          KK.readBits(1) && (cK = KK.readBits(8), PK = KK.readBits(8), uK = KK.readBits(8));
          let YK = 0,
            qK = 1,
            gK = 1,
            IK = 0;
          return RK ? YK = KK.readBits(1) : 1 === cK && 13 === PK && 0 === uK ? (YK = 1, qK = 0, gK = 0) : (YK = KK.readBits(1), 0 === pK ? (qK = 1, gK = 1) : 1 === pK ? (qK = 0, gK = 0) : 12 === tK ? (qK = KK.readBits(1), gK = qK ? KK.readBits(1) : 0) : (qK = 1, gK = 0), qK && gK && (IK = KK.readBits(2))), {
            profile: pK,
            level: AK,
            tier: XK,
            bitDepth: tK,
            monochrome: RK,
            chromaSubsamplingX: qK,
            chromaSubsamplingY: gK,
            chromaSamplePosition: IK,
            videoFullRangeFlag: YK,
            colourPrimaries: cK,
            transferCharacteristics: PK,
            matrixCoefficients: uK
          }
        }
        return null
      },
      zK = KK => 2 !== KK.colourPrimaries || 2 !== KK.transferCharacteristics || 2 !== KK.matrixCoefficients,
      SK = KK => {
        const wK = (0, aK.qd)(KK),
          iK = wK.getUint8(9),
          pK = wK.getUint16(10, !0),
          AK = wK.getUint32(12, !0),
          XK = wK.getInt16(16, !0),
          VK = wK.getUint8(18);
        let rK = null;
        return VK && (rK = KK.subarray(19, 21 + iK)), {
          outputChannelCount: iK,
          preSkip: pK,
          inputSampleRate: AK,
          outputGain: XK,
          channelMappingFamily: VK,
          channelMappingTable: rK
        }
      },
      mK = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      TK = KK => {
        const wK = KK[0] >> 3,
          iK = 3 & KK[0];
        let pK;
        return pK = 0 === iK ? 1 : 1 === iK || 2 === iK ? 2 : 63 & KK[1], {
          durationInSamples: mK[wK] * pK
        }
      },
      GK = KK => {
        if (KK.length < 7) throw new Error("Setup header is too short.");
        if (5 !== KK[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...KK.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const wK = KK.length,
          iK = new Uint8Array(wK);
        for (let WK = 0; WK < wK; WK++) iK[WK] = KK[wK - 1 - WK];
        const pK = new WK.e(iK);
        let aK = 0;
        for (; pK.getBitsLeft() > 97;)
          if (1 === pK.readBits(1)) {
            aK = pK.pos;
            break
          } if (0 === aK) throw new Error("Invalid Setup header: framing bit not found.");
        let AK = 0,
          XK = !1,
          VK = 0;
        for (; pK.getBitsLeft() >= 97;) {
          const KK = pK.pos,
            wK = pK.readBits(8),
            iK = pK.readBits(16),
            aK = pK.readBits(16);
          if (wK > 63 || 0 !== iK || 0 !== aK) {
            pK.pos = KK;
            break
          }
          if (pK.skipBits(1), AK++, AK > 64) break;
          pK.clone().readBits(6) + 1 === AK && (XK = !0, VK = AK)
        }
        if (!XK) throw new Error("Invalid Setup header: mode header not found.");
        if (VK > 63) throw new Error(`Unsupported mode count: ${VK}.`);
        const rK = VK;
        pK.pos = 0, pK.skipBits(aK);
        const QK = Array(rK).fill(0);
        for (let WK = rK - 1; WK >= 0; WK--) pK.skipBits(40), QK[WK] = pK.readBits(1);
        return {
          modeBlockflags: QK
        }
      },
      EK = (KK, wK, iK) => {
        switch (KK) {
          case "avc":
            for (const KK of ((KK, wK) => {
                if (wK.description) {
                  const iK = 3 & (0, aK.sd)(wK.description)[4];
                  return sK(KK, iK + 1)
                }
                return vK(KK)
              })(iK, wK)) {
              const wK = iK[KK.offset],
                pK = jK(wK);
              if (pK >= rK.NON_IDR_SLICE && pK <= rK.SLICE_DPC) return "delta";
              if (pK === rK.IDR) return "key";
              if (pK === rK.SEI && !(0, aK.Gb)()) {
                const wK = iK.subarray(KK.offset, KK.offset + KK.length),
                  pK = tK(wK);
                let AK = 1;
                do {
                  let KK = 0;
                  for (;;) {
                    const wK = pK[AK++];
                    if (void 0 === wK) break;
                    if (KK += wK, wK < 255) break
                  }
                  let wK = 0;
                  for (;;) {
                    const KK = pK[AK++];
                    if (void 0 === KK) break;
                    if (wK += KK, KK < 255) break
                  }
                  if (KK === 6) {
                    const KK = new WK.e(pK);
                    KK.pos = 8 * AK;
                    const wK = (0, aK.Lc)(KK),
                      iK = KK.readBits(1);
                    if (0 === wK && 1 === iK) return "key"
                  }
                  AK += wK
                } while (AK < pK.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const KK of HK(iK, wK)) {
              const wK = hK(iK[KK.offset]);
              if (wK < QK.BLA_W_LP) return "delta";
              if (wK <= QK.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & iK[0]) ? "key" : "delta";
          case "vp9": {
            const KK = new WK.e(iK);
            if (2 !== KK.readBits(2)) return null;
            const wK = KK.readBits(1);
            3 === (KK.readBits(1) << 1) + wK && KK.skipBits(1);
            if (KK.readBits(1)) return null;
            return 0 === KK.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let KK = !1;
            for (const {
                type: wK,
                data: pK
              }
              of xK(iK))
              if (1 === wK) {
                const wK = new WK.e(pK);
                wK.skipBits(4), KK = !!wK.readBits(1)
              } else if (3 === wK || 6 === wK || 7 === wK) {
              if (KK) return "key";
              const wK = new WK.e(pK);
              if (wK.readBits(1)) return null;
              return 0 === wK.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, aK.K)(KK), (0, aK.N)(!1)
        }
      };
    var kK;
    ! function(KK) {
      KK[KK.STREAMINFO = 0] = "STREAMINFO", KK[KK.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", KK[KK.PICTURE = 6] = "PICTURE"
    }(kK || (kK = {}));
    const lK = (KK, wK, iK) => {
        const pK = [KK],
          AK = aK.ld.encode(UK.c);
        let XK = new Uint8Array(4 + AK.length),
          VK = new DataView(XK.buffer);
        VK.setUint32(0, AK.length, !0), XK.set(AK, 4), pK.push(XK);
        const rK = [],
          QK = (KK, wK) => {
            const iK = `${KK}=${wK}`,
              AK = aK.ld.encode(iK);
            XK = new Uint8Array(4 + AK.length), VK = new DataView(XK.buffer), VK.setUint32(0, AK.length, !0), XK.set(AK, 4), pK.push(XK), rK.push(KK)
          };
        for (const {
            key: UK,
            value: tK
          }
          of(0, aK.lc)(wK)) switch (UK) {
          case "title":
            QK("TITLE", tK);
            break;
          case "description":
            QK("DESCRIPTION", tK);
            break;
          case "artist":
            QK("ARTIST", tK);
            break;
          case "album":
            QK("ALBUM", tK);
            break;
          case "albumArtist":
            QK("ALBUMARTIST", tK);
            break;
          case "genre":
            QK("GENRE", tK);
            break;
          case "date":
            QK("DATE", tK.toISOString().slice(0, 10));
            break;
          case "comment":
            QK("COMMENT", tK);
            break;
          case "lyrics":
            QK("LYRICS", tK);
            break;
          case "trackNumber":
            QK("TRACKNUMBER", tK.toString());
            break;
          case "tracksTotal":
            QK("TRACKTOTAL", tK.toString());
            break;
          case "discNumber":
            QK("DISCNUMBER", tK.toString());
            break;
          case "discsTotal":
            QK("DISCTOTAL", tK.toString());
            break;
          case "beatsPerMinute":
            QK("BPM", tK.toString());
            break;
          case "images":
            if (!iK) break;
            for (const KK of tK) {
              const wK = "coverFront" === KK.kind ? 3 : "coverBack" === KK.kind ? 4 : 0,
                iK = new Uint8Array(KK.mimeType.length);
              for (let aK = 0; aK < KK.mimeType.length; aK++) iK[aK] = KK.mimeType.charCodeAt(aK);
              const pK = aK.ld.encode(KK.description ?? ""),
                AK = new Uint8Array(8 + iK.length + 4 + pK.length + 16 + 4 + KK.data.length),
                XK = (0, aK.qd)(AK);
              XK.setUint32(0, wK, !1), XK.setUint32(4, iK.length, !1), AK.set(iK, 8), XK.setUint32(8 + iK.length, pK.length, !1), AK.set(pK, 12 + iK.length), XK.setUint32(28 + iK.length + pK.length, KK.data.length, !1), AK.set(KK.data, 32 + iK.length + pK.length);
              QK("METADATA_BLOCK_PICTURE", (0, aK.T)(AK))
            }
            break;
          case "raw":
            break;
          default:
            (0, aK.K)(UK)
        }
        if (wK.raw)
          for (const aK in wK.raw) {
            const KK = wK.raw[aK] ?? wK.raw[aK.toLowerCase()];
            if ("vendor" !== aK && null != KK && !rK.includes(aK))
              if ("string" === typeof KK) QK(aK, KK);
              else if (Array.isArray(KK)) {
              if (KK.every((KK => "string" === typeof KK)))
                for (const wK of KK) QK(aK, wK)
            }
          }
        const WK = new Uint8Array(4);
        (0, aK.qd)(WK).setUint32(0, rK.length, !0), pK.splice(2, 0, WK);
        const vK = pK.reduce(((KK, wK) => KK + wK.length), 0),
          sK = new Uint8Array(vK);
        let jK = 0;
        for (const aK of pK) sK.set(aK, jK), jK += aK.length;
        return sK
      },
      nK = KK => {
        if (KK.length < 7) return null;
        if (11 !== KK[0] || 119 !== KK[1]) return null;
        const wK = new WK.e(KK);
        wK.skipBits(16), wK.skipBits(16);
        const iK = wK.readBits(2);
        if (3 === iK) return null;
        const pK = wK.readBits(6),
          aK = wK.readBits(5);
        if (aK > 8) return null;
        const AK = wK.readBits(3),
          XK = wK.readBits(3);
        0 !== (1 & XK) && 1 !== XK && wK.skipBits(2), 0 !== (4 & XK) && wK.skipBits(2), 2 === XK && wK.skipBits(2);
        return {
          fscod: iK,
          bsid: aK,
          bsmod: AK,
          acmod: XK,
          lfeon: wK.readBits(1),
          bitRateCode: Math.floor(pK / 2)
        }
      },
      BK = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Kw = new Uint8Array([5, 4, 69, 65, 67, 51]),
      ww = [1, 2, 3, 6],
      iw = KK => {
        if (KK.length < 6) return null;
        if (11 !== KK[0] || 119 !== KK[1]) return null;
        const wK = new WK.e(KK);
        wK.skipBits(16);
        const iK = wK.readBits(2);
        if (wK.skipBits(3), 0 !== iK && 2 !== iK) return null;
        const pK = wK.readBits(11),
          aK = wK.readBits(2);
        let AK, rK = 0;
        3 === aK ? (rK = wK.readBits(2), AK = 3) : AK = wK.readBits(2);
        const QK = wK.readBits(3),
          UK = wK.readBits(1),
          vK = wK.readBits(5);
        if (vK < 11 || vK > 16) return null;
        const sK = ww[AK];
        let jK;
        jK = aK < 3 ? XK[aK] / 1e3 : VK[rK] / 1e3;
        return {
          dataRate: Math.round((pK + 1) * jK / (16 * sK)),
          substreams: [{
            fscod: aK,
            fscod2: rK,
            bsid: vK,
            bsmod: 0,
            acmod: QK,
            lfeon: UK,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      pw = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      aw = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Aw = [16, 16, 20, 20, 0, 24, 24, 0],
      Xw = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Vw = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      rw = [32e3, 44100, 48e3, 0],
      Qw = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Ww = [512, 1024, 2048, 4096],
      Uw = KK => {
        const wK = vw(KK),
          iK = (0, aK.qd)(KK);
        let pK = wK ? 4 * Math.ceil(wK.frameSize / 4) : 0,
          AK = null;
        for (; pK + 4 <= KK.length && 1683496997 === iK.getUint32(pK);) {
          const wK = sw(KK.subarray(pK));
          if (!wK) break;
          AK ??= wK, pK += wK.frameSize
        }
        if (wK) return {
          frameSize: AK ? pK : wK.frameSize,
          sampleRate: wK.sampleRate,
          numberOfChannels: wK.numberOfChannels,
          sampleCount: wK.sampleCount,
          channelLayout: wK.channelLayout,
          pcmResolution: wK.pcmResolution,
          bitRate: wK.bitRate,
          core: wK,
          hasExtensions: null !== AK
        };
        if (!AK?.asset) return null;
        const {
          asset: XK
        } = AK;
        return {
          frameSize: pK,
          sampleRate: XK.sampleRate,
          numberOfChannels: XK.numberOfChannels,
          sampleCount: XK.sampleCount,
          channelLayout: XK.channelLayout,
          pcmResolution: XK.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      vw = KK => {
        if (KK.length < 18) return null;
        if (127 !== KK[0] || 254 !== KK[1] || 128 !== KK[2] || 1 !== KK[3]) return null;
        const wK = new WK.e(KK);
        if (wK.skipBits(32), wK.skipBits(1), 31 !== wK.readBits(5)) return null;
        const iK = wK.readBits(1),
          pK = wK.readBits(7) + 1;
        if (pK % 8 !== 0) return null;
        const aK = wK.readBits(14) + 1;
        if (aK < 96) return null;
        const AK = wK.readBits(6);
        if (AK >= Xw.length) return null;
        const XK = pw[wK.readBits(4)];
        if (0 === XK) return null;
        const VK = aw[wK.readBits(5)];
        if (0 !== wK.readBits(1)) return null;
        wK.skipBits(4), wK.skipBits(5);
        const rK = wK.readBits(2);
        if (3 === rK) return null;
        wK.skipBits(1), iK && wK.skipBits(16), wK.skipBits(7);
        const QK = Aw[wK.readBits(3)];
        if (0 === QK) return null;
        const UK = 0 !== rK;
        return {
          frameSize: aK,
          sampleRate: XK,
          numberOfChannels: Xw[AK] + (UK ? 1 : 0),
          sampleCount: 32 * pK,
          channelLayout: Vw[AK] | (UK ? 8 : 0),
          amode: AK,
          lfePresent: UK,
          bitRate: VK,
          pcmResolution: QK
        }
      },
      sw = KK => {
        if (KK.length < 10) return null;
        if (100 !== KK[0] || 88 !== KK[1] || 32 !== KK[2] || 37 !== KK[3]) return null;
        const wK = new WK.e(KK);
        wK.skipBits(32), wK.skipBits(8);
        const iK = wK.readBits(2),
          pK = wK.readBits(1),
          AK = 8 + 4 * pK,
          XK = 16 + 4 * pK;
        wK.skipBits(AK);
        const VK = wK.readBits(XK) + 1,
          rK = {
            frameSize: VK,
            asset: null
          };
        if (!wK.readBits(1)) return rK;
        const QK = rw[wK.readBits(2)],
          UK = 512 * (wK.readBits(3) + 1);
        wK.readBits(1) && wK.skipBits(36);
        const vK = wK.readBits(3) + 1,
          sK = wK.readBits(3) + 1,
          jK = [];
        for (let aK = 0; aK < vK; aK++) jK.push(wK.readBits(iK + 1));
        for (const WK of jK) wK.skipBits(8 * (0, aK.Jc)(WK));
        if (wK.readBits(1)) {
          wK.skipBits(2);
          const KK = wK.readBits(2) + 1 << 2,
            iK = wK.readBits(2) + 1;
          wK.skipBits(iK * KK)
        }
        for (let aK = 0; aK < sK; aK++) wK.skipBits(XK);
        wK.skipBits(9), wK.skipBits(3), wK.readBits(1) && wK.skipBits(4), wK.readBits(1) && wK.skipBits(24), wK.readBits(1) && wK.skipBits(8 * (wK.readBits(10) + 1));
        const tK = wK.readBits(5) + 1,
          RK = Qw[wK.readBits(4)],
          cK = wK.readBits(8) + 1;
        let PK = 0;
        if (wK.readBits(1) && (cK > 2 && wK.skipBits(1), cK > 6 && wK.skipBits(1), wK.readBits(1))) {
          const KK = wK.readBits(2) + 1 << 2;
          PK = wK.readBits(KK)
        }
        return 0 === QK || wK.getBitsLeft() < 0 ? rK : {
          frameSize: VK,
          asset: {
            sampleRate: RK,
            numberOfChannels: cK,
            sampleCount: Math.round(UK * RK / QK),
            channelLayout: PK,
            pcmResolution: tK
          }
        }
      },
      jw = KK => {
        const wK = new Uint8Array(20),
          iK = (0, aK.qd)(wK);
        iK.setUint32(0, KK.sampleRate), iK.setUint32(4, KK.bitRate), iK.setUint32(8, KK.bitRate), wK[12] = KK.pcmResolution;
        const pK = KK.core && !KK.hasExtensions ? 1 : 0,
          AK = new WK.e(wK);
        return AK.seekToByte(13), AK.writeBits(2, Math.max(Ww.indexOf(KK.sampleCount), 0)), AK.writeBits(5, pK), AK.writeBits(1, KK.core?.lfePresent ? 1 : 0), AK.writeBits(6, KK.core?.amode ?? 0), AK.writeBits(14, KK.core ? KK.core.frameSize - 1 : 0), AK.writeBits(1, 0), AK.writeBits(3, 0), AK.writeBits(16, KK.channelLayout), AK.writeBits(1, 0), AK.writeBits(1, 0), AK.writeBits(1, 0), AK.writeBits(5, 0), wK
      }
  },
  43360: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => qK,
      C: () => YK,
      G: () => CK,
      J: () => bK,
      L: () => NK,
      P: () => hK,
      T: () => oK,
      U: () => FK,
      X: () => fK,
      b: () => rK,
      c: () => WK,
      f: () => VK,
      g: () => LK,
      k: () => XK,
      l: () => QK,
      o: () => AK,
      s: () => vK,
      v: () => IK,
      x: () => uK,
      y: () => gK
    });
    var pK = iK(43366),
      aK = iK(43325);
    const AK = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      XK = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      VK = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      rK = [...VK, ...XK],
      QK = ["webvtt"],
      WK = [{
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
      UK = [{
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
      vK = [{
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
      sK = [{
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
      jK = ".01.01.01.01.00",
      tK = ".0.110.01.01.01.0",
      RK = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      cK = ["dtsc", "dtsh", "dtsl", "dtse"],
      PK = [{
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
      uK = (KK, wK, iK, pK, AK) => {
        if ("avc" === KK) {
          const KK = 100,
            AK = Math.ceil(wK / 16) * Math.ceil(iK / 16),
            XK = WK.find((KK => AK <= KK.maxMacroblocks && pK <= KK.maxBitrate)) ?? (0, aK.oc)(WK),
            VK = XK ? XK.level : 0;
          return `avc1.${KK.toString(16).padStart(2,"0")}${"00"}${VK.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === KK) {
          const KK = "",
            AK = 1,
            XK = "6",
            VK = wK * iK,
            rK = UK.find((KK => VK <= KK.maxPictureSize && pK <= KK.maxBitrate)) ?? (0, aK.oc)(UK),
            QK = "B0";
          return `hev1.${KK}${AK}.${XK}.${rK.tier}${rK.level}.${QK}`
        }
        if ("vp8" === KK) return "vp8";
        if ("vp9" === KK) {
          const KK = wK * iK,
            AK = "08";
          return `vp09.${"00"}.${(vK.find((wK=>KK<=wK.maxPictureSize&&pK<=wK.maxBitrate))??(0,aK.oc)(vK)).level.toString().padStart(2,"0")}.${AK}`
        }
        if ("av1" === KK) {
          const KK = 0,
            AK = wK * iK,
            XK = sK.find((KK => AK <= KK.maxPictureSize && pK <= KK.maxBitrate)) ?? (0, aK.oc)(sK),
            VK = "08";
          return `av01.${KK}.${XK.level.toString().padStart(2,"0")}${XK.tier}.${VK}`
        }
        if ("prores" === KK) {
          const KK = 2073600,
            aK = Math.pow(wK * iK / KK, .95),
            XK = PK.filter((KK => KK.alpha === AK));
          let VK = XK[0].fourCc,
            rK = 1 / 0;
          for (const {
              fourCc: wK,
              bitrate: iK
            }
            of XK) {
            const KK = Math.abs(iK * aK - pK);
            KK < rK && (rK = KK, VK = wK)
          }
          return VK
        }
        throw (0, aK.K)(KK), new TypeError(`Unhandled codec '${String(KK)}'.`)
      },
      YK = KK => {
        const wK = KK.split(".");
        return [1, 1, Number(wK[1]), 2, 1, Number(wK[2]), 3, 1, Number(wK[3]), 4, 1, wK[4] ? Number(wK[4]) : 1]
      },
      qK = KK => {
        const wK = KK.split("."),
          iK = Number(wK[1]),
          pK = wK[2],
          aK = (iK << 5) + Number(pK.slice(0, -1)),
          AK = "H" === pK.slice(-1) ? 1 : 0,
          XK = Number(wK[3]);
        return [129, aK, (AK << 7) + ((8 === XK ? 0 : 1) << 6) + ((12 === XK ? 1 : 0) << 5) + ((wK[4] ? Number(wK[4]) : 0) << 4) + ((wK[5] ? Number(wK[5][0]) : 1) << 3) + ((wK[5] ? Number(wK[5][1]) : 1) << 2) + (wK[5] ? Number(wK[5][2]) : 0), 0]
      },
      gK = KK => {
        const {
          codec: wK,
          codecDescription: iK,
          colorSpace: AK,
          avcCodecInfo: XK,
          hevcCodecInfo: VK,
          vp9CodecInfo: rK,
          av1CodecInfo: QK,
          proresFormat: WK
        } = KK;
        if ("avc" === wK) {
          if ((0, aK.N)(null !== KK.avcType), XK) {
            const wK = new Uint8Array([XK.avcProfileIndication, XK.profileCompatibility, XK.avcLevelIndication]);
            return `avc${KK.avcType}.${(0,aK.X)(wK)}`
          }
          if (!iK || iK.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${KK.avcType}.${(0,aK.X)(iK.subarray(1,4))}`
        }
        if ("hevc" === wK) {
          let KK, wK, pK, AK, XK, rK;
          if (VK) KK = VK.generalProfileSpace, wK = VK.generalProfileIdc, pK = (0, aK.Nc)(VK.generalProfileCompatibilityFlags), AK = VK.generalTierFlag, XK = VK.generalLevelIdc, rK = [...VK.generalConstraintIndicatorFlags];
          else {
            if (!iK || iK.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const VK = (0, aK.qd)(iK),
              QK = VK.getUint8(1);
            KK = QK >> 6 & 3, wK = 31 & QK, pK = (0, aK.Nc)(VK.getUint32(2)), AK = QK >> 5 & 1, XK = VK.getUint8(12), rK = [];
            for (let KK = 0; KK < 6; KK++) rK.push(VK.getUint8(6 + KK))
          }
          let QK = "hev1.";
          for (QK += ["", "A", "B", "C"][KK] + wK, QK += ".", QK += pK.toString(16).toUpperCase(), QK += ".", QK += 0 === AK ? "L" : "H", QK += XK; rK.length > 0 && 0 === rK[rK.length - 1];) rK.pop();
          return rK.length > 0 && (QK += ".", QK += rK.map((KK => KK.toString(16).toUpperCase())).join(".")), QK
        }
        if ("vp8" === wK) return "vp8";
        if ("vp9" === wK) {
          if (!rK) {
            const wK = KK.width * KK.height;
            let iK = (0, aK.oc)(vK).level;
            for (const KK of vK)
              if (wK <= KK.maxPictureSize) {
                iK = KK.level;
                break
              } return `vp09.00.${iK.toString().padStart(2,"0")}.08`
          }
          let wK = `vp09.${rK.profile.toString().padStart(2,"0")}.${rK.level.toString().padStart(2,"0")}.${rK.bitDepth.toString().padStart(2,"0")}.${rK.chromaSubsampling.toString().padStart(2,"0")}`;
          return wK += `.${rK.colourPrimaries.toString().padStart(2,"0")}.${rK.transferCharacteristics.toString().padStart(2,"0")}.${rK.matrixCoefficients.toString().padStart(2,"0")}.${rK.videoFullRangeFlag.toString().padStart(2,"0")}`, wK.endsWith(jK) && (wK = wK.slice(0, -15)), wK
        }
        if ("av1" === wK) {
          if (!QK) {
            const wK = KK.width * KK.height;
            let iK = (0, aK.oc)(vK).level;
            for (const KK of vK)
              if (wK <= KK.maxPictureSize) {
                iK = KK.level;
                break
              } return `av01.0.${iK.toString().padStart(2,"0")}M.08`
          }
          const wK = QK.profile,
            iK = QK.level.toString().padStart(2, "0"),
            XK = QK.tier ? "H" : "M",
            VK = QK.bitDepth.toString().padStart(2, "0"),
            rK = QK.monochrome ? "1" : "0",
            WK = 100 * QK.chromaSubsamplingX + 10 * QK.chromaSubsamplingY + 1 * (QK.chromaSubsamplingX && QK.chromaSubsamplingY ? QK.chromaSamplePosition : 0);
          let UK, sK, jK, RK;
          (0, pK.o)(QK) ? (UK = QK.colourPrimaries, sK = QK.transferCharacteristics, jK = QK.matrixCoefficients, RK = QK.videoFullRangeFlag) : (UK = AK?.primaries ? aK.f[AK.primaries] : 1, sK = AK?.transfer ? aK.u[AK.transfer] : 1, jK = AK?.matrix ? aK.n[AK.matrix] : 1, RK = AK?.fullRange ? 1 : 0);
          let cK = `av01.${wK}.${iK}${XK}.${VK}`;
          return cK += `.${rK}.${WK.toString().padStart(3,"0")}`, cK += `.${UK.toString().padStart(2,"0")}`, cK += `.${sK.toString().padStart(2,"0")}`, cK += `.${jK.toString().padStart(2,"0")}`, cK += `.${RK}`, cK.endsWith(tK) && (cK = cK.slice(0, -17)), cK
        }
        if ("prores" === wK) return WK ?? "apch";
        throw null !== wK && (0, aK.K)(wK), new TypeError(`Unhandled codec '${wK}'.`)
      },
      IK = (KK, wK, iK) => {
        if ("aac" === KK) return wK >= 2 && iK <= 24e3 ? "mp4a.40.29" : iK <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === KK) return "mp3";
        if ("opus" === KK) return "opus";
        if ("vorbis" === KK) return "vorbis";
        if ("flac" === KK) return "flac";
        if ("ac3" === KK) return "ac-3";
        if ("eac3" === KK) return "ec-3";
        if ("dts" === KK) return "dtsc";
        if (XK.includes(KK)) return KK;
        throw new TypeError(`Unhandled codec '${KK}'.`)
      },
      LK = 48e3,
      HK = /^pcm-([usf])(\d+)(be)?$/,
      hK = KK => {
        if ((0, aK.N)(XK.includes(KK)), "ulaw" === KK) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === KK) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const wK = HK.exec(KK);
        let iK;
        (0, aK.N)(wK), iK = "u" === wK[1] ? "unsigned" : "s" === wK[1] ? "signed" : "float";
        return {
          dataType: iK,
          sampleSize: Number(wK[2]) / 8,
          littleEndian: "be" !== wK[3],
          silentValue: "pcm-u8" === KK ? 128 : 0
        }
      },
      NK = KK => KK.startsWith("avc1") || KK.startsWith("avc3") ? "avc" : KK.startsWith("hev1") || KK.startsWith("hvc1") ? "hevc" : "vp8" === KK ? "vp8" : KK.startsWith("vp09") ? "vp9" : KK.startsWith("av01") ? "av1" : RK.includes(KK) ? "prores" : "mp3" === KK || "mp4a.69" === KK || "mp4a.6B" === KK || "mp4a.6b" === KK || "mp4a.40.34" === KK ? "mp3" : KK.startsWith("mp4a.40.") || "mp4a.67" === KK ? "aac" : "opus" === KK || "Opus" === KK ? "opus" : "vorbis" === KK ? "vorbis" : "flac" === KK ? "flac" : "ac-3" === KK || "ac3" === KK ? "ac3" : "ec-3" === KK || "eac3" === KK ? "eac3" : cK.includes(KK) ? "dts" : "ulaw" === KK ? "ulaw" : "alaw" === KK ? "alaw" : HK.test(KK) ? KK : "webvtt" === KK ? "webvtt" : null,
      bK = KK => "avc" === KK ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === KK ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      CK = KK => "aac" === KK ? {
        aac: {
          format: "aac"
        }
      } : "opus" === KK ? {
        opus: {
          format: "opus"
        }
      } : {},
      DK = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...RK],
      JK = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      MK = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      OK = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      dK = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      fK = (KK, wK) => {
        if (!KK) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof KK) throw new TypeError("Video chunk metadata must be an object.");
        if (!KK.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof KK.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof KK.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!DK.some((wK => KK.decoderConfig.codec.startsWith(wK)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(KK.decoderConfig.codedWidth) || KK.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(KK.decoderConfig.codedHeight) || KK.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== KK.decoderConfig.displayAspectWidth && (!Number.isInteger(KK.decoderConfig.displayAspectWidth) || KK.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== KK.decoderConfig.displayAspectHeight && (!Number.isInteger(KK.decoderConfig.displayAspectHeight) || KK.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== KK.decoderConfig.displayAspectWidth !== (void 0 !== KK.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== KK.decoderConfig.description && !(0, aK.Eb)(KK.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== KK.decoderConfig.colorSpace) {
          const {
            colorSpace: wK
          } = KK.decoderConfig;
          if ("object" !== typeof wK) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const iK = Object.keys(aK.f);
          if (null != wK.primaries && !iK.includes(wK.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${iK.join(", ")}.`);
          const pK = Object.keys(aK.u);
          if (null != wK.transfer && !pK.includes(wK.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${pK.join(", ")}.`);
          const AK = Object.keys(aK.n);
          if (null != wK.matrix && !AK.includes(wK.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${AK.join(", ")}.`);
          if (null != wK.fullRange && "boolean" !== typeof wK.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (KK.decoderConfig.codec.startsWith("avc1") || KK.decoderConfig.codec.startsWith("avc3")) {
          if (!JK.test(KK.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (KK.decoderConfig.codec.startsWith("hev1") || KK.decoderConfig.codec.startsWith("hvc1")) {
          if (!MK.test(KK.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (KK.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== KK.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (KK.decoderConfig.codec.startsWith("vp09")) {
          if (!OK.test(KK.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (KK.decoderConfig.codec.startsWith("av01")) {
          if (!dK.test(KK.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (RK.some((wK => KK.decoderConfig.codec.startsWith(wK))) && !RK.some((wK => KK.decoderConfig.codec === wK))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${RK.join(", ")}.`);
        if (null !== wK && NK(KK.decoderConfig.codec) !== wK) throw new TypeError(`Video chunk metadata decoder configuration codec string '${KK.decoderConfig.codec}' does not fit to the track codec '${wK}'.`)
      },
      eK = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      oK = (KK, wK) => {
        if (!KK) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof KK) throw new TypeError("Audio chunk metadata must be an object.");
        if (!KK.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof KK.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof KK.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!eK.some((wK => KK.decoderConfig.codec.startsWith(wK)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(KK.decoderConfig.sampleRate) || KK.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(KK.decoderConfig.numberOfChannels) || KK.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== KK.decoderConfig.description && !(0, aK.Eb)(KK.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (KK.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== KK.decoderConfig.codec && "mp4a.6B" !== KK.decoderConfig.codec && "mp4a.6b" !== KK.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(KK.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (KK.decoderConfig.codec.startsWith("mp3") || KK.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== KK.decoderConfig.codec && "mp4a.69" !== KK.decoderConfig.codec && "mp4a.6B" !== KK.decoderConfig.codec && "mp4a.6b" !== KK.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (KK.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== KK.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (KK.decoderConfig.description && KK.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (KK.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== KK.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!KK.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (KK.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== KK.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const wK = 42;
          if (!KK.decoderConfig.description || KK.decoderConfig.description.byteLength < wK) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (KK.decoderConfig.codec.startsWith("ac-3") || KK.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== KK.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (KK.decoderConfig.codec.startsWith("ec-3") || KK.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== KK.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (KK.decoderConfig.codec.startsWith("dts")) {
          if (!cK.includes(KK.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${cK.join(", ")}.`)
        } else if ((KK.decoderConfig.codec.startsWith("pcm") || KK.decoderConfig.codec.startsWith("ulaw") || KK.decoderConfig.codec.startsWith("alaw")) && !XK.includes(KK.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${XK.join(", ")}).`);
        if (null !== wK && NK(KK.decoderConfig.codec) !== wK) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${KK.decoderConfig.codec}' does not fit to the track codec '${wK}'.`)
      },
      FK = KK => {
        if (!KK) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof KK) throw new TypeError("Subtitle metadata must be an object.");
        if (!KK.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof KK.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof KK.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43409: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      g: () => UK,
      k: () => cK,
      n: () => rK,
      q: () => PK,
      r: () => QK,
      t: () => XK
    });
    var pK = iK(43360),
      aK = iK(43325),
      AK = iK(43413);
    new Map, new Map;
    const XK = KK => {
        if (!KK || "object" !== typeof KK) throw new TypeError("Encoding config must be an object.");
        if (!pK.o.includes(KK.codec)) throw new TypeError(`Invalid video codec '${KK.codec}'. Must be one of: ${pK.o.join(", ")}.`);
        const wK = KK.bitrate;
        if (void 0 === KK.quality && void 0 === wK) throw new TypeError("config.quality must be provided.");
        if (void 0 !== KK.quality && void 0 !== wK) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== KK.quality && !(KK.quality instanceof vK)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== wK && !(wK instanceof vK) && (!Number.isInteger(wK) || wK <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== KK.keyFrameInterval && (!Number.isFinite(KK.keyFrameInterval) || KK.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== KK.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(KK.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== KK.transform) {
          if ("object" !== typeof KK.transform || !KK.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== KK.transform.width && (!Number.isInteger(KK.transform.width) || KK.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== KK.transform.height && (!Number.isInteger(KK.transform.height) || KK.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== KK.transform.fit && !["fill", "contain", "cover"].includes(KK.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== KK.transform.width && void 0 !== KK.transform.height && void 0 === KK.transform.fit && !["fill", "contain", "cover"].includes(KK.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== KK.transform.fit && ["fill", "contain", "cover"].includes(KK.sizeChangeBehavior) && KK.transform.fit !== KK.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== KK.transform.rotate && ![0, 90, 180, 270].includes(KK.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== KK.transform.flip && "boolean" !== typeof KK.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== KK.transform.crop && (0, AK.o)(KK.transform.crop, "config.transform."), void 0 !== KK.transform.process && "function" !== typeof KK.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== KK.transform.frameRate && (!Number.isFinite(KK.transform.frameRate) || KK.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== KK.transform.force && "boolean" !== typeof KK.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== KK.onEncodedPacket && "function" !== typeof KK.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== KK.onEncoderConfig && "function" !== typeof KK.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== KK.onEncodedSample && "function" !== typeof KK.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        VK(KK.codec, KK)
      },
      VK = (KK, wK) => {
        if (!wK || "object" !== typeof wK) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== wK.alpha && !["discard", "keep"].includes(wK.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const iK = wK.bitrateMode;
        if (void 0 !== iK && !["constant", "variable"].includes(iK)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== wK.latencyMode && !["quality", "realtime"].includes(wK.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== wK.fullCodecString && "string" !== typeof wK.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== wK.fullCodecString && (0, pK.L)(wK.fullCodecString) !== KK) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${KK}).`);
        if (void 0 !== wK.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(wK.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== wK.scalabilityMode && "string" !== typeof wK.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== wK.contentHint && "string" !== typeof wK.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      rK = KK => {
        const wK = KK.bitrateMode,
          iK = KK.quality._toVideoRateControl(KK.codec, KK.width, KK.height, wK),
          AK = (wK, iK, aK) => ({
            codec: KK.fullCodecString ?? (0, pK.x)(KK.codec, KK.width, KK.height, aK, "keep" === KK.alpha),
            width: KK.width,
            height: KK.height,
            displayWidth: KK.squarePixelWidth,
            displayHeight: KK.squarePixelHeight,
            bitrate: wK,
            bitrateMode: iK,
            alpha: KK.alpha ?? "discard",
            framerate: KK.framerate,
            latencyMode: KK.latencyMode,
            hardwareAcceleration: KK.hardwareAcceleration,
            scalabilityMode: KK.scalabilityMode,
            contentHint: KK.contentHint,
            ...(0, pK.J)(KK.codec)
          }),
          XK = [];
        return null !== iK.quantizer && XK.push({
          config: AK(void 0, "quantizer", iK.bitrate),
          quantizer: iK.quantizer
        }), "quantizer" !== iK.bitrateMode && XK.push({
          config: AK(iK.bitrate, iK.bitrateMode, iK.bitrate),
          quantizer: null
        }), (0, aK.N)(XK.length > 0), XK
      },
      QK = KK => {
        if (!KK || "object" !== typeof KK) throw new TypeError("Encoding config must be an object.");
        if (!pK.b.includes(KK.codec)) throw new TypeError(`Invalid audio codec '${KK.codec}'. Must be one of: ${pK.b.join(", ")}.`);
        const wK = KK.bitrate;
        if (void 0 === KK.quality && void 0 === wK && !pK.k.includes(KK.codec) && "flac" !== KK.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== KK.quality && void 0 !== wK) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== KK.quality && !(KK.quality instanceof vK)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== wK && !(wK instanceof vK) && (!Number.isInteger(wK) || wK <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== KK.transform) {
          if ("object" !== typeof KK.transform || !KK.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== KK.transform.numberOfChannels && (!Number.isInteger(KK.transform.numberOfChannels) || KK.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== KK.transform.sampleRate && (!Number.isInteger(KK.transform.sampleRate) || KK.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== KK.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(KK.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== KK.transform.process && "function" !== typeof KK.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== KK.onEncodedPacket && "function" !== typeof KK.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== KK.onEncoderConfig && "function" !== typeof KK.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== KK.onEncodedSample && "function" !== typeof KK.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        WK(KK.codec, KK)
      },
      WK = (KK, wK) => {
        if (!wK || "object" !== typeof wK) throw new TypeError("Encoding options must be an object.");
        const iK = wK.bitrateMode;
        if (void 0 !== iK && !["constant", "variable"].includes(iK)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== wK.fullCodecString && "string" !== typeof wK.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== wK.fullCodecString && (0, pK.L)(wK.fullCodecString) !== KK) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${KK}).`)
      },
      UK = KK => {
        const wK = KK.bitrateMode;
        return {
          codec: KK.fullCodecString ?? (0, pK.v)(KK.codec, KK.numberOfChannels, KK.sampleRate),
          numberOfChannels: KK.numberOfChannels,
          sampleRate: KK.sampleRate,
          bitrate: KK.quality?._toAudioBitrate(KK.codec),
          bitrateMode: KK.quality?._bitrateMode ?? wK,
          ...(0, pK.G)(KK.codec)
        }
      };
    class vK {
      constructor(KK) {
        if ("number" !== typeof KK && "string" !== typeof KK || (KK = {
            quality: KK
          }), !KK || "object" !== typeof KK) throw new TypeError("options must be an object.");
        if (void 0 !== KK.bitrateMode && !["constant", "variable"].includes(KK.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in KK) {
          if ("string" === typeof KK.quality ? !(KK.quality in sK) : "number" !== typeof KK.quality || Number.isNaN(KK.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== KK.preferBitrate && "boolean" !== typeof KK.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in KK || "quantizer" in KK) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof KK.quality ? sK[KK.quality] : KK.quality, this._preferBitrate = KK.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== KK.bitrate && (!Number.isInteger(KK.bitrate) || KK.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== KK.quantizer && (!Number.isInteger(KK.quantizer) || KK.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === KK.bitrate && void 0 === KK.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in KK) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = KK.bitrate, this._quantizer = KK.quantizer
        }
        this._bitrateMode = KK.bitrateMode
      }
      _toVideoRateControl(KK, wK, iK, pK) {
        const AK = jK[KK];
        let XK, VK = null,
          rK = this._bitrateMode ?? pK ?? "variable";
        if (void 0 !== this._quantizer) {
          if (AK)
            if (this._quantizer < AK.min || this._quantizer > AK.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${KK}'; must be between ${AK.min} and ${AK.max}.`)
            } else VK = this._quantizer, void 0 === this._bitrate && (rK = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${KK}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && AK && !this._preferBitrate && ((0, aK.N)(void 0 !== this._quality), VK = (0, aK.bb)(Math.round((0, aK.sc)(AK.worst, AK.best, this._quality)), AK.min, AK.max));
        if (void 0 !== this._bitrate) XK = this._bitrate;
        else {
          let pK = this._quality;
          void 0 === pK && ((0, aK.N)(null !== VK && AK), pK = (0, aK.bb)((VK - AK.worst) / (AK.best - AK.worst), 0, 1)), XK = RK(KK, wK, iK, tK(pK))
        }
        return {
          quantizer: VK,
          bitrate: XK,
          bitrateMode: rK
        }
      }
      _toVideoBitrate(KK, wK, iK) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, aK.N)(void 0 !== this._quality), RK(KK, wK, iK, tK(this._quality)))
      }
      _toAudioBitrate(KK) {
        if (pK.k.includes(KK) || "flac" === KK) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const wK = tK(this._quality),
          iK = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [KK];
        if (!iK) throw new Error(`Unhandled codec: ${KK}`);
        let aK = iK * wK;
        if ("aac" === KK) {
          aK = [96e3, 128e3, 16e4, 192e3].reduce(((KK, wK) => Math.abs(wK - aK) < Math.abs(KK - aK) ? wK : KK))
        } else if ("opus" === KK || "vorbis" === KK) aK = Math.max(6e3, aK);
        else if ("mp3" === KK) {
          aK = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((KK, wK) => Math.abs(wK - aK) < Math.abs(KK - aK) ? wK : KK))
        }
        return 1e3 * Math.round(aK / 1e3)
      }
    }
    const sK = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      jK = {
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
      tK = KK => .3 * Math.exp(2.5538 * KK),
      RK = (KK, wK, iK, pK) => {
        const aK = wK * iK,
          AK = 3e6,
          XK = AK * Math.pow(aK / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [KK] * pK;
        return 1e3 * Math.ceil(XK / 1e3)
      },
      cK = (KK, wK) => "avc" === KK ? {
        avc: {
          quantizer: wK
        }
      } : "hevc" === KK ? {
        hevc: {
          quantizer: wK
        }
      } : "vp9" === KK ? {
        vp9: {
          quantizer: wK
        }
      } : "av1" === KK ? {
        av1: {
          quantizer: wK
        }
      } : void(0, aK.N)(!1),
      PK = (KK, wK) => void 0 !== KK ? KK : void 0 !== wK ? wK instanceof vK ? wK : new vK({
        bitrate: wK
      }) : void 0
  },
  43368: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK, aK = iK(43325);
    ! function(KK) {
      KK[KK.Silent = 0] = "Silent", KK[KK.Errors = 1] = "Errors", KK[KK.Warnings = 2] = "Warnings", KK[KK.Info = 3] = "Info"
    }(pK || (pK = {}));
    class AK {
      constructor() {}
      static get level() {
        return AK._level
      }
      static set level(KK) {
        if (KK !== pK.Silent && KK !== pK.Errors && KK !== pK.Warnings && KK !== pK.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        AK._level = KK
      }
      static get _emitter() {
        return AK._emitterInstance ??= new aK.h
      }
      static on(KK, wK, iK) {
        return AK._emitter.on(KK, wK, iK)
      }
      static _error() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        AK._emitter._emit("error", wK), AK._level >= pK.Errors && console.error(...wK)
      }
      static _warn() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        AK._emitter._emit("warn", wK), AK._level >= pK.Warnings && console.warn(...wK)
      }
      static _info() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        AK._emitter._emit("info", wK), AK._level >= pK.Info && console.info(...wK)
      }
    }
    AK._level = pK.Info, AK._emitterInstance = null
  },
  43417: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK,
      i: () => WK,
      k: () => rK,
      m: () => UK,
      q: () => XK
    });
    iK(43344);
    var pK = iK(43360);
    iK(43325), iK(43378);
    var aK = iK(43402);
    iK(43413), iK(43409);
    iK(43366), iK(43368), "function" === typeof SuppressedError && SuppressedError;
    class AK {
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
      async _flushAndClose(KK) {}
      close() {
        if (this._closingPromise) return;
        const KK = this._connectedTrack;
        if (!KK) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === KK.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== KK.output.state && "finalized" !== KK.output.state && KK.output._muxer.onTrackClose(KK)
        })()
      }
      async _flushOrWaitForOngoingClose(KK) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(KK), this._closed = !0
        })()
      }
    }
    class XK extends AK {
      constructor(KK) {
        if (super(), !pK.o.includes(KK)) throw new TypeError(`Invalid video codec '${KK}'. Must be one of: ${pK.o.join(", ")}.`);
        this._codec = KK
      }
    }
    const VK = (KK, wK) => {
      if (KK.metadata.hasOnlyKeyPackets && "key" !== wK.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class rK extends XK {
      constructor(KK) {
        super(KK)
      }
      add(KK, wK) {
        if (!(KK instanceof aK.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (KK.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== wK && (!wK || "object" !== typeof wK)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), VK(this._connectedTrack, KK), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, KK, wK)
      }
    }
    class QK extends AK {
      constructor(KK) {
        if (super(), !pK.b.includes(KK)) throw new TypeError(`Invalid audio codec '${KK}'. Must be one of: ${pK.b.join(", ")}.`);
        this._codec = KK
      }
    }
    class WK extends QK {
      constructor(KK) {
        super(KK)
      }
      add(KK, wK) {
        if (!(KK instanceof aK.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (KK.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== wK && (!wK || "object" !== typeof wK)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, KK, wK)
      }
    }
    class UK extends AK {
      constructor(KK) {
        if (super(), !pK.l.includes(KK)) throw new TypeError(`Invalid subtitle codec '${KK}'. Must be one of: ${pK.l.join(", ")}.`);
        this._codec = KK
      }
    }
  },
  43332: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => rK,
      e: () => aK,
      i: () => VK,
      m: () => XK,
      n: () => QK
    });
    var pK = iK(43325);
    class aK {
      constructor(KK, wK) {
        if (this.data = KK, this.mimeType = wK, !(KK instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof wK) throw new TypeError("mimeType must be a string.")
      }
    }
    class AK {
      constructor(KK, wK, iK, pK) {
        if (this.data = KK, this.mimeType = wK, this.name = iK, this.description = pK, !(KK instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== wK && "string" !== typeof wK) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== iK && "string" !== typeof iK) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== pK && "string" !== typeof pK) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const XK = KK => {
        if (!KK || "object" !== typeof KK) throw new TypeError("tags must be an object.");
        if (void 0 !== KK.title && "string" !== typeof KK.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== KK.description && "string" !== typeof KK.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== KK.artist && "string" !== typeof KK.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== KK.album && "string" !== typeof KK.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== KK.albumArtist && "string" !== typeof KK.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== KK.trackNumber && (!Number.isInteger(KK.trackNumber) || KK.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== KK.tracksTotal && (!Number.isInteger(KK.tracksTotal) || KK.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== KK.discNumber && (!Number.isInteger(KK.discNumber) || KK.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== KK.discsTotal && (!Number.isInteger(KK.discsTotal) || KK.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== KK.genre && "string" !== typeof KK.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== KK.date && (!(KK.date instanceof Date) || Number.isNaN(KK.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== KK.beatsPerMinute && (!Number.isInteger(KK.beatsPerMinute) || KK.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== KK.lyrics && "string" !== typeof KK.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== KK.images) {
          if (!Array.isArray(KK.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const wK of KK.images) {
            if (!wK || "object" !== typeof wK) throw new TypeError("Each image in tags.images must be an object.");
            if (!(wK.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof wK.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(wK.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== KK.comment && "string" !== typeof KK.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== KK.raw) {
          if (!KK.raw || "object" !== typeof KK.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const wK of Object.values(KK.raw))
            if (null !== wK && "string" !== typeof wK && (!Array.isArray(wK) || !wK.every((KK => "string" === typeof KK))) && !(wK instanceof Uint8Array) && !(wK instanceof aK) && !(wK instanceof AK) && !(0, pK._b)(wK)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      VK = KK => void 0 === KK.title && void 0 === KK.description && void 0 === KK.artist && void 0 === KK.album && void 0 === KK.albumArtist && void 0 === KK.trackNumber && void 0 === KK.tracksTotal && void 0 === KK.discNumber && void 0 === KK.discsTotal && void 0 === KK.genre && void 0 === KK.beatsPerMinute && void 0 === KK.date && void 0 === KK.lyrics && (!KK.images || 0 === KK.images.length) && void 0 === KK.comment && (void 0 === KK.raw || 0 === Object.keys(KK.raw).length),
      rK = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      QK = KK => {
        if (!KK || "object" !== typeof KK) throw new TypeError("disposition must be an object.");
        if (void 0 !== KK.default && "boolean" !== typeof KK.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== KK.primary && "boolean" !== typeof KK.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== KK.forced && "boolean" !== typeof KK.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== KK.original && "boolean" !== typeof KK.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== KK.commentary && "boolean" !== typeof KK.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== KK.hearingImpaired && "boolean" !== typeof KK.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== KK.visuallyImpaired && "boolean" !== typeof KK.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43325: (KK, wK, iK) => {
    function pK(KK) {
      if (!KK) throw new Error("Assertion failed.")
    }
    iK.d(wK, {
      Bb: () => Yw,
      C: () => kK,
      Cc: () => jK,
      Dc: () => XK,
      Dd: () => qK,
      E: () => Nw,
      Eb: () => OK,
      Fc: () => Iw,
      Gb: () => vw,
      I: () => hw,
      Jc: () => ww,
      K: () => xK,
      Kb: () => jw,
      Kc: () => FK,
      Lc: () => uK,
      Mb: () => Ww,
      Mc: () => YK,
      N: () => pK,
      Nc: () => eK,
      Ob: () => pw,
      Qc: () => UK,
      R: () => oK,
      Rb: () => bK,
      T: () => qw,
      Uc: () => nK,
      Vb: () => PK,
      Vc: () => lK,
      Wc: () => sK,
      X: () => fK,
      Yc: () => ow,
      Zb: () => Lw,
      _: () => rK,
      _b: () => zw,
      ad: () => SK,
      bb: () => TK,
      bc: () => Rw,
      c: () => dK,
      cc: () => cK,
      cd: () => mK,
      ec: () => rw,
      ed: () => zK,
      f: () => CK,
      fb: () => Fw,
      g: () => Xw,
      gb: () => Pw,
      gd: () => bw,
      h: () => yw,
      ic: () => Hw,
      jd: () => hK,
      kb: () => MK,
      l: () => VK,
      lc: () => uw,
      ld: () => NK,
      n: () => JK,
      nb: () => tK,
      ob: () => Aw,
      oc: () => RK,
      pb: () => QK,
      pd: () => xw,
      qd: () => IK,
      r: () => AK,
      s: () => aw,
      sc: () => GK,
      sd: () => gK,
      tb: () => ZK,
      u: () => DK,
      ud: () => gw,
      wb: () => BK,
      wc: () => sw,
      xb: () => yK,
      xd: () => Cw,
      y: () => HK,
      yb: () => Kw,
      zc: () => EK,
      zd: () => Zw
    });
    const aK = Math.PI / 180,
      AK = 180 / Math.PI,
      XK = KK => {
        const wK = (KK % 360 + 360) % 360;
        if (0 === wK || 90 === wK || 180 === wK || 270 === wK) return wK;
        throw new Error(`Invalid rotation ${KK}.`)
      },
      VK = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      rK = (KK, wK, iK) => {
        const [pK, aK, , AK, XK] = KK, VK = Math.abs(pK) * wK + Math.abs(AK) * iK, rK = Math.abs(aK) * wK + Math.abs(XK) * iK;
        return jK(jK(vK(-wK / 2, -iK / 2), KK), vK(VK / 2, rK / 2))
      },
      QK = KK => {
        const [wK, iK] = KK, pK = Math.atan2(iK, WK(KK) ? -wK : wK);
        return XK(lK(pK * AK, 90))
      },
      WK = KK => {
        const [wK, iK, , pK, aK] = KK;
        return wK * aK - iK * pK < 0
      },
      UK = KK => {
        const wK = KK * aK,
          iK = Math.round(Math.cos(wK)),
          pK = Math.round(Math.sin(wK));
        return [iK, pK, 0, -pK, iK, 0, 0, 0, 1]
      },
      vK = (KK, wK) => [1, 0, 0, 0, 1, 0, KK, wK, 1],
      sK = (KK, wK) => [KK, 0, 0, 0, wK, 0, 0, 0, 1],
      jK = (KK, wK) => {
        const iK = new Array(9);
        for (let pK = 0; pK < 3; pK++)
          for (let aK = 0; aK < 3; aK++) iK[3 * pK + aK] = KK[3 * pK] * wK[aK] + KK[3 * pK + 1] * wK[3 + aK] + KK[3 * pK + 2] * wK[6 + aK];
        return iK
      },
      tK = (KK, wK, iK, pK) => ({
        rotation: XK(KK + (wK ? -iK : iK)),
        flip: wK !== pK
      }),
      RK = KK => KK && KK[KK.length - 1],
      cK = KK => KK >= 0 && KK < 2 ** 32,
      PK = KK => KK >= -(2 ** 31) && KK < 2 ** 31,
      uK = KK => {
        let wK = 0;
        for (; 0 === KK.readBits(1) && wK < 32;) wK++;
        if (wK >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << wK) - 1 + KK.readBits(wK)
      },
      YK = KK => {
        const wK = uK(KK);
        return 0 === (1 & wK) ? -(wK >> 1) : wK + 1 >> 1
      },
      qK = (KK, wK, iK, pK) => {
        for (let aK = wK; aK < iK; aK++) {
          const wK = Math.floor(aK / 8);
          let AK = KK[wK];
          const XK = 7 - (7 & aK);
          AK &= ~(1 << XK), AK |= (pK & 1 << iK - aK - 1) >> iK - aK - 1 << XK, KK[wK] = AK
        }
      },
      gK = KK => KK.constructor === Uint8Array ? KK : ArrayBuffer.isView(KK) ? new Uint8Array(KK.buffer, KK.byteOffset, KK.byteLength) : new Uint8Array(KK),
      IK = KK => KK.constructor === DataView ? KK : ArrayBuffer.isView(KK) ? new DataView(KK.buffer, KK.byteOffset, KK.byteLength) : new DataView(KK),
      LK = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const wK = new Uint8Array(3 * KK.length);
          let iK = 0;
          for (let pK = 0; pK < KK.length; pK++) {
            let aK = KK.charCodeAt(pK);
            if (aK < 128) wK[iK++] = aK;
            else if (aK < 2048) wK[iK++] = 192 | aK >> 6, wK[iK++] = 128 | 63 & aK;
            else if (aK < 55296 || aK > 57343) wK[iK++] = 224 | aK >> 12, wK[iK++] = 128 | aK >> 6 & 63, wK[iK++] = 128 | 63 & aK;
            else {
              const AK = pK + 1 < KK.length ? KK.charCodeAt(pK + 1) : 0;
              aK < 56320 && AK >= 56320 && AK <= 57343 ? (aK = 65536 + (aK - 55296 << 10) + (AK - 56320), pK++, wK[iK++] = 240 | aK >> 18, wK[iK++] = 128 | aK >> 12 & 63, wK[iK++] = 128 | aK >> 6 & 63, wK[iK++] = 128 | 63 & aK) : (wK[iK++] = 239, wK[iK++] = 191, wK[iK++] = 189)
            }
          }
          return wK.slice(0, iK)
        }
      },
      HK = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const wK = KK.trim().toLowerCase();
          if ("utf-8" === wK || "utf8" === wK || "unicode-1-1-utf-8" === wK) this.encoding = "utf-8";
          else if ("utf-16le" === wK || "utf-16" === wK) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== wK) throw new RangeError(`The encoding label provided ('${KK}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(KK) {
          const wK = KK ? gK(KK) : new Uint8Array(0),
            iK = [];
          if ("utf-8" === this.encoding) {
            let KK = wK.length >= 3 && 239 === wK[0] && 187 === wK[1] && 191 === wK[2] ? 3 : 0;
            for (; KK < wK.length;) {
              const pK = wK[KK];
              if (pK < 128) {
                iK.push(pK), KK++;
                continue
              }
              let aK, AK;
              if (pK >= 194 && pK < 224) aK = 1, AK = 31 & pK;
              else if (pK >= 224 && pK < 240) aK = 2, AK = 15 & pK;
              else {
                if (!(pK >= 240 && pK < 245)) {
                  iK.push(65533), KK++;
                  continue
                }
                aK = 3, AK = 7 & pK
              }
              let XK = 224 === pK ? 160 : 240 === pK ? 144 : 128,
                VK = 237 === pK ? 159 : 244 === pK ? 143 : 191,
                rK = 1;
              for (; rK <= aK; rK++) {
                const iK = KK + rK < wK.length ? wK[KK + rK] : 0;
                if (iK < XK || iK > VK) break;
                AK = AK << 6 | 63 & iK, XK = 128, VK = 191
              }
              KK += rK, rK <= aK ? iK.push(65533) : AK >= 65536 ? (AK -= 65536, iK.push(55296 | AK >> 10, 56320 | 1023 & AK)) : iK.push(AK)
            }
          } else {
            const KK = "utf-16le" === this.encoding,
              pK = KK ? 255 : 254,
              aK = KK ? 254 : 255;
            let AK = wK.length >= 2 && wK[0] === pK && wK[1] === aK ? 2 : 0;
            for (; AK + 1 < wK.length;) {
              const pK = KK ? wK[AK] | wK[AK + 1] << 8 : wK[AK] << 8 | wK[AK + 1];
              if (AK += 2, pK >= 55296 && pK <= 56319) {
                const aK = AK + 1 < wK.length ? KK ? wK[AK] | wK[AK + 1] << 8 : wK[AK] << 8 | wK[AK + 1] : -1;
                aK >= 56320 && aK <= 57343 ? (iK.push(pK, aK), AK += 2) : iK.push(65533)
              } else pK >= 56320 && pK <= 57343 ? iK.push(65533) : iK.push(pK)
            }
            AK < wK.length && iK.push(65533)
          }
          let pK = "";
          for (let aK = 0; aK < iK.length; aK += 8192) pK += String.fromCharCode(...iK.slice(aK, aK + 8192));
          return pK
        }
      },
      hK = new HK,
      NK = new LK,
      bK = KK => {
        for (let wK = 0; wK < KK.length; wK++) {
          if (KK.charCodeAt(wK) > 255) return !1
        }
        return !0
      },
      CK = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      DK = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      JK = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      MK = KK => !KK || null == KK.primaries && null == KK.transfer && null == KK.matrix && null == KK.fullRange,
      OK = KK => KK instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && KK instanceof SharedArrayBuffer || ArrayBuffer.isView(KK);
    class dK {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let KK;
        const wK = new Promise((wK => {
            let iK = !1;
            KK = () => {
              iK || (wK(), this.pending--, iK = !0)
            }
          })),
          iK = this.currentPromise;
        return this.currentPromise = wK, this.pending++, await iK, KK
      }
    }
    const fK = KK => [...KK].map((KK => KK.toString(16).padStart(2, "0"))).join(""),
      eK = KK => (KK = (KK = (KK = (KK = (KK = KK >> 1 & 1431655765 | (1431655765 & KK) << 1) >> 2 & 858993459 | (858993459 & KK) << 2) >> 4 & 252645135 | (252645135 & KK) << 4) >> 8 & 16711935 | (16711935 & KK) << 8) >> 16 & 65535 | (65535 & KK) << 16) >>> 0,
      oK = (KK, wK, iK) => {
        let pK = 0,
          aK = KK.length - 1,
          AK = -1;
        for (; pK <= aK;) {
          const XK = pK + (aK - pK + 1) / 2 | 0;
          iK(KK[XK]) <= wK ? (AK = XK, pK = XK + 1) : aK = XK - 1
        }
        return AK
      },
      FK = () => {
        let KK, wK;
        return {
          promise: new Promise(((iK, pK) => {
            KK = iK, wK = pK
          })),
          resolve: KK,
          reject: wK
        }
      },
      ZK = (KK, wK) => {
        for (let iK = KK.length - 1; iK >= 0; iK--)
          if (wK(KK[iK])) return iK;
        return -1
      },
      xK = KK => {
        throw new Error(`Unexpected value: ${KK}`)
      },
      yK = (KK, wK, iK) => {
        const pK = KK.getUint8(wK),
          aK = KK.getUint8(wK + 1),
          AK = KK.getUint8(wK + 2);
        return iK ? pK | aK << 8 | AK << 16 : pK << 16 | aK << 8 | AK
      },
      zK = (KK, wK, iK, pK) => {
        iK >>>= 0, iK &= 16777215, pK ? (KK.setUint8(wK, 255 & iK), KK.setUint8(wK + 1, iK >>> 8 & 255), KK.setUint8(wK + 2, iK >>> 16 & 255)) : (KK.setUint8(wK, iK >>> 16 & 255), KK.setUint8(wK + 1, iK >>> 8 & 255), KK.setUint8(wK + 2, 255 & iK))
      },
      SK = (KK, wK, iK, pK) => {
        (iK = TK(iK, -8388608, 8388607)) < 0 && (iK = iK + 16777216 & 16777215), zK(KK, wK, iK, pK)
      },
      mK = (KK, wK, iK, pK) => {
        pK ? (KK.setUint32(wK + 0, iK, !0), KK.setInt32(wK + 4, Math.floor(iK / 2 ** 32), !0)) : (KK.setInt32(wK + 0, Math.floor(iK / 2 ** 32), !0), KK.setUint32(wK + 4, iK, !0))
      },
      TK = (KK, wK, iK) => Math.max(wK, Math.min(iK, KK)),
      GK = (KK, wK, iK) => KK + (wK - KK) * iK,
      EK = (KK, wK) => KK - Math.floor(KK / wK) * wK,
      kK = "und",
      lK = (KK, wK) => Math.round(KK / wK) * wK,
      nK = (KK, wK) => Math.round(KK * wK) / wK,
      BK = (KK, wK) => Math.floor(KK * wK) / wK,
      Kw = KK => {
        let wK = 0;
        for (; KK;) wK++, KK >>= 1;
        return wK
      },
      ww = KK => {
        let wK = 0;
        for (; 0 !== KK;) KK &= KK - 1, wK++;
        return wK
      },
      iw = /^[a-z]{3}$/,
      pw = KK => iw.test(KK),
      aw = 1e6 * (1 + Number.EPSILON),
      Aw = (KK, wK) => {
        const iK = KK < 0 ? -1 : 1;
        let pK = 0,
          aK = 1,
          AK = 1,
          XK = 0,
          VK = KK = Math.abs(KK);
        for (;;) {
          const KK = Math.floor(VK),
            rK = KK * AK + pK,
            QK = KK * XK + aK;
          if (QK > wK) return {
            num: iK * AK,
            den: XK
          };
          if (pK = AK, aK = XK, AK = rK, XK = QK, VK = 1 / (VK - KK), !isFinite(VK)) break
        }
        return {
          num: iK * AK,
          den: XK
        }
      };
    class Xw {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(KK) {
        return this.currentPromise = this.currentPromise.then(KK)
      }
    }
    let Vw = null;
    const rw = () => null !== Vw ? Vw : Vw = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Qw = null;
    const Ww = () => null !== Qw ? Qw : Qw = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Uw = null;
    const vw = () => null !== Uw ? Uw : Uw = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const sw = KK => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${KK} is not available in this environment.` : `${KK} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      jw = KK => KK instanceof DOMException && "QuotaExceededError" === KK.name && /reclaimed/i.test(KK.message),
      tw = (async () => {})().constructor,
      Rw = KK => KK instanceof tw || KK instanceof Promise || "function" === typeof KK?.then,
      Pw = (KK, wK) => -1 !== KK ? KK : wK,
      uw = function*(KK) {
        for (const wK in KK) {
          const iK = KK[wK];
          void 0 !== iK && (yield {
            key: wK,
            value: iK
          })
        }
      },
      Yw = KK => {
        switch (KK.toLowerCase()) {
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
      qw = KK => {
        let wK = "";
        for (let iK = 0; iK < KK.length; iK++) wK += String.fromCharCode(KK[iK]);
        return btoa(wK)
      },
      gw = (KK, wK) => {
        if (KK.length !== wK.length) return !1;
        for (let iK = 0; iK < KK.length; iK++)
          if (KK[iK] !== wK[iK]) return !1;
        return !0
      },
      Iw = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Lw = KK => "number" === typeof KK && !Number.isNaN(KK),
      Hw = (KK, wK) => {
        if (wK.includes("://")) return wK;
        if (KK.includes("://")) {
          const wK = KK.indexOf("?"); - 1 !== wK && (KK = KK.slice(0, wK))
        }
        let iK;
        if (wK.startsWith("/")) {
          const pK = KK.indexOf("://");
          if (-1 === pK) iK = wK;
          else {
            const aK = KK.indexOf("/", pK + 3);
            iK = -1 === aK ? KK + wK : KK.slice(0, aK) + wK
          }
        } else {
          const pK = KK.lastIndexOf("/");
          iK = -1 === pK ? wK : KK.slice(0, pK + 1) + wK
        }
        let pK = "";
        const aK = iK.indexOf("://");
        if (-1 !== aK) {
          const KK = iK.indexOf("/", aK + 3); - 1 !== KK && (pK = iK.slice(0, KK), iK = iK.slice(KK))
        }
        const AK = iK.split("/"),
          XK = [];
        for (const VK of AK) ".." === VK ? XK.pop() : "." !== VK && XK.push(VK);
        return pK + XK.join("/")
      },
      hw = (KK, wK) => {
        let iK = -1,
          pK = 1 / 0;
        for (let aK = 0; aK < KK.length; aK++) {
          const AK = wK(KK[aK]);
          AK < pK && (pK = AK, iK = aK)
        }
        return iK
      },
      Nw = (KK, wK) => {
        let iK = -1,
          pK = -1 / 0;
        for (let aK = 0; aK < KK.length; aK++) {
          const AK = wK(KK[aK]);
          AK > pK && (pK = AK, iK = aK)
        }
        return iK
      },
      bw = KK => {
        pK(Number.isInteger(KK.num)), pK(Number.isInteger(KK.den)), pK(0 !== KK.den);
        let wK = Math.abs(KK.num),
          iK = Math.abs(KK.den);
        for (; 0 !== iK;) {
          const KK = wK % iK;
          wK = iK, iK = KK
        }
        const aK = wK || 1;
        return {
          num: KK.num / aK,
          den: KK.den / aK
        }
      },
      Cw = (KK, wK) => {
        if ("object" !== typeof KK || !KK) throw new TypeError(`${wK} must be an object.`);
        if (!Number.isInteger(KK.left) || KK.left < 0) throw new TypeError(`${wK}.left must be a non-negative integer.`);
        if (!Number.isInteger(KK.top) || KK.top < 0) throw new TypeError(`${wK}.top must be a non-negative integer.`);
        if (!Number.isInteger(KK.width) || KK.width < 0) throw new TypeError(`${wK}.width must be a non-negative integer.`);
        if (!Number.isInteger(KK.height) || KK.height < 0) throw new TypeError(`${wK}.height must be a non-negative integer.`)
      };
    let Dw, Jw = 1;
    const Mw = new Map,
      Ow = new Map,
      dw = () => "undefined" === typeof window,
      fw = () => {
        const KK = new Map,
          wK = new Map;
        self.onmessage = iK => {
          const pK = iK.data;
          switch (pK.type) {
            case "set-timeout": {
              const wK = setTimeout((() => {
                KK.delete(pK.timerId), self.postMessage({
                  type: "fire",
                  timerId: pK.timerId
                })
              }), pK.delay);
              KK.set(pK.timerId, wK)
            }
            break;
            case "set-interval": {
              const KK = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: pK.timerId
                })
              }), pK.delay);
              wK.set(pK.timerId, KK)
            }
            break;
            case "clear-timeout": {
              const wK = KK.get(pK.timerId);
              void 0 !== wK && (clearTimeout(wK), KK.delete(pK.timerId))
            }
            break;
            case "clear-interval": {
              const KK = wK.get(pK.timerId);
              void 0 !== KK && (clearInterval(KK), wK.delete(pK.timerId))
            }
          }
        }
      },
      ew = () => {
        if (Dw) return Dw;
        const KK = `(${fw.toString()})();`,
          wK = URL.createObjectURL(new Blob([KK], {
            type: "text/javascript"
          }));
        return Dw = new Worker(wK), URL.revokeObjectURL(wK), Dw.onmessage = KK => {
          const wK = KK.data,
            iK = Mw.get(wK.timerId);
          if (iK) return Mw.delete(wK.timerId), void iK();
          const pK = Ow.get(wK.timerId);
          pK && pK()
        }, Dw
      },
      ow = (KK, wK) => {
        if (dw()) return {
          id: setInterval(KK, wK)
        };
        const iK = Jw++;
        return Ow.set(iK, (() => {
          KK()
        })), ew().postMessage({
          type: "set-interval",
          timerId: iK,
          delay: wK
        }), {
          id: iK
        }
      },
      Fw = KK => {
        dw() ? clearInterval(KK.id) : (pK("number" === typeof KK.id), Ow.delete(KK.id), ew().postMessage({
          type: "clear-interval",
          timerId: KK.id
        }))
      },
      Zw = KK => new Promise((wK => setTimeout(wK, KK))),
      xw = KK => Array.isArray(KK) ? KK : [KK];
    class yw {
      constructor() {
        this._listeners = new Map
      }
      on(KK, wK, iK) {
        this._listeners.has(KK) || this._listeners.set(KK, new Set);
        const pK = {
          fn: wK,
          once: iK?.once ?? !1
        };
        return this._listeners.get(KK).add(pK), () => {
          this._listeners.get(KK)?.delete(pK)
        }
      }
      _emit() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        const [pK, aK] = wK, AK = this._listeners.get(pK);
        if (AK)
          for (const VK of AK) {
            try {
              VK.fn(aK)
            } catch (XK) {
              console.error(XK)
            }
            VK.once && AK.delete(VK)
          }
      }
    }
    const zw = KK => null !== KK && "object" === typeof KK && Object.getPrototypeOf(KK) === Object.prototype && Object.values(KK).every((KK => "string" === typeof KK))
  },
  43335: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => Fi,
      e: () => Zi,
      i: () => oi,
      j: () => fi,
      l: () => yi
    });
    var pK = iK(43344),
      aK = iK(43360);
    var AK;
    ! function(KK) {
      KK[KK.FrameCount = 1] = "FrameCount", KK[KK.FileSize = 2] = "FileSize", KK[KK.Toc = 4] = "Toc"
    }(AK || (AK = {}));
    var XK = iK(43368),
      VK = iK(43325);
    class rK {
      constructor(KK, wK, iK, pK, aK) {
        this.bytes = KK, this.view = wK, this.offset = iK, this.start = pK, this.end = aK, this.bufferPos = pK - iK
      }
      static tempFromBytes(KK) {
        return new rK(KK, (0, VK.qd)(KK), 0, 0, KK.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(KK) {
        this.bufferPos = KK - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(KK) {
        this.bufferPos += KK
      }
      slice(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - KK;
        if (KK < this.start || KK + wK > this.end) throw new RangeError("Slicing outside of original slice.");
        return new rK(this.bytes, this.view, this.offset, KK, KK + wK)
      }
    }
    const QK = (KK, wK) => {
        if (KK.filePos < KK.start || KK.filePos + wK > KK.end) throw new RangeError(`Tried reading [${KK.filePos}, ${KK.filePos+wK}), but slice is [${KK.start}, ${KK.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      WK = (KK, wK) => {
        QK(KK, wK);
        const iK = KK.bytes.subarray(KK.bufferPos, KK.bufferPos + wK);
        return KK.bufferPos += wK, iK
      };
    var UK, vK;
    ! function(KK) {
      KK[KK.Unsynchronisation = 128] = "Unsynchronisation", KK[KK.ExtendedHeader = 64] = "ExtendedHeader", KK[KK.ExperimentalIndicator = 32] = "ExperimentalIndicator", KK[KK.Footer = 16] = "Footer"
    }(UK || (UK = {})),
    function(KK) {
      KK[KK.ISO_8859_1 = 0] = "ISO_8859_1", KK[KK.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", KK[KK.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", KK[KK.UTF_8 = 3] = "UTF_8"
    }(vK || (vK = {}));
    var sK = iK(43332);
    class jK {
      constructor(KK) {
        this.mutex = new VK.c, this.trackTimestampInfo = new WeakMap, this.output = KK
      }
      onTrackClose(KK) {}
      validateTimestamp(KK, wK, iK) {
        let pK = this.trackTimestampInfo.get(KK);
        if (pK) {
          if (iK && (pK.maxTimestampBeforeLastKeyPacket = pK.maxTimestamp), null !== pK.maxTimestampBeforeLastKeyPacket && wK < pK.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${wK}s, but largest timestamp is ${pK.maxTimestampBeforeLastKeyPacket}s.`);
          pK.maxTimestamp = Math.max(pK.maxTimestamp, wK)
        } else {
          if (!iK) throw new Error("First packet must be a key packet.");
          pK = {
            maxTimestamp: wK,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(KK, pK)
        }
      }
    }
    var tK = iK(43366),
      RK = iK(43351);
    var cK = iK(43378),
      PK = iK(43370);
    class uK {
      constructor(KK) {
        this.writer = KK, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(KK) {
        this.helperView.setUint32(0, KK, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(KK) {
        this.helperView.setUint32(0, Math.floor(KK / 2 ** 32), !1), this.helperView.setUint32(4, KK, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(KK) {
        for (let wK = 0; wK < KK.length; wK++) this.helperView.setUint8(wK % 8, KK.charCodeAt(wK)), wK % 8 === 7 && this.writer.write(this.helper);
        KK.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, KK.length % 8))
      }
      writeBox(KK) {
        if (this.offsets.set(KK, this.writer.getPos()), KK.contents && !KK.children) this.writeBoxHeader(KK, KK.size ?? KK.contents.byteLength + 8), this.writer.write(KK.contents);
        else {
          const wK = this.writer.getPos();
          if (this.writeBoxHeader(KK, 0), KK.contents && this.writer.write(KK.contents), KK.children)
            for (const aK of KK.children) aK && this.writeBox(aK);
          const iK = this.writer.getPos(),
            pK = KK.size ?? iK - wK;
          this.writer.seek(wK), this.writeBoxHeader(KK, pK), this.writer.seek(iK)
        }
      }
      writeBoxHeader(KK, wK) {
        this.writeU32(KK.largeSize ? 1 : wK), this.writeAscii(KK.type), KK.largeSize && this.writeU64(wK)
      }
      measureBoxHeader(KK) {
        return 8 + (KK.largeSize ? 8 : 0)
      }
      patchBox(KK) {
        const wK = this.offsets.get(KK);
        (0, VK.N)(void 0 !== wK);
        const iK = this.writer.getPos();
        this.writer.seek(wK), this.writeBox(KK), this.writer.seek(iK)
      }
      measureBox(KK) {
        if (KK.contents && !KK.children) {
          return this.measureBoxHeader(KK) + KK.contents.byteLength
        } {
          let wK = this.measureBoxHeader(KK);
          if (KK.contents && (wK += KK.contents.byteLength), KK.children)
            for (const iK of KK.children) iK && (wK += this.measureBox(iK));
          return wK
        }
      }
    }
    const YK = new Uint8Array(8),
      qK = new DataView(YK.buffer),
      gK = KK => [(KK % 256 + 256) % 256],
      IK = KK => (qK.setUint16(0, KK, !1), [YK[0], YK[1]]),
      LK = KK => (qK.setInt16(0, KK, !1), [YK[0], YK[1]]),
      HK = KK => (qK.setUint32(0, KK, !1), [YK[1], YK[2], YK[3]]),
      hK = KK => (qK.setUint32(0, KK, !1), [YK[0], YK[1], YK[2], YK[3]]),
      NK = KK => (qK.setInt32(0, KK, !1), [YK[0], YK[1], YK[2], YK[3]]),
      bK = KK => (qK.setUint32(0, Math.floor(KK / 2 ** 32), !1), qK.setUint32(4, KK, !1), [YK[0], YK[1], YK[2], YK[3], YK[4], YK[5], YK[6], YK[7]]),
      CK = KK => (qK.setInt32(0, Math.floor(KK / 2 ** 32), !1), qK.setUint32(4, KK, !1), [YK[0], YK[1], YK[2], YK[3], YK[4], YK[5], YK[6], YK[7]]),
      DK = KK => (qK.setInt16(0, 256 * KK, !1), [YK[0], YK[1]]),
      JK = KK => (qK.setInt32(0, 65536 * KK, !1), [YK[0], YK[1], YK[2], YK[3]]),
      MK = KK => (qK.setInt32(0, 2 ** 30 * KK, !1), [YK[0], YK[1], YK[2], YK[3]]),
      OK = (KK, wK) => {
        const iK = [];
        let pK = KK;
        do {
          let KK = 127 & pK;
          pK >>= 7, iK.length > 0 && (KK |= 128), iK.push(KK), void 0 !== wK && wK--
        } while (pK > 0 || wK);
        return iK.reverse()
      },
      dK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iK = Array(KK.length).fill(null).map(((wK, iK) => KK.charCodeAt(iK)));
        return wK && iK.push(0), iK
      },
      fK = KK => [JK(KK[0]), JK(KK[1]), MK(KK[2]), JK(KK[3]), JK(KK[4]), MK(KK[5]), JK(KK[6]), JK(KK[7]), MK(KK[8])],
      eK = (KK, wK, iK) => ({
        type: KK,
        contents: wK && new Uint8Array(wK.flat(10)),
        children: iK
      }),
      oK = (KK, wK, iK, pK, aK) => eK(KK, [gK(wK), HK(iK), pK ?? []], aK),
      FK = () => eK("styp", [dK("iso5"), hK(0), dK("iso5"), dK("iso6"), dK("mp41"), dK("cmfc"), dK("dash")]),
      ZK = (KK, wK) => {
        const iK = Math.max(0, KK.minWrittenTimestamp);
        let pK = Math.max(0, KK.maxWrittenEndTimestamp - iK);
        return Number.isFinite(pK) || (pK = 0), oK("sidx", 1, 0, [hK(1), hK(vi), bK(ji(iK, vi)), bK(0), IK(0), IK(1), hK(2147483647 & wK), hK(ji(pK, vi)), hK(0)])
      },
      xK = KK => ({
        type: "mdat",
        largeSize: KK
      }),
      yK = KK => eK("moov", void 0, [zK(KK.creationTime, KK.trackDatas), ...KK.trackDatas.map((wK => SK(wK, KK.creationTime))), KK.isFragmented ? Jw(KK.trackDatas) : null, Tw(KK)]),
      zK = (KK, wK) => {
        const iK = Math.max(0, ...wK.map((KK => Math.max(0, ji(ti(KK), vi) + ji(KK.startTimestampOffset ?? 0, vi))))),
          pK = Math.max(0, ...wK.map((KK => KK.track.id))) + 1,
          aK = !(0, VK.cc)(KK) || !(0, VK.cc)(iK),
          AK = aK ? bK : hK;
        return oK("mvhd", +aK, 0, [AK(KK), AK(KK), hK(vi), AK(iK), JK(1), DK(1), Array(10).fill(0), fK(VK.l), Array(24).fill(0), hK(pK)])
      },
      SK = (KK, wK) => {
        const iK = si(KK),
          pK = null !== KK.startTimestampOffset && 0 !== KK.startTimestampOffset;
        return eK("trak", void 0, [mK(KK, wK), pK ? TK(KK) : null, GK(KK, wK), void 0 !== iK.name ? eK("udta", void 0, [eK("name", [...VK.ld.encode(iK.name)])]) : null])
      },
      mK = (KK, wK) => {
        const iK = Math.max(0, ji(ti(KK), vi) + ji(KK.startTimestampOffset ?? 0, vi)),
          pK = !(0, VK.cc)(wK) || !(0, VK.cc)(iK),
          aK = pK ? bK : hK;
        let AK;
        if ("video" === KK.type && KK.track.metadata.transformationMatrix) AK = KK.track.metadata.transformationMatrix;
        else if ("video" === KK.type) {
          const {
            rotation: wK,
            flip: iK
          } = KK.track.metadata, pK = (0, VK.Cc)((0, VK.Qc)(wK ?? 0), (0, VK.Wc)(iK ? -1 : 1, 1));
          AK = (0, VK._)(pK, KK.info.width, KK.info.height)
        } else AK = VK.l;
        let XK = 2;
        !1 !== KK.track.metadata.disposition?.default && (XK |= 1);
        const rK = "video" === KK.type ? 0 : "audio" === KK.type ? 1 : "subtitle" === KK.type ? 2 : (0, VK.K)(KK);
        return oK("tkhd", +pK, XK, [aK(wK), aK(wK), hK(KK.track.id), hK(0), aK(iK), Array(8).fill(0), IK(0), IK(rK), DK("audio" === KK.type ? 1 : 0), IK(0), fK(AK), JK("video" === KK.type ? KK.info.width : 0), JK("video" === KK.type ? KK.info.height : 0)])
      },
      TK = KK => {
        const wK = KK.startTimestampOffset;
        if ((0, VK.N)(null !== wK), wK > 0) {
          const iK = ji(wK, vi),
            pK = ji(ti(KK), vi),
            aK = !(0, VK.cc)(iK) || !(0, VK.cc)(pK),
            AK = aK ? bK : hK,
            XK = aK ? CK : NK;
          return eK("edts", void 0, [oK("elst", aK ? 1 : 0, 0, [hK(2), AK(iK), XK(-1), JK(1), AK(pK), XK(0), JK(1)])])
        } {
          const iK = ji(-wK, KK.timescale),
            pK = Math.max(0, ji(ti(KK), vi) + ji(wK, vi)),
            aK = !(0, VK.Vb)(iK) || !(0, VK.cc)(pK),
            AK = aK ? bK : hK,
            XK = aK ? CK : NK;
          return eK("edts", void 0, [oK("elst", aK ? 1 : 0, 0, [hK(1), AK(pK), XK(iK), JK(1)])])
        }
      },
      GK = (KK, wK) => eK("mdia", void 0, [EK(KK, wK), nK(!0, kK[KK.type], lK[KK.type]), BK(KK)]),
      EK = (KK, wK) => {
        const iK = ji(ti(KK), KK.timescale),
          pK = !(0, VK.cc)(wK) || !(0, VK.cc)(iK),
          aK = pK ? bK : hK;
        return oK("mdhd", +pK, 0, [aK(wK), aK(wK), hK(KK.timescale), aK(iK), IK(ri(KK.track.metadata.languageCode ?? VK.C)), IK(0)])
      },
      kK = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      lK = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      nK = function(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return oK("hdlr", 0, 0, [KK ? dK("mhlr") : hK(0), dK(wK), dK(pK), hK(0), hK(0), dK(iK, !0)])
      },
      BK = KK => eK("minf", void 0, [Kw[KK.type](), ww(), aw(KK)]),
      Kw = {
        video: () => oK("vmhd", 0, 1, [IK(0), IK(0), IK(0), IK(0)]),
        audio: () => oK("smhd", 0, 0, [IK(0), IK(0)]),
        subtitle: () => oK("nmhd", 0, 0)
      },
      ww = () => eK("dinf", void 0, [iw()]),
      iw = () => oK("dref", 0, 0, [hK(1)], [pw()]),
      pw = () => oK("url ", 0, 1),
      aw = KK => {
        const wK = KK.compositionTimeOffsetTable.length > 1 || KK.compositionTimeOffsetTable.some((KK => 0 !== KK.sampleCompositionTimeOffset));
        return eK("stbl", void 0, [Aw(KK), Lw(KK), wK ? Cw(KK) : null, wK ? Dw(KK) : null, hw(KK), Nw(KK), bw(KK), Hw(KK)])
      },
      Aw = KK => {
        let wK;
        if ("video" === KK.type) wK = Xw(wi(KK.track.source._codec, KK.info.decoderConfig.codec), KK);
        else if ("audio" === KK.type) {
          const iK = ai(KK.track.source._codec, KK.info.decoderConfig.codec, KK.muxer.isQuickTime);
          (0, VK.N)(iK), wK = Uw(iK, KK)
        } else "subtitle" === KK.type && (wK = Iw(Xi[KK.track.source._codec], KK));
        return (0, VK.N)(wK), oK("stsd", 0, 0, [hK(1)], [wK])
      },
      Xw = (KK, wK) => eK(KK, [Array(6).fill(0), IK(1), IK(0), IK(0), Array(12).fill(0), IK(wK.info.width), IK(wK.info.height), hK(4718592), hK(4718592), hK(0), IK(1), gK(PK.c.length), dK(PK.c), Array(31 - PK.c.length).fill(0), IK(wK.info.hasAlphaChannel ? 32 : 24), LK(65535)], [ii[wK.track.source._codec]?.(wK) ?? null, rw(wK), (0, VK.kb)(wK.info.decoderConfig.colorSpace) ? null : Qw(wK), Vw(wK)]),
      Vw = KK => 0 === KK.avgBitrate && 0 === KK.maxBitrate ? null : eK("btrt", [hK(0), hK(KK.maxBitrate), hK(KK.avgBitrate)]),
      rw = KK => KK.info.pixelAspectRatio.num === KK.info.pixelAspectRatio.den ? null : eK("pasp", [hK(KK.info.pixelAspectRatio.num), hK(KK.info.pixelAspectRatio.den)]),
      Qw = KK => {
        const wK = KK.info.decoderConfig.colorSpace;
        return eK("colr", [dK(KK.muxer.isQuickTime ? "nclc" : "nclx"), IK(null != wK?.primaries ? VK.f[wK.primaries] : 2), IK(null != wK?.transfer ? VK.u[wK.transfer] : 2), IK(null != wK?.matrix ? VK.n[wK.matrix] : 2), KK.muxer.isQuickTime ? [] : gK((wK?.fullRange ? 1 : 0) << 7)])
      },
      Ww = KK => {
        if (!KK.info.decoderConfig) return null;
        const wK = KK.info.decoderConfig,
          iK = wK.codec.split("."),
          pK = Number(iK[1]),
          aK = Number(iK[2]),
          AK = (Number(iK[3]) << 4) + ((iK[4] ? Number(iK[4]) : 1) << 1) + (iK[8] ? Number(iK[8]) : Number(wK.colorSpace?.fullRange ?? 0)),
          XK = iK[5] ? Number(iK[5]) : wK.colorSpace?.primaries ? VK.f[wK.colorSpace.primaries] : 1,
          rK = iK[6] ? Number(iK[6]) : wK.colorSpace?.transfer ? VK.u[wK.colorSpace.transfer] : 1,
          QK = iK[7] ? Number(iK[7]) : wK.colorSpace?.matrix ? VK.n[wK.colorSpace.matrix] : 1;
        return oK("vpcC", 1, 0, [gK(pK), gK(aK), gK(AK), gK(XK), gK(rK), gK(QK), IK(0)])
      },
      Uw = (KK, wK) => {
        let iK, pK = 0,
          AK = 16;
        const XK = aK.k.includes(wK.track.source._codec);
        if (XK) {
          const KK = wK.track.source._codec,
            {
              sampleSize: iK
            } = (0, aK.P)(KK);
          AK = 8 * iK, AK > 16 && (pK = 1)
        }
        if (wK.muxer.isQuickTime && (pK = 1), 0 === pK) iK = [Array(6).fill(0), IK(1), IK(pK), IK(0), hK(0), IK(wK.info.numberOfChannels), IK(AK), IK(0), IK(0), IK(wK.info.sampleRate < 65536 ? wK.info.sampleRate : 0), IK(0)];
        else {
          const KK = XK ? 0 : -2;
          iK = [Array(6).fill(0), IK(1), IK(pK), IK(0), hK(0), IK(wK.info.numberOfChannels), IK(Math.min(AK, 16)), LK(KK), IK(0), IK(wK.info.sampleRate < 65536 ? wK.info.sampleRate : 0), IK(0), XK ? [hK(1), hK(AK / 8), hK(wK.info.numberOfChannels * AK / 8)] : [hK(0), hK(0), hK(0)], hK(2)]
        }
        return eK(KK, iK, [Ai(wK.track.source._codec, wK.muxer.isQuickTime)?.(wK) ?? null, Vw(wK)])
      },
      vw = KK => {
        let wK;
        switch (KK.track.source._codec) {
          case "aac":
            wK = 64;
            break;
          case "mp3":
            wK = 107;
            break;
          case "vorbis":
            wK = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${KK.track.source._codec}`)
        }
        let iK = [...gK(wK), ...gK(21), ...HK(0), ...hK(KK.maxBitrate), ...hK(KK.avgBitrate)];
        if (KK.info.decoderConfig.description) {
          const wK = (0, VK.sd)(KK.info.decoderConfig.description);
          iK = [...iK, ...gK(5), ...OK(wK.byteLength), ...wK]
        }
        return iK = [...IK(1), ...gK(0), ...gK(4), ...OK(iK.length), ...iK, ...gK(6), ...gK(1), ...gK(2)], iK = [...gK(3), ...OK(iK.length), ...iK], oK("esds", 0, 0, iK)
      },
      sw = KK => eK("wave", void 0, [jw(KK), tw(KK), eK("\0\0\0\0")]),
      jw = KK => eK("frma", [dK(ai(KK.track.source._codec, KK.info.decoderConfig.codec, KK.muxer.isQuickTime))]),
      tw = KK => {
        const {
          littleEndian: wK
        } = (0, aK.P)(KK.track.source._codec);
        return eK("enda", [IK(+wK)])
      },
      Rw = KK => {
        let wK = KK.info.numberOfChannels,
          iK = 3840,
          pK = KK.info.sampleRate,
          aK = 0,
          AK = 0,
          XK = new Uint8Array(0);
        const rK = KK.info.decoderConfig?.description;
        if (rK) {
          (0, VK.N)(rK.byteLength >= 18);
          const KK = (0, VK.sd)(rK),
            QK = (0, tK.jb)(KK);
          wK = QK.outputChannelCount, iK = QK.preSkip, pK = QK.inputSampleRate, aK = QK.outputGain, AK = QK.channelMappingFamily, QK.channelMappingTable && (XK = QK.channelMappingTable)
        }
        return eK("dOps", [gK(0), gK(wK), IK(iK), hK(pK), LK(aK), gK(AK), ...XK])
      },
      Pw = KK => {
        const wK = KK.info.decoderConfig?.description;
        (0, VK.N)(wK);
        const iK = (0, VK.sd)(wK);
        return oK("dfLa", 0, 0, [...iK.subarray(4)])
      },
      uw = KK => {
        const {
          littleEndian: wK,
          sampleSize: iK
        } = (0, aK.P)(KK.track.source._codec);
        return oK("pcmC", 0, 0, [gK(+wK), gK(8 * iK)])
      },
      Yw = KK => {
        (0, VK.N)(KK.info.primingPacket);
        const wK = (0, tK._)(KK.info.primingPacket.data);
        if (!wK) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const iK = new Uint8Array(3),
          pK = new RK.e(iK);
        return pK.writeBits(2, wK.fscod), pK.writeBits(5, wK.bsid), pK.writeBits(3, wK.bsmod), pK.writeBits(3, wK.acmod), pK.writeBits(1, wK.lfeon), pK.writeBits(5, wK.bitRateCode), pK.writeBits(5, 0), eK("dac3", [...iK])
      },
      qw = KK => {
        (0, VK.N)(KK.info.primingPacket);
        const wK = (0, tK.cb)(KK.info.primingPacket.data);
        if (!wK) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let iK = 16;
        for (const XK of wK.substreams) iK += 23, XK.numDepSub > 0 ? iK += 9 : iK += 1;
        const pK = Math.ceil(iK / 8),
          aK = new Uint8Array(pK),
          AK = new RK.e(aK);
        AK.writeBits(13, wK.dataRate), AK.writeBits(3, wK.substreams.length - 1);
        for (const XK of wK.substreams) AK.writeBits(2, XK.fscod), AK.writeBits(5, XK.bsid), AK.writeBits(1, 0), AK.writeBits(1, 0), AK.writeBits(3, XK.bsmod), AK.writeBits(3, XK.acmod), AK.writeBits(1, XK.lfeon), AK.writeBits(3, 0), AK.writeBits(4, XK.numDepSub), XK.numDepSub > 0 ? AK.writeBits(9, XK.chanLoc) : AK.writeBits(1, 0);
        return eK("dec3", [...aK])
      },
      gw = KK => {
        (0, VK.N)(KK.info.primingPacket);
        const wK = (0, tK.bb)(KK.info.primingPacket.data);
        if (!wK) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return eK("ddts", [...(0, tK.q)(wK)])
      },
      Iw = (KK, wK) => eK(KK, [Array(6).fill(0), IK(1)], [Vi[wK.track.source._codec](wK), Vw(wK)]),
      Lw = KK => oK("stts", 0, 0, [hK(KK.timeToSampleTable.length), KK.timeToSampleTable.map((KK => [hK(KK.sampleCount), hK(KK.sampleDelta)]))]),
      Hw = KK => {
        if (KK.samples.every((KK => "key" === KK.type))) return null;
        const wK = [...KK.samples.entries()].filter((KK => {
          let [, wK] = KK;
          return "key" === wK.type
        }));
        return oK("stss", 0, 0, [hK(wK.length), wK.map((KK => {
          let [wK] = KK;
          return hK(wK + 1)
        }))])
      },
      hw = KK => oK("stsc", 0, 0, [hK(KK.compactlyCodedChunkTable.length), KK.compactlyCodedChunkTable.map((KK => [hK(KK.firstChunk), hK(KK.samplesPerChunk), hK(1)]))]),
      Nw = KK => {
        if ("audio" === KK.type && KK.info.requiresPcmTransformation) {
          const {
            sampleSize: wK
          } = (0, aK.P)(KK.track.source._codec);
          return oK("stsz", 0, 0, [hK(wK * KK.info.numberOfChannels), hK(KK.samples.reduce(((wK, iK) => wK + ji(iK.duration, KK.timescale)), 0))])
        }
        return oK("stsz", 0, 0, [hK(0), hK(KK.samples.length), KK.samples.map((KK => hK(KK.size)))])
      },
      bw = KK => KK.finalizedChunks.length > 0 && (0, VK.oc)(KK.finalizedChunks).offset >= 2 ** 32 ? oK("co64", 0, 0, [hK(KK.finalizedChunks.length), KK.finalizedChunks.map((KK => bK(KK.offset)))]) : oK("stco", 0, 0, [hK(KK.finalizedChunks.length), KK.finalizedChunks.map((KK => hK(KK.offset)))]),
      Cw = KK => oK("ctts", 1, 0, [hK(KK.compositionTimeOffsetTable.length), KK.compositionTimeOffsetTable.map((KK => [hK(KK.sampleCount), NK(KK.sampleCompositionTimeOffset)]))]),
      Dw = KK => {
        let wK = 1 / 0,
          iK = -1 / 0,
          pK = 1 / 0,
          aK = -1 / 0;
        (0, VK.N)(KK.compositionTimeOffsetTable.length > 0), (0, VK.N)(KK.samples.length > 0);
        for (let XK = 0; XK < KK.compositionTimeOffsetTable.length; XK++) {
          const pK = KK.compositionTimeOffsetTable[XK];
          wK = Math.min(wK, pK.sampleCompositionTimeOffset), iK = Math.max(iK, pK.sampleCompositionTimeOffset)
        }
        for (let XK = 0; XK < KK.samples.length; XK++) {
          const wK = KK.samples[XK];
          pK = Math.min(pK, ji(wK.timestamp, KK.timescale)), aK = Math.max(aK, ji(wK.timestamp + wK.duration, KK.timescale))
        }
        const AK = Math.max(-wK, 0);
        return aK >= 2 ** 31 ? null : oK("cslg", 0, 0, [NK(AK), NK(wK), NK(iK), NK(pK), NK(aK)])
      },
      Jw = KK => eK("mvex", void 0, KK.map(Mw)),
      Mw = KK => oK("trex", 0, 0, [hK(KK.track.id), hK(1), hK(0), hK(0), hK(0)]),
      Ow = (KK, wK) => eK("moof", void 0, [dw(KK), ...wK.map(ew)]),
      dw = KK => oK("mfhd", 0, 0, [hK(KK)]),
      fw = KK => {
        let wK = 0,
          iK = 0;
        const pK = "delta" === KK.type;
        return iK |= +pK, wK |= pK ? 1 : 2, wK << 24 | iK << 16
      },
      ew = KK => eK("traf", void 0, [ow(KK), Fw(KK), Zw(KK)]),
      ow = KK => {
        (0, VK.N)(KK.currentChunk);
        let wK = 0;
        wK |= 8, wK |= 16, wK |= 32, wK |= 131072;
        const iK = KK.currentChunk.samples[1] ?? KK.currentChunk.samples[0],
          pK = {
            duration: iK.timescaleUnitsToNextSample,
            size: iK.size,
            flags: fw(iK)
          };
        return oK("tfhd", 0, 131128, [hK(KK.track.id), hK(pK.duration), hK(pK.size), hK(pK.flags)])
      },
      Fw = KK => ((0, VK.N)(KK.currentChunk), oK("tfdt", 1, 0, [bK(ji(KK.currentChunk.startTimestamp, KK.timescale))])),
      Zw = KK => {
        (0, VK.N)(KK.currentChunk);
        const wK = KK.currentChunk.samples.map((KK => KK.timescaleUnitsToNextSample)),
          iK = KK.currentChunk.samples.map((KK => KK.size)),
          pK = KK.currentChunk.samples.map(fw),
          aK = KK.currentChunk.samples.map((wK => ji(wK.timestamp - wK.decodeTimestamp, KK.timescale))),
          AK = new Set(wK),
          XK = new Set(iK),
          rK = new Set(pK),
          QK = new Set(aK),
          WK = 2 === rK.size && pK[0] !== pK[1],
          UK = AK.size > 1,
          vK = XK.size > 1,
          sK = !WK && rK.size > 1,
          jK = QK.size > 1 || [...QK].some((KK => 0 !== KK));
        let tK = 0;
        return tK |= 1, tK |= 4 * +WK, tK |= 256 * +UK, tK |= 512 * +vK, tK |= 1024 * +sK, tK |= 2048 * +jK, oK("trun", 1, tK, [hK(KK.currentChunk.samples.length), hK(KK.currentChunk.offset - KK.currentChunk.moofOffset || 0), WK ? hK(pK[0]) : [], KK.currentChunk.samples.map(((KK, AK) => [UK ? hK(wK[AK]) : [], vK ? hK(iK[AK]) : [], sK ? hK(pK[AK]) : [], jK ? NK(aK[AK]) : []]))])
      },
      xw = KK => oK("tfra", 1, 0, [hK(KK.track.id), hK(63), hK(KK.finalizedChunks.length), KK.finalizedChunks.map((wK => [bK(ji(wK.samples[0].timestamp, KK.timescale)), bK(wK.moofOffset), hK(wK.trafIndex + 1), hK(1), hK(1)]))]),
      yw = () => oK("mfro", 0, 0, [hK(0)]),
      zw = () => eK("vtte"),
      Sw = (KK, wK, iK, pK, aK) => eK("vttc", void 0, [null !== aK ? eK("vsid", [NK(aK)]) : null, null !== iK ? eK("iden", [...VK.ld.encode(iK)]) : null, null !== wK ? eK("ctim", [...VK.ld.encode((0, cK.h)(wK))]) : null, null !== pK ? eK("sttg", [...VK.ld.encode(pK)]) : null, eK("payl", [...VK.ld.encode(KK)])]),
      mw = KK => eK("vtta", [...VK.ld.encode(KK)]),
      Tw = KK => {
        const wK = [],
          iK = KK.format._options.metadataFormat ?? "auto",
          pK = KK.output._metadataTags;
        if ("mdir" === iK || "auto" === iK && !KK.isQuickTime) {
          const KK = nw(pK);
          KK && wK.push(KK)
        } else if ("mdta" === iK) {
          const KK = Bw(pK);
          KK && wK.push(KK)
        } else("udta" === iK || "auto" === iK && KK.isQuickTime) && Gw(wK, KK.output._metadataTags);
        return 0 === wK.length ? null : eK("udta", void 0, wK)
      },
      Gw = (KK, wK) => {
        for (const {
            key: iK,
            value: pK
          }
          of(0, VK.lc)(wK)) switch (iK) {
          case "title":
            KK.push(Ew("\xa9nam", pK));
            break;
          case "description":
            KK.push(Ew("\xa9des", pK));
            break;
          case "artist":
            KK.push(Ew("\xa9ART", pK));
            break;
          case "album":
            KK.push(Ew("\xa9alb", pK));
            break;
          case "albumArtist":
            KK.push(Ew("albr", pK));
            break;
          case "genre":
            KK.push(Ew("\xa9gen", pK));
            break;
          case "date":
            KK.push(Ew("\xa9day", pK.toISOString().slice(0, 10)));
            break;
          case "comment":
            KK.push(Ew("\xa9cmt", pK));
            break;
          case "lyrics":
            KK.push(Ew("\xa9lyr", pK));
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
            (0, VK.K)(iK)
        }
        if (wK.raw)
          for (const iK in wK.raw) {
            const pK = wK.raw[iK];
            null == pK || 4 !== iK.length || KK.some((KK => KK.type === iK)) || ("string" === typeof pK ? KK.push(Ew(iK, pK)) : pK instanceof Uint8Array && KK.push(eK(iK, Array.from(pK))))
          }
      },
      Ew = (KK, wK) => {
        const iK = VK.ld.encode(wK);
        return eK(KK, [IK(iK.length), IK(ri("und")), Array.from(iK)])
      },
      kw = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      lw = (KK, wK) => {
        const iK = [];
        for (const {
            key: pK,
            value: aK
          }
          of(0, VK.lc)(KK)) switch (pK) {
          case "title":
            iK.push({
              key: wK ? "title" : "\xa9nam",
              value: Ki(aK)
            });
            break;
          case "description":
            iK.push({
              key: wK ? "description" : "\xa9des",
              value: Ki(aK)
            });
            break;
          case "artist":
            iK.push({
              key: wK ? "artist" : "\xa9ART",
              value: Ki(aK)
            });
            break;
          case "album":
            iK.push({
              key: wK ? "album" : "\xa9alb",
              value: Ki(aK)
            });
            break;
          case "albumArtist":
            iK.push({
              key: wK ? "album_artist" : "aART",
              value: Ki(aK)
            });
            break;
          case "comment":
            iK.push({
              key: wK ? "comment" : "\xa9cmt",
              value: Ki(aK)
            });
            break;
          case "genre":
            iK.push({
              key: wK ? "genre" : "\xa9gen",
              value: Ki(aK)
            });
            break;
          case "beatsPerMinute":
            wK || iK.push({
              key: "tmpo",
              value: eK("data", [hK(21), hK(0), IK(aK)])
            });
            break;
          case "lyrics":
            iK.push({
              key: wK ? "lyrics" : "\xa9lyr",
              value: Ki(aK)
            });
            break;
          case "date":
            iK.push({
              key: wK ? "date" : "\xa9day",
              value: Ki(aK.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const KK of aK) "coverFront" === KK.kind && iK.push({
              key: "covr",
              value: eK("data", [hK(kw[KK.mimeType] ?? 0), hK(0), Array.from(KK.data)])
            });
            break;
          case "trackNumber":
            if (wK) {
              const wK = void 0 !== KK.tracksTotal ? `${aK}/${KK.tracksTotal}` : aK.toString();
              iK.push({
                key: "track",
                value: Ki(wK)
              })
            } else iK.push({
              key: "trkn",
              value: eK("data", [hK(0), hK(0), IK(0), IK(aK), IK(KK.tracksTotal ?? 0), IK(0)])
            });
            break;
          case "discNumber":
            wK || iK.push({
              key: "disc",
              value: eK("data", [hK(0), hK(0), IK(0), IK(aK), IK(KK.discsTotal ?? 0), IK(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, VK.K)(pK)
        }
        if (KK.raw)
          for (const pK in KK.raw) {
            const aK = KK.raw[pK];
            null == aK || !wK && 4 !== pK.length || iK.some((KK => KK.key === pK)) || ("string" === typeof aK ? iK.push({
              key: pK,
              value: Ki(aK)
            }) : aK instanceof Uint8Array ? iK.push({
              key: pK,
              value: eK("data", [hK(0), hK(0), Array.from(aK)])
            }) : aK instanceof sK.e && iK.push({
              key: pK,
              value: eK("data", [hK(kw[aK.mimeType] ?? 0), hK(0), Array.from(aK.data)])
            }))
          }
        return iK
      },
      nw = KK => {
        const wK = lw(KK, !1);
        return 0 === wK.length ? null : oK("meta", 0, 0, void 0, [nK(!1, "mdir", "", "appl"), eK("ilst", void 0, wK.map((KK => eK(KK.key, void 0, [KK.value]))))])
      },
      Bw = KK => {
        const wK = lw(KK, !0);
        return 0 === wK.length ? null : eK("meta", void 0, [nK(!1, "mdta", ""), oK("keys", 0, 0, [hK(wK.length)], wK.map((KK => eK("mdta", [...VK.ld.encode(KK.key)])))), eK("ilst", void 0, wK.map(((KK, wK) => {
          const iK = String.fromCharCode(...hK(wK + 1));
          return eK(iK, void 0, [KK.value])
        })))])
      },
      Ki = KK => eK("data", [hK(1), hK(0), ...VK.ld.encode(KK)]),
      wi = (KK, wK) => {
        switch (KK) {
          case "avc":
            return wK.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return wK
        }
      },
      ii = {
        avc: KK => KK.info.decoderConfig && eK("avcC", [...(0, VK.sd)(KK.info.decoderConfig.description)]),
        hevc: KK => KK.info.decoderConfig && eK("hvcC", [...(0, VK.sd)(KK.info.decoderConfig.description)]),
        vp8: Ww,
        vp9: Ww,
        av1: KK => eK("av1C", (0, aK.A)(KK.info.decoderConfig.codec)),
        prores: null
      },
      ai = (KK, wK, iK) => {
        switch (KK) {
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
            return wK
        }
        if (iK) switch (KK) {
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
        } else switch (KK) {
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
      Ai = (KK, wK) => {
        switch (KK) {
          case "aac":
          case "mp3":
          case "vorbis":
            return vw;
          case "opus":
            return Rw;
          case "flac":
            return Pw;
          case "ac3":
            return Yw;
          case "eac3":
            return qw;
          case "dts":
            return gw
        }
        if (wK) switch (KK) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return sw
        } else switch (KK) {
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
            return uw
        }
        return null
      },
      Xi = {
        webvtt: "wvtt"
      },
      Vi = {
        webvtt: KK => eK("vttC", [...VK.ld.encode(KK.info.config.description)])
      },
      ri = KK => {
        (0, VK.N)(3 === KK.length);
        let wK = 0;
        for (let iK = 0; iK < 3; iK++) wK <<= 5, wK += KK.charCodeAt(iK) - 96;
        return wK
      };
    var Qi = iK(43383),
      Wi = iK(43392);
    const Ui = KK => {
        const wK = KK.filePos,
          iK = WK(KK, 9),
          pK = new RK.e(iK);
        if (4095 !== pK.readBits(12)) return null;
        pK.skipBits(1);
        if (0 !== pK.readBits(2)) return null;
        const aK = pK.readBits(1),
          AK = pK.readBits(2) + 1,
          XK = pK.readBits(4);
        if (15 === XK) return null;
        pK.skipBits(1);
        const VK = pK.readBits(3);
        if (0 === VK) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        pK.skipBits(1), pK.skipBits(1), pK.skipBits(1), pK.skipBits(1);
        const rK = pK.readBits(13);
        pK.skipBits(11);
        const QK = pK.readBits(2) + 1;
        if (1 !== QK) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let UK = null;
        return 1 === aK ? KK.filePos -= 2 : UK = pK.readBits(16), {
          objectType: AK,
          samplingFrequencyIndex: XK,
          channelConfiguration: VK,
          frameLength: rK,
          numberOfAacFrames: QK,
          crcCheck: UK,
          startPos: wK
        }
      },
      vi = 57600,
      si = KK => {
        const wK = {},
          iK = KK.track;
        return void 0 !== iK.metadata.name && (wK.name = iK.metadata.name), wK
      },
      ji = function(KK, wK) {
        const iK = KK * wK;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(iK) : iK
      },
      ti = KK => {
        if (0 === KK.samples.length) return 0;
        let wK = 1 / 0,
          iK = -1 / 0;
        for (let pK = 0; pK < KK.samples.length; pK++) {
          const aK = KK.samples[pK];
          aK.timestamp < wK && (wK = aK.timestamp), aK.timestamp + aK.duration > iK && (iK = aK.timestamp + aK.duration)
        }
        return wK === 1 / 0 ? 0 : iK - wK
      };
    class Ri extends jK {
      constructor(KK, wK) {
        super(KK), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Wi.d, this.auxWriter = new Qi.d(this.auxTarget, !1), this.auxBoxWriter = new uK(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, VK.Kc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = wK, this.formatOptions = {
          ...wK._options
        }, this.isQuickTime = wK instanceof Zi, this.isCmaf = wK instanceof Fi, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (wK instanceof Fi ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const KK = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((KK => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : KK instanceof Wi.d)), this.boxWriter = new uK(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Wi.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const KK = await this.output._getInitTarget(),
            wK = new Qi.d(KK, !0);
          wK.start(), this.initWriter = wK, this.initBoxWriter = new uK(wK)
        }
        const wK = this.output.tracks.some((KK => KK.isVideoTrack() && "avc" === KK.source._codec));
        {
          const KK = this.initBoxWriter ?? this.boxWriter;
          if ((0, VK.N)(KK), this.formatOptions.onFtyp && KK.writer.startTrackingWrites(), KK.writeBox((KK => {
              const wK = 512;
              return KK.isQuickTime ? eK("ftyp", [dK("qt  "), hK(wK), dK("qt  ")]) : KK.fragmented ? KK.cmaf ? eK("ftyp", [dK("iso5"), hK(wK), dK("iso5"), dK("iso6"), dK("mp41"), dK("cmfc"), dK("dash")]) : eK("ftyp", [dK("iso5"), hK(wK), dK("iso5"), dK("iso6"), dK("mp41")]) : eK("ftyp", [dK("isom"), hK(wK), dK("isom"), KK.holdsAvc ? dK("avc1") : [], dK("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: wK,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: wK,
              start: iK
            } = KK.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(wK, iK)
          }
          this.ftypSize = KK.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const iK of this.output.tracks)
            if (void 0 === iK.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, VK.N)(this.writer), (0, VK.N)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = xK(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const iK of this.output.tracks) iK.isVideoTrack() && iK.metadata.decoderConfig ? this.getVideoTrackData(iK, iK.metadata.primingPacket ?? null, {
          decoderConfig: iK.metadata.decoderConfig
        }) : iK.isAudioTrack() && iK.metadata.decoderConfig && this.getAudioTrackData(iK, iK.metadata.primingPacket ?? null, {
          decoderConfig: iK.metadata.decoderConfig
        });
        KK()
      }
      allTracksAreKnown() {
        for (const KK of this.output.tracks)
          if (!KK.source._closed && !this.trackDatas.some((wK => wK.track === KK))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const KK = this.trackDatas.map((KK => {
          if ("video" === KK.type) return KK.info.decoderConfig.codec;
          if ("audio" === KK.type) return KK.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [KK.track.source._codec]
        }));
        return (KK => {
          let wK = (KK.hasVideo ? "video/" : KK.hasAudio ? "audio/" : "application/") + (KK.isQuickTime ? "quicktime" : "mp4");
          KK.codecStrings.length > 0 && (wK += `; codecs="${[...new Set(KK.codecStrings)].join(", ")}"`);
          return wK
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((KK => "video" === KK.type)),
          hasAudio: this.trackDatas.some((KK => "audio" === KK.type)),
          codecStrings: KK
        })
      }
      getVideoTrackData(KK, wK, iK) {
        const pK = this.trackDatas.find((wK => wK.track === KK));
        if (pK) return pK;
        (0, aK.X)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig);
        const AK = {
          ...iK.decoderConfig
        };
        (0, VK.N)(void 0 !== AK.codedWidth), (0, VK.N)(void 0 !== AK.codedHeight);
        let XK = !1;
        if ("avc" !== KK.source._codec || AK.description) {
          if ("hevc" === KK.source._codec && !AK.description) {
            if (!wK) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const KK = (0, tK.H)(wK.data);
            if (!KK) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            AK.description = (0, tK.sb)(KK), XK = !0
          }
        } else {
          if (!wK) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const KK = (0, tK.E)(wK.data);
          if (!KK) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          AK.description = (0, tK.ob)(KK), XK = !0
        }
        const rK = (0, VK.ob)(1 / (KK.metadata.frameRate ?? vi), 1e6).den,
          QK = AK.displayAspectWidth,
          WK = AK.displayAspectHeight,
          UK = void 0 === QK || void 0 === WK ? {
            num: 1,
            den: 1
          } : (0, VK.gd)({
            num: QK * AK.codedHeight,
            den: WK * AK.codedWidth
          }),
          vK = "ap4h" === AK.codec || "ap4x" === AK.codec,
          sK = {
            muxer: this,
            track: KK,
            type: "video",
            info: {
              width: AK.codedWidth,
              height: AK.codedHeight,
              pixelAspectRatio: UK,
              decoderConfig: AK,
              requiresAnnexBTransformation: XK,
              hasAlphaChannel: vK
            },
            timescale: rK,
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
            avgBitrate: KK.source._nominalBitrate ?? KK.metadata.averageBitrate ?? 0,
            maxBitrate: KK.source._nominalBitrate ?? KK.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(sK), this.trackDatas.sort(((KK, wK) => KK.track.id - wK.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), sK
      }
      getAudioTrackData(KK, wK, iK) {
        const AK = this.trackDatas.find((wK => wK.track === KK));
        if (AK) return AK;
        (0, aK.T)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig);
        const XK = {
          ...iK.decoderConfig
        };
        let QK = !1;
        if ("aac" === KK.source._codec && !XK.description) {
          if (!wK) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const KK = Ui(rK.tempFromBytes(wK.data));
          if (!KK) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const iK = pK.g[KK.samplingFrequencyIndex],
            aK = pK.d[KK.channelConfiguration];
          if (void 0 === iK || void 0 === aK) throw new Error("Invalid ADTS frame header.");
          XK.description = (0, pK.j)({
            objectType: KK.objectType,
            outputSampleRate: iK,
            outputNumberOfChannels: aK
          }), QK = !0
        }
        if (!wK) {
          if ("ac3" === KK.source._codec || "eac3" === KK.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === KK.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const WK = {
          muxer: this,
          track: KK,
          type: "audio",
          info: {
            numberOfChannels: iK.decoderConfig.numberOfChannels,
            sampleRate: iK.decoderConfig.sampleRate,
            decoderConfig: XK,
            requiresPcmTransformation: !this.isFragmented && aK.k.includes(KK.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: QK,
            primingPacket: wK
          },
          timescale: XK.sampleRate,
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
          avgBitrate: KK.source._nominalBitrate ?? KK.metadata.averageBitrate ?? 0,
          maxBitrate: KK.source._nominalBitrate ?? KK.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(WK), this.trackDatas.sort(((KK, wK) => KK.track.id - wK.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), WK
      }
      getSubtitleTrackData(KK, wK) {
        const iK = this.trackDatas.find((wK => wK.track === KK));
        if (iK) return iK;
        (0, aK.U)(wK), (0, VK.N)(wK), (0, VK.N)(wK.config);
        const pK = {
          muxer: this,
          track: KK,
          type: "subtitle",
          info: {
            config: wK.config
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
          avgBitrate: KK.source._nominalBitrate ?? KK.metadata.averageBitrate ?? 0,
          maxBitrate: KK.source._nominalBitrate ?? KK.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(pK), this.trackDatas.sort(((KK, wK) => KK.track.id - wK.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pK
      }
      async addEncodedVideoPacket(KK, wK, iK) {
        const pK = await this.mutex.acquire();
        try {
          const pK = this.getVideoTrackData(KK, wK, iK);
          let aK = wK.data;
          if (pK.info.requiresAnnexBTransformation) {
            const KK = [...(0, tK.U)(aK)].map((KK => aK.subarray(KK.offset, KK.offset + KK.length)));
            if (0 === KK.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            aK = (0, tK.v)(KK, 4)
          }
          this.validateTimestamp(pK.track, wK.timestamp, "key" === wK.type);
          const AK = this.createSampleForTrack(pK, aK, wK.timestamp, wK.duration, wK.type);
          await this.registerSample(pK, AK)
        } finally {
          pK()
        }
      }
      async addEncodedAudioPacket(KK, wK, iK) {
        const pK = await this.mutex.acquire();
        try {
          const pK = this.getAudioTrackData(KK, wK, iK);
          let AK = wK.data;
          if (pK.info.requiresAdtsStripping) {
            const KK = Ui(rK.tempFromBytes(AK));
            if (!KK) throw new Error("Expected ADTS frame, didn't get one.");
            const wK = null === KK.crcCheck ? 7 : 9;
            AK = AK.subarray(wK)
          }
          this.validateTimestamp(pK.track, wK.timestamp, "key" === wK.type);
          let XK = wK.timestamp,
            VK = wK.duration;
          if (pK.info.requiresPcmTransformation) {
            const KK = (0, aK.P)(pK.info.decoderConfig.codec).sampleSize * pK.info.numberOfChannels;
            if (VK = AK.byteLength / KK / pK.info.sampleRate, null !== pK.info.expectedNextPcmPacketTimestamp) {
              const KK = XK - pK.info.expectedNextPcmPacketTimestamp;
              if (KK < .01) XK = pK.info.expectedNextPcmPacketTimestamp;
              else {
                const wK = await this.padWithSilence(pK, pK.info.expectedNextPcmPacketTimestamp, KK);
                XK = pK.info.expectedNextPcmPacketTimestamp + wK
              }
            }
            pK.info.expectedNextPcmPacketTimestamp = XK + VK
          }
          const QK = this.createSampleForTrack(pK, AK, XK, VK, wK.type);
          await this.registerSample(pK, QK)
        } finally {
          pK()
        }
      }
      async padWithSilence(KK, wK, iK) {
        const pK = ji(iK, KK.timescale);
        if (iK = pK / KK.timescale, pK > 0) {
          const {
            sampleSize: AK,
            silentValue: XK
          } = (0, aK.P)(KK.info.decoderConfig.codec), VK = pK * KK.info.numberOfChannels, rK = new Uint8Array(AK * VK).fill(XK), QK = this.createSampleForTrack(KK, new Uint8Array(rK.buffer), wK, iK, "key");
          await this.registerSample(KK, QK)
        }
        return iK
      }
      async addSubtitleCue(KK, wK, iK) {
        const pK = await this.mutex.acquire();
        try {
          const pK = this.getSubtitleTrackData(KK, iK);
          this.validateTimestamp(pK.track, wK.timestamp, !0), "webvtt" === KK.source._codec && (pK.cueQueue.push(wK), await this.processWebVTTCues(pK, wK.timestamp))
        } finally {
          pK()
        }
      }
      async processWebVTTCues(KK, wK) {
        for (; KK.cueQueue.length > 0;) {
          KK.lastCueEndTimestamp ??= Math.min(0, KK.cueQueue[0].timestamp);
          const iK = new Set([]);
          for (const QK of KK.cueQueue)(0, VK.N)(QK.timestamp <= wK), (0, VK.N)(KK.lastCueEndTimestamp <= QK.timestamp + QK.duration), iK.add(Math.max(QK.timestamp, KK.lastCueEndTimestamp)), iK.add(QK.timestamp + QK.duration);
          const pK = [...iK].sort(((KK, wK) => KK - wK)),
            aK = pK[0],
            AK = pK[1] ?? aK;
          if (wK < AK) break;
          if (KK.lastCueEndTimestamp < aK) {
            this.auxWriter.seek(0);
            const wK = zw();
            this.auxBoxWriter.writeBox(wK);
            const iK = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              pK = this.createSampleForTrack(KK, iK, KK.lastCueEndTimestamp, aK - KK.lastCueEndTimestamp, "key");
            await this.registerSample(KK, pK), KK.lastCueEndTimestamp = aK
          }
          this.auxWriter.seek(0);
          for (let wK = 0; wK < KK.cueQueue.length; wK++) {
            const iK = KK.cueQueue[wK];
            if (iK.timestamp >= AK) break;
            cK.j.lastIndex = 0;
            const pK = cK.j.test(iK.text),
              XK = iK.timestamp + iK.duration;
            let VK = KK.cueToSourceId.get(iK);
            if (void 0 === VK && AK < XK && (VK = KK.nextSourceId++, KK.cueToSourceId.set(iK, VK)), iK.notes) {
              const KK = mw(iK.notes);
              this.auxBoxWriter.writeBox(KK)
            }
            const rK = Sw(iK.text, pK ? aK : null, iK.identifier ?? null, iK.settings ?? null, VK ?? null);
            this.auxBoxWriter.writeBox(rK), XK === AK && KK.cueQueue.splice(wK--, 1)
          }
          const XK = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            rK = this.createSampleForTrack(KK, XK, aK, AK - aK, "key");
          await this.registerSample(KK, rK), KK.lastCueEndTimestamp = AK
        }
      }
      createSampleForTrack(KK, wK, iK, pK, aK) {
        return {
          timestamp: iK,
          decodeTimestamp: iK,
          duration: pK,
          data: wK,
          size: wK.byteLength,
          type: aK,
          timescaleUnitsToNextSample: ji(pK, KK.timescale)
        }
      }
      processTimestamps(KK, wK) {
        if (0 === KK.timestampProcessingQueue.length) return;
        if ("audio" === KK.type && KK.info.requiresPcmTransformation) {
          (0, VK.N)(!this.isFragmented), KK.startTimestampOffset ??= KK.timestampProcessingQueue[0].timestamp;
          let wK = 0;
          for (let iK = 0; iK < KK.timestampProcessingQueue.length; iK++) {
            const pK = KK.timestampProcessingQueue[iK];
            wK += ji(pK.duration, KK.timescale)
          }
          if (0 === KK.timeToSampleTable.length) KK.timeToSampleTable.push({
            sampleCount: wK,
            sampleDelta: 1
          });
          else {
            (0, VK.oc)(KK.timeToSampleTable).sampleCount += wK
          }
          return void(KK.timestampProcessingQueue.length = 0)
        }
        const iK = KK.timestampProcessingQueue.map((KK => KK.timestamp)).sort(((KK, wK) => KK - wK));
        this.isFragmented ? KK.startTimestampOffset ??= Math.min(iK[0], 0) : KK.startTimestampOffset ??= iK[0];
        for (let pK = 0; pK < KK.timestampProcessingQueue.length; pK++) {
          const wK = KK.timestampProcessingQueue[pK];
          wK.decodeTimestamp = iK[pK];
          const aK = ji(wK.timestamp - wK.decodeTimestamp, KK.timescale),
            AK = ji(wK.duration, KK.timescale);
          if (null !== KK.lastTimescaleUnits) {
            (0, VK.N)(KK.lastSample);
            const iK = ji(wK.decodeTimestamp, KK.timescale, !1),
              pK = Math.round(iK - KK.lastTimescaleUnits);
            if ((0, VK.N)(pK >= 0), KK.lastTimescaleUnits += pK, KK.lastSample.timescaleUnitsToNextSample = pK, !this.isFragmented) {
              let wK = (0, VK.oc)(KK.timeToSampleTable);
              if ((0, VK.N)(wK), 1 === wK.sampleCount) {
                wK.sampleDelta = pK;
                const iK = KK.timeToSampleTable[KK.timeToSampleTable.length - 2];
                iK && iK.sampleDelta === pK && (iK.sampleCount++, KK.timeToSampleTable.pop(), wK = iK)
              } else wK.sampleDelta !== pK && (wK.sampleCount--, KK.timeToSampleTable.push(wK = {
                sampleCount: 1,
                sampleDelta: pK
              }));
              wK.sampleDelta === AK ? wK.sampleCount++ : KK.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: AK
              });
              const iK = (0, VK.oc)(KK.compositionTimeOffsetTable);
              (0, VK.N)(iK), iK.sampleCompositionTimeOffset === aK ? iK.sampleCount++ : KK.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: aK
              })
            }
          } else KK.lastTimescaleUnits = ji(wK.decodeTimestamp, KK.timescale, !1), this.isFragmented || (KK.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: AK
          }), KK.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: aK
          }));
          KK.lastSample = wK
        }
        if (KK.timestampProcessingQueue.length = 0, (0, VK.N)(KK.lastSample), (0, VK.N)(null !== KK.lastTimescaleUnits), void 0 !== wK && 0 === KK.lastSample.timescaleUnitsToNextSample) {
          (0, VK.N)("key" === wK.type);
          const iK = ji(wK.timestamp, KK.timescale, !1),
            pK = Math.round(iK - KK.lastTimescaleUnits);
          KK.lastSample.timescaleUnitsToNextSample = pK
        }
      }
      async registerSample(KK, wK) {
        "key" === wK.type && this.processTimestamps(KK, wK), KK.timestampProcessingQueue.push(wK), this.isFragmented ? (KK.sampleQueue.push(wK), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(KK, wK) : await this.addSampleToTrack(KK, wK)
      }
      async addSampleToTrack(KK, wK) {
        if (!this.isFragmented && (KK.samples.push(wK), "reserve" === this.fastStart)) {
          const wK = KK.track.metadata.maximumPacketCount;
          if ((0, VK.N)(void 0 !== wK), KK.samples.length > wK) throw new Error(`Track #${KK.track.id} has already reached the maximum packet count (${wK}). Either add less packets or increase the maximum packet count.`)
        }
        let iK = !1;
        if (KK.currentChunk) {
          KK.currentChunk.startTimestamp = Math.min(KK.currentChunk.startTimestamp, wK.timestamp);
          const pK = wK.timestamp - KK.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const aK = this.trackDatas.every((iK => {
              if (KK === iK) return "key" === wK.type;
              const pK = iK.sampleQueue[0];
              return pK ? "key" === pK.type : iK.closed
            }));
            pK >= this.minimumFragmentDuration && aK && wK.timestamp > this.maxWrittenTimestamp && (iK = !0, await this.finalizeFragment())
          } else iK = pK >= .5
        } else iK = !0;
        iK && (KK.currentChunk && await this.finalizeCurrentChunk(KK), KK.currentChunk = {
          startTimestamp: wK.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, VK.N)(KK.currentChunk), KK.currentChunk.samples.push(wK), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, wK.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, wK.timestamp + wK.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, wK.timestamp))
      }
      async finalizeCurrentChunk(KK) {
        if ((0, VK.N)(!this.isFragmented), (0, VK.N)(this.writer), !KK.currentChunk) return;
        KK.finalizedChunks.push(KK.currentChunk), this.finalizedChunks.push(KK.currentChunk);
        let wK = KK.currentChunk.samples.length;
        if ("audio" === KK.type && KK.info.requiresPcmTransformation && (wK = KK.currentChunk.samples.reduce(((wK, iK) => wK + ji(iK.duration, KK.timescale)), 0)), 0 !== KK.compactlyCodedChunkTable.length && (0, VK.oc)(KK.compactlyCodedChunkTable).samplesPerChunk === wK || KK.compactlyCodedChunkTable.push({
            firstChunk: KK.finalizedChunks.length,
            samplesPerChunk: wK
          }), "in-memory" !== this.fastStart) {
          KK.currentChunk.offset = this.writer.getPos();
          for (const wK of KK.currentChunk.samples)(0, VK.N)(wK.data), this.writer.write(wK.data), wK.data = null;
          await this.writer.flush()
        } else KK.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, VK.N)(this.isFragmented), KK || this.allTracksAreKnown()) KK: for (;;) {
          let wK = null,
            iK = 1 / 0;
          for (const aK of this.trackDatas) {
            if (!KK && 0 === aK.sampleQueue.length && !aK.closed) break KK;
            aK.sampleQueue.length > 0 && aK.sampleQueue[0].timestamp < iK && (wK = aK, iK = aK.sampleQueue[0].timestamp)
          }
          if (!wK) break;
          const pK = wK.sampleQueue.shift();
          await this.addSampleToTrack(wK, pK)
        }
      }
      async finalizeFragment() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, VK.N)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const KK = this.initBoxWriter ?? this.boxWriter;
          (0, VK.N)(KK), this.formatOptions.onMoov && KK.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const wK = yK(this);
          if (KK.writeBox(wK), this.formatOptions.onMoov) {
            const {
              data: wK,
              start: iK
            } = KK.writer.stopTrackingWrites();
            this.formatOptions.onMoov(wK, iK)
          }
          if (this.isCmaf) {
            (0, VK.N)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new uK(this.writer);
            const KK = this.boxWriter.measureBox(FK()),
              wK = this.boxWriter.measureBox(ZK(this, 0));
            this.segmentHeaderSize = KK + wK, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, VK.N)(this.writer), (0, VK.N)(this.boxWriter);
        const wK = this.trackDatas.filter((KK => KK.currentChunk));
        if (0 === wK.length) return void(KK && await this.writer.flush());
        const iK = this.nextFragmentNumber++,
          pK = Ow(iK, wK),
          aK = this.writer.getPos(),
          AK = aK + this.boxWriter.measureBox(pK);
        let XK = AK + 8,
          rK = 1 / 0;
        for (let sK = 0; sK < wK.length; sK++) {
          const KK = wK[sK];
          (0, VK.N)(KK.currentChunk), (0, VK.N)(null !== KK.startTimestampOffset), KK.currentChunk.offset = XK, KK.currentChunk.moofOffset = aK, KK.currentChunk.trafIndex = sK, KK.currentChunk.startTimestamp -= KK.startTimestampOffset;
          for (const wK of KK.currentChunk.samples) XK += wK.size, wK.timestamp -= KK.startTimestampOffset, wK.decodeTimestamp -= KK.startTimestampOffset;
          rK = Math.min(rK, KK.currentChunk.startTimestamp)
        }
        const QK = XK - AK,
          WK = QK >= 2 ** 32;
        if (WK)
          for (const VK of wK) VK.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const UK = Ow(iK, wK);
        if (this.boxWriter.writeBox(UK), this.formatOptions.onMoof) {
          const {
            data: KK,
            start: wK
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(KK, wK, rK)
        }(0, VK.N)(this.writer.getPos() === AK), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const vK = xK(WK);
        vK.size = QK, this.boxWriter.writeBox(vK), this.writer.seek(AK + (WK ? 16 : 8));
        for (const VK of wK)
          for (const KK of VK.currentChunk.samples) this.writer.write(KK.data), KK.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: KK,
            start: wK
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(KK, wK)
        }
        for (const VK of wK) VK.finalizedChunks.push(VK.currentChunk), this.finalizedChunks.push(VK.currentChunk), VK.currentChunk = null;
        KK && await this.writer.flush()
      }
      async registerSampleFastStartReserve(KK, wK) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(KK, wK)) : KK.sampleQueue.push(wK)
      }
      async createFastStartReserveMdat() {
        (0, VK.N)(this.writer), (0, VK.N)(this.boxWriter), this.ensureOneEnabledTrack();
        const KK = yK(this),
          wK = this.boxWriter.measureBox(KK) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, VK.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize + wK), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = xK(!0), this.boxWriter.writeBox(this.mdat);
        for (const iK of this.trackDatas) {
          for (const KK of iK.sampleQueue) await this.addSampleToTrack(iK, KK);
          iK.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, VK.N)("reserve" === this.fastStart);
        let KK = 0;
        for (const wK of this.trackDatas) {
          const iK = wK.track.metadata.maximumPacketCount;
          (0, VK.N)(void 0 !== iK), KK += 8 * Math.ceil(2 / 3 * iK), KK += 4 * iK, KK += 8 * Math.ceil(2 / 3 * iK), KK += 12 * Math.ceil(2 / 3 * iK), KK += 4 * iK, KK += 8 * iK
        }
        return KK
      }
      async onTrackClose(KK) {
        const wK = await this.mutex.acquire(),
          iK = this.trackDatas.find((wK => wK.track === KK));
        iK && (iK.closed = !0, "subtitle" === iK.type && "webvtt" === KK.source._codec && await this.processWebVTTCues(iK, 1 / 0), this.processTimestamps(iK)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), wK()
      }
      ensureOneEnabledTrack() {
        for (const KK of ["video", "audio", "subtitle"]) {
          const wK = this.trackDatas.filter((wK => wK.type === KK));
          if (0 === wK.length) continue;
          if (!wK.some((KK => !1 !== KK.track.metadata.disposition?.default))) {
            const KK = wK[0];
            KK.track.metadata.disposition = {
              ...KK.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, VK.N)(this.isFragmented);
        const KK = await this.mutex.acquire();
        try {
          for (const KK of this.trackDatas) "subtitle" === KK.type && "webvtt" === KK.track.source._codec && await this.processWebVTTCues(KK, 1 / 0), this.processTimestamps(KK);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          KK()
        }
      }
      async finalize() {
        const KK = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const iK of this.trackDatas) iK.closed = !0, "subtitle" === iK.type && "webvtt" === iK.track.source._codec && await this.processWebVTTCues(iK, 1 / 0), this.processTimestamps(iK);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const iK of this.trackDatas) {
            await this.finalizeCurrentChunk(iK);
            const KK = ti(iK);
            if (KK > 0) {
              let wK = 0;
              for (const KK of iK.samples) wK += KK.size;
              iK.avgBitrate = Math.round(8 * wK / KK)
            } else iK.avgBitrate = 0;
            let wK = 0,
              pK = 0,
              aK = 0;
            for (let AK = 0; AK < iK.samples.length; AK++) {
              const KK = iK.samples[AK];
              for (pK += KK.size; KK.decodeTimestamp - iK.samples[wK].decodeTimestamp >= 1;) pK -= iK.samples[wK].size, wK++;
              aK = Math.max(aK, pK)
            }
            if (iK.maxBitrate = 8 * aK, null !== iK.startTimestampOffset)
              for (let AK = 0; AK < iK.samples.length; AK++) {
                const KK = iK.samples[AK];
                KK.timestamp -= iK.startTimestampOffset, KK.decodeTimestamp -= iK.startTimestampOffset
              }
          }
        if ((0, VK.N)(this.writer), (0, VK.N)(this.boxWriter), "in-memory" === this.fastStart) {
          let KK;
          this.mdat = xK(!1);
          for (let iK = 0; iK < 2; iK++) {
            const wK = yK(this),
              iK = this.boxWriter.measureBox(wK);
            KK = this.boxWriter.measureBox(this.mdat);
            let pK = this.writer.getPos() + iK + KK;
            for (const aK of this.finalizedChunks) {
              aK.offset = pK;
              for (const {
                  data: wK
                }
                of aK.samples)(0, VK.N)(wK), pK += wK.byteLength, KK += wK.byteLength
            }
            if (pK < 2 ** 32) break;
            KK >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const wK = yK(this);
          if (this.boxWriter.writeBox(wK), this.formatOptions.onMoov) {
            const {
              data: KK,
              start: wK
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(KK, wK)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = KK, this.boxWriter.writeBox(this.mdat);
          for (const iK of this.finalizedChunks)
            for (const KK of iK.samples)(0, VK.N)(KK.data), this.writer.write(KK.data), KK.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: KK,
              start: wK
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(KK, wK)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const KK = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(FK()), this.boxWriter.writeBox(ZK(this, KK))
          } else {
            const KK = this.writer.getPos(),
              iK = (wK = this.trackDatas, eK("mfra", void 0, [...wK.map(xw), yw()]));
            this.boxWriter.writeBox(iK);
            const pK = this.writer.getPos() - KK;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(pK)
          }
        else {
          (0, VK.N)(this.mdat);
          const KK = this.boxWriter.offsets.get(this.mdat);
          (0, VK.N)(void 0 !== KK);
          const wK = this.writer.getPos() - KK;
          if (this.mdat.size = wK, this.mdat.largeSize = wK >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: KK,
              start: wK
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(KK, wK)
          }
          const iK = yK(this);
          if ("reserve" === this.fastStart) {
            (0, VK.N)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(iK);
            const KK = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: KK
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(iK);
          if (this.formatOptions.onMoov) {
            const {
              data: KK,
              start: wK
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(KK, wK)
          }
        }
        var wK;
        KK()
      }
    }
    class ci {
      constructor(KK) {
        this.value = KK
      }
    }
    class Pi {
      constructor(KK) {
        this.value = KK
      }
    }
    class ui {
      constructor(KK) {
        this.value = KK
      }
    }
    class Yi {
      constructor(KK) {
        this.value = KK
      }
    }
    var qi;
    ! function(KK) {
      KK[KK.EBML = 440786851] = "EBML", KK[KK.EBMLVersion = 17030] = "EBMLVersion", KK[KK.EBMLReadVersion = 17143] = "EBMLReadVersion", KK[KK.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", KK[KK.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", KK[KK.DocType = 17026] = "DocType", KK[KK.DocTypeVersion = 17031] = "DocTypeVersion", KK[KK.DocTypeReadVersion = 17029] = "DocTypeReadVersion", KK[KK.Void = 236] = "Void", KK[KK.Segment = 408125543] = "Segment", KK[KK.SeekHead = 290298740] = "SeekHead", KK[KK.Seek = 19899] = "Seek", KK[KK.SeekID = 21419] = "SeekID", KK[KK.SeekPosition = 21420] = "SeekPosition", KK[KK.Duration = 17545] = "Duration", KK[KK.Info = 357149030] = "Info", KK[KK.TimestampScale = 2807729] = "TimestampScale", KK[KK.MuxingApp = 19840] = "MuxingApp", KK[KK.WritingApp = 22337] = "WritingApp", KK[KK.Tracks = 374648427] = "Tracks", KK[KK.TrackEntry = 174] = "TrackEntry", KK[KK.TrackNumber = 215] = "TrackNumber", KK[KK.TrackUID = 29637] = "TrackUID", KK[KK.TrackType = 131] = "TrackType", KK[KK.FlagEnabled = 185] = "FlagEnabled", KK[KK.FlagDefault = 136] = "FlagDefault", KK[KK.FlagForced = 21930] = "FlagForced", KK[KK.FlagOriginal = 21934] = "FlagOriginal", KK[KK.FlagHearingImpaired = 21931] = "FlagHearingImpaired", KK[KK.FlagVisualImpaired = 21932] = "FlagVisualImpaired", KK[KK.FlagCommentary = 21935] = "FlagCommentary", KK[KK.FlagLacing = 156] = "FlagLacing", KK[KK.Name = 21358] = "Name", KK[KK.Language = 2274716] = "Language", KK[KK.LanguageBCP47 = 2274717] = "LanguageBCP47", KK[KK.CodecID = 134] = "CodecID", KK[KK.CodecPrivate = 25506] = "CodecPrivate", KK[KK.CodecDelay = 22186] = "CodecDelay", KK[KK.SeekPreRoll = 22203] = "SeekPreRoll", KK[KK.DefaultDuration = 2352003] = "DefaultDuration", KK[KK.Video = 224] = "Video", KK[KK.PixelWidth = 176] = "PixelWidth", KK[KK.PixelHeight = 186] = "PixelHeight", KK[KK.DisplayWidth = 21680] = "DisplayWidth", KK[KK.DisplayHeight = 21690] = "DisplayHeight", KK[KK.DisplayUnit = 21682] = "DisplayUnit", KK[KK.AlphaMode = 21440] = "AlphaMode", KK[KK.Audio = 225] = "Audio", KK[KK.SamplingFrequency = 181] = "SamplingFrequency", KK[KK.Channels = 159] = "Channels", KK[KK.BitDepth = 25188] = "BitDepth", KK[KK.SimpleBlock = 163] = "SimpleBlock", KK[KK.BlockGroup = 160] = "BlockGroup", KK[KK.Block = 161] = "Block", KK[KK.BlockAdditions = 30113] = "BlockAdditions", KK[KK.BlockMore = 166] = "BlockMore", KK[KK.BlockAdditional = 165] = "BlockAdditional", KK[KK.BlockAddID = 238] = "BlockAddID", KK[KK.BlockDuration = 155] = "BlockDuration", KK[KK.ReferenceBlock = 251] = "ReferenceBlock", KK[KK.Cluster = 524531317] = "Cluster", KK[KK.Timestamp = 231] = "Timestamp", KK[KK.Cues = 475249515] = "Cues", KK[KK.CuePoint = 187] = "CuePoint", KK[KK.CueTime = 179] = "CueTime", KK[KK.CueTrackPositions = 183] = "CueTrackPositions", KK[KK.CueTrack = 247] = "CueTrack", KK[KK.CueClusterPosition = 241] = "CueClusterPosition", KK[KK.Colour = 21936] = "Colour", KK[KK.MatrixCoefficients = 21937] = "MatrixCoefficients", KK[KK.TransferCharacteristics = 21946] = "TransferCharacteristics", KK[KK.Primaries = 21947] = "Primaries", KK[KK.Range = 21945] = "Range", KK[KK.Projection = 30320] = "Projection", KK[KK.ProjectionType = 30321] = "ProjectionType", KK[KK.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", KK[KK.ProjectionPosePitch = 30324] = "ProjectionPosePitch", KK[KK.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", KK[KK.Attachments = 423732329] = "Attachments", KK[KK.AttachedFile = 24999] = "AttachedFile", KK[KK.FileDescription = 18046] = "FileDescription", KK[KK.FileName = 18030] = "FileName", KK[KK.FileMediaType = 18016] = "FileMediaType", KK[KK.FileData = 18012] = "FileData", KK[KK.FileUID = 18094] = "FileUID", KK[KK.Chapters = 272869232] = "Chapters", KK[KK.Tags = 307544935] = "Tags", KK[KK.Tag = 29555] = "Tag", KK[KK.Targets = 25536] = "Targets", KK[KK.TargetTypeValue = 26826] = "TargetTypeValue", KK[KK.TargetType = 25546] = "TargetType", KK[KK.TagTrackUID = 25541] = "TagTrackUID", KK[KK.TagEditionUID = 25545] = "TagEditionUID", KK[KK.TagChapterUID = 25540] = "TagChapterUID", KK[KK.TagAttachmentUID = 25542] = "TagAttachmentUID", KK[KK.SimpleTag = 26568] = "SimpleTag", KK[KK.TagName = 17827] = "TagName", KK[KK.TagLanguage = 17530] = "TagLanguage", KK[KK.TagString = 17543] = "TagString", KK[KK.TagBinary = 17541] = "TagBinary", KK[KK.ContentEncodings = 28032] = "ContentEncodings", KK[KK.ContentEncoding = 25152] = "ContentEncoding", KK[KK.ContentEncodingOrder = 20529] = "ContentEncodingOrder", KK[KK.ContentEncodingScope = 20530] = "ContentEncodingScope", KK[KK.ContentCompression = 20532] = "ContentCompression", KK[KK.ContentCompAlgo = 16980] = "ContentCompAlgo", KK[KK.ContentCompSettings = 16981] = "ContentCompSettings", KK[KK.ContentEncryption = 20533] = "ContentEncryption"
    }(qi || (qi = {}));
    qi.EBML, qi.Segment, qi.SeekHead, qi.Info, qi.Cluster, qi.Tracks, qi.Cues, qi.Attachments, qi.Chapters, qi.Tags;
    const gi = KK => KK < 256 ? 1 : KK < 65536 ? 2 : KK < 1 << 24 ? 3 : KK < 2 ** 32 ? 4 : KK < 2 ** 40 ? 5 : 6,
      Ii = KK => KK < 256n ? 1 : KK < 65536n ? 2 : KK < 1n << 24n ? 3 : KK < 1n << 32n ? 4 : KK < 1n << 40n ? 5 : KK < 1n << 48n ? 6 : KK < 1n << 56n ? 7 : 8,
      Li = KK => KK >= -64 && KK < 64 ? 1 : KK >= -8192 && KK < 8192 ? 2 : KK >= -1048576 && KK < 1 << 20 ? 3 : KK >= -(1 << 27) && KK < 1 << 27 ? 4 : KK >= -(2 ** 34) && KK < 2 ** 34 ? 5 : 6;
    class Hi {
      constructor(KK) {
        this.writer = KK, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(KK) {
        this.helperView.setUint8(0, KK), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(KK) {
        this.helperView.setFloat32(0, KK, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(KK) {
        this.helperView.setFloat64(0, KK, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gi(KK),
          iK = 0;
        switch (wK) {
          case 6:
            this.helperView.setUint8(iK++, KK / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(iK++, KK / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(iK++, KK >> 24);
          case 3:
            this.helperView.setUint8(iK++, KK >> 16);
          case 2:
            this.helperView.setUint8(iK++, KK >> 8);
          case 1:
            this.helperView.setUint8(iK++, KK);
            break;
          default:
            throw new Error("Bad unsigned int size " + wK)
        }
        this.writer.write(this.helper.subarray(0, iK))
      }
      writeUnsignedBigInt(KK) {
        let wK = 0;
        for (let iK = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ii(KK)) - 1; iK >= 0; iK--) this.helperView.setUint8(wK++, Number(KK >> BigInt(8 * iK) & 0xffn));
        this.writer.write(this.helper.subarray(0, wK))
      }
      writeSignedInt(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Li(KK);
        KK < 0 && (KK += 2 ** (8 * wK)), this.writeUnsignedInt(KK, wK)
      }
      writeVarInt(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (KK => {
            if (KK < 127) return 1;
            if (KK < 16383) return 2;
            if (KK < 2097151) return 3;
            if (KK < 268435455) return 4;
            if (KK < 2 ** 35 - 1) return 5;
            if (KK < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + KK)
          })(KK),
          iK = 0;
        switch (wK) {
          case 1:
            this.helperView.setUint8(iK++, 128 | KK);
            break;
          case 2:
            this.helperView.setUint8(iK++, 64 | KK >> 8), this.helperView.setUint8(iK++, KK);
            break;
          case 3:
            this.helperView.setUint8(iK++, 32 | KK >> 16), this.helperView.setUint8(iK++, KK >> 8), this.helperView.setUint8(iK++, KK);
            break;
          case 4:
            this.helperView.setUint8(iK++, 16 | KK >> 24), this.helperView.setUint8(iK++, KK >> 16), this.helperView.setUint8(iK++, KK >> 8), this.helperView.setUint8(iK++, KK);
            break;
          case 5:
            this.helperView.setUint8(iK++, 8 | KK / 2 ** 32 & 7), this.helperView.setUint8(iK++, KK >> 24), this.helperView.setUint8(iK++, KK >> 16), this.helperView.setUint8(iK++, KK >> 8), this.helperView.setUint8(iK++, KK);
            break;
          case 6:
            this.helperView.setUint8(iK++, 4 | KK / 2 ** 40 & 3), this.helperView.setUint8(iK++, KK / 2 ** 32 | 0), this.helperView.setUint8(iK++, KK >> 24), this.helperView.setUint8(iK++, KK >> 16), this.helperView.setUint8(iK++, KK >> 8), this.helperView.setUint8(iK++, KK);
            break;
          default:
            throw new Error("Bad EBML varint size " + wK)
        }
        this.writer.write(this.helper.subarray(0, iK))
      }
      writeAsciiString(KK) {
        this.writer.write(new Uint8Array(KK.split("").map((KK => KK.charCodeAt(0)))))
      }
      writeEBML(KK) {
        if (null !== KK)
          if (KK instanceof Uint8Array) this.writer.write(KK);
          else if (Array.isArray(KK))
          for (const wK of KK) this.writeEBML(wK);
        else if (this.offsets.set(KK, this.writer.getPos()), this.writeUnsignedInt(KK.id), Array.isArray(KK.data)) {
          const wK = this.writer.getPos(),
            iK = -1 === KK.size ? 1 : KK.size ?? 4; - 1 === KK.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + iK);
          const pK = this.writer.getPos();
          if (this.dataOffsets.set(KK, pK), this.writeEBML(KK.data), -1 !== KK.size) {
            const KK = this.writer.getPos() - pK,
              aK = this.writer.getPos();
            this.writer.seek(wK), this.writeVarInt(KK, iK), this.writer.seek(aK)
          }
        } else if ("number" === typeof KK.data) {
          const wK = KK.size ?? gi(KK.data);
          this.writeVarInt(wK), this.writeUnsignedInt(KK.data, wK)
        } else if ("bigint" === typeof KK.data) {
          const wK = KK.size ?? Ii(KK.data);
          this.writeVarInt(wK), this.writeUnsignedBigInt(KK.data, wK)
        } else if ("string" === typeof KK.data) this.writeVarInt(KK.data.length), this.writeAsciiString(KK.data);
        else if (KK.data instanceof Uint8Array) this.writeVarInt(KK.data.byteLength, KK.size), this.writer.write(KK.data);
        else if (KK.data instanceof ci) this.writeVarInt(4), this.writeFloat32(KK.data.value);
        else if (KK.data instanceof Pi) this.writeVarInt(8), this.writeFloat64(KK.data.value);
        else if (KK.data instanceof ui) {
          const wK = KK.size ?? Li(KK.data.value);
          this.writeVarInt(wK), this.writeSignedInt(KK.data.value, wK)
        } else if (KK.data instanceof Yi) {
          const wK = VK.ld.encode(KK.data.value);
          this.writeVarInt(wK.length), this.writer.write(wK)
        } else(0, VK.K)(KK.data)
      }
    }
    const Ni = {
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
    const bi = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Ci extends jK {
      constructor(KK, wK) {
        super(KK), this.trackDatas = [], this.allTracksKnown = (0, VK.Kc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = wK
      }
      async start() {
        const KK = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Hi(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const wK of this.output.tracks) wK.isVideoTrack() && wK.metadata.decoderConfig ? this.getVideoTrackData(wK, wK.metadata.primingPacket ?? null, {
          decoderConfig: wK.metadata.decoderConfig
        }) : wK.isAudioTrack() && wK.metadata.decoderConfig && this.getAudioTrackData(wK, wK.metadata.primingPacket ?? null, {
          decoderConfig: wK.metadata.decoderConfig
        });
        KK()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const KK = {
          id: qi.EBML,
          data: [{
            id: qi.EBMLVersion,
            data: 1
          }, {
            id: qi.EBMLReadVersion,
            data: 1
          }, {
            id: qi.EBMLMaxIDLength,
            data: 4
          }, {
            id: qi.EBMLMaxSizeLength,
            data: 8
          }, {
            id: qi.DocType,
            data: this.format instanceof yi ? "webm" : "matroska"
          }, {
            id: qi.DocTypeVersion,
            data: 4
          }, {
            id: qi.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(KK), this.format._options.onEbmlHeader) {
          const {
            data: KK,
            start: wK
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(KK, wK)
        }
      }
      maybeCreateSeekHead(KK) {
        if (this.format._options.appendOnly) return;
        const wK = new Uint8Array([28, 83, 187, 107]),
          iK = new Uint8Array([21, 73, 169, 102]),
          pK = new Uint8Array([22, 84, 174, 107]),
          aK = new Uint8Array([25, 65, 164, 105]),
          AK = new Uint8Array([18, 84, 195, 103]),
          XK = {
            id: qi.SeekHead,
            data: [{
              id: qi.Seek,
              data: [{
                id: qi.SeekID,
                data: iK
              }, {
                id: qi.SeekPosition,
                size: 5,
                data: KK ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: qi.Seek,
              data: [{
                id: qi.SeekID,
                data: pK
              }, {
                id: qi.SeekPosition,
                size: 5,
                data: KK ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: qi.Seek,
              data: [{
                id: qi.SeekID,
                data: aK
              }, {
                id: qi.SeekPosition,
                size: 5,
                data: KK ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: qi.Seek,
              data: [{
                id: qi.SeekID,
                data: AK
              }, {
                id: qi.SeekPosition,
                size: 5,
                data: KK ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: qi.Seek,
              data: [{
                id: qi.SeekID,
                data: wK
              }, {
                id: qi.SeekPosition,
                size: 5,
                data: KK ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = XK
      }
      createSegmentInfo() {
        const KK = {
          id: qi.Duration,
          data: new Pi(0)
        };
        this.segmentDuration = KK;
        const wK = {
          id: qi.Info,
          data: [{
            id: qi.TimestampScale,
            data: 1e6
          }, {
            id: qi.MuxingApp,
            data: PK.c
          }, {
            id: qi.WritingApp,
            data: PK.c
          }, this.format._options.appendOnly ? null : KK]
        };
        this.segmentInfo = wK
      }
      createTracks() {
        const KK = {
          id: qi.Tracks,
          data: []
        };
        this.tracksElement = KK;
        for (const wK of this.trackDatas) {
          let iK = Ni[wK.track.source._codec];
          (0, VK.N)(iK), "audio" === wK.type && "dts" === wK.track.source._codec && ("dtse" === wK.info.decoderConfig.codec ? iK = "A_DTS/EXPRESS" : "dtsl" === wK.info.decoderConfig.codec && (iK = "A_DTS/LOSSLESS"));
          let pK = 0;
          if ("audio" === wK.type && "opus" === wK.track.source._codec) {
            pK = 8e7;
            const KK = wK.info.decoderConfig.description;
            if (KK) {
              const wK = (0, VK.sd)(KK),
                iK = (0, tK.jb)(wK);
              pK = Math.round(iK.preSkip / aK.g * 1e9)
            }
          }
          KK.data.push({
            id: qi.TrackEntry,
            data: [{
              id: qi.TrackNumber,
              data: wK.track.id
            }, {
              id: qi.TrackUID,
              data: wK.track.id
            }, {
              id: qi.TrackType,
              data: bi[wK.type]
            }, !1 === wK.track.metadata.disposition?.default ? {
              id: qi.FlagDefault,
              data: 0
            } : null, wK.track.metadata.disposition?.forced ? {
              id: qi.FlagForced,
              data: 1
            } : null, wK.track.metadata.disposition?.hearingImpaired ? {
              id: qi.FlagHearingImpaired,
              data: 1
            } : null, wK.track.metadata.disposition?.visuallyImpaired ? {
              id: qi.FlagVisualImpaired,
              data: 1
            } : null, wK.track.metadata.disposition?.original ? {
              id: qi.FlagOriginal,
              data: 1
            } : null, wK.track.metadata.disposition?.commentary ? {
              id: qi.FlagCommentary,
              data: 1
            } : null, {
              id: qi.FlagLacing,
              data: 0
            }, {
              id: qi.Language,
              data: wK.track.metadata.languageCode ?? VK.C
            }, {
              id: qi.CodecID,
              data: iK
            }, wK.codecPrivate ? {
              id: qi.CodecPrivate,
              data: (0, VK.sd)(wK.codecPrivate)
            } : null, pK > 0 ? {
              id: qi.SeekPreRoll,
              data: pK
            } : null, void 0 !== wK.track.metadata.name ? {
              id: qi.Name,
              data: new Yi(wK.track.metadata.name)
            } : null, "video" === wK.type ? this.videoSpecificTrackInfo(wK) : null, "audio" === wK.type ? this.audioSpecificTrackInfo(wK) : null, "subtitle" === wK.type ? this.subtitleSpecificTrackInfo(wK) : null]
          })
        }
      }
      videoSpecificTrackInfo(KK) {
        const {
          frameRate: wK,
          transformationMatrix: iK
        } = KK.track.metadata, pK = [wK ? {
          id: qi.DefaultDuration,
          data: 1e9 / wK
        } : null];
        let aK, AK, XK;
        if (iK) {
          aK = (0, VK.pb)(iK);
          const KK = (0, VK.Cc)((0, VK.Qc)(-aK), iK);
          AK = Math.sign(KK[0]), XK = Math.sign(KK[4]), -1 === XK && (XK = 1, AK = -AK, aK = (0, VK.Dc)(aK + 180))
        } else aK = KK.track.metadata.rotation ?? 0, AK = KK.track.metadata.flip ? -1 : 1, XK = 1;
        const rK = aK ? (0, VK.Dc)(-1 === AK ? aK : -aK) : 0,
          QK = Math.round(Math.acos(AK) * VK.r),
          WK = Math.round(Math.acos(XK) * VK.r),
          UK = !!KK.info.aspectRatio && KK.info.aspectRatio.num * KK.info.height !== KK.info.aspectRatio.den * KK.info.width,
          vK = KK.info.decoderConfig.colorSpace,
          sK = {
            id: qi.Video,
            data: [{
              id: qi.PixelWidth,
              data: KK.info.width
            }, {
              id: qi.PixelHeight,
              data: KK.info.height
            }, UK ? {
              id: qi.DisplayWidth,
              data: KK.info.aspectRatio.num
            } : null, UK ? {
              id: qi.DisplayHeight,
              data: KK.info.aspectRatio.den
            } : null, UK ? {
              id: qi.DisplayUnit,
              data: 3
            } : null, KK.info.alphaMode ? {
              id: qi.AlphaMode,
              data: 1
            } : null, (0, VK.kb)(vK) ? null : {
              id: qi.Colour,
              data: [{
                id: qi.MatrixCoefficients,
                data: null != vK?.matrix ? VK.n[vK.matrix] : 2
              }, {
                id: qi.TransferCharacteristics,
                data: null != vK?.transfer ? VK.u[vK.transfer] : 2
              }, {
                id: qi.Primaries,
                data: null != vK?.primaries ? VK.f[vK.primaries] : 2
              }, {
                id: qi.Range,
                data: null != vK?.fullRange ? vK.fullRange ? 2 : 1 : 0
              }]
            }, rK || QK || WK ? {
              id: qi.Projection,
              data: [{
                id: qi.ProjectionType,
                data: 0
              }, QK ? {
                id: qi.ProjectionPoseYaw,
                data: new ci(QK)
              } : null, WK ? {
                id: qi.ProjectionPosePitch,
                data: new ci(WK)
              } : null, rK ? {
                id: qi.ProjectionPoseRoll,
                data: new ci((rK + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return pK.push(sK), pK
      }
      audioSpecificTrackInfo(KK) {
        const wK = aK.k.includes(KK.track.source._codec) ? (0, aK.P)(KK.track.source._codec) : null;
        return [{
          id: qi.Audio,
          data: [{
            id: qi.SamplingFrequency,
            data: new ci(KK.info.sampleRate)
          }, {
            id: qi.Channels,
            data: KK.info.numberOfChannels
          }, wK ? {
            id: qi.BitDepth,
            data: 8 * wK.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(KK) {
        return []
      }
      maybeCreateTags() {
        const KK = [],
          wK = (wK, iK) => {
            KK.push({
              id: qi.SimpleTag,
              data: [{
                id: qi.TagName,
                data: new Yi(wK)
              }, "string" === typeof iK ? {
                id: qi.TagString,
                data: new Yi(iK)
              } : {
                id: qi.TagBinary,
                data: iK
              }]
            })
          },
          iK = this.output._metadataTags,
          pK = new Set;
        for (const {
            key: aK,
            value: AK
          }
          of(0, VK.lc)(iK)) switch (aK) {
          case "title":
            wK("TITLE", AK), pK.add("TITLE");
            break;
          case "description":
            wK("DESCRIPTION", AK), pK.add("DESCRIPTION");
            break;
          case "artist":
            wK("ARTIST", AK), pK.add("ARTIST");
            break;
          case "album":
            wK("ALBUM", AK), pK.add("ALBUM");
            break;
          case "albumArtist":
            wK("ALBUM_ARTIST", AK), pK.add("ALBUM_ARTIST");
            break;
          case "genre":
            wK("GENRE", AK), pK.add("GENRE");
            break;
          case "beatsPerMinute":
            wK("BPM", AK.toString()), pK.add("BPM");
            break;
          case "comment":
            wK("COMMENT", AK), pK.add("COMMENT");
            break;
          case "lyrics":
            wK("LYRICS", AK), pK.add("LYRICS");
            break;
          case "date":
            wK("DATE", AK.toISOString().slice(0, 10)), pK.add("DATE");
            break;
          case "trackNumber":
            wK("PART_NUMBER", void 0 !== iK.tracksTotal ? `${AK}/${iK.tracksTotal}` : AK.toString()), pK.add("PART_NUMBER");
            break;
          case "discNumber":
            wK("DISC", void 0 !== iK.discsTotal ? `${AK}/${iK.discsTotal}` : AK.toString()), pK.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, VK.K)(aK)
        }
        if (iK.raw)
          for (const aK in iK.raw) {
            const KK = iK.raw[aK];
            null == KK || pK.has(aK) || ("string" === typeof KK || KK instanceof Uint8Array) && wK(aK, KK)
          }
        0 !== KK.length && (this.tagsElement = {
          id: qi.Tags,
          data: [{
            id: qi.Tag,
            data: [{
              id: qi.Targets,
              data: [{
                id: qi.TargetTypeValue,
                data: 50
              }, {
                id: qi.TargetType,
                data: "MOVIE"
              }]
            }, ...KK]
          }]
        })
      }
      maybeCreateAttachments() {
        const KK = this.output._metadataTags,
          wK = [],
          iK = new Set,
          pK = KK.images ?? [];
        for (const aK of pK) {
          let KK, pK = aK.name;
          if (void 0 === pK) {
            pK = ("coverFront" === aK.kind ? "cover" : "coverBack" === aK.kind ? "back" : "image") + ((0, VK.Bb)(aK.mimeType) ?? "")
          }
          for (;;) {
            KK = 0n;
            for (let wK = 0; wK < 8; wK++) KK <<= 8n, KK |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== KK && !iK.has(KK)) break
          }
          iK.add(KK), wK.push({
            id: qi.AttachedFile,
            data: [void 0 !== aK.description ? {
              id: qi.FileDescription,
              data: new Yi(aK.description)
            } : null, {
              id: qi.FileName,
              data: new Yi(pK)
            }, {
              id: qi.FileMediaType,
              data: aK.mimeType
            }, {
              id: qi.FileData,
              data: aK.data
            }, {
              id: qi.FileUID,
              data: KK
            }]
          })
        }
        for (const [aK, AK] of Object.entries(KK.raw ?? {})) {
          if (!(AK instanceof sK.b)) continue;
          /^\d+$/.test(aK) && (pK.find((KK => KK.mimeType === AK.mimeType && (0, VK.ud)(KK.data, AK.data))) || wK.push({
            id: qi.AttachedFile,
            data: [void 0 !== AK.description ? {
              id: qi.FileDescription,
              data: new Yi(AK.description)
            } : null, {
              id: qi.FileName,
              data: new Yi(AK.name ?? "")
            }, {
              id: qi.FileMediaType,
              data: AK.mimeType ?? ""
            }, {
              id: qi.FileData,
              data: AK.data
            }, {
              id: qi.FileUID,
              data: BigInt(aK)
            }]
          }))
        }
        0 !== wK.length && (this.attachmentsElement = {
          id: qi.Attachments,
          data: wK
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const KK = {
          id: qi.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = KK, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(KK), this.format._options.onSegmentHeader) {
          const {
            data: KK,
            start: wK
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(KK, wK)
        }
      }
      createCues() {
        this.cues = {
          id: qi.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, VK.N)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const KK of this.output.tracks)
          if (!KK.source._closed && !this.trackDatas.some((wK => wK.track === KK))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const KK = this.trackDatas.map((KK => {
          if ("video" === KK.type) return KK.info.decoderConfig.codec;
          if ("audio" === KK.type) return KK.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [KK.track.source._codec]
        }));
        return (KK => {
          let wK = (KK.hasVideo ? "video/" : KK.hasAudio ? "audio/" : "application/") + (KK.isWebM ? "webm" : "x-matroska");
          KK.codecStrings.length > 0 && (wK += `; codecs="${[...new Set(KK.codecStrings.filter(Boolean))].join(", ")}"`);
          return wK
        })({
          isWebM: this.format instanceof yi,
          hasVideo: this.trackDatas.some((KK => "video" === KK.type)),
          hasAudio: this.trackDatas.some((KK => "audio" === KK.type)),
          codecStrings: KK
        })
      }
      getVideoTrackData(KK, wK, iK) {
        const pK = this.trackDatas.find((wK => wK.track === KK));
        if (pK) return pK;
        (0, aK.X)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig), (0, VK.N)(void 0 !== iK.decoderConfig.codedWidth), (0, VK.N)(void 0 !== iK.decoderConfig.codedHeight);
        const AK = iK.decoderConfig.displayAspectWidth,
          XK = iK.decoderConfig.displayAspectHeight,
          rK = void 0 === AK || void 0 === XK ? null : (0, VK.gd)({
            num: AK,
            den: XK
          }),
          QK = {
            track: KK,
            type: "video",
            info: {
              width: iK.decoderConfig.codedWidth,
              height: iK.decoderConfig.codedHeight,
              aspectRatio: rK,
              decoderConfig: iK.decoderConfig,
              alphaMode: KK.metadata.canBeTransparent || (wK ? !!wK.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: iK.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === KK.source._codec ? QK.codecPrivate = new Uint8Array((0, aK.C)(QK.info.decoderConfig.codec)) : "av1" === KK.source._codec ? QK.codecPrivate = new Uint8Array((0, aK.A)(QK.info.decoderConfig.codec)) : "prores" === KK.source._codec && (QK.codecPrivate = VK.ld.encode(iK.decoderConfig.codec)), this.trackDatas.push(QK), this.trackDatas.sort(((KK, wK) => KK.track.id - wK.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), QK
      }
      getAudioTrackData(KK, wK, iK) {
        const AK = this.trackDatas.find((wK => wK.track === KK));
        if (AK) return AK;
        (0, aK.T)(iK, KK.source._codec), (0, VK.N)(iK), (0, VK.N)(iK.decoderConfig);
        const XK = {
          ...iK.decoderConfig
        };
        let QK = !1;
        if ("aac" === KK.source._codec && !XK.description) {
          if (!wK) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const KK = Ui(rK.tempFromBytes(wK.data));
          if (!KK) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const iK = pK.g[KK.samplingFrequencyIndex],
            aK = pK.d[KK.channelConfiguration];
          if (void 0 === iK || void 0 === aK) throw new Error("Invalid ADTS frame header.");
          XK.description = (0, pK.j)({
            objectType: KK.objectType,
            outputSampleRate: iK,
            outputNumberOfChannels: aK
          }), QK = !0
        }
        const WK = {
          track: KK,
          type: "audio",
          info: {
            numberOfChannels: iK.decoderConfig.numberOfChannels,
            sampleRate: iK.decoderConfig.sampleRate,
            decoderConfig: XK,
            requiresAdtsStripping: QK
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: XK.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(WK), this.trackDatas.sort(((KK, wK) => KK.track.id - wK.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), WK
      }
      getSubtitleTrackData(KK, wK) {
        const iK = this.trackDatas.find((wK => wK.track === KK));
        if (iK) return iK;
        (0, aK.U)(wK), (0, VK.N)(wK), (0, VK.N)(wK.config);
        const pK = {
          track: KK,
          type: "subtitle",
          info: {
            config: wK.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: VK.ld.encode(wK.config.description),
          closed: !1
        };
        return this.trackDatas.push(pK), this.trackDatas.sort(((KK, wK) => KK.track.id - wK.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), pK
      }
      async addEncodedVideoPacket(KK, wK, iK) {
        const pK = await this.mutex.acquire();
        try {
          const pK = this.getVideoTrackData(KK, wK, iK);
          pK.info.alphaMode ??= !!wK.sideData.alpha;
          let aK = wK.data;
          if ("prores" === KK.source._codec) {
            if (aK.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            aK = aK.subarray(8)
          }
          const AK = "key" === wK.type;
          this.validateTimestamp(pK.track, wK.timestamp, AK);
          let XK = wK.timestamp,
            rK = wK.duration;
          void 0 !== KK.metadata.frameRate && (XK = (0, VK.Uc)(XK, KK.metadata.frameRate), rK = (0, VK.Uc)(rK, KK.metadata.frameRate));
          const QK = pK.info.alphaMode ? wK.sideData.alpha ?? null : null,
            WK = this.createInternalChunk(aK, XK, rK, wK.type, QK);
          "vp9" === KK.source._codec && this.fixVP9ColorSpace(pK, WK), pK.chunkQueue.push(WK), await this.interleaveChunks()
        } finally {
          pK()
        }
      }
      async addEncodedAudioPacket(KK, wK, iK) {
        const pK = await this.mutex.acquire();
        try {
          const pK = this.getAudioTrackData(KK, wK, iK);
          let aK = wK.data;
          if (pK.info.requiresAdtsStripping) {
            const KK = Ui(rK.tempFromBytes(aK));
            if (!KK) throw new Error("Expected ADTS frame, didn't get one.");
            const wK = null === KK.crcCheck ? 7 : 9;
            aK = aK.subarray(wK)
          }
          const AK = "key" === wK.type;
          this.validateTimestamp(pK.track, wK.timestamp, AK);
          const XK = this.createInternalChunk(aK, wK.timestamp, wK.duration, wK.type);
          pK.chunkQueue.push(XK), await this.interleaveChunks()
        } finally {
          pK()
        }
      }
      async addSubtitleCue(KK, wK, iK) {
        const pK = await this.mutex.acquire();
        try {
          const pK = this.getSubtitleTrackData(KK, iK);
          this.validateTimestamp(pK.track, wK.timestamp, !0);
          let aK = wK.text;
          const AK = Math.round(1e3 * wK.timestamp);
          cK.j.lastIndex = 0, aK = aK.replace(cK.j, (KK => {
            const wK = (0, cK.n)(KK.slice(1, -1)) - AK;
            return `<${(0,cK.h)(wK)}>`
          }));
          const XK = VK.ld.encode(aK),
            rK = `${wK.settings??""}\n${wK.identifier??""}\n${wK.notes??""}`,
            QK = this.createInternalChunk(XK, wK.timestamp, wK.duration, "key", rK.trim() ? VK.ld.encode(rK) : null);
          pK.chunkQueue.push(QK), await this.interleaveChunks()
        } finally {
          pK()
        }
      }
      async interleaveChunks() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (KK || this.allTracksAreKnown()) {
          KK: for (;;) {
            let wK = null,
              iK = 1 / 0;
            for (const aK of this.trackDatas) {
              if (!KK && 0 === aK.chunkQueue.length && !aK.closed) break KK;
              aK.chunkQueue.length > 0 && aK.chunkQueue[0].timestamp < iK && (wK = aK, iK = aK.chunkQueue[0].timestamp)
            }
            if (!wK) break;
            const pK = wK.chunkQueue.shift();
            this.writeBlock(wK, pK)
          }
          KK || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(KK, wK) {
        if ("key" !== wK.type) return;
        if (!KK.info.decoderConfig.colorSpace || !KK.info.decoderConfig.colorSpace.matrix) return;
        const iK = new RK.e(wK.data);
        iK.skipBits(2);
        const pK = iK.readBits(1),
          aK = (iK.readBits(1) << 1) + pK;
        3 === aK && iK.skipBits(1);
        if (iK.readBits(1)) return;
        if (0 !== iK.readBits(1)) return;
        iK.skipBits(2);
        if (4817730 !== iK.readBits(24)) return;
        aK >= 2 && iK.skipBits(1);
        const AK = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [KK.info.decoderConfig.colorSpace.matrix];
        (0, VK.Dd)(wK.data, iK.pos, iK.pos + 3, AK)
      }
      createInternalChunk(KK, wK, iK, pK) {
        return {
          data: KK,
          type: pK,
          timestamp: wK,
          duration: iK,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(KK, wK) {
        this.segment || this.createSegment();
        const iK = Math.round(1e3 * wK.timestamp),
          pK = this.trackDatas.every((iK => {
            if (KK === iK) return "key" === wK.type;
            const pK = iK.chunkQueue[0];
            return pK ? "key" === pK.type : iK.closed
          }));
        let aK = !1;
        if (this.currentCluster) {
          (0, VK.N)(null !== this.currentClusterStartMsTimestamp), (0, VK.N)(null !== this.currentClusterMaxMsTimestamp);
          const KK = iK - this.currentClusterStartMsTimestamp;
          aK = pK && iK > this.currentClusterMaxMsTimestamp && KK >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || KK > 32767
        } else aK = !0;
        aK && this.createNewCluster(iK);
        const AK = iK - this.currentClusterStartMsTimestamp;
        if (AK < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const KK = this.format instanceof yi ? "WebM" : "Matroska";
            XK.c._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${KK}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const rK = new Uint8Array(4),
          QK = new DataView(rK.buffer);
        QK.setUint8(0, 128 | KK.track.id), QK.setInt16(1, AK, !1);
        const WK = Math.round(1e3 * wK.duration);
        if (!!wK.additions || "subtitle" === KK.type) {
          const pK = {
            id: qi.BlockGroup,
            data: [{
              id: qi.Block,
              data: [rK, wK.data]
            }, "delta" === wK.type ? {
              id: qi.ReferenceBlock,
              data: new ui(KK.lastWrittenMsTimestamp - iK)
            } : null, wK.additions ? {
              id: qi.BlockAdditions,
              data: [{
                id: qi.BlockMore,
                data: [{
                  id: qi.BlockAddID,
                  data: 1
                }, {
                  id: qi.BlockAdditional,
                  data: wK.additions
                }]
              }]
            } : null, WK > 0 ? {
              id: qi.BlockDuration,
              data: WK
            } : null]
          };
          this.ebmlWriter.writeEBML(pK)
        } else {
          QK.setUint8(3, Number("key" === wK.type) << 7);
          const KK = {
            id: qi.SimpleBlock,
            data: [rK, wK.data]
          };
          this.ebmlWriter.writeEBML(KK)
        }
        this.startTimestamp = Math.min(this.startTimestamp, iK), this.endTimestamp = Math.max(this.endTimestamp, iK + WK), KK.lastWrittenMsTimestamp = iK, this.trackDatasInCurrentCluster.has(KK) || this.trackDatasInCurrentCluster.set(KK, {
          firstMsTimestamp: iK
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, iK)
      }
      createNewCluster(KK) {
        KK = Math.max(0, KK), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: qi.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: qi.Timestamp,
            data: KK
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = KK, this.currentClusterMaxMsTimestamp = KK, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, VK.N)(this.currentCluster), !this.format._options.appendOnly) {
          const KK = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            wK = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(KK, 5), this.writer.seek(wK)
        }
        if (this.format._options.onCluster) {
          (0, VK.N)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: KK,
            start: wK
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(KK, wK, this.currentClusterStartMsTimestamp / 1e3)
        }
        const KK = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          wK = new Map;
        for (const [pK, {
            firstMsTimestamp: aK
          }] of this.trackDatasInCurrentCluster) wK.has(aK) || wK.set(aK, []), wK.get(aK).push(pK);
        const iK = [...wK.entries()].sort(((KK, wK) => KK[0] - wK[0]));
        for (const [pK, aK] of iK)(0, VK.N)(this.cues), this.cues.data.push({
          id: qi.CuePoint,
          data: [{
            id: qi.CueTime,
            data: Math.max(0, pK)
          }, ...aK.map((wK => ({
            id: qi.CueTrackPositions,
            data: [{
              id: qi.CueTrack,
              data: wK.track.id
            }, {
              id: qi.CueClusterPosition,
              data: KK
            }]
          })))]
        })
      }
      async onTrackClose(KK) {
        const wK = await this.mutex.acquire(),
          iK = this.trackDatas.find((wK => wK.track === KK));
        iK && (iK.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), wK()
      }
      async finalize() {
        const KK = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const wK of this.trackDatas) wK.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, VK.N)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const KK = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(KK, 6);
          const wK = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new Pi(wK), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, VK.N)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        KK()
      }
    }
    const Di = new Uint32Array(256);
    for (let zi = 0; zi < 256; zi++) {
      let KK = zi << 24;
      for (let wK = 0; wK < 8; wK++) KK = 2147483648 & KK ? KK << 1 ^ 79764919 : KK << 1;
      Di[zi] = KK >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Ji = new Uint32Array(256);
    for (let zi = 0; zi < 256; zi++) {
      let KK = zi << 24;
      for (let wK = 0; wK < 8; wK++) KK = 2147483648 & KK ? KK << 1 ^ 79764919 : KK << 1;
      Ji[zi] = KK >>> 0 & 4294967295
    }
    const Mi = KK => {
        let wK = 4294967295;
        for (let iK = 0; iK < KK.length; iK++) {
          const pK = KK[iK];
          wK = (wK << 8 ^ Ji[wK >>> 24 ^ pK]) >>> 0
        }
        return wK
      },
      Oi = new Uint8Array(16);
    {
      const KK = (0, VK.qd)(Oi);
      Oi[0] = 0, KK.setUint16(1, 45069, !1), KK.setUint16(3, 1, !1), Oi[5] = 193, Oi[6] = 0, Oi[7] = 0, KK.setUint16(8, 1, !1), KK.setUint16(10, 61440, !1), KK.setUint32(12, Mi(Oi.subarray(0, 12)), !1)
    }
    var di;
    iK(43402);
    ! function(KK) {
      KK[KK.PCM = 1] = "PCM", KK[KK.IEEE_FLOAT = 3] = "IEEE_FLOAT", KK[KK.ALAW = 6] = "ALAW", KK[KK.MULAW = 7] = "MULAW", KK[KK.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(di || (di = {}));
    iK(43409), iK(43417), iK(43320);
    class fi {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((KK => aK.o.includes(KK)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((KK => aK.b.includes(KK)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((KK => aK.l.includes(KK)))
      }
      _codecUnsupportedHint(KK) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class ei extends fi {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!KK || "object" !== typeof KK) throw new TypeError("options must be an object.");
        if (void 0 !== KK.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(KK.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== KK.minimumFragmentDuration && (!(0, VK.Zb)(KK.minimumFragmentDuration) || KK.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== KK.onFtyp && "function" !== typeof KK.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== KK.onMoov && "function" !== typeof KK.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== KK.onMdat && "function" !== typeof KK.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== KK.onMoof && "function" !== typeof KK.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== KK.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(KK.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = KK
      }
      getSupportedTrackCounts() {
        const KK = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: KK
          },
          audio: {
            min: 0,
            max: KK
          },
          subtitle: {
            min: 0,
            max: KK
          },
          total: {
            min: 0,
            max: KK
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
      _createMuxer(KK) {
        return new Ri(KK, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class oi extends ei {
      constructor(KK) {
        super(KK)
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
        return [...aK.o, ...aK.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aK.l]
      }
      _codecUnsupportedHint(KK) {
        return (new Zi).getSupportedCodecs().includes(KK) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Fi extends ei {
      constructor(KK) {
        super(KK)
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
        return [...aK.o, ...aK.f, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aK.l]
      }
    }
    class Zi extends ei {
      constructor(KK) {
        super(KK)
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
        return [...aK.o, ...aK.b]
      }
      _codecUnsupportedHint(KK) {
        return (new oi).getSupportedCodecs().includes(KK) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class xi extends fi {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!KK || "object" !== typeof KK) throw new TypeError("options must be an object.");
        if (void 0 !== KK.appendOnly && "boolean" !== typeof KK.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== KK.minimumClusterDuration && (!(0, VK.Zb)(KK.minimumClusterDuration) || KK.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== KK.onEbmlHeader && "function" !== typeof KK.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== KK.onSegmentHeader && "function" !== typeof KK.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== KK.onCluster && "function" !== typeof KK.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = KK
      }
      _createMuxer(KK) {
        return new Ci(KK, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const KK = 127;
        return {
          video: {
            min: 0,
            max: KK
          },
          audio: {
            min: 0,
            max: KK
          },
          subtitle: {
            min: 0,
            max: KK
          },
          total: {
            min: 0,
            max: KK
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
        return [...aK.o, ...aK.f, ...aK.k.filter((KK => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(KK))), ...aK.l]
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
    class yi extends xi {
      constructor(KK) {
        super(KK)
      }
      getSupportedCodecs() {
        return [...aK.o.filter((KK => ["vp8", "vp9", "av1"].includes(KK))), ...aK.b.filter((KK => ["opus", "vorbis"].includes(KK))), ...aK.l]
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
      _codecUnsupportedHint(KK) {
        return (new xi).getSupportedCodecs().includes(KK) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43320: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => uK
    });
    var pK = iK(43325),
      aK = iK(43332),
      AK = iK(43335),
      XK = iK(43417),
      VK = iK(43392),
      rK = iK(43383),
      QK = iK(43368),
      WK = iK(43402),
      UK = iK(43360);
    const vK = ["video", "audio", "subtitle"];
    class sK {
      constructor(KK, wK, iK, pK, aK) {
        this.id = KK, this.output = wK, this.type = iK, this.source = pK, this.metadata = aK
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
      canBePairedWith(KK) {
        if (!(KK instanceof sK)) throw new TypeError("other must be an OutputTrack.");
        if (this === KK) return !1;
        const wK = (0, pK.pd)(this.metadata.group),
          iK = (0, pK.pd)(KK.metadata.group);
        for (const pK of wK) {
          if (this.type !== KK.type && iK.some((KK => pK === KK))) return !0;
          if (iK.some((KK => pK._pairedGroups.has(KK)))) return !0
        }
        return !1
      }
    }
    class jK extends sK {
      constructor(KK, wK, iK, pK) {
        super(KK, wK, "video", iK, pK)
      }
    }
    class tK extends sK {
      constructor(KK, wK, iK, pK) {
        super(KK, wK, "audio", iK, pK)
      }
    }
    class RK extends sK {
      constructor(KK, wK, iK, pK) {
        super(KK, wK, "subtitle", iK, pK)
      }
    }
    class cK {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(KK) {
        if (!(KK instanceof cK)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === KK) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(KK), KK._pairedGroups.add(this)
      }
    }
    const PK = KK => {
      if (!KK || "object" !== typeof KK) throw new TypeError("metadata must be an object.");
      if (void 0 !== KK.languageCode && !(0, pK.Ob)(KK.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== KK.name && "string" !== typeof KK.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== KK.disposition && (0, aK.n)(KK.disposition), void 0 !== KK.maximumPacketCount && (!Number.isInteger(KK.maximumPacketCount) || KK.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== KK.bitrate && (!Number.isFinite(KK.bitrate) || KK.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== KK.averageBitrate && (!Number.isFinite(KK.averageBitrate) || KK.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== KK.group && !(KK.group instanceof cK) && (!Array.isArray(KK.group) || KK.group.some((KK => !(KK instanceof cK))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class uK extends pK.h {
      get target() {
        const KK = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(KK);
        const wK = this._getRootTarget();
        if ((0, pK.bc)(wK)) throw new TypeError(KK);
        return wK
      }
      constructor(KK) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new cK, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new pK.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !KK || "object" !== typeof KK) throw new TypeError("options must be an object.");
        if (!(KK.format instanceof AK.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(KK.target instanceof VK.i || KK.target instanceof VK.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (KK.target instanceof VK.i && this._rememberTarget(KK.target), void 0 !== KK.initTarget && !(KK.initTarget instanceof VK.i) && "function" !== typeof KK.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== KK.onFinalize && "function" !== typeof KK.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = KK.format, this._target = KK.target, this._onFinalize = KK.onFinalize ?? null, this._initTarget = KK.initTarget ?? null, this._initTarget instanceof VK.i && this._rememberTarget(this._initTarget), this._muxer = KK.format._createMuxer(this)
      }
      _getTargetValidated(KK) {
        (0, pK.N)(this._target instanceof VK.g);
        const wK = this._target.getTarget(KK),
          iK = KK => {
            if (!(KK instanceof VK.i)) throw new TypeError("getTarget must return a Target.");
            return KK
          };
        return (0, pK.bc)(wK) ? wK.then(iK) : iK(wK)
      }
      async _getTarget(KK) {
        (0, pK.N)(this._target instanceof VK.g);
        const wK = await this._getTargetValidated(KK);
        return this._emit("target", {
          target: wK,
          request: KK,
          isRoot: KK.isRoot
        }), "canceled" === this.state ? await wK._close() : this._rememberTarget(wK), wK
      }
      _rememberTarget(KK) {
        this._unfinalizedTargets.add(KK), KK.on("finalized", (() => this._unfinalizedTargets.delete(KK)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, pK.N)(null !== this._initTarget), this._initTarget instanceof VK.i) return this._initTarget;
        const KK = await this._initTarget();
        return "canceled" === this.state ? await KK._close() : this._rememberTarget(KK), KK
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof VK.i) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const KK = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          wK = this._getTargetValidated(KK),
          iK = wK => ("canceled" === this.state ? wK._close() : this._rememberTarget(wK), this._emit("target", {
            target: wK,
            request: KK,
            isRoot: !0
          }), this._rootTarget = wK, wK);
        return (0, pK.bc)(wK) ? this._rootTargetPromise = wK.then(iK) : iK(wK)
      }
      _getRootWriter(KK) {
        return this._rootWriterPromise ??= (async () => {
          const wK = await this._getRootTarget(),
            iK = new rK.d(wK, "boolean" === typeof KK ? KK : KK(wK));
          return iK.start(), iK
        })()
      }
      addVideoTrack(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(KK instanceof XK.q)) throw new TypeError("source must be a VideoSource.");
        if (PK(wK), void 0 !== wK.rotation && ![0, 90, 180, 270].includes(wK.rotation)) throw new TypeError(`Invalid video rotation: ${wK.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== wK.flip && "boolean" !== typeof wK.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== wK.transformationMatrix && (!Array.isArray(wK.transformationMatrix) || 9 !== wK.transformationMatrix.length || !wK.transformationMatrix.every((KK => Number.isFinite(KK))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== wK.frameRate && (!Number.isFinite(wK.frameRate) || wK.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${wK.frameRate}. Must be a positive number.`);
        if (void 0 !== wK.hasOnlyKeyPackets && "boolean" !== typeof wK.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== wK.canBeTransparent && "boolean" !== typeof wK.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== wK.decoderConfig && (0, UK.X)({
            decoderConfig: wK.decoderConfig
          }, KK._codec), void 0 !== wK.primingPacket) {
          if (!(wK.primingPacket instanceof WK.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === wK.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const iK = {
          ...wK
        };
        return iK.group ??= this.defaultTrackGroup, this._addTrack(new jK(this.tracks.length + 1, this, KK, iK))
      }
      addAudioTrack(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(KK instanceof XK.e)) throw new TypeError("source must be an AudioSource.");
        if (PK(wK), void 0 !== wK.decoderConfig && (0, UK.T)({
            decoderConfig: wK.decoderConfig
          }, KK._codec), void 0 !== wK.primingPacket) {
          if (!(wK.primingPacket instanceof WK.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === wK.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const iK = {
          ...wK
        };
        return iK.group ??= this.defaultTrackGroup, this._addTrack(new tK(this.tracks.length + 1, this, KK, iK))
      }
      addSubtitleTrack(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(KK instanceof XK.m)) throw new TypeError("source must be a SubtitleSource.");
        PK(wK);
        const iK = {
          ...wK
        };
        return iK.group ??= this.defaultTrackGroup, this._addTrack(new RK(this.tracks.length + 1, this, KK, iK))
      }
      setMetadataTags(KK) {
        if ((0, aK.m)(KK), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = KK
      }
      _addTrack(KK) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (KK.source._connectedTrack) throw new Error("Source is already used for a track.");
        const wK = this.format.getSupportedTrackCounts(),
          iK = this.tracks.reduce(((wK, iK) => wK + (iK.type === KK.type ? 1 : 0)), 0),
          pK = wK[KK.type].max;
        if (iK === pK) throw new Error(0 === pK ? `${this.format._name} does not support ${KK.type} tracks.` : `${this.format._name} does not support more than ${pK} ${KK.type} track` + (1 === pK ? "" : "s") + ".");
        const aK = wK.total.max;
        if (this.tracks.length === aK) throw new Error(`${this.format._name} does not support more than ${aK} tracks` + (1 === aK ? "" : "s") + " in total.");
        if (KK.isVideoTrack()) {
          const wK = this.format.getSupportedVideoCodecs();
          if (0 === wK.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(KK.source._codec));
          if (!wK.includes(KK.source._codec)) throw new Error(`Codec '${KK.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${wK.map((KK=>`'${KK}'`)).join(", ")}.` + this.format._codecUnsupportedHint(KK.source._codec))
        } else if (KK.isAudioTrack()) {
          const wK = this.format.getSupportedAudioCodecs();
          if (0 === wK.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(KK.source._codec));
          if (!wK.includes(KK.source._codec)) throw new Error(`Codec '${KK.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${wK.map((KK=>`'${KK}'`)).join(", ")}.` + this.format._codecUnsupportedHint(KK.source._codec))
        } else if (KK.isSubtitleTrack()) {
          const wK = this.format.getSupportedSubtitleCodecs();
          if (0 === wK.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(KK.source._codec));
          if (!wK.includes(KK.source._codec)) throw new Error(`Codec '${KK.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${wK.map((KK=>`'${KK}'`)).join(", ")}.` + this.format._codecUnsupportedHint(KK.source._codec))
        }
        return this.tracks.push(KK), KK.source._connectedTrack = KK, KK
      }
      hasEnoughTracks() {
        const KK = this.format.getSupportedTrackCounts();
        for (const iK of vK) {
          if (this.tracks.reduce(((KK, wK) => KK + (wK.type === iK ? 1 : 0)), 0) < KK[iK].min) return !1
        }
        const wK = KK.total.min;
        return !(this.tracks.length < wK)
      }
      async start() {
        const KK = this.format.getSupportedTrackCounts();
        for (const iK of vK) {
          const wK = this.tracks.reduce(((KK, wK) => KK + (wK.type === iK ? 1 : 0)), 0),
            pK = KK[iK].min;
          if (wK < pK) throw new Error(pK === KK[iK].max ? `${this.format._name} requires exactly ${pK} ${iK} track${1===pK?"":"s"}.` : `${this.format._name} requires at least ${pK} ${iK} track${1===pK?"":"s"}.`)
        }
        const wK = KK.total.min;
        if (this.tracks.length < wK) throw new Error(wK === KK.total.max ? `${this.format._name} requires exactly ${wK} track` + (1 === wK ? "" : "s") + "." : `${this.format._name} requires at least ${wK} track` + (1 === wK ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (QK.c._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const KK = this._mutex.acquire();
          try {
            await this._muxer.start();
            const KK = this.tracks.map((KK => KK.source._start()));
            await Promise.all(KK)
          } finally {
            (await KK)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const KK = await this._mutex.acquire();
          try {
            const KK = this.tracks.map((KK => KK.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(KK), await Promise.all([...this._unfinalizedTargets].map((KK => KK._close()))), this._unfinalizedTargets.clear()
          } finally {
            KK()
          }
        })() : void("finalized" === this.state && QK.c._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (QK.c._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const KK = await this._mutex.acquire();
          try {
            const KK = this.tracks.map((KK => KK.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(KK), await this._muxer.finalize(), this._rootWriterPromise) {
              const KK = await this._rootWriterPromise;
              KK.finalized || (await KK.flush(), await KK.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (wK) {
            throw this.state = "canceled", wK
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((KK => KK._close().catch((() => {}))))), this._unfinalizedTargets.clear(), KK()
          }
        })()
      }
    }
  },
  43402: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    var pK = iK(43325);
    const aK = new Uint8Array(0);
    class AK {
      constructor(KK, wK, iK, pK) {
        let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          XK = arguments.length > 5 ? arguments[5] : void 0,
          VK = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = KK, this.type = wK, this.timestamp = iK, this.duration = pK, this.sequenceNumber = AK, KK === aK && void 0 === XK) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === XK && (XK = KK.byteLength), !(KK instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== wK && "delta" !== wK) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(iK)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(pK) || pK < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(AK)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(XK) || XK < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== VK && ("object" !== typeof VK || !VK)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== VK?.alpha && !(VK.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== VK?.alphaByteLength && (!Number.isInteger(VK.alphaByteLength) || VK.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = XK, this.sideData = VK ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === aK
      }
      get microsecondTimestamp() {
        return Math.trunc(pK.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pK.s * this.duration)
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
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: KK,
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
      static fromEncodedChunk(KK, wK) {
        if (!(KK instanceof EncodedVideoChunk || KK instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const iK = new Uint8Array(KK.byteLength);
        return KK.copyTo(iK), new AK(iK, KK.type, KK.timestamp / 1e6, (KK.duration ?? 0) / 1e6, void 0, void 0, wK)
      }
      clone(KK) {
        if (void 0 !== KK && ("object" !== typeof KK || null === KK)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== KK?.data && !(KK.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== KK?.type && "key" !== KK.type && "delta" !== KK.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== KK?.timestamp && !Number.isFinite(KK.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== KK?.duration && !Number.isFinite(KK.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== KK?.sequenceNumber && !Number.isFinite(KK.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== KK?.sideData && ("object" !== typeof KK.sideData || null === KK.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new AK(KK?.data ?? this.data, KK?.type ?? this.type, KK?.timestamp ?? this.timestamp, KK?.duration ?? this.duration, KK?.sequenceNumber ?? this.sequenceNumber, this.byteLength, KK?.sideData ?? this.sideData)
      }
    }
  },
  43413: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => JK,
      g: () => sK,
      i: () => ZK,
      m: () => oK,
      o: () => qK
    });
    var pK = iK(43325),
      aK = iK(43368),
      AK = function(KK, wK, iK) {
        if (null !== wK && void 0 !== wK) {
          if ("object" !== typeof wK && "function" !== typeof wK) throw new TypeError("Object expected.");
          var pK, aK;
          if (iK) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            pK = wK[Symbol.asyncDispose]
          }
          if (void 0 === pK) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            pK = wK[Symbol.dispose], iK && (aK = pK)
          }
          if ("function" !== typeof pK) throw new TypeError("Object not disposable.");
          aK && (pK = function() {
            try {
              aK.call(this)
            } catch (KK) {
              return Promise.reject(KK)
            }
          }), KK.stack.push({
            value: wK,
            dispose: pK,
            async: iK
          })
        } else iK && KK.stack.push({
          async: !0
        });
        return wK
      },
      XK = function(KK) {
        return function(wK) {
          function iK(iK) {
            wK.error = wK.hasError ? new KK(iK, wK.error, "An error was suppressed during disposal.") : iK, wK.hasError = !0
          }
          var pK, aK = 0;
          return function KK() {
            for (; pK = wK.stack.pop();) try {
              if (!pK.async && 1 === aK) return aK = 0, wK.stack.push(pK), Promise.resolve().then(KK);
              if (pK.dispose) {
                var AK = pK.dispose.call(pK.value);
                if (pK.async) return aK |= 2, Promise.resolve(AK).then(KK, (function(wK) {
                  return iK(wK), KK()
                }))
              } else aK |= 1
            } catch (XK) {
              iK(XK)
            }
            if (1 === aK) return wK.hasError ? Promise.reject(wK.error) : Promise.resolve();
            if (wK.hasError) throw wK.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(KK, wK, iK) {
        var pK = new Error(iK);
        return pK.name = "SuppressedError", pK.error = KK, pK.suppressed = wK, pK
      });
    (0, pK.Fc)();
    let VK = -1 / 0,
      rK = -1 / 0,
      QK = null;
    "undefined" !== typeof FinalizationRegistry && (QK = new FinalizationRegistry((KK => {
      const wK = performance.now();
      "video" === KK.type ? (wK - VK >= 1e3 && (aK.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), VK = wK), "undefined" !== typeof VideoFrame && KK.data instanceof VideoFrame && KK.data.close()) : (wK - rK >= 1e3 && (aK.c._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), rK = wK), "undefined" !== typeof AudioData && KK.data instanceof AudioData && KK.data.close())
    })));
    class WK {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const UK = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      vK = new Set(UK);
    class sK {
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
        return Math.trunc(pK.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pK.s * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(KK, wK) {
        if (this._closed = !1, KK instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && KK instanceof SharedArrayBuffer || ArrayBuffer.isView(KK)) {
          if (!wK || "object" !== typeof wK) throw new TypeError("init must be an object.");
          if (void 0 === wK.format || !vK.has(wK.format)) throw new TypeError("init.format must be one of: " + UK.join(", "));
          if (!Number.isInteger(wK.codedWidth) || wK.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(wK.codedHeight) || wK.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== wK.rotation && ![0, 90, 180, 270].includes(wK.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wK.flip && "boolean" !== typeof wK.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(wK.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== wK.duration && (!Number.isFinite(wK.duration) || wK.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== wK.layout) {
            if (!Array.isArray(wK.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const KK of wK.layout) {
              if (!KK || "object" !== typeof KK || Array.isArray(KK)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(KK.offset) || KK.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(KK.stride) || KK.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== wK.visibleRect && (0, pK.xd)(wK.visibleRect, "init.visibleRect"), void 0 !== wK.displayWidth && (!Number.isInteger(wK.displayWidth) || wK.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== wK.displayHeight && (!Number.isInteger(wK.displayHeight) || wK.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== wK.displayWidth !== (void 0 !== wK.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = wK.format, this.rotation = wK.rotation ?? 0, this.flip = wK.flip ?? !1, this.timestamp = wK.timestamp, this.duration = wK.duration ?? 0;
          const iK = wK.layout ?? IK(wK.format, wK.codedWidth, wK.codedHeight);
          let aK = wK.colorSpace ?? null;
          null === aK && (aK = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: wK.visibleRect?.left ?? 0,
            top: wK.visibleRect?.top ?? 0,
            width: wK.visibleRect?.width ?? wK.codedWidth,
            height: wK.visibleRect?.height ?? wK.codedHeight
          }, void 0 !== wK.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? wK.displayWidth : wK.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? wK.displayHeight : wK.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = wK._doNotCopy ? (0, pK.sd)(KK) : (0, pK.sd)(KK).slice(), this._layout = iK, this.colorSpace = new PK(aK)
        } else if ("undefined" !== typeof VideoFrame && KK instanceof VideoFrame) {
          if (void 0 !== wK?.rotation && ![0, 90, 180, 270].includes(wK.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wK?.flip && "boolean" !== typeof wK.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== wK?.timestamp && !Number.isFinite(wK?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== wK?.duration && (!Number.isFinite(wK.duration) || wK.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== wK?.visibleRect && (0, pK.xd)(wK.visibleRect, "init.visibleRect"), this._data = KK, this._layout = null, this.format = KK.format, this.visibleRect = {
            left: KK.visibleRect?.x ?? 0,
            top: KK.visibleRect?.y ?? 0,
            width: KK.visibleRect?.width ?? KK.codedWidth,
            height: KK.visibleRect?.height ?? KK.codedHeight
          }, this.rotation = wK?.rotation ?? 0, this.flip = wK?.flip ?? !1, this.squarePixelWidth = KK.displayWidth, this.squarePixelHeight = KK.displayHeight, this.timestamp = wK?.timestamp ?? KK.timestamp / 1e6, this.duration = wK?.duration ?? (KK.duration ?? 0) / 1e6, this.colorSpace = new PK(KK.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && KK instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && KK instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && KK instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && KK instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && KK instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && KK instanceof OffscreenCanvas) {
          if (!wK || "object" !== typeof wK) throw new TypeError("init must be an object.");
          if (void 0 !== wK.rotation && ![0, 90, 180, 270].includes(wK.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wK.flip && "boolean" !== typeof wK.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(wK.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== wK.duration && (!Number.isFinite(wK.duration) || wK.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== wK.visibleRect && (0, pK.xd)(wK.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new sK(new VideoFrame(KK, {
            timestamp: Math.trunc(wK.timestamp * pK.s),
            duration: Math.trunc((wK.duration ?? 0) * pK.s) || void 0,
            visibleRect: wK.visibleRect && {
              x: wK.visibleRect.left,
              y: wK.visibleRect.top,
              width: wK.visibleRect.width,
              height: wK.visibleRect.height
            }
          }), wK);
          let iK = 0,
            aK = 0;
          if ("naturalWidth" in KK ? (iK = KK.naturalWidth, aK = KK.naturalHeight) : "videoWidth" in KK ? (iK = KK.videoWidth, aK = KK.videoHeight) : "width" in KK && (iK = Number(KK.width), aK = Number(KK.height)), !iK || !aK) throw new TypeError("Could not determine dimensions.");
          const AK = wK.visibleRect ?? {
              left: 0,
              top: 0,
              width: iK,
              height: aK
            },
            XK = new OffscreenCanvas(AK.width, AK.height),
            VK = XK.getContext("2d", {
              alpha: (0, pK.Mb)(),
              willReadFrequently: !0
            });
          if (!VK) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          VK.drawImage(KK, -AK.left, -AK.top), this._data = XK, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: AK.width,
            height: AK.height
          }, this.squarePixelWidth = AK.width, this.squarePixelHeight = AK.height, this.rotation = wK.rotation ?? 0, this.flip = wK.flip ?? !1, this.timestamp = wK.timestamp, this.duration = wK.duration ?? 0, this.colorSpace = new PK({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(KK instanceof WK)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!wK || "object" !== typeof wK) throw new TypeError("init must be an object.");
          if (void 0 !== wK.rotation && ![0, 90, 180, 270].includes(wK.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== wK.flip && "boolean" !== typeof wK.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(wK.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== wK.duration && (!Number.isFinite(wK.duration) || wK.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = KK, KK._referenceCount++, this.format = KK.getFormat(), null !== this.format && !UK.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: KK.getCodedWidth(),
              height: KK.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = KK.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = KK.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = wK.rotation ?? 0, this.flip = wK.flip ?? !1, this.timestamp = wK.timestamp, this.duration = wK.duration ?? 0, this.colorSpace = KK.getColorSpace()
        }
        this.encodeOptions = wK?.encodeOptions ?? {}, this.pixelAspectRatio = (0, pK.gd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), QK?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, pK.N)(null !== this._data), this._data instanceof WK ? new sK(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : uK(this._data) ? new sK(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, pK.N)(this._layout), new sK(this._data, {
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
        })) : new sK(this._data, {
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
        this._closed || (QK?.unregister(this), this._data instanceof WK ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : uK(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (gK(KK), this._closed) throw new Error("VideoSample is closed.");
        if (null == (KK.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (uK(this._data)) return this._data.allocationSize(KK);
        return HK(this, KK).allocationSize
      }
      async copyTo(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, pK.Eb)(KK)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (gK(wK), this._closed) throw new Error("VideoSample is closed.");
        if (null == (wK.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, pK.N)(null !== this._data), uK(this._data)) return this._data.copyTo(KK, wK);
        if (wK.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(wK.format)) {
          if (!(this._data instanceof WK)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const iK = this.toVideoFrame(),
              pK = await iK.copyTo(KK, wK);
            return iK.close(), pK
          } {
            const iK = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const pK = AK(iK, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, wK.colorSpace ?? "srgb"), !1);
              if (!(pK instanceof sK)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(pK.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${pK.format}' instead.`);
              return await pK.copyTo(KK, wK)
            } catch (vK) {
              iK.error = vK, iK.hasError = !0
            } finally {
              XK(iK)
            }
          }
        }
        const iK = HK(this, wK);
        (0, pK.N)(this.format);
        const aK = (0, pK.sd)(KK);
        if (aK.byteLength < iK.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${iK.allocationSize}, Available: ${aK.byteLength}`);
        const VK = LK(this.format);
        let rK;
        if (this._data instanceof WK) {
          let KK = this._data.getDataPlanes();
          if ((0, pK.bc)(KK) && (KK = await KK), !Array.isArray(KK) || KK.some((KK => !(KK.data instanceof Uint8Array) || !Number.isInteger(KK.stride) || KK.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          rK = KK
        } else if (this._data instanceof Uint8Array)(0, pK.N)(this._layout), (0, pK.N)(this._layout.length === VK.length), rK = this._layout.map(((KK, wK) => {
          const iK = Math.ceil(this.codedHeight / VK[wK].heightDivisor);
          return {
            data: this._data.subarray(KK.offset, KK.offset + KK.stride * iK),
            stride: KK.stride
          }
        }));
        else {
          const KK = this._data.getContext("2d");
          (0, pK.N)(KK);
          const wK = KK.getImageData(0, 0, this.codedWidth, this.codedHeight);
          rK = [{
            data: (0, pK.sd)(wK.data),
            stride: 4 * this.codedWidth
          }]
        }
        const QK = [],
          UK = VK.length;
        for (let pK = 0; pK < UK; pK++) {
          const KK = iK.computedLayouts[pK],
            wK = rK[pK].stride,
            AK = rK[pK].data;
          let XK = KK.sourceTop * wK;
          XK += KK.sourceLeftBytes;
          let VK = KK.destinationOffset;
          const WK = KK.sourceWidthBytes,
            UK = {
              offset: VK,
              stride: KK.destinationStride
            };
          for (let iK = 0; iK < KK.sourceHeight; iK++) {
            if (XK + WK > AK.byteLength) throw new Error("Source buffer OOB read.");
            if (VK + WK > aK.byteLength) throw new Error("Destination buffer OOB write.");
            const iK = AK.subarray(XK, XK + WK);
            aK.set(iK, VK), XK += wK, VK += KK.destinationStride
          }
          QK.push(UK)
        }
        if (void 0 !== wK.format) {
          const KK = this.format.startsWith("RGB") !== wK.format.startsWith("RGB"),
            pK = this.format.includes("X") && wK.format.includes("A");
          if (KK || pK)
            for (let wK = 0; wK < iK.allocationSize; wK += 4) {
              if (KK) {
                const KK = aK[wK],
                  iK = aK[wK + 2];
                aK[wK] = iK, aK[wK + 2] = KK
              }
              pK && (aK[wK + 3] = 255)
            }
        }
        return QK
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, pK.N)(null !== this._data), this._data instanceof WK) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const KK = this._data.getDataPlanes();
          if ((0, pK.bc)(KK)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const wK = KK.reduce(((KK, wK) => KK + wK.data.byteLength), 0),
            iK = new Uint8Array(wK);
          let aK = 0;
          const AK = [];
          for (const pK of KK) iK.set(pK.data, aK), AK.push(aK), aK += pK.data.byteLength;
          return new VideoFrame(iK, {
            format: this.format,
            layout: KK.map(((KK, wK) => ({
              offset: AK[wK],
              stride: KK.stride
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
        return uK(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, pK.N)(this._layout), new VideoFrame(this._data, {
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
      draw(KK, wK, iK, pK, aK, AK, XK, VK, rK) {
        let QK = 0,
          WK = 0,
          UK = this.displayWidth,
          vK = this.displayHeight,
          sK = 0,
          jK = 0,
          tK = this.displayWidth,
          RK = this.displayHeight;
        if (void 0 !== AK ? (QK = wK, WK = iK, UK = pK, vK = aK, sK = AK, jK = XK, void 0 !== VK ? (tK = VK, RK = rK) : (tK = UK, RK = vK)) : (sK = wK, jK = iK, void 0 !== pK && (tK = pK, RK = aK)), !("undefined" !== typeof CanvasRenderingContext2D && KK instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && KK instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(QK)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(WK)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(UK) || UK < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(vK) || vK < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(sK)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(jK)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(tK) || tK < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(RK) || RK < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: QK,
          sy: WK,
          sWidth: UK,
          sHeight: vK
        } = this._unmapSourceRegion(QK, WK, UK, vK, this.rotation, this.flip));
        const cK = this.toCanvasImageSource();
        KK.save();
        const PK = sK + tK / 2,
          uK = jK + RK / 2;
        KK.translate(PK, uK), this.flip && KK.scale(-1, 1), KK.rotate(this.rotation * Math.PI / 180);
        const YK = this.rotation % 180 === 0 ? 1 : tK / RK;
        KK.scale(1 / YK, YK), KK.drawImage(cK, QK, WK, UK, vK, -tK / 2, -RK / 2, tK, RK), KK.restore()
      }
      drawWithFit(KK, wK) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && KK instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && KK instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!wK || "object" !== typeof wK) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(wK.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== wK.rotation && ![0, 90, 180, 270].includes(wK.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== wK.flip && "boolean" !== typeof wK.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== wK.crop && qK(wK.crop, "options.");
        const iK = KK.canvas.width,
          pK = KK.canvas.height,
          aK = wK.rotation ?? this.rotation,
          AK = wK.flip ?? this.flip,
          [XK, VK] = aK % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let rK, QK, WK, UK, vK = wK.crop;
        vK && (vK = YK(vK, XK, VK));
        const {
          sx: sK,
          sy: jK,
          sWidth: tK,
          sHeight: RK
        } = this._unmapSourceRegion(wK.crop?.left ?? 0, wK.crop?.top ?? 0, wK.crop?.width ?? XK, wK.crop?.height ?? VK, aK, AK);
        if ("fill" === wK.fit) rK = 0, QK = 0, WK = iK, UK = pK;
        else {
          const [KK, aK] = wK.crop ? [wK.crop.width, wK.crop.height] : [XK, VK], AK = "contain" === wK.fit ? Math.min(iK / KK, pK / aK) : Math.max(iK / KK, pK / aK);
          WK = KK * AK, UK = aK * AK, rK = (iK - WK) / 2, QK = (pK - UK) / 2
        }
        KK.save();
        const cK = aK % 180 === 0 ? 1 : WK / UK;
        KK.translate(iK / 2, pK / 2), AK && KK.scale(-1, 1), KK.rotate(aK * Math.PI / 180), KK.scale(1 / cK, cK), KK.translate(-iK / 2, -pK / 2), KK.drawImage(this.toCanvasImageSource(), sK, jK, tK, RK, rK, QK, WK, UK), KK.restore()
      }
      _unmapSourceRegion(KK, wK, iK, pK, aK, AK) {
        if (AK) {
          KK = (aK % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - KK - iK
        }
        return 90 === aK ? [KK, wK, iK, pK] = [wK, this.squarePixelHeight - KK - iK, pK, iK] : 180 === aK ? [KK, wK] = [this.squarePixelWidth - KK - iK, this.squarePixelHeight - wK - pK] : 270 === aK && ([KK, wK, iK, pK] = [this.squarePixelWidth - wK - pK, KK, pK, iK]), {
          sx: KK,
          sy: wK,
          sWidth: iK,
          sHeight: pK
        }
      }
      _drawWithFitAndMipmapping(KK, wK, iK) {
        const pK = KK.width,
          aK = KK.height,
          [AK, XK] = iK.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          VK = iK.crop ? iK.crop.width : AK,
          rK = iK.crop ? iK.crop.height : XK;
        let QK = 0;
        2 * pK < VK && 2 * aK < rK && (QK = Math.floor(Math.log2(Math.min(VK / pK, rK / aK))));
        const WK = pK * 2 ** QK,
          UK = aK * 2 ** QK,
          {
            canvas: vK,
            context: sK,
            isNew: jK
          } = QK > 0 ? cK(WK, UK) : {
            canvas: KK,
            context: wK,
            isNew: iK.targetIsFresh
          };
        sK.imageSmoothingQuality = "high", iK.fillBlack ? (sK.fillStyle = "black", sK.fillRect(0, 0, WK, UK)) : jK || sK.clearRect(0, 0, WK, UK), this.drawWithFit(sK, {
          fit: iK.fit,
          rotation: iK.rotation,
          flip: iK.flip,
          crop: iK.crop
        }), sK.globalCompositeOperation = "copy";
        for (let tK = QK; tK > 1; tK--) {
          const KK = pK * 2 ** tK,
            wK = aK * 2 ** tK;
          sK.drawImage(vK, 0, 0, KK, wK, 0, 0, KK / 2, wK / 2)
        }
        sK.globalCompositeOperation = "source-over", QK > 0 && (wK.imageSmoothingQuality = "high", wK.globalCompositeOperation = "copy", wK.drawImage(vK, 0, 0, 2 * pK, 2 * aK, 0, 0, pK, aK), wK.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, pK.N)(null !== this._data), this._data instanceof WK || this._data instanceof Uint8Array) {
          const KK = this.toVideoFrame();
          return queueMicrotask((() => KK.close())), KK
        }
        return this._data
      }
      async transform(KK) {
        if (!KK || "object" !== typeof KK) throw new TypeError("options must be an object.");
        if (void 0 !== KK.width && (!Number.isInteger(KK.width) || KK.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== KK.height && (!Number.isInteger(KK.height) || KK.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== KK.roundDimensionsTo && (!Number.isInteger(KK.roundDimensionsTo) || KK.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== KK.fit && !["fill", "contain", "cover"].includes(KK.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== KK.width && void 0 !== KK.height && void 0 === KK.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== KK.rotate && ![0, 90, 180, 270].includes(KK.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== KK.flip && "boolean" !== typeof KK.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== KK.crop && qK(KK.crop, "options."), void 0 !== KK.alpha && !["keep", "discard"].includes(KK.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: wK,
          flip: iK
        } = (0, pK.nb)(this.rotation, this.flip, KK.rotate ?? 0, KK.flip ?? !1), [aK, AK] = wK % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let XK = KK.crop;
        XK && (XK = YK(XK, aK, AK));
        const VK = XK ? XK.width : aK,
          rK = XK ? XK.height : AK,
          QK = VK / rK;
        let WK, UK;
        void 0 !== KK.width && void 0 === KK.height ? (WK = KK.width, UK = WK / QK) : void 0 === KK.width && void 0 !== KK.height ? (UK = KK.height, WK = UK * QK) : void 0 !== KK.width && void 0 !== KK.height ? (WK = KK.width, UK = KK.height) : (WK = VK, UK = rK), WK = (0, pK.Vc)(WK, KK.roundDimensionsTo ?? 1), UK = (0, pK.Vc)(UK, KK.roundDimensionsTo ?? 1);
        const vK = {
          width: WK,
          height: UK,
          fit: KK.fit ?? "fill",
          rotation: wK,
          flip: iK,
          crop: XK ?? {
            left: 0,
            top: 0,
            width: aK,
            height: AK
          },
          alpha: KK.alpha ?? "keep"
        };
        for (const sK of jK) {
          let KK = sK(this, vK);
          if ((0, pK.bc)(KK) && (KK = await KK), null !== KK) return KK
        }
        const {
          canvas: tK,
          context: RK,
          isNew: PK
        } = cK(vK.width, vK.height);
        return this._drawWithFitAndMipmapping(tK, RK, {
          fit: vK.fit,
          rotation: vK.rotation,
          flip: vK.flip,
          crop: vK.crop,
          targetIsFresh: PK,
          fillBlack: "discard" === vK.alpha
        }), new sK(tK, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(KK) {
        if (![0, 90, 180, 270].includes(KK)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = KK
      }
      setFlip(KK) {
        if ("boolean" !== typeof KK) throw new TypeError("newFlip must be a boolean.");
        this.flip = KK
      }
      setTimestamp(KK) {
        if (!Number.isFinite(KK)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = KK
      }
      setDuration(KK) {
        if (!Number.isFinite(KK) || KK < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = KK
      }
      setEncodeOptions(KK) {
        if (!KK || "object" !== typeof KK) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = KK
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const jK = [],
      tK = [];
    let RK = 0;
    const cK = (KK, wK) => {
      for (const pK of tK)
        if (pK.canvas.width === KK && pK.canvas.height === wK) return pK.age = RK++, {
          canvas: pK.canvas,
          context: pK.context,
          isNew: !1
        };
      let iK;
      if ("undefined" !== typeof OffscreenCanvas) iK = new OffscreenCanvas(KK, wK);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        iK = document.createElement("canvas"), iK.width = KK, iK.height = wK
      }
      const aK = iK.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!aK) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return tK.length >= 3 && tK.splice((0, pK.I)(tK, (KK => KK.age)), 1), tK.push({
        canvas: iK,
        context: aK,
        age: RK++
      }), {
        canvas: iK,
        context: aK,
        isNew: !0
      }
    };
    class PK {
      constructor(KK) {
        if (void 0 !== KK) {
          if (!KK || "object" !== typeof KK) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const wK = Object.keys(pK.f);
          if (null != KK.primaries && !wK.includes(KK.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${wK.join(", ")}.`);
          const iK = Object.keys(pK.u);
          if (null != KK.transfer && !iK.includes(KK.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${iK.join(", ")}.`);
          const aK = Object.keys(pK.n);
          if (null != KK.matrix && !aK.includes(KK.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${aK.join(", ")}.`);
          if (null != KK.fullRange && "boolean" !== typeof KK.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = KK?.primaries ?? null, this.transfer = KK?.transfer ?? null, this.matrix = KK?.matrix ?? null, this.fullRange = KK?.fullRange ?? null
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
    const uK = KK => "undefined" !== typeof VideoFrame && KK instanceof VideoFrame,
      YK = (KK, wK, iK) => {
        const aK = Math.min(KK.left, wK),
          AK = Math.min(KK.top, iK),
          XK = Math.min(KK.width, wK - aK),
          VK = Math.min(KK.height, iK - AK);
        return (0, pK.N)(XK >= 0), (0, pK.N)(VK >= 0), {
          left: aK,
          top: AK,
          width: XK,
          height: VK
        }
      },
      qK = (KK, wK) => {
        if (!KK || "object" !== typeof KK) throw new TypeError(wK + "crop, when provided, must be an object.");
        if (!Number.isInteger(KK.left) || KK.left < 0) throw new TypeError(wK + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(KK.top) || KK.top < 0) throw new TypeError(wK + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(KK.width) || KK.width < 0) throw new TypeError(wK + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(KK.height) || KK.height < 0) throw new TypeError(wK + "crop.height must be a non-negative integer.")
      },
      gK = KK => {
        if (!KK || "object" !== typeof KK) throw new TypeError("options must be an object.");
        if (void 0 !== KK.colorSpace && !["display-p3", "srgb"].includes(KK.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== KK.format && "string" !== typeof KK.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== KK.layout) {
          if (!Array.isArray(KK.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const wK of KK.layout) {
            if (!wK || "object" !== typeof wK) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(wK.offset) || wK.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(wK.stride) || wK.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== KK.rect) {
          if (!KK.rect || "object" !== typeof KK.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== KK.rect.x && (!Number.isInteger(KK.rect.x) || KK.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== KK.rect.y && (!Number.isInteger(KK.rect.y) || KK.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== KK.rect.width && (!Number.isInteger(KK.rect.width) || KK.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== KK.rect.height && (!Number.isInteger(KK.rect.height) || KK.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      IK = (KK, wK, iK) => {
        const pK = LK(KK),
          aK = [];
        let AK = 0;
        for (const XK of pK) {
          const KK = Math.ceil(wK / XK.widthDivisor),
            pK = Math.ceil(iK / XK.heightDivisor),
            VK = KK * XK.sampleBytes,
            rK = VK * pK;
          aK.push({
            offset: AK,
            stride: VK
          }), AK += rK
        }
        return aK
      },
      LK = KK => {
        const wK = (KK, wK, iK, pK, aK) => {
          const AK = [{
            sampleBytes: KK,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: wK,
            widthDivisor: iK,
            heightDivisor: pK
          }, {
            sampleBytes: wK,
            widthDivisor: iK,
            heightDivisor: pK
          }];
          return aK && AK.push({
            sampleBytes: KK,
            widthDivisor: 1,
            heightDivisor: 1
          }), AK
        };
        switch (KK) {
          case "I420":
            return wK(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return wK(2, 2, 2, 2, !1);
          case "I420A":
            return wK(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return wK(2, 2, 2, 2, !0);
          case "I422":
            return wK(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return wK(2, 2, 2, 1, !1);
          case "I422A":
            return wK(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return wK(2, 2, 2, 1, !0);
          case "I444":
            return wK(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return wK(2, 2, 1, 1, !1);
          case "I444A":
            return wK(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return wK(2, 2, 1, 1, !0);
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
            (0, pK.K)(KK), (0, pK.N)(!1)
        }
      },
      HK = (KK, wK) => {
        const iK = {
            left: 0,
            top: 0,
            width: KK.codedWidth,
            height: KK.codedHeight
          },
          pK = wK.rect,
          aK = hK(iK, pK, KK.codedWidth, KK.codedHeight, KK.format),
          AK = wK.layout;
        let XK;
        if (wK.format && wK.format !== KK.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(wK.format)) throw new Error("NotSupportedError: Invalid destination format.");
          XK = wK.format
        } else XK = KK.format;
        return bK(aK, XK, AK)
      },
      hK = (KK, wK, iK, pK, aK) => {
        const AK = {
          ...KK
        };
        if (void 0 !== wK) {
          if (0 === wK.width || 0 === wK.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((wK.x || 0) + (wK.width || 0) > iK) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((wK.y || 0) + (wK.height || 0) > pK) throw new TypeError("visibleRect exceeds codedHeight.");
          AK.x = wK.x || 0, AK.y = wK.y || 0, AK.width = wK.width || 0, AK.height = wK.height || 0
        }
        if (!NK(aK, AK)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return AK
      },
      NK = (KK, wK) => {
        if (null === KK) return !0;
        const iK = LK(KK);
        for (let pK = 0; pK < iK.length; pK++) {
          const KK = iK[pK],
            aK = KK.widthDivisor,
            AK = KK.heightDivisor;
          if ((wK.x || 0) % aK !== 0) return !1;
          if ((wK.y || 0) % AK !== 0) return !1
        }
        return !0
      },
      bK = (KK, wK, iK) => {
        const pK = LK(wK),
          aK = pK.length;
        if (void 0 !== iK && iK.length !== aK) throw new TypeError(`Layout must have ${aK} planes.`);
        let AK = 0;
        const XK = [],
          VK = [];
        for (let rK = 0; rK < aK; rK++) {
          const wK = pK[rK],
            aK = wK.sampleBytes,
            QK = wK.widthDivisor,
            WK = wK.heightDivisor,
            UK = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (UK.sourceTop = Math.ceil(Math.trunc(KK.y || 0) / WK), UK.sourceHeight = Math.ceil(Math.trunc(KK.height || 0) / WK), UK.sourceLeftBytes = Math.floor(Math.trunc(KK.x || 0) / QK) * aK, UK.sourceWidthBytes = Math.floor(Math.trunc(KK.width || 0) / QK) * aK, void 0 !== iK) {
            const KK = iK[rK];
            if (KK.stride < UK.sourceWidthBytes) throw new TypeError(`Stride for plane ${rK} is too small.`);
            UK.destinationOffset = KK.offset, UK.destinationStride = KK.stride
          } else UK.destinationOffset = AK, UK.destinationStride = UK.sourceWidthBytes;
          const vK = UK.destinationStride * UK.sourceHeight + UK.destinationOffset;
          if (vK > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          VK.push(vK), AK = Math.max(AK, vK);
          for (let KK = 0; KK < rK; KK++) {
            const wK = XK[KK];
            if (!(VK[rK] <= wK.destinationOffset || VK[KK] <= UK.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          XK.push(UK)
        }
        return {
          allocationSize: AK,
          computedLayouts: XK
        }
      },
      CK = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class DK {
      constructor() {
        this._referenceCount = 0
      }
    }
    class JK {
      get microsecondTimestamp() {
        return Math.trunc(pK.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(pK.s * this.duration)
      }
      constructor(KK) {
        if (this._closed = !1, eK(KK)) {
          if (null === KK.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = KK, this.format = KK.format, this.sampleRate = KK.sampleRate, this.numberOfFrames = KK.numberOfFrames, this.numberOfChannels = KK.numberOfChannels, this.timestamp = KK.timestamp / 1e6, this.duration = KK.numberOfFrames / KK.sampleRate
        } else if (KK instanceof DK) {
          if (this._data = KK, KK._referenceCount++, this.format = KK.getFormat(), !CK.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = KK.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = KK.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = KK.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = KK.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!KK || "object" !== typeof KK) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!CK.has(KK.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(KK.sampleRate) || KK.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(KK.numberOfChannels) || 0 === KK.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(KK?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const wK = KK.data.byteLength / (MK(KK.format) * KK.numberOfChannels);
          if (!Number.isInteger(wK)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let iK;
          if (this.format = KK.format, this.sampleRate = KK.sampleRate, this.numberOfFrames = wK, this.numberOfChannels = KK.numberOfChannels, this.timestamp = KK.timestamp, this.duration = wK / KK.sampleRate, KK.data instanceof ArrayBuffer) iK = new Uint8Array(KK.data);
          else {
            if (!ArrayBuffer.isView(KK.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            iK = new Uint8Array(KK.data.buffer, KK.data.byteOffset, KK.data.byteLength)
          }
          const pK = this.numberOfFrames * this.numberOfChannels * MK(this.format);
          if (iK.byteLength < pK) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = iK
        }
        QK?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(KK) {
        if (!KK || "object" !== typeof KK) throw new TypeError("options must be an object.");
        if (!Number.isInteger(KK.planeIndex) || KK.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== KK.format && !CK.has(KK.format)) throw new TypeError("Invalid format.");
        if (void 0 !== KK.frameOffset && (!Number.isInteger(KK.frameOffset) || KK.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== KK.frameCount && (!Number.isInteger(KK.frameCount) || KK.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const wK = KK.format ?? this.format,
          iK = KK.frameOffset ?? 0;
        if (iK >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const pK = void 0 !== KK.frameCount ? KK.frameCount : this.numberOfFrames - iK;
        if (pK > this.numberOfFrames - iK) throw new RangeError("frameCount out of range");
        const aK = MK(wK),
          AK = OK(wK);
        if (AK && KK.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!AK && 0 !== KK.planeIndex) throw new RangeError("planeIndex out of range");
        return (AK ? pK : pK * this.numberOfChannels) * aK
      }
      copyTo(KK, wK) {
        if (!(0, pK.Eb)(KK)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!wK || "object" !== typeof wK) throw new TypeError("options must be an object.");
        if (!Number.isInteger(wK.planeIndex) || wK.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== wK.format && !CK.has(wK.format)) throw new TypeError("Invalid format.");
        if (void 0 !== wK.frameOffset && (!Number.isInteger(wK.frameOffset) || wK.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== wK.frameCount && (!Number.isInteger(wK.frameCount) || wK.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: iK,
          frameCount: aK,
          frameOffset: AK
        } = wK;
        let {
          planeIndex: XK
        } = wK, VK = this.format;
        const rK = iK ?? this.format;
        if (!rK) throw new Error("Destination format not determined");
        const QK = this.numberOfFrames,
          WK = this.numberOfChannels,
          UK = AK ?? 0;
        if (UK >= QK) throw new RangeError("frameOffset out of range");
        const vK = void 0 !== aK ? aK : QK - UK;
        if (vK > QK - UK) throw new RangeError("frameCount out of range");
        const sK = MK(rK),
          jK = OK(rK);
        if (jK && XK >= WK) throw new RangeError("planeIndex out of range");
        if (!jK && 0 !== XK) throw new RangeError("planeIndex out of range");
        const tK = (jK ? vK : vK * WK) * sK;
        if (KK.byteLength < tK) throw new RangeError("Destination buffer is too small");
        const RK = (0, pK.qd)(KK),
          cK = fK(rK);
        if (eK(this._data)) {
          if ((0, pK.ec)() && WK > 2 && rK !== VK) return void FK(this._data, RK, VK, rK, WK, XK, UK, vK);
          try {
            return void this._data.copyTo(KK, {
              planeIndex: XK,
              frameOffset: UK,
              frameCount: vK,
              format: rK
            })
          } catch (IK) {
            if ("f32-planar" === rK) throw IK;
            VK = "f32-planar"
          }
        }
        const PK = dK(VK),
          uK = MK(VK),
          YK = OK(VK);
        let qK;
        if (this._data instanceof DK) {
          const KK = KK => {
            const wK = this._data.getDataPlane(KK);
            if (!(wK instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const iK = QK * uK * (YK ? 1 : WK);
            if (wK.byteLength !== iK) throw new TypeError(`Data plane ${KK} has invalid size. Expected exactly ${iK} bytes, got ${wK.byteLength} bytes.`);
            return wK
          };
          if (YK)
            if (jK) qK = KK(XK), XK = 0;
            else {
              qK = new Uint8Array(QK * uK * WK);
              for (let wK = 0; wK < WK; wK++) {
                const iK = KK(wK);
                qK.set(iK, wK * QK * uK)
              }
            }
          else qK = KK(0)
        } else if (this._data instanceof Uint8Array) qK = this._data;
        else if ((0, pK.N)("f32-planar" === VK), jK) qK = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: XK
        })), this._data.copyTo(qK, {
          format: "f32-planar",
          planeIndex: XK
        }), XK = 0;
        else {
          qK = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * WK);
          for (let KK = 0; KK < WK; KK++) this._data.copyTo(qK.subarray(KK * QK * uK, (KK + 1) * QK * uK), {
            format: "f32-planar",
            planeIndex: KK
          })
        }
        const gK = (0, pK.qd)(qK);
        for (let pK = 0; pK < vK; pK++)
          if (jK) {
            let KK;
            KK = YK ? (XK * QK + (pK + UK)) * uK : ((pK + UK) * WK + XK) * uK;
            cK(RK, pK * sK, PK(gK, KK))
          } else
            for (let KK = 0; KK < WK; KK++) {
              let wK;
              wK = YK ? (KK * QK + (pK + UK)) * uK : ((pK + UK) * WK + KK) * uK;
              cK(RK, (pK * WK + KK) * sK, PK(gK, wK))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof DK) {
          const KK = new JK(this._data);
          return KK.setTimestamp(this.timestamp), KK
        }
        if (eK(this._data)) {
          const KK = new JK(this._data.clone());
          return KK.setTimestamp(this.timestamp), KK
        }
        return new JK({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(KK) || KK < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(wK) || wK < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (KK > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (wK > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (wK < KK) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const iK = wK - KK,
          pK = MK(this.format);
        let aK;
        if (OK(this.format)) {
          const wK = iK * pK;
          if (aK = new Uint8Array(wK * this.numberOfChannels), iK > 0)
            for (let pK = 0; pK < this.numberOfChannels; pK++) this.copyTo(aK.subarray(pK * wK, (pK + 1) * wK), {
              planeIndex: pK,
              format: this.format,
              frameOffset: KK,
              frameCount: iK
            })
        } else aK = new Uint8Array(iK * this.numberOfChannels * pK), iK > 0 && this.copyTo(aK, {
          planeIndex: 0,
          format: this.format,
          frameOffset: KK,
          frameCount: iK
        });
        return new JK({
          data: aK,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + KK / this.sampleRate
        })
      }
      close() {
        this._closed || (QK?.unregister(this), this._data instanceof DK ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : eK(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof DK ? this._createAudioDataFromData() : eK(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (OK(this.format)) {
          const KK = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            wK = new ArrayBuffer(KK * this.numberOfChannels);
          for (let iK = 0; iK < this.numberOfChannels; iK++) this.copyTo(new Uint8Array(wK, iK * KK, KK), {
            planeIndex: iK,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: wK
          })
        } {
          const KK = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(KK, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: KK
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const KK = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          wK = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let iK = 0; iK < this.numberOfChannels; iK++) this.copyTo(wK, {
          planeIndex: iK,
          format: "f32-planar"
        }), KK.copyToChannel(wK, iK);
        return KK
      }
      setTimestamp(KK) {
        if (!Number.isFinite(KK)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = KK
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(KK, wK) {
        if (!(KK instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const iK = KK.numberOfChannels,
          pK = KK.sampleRate,
          aK = KK.length,
          AK = Math.floor(24e4 / iK);
        let XK = 0,
          VK = aK;
        for (; VK > 0;) {
          const aK = Math.min(AK, VK),
            rK = new Float32Array(iK * aK);
          for (let wK = 0; wK < iK; wK++) KK.copyFromChannel(rK.subarray(wK * aK, (wK + 1) * aK), wK, XK);
          yield new JK({
            format: "f32-planar",
            sampleRate: pK,
            numberOfFrames: aK,
            numberOfChannels: iK,
            timestamp: wK + XK / pK,
            data: rK
          }), XK += aK, VK -= aK
        }
      }
      static fromAudioBuffer(KK, wK) {
        if (!(KK instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const iK = KK.numberOfChannels,
          pK = KK.sampleRate,
          aK = KK.length,
          AK = Math.floor(24e4 / iK);
        let XK = 0,
          VK = aK;
        const rK = [];
        for (; VK > 0;) {
          const aK = Math.min(AK, VK),
            QK = new Float32Array(iK * aK);
          for (let wK = 0; wK < iK; wK++) KK.copyFromChannel(QK.subarray(wK * aK, (wK + 1) * aK), wK, XK);
          const WK = new JK({
            format: "f32-planar",
            sampleRate: pK,
            numberOfFrames: aK,
            numberOfChannels: iK,
            timestamp: wK + XK / pK,
            data: QK
          });
          rK.push(WK), XK += aK, VK -= aK
        }
        return rK
      }
    }
    const MK = KK => {
        switch (KK) {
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
      OK = KK => {
        switch (KK) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      dK = KK => {
        switch (KK) {
          case "u8":
          case "u8-planar":
            return (KK, wK) => (KK.getUint8(wK) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (KK, wK) => KK.getInt16(wK, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (KK, wK) => KK.getInt32(wK, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (KK, wK) => KK.getFloat32(wK, !0)
        }
      },
      fK = KK => {
        switch (KK) {
          case "u8":
          case "u8-planar":
            return (KK, wK, iK) => KK.setUint8(wK, (0, pK.bb)(Math.round(128 * iK) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (KK, wK, iK) => KK.setInt16(wK, (0, pK.bb)(Math.round(32768 * iK), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (KK, wK, iK) => KK.setInt32(wK, (0, pK.bb)(Math.round(2147483648 * iK), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (KK, wK, iK) => KK.setFloat32(wK, iK, !0)
        }
      },
      eK = KK => "undefined" !== typeof AudioData && KK instanceof AudioData,
      oK = KK => {
        switch (KK) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return KK
        }
      },
      FK = (KK, wK, iK, aK, AK, XK, VK, rK) => {
        const QK = dK(iK),
          WK = fK(aK),
          UK = MK(iK),
          vK = MK(aK),
          sK = OK(iK);
        if (OK(aK))
          if (sK) {
            const aK = new ArrayBuffer(rK * UK),
              AK = (0, pK.qd)(aK);
            KK.copyTo(aK, {
              planeIndex: XK,
              frameOffset: VK,
              frameCount: rK,
              format: iK
            });
            for (let KK = 0; KK < rK; KK++) {
              WK(wK, KK * vK, QK(AK, KK * UK))
            }
          } else {
            const aK = new ArrayBuffer(rK * AK * UK),
              sK = (0, pK.qd)(aK);
            KK.copyTo(aK, {
              planeIndex: 0,
              frameOffset: VK,
              frameCount: rK,
              format: iK
            });
            for (let KK = 0; KK < rK; KK++) {
              WK(wK, KK * vK, QK(sK, (KK * AK + XK) * UK))
            }
          }
        else if (sK) {
          const aK = new ArrayBuffer(rK * UK),
            XK = (0, pK.qd)(aK);
          for (let pK = 0; pK < AK; pK++) {
            KK.copyTo(aK, {
              planeIndex: pK,
              frameOffset: VK,
              frameCount: rK,
              format: iK
            });
            for (let KK = 0; KK < rK; KK++) {
              WK(wK, (KK * AK + pK) * vK, QK(XK, KK * UK))
            }
          }
        } else {
          const aK = new ArrayBuffer(rK * AK * UK),
            XK = (0, pK.qd)(aK);
          KK.copyTo(aK, {
            planeIndex: 0,
            frameOffset: VK,
            frameCount: rK,
            format: iK
          });
          for (let KK = 0; KK < rK; KK++)
            for (let iK = 0; iK < AK; iK++) {
              const pK = KK * AK + iK;
              WK(wK, pK * vK, QK(XK, pK * UK))
            }
        }
      },
      ZK = (KK, wK) => {
        const iK = KK.allocationSize({
            format: wK,
            planeIndex: 0
          }),
          pK = new ArrayBuffer(iK);
        return KK.copyTo(pK, {
          format: wK,
          planeIndex: 0
        }), new JK({
          data: pK,
          format: wK,
          numberOfChannels: KK.numberOfChannels,
          sampleRate: KK.sampleRate,
          timestamp: KK.timestamp,
          duration: KK.duration
        })
      }
  },
  43378: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      h: () => QK,
      j: () => AK,
      n: () => rK
    });
    const pK = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      aK = /^WEBVTT(.|\n)*?\n{2}/,
      AK = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class XK {
      constructor(KK) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = KK
      }
      parse(KK) {
        let wK;
        if (KK = KK.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), pK.lastIndex = 0, !this.preambleText) {
          if (!aK.test(KK)) throw new Error("WebVTT preamble incorrect.");
          wK = pK.exec(KK);
          const iK = KK.slice(0, wK?.index ?? KK.length).trimEnd();
          if (!iK) throw new Error("No WebVTT preamble provided.");
          this.preambleText = iK, wK && (KK = KK.slice(wK.index), pK.lastIndex = 0)
        }
        for (; wK = pK.exec(KK);) {
          const iK = KK.slice(0, wK.index),
            aK = wK[1],
            AK = wK.index + wK[0].length,
            XK = KK.indexOf("\n", AK) + 1,
            VK = KK.slice(AK, XK).trim();
          let QK = KK.indexOf("\n\n", AK); - 1 === QK && (QK = KK.length);
          const WK = rK(wK[2]),
            UK = rK(wK[3]) - WK,
            vK = KK.slice(XK, QK).trim();
          KK = KK.slice(QK).trimStart(), pK.lastIndex = 0;
          const sK = {
              timestamp: WK / 1e3,
              duration: UK / 1e3,
              text: vK,
              identifier: aK,
              settings: VK,
              notes: iK
            },
            jK = {};
          this.preambleEmitted || (jK.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(sK, jK)
        }
      }
    }
    const VK = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      rK = KK => {
        const wK = VK.exec(KK);
        if (!wK) throw new Error("Expected match.");
        return 36e5 * Number(wK[1] || "0") + 6e4 * Number(wK[2]) + 1e3 * Number(wK[3]) + Number(wK[4])
      },
      QK = KK => {
        const wK = Math.floor(KK / 36e5),
          iK = Math.floor(KK % 36e5 / 6e4),
          pK = Math.floor(KK % 6e4 / 1e3),
          aK = KK % 1e3;
        return wK.toString().padStart(2, "0") + ":" + iK.toString().padStart(2, "0") + ":" + pK.toString().padStart(2, "0") + "." + aK.toString().padStart(3, "0")
      }
  },
  43392: (KK, wK, iK) => {
    var pK;
    iK.d(wK, {
      d: () => QK,
      e: () => WK,
      g: () => vK,
      i: () => XK
    });
    var aK = iK(43394),
      AK = iK(43325);
    "undefined" !== typeof(pK || (pK = iK.t(aK, 2))) && (pK || (pK = iK.t(aK, 2)));
    class XK extends AK.h {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(KK) {
        !1 !== this._monotonicity && (this._monotonicity = KK)
      }
      _dispatchWrite(KK, wK) {
        this.onwrite?.(KK, wK), this._emit("write", {
          start: KK,
          end: wK
        })
      }
      slice(KK) {
        if (!Number.isInteger(KK) || KK < 0) throw new TypeError("offset must be a non-negative integer.");
        return new UK(this, KK)
      }
    }
    const VK = 65536,
      rK = 2 ** 32;
    class QK extends XK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !KK || "object" !== typeof KK) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== KK.onFinalize && "function" !== typeof KK.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = KK, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(VK, {
            maxByteLength: rK
          })
        } catch {
          this._buffer = new ArrayBuffer(VK), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(VK);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(KK) {
        let wK = this._buffer.byteLength;
        for (; wK < KK;) wK *= 2;
        if (wK !== this._buffer.byteLength) {
          if (wK > rK) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(wK);
          else {
            const KK = new ArrayBuffer(wK),
              iK = new Uint8Array(KK);
            iK.set(this._bytes, 0), this._buffer = KK, this._bytes = iK
          }
        }
      }
      _start() {}
      _write(KK, wK) {
        this._ensureSize(wK + KK.byteLength), this._bytes.set(KK, wK), this._maxPos = Math.max(this._maxPos, wK + KK.byteLength), this._dispatchWrite(wK, wK + KK.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(KK, wK) {
        return this._bytes.slice(KK, wK)
      }
    }
    class WK extends XK {
      _start() {}
      _write(KK, wK) {
        this._dispatchWrite(wK, wK + KK.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class UK extends XK {
      constructor(KK, wK) {
        super(), this._baseTarget = KK, this._offset = wK
      }
      _start() {}
      _write(KK, wK) {
        this._baseTarget._write(KK, this._offset + wK), this._dispatchWrite(wK, wK + KK.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(KK) {
        super._setMonotonicity(KK), this._baseTarget._setMonotonicity(KK)
      }
    }
    class vK {
      constructor(KK, wK) {
        if (this.rootPath = KK, this.getTarget = wK, "string" !== typeof KK) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof wK) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43370: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK
    });
    const pK = "Mediabunny v1.61.3"
  },
  43383: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(43325);
    class aK {
      constructor(KK, wK) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, KK._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = KK, KK._setMonotonicity(wK), KK._writerAcquired = !0
      }
      start() {
        (0, pK.N)(!this.started), this.target._start(), this.started = !0
      }
      write(KK) {
        (0, pK.N)(this.started && !this.finalized), this.maybeTrackWrites(KK), this.target._write(KK, this.pos), this.pos += KK.byteLength
      }
      seek(KK) {
        this.pos = KK
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, pK.N)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, pK.N)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(KK) {
        if (!this.trackedWrites) return;
        let wK = this.getPos();
        if (wK < this.trackedStart) {
          if (wK + KK.byteLength <= this.trackedStart) return;
          KK = KK.subarray(this.trackedStart - wK), wK = 0
        }
        const iK = wK + KK.byteLength - this.trackedStart;
        let pK = this.trackedWrites.byteLength;
        for (; pK < iK;) pK *= 2;
        if (pK !== this.trackedWrites.byteLength) {
          const KK = new Uint8Array(pK);
          KK.set(this.trackedWrites, 0), this.trackedWrites = KK
        }
        this.trackedWrites.set(KK, wK - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, wK + KK.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const KK = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, KK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);