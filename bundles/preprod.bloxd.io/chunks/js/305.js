/*! For license information please see emduab.305.fef6a0f9.chunk.js.LICENSE.txt */
export const id = 305;
export const ids = [305];
export const modules = {
  43738: (UU, pU, aU) => {
    function EU() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function cU(UU) {
      return UU instanceof Uint8Array && (!EU() || !Buffer.isBuffer(UU))
    }

    function XU(UU) {
      return UU instanceof ArrayBuffer
    }

    function dU(UU) {
      return !!EU() && Buffer.isBuffer(UU)
    }
    var HU = aU(43743).e,
      sU = aU(43745).b,
      hU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    pU.b = function(UU) {
      if (!cU(UU) && !XU(UU) && !dU(UU)) throw new TypeError(hU);
      var pU = !1,
        aU = !1;
      cU(UU) ? pU = !0 : XU(UU) && (aU = !0, UU = new Uint8Array(UU));
      var EU, HU, DU, vU = new sU(UU),
        AU = vU.maxCompressedLength();
      if (pU ? (EU = new Uint8Array(AU), DU = vU.compressToBuffer(EU)) : aU ? (EU = new ArrayBuffer(AU), HU = new Uint8Array(EU), DU = vU.compressToBuffer(HU)) : (EU = Buffer.alloc(AU), DU = vU.compressToBuffer(EU)), !EU.slice) {
        var nU = new Uint8Array(Array.prototype.slice.call(EU, 0, DU));
        if (pU) return nU;
        if (aU) return nU.buffer;
        throw new Error("Not implemented")
      }
      return EU.slice(0, DU)
    }
  },
  43745: (UU, pU) => {
    var aU = new Array(15);

    function EU(UU, pU) {
      return 506832829 * UU >>> pU
    }

    function cU(UU, pU) {
      return UU[pU] + (UU[pU + 1] << 8) + (UU[pU + 2] << 16) + (UU[pU + 3] << 24)
    }

    function XU(UU, pU, aU) {
      return UU[pU] === UU[aU] && UU[pU + 1] === UU[aU + 1] && UU[pU + 2] === UU[aU + 2] && UU[pU + 3] === UU[aU + 3]
    }

    function dU(UU, pU, aU, EU, cU) {
      var XU;
      for (XU = 0; XU < cU; XU++) aU[EU + XU] = UU[pU + XU]
    }

    function HU(UU, pU, aU, EU, cU) {
      return aU <= 60 ? (EU[cU] = aU - 1 << 2, cU += 1) : aU < 256 ? (EU[cU] = 240, EU[cU + 1] = aU - 1, cU += 2) : (EU[cU] = 244, EU[cU + 1] = aU - 1 & 255, EU[cU + 2] = aU - 1 >>> 8, cU += 3), dU(UU, pU, EU, cU, aU), cU + aU
    }

    function sU(UU, pU, aU, EU) {
      return EU < 12 && aU < 2048 ? (UU[pU] = 1 + (EU - 4 << 2) + (aU >>> 8 << 5), UU[pU + 1] = 255 & aU, pU + 2) : (UU[pU] = 2 + (EU - 1 << 2), UU[pU + 1] = 255 & aU, UU[pU + 2] = aU >>> 8, pU + 3)
    }

    function hU(UU, pU, aU, EU) {
      for (; EU >= 68;) pU = sU(UU, pU, aU, 64), EU -= 64;
      return EU > 64 && (pU = sU(UU, pU, aU, 60), EU -= 60), sU(UU, pU, aU, EU)
    }

    function DU(UU, pU, dU, sU, DU) {
      for (var vU = 1; 1 << vU <= dU && vU <= 14;) vU += 1;
      var AU = 32 - (vU -= 1);
      "undefined" === typeof aU[vU] && (aU[vU] = new Uint16Array(1 << vU));
      var nU, MU = aU[vU];
      for (nU = 0; nU < MU.length; nU++) MU[nU] = 0;
      var KU, VU, bU, CU, rU, TU, fU, WU, qU, lU, RU = pU + dU,
        FU = pU,
        PU = pU,
        IU = !0;
      if (dU >= 15)
        for (KU = RU - 15, bU = EU(cU(UU, pU += 1), AU); IU;) {
          TU = 32, CU = pU;
          do {
            if (VU = bU, fU = TU >>> 5, TU += 1, CU = (pU = CU) + fU, pU > KU) {
              IU = !1;
              break
            }
            bU = EU(cU(UU, CU), AU), rU = FU + MU[VU], MU[VU] = pU - FU
          } while (!XU(UU, pU, rU));
          if (!IU) break;
          DU = HU(UU, PU, pU - PU, sU, DU);
          do {
            for (WU = pU, qU = 4; pU + qU < RU && UU[pU + qU] === UU[rU + qU];) qU += 1;
            if (pU += qU, DU = hU(sU, DU, WU - rU, qU), PU = pU, pU >= KU) {
              IU = !1;
              break
            }
            MU[EU(cU(UU, pU - 1), AU)] = pU - 1 - FU, rU = FU + MU[lU = EU(cU(UU, pU), AU)], MU[lU] = pU - FU
          } while (XU(UU, pU, rU));
          if (!IU) break;
          bU = EU(cU(UU, pU += 1), AU)
        }
      return PU < RU && (DU = HU(UU, PU, RU - PU, sU, DU)), DU
    }

    function vU(UU, pU, aU) {
      do {
        pU[aU] = 127 & UU, (UU >>>= 7) > 0 && (pU[aU] += 128), aU += 1
      } while (UU > 0);
      return aU
    }

    function AU(UU) {
      this.array = UU
    }
    AU.prototype.maxCompressedLength = function() {
      var UU = this.array.length;
      return 32 + UU + Math.floor(UU / 6)
    }, AU.prototype.compressToBuffer = function(UU) {
      var pU, aU = this.array,
        EU = aU.length,
        cU = 0,
        XU = 0;
      for (XU = vU(EU, UU, XU); cU < EU;) XU = DU(aU, cU, pU = Math.min(EU - cU, 65536), UU, XU), cU += pU;
      return XU
    }, pU.b = AU
  },
  43743: (UU, pU) => {
    var aU = [0, 255, 65535, 16777215, 4294967295];

    function EU(UU, pU, aU, EU, cU) {
      var XU;
      for (XU = 0; XU < cU; XU++) aU[EU + XU] = UU[pU + XU]
    }

    function cU(UU, pU, aU, EU) {
      var cU;
      for (cU = 0; cU < EU; cU++) UU[pU + cU] = UU[pU - aU + cU]
    }

    function XU(UU) {
      this.array = UU, this.pos = 0
    }
    XU.prototype.readUncompressedLength = function() {
      for (var UU, pU, aU = 0, EU = 0; EU < 32 && this.pos < this.array.length;) {
        if (UU = this.array[this.pos], this.pos += 1, (pU = 127 & UU) << EU >>> EU !== pU) return -1;
        if (aU |= pU << EU, UU < 128) return aU;
        EU += 7
      }
      return -1
    }, XU.prototype.uncompressToBuffer = function(UU) {
      for (var pU, XU, dU, HU, sU = this.array, hU = sU.length, DU = this.pos, vU = 0; DU < sU.length;)
        if (pU = sU[DU], DU += 1, 0 === (3 & pU)) {
          if ((XU = 1 + (pU >>> 2)) > 60) {
            if (DU + 3 >= hU) return !1;
            dU = XU - 60, XU = 1 + ((XU = sU[DU] + (sU[DU + 1] << 8) + (sU[DU + 2] << 16) + (sU[DU + 3] << 24)) & aU[dU]), DU += dU
          }
          if (DU + XU > hU) return !1;
          EU(sU, DU, UU, vU, XU), DU += XU, vU += XU
        } else {
          switch (3 & pU) {
            case 1:
              XU = 4 + (pU >>> 2 & 7), HU = sU[DU] + (pU >>> 5 << 8), DU += 1;
              break;
            case 2:
              if (DU + 1 >= hU) return !1;
              XU = 1 + (pU >>> 2), HU = sU[DU] + (sU[DU + 1] << 8), DU += 2;
              break;
            case 3:
              if (DU + 3 >= hU) return !1;
              XU = 1 + (pU >>> 2), HU = sU[DU] + (sU[DU + 1] << 8) + (sU[DU + 2] << 16) + (sU[DU + 3] << 24), DU += 4
          }
          if (0 === HU || HU > vU) return !1;
          cU(UU, vU, HU, XU), vU += XU
        } return !0
    }, pU.e = XU
  },
  42508: UU => {
    UU.exports = function(UU, pU, aU, EU) {
      var cU = self || window;
      try {
        try {
          var XU;
          try {
            XU = new cU.Blob([UU])
          } catch (hU) {
            (XU = new(cU.BlobBuilder || cU.WebKitBlobBuilder || cU.MozBlobBuilder || cU.MSBlobBuilder)).append(UU), XU = XU.getBlob()
          }
          var dU = cU.URL || cU.webkitURL,
            HU = dU.createObjectURL(XU),
            sU = new cU[pU](HU, aU);
          return dU.revokeObjectURL(HU), sU
        } catch (hU) {
          return new cU[pU]("data:application/javascript,".concat(encodeURIComponent(UU)), aU)
        }
      } catch (hU) {
        if (!EU) throw Error("Inline worker is not supported");
        return new cU[pU](EU, aU)
      }
    }
  },
  43891: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => cU,
      f: () => hU,
      j: () => nU,
      k: () => dU,
      l: () => MU
    });
    var EU = aU(43894);
    const cU = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      XU = [-1, 1, 2, 3, 4, 5, 6, 8],
      dU = UU => {
        if (!UU || UU.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const pU = new EU.c(UU),
          aU = HU(pU),
          {
            frequencyIndex: cU,
            sampleRate: dU
          } = sU(pU),
          hU = pU.readBits(4);
        let DU = null;
        hU >= 1 && hU <= 7 && (DU = XU[hU]);
        let vU = aU,
          AU = !1,
          nU = dU;
        if (5 === aU || 29 === aU) AU = 29 === aU, nU = sU(pU).sampleRate, vU = HU(pU), 22 === vU && pU.skipBits(4);
        else
          for (; pU.getBitsLeft() > 15;) {
            const UU = pU.pos;
            if (695 === pU.readBits(11)) {
              5 === HU(pU) && pU.readBits(1) && (nU = sU(pU).sampleRate, pU.getBitsLeft() > 11 && 1352 === pU.readBits(11) && (AU = !!pU.readBits(1)));
              break
            }
            pU.pos = UU + 1
          }
        return null !== DU && DU > 1 && (AU = !1), {
          objectType: aU,
          coreObjectType: vU,
          frequencyIndex: cU,
          channelConfiguration: hU,
          outputSampleRate: nU,
          outputNumberOfChannels: AU && 1 === DU ? 2 : DU
        }
      },
      HU = UU => {
        const pU = UU.readBits(5);
        return 31 === pU ? 32 + UU.readBits(6) : pU
      },
      sU = UU => {
        const pU = UU.readBits(4);
        return 15 === pU ? {
          frequencyIndex: pU,
          sampleRate: UU.readBits(24)
        } : {
          frequencyIndex: pU,
          sampleRate: pU < cU.length ? cU[pU] : null
        }
      },
      hU = UU => {
        const pU = 5 === UU.objectType || 29 === UU.objectType,
          aU = 29 === UU.objectType,
          cU = pU ? UU.outputSampleRate / 2 : UU.outputSampleRate,
          dU = aU ? 1 : UU.outputNumberOfChannels,
          HU = XU.indexOf(dU);
        if (-1 === HU) throw new TypeError(`Unsupported number of channels: ${UU.outputNumberOfChannels}`);
        let sU = 16;
        UU.objectType >= 32 && (sU += 6), 15 === AU(cU) && (sU += 24), pU && (sU += 9, 15 === AU(UU.outputSampleRate) && (sU += 24));
        const hU = Math.ceil(sU / 8),
          nU = new Uint8Array(hU),
          MU = new EU.c(nU);
        return DU(MU, UU.objectType), vU(MU, cU), MU.writeBits(4, HU), pU && (vU(MU, UU.outputSampleRate), DU(MU, 2)), MU.writeBits(3, 0), nU
      },
      DU = (UU, pU) => {
        pU < 32 ? UU.writeBits(5, pU) : (UU.writeBits(5, 31), UU.writeBits(6, pU - 32))
      },
      vU = (UU, pU) => {
        const aU = AU(pU);
        UU.writeBits(4, aU), 15 === aU && UU.writeBits(24, pU)
      },
      AU = UU => {
        const pU = cU.indexOf(UU);
        return -1 === pU ? 15 : pU
      },
      nU = UU => {
        const pU = new Uint8Array(7),
          aU = new EU.c(pU),
          {
            coreObjectType: cU,
            frequencyIndex: XU,
            channelConfiguration: dU
          } = UU,
          HU = cU - 1;
        return aU.writeBits(12, 4095), aU.writeBits(1, 0), aU.writeBits(2, 0), aU.writeBits(1, 1), aU.writeBits(2, HU), aU.writeBits(4, XU), aU.writeBits(1, 0), aU.writeBits(3, dU), aU.writeBits(1, 0), aU.writeBits(1, 0), aU.writeBits(1, 0), aU.writeBits(1, 0), aU.skipBits(13), aU.writeBits(11, 2047), aU.writeBits(2, 0), {
          header: pU,
          bitstream: aU
        }
      },
      MU = (UU, pU) => {
        UU.pos = 30, UU.writeBits(13, pU)
      }
  },
  43894: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    class EU {
      constructor(UU) {
        this.bytes = UU, this.pos = 0
      }
      seekToByte(UU) {
        this.pos = 8 * UU
      }
      readBit() {
        const UU = Math.floor(this.pos / 8),
          pU = this.bytes[UU] ?? 0,
          aU = 7 - (7 & this.pos),
          EU = (pU & 1 << aU) >> aU;
        return this.pos++, EU
      }
      readBits(UU) {
        if (1 === UU) return this.readBit();
        let pU = 0;
        for (let aU = 0; aU < UU; aU++) pU <<= 1, pU |= this.readBit();
        return pU
      }
      writeBits(UU, pU) {
        const aU = this.pos + UU;
        for (let EU = this.pos; EU < aU; EU++) {
          const UU = Math.floor(EU / 8);
          let cU = this.bytes[UU];
          const XU = 7 - (7 & EU);
          cU &= ~(1 << XU), cU |= (pU & 1 << aU - EU - 1) >> aU - EU - 1 << XU, this.bytes[UU] = cU
        }
        this.pos = aU
      }
      copyBits(UU, pU) {
        let aU = 0;
        for (; aU < UU - 7; aU += 8) this.writeBits(8, pU.readBits(8));
        const EU = UU - aU;
        EU > 0 && this.writeBits(EU, pU.readBits(EU))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const UU = this.pos / 8,
          pU = this.bytes[UU] ?? 0;
        return this.pos += 8, pU
      }
      skipBits(UU) {
        this.pos += UU
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const UU = new EU(this.bytes);
        return UU.pos = this.pos, UU
      }
    }
  },
  43909: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => pp,
      g: () => sU,
      j: () => ap,
      m: () => wU,
      p: () => hU,
      q: () => JU,
      r: () => Vp,
      u: () => CU,
      x: () => rU,
      y: () => OU,
      C: () => WU,
      G: () => SU,
      H: () => mU,
      K: () => tU,
      I: () => TU,
      O: () => ZU,
      R: () => KU,
      S: () => PU,
      T: () => eU,
      V: () => AU,
      W: () => nU,
      _: () => Up,
      bb: () => np,
      cb: () => cp,
      gb: () => gU,
      ib: () => yU,
      jb: () => oU,
      lb: () => fU,
      nb: () => GU
    });
    var EU = aU(43900),
      cU = aU(43871),
      XU = aU(43914);
    const dU = [48e3, 44100, 32e3],
      HU = [24e3, 22050, 16e3];
    var sU, hU, DU = aU(43894),
      vU = aU(43920);
    ! function(UU) {
      UU[UU.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", UU[UU.SLICE_DPA = 2] = "SLICE_DPA", UU[UU.SLICE_DPB = 3] = "SLICE_DPB", UU[UU.SLICE_DPC = 4] = "SLICE_DPC", UU[UU.IDR = 5] = "IDR", UU[UU.SEI = 6] = "SEI", UU[UU.SPS = 7] = "SPS", UU[UU.PPS = 8] = "PPS", UU[UU.AUD = 9] = "AUD", UU[UU.SPS_EXT = 13] = "SPS_EXT"
    }(sU || (sU = {})),
    function(UU) {
      UU[UU.RASL_N = 8] = "RASL_N", UU[UU.RASL_R = 9] = "RASL_R", UU[UU.BLA_W_LP = 16] = "BLA_W_LP", UU[UU.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", UU[UU.VPS_NUT = 32] = "VPS_NUT", UU[UU.SPS_NUT = 33] = "SPS_NUT", UU[UU.PPS_NUT = 34] = "PPS_NUT", UU[UU.AUD_NUT = 35] = "AUD_NUT", UU[UU.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", UU[UU.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(hU || (hU = {}));
    const AU = function*(UU) {
        let pU = 0,
          aU = -1;
        for (; pU < UU.length - 2;) {
          const EU = UU.indexOf(0, pU);
          if (-1 === EU || EU >= UU.length - 2) break;
          pU = EU;
          let cU = 0;
          pU + 3 < UU.length && 0 === UU[pU + 1] && 0 === UU[pU + 2] && 1 === UU[pU + 3] ? cU = 4 : 0 === UU[pU + 1] && 1 === UU[pU + 2] && (cU = 3), 0 !== cU ? (-1 !== aU && pU > aU && (yield {
            offset: aU,
            length: pU - aU
          }), aU = pU + cU, pU = aU) : pU++
        } - 1 !== aU && aU < UU.length && (yield {
          offset: aU,
          length: UU.length - aU
        })
      },
      nU = function*(UU, pU) {
        let aU = 0;
        const EU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
        for (; aU + pU <= UU.length;) {
          let UU;
          1 === pU ? UU = EU.getUint8(aU) : 2 === pU ? UU = EU.getUint16(aU, !1) : 3 === pU ? UU = (0, cU.qb)(EU, aU, !1) : ((0, cU.L)(4 === pU), UU = EU.getUint32(aU, !1)), aU += pU, yield {
            offset: aU,
            length: UU
          }, aU += UU
        }
      },
      MU = (UU, pU) => {
        if (pU.description) {
          const aU = 3 & (0, cU._c)(pU.description)[4];
          return nU(UU, aU + 1)
        }
        return AU(UU)
      },
      KU = UU => 31 & UU,
      VU = UU => {
        const pU = [],
          aU = UU.length;
        for (let EU = 0; EU < aU; EU++) EU + 2 < aU && 0 === UU[EU] && 0 === UU[EU + 1] && 3 === UU[EU + 2] ? (pU.push(0, 0), EU += 2) : pU.push(UU[EU]);
        return new Uint8Array(pU)
      },
      bU = new Uint8Array([0, 0, 0, 1]),
      CU = UU => {
        const pU = UU.reduce(((UU, pU) => UU + bU.byteLength + pU.byteLength), 0),
          aU = new Uint8Array(pU);
        let EU = 0;
        for (const cU of UU) aU.set(bU, EU), EU += bU.byteLength, aU.set(cU, EU), EU += cU.byteLength;
        return aU
      },
      rU = (UU, pU) => {
        const aU = UU.reduce(((UU, aU) => UU + pU + aU.byteLength), 0),
          EU = new Uint8Array(aU);
        let XU = 0;
        for (const dU of UU) {
          const UU = new DataView(EU.buffer, EU.byteOffset, EU.byteLength);
          switch (pU) {
            case 1:
              UU.setUint8(XU, dU.byteLength);
              break;
            case 2:
              UU.setUint16(XU, dU.byteLength, !1);
              break;
            case 3:
              (0, cU.Kc)(UU, XU, dU.byteLength, !1);
              break;
            case 4:
              UU.setUint32(XU, dU.byteLength, !1)
          }
          XU += pU, EU.set(dU, XU), XU += dU.byteLength
        }
        return EU
      },
      TU = UU => {
        try {
          const pU = [],
            aU = [],
            EU = [];
          for (const cU of AU(UU)) {
            const XU = UU.subarray(cU.offset, cU.offset + cU.length),
              dU = KU(XU[0]);
            dU === sU.SPS ? pU.push(XU) : dU === sU.PPS ? aU.push(XU) : dU === sU.SPS_EXT && EU.push(XU)
          }
          if (0 === pU.length) return null;
          if (0 === aU.length) return null;
          const XU = pU[0],
            dU = lU(XU);
          (0, cU.L)(null !== dU);
          const HU = 100 === dU.profileIdc || 110 === dU.profileIdc || 122 === dU.profileIdc || 144 === dU.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: dU.profileIdc,
            profileCompatibility: dU.constraintFlags,
            avcLevelIndication: dU.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: pU,
            pictureParameterSets: aU,
            chromaFormat: HU ? dU.chromaFormatIdc : null,
            bitDepthLumaMinus8: HU ? dU.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: HU ? dU.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: HU ? EU : null
          }
        } catch (pU) {
          return XU.e._error("Error building AVC Decoder Configuration Record:", pU), null
        }
      },
      fU = UU => {
        const pU = [];
        pU.push(UU.configurationVersion), pU.push(UU.avcProfileIndication), pU.push(UU.profileCompatibility), pU.push(UU.avcLevelIndication), pU.push(252 | 3 & UU.lengthSizeMinusOne), pU.push(224 | 31 & UU.sequenceParameterSets.length);
        for (const aU of UU.sequenceParameterSets) {
          const UU = aU.byteLength;
          pU.push(UU >> 8), pU.push(255 & UU);
          for (let EU = 0; EU < UU; EU++) pU.push(aU[EU])
        }
        pU.push(UU.pictureParameterSets.length);
        for (const aU of UU.pictureParameterSets) {
          const UU = aU.byteLength;
          pU.push(UU >> 8), pU.push(255 & UU);
          for (let EU = 0; EU < UU; EU++) pU.push(aU[EU])
        }
        if ((100 === UU.avcProfileIndication || 110 === UU.avcProfileIndication || 122 === UU.avcProfileIndication || 144 === UU.avcProfileIndication) && null !== UU.chromaFormat) {
          (0, cU.L)(null !== UU.bitDepthLumaMinus8), (0, cU.L)(null !== UU.bitDepthChromaMinus8), (0, cU.L)(null !== UU.sequenceParameterSetExt), pU.push(252 | 3 & UU.chromaFormat), pU.push(248 | 7 & UU.bitDepthLumaMinus8), pU.push(248 | 7 & UU.bitDepthChromaMinus8), pU.push(UU.sequenceParameterSetExt.length);
          for (const aU of UU.sequenceParameterSetExt) {
            const UU = aU.byteLength;
            pU.push(UU >> 8), pU.push(255 & UU);
            for (let EU = 0; EU < UU; EU++) pU.push(aU[EU])
          }
        }
        return new Uint8Array(pU)
      },
      WU = UU => {
        try {
          const pU = (0, cU.Wc)(UU);
          let aU = 0;
          const EU = pU.getUint8(aU++),
            XU = pU.getUint8(aU++),
            dU = pU.getUint8(aU++),
            HU = pU.getUint8(aU++),
            sU = 3 & pU.getUint8(aU++),
            hU = 31 & pU.getUint8(aU++),
            DU = [];
          for (let cU = 0; cU < hU; cU++) {
            const EU = pU.getUint16(aU, !1);
            aU += 2, DU.push(UU.subarray(aU, aU + EU)), aU += EU
          }
          const vU = pU.getUint8(aU++),
            AU = [];
          for (let cU = 0; cU < vU; cU++) {
            const EU = pU.getUint16(aU, !1);
            aU += 2, AU.push(UU.subarray(aU, aU + EU)), aU += EU
          }
          const nU = {
            configurationVersion: EU,
            avcProfileIndication: XU,
            profileCompatibility: dU,
            avcLevelIndication: HU,
            lengthSizeMinusOne: sU,
            sequenceParameterSets: DU,
            pictureParameterSets: AU,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === XU || 110 === XU || 122 === XU || 144 === XU) && aU + 4 <= UU.length) {
            const EU = 3 & pU.getUint8(aU++),
              cU = 7 & pU.getUint8(aU++),
              XU = 7 & pU.getUint8(aU++),
              dU = pU.getUint8(aU++);
            nU.chromaFormat = EU, nU.bitDepthLumaMinus8 = cU, nU.bitDepthChromaMinus8 = XU;
            const HU = [];
            for (let sU = 0; sU < dU; sU++) {
              const EU = pU.getUint16(aU, !1);
              aU += 2, HU.push(UU.subarray(aU, aU + EU)), aU += EU
            }
            nU.sequenceParameterSetExt = HU
          }
          return nU
        } catch (pU) {
          return XU.e._error("Error deserializing AVC Decoder Configuration Record:", pU), null
        }
      },
      qU = {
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
      lU = UU => {
        try {
          const pU = VU(UU),
            aU = new DU.c(pU);
          aU.skipBits(1), aU.skipBits(2);
          if (7 !== aU.readBits(5)) return null;
          const XU = aU.readAlignedByte(),
            dU = aU.readAlignedByte(),
            HU = aU.readAlignedByte();
          (0, cU.tc)(aU);
          let sU = 1,
            hU = 0,
            vU = 0,
            AU = 0;
          if (100 === XU || 110 === XU || 122 === XU || 244 === XU || 44 === XU || 83 === XU || 86 === XU || 118 === XU || 128 === XU) {
            sU = (0, cU.tc)(aU), 3 === sU && (AU = aU.readBits(1)), hU = (0, cU.tc)(aU), vU = (0, cU.tc)(aU), aU.skipBits(1);
            if (aU.readBits(1))
              for (let UU = 0; UU < (3 !== sU ? 8 : 12); UU++) {
                if (aU.readBits(1)) {
                  const pU = UU < 6 ? 16 : 64;
                  let EU = 8,
                    XU = 8;
                  for (let UU = 0; UU < pU; UU++) {
                    if (0 !== XU) {
                      XU = (EU + (0, cU.uc)(aU) + 256) % 256
                    }
                    EU = 0 === XU ? EU : XU
                  }
                }
              }
          }(0, cU.tc)(aU);
          const nU = (0, cU.tc)(aU);
          if (0 === nU)(0, cU.tc)(aU);
          else if (1 === nU) {
            aU.skipBits(1), (0, cU.uc)(aU), (0, cU.uc)(aU);
            const UU = (0, cU.tc)(aU);
            for (let pU = 0; pU < UU; pU++)(0, cU.uc)(aU)
          }(0, cU.tc)(aU), aU.skipBits(1);
          const MU = (0, cU.tc)(aU),
            KU = (0, cU.tc)(aU),
            bU = 16 * (MU + 1),
            CU = 16 * (KU + 1);
          let rU = bU,
            TU = CU;
          const fU = aU.readBits(1);
          fU || aU.skipBits(1), aU.skipBits(1);
          if (aU.readBits(1)) {
            const UU = (0, cU.tc)(aU),
              pU = (0, cU.tc)(aU),
              EU = (0, cU.tc)(aU),
              XU = (0, cU.tc)(aU);
            let dU, HU;
            if (0 === (0 === AU ? sU : 0)) dU = 1, HU = 2 - fU;
            else {
              dU = 3 === sU ? 1 : 2, HU = (1 === sU ? 2 : 1) * (2 - fU)
            }
            rU -= dU * (UU + pU), TU -= HU * (EU + XU)
          }
          let WU = 2,
            lU = 2,
            FU = 2,
            PU = 0,
            IU = {
              num: 1,
              den: 1
            },
            ZU = null,
            xU = null,
            zU = null,
            BU = null;
          const uU = aU.pos;
          if (aU.readBits(1)) {
            if (aU.readBits(1)) {
              const UU = aU.readBits(8);
              if (255 === UU) IU = {
                num: aU.readBits(16),
                den: aU.readBits(16)
              };
              else {
                const pU = qU[UU];
                pU && (IU = pU)
              }
            }
            aU.readBits(1) && aU.skipBits(1);
            if (aU.readBits(1)) {
              aU.skipBits(3), PU = aU.readBits(1);
              aU.readBits(1) && (WU = aU.readBits(8), lU = aU.readBits(8), FU = aU.readBits(8))
            }
            aU.readBits(1) && ((0, cU.tc)(aU), (0, cU.tc)(aU));
            aU.readBits(1) && (aU.skipBits(32), aU.skipBits(32), aU.skipBits(1));
            const UU = aU.readBits(1);
            UU && RU(aU);
            const pU = aU.readBits(1);
            pU && RU(aU), (UU || pU) && aU.skipBits(1), aU.skipBits(1), zU = aU.pos, BU = aU.readBits(1), BU && (aU.skipBits(1), (0, cU.tc)(aU), (0, cU.tc)(aU), (0, cU.tc)(aU), (0, cU.tc)(aU), ZU = (0, cU.tc)(aU), xU = (0, cU.tc)(aU))
          }
          if (null === ZU) {
            (0, cU.L)(null === xU);
            if (44 !== XU && 86 !== XU && 100 !== XU && 110 !== XU && 122 !== XU && 244 !== XU || !(16 & dU)) {
              const UU = MU + 1,
                pU = (2 - fU) * (KU + 1),
                aU = EU.i.find((UU => UU.level >= HU)) ?? (0, cU.$b)(EU.i),
                XU = Math.min(Math.floor(aU.maxDpbMbs / (UU * pU)), 16);
              ZU = XU, xU = XU
            } else ZU = 0, xU = 0
          }
          return (0, cU.L)(null !== xU), {
            emulationUnpreventedBytes: pU,
            profileIdc: XU,
            constraintFlags: dU,
            levelIdc: HU,
            frameMbsOnlyFlag: fU,
            chromaFormatIdc: sU,
            bitDepthLumaMinus8: hU,
            bitDepthChromaMinus8: vU,
            codedWidth: bU,
            codedHeight: CU,
            displayWidth: rU,
            displayHeight: TU,
            pixelAspectRatio: IU,
            colourPrimaries: WU,
            matrixCoefficients: FU,
            transferCharacteristics: lU,
            fullRangeFlag: PU,
            numReorderFrames: ZU,
            maxDecFrameBuffering: xU,
            vuiParametersFlagBitOffset: uU,
            bitstreamRestrictionFlagBitOffset: zU,
            bitstreamRestrictionFlag: BU
          }
        } catch (pU) {
          return XU.e._error("Error parsing AVC SPS:", pU), null
        }
      },
      RU = UU => {
        const pU = (0, cU.tc)(UU);
        UU.skipBits(4), UU.skipBits(4);
        for (let aU = 0; aU <= pU; aU++)(0, cU.tc)(UU), (0, cU.tc)(UU), UU.skipBits(1);
        UU.skipBits(5), UU.skipBits(5), UU.skipBits(5), UU.skipBits(5)
      },
      FU = (UU, pU) => {
        if (pU.description) {
          const aU = 3 & (0, cU._c)(pU.description)[21];
          return nU(UU, aU + 1)
        }
        return AU(UU)
      },
      PU = UU => UU >> 1 & 63,
      IU = UU => {
        try {
          const pU = new DU.c(VU(UU));
          pU.skipBits(16), pU.readBits(4);
          const aU = pU.readBits(3),
            EU = pU.readBits(1),
            {
              general_profile_space: XU,
              general_tier_flag: dU,
              general_profile_idc: HU,
              general_profile_compatibility_flags: sU,
              general_constraint_indicator_flags: hU,
              general_level_idc: vU
            } = xU(pU, aU);
          (0, cU.tc)(pU);
          const AU = (0, cU.tc)(pU);
          let nU = 0;
          3 === AU && (nU = pU.readBits(1));
          const MU = (0, cU.tc)(pU),
            KU = (0, cU.tc)(pU);
          let bU = MU,
            CU = KU;
          if (pU.readBits(1)) {
            const UU = (0, cU.tc)(pU),
              aU = (0, cU.tc)(pU),
              EU = (0, cU.tc)(pU),
              XU = (0, cU.tc)(pU);
            let dU = 1,
              HU = 1;
            const sU = 0 === nU ? AU : 0;
            1 === sU ? (dU = 2, HU = 2) : 2 === sU && (dU = 2, HU = 1), bU -= (UU + aU) * dU, CU -= (EU + XU) * HU
          }
          const rU = (0, cU.tc)(pU),
            TU = (0, cU.tc)(pU);
          (0, cU.tc)(pU);
          const fU = pU.readBits(1);
          let WU = 0;
          for (let UU = fU ? 0 : aU; UU <= aU; UU++)(0, cU.tc)(pU), WU = (0, cU.tc)(pU), (0, cU.tc)(pU);
          (0, cU.tc)(pU), (0, cU.tc)(pU), (0, cU.tc)(pU), (0, cU.tc)(pU), (0, cU.tc)(pU), (0, cU.tc)(pU), pU.readBits(1) && pU.readBits(1) && zU(pU), pU.skipBits(1), pU.skipBits(1), pU.readBits(1) && (pU.skipBits(4), pU.skipBits(4), (0, cU.tc)(pU), (0, cU.tc)(pU), pU.skipBits(1));
          const qU = (0, cU.tc)(pU);
          if (BU(pU, qU), pU.readBits(1)) {
            const UU = (0, cU.tc)(pU);
            for (let aU = 0; aU < UU; aU++)(0, cU.tc)(pU), pU.skipBits(1)
          }
          pU.skipBits(1), pU.skipBits(1);
          let lU = 2,
            RU = 2,
            FU = 2,
            PU = 0,
            IU = 0,
            ZU = {
              num: 1,
              den: 1
            };
          if (pU.readBits(1)) {
            const UU = YU(pU, aU);
            ZU = UU.pixelAspectRatio, lU = UU.colourPrimaries, RU = UU.transferCharacteristics, FU = UU.matrixCoefficients, PU = UU.fullRangeFlag, IU = UU.minSpatialSegmentationIdc
          }
          return {
            displayWidth: bU,
            displayHeight: CU,
            pixelAspectRatio: ZU,
            colourPrimaries: lU,
            transferCharacteristics: RU,
            matrixCoefficients: FU,
            fullRangeFlag: PU,
            maxDecFrameBuffering: WU + 1,
            spsMaxSubLayersMinus1: aU,
            spsTemporalIdNestingFlag: EU,
            generalProfileSpace: XU,
            generalTierFlag: dU,
            generalProfileIdc: HU,
            generalProfileCompatibilityFlags: sU,
            generalConstraintIndicatorFlags: hU,
            generalLevelIdc: vU,
            chromaFormatIdc: AU,
            bitDepthLumaMinus8: rU,
            bitDepthChromaMinus8: TU,
            minSpatialSegmentationIdc: IU
          }
        } catch (pU) {
          return XU.e._error("Error parsing HEVC SPS:", pU), null
        }
      },
      ZU = UU => {
        try {
          const pU = [],
            aU = [],
            EU = [],
            XU = [];
          for (const cU of AU(UU)) {
            const dU = UU.subarray(cU.offset, cU.offset + cU.length),
              HU = PU(dU[0]);
            HU === hU.VPS_NUT ? pU.push(dU) : HU === hU.SPS_NUT ? aU.push(dU) : HU === hU.PPS_NUT ? EU.push(dU) : HU !== hU.PREFIX_SEI_NUT && HU !== hU.SUFFIX_SEI_NUT || XU.push(dU)
          }
          if (0 === aU.length || 0 === EU.length) return null;
          const dU = IU(aU[0]);
          if (!dU) return null;
          let HU = 0;
          if (EU.length > 0) {
            const UU = EU[0],
              pU = new DU.c(VU(UU));
            pU.skipBits(16), (0, cU.tc)(pU), (0, cU.tc)(pU), pU.skipBits(1), pU.skipBits(1), pU.skipBits(3), pU.skipBits(1), pU.skipBits(1), (0, cU.tc)(pU), (0, cU.tc)(pU), (0, cU.uc)(pU), pU.skipBits(1), pU.skipBits(1), pU.readBits(1) && (0, cU.tc)(pU), (0, cU.uc)(pU), (0, cU.uc)(pU), pU.skipBits(1), pU.skipBits(1), pU.skipBits(1), pU.skipBits(1);
            const aU = pU.readBits(1),
              XU = pU.readBits(1);
            HU = aU || XU ? aU && !XU ? 2 : !aU && XU ? 3 : 0 : 0
          }
          const sU = [...pU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: hU.VPS_NUT,
            nalUnits: pU
          }] : [], ...aU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: hU.SPS_NUT,
            nalUnits: aU
          }] : [], ...EU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: hU.PPS_NUT,
            nalUnits: EU
          }] : [], ...XU.length ? [{
            arrayCompleteness: 1,
            nalUnitType: PU(XU[0][0]),
            nalUnits: XU
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: dU.generalProfileSpace,
            generalTierFlag: dU.generalTierFlag,
            generalProfileIdc: dU.generalProfileIdc,
            generalProfileCompatibilityFlags: dU.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: dU.generalConstraintIndicatorFlags,
            generalLevelIdc: dU.generalLevelIdc,
            minSpatialSegmentationIdc: dU.minSpatialSegmentationIdc,
            parallelismType: HU,
            chromaFormatIdc: dU.chromaFormatIdc,
            bitDepthLumaMinus8: dU.bitDepthLumaMinus8,
            bitDepthChromaMinus8: dU.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: dU.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: dU.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: sU
          }
        } catch (pU) {
          return XU.e._error("Error building HEVC Decoder Configuration Record:", pU), null
        }
      },
      xU = (UU, pU) => {
        const aU = UU.readBits(2),
          EU = UU.readBits(1),
          cU = UU.readBits(5);
        let XU = 0;
        for (let DU = 0; DU < 32; DU++) XU = XU << 1 | UU.readBits(1);
        const dU = new Uint8Array(6);
        for (let DU = 0; DU < 6; DU++) dU[DU] = UU.readBits(8);
        const HU = UU.readBits(8),
          sU = [],
          hU = [];
        for (let DU = 0; DU < pU; DU++) sU.push(UU.readBits(1)), hU.push(UU.readBits(1));
        if (pU > 0)
          for (let DU = pU; DU < 8; DU++) UU.skipBits(2);
        for (let DU = 0; DU < pU; DU++) sU[DU] && UU.skipBits(88), hU[DU] && UU.skipBits(8);
        return {
          general_profile_space: aU,
          general_tier_flag: EU,
          general_profile_idc: cU,
          general_profile_compatibility_flags: XU,
          general_constraint_indicator_flags: dU,
          general_level_idc: HU
        }
      },
      zU = UU => {
        for (let pU = 0; pU < 4; pU++)
          for (let aU = 0; aU < (3 === pU ? 2 : 6); aU++) {
            if (UU.readBits(1)) {
              const aU = Math.min(64, 1 << 4 + (pU << 1));
              pU > 1 && (0, cU.uc)(UU);
              for (let pU = 0; pU < aU; pU++)(0, cU.uc)(UU)
            } else(0, cU.tc)(UU)
          }
      },
      BU = (UU, pU) => {
        const aU = [];
        for (let EU = 0; EU < pU; EU++) aU[EU] = uU(UU, EU, pU, aU)
      },
      uU = (UU, pU, aU, EU) => {
        let XU = 0,
          dU = 0,
          HU = 0;
        if (0 !== pU && (dU = UU.readBits(1)), dU) {
          if (pU === aU) {
            HU = pU - ((0, cU.tc)(UU) + 1)
          } else HU = pU - 1;
          UU.readBits(1), (0, cU.tc)(UU);
          const dU = EU[HU] ?? 0;
          for (let pU = 0; pU <= dU; pU++) {
            UU.readBits(1) || UU.readBits(1)
          }
          XU = EU[HU]
        } else {
          const pU = (0, cU.tc)(UU),
            aU = (0, cU.tc)(UU);
          for (let EU = 0; EU < pU; EU++)(0, cU.tc)(UU), UU.readBits(1);
          for (let EU = 0; EU < aU; EU++)(0, cU.tc)(UU), UU.readBits(1);
          XU = pU + aU
        }
        return XU
      },
      YU = (UU, pU) => {
        let aU = 2,
          EU = 2,
          XU = 2,
          dU = 0,
          HU = 0,
          sU = {
            num: 1,
            den: 1
          };
        if (UU.readBits(1)) {
          const pU = UU.readBits(8);
          if (255 === pU) sU = {
            num: UU.readBits(16),
            den: UU.readBits(16)
          };
          else {
            const UU = qU[pU];
            UU && (sU = UU)
          }
        }
        return UU.readBits(1) && UU.readBits(1), UU.readBits(1) && (UU.readBits(3), dU = UU.readBits(1), UU.readBits(1) && (aU = UU.readBits(8), EU = UU.readBits(8), XU = UU.readBits(8))), UU.readBits(1) && ((0, cU.tc)(UU), (0, cU.tc)(UU)), UU.readBits(1), UU.readBits(1), UU.readBits(1), UU.readBits(1) && ((0, cU.tc)(UU), (0, cU.tc)(UU), (0, cU.tc)(UU), (0, cU.tc)(UU)), UU.readBits(1) && (UU.readBits(32), UU.readBits(32), UU.readBits(1) && (0, cU.tc)(UU), UU.readBits(1) && NU(UU, !0, pU)), UU.readBits(1) && (UU.readBits(1), UU.readBits(1), UU.readBits(1), HU = (0, cU.tc)(UU), (0, cU.tc)(UU), (0, cU.tc)(UU), (0, cU.tc)(UU), (0, cU.tc)(UU)), {
          pixelAspectRatio: sU,
          colourPrimaries: aU,
          transferCharacteristics: EU,
          matrixCoefficients: XU,
          fullRangeFlag: dU,
          minSpatialSegmentationIdc: HU
        }
      },
      NU = (UU, pU, aU) => {
        let EU = !1,
          XU = !1,
          dU = !1;
        pU && (EU = 1 === UU.readBits(1), XU = 1 === UU.readBits(1), (EU || XU) && (dU = 1 === UU.readBits(1), dU && (UU.readBits(8), UU.readBits(5), UU.readBits(1), UU.readBits(5)), UU.readBits(4), UU.readBits(4), dU && UU.readBits(4), UU.readBits(5), UU.readBits(5), UU.readBits(5)));
        for (let HU = 0; HU <= aU; HU++) {
          let pU = !0;
          1 === UU.readBits(1) || (pU = 1 === UU.readBits(1));
          let aU = !1;
          pU ? (0, cU.tc)(UU) : aU = 1 === UU.readBits(1);
          let HU = 1;
          if (!aU) {
            HU = (0, cU.tc)(UU) + 1
          }
          EU && LU(UU, HU, dU), XU && LU(UU, HU, dU)
        }
      },
      LU = (UU, pU, aU) => {
        for (let EU = 0; EU < pU; EU++)(0, cU.tc)(UU), (0, cU.tc)(UU), aU && ((0, cU.tc)(UU), (0, cU.tc)(UU)), UU.readBits(1)
      },
      GU = UU => {
        const pU = [];
        pU.push(UU.configurationVersion), pU.push((3 & UU.generalProfileSpace) << 6 | (1 & UU.generalTierFlag) << 5 | 31 & UU.generalProfileIdc), pU.push(UU.generalProfileCompatibilityFlags >>> 24 & 255), pU.push(UU.generalProfileCompatibilityFlags >>> 16 & 255), pU.push(UU.generalProfileCompatibilityFlags >>> 8 & 255), pU.push(255 & UU.generalProfileCompatibilityFlags), pU.push(...UU.generalConstraintIndicatorFlags), pU.push(255 & UU.generalLevelIdc), pU.push(240 | UU.minSpatialSegmentationIdc >> 8 & 15), pU.push(255 & UU.minSpatialSegmentationIdc), pU.push(252 | 3 & UU.parallelismType), pU.push(252 | 3 & UU.chromaFormatIdc), pU.push(248 | 7 & UU.bitDepthLumaMinus8), pU.push(248 | 7 & UU.bitDepthChromaMinus8), pU.push(UU.avgFrameRate >> 8 & 255), pU.push(255 & UU.avgFrameRate), pU.push((3 & UU.constantFrameRate) << 6 | (7 & UU.numTemporalLayers) << 3 | (1 & UU.temporalIdNested) << 2 | 3 & UU.lengthSizeMinusOne), pU.push(255 & UU.arrays.length);
        for (const aU of UU.arrays) {
          pU.push((1 & aU.arrayCompleteness) << 7 | 63 & aU.nalUnitType), pU.push(aU.nalUnits.length >> 8 & 255), pU.push(255 & aU.nalUnits.length);
          for (const UU of aU.nalUnits) {
            pU.push(UU.length >> 8 & 255), pU.push(255 & UU.length);
            for (let aU = 0; aU < UU.length; aU++) pU.push(UU[aU])
          }
        }
        return new Uint8Array(pU)
      },
      SU = UU => {
        try {
          const pU = (0, cU.Wc)(UU);
          let aU = 0;
          const EU = pU.getUint8(aU++),
            XU = pU.getUint8(aU++),
            dU = XU >> 6 & 3,
            HU = XU >> 5 & 1,
            sU = 31 & XU,
            hU = pU.getUint32(aU, !1);
          aU += 4;
          const DU = UU.subarray(aU, aU + 6);
          aU += 6;
          const vU = pU.getUint8(aU++),
            AU = (15 & pU.getUint8(aU++)) << 8 | pU.getUint8(aU++),
            nU = 3 & pU.getUint8(aU++),
            MU = 3 & pU.getUint8(aU++),
            KU = 7 & pU.getUint8(aU++),
            VU = 7 & pU.getUint8(aU++),
            bU = pU.getUint16(aU, !1);
          aU += 2;
          const CU = pU.getUint8(aU++),
            rU = CU >> 6 & 3,
            TU = CU >> 3 & 7,
            fU = CU >> 2 & 1,
            WU = 3 & CU,
            qU = pU.getUint8(aU++),
            lU = [];
          for (let cU = 0; cU < qU; cU++) {
            const EU = pU.getUint8(aU++),
              cU = EU >> 7 & 1,
              XU = 63 & EU,
              dU = pU.getUint16(aU, !1);
            aU += 2;
            const HU = [];
            for (let sU = 0; sU < dU; sU++) {
              const EU = pU.getUint16(aU, !1);
              aU += 2, HU.push(UU.subarray(aU, aU + EU)), aU += EU
            }
            lU.push({
              arrayCompleteness: cU,
              nalUnitType: XU,
              nalUnits: HU
            })
          }
          return {
            configurationVersion: EU,
            generalProfileSpace: dU,
            generalTierFlag: HU,
            generalProfileIdc: sU,
            generalProfileCompatibilityFlags: hU,
            generalConstraintIndicatorFlags: DU,
            generalLevelIdc: vU,
            minSpatialSegmentationIdc: AU,
            parallelismType: nU,
            chromaFormatIdc: MU,
            bitDepthLumaMinus8: KU,
            bitDepthChromaMinus8: VU,
            avgFrameRate: bU,
            constantFrameRate: rU,
            numTemporalLayers: TU,
            temporalIdNested: fU,
            lengthSizeMinusOne: WU,
            arrays: lU
          }
        } catch (pU) {
          return XU.e._error("Error deserializing HEVC Decoder Configuration Record:", pU), null
        }
      };
    var iU;
    ! function(UU) {
      UU[UU.audAllowed = 0] = "audAllowed", UU[UU.beforeFirstVcl = 1] = "beforeFirstVcl", UU[UU.afterFirstVcl = 2] = "afterFirstVcl", UU[UU.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", UU[UU.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(iU || (iU = {}));
    const jU = {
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
      eU = UU => {
        const pU = new DU.c(UU);
        if (2 !== pU.readBits(2)) return null;
        const aU = pU.readBits(1),
          XU = (pU.readBits(1) << 1) + aU;
        3 === XU && pU.skipBits(1);
        if (1 === pU.readBits(1)) return null;
        if (0 !== pU.readBits(1)) return null;
        pU.skipBits(2);
        if (4817730 !== pU.readBits(24)) return null;
        let dU = 8;
        if (XU >= 2) {
          dU = pU.readBits(1) ? 12 : 10
        }
        const HU = pU.readBits(3);
        let sU = 0,
          hU = 0;
        if (7 !== HU) {
          if (hU = pU.readBits(1), 1 === XU || 3 === XU) {
            const UU = pU.readBits(1),
              aU = pU.readBits(1);
            sU = UU || aU ? UU && !aU ? 2 : 1 : 3, pU.skipBits(1)
          } else sU = 1
        } else sU = 3, hU = 1;
        const vU = (pU.readBits(16) + 1) * (pU.readBits(16) + 1);
        let AU = (0, cU.$b)(EU.z).level;
        for (const cU of EU.z)
          if (vU <= cU.maxPictureSize) {
            AU = cU.level;
            break
          } const nU = jU[HU];
        return {
          profile: XU,
          level: AU,
          bitDepth: dU,
          chromaSubsampling: sU,
          videoFullRangeFlag: hU,
          colourPrimaries: nU?.colourPrimaries ?? 2,
          transferCharacteristics: nU?.transferCharacteristics ?? 2,
          matrixCoefficients: nU?.matrixCoefficients ?? 2
        }
      },
      QU = function*(UU) {
        const pU = new DU.c(UU),
          aU = () => {
            let UU = 0;
            for (let aU = 0; aU < 8; aU++) {
              const EU = pU.readAlignedByte();
              if (UU += (127 & EU) * 2 ** (7 * aU), !(128 & EU)) break;
              if (7 === aU && 128 & EU) return null
            }
            return UU > 2 ** 32 - 1 ? null : UU
          };
        for (; pU.getBitsLeft() >= 8;) {
          pU.skipBits(1);
          const EU = pU.readBits(4),
            XU = pU.readBits(1),
            dU = pU.readBits(1);
          let HU;
          if (pU.skipBits(1), XU && pU.skipBits(8), dU) {
            const UU = aU();
            if (null === UU) return;
            HU = UU
          } else HU = Math.floor(pU.getBitsLeft() / 8);
          (0, cU.L)(pU.pos % 8 === 0), yield {
            type: EU,
            data: UU.subarray(pU.pos / 8, pU.pos / 8 + HU)
          }, pU.skipBits(8 * HU)
        }
      },
      tU = UU => {
        for (const {
            type: pU,
            data: aU
          }
          of QU(UU)) {
          if (1 !== pU) continue;
          const UU = new DU.c(aU),
            EU = UU.readBits(3),
            cU = (UU.readBits(1), UU.readBits(1));
          let XU = 0,
            dU = 0,
            HU = 0;
          if (cU) XU = UU.readBits(5);
          else {
            let pU = 0;
            if (UU.readBits(1)) {
              UU.skipBits(32), UU.skipBits(32);
              if (UU.readBits(1)) {
                let pU = 0;
                for (; pU < 32 && !UU.readBits(1);) pU++;
                pU < 32 && UU.skipBits(pU)
              }
              pU = UU.readBits(1), pU && (HU = UU.readBits(5), UU.skipBits(32), UU.skipBits(5), UU.skipBits(5))
            }
            const aU = UU.readBits(1),
              EU = UU.readBits(5);
            for (let cU = 0; cU <= EU; cU++) {
              UU.skipBits(12);
              const EU = UU.readBits(5);
              if (0 === cU && (XU = EU), EU > 7) {
                const pU = UU.readBits(1);
                0 === cU && (dU = pU)
              }
              if (pU) {
                if (UU.readBits(1)) {
                  const pU = HU + 1;
                  UU.skipBits(pU), UU.skipBits(pU), UU.skipBits(1)
                }
              }
              if (aU) {
                UU.readBits(1) && UU.skipBits(4)
              }
            }
          }
          const sU = UU.readBits(4),
            hU = UU.readBits(4),
            vU = sU + 1;
          UU.skipBits(vU);
          const AU = hU + 1;
          UU.skipBits(AU);
          let nU = 0;
          if (nU = cU ? 0 : UU.readBits(1), nU && (UU.skipBits(4), UU.skipBits(3)), UU.skipBits(1), UU.skipBits(1), UU.skipBits(1), !cU) {
            UU.skipBits(1), UU.skipBits(1), UU.skipBits(1), UU.skipBits(1);
            const pU = UU.readBits(1);
            pU && (UU.skipBits(1), UU.skipBits(1));
            let aU = 0;
            if (aU = UU.readBits(1) ? 2 : UU.readBits(1), aU > 0) {
              UU.readBits(1) || UU.skipBits(1)
            }
            pU && UU.skipBits(3)
          }
          UU.skipBits(1), UU.skipBits(1), UU.skipBits(1);
          const MU = UU.readBits(1);
          let KU = 8;
          if (2 === EU && MU) {
            KU = UU.readBits(1) ? 12 : 10
          } else EU <= 2 && (KU = MU ? 10 : 8);
          let VU = 0;
          1 !== EU && (VU = UU.readBits(1));
          let bU = 2,
            CU = 2,
            rU = 2;
          UU.readBits(1) && (bU = UU.readBits(8), CU = UU.readBits(8), rU = UU.readBits(8));
          let TU = 0,
            fU = 1,
            WU = 1,
            qU = 0;
          return VU ? TU = UU.readBits(1) : 1 === bU && 13 === CU && 0 === rU ? (TU = 1, fU = 0, WU = 0) : (TU = UU.readBits(1), 0 === EU ? (fU = 1, WU = 1) : 1 === EU ? (fU = 0, WU = 0) : 12 === KU ? (fU = UU.readBits(1), WU = fU ? UU.readBits(1) : 0) : (fU = 1, WU = 0), fU && WU && (qU = UU.readBits(2))), {
            profile: EU,
            level: XU,
            tier: dU,
            bitDepth: KU,
            monochrome: VU,
            chromaSubsamplingX: fU,
            chromaSubsamplingY: WU,
            chromaSamplePosition: qU,
            videoFullRangeFlag: TU,
            colourPrimaries: bU,
            transferCharacteristics: CU,
            matrixCoefficients: rU
          }
        }
        return null
      },
      JU = UU => 2 !== UU.colourPrimaries || 2 !== UU.transferCharacteristics || 2 !== UU.matrixCoefficients,
      yU = UU => {
        const pU = (0, cU.Wc)(UU),
          aU = pU.getUint8(9),
          EU = pU.getUint16(10, !0),
          XU = pU.getUint32(12, !0),
          dU = pU.getInt16(16, !0),
          HU = pU.getUint8(18);
        let sU = null;
        return HU && (sU = UU.subarray(19, 21 + aU)), {
          outputChannelCount: aU,
          preSkip: EU,
          inputSampleRate: XU,
          outputGain: dU,
          channelMappingFamily: HU,
          channelMappingTable: sU
        }
      },
      kU = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      oU = UU => {
        const pU = UU[0] >> 3,
          aU = 3 & UU[0];
        let EU;
        return EU = 0 === aU ? 1 : 1 === aU || 2 === aU ? 2 : 63 & UU[1], {
          durationInSamples: kU[pU] * EU
        }
      },
      gU = UU => {
        if (UU.length < 7) throw new Error("Setup header is too short.");
        if (5 !== UU[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...UU.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const pU = UU.length,
          aU = new Uint8Array(pU);
        for (let DU = 0; DU < pU; DU++) aU[DU] = UU[pU - 1 - DU];
        const EU = new DU.c(aU);
        let cU = 0;
        for (; EU.getBitsLeft() > 97;)
          if (1 === EU.readBits(1)) {
            cU = EU.pos;
            break
          } if (0 === cU) throw new Error("Invalid Setup header: framing bit not found.");
        let XU = 0,
          dU = !1,
          HU = 0;
        for (; EU.getBitsLeft() >= 97;) {
          const UU = EU.pos,
            pU = EU.readBits(8),
            aU = EU.readBits(16),
            cU = EU.readBits(16);
          if (pU > 63 || 0 !== aU || 0 !== cU) {
            EU.pos = UU;
            break
          }
          if (EU.skipBits(1), XU++, XU > 64) break;
          EU.clone().readBits(6) + 1 === XU && (dU = !0, HU = XU)
        }
        if (!dU) throw new Error("Invalid Setup header: mode header not found.");
        if (HU > 63) throw new Error(`Unsupported mode count: ${HU}.`);
        const sU = HU;
        EU.pos = 0, EU.skipBits(cU);
        const hU = Array(sU).fill(0);
        for (let DU = sU - 1; DU >= 0; DU--) EU.skipBits(40), hU[DU] = EU.readBits(1);
        return {
          modeBlockflags: hU
        }
      },
      mU = (UU, pU, aU) => {
        switch (UU) {
          case "avc":
            for (const UU of MU(aU, pU)) {
              const pU = aU[UU.offset],
                EU = KU(pU);
              if (EU >= sU.NON_IDR_SLICE && EU <= sU.SLICE_DPC) return "delta";
              if (EU === sU.IDR) return "key";
              if (EU === sU.SEI && !(0, cU.xb)()) {
                const pU = aU.subarray(UU.offset, UU.offset + UU.length),
                  EU = VU(pU);
                let XU = 1;
                do {
                  let UU = 0;
                  for (;;) {
                    const pU = EU[XU++];
                    if (void 0 === pU) break;
                    if (UU += pU, pU < 255) break
                  }
                  let pU = 0;
                  for (;;) {
                    const UU = EU[XU++];
                    if (void 0 === UU) break;
                    if (pU += UU, UU < 255) break
                  }
                  if (UU === 6) {
                    const UU = new DU.c(EU);
                    UU.pos = 8 * XU;
                    const pU = (0, cU.tc)(UU),
                      aU = UU.readBits(1);
                    if (0 === pU && 1 === aU) return "key"
                  }
                  XU += pU
                } while (XU < EU.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const UU of FU(aU, pU)) {
              const pU = PU(aU[UU.offset]);
              if (pU < hU.BLA_W_LP) return "delta";
              if (pU <= hU.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & aU[0]) ? "key" : "delta";
          case "vp9": {
            const UU = new DU.c(aU);
            if (2 !== UU.readBits(2)) return null;
            const pU = UU.readBits(1);
            3 === (UU.readBits(1) << 1) + pU && UU.skipBits(1);
            if (UU.readBits(1)) return null;
            return 0 === UU.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let UU = !1;
            for (const {
                type: pU,
                data: EU
              }
              of QU(aU))
              if (1 === pU) {
                const pU = new DU.c(EU);
                pU.skipBits(4), UU = !!pU.readBits(1)
              } else if (3 === pU || 6 === pU || 7 === pU) {
              if (UU) return "key";
              const pU = new DU.c(EU);
              if (pU.readBits(1)) return null;
              return 0 === pU.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, cU.I)(UU), (0, cU.L)(!1)
        }
      };
    var wU;
    ! function(UU) {
      UU[UU.STREAMINFO = 0] = "STREAMINFO", UU[UU.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", UU[UU.PICTURE = 6] = "PICTURE"
    }(wU || (wU = {}));
    const OU = (UU, pU, aU) => {
        const EU = [UU],
          XU = cU.Uc.encode(vU.d);
        let dU = new Uint8Array(4 + XU.length),
          HU = new DataView(dU.buffer);
        HU.setUint32(0, XU.length, !0), dU.set(XU, 4), EU.push(dU);
        const sU = [],
          hU = (UU, pU) => {
            const aU = `${UU}=${pU}`,
              XU = cU.Uc.encode(aU);
            dU = new Uint8Array(4 + XU.length), HU = new DataView(dU.buffer), HU.setUint32(0, XU.length, !0), dU.set(XU, 4), EU.push(dU), sU.push(UU)
          };
        for (const {
            key: vU,
            value: KU
          }
          of(0, cU._b)(pU)) switch (vU) {
          case "title":
            hU("TITLE", KU);
            break;
          case "description":
            hU("DESCRIPTION", KU);
            break;
          case "artist":
            hU("ARTIST", KU);
            break;
          case "album":
            hU("ALBUM", KU);
            break;
          case "albumArtist":
            hU("ALBUMARTIST", KU);
            break;
          case "genre":
            hU("GENRE", KU);
            break;
          case "date":
            hU("DATE", KU.toISOString().slice(0, 10));
            break;
          case "comment":
            hU("COMMENT", KU);
            break;
          case "lyrics":
            hU("LYRICS", KU);
            break;
          case "trackNumber":
            hU("TRACKNUMBER", KU.toString());
            break;
          case "tracksTotal":
            hU("TRACKTOTAL", KU.toString());
            break;
          case "discNumber":
            hU("DISCNUMBER", KU.toString());
            break;
          case "discsTotal":
            hU("DISCTOTAL", KU.toString());
            break;
          case "beatsPerMinute":
            hU("BPM", KU.toString());
            break;
          case "images":
            if (!aU) break;
            for (const UU of KU) {
              const pU = "coverFront" === UU.kind ? 3 : "coverBack" === UU.kind ? 4 : 0,
                aU = new Uint8Array(UU.mimeType.length);
              for (let cU = 0; cU < UU.mimeType.length; cU++) aU[cU] = UU.mimeType.charCodeAt(cU);
              const EU = cU.Uc.encode(UU.description ?? ""),
                XU = new Uint8Array(8 + aU.length + 4 + EU.length + 16 + 4 + UU.data.length),
                dU = (0, cU.Wc)(XU);
              dU.setUint32(0, pU, !1), dU.setUint32(4, aU.length, !1), XU.set(aU, 8), dU.setUint32(8 + aU.length, EU.length, !1), XU.set(EU, 12 + aU.length), dU.setUint32(28 + aU.length + EU.length, UU.data.length, !1), XU.set(UU.data, 32 + aU.length + EU.length);
              hU("METADATA_BLOCK_PICTURE", (0, cU.P)(XU))
            }
            break;
          case "raw":
            break;
          default:
            (0, cU.I)(vU)
        }
        if (pU.raw)
          for (const cU in pU.raw) {
            const UU = pU.raw[cU] ?? pU.raw[cU.toLowerCase()];
            if ("vendor" !== cU && null != UU && !sU.includes(cU))
              if ("string" === typeof UU) hU(cU, UU);
              else if (Array.isArray(UU)) {
              if (UU.every((UU => "string" === typeof UU)))
                for (const pU of UU) hU(cU, pU)
            }
          }
        const DU = new Uint8Array(4);
        (0, cU.Wc)(DU).setUint32(0, sU.length, !0), EU.splice(2, 0, DU);
        const AU = EU.reduce(((UU, pU) => UU + pU.length), 0),
          nU = new Uint8Array(AU);
        let MU = 0;
        for (const cU of EU) nU.set(cU, MU), MU += cU.length;
        return nU
      },
      Up = UU => {
        if (UU.length < 7) return null;
        if (11 !== UU[0] || 119 !== UU[1]) return null;
        const pU = new DU.c(UU);
        pU.skipBits(16), pU.skipBits(16);
        const aU = pU.readBits(2);
        if (3 === aU) return null;
        const EU = pU.readBits(6),
          cU = pU.readBits(5);
        if (cU > 8) return null;
        const XU = pU.readBits(3),
          dU = pU.readBits(3);
        0 !== (1 & dU) && 1 !== dU && pU.skipBits(2), 0 !== (4 & dU) && pU.skipBits(2), 2 === dU && pU.skipBits(2);
        return {
          fscod: aU,
          bsid: cU,
          bsmod: XU,
          acmod: dU,
          lfeon: pU.readBits(1),
          bitRateCode: Math.floor(EU / 2)
        }
      },
      pp = new Uint8Array([5, 4, 65, 67, 45, 51]),
      ap = new Uint8Array([5, 4, 69, 65, 67, 51]),
      Ep = [1, 2, 3, 6],
      cp = UU => {
        if (UU.length < 6) return null;
        if (11 !== UU[0] || 119 !== UU[1]) return null;
        const pU = new DU.c(UU);
        pU.skipBits(16);
        const aU = pU.readBits(2);
        if (pU.skipBits(3), 0 !== aU && 2 !== aU) return null;
        const EU = pU.readBits(11),
          cU = pU.readBits(2);
        let XU, sU = 0;
        3 === cU ? (sU = pU.readBits(2), XU = 3) : XU = pU.readBits(2);
        const hU = pU.readBits(3),
          vU = pU.readBits(1),
          AU = pU.readBits(5);
        if (AU < 11 || AU > 16) return null;
        const nU = Ep[XU];
        let MU;
        MU = cU < 3 ? dU[cU] / 1e3 : HU[sU] / 1e3;
        return {
          dataRate: Math.round((EU + 1) * MU / (16 * nU)),
          substreams: [{
            fscod: cU,
            fscod2: sU,
            bsid: AU,
            bsmod: 0,
            acmod: hU,
            lfeon: vU,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Xp = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      dp = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Hp = [16, 16, 20, 20, 0, 24, 24, 0],
      sp = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      hp = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Dp = [32e3, 44100, 48e3, 0],
      vp = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Ap = [512, 1024, 2048, 4096],
      np = UU => {
        const pU = Mp(UU),
          aU = (0, cU.Wc)(UU);
        let EU = pU ? 4 * Math.ceil(pU.frameSize / 4) : 0,
          XU = null;
        for (; EU + 4 <= UU.length && 1683496997 === aU.getUint32(EU);) {
          const pU = Kp(UU.subarray(EU));
          if (!pU) break;
          XU ??= pU, EU += pU.frameSize
        }
        if (pU) return {
          frameSize: XU ? EU : pU.frameSize,
          sampleRate: pU.sampleRate,
          numberOfChannels: pU.numberOfChannels,
          sampleCount: pU.sampleCount,
          channelLayout: pU.channelLayout,
          pcmResolution: pU.pcmResolution,
          bitRate: pU.bitRate,
          core: pU,
          hasExtensions: null !== XU
        };
        if (!XU?.asset) return null;
        const {
          asset: dU
        } = XU;
        return {
          frameSize: EU,
          sampleRate: dU.sampleRate,
          numberOfChannels: dU.numberOfChannels,
          sampleCount: dU.sampleCount,
          channelLayout: dU.channelLayout,
          pcmResolution: dU.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Mp = UU => {
        if (UU.length < 18) return null;
        if (127 !== UU[0] || 254 !== UU[1] || 128 !== UU[2] || 1 !== UU[3]) return null;
        const pU = new DU.c(UU);
        if (pU.skipBits(32), pU.skipBits(1), 31 !== pU.readBits(5)) return null;
        const aU = pU.readBits(1),
          EU = pU.readBits(7) + 1;
        if (EU % 8 !== 0) return null;
        const cU = pU.readBits(14) + 1;
        if (cU < 96) return null;
        const XU = pU.readBits(6);
        if (XU >= sp.length) return null;
        const dU = Xp[pU.readBits(4)];
        if (0 === dU) return null;
        const HU = dp[pU.readBits(5)];
        if (0 !== pU.readBits(1)) return null;
        pU.skipBits(4), pU.skipBits(5);
        const sU = pU.readBits(2);
        if (3 === sU) return null;
        pU.skipBits(1), aU && pU.skipBits(16), pU.skipBits(7);
        const hU = Hp[pU.readBits(3)];
        if (0 === hU) return null;
        const vU = 0 !== sU;
        return {
          frameSize: cU,
          sampleRate: dU,
          numberOfChannels: sp[XU] + (vU ? 1 : 0),
          sampleCount: 32 * EU,
          channelLayout: hp[XU] | (vU ? 8 : 0),
          amode: XU,
          lfePresent: vU,
          bitRate: HU,
          pcmResolution: hU
        }
      },
      Kp = UU => {
        if (UU.length < 10) return null;
        if (100 !== UU[0] || 88 !== UU[1] || 32 !== UU[2] || 37 !== UU[3]) return null;
        const pU = new DU.c(UU);
        pU.skipBits(32), pU.skipBits(8);
        const aU = pU.readBits(2),
          EU = pU.readBits(1),
          XU = 8 + 4 * EU,
          dU = 16 + 4 * EU;
        pU.skipBits(XU);
        const HU = pU.readBits(dU) + 1,
          sU = {
            frameSize: HU,
            asset: null
          };
        if (!pU.readBits(1)) return sU;
        const hU = Dp[pU.readBits(2)],
          vU = 512 * (pU.readBits(3) + 1);
        pU.readBits(1) && pU.skipBits(36);
        const AU = pU.readBits(3) + 1,
          nU = pU.readBits(3) + 1,
          MU = [];
        for (let cU = 0; cU < AU; cU++) MU.push(pU.readBits(aU + 1));
        for (const DU of MU) pU.skipBits(8 * (0, cU.qc)(DU));
        if (pU.readBits(1)) {
          pU.skipBits(2);
          const UU = pU.readBits(2) + 1 << 2,
            aU = pU.readBits(2) + 1;
          pU.skipBits(aU * UU)
        }
        for (let cU = 0; cU < nU; cU++) pU.skipBits(dU);
        pU.skipBits(9), pU.skipBits(3), pU.readBits(1) && pU.skipBits(4), pU.readBits(1) && pU.skipBits(24), pU.readBits(1) && pU.skipBits(8 * (pU.readBits(10) + 1));
        const KU = pU.readBits(5) + 1,
          VU = vp[pU.readBits(4)],
          bU = pU.readBits(8) + 1;
        let CU = 0;
        if (pU.readBits(1) && (bU > 2 && pU.skipBits(1), bU > 6 && pU.skipBits(1), pU.readBits(1))) {
          const UU = pU.readBits(2) + 1 << 2;
          CU = pU.readBits(UU)
        }
        return 0 === hU || pU.getBitsLeft() < 0 ? sU : {
          frameSize: HU,
          asset: {
            sampleRate: VU,
            numberOfChannels: bU,
            sampleCount: Math.round(vU * VU / hU),
            channelLayout: CU,
            pcmResolution: KU
          }
        }
      },
      Vp = UU => {
        const pU = new Uint8Array(20),
          aU = (0, cU.Wc)(pU);
        aU.setUint32(0, UU.sampleRate), aU.setUint32(4, UU.bitRate), aU.setUint32(8, UU.bitRate), pU[12] = UU.pcmResolution;
        const EU = UU.core && !UU.hasExtensions ? 1 : 0,
          XU = new DU.c(pU);
        return XU.seekToByte(13), XU.writeBits(2, Math.max(Ap.indexOf(UU.sampleCount), 0)), XU.writeBits(5, EU), XU.writeBits(1, UU.core?.lfePresent ? 1 : 0), XU.writeBits(6, UU.core?.amode ?? 0), XU.writeBits(14, UU.core ? UU.core.frameSize - 1 : 0), XU.writeBits(1, 0), XU.writeBits(3, 0), XU.writeBits(16, UU.channelLayout), XU.writeBits(1, 0), XU.writeBits(1, 0), XU.writeBits(1, 0), XU.writeBits(5, 0), pU
      }
  },
  43900: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => NU,
      C: () => qU,
      E: () => rU,
      H: () => WU,
      I: () => fU,
      M: () => TU,
      N: () => ZU,
      P: () => IU,
      S: () => PU,
      U: () => FU,
      V: () => GU,
      Z: () => SU,
      e: () => sU,
      i: () => DU,
      m: () => HU,
      q: () => lU,
      r: () => dU,
      v: () => hU,
      x: () => XU,
      z: () => AU
    });
    var EU = aU(43909),
      cU = aU(43871);
    const XU = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      dU = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      HU = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      sU = [...HU, ...dU],
      hU = ["webvtt"],
      DU = [{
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
      vU = [{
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
      AU = [{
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
      nU = [{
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
      MU = ".01.01.01.01.00",
      KU = ".0.110.01.01.01.0",
      VU = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      bU = ["dtsc", "dtsh", "dtsl", "dtse"],
      CU = [{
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
      rU = (UU, pU, aU, EU, XU) => {
        if ("avc" === UU) {
          const UU = 100,
            XU = Math.ceil(pU / 16) * Math.ceil(aU / 16),
            dU = DU.find((UU => XU <= UU.maxMacroblocks && EU <= UU.maxBitrate)) ?? (0, cU.$b)(DU),
            HU = dU ? dU.level : 0;
          return `avc1.${UU.toString(16).padStart(2,"0")}${"00"}${HU.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === UU) {
          const UU = "",
            XU = 1,
            dU = "6",
            HU = pU * aU,
            sU = vU.find((UU => HU <= UU.maxPictureSize && EU <= UU.maxBitrate)) ?? (0, cU.$b)(vU),
            hU = "B0";
          return `hev1.${UU}${XU}.${dU}.${sU.tier}${sU.level}.${hU}`
        }
        if ("vp8" === UU) return "vp8";
        if ("vp9" === UU) {
          const UU = pU * aU,
            XU = "08";
          return `vp09.${"00"}.${(AU.find((pU=>UU<=pU.maxPictureSize&&EU<=pU.maxBitrate))??(0,cU.$b)(AU)).level.toString().padStart(2,"0")}.${XU}`
        }
        if ("av1" === UU) {
          const UU = 0,
            XU = pU * aU,
            dU = nU.find((UU => XU <= UU.maxPictureSize && EU <= UU.maxBitrate)) ?? (0, cU.$b)(nU),
            HU = "08";
          return `av01.${UU}.${dU.level.toString().padStart(2,"0")}${dU.tier}.${HU}`
        }
        if ("prores" === UU) {
          const UU = 2073600,
            cU = Math.pow(pU * aU / UU, .95),
            dU = CU.filter((UU => UU.alpha === XU));
          let HU = dU[0].fourCc,
            sU = 1 / 0;
          for (const {
              fourCc: pU,
              bitrate: aU
            }
            of dU) {
            const UU = Math.abs(aU * cU - EU);
            UU < sU && (sU = UU, HU = pU)
          }
          return HU
        }
        throw (0, cU.I)(UU), new TypeError(`Unhandled codec '${String(UU)}'.`)
      },
      TU = UU => {
        const pU = UU.split(".");
        return [1, 1, Number(pU[1]), 2, 1, Number(pU[2]), 3, 1, Number(pU[3]), 4, 1, pU[4] ? Number(pU[4]) : 1]
      },
      fU = UU => {
        const pU = UU.split("."),
          aU = Number(pU[1]),
          EU = pU[2],
          cU = (aU << 5) + Number(EU.slice(0, -1)),
          XU = "H" === EU.slice(-1) ? 1 : 0,
          dU = Number(pU[3]);
        return [129, cU, (XU << 7) + ((8 === dU ? 0 : 1) << 6) + ((12 === dU ? 1 : 0) << 5) + ((pU[4] ? Number(pU[4]) : 0) << 4) + ((pU[5] ? Number(pU[5][0]) : 1) << 3) + ((pU[5] ? Number(pU[5][1]) : 1) << 2) + (pU[5] ? Number(pU[5][2]) : 0), 0]
      },
      WU = UU => {
        const {
          codec: pU,
          codecDescription: aU,
          colorSpace: XU,
          avcCodecInfo: dU,
          hevcCodecInfo: HU,
          vp9CodecInfo: sU,
          av1CodecInfo: hU,
          proresFormat: DU
        } = UU;
        if ("avc" === pU) {
          if ((0, cU.L)(null !== UU.avcType), dU) {
            const pU = new Uint8Array([dU.avcProfileIndication, dU.profileCompatibility, dU.avcLevelIndication]);
            return `avc${UU.avcType}.${(0,cU.S)(pU)}`
          }
          if (!aU || aU.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${UU.avcType}.${(0,cU.S)(aU.subarray(1,4))}`
        }
        if ("hevc" === pU) {
          let UU, pU, EU, XU, dU, sU;
          if (HU) UU = HU.generalProfileSpace, pU = HU.generalProfileIdc, EU = (0, cU.vc)(HU.generalProfileCompatibilityFlags), XU = HU.generalTierFlag, dU = HU.generalLevelIdc, sU = [...HU.generalConstraintIndicatorFlags];
          else {
            if (!aU || aU.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const HU = (0, cU.Wc)(aU),
              hU = HU.getUint8(1);
            UU = hU >> 6 & 3, pU = 31 & hU, EU = (0, cU.vc)(HU.getUint32(2)), XU = hU >> 5 & 1, dU = HU.getUint8(12), sU = [];
            for (let UU = 0; UU < 6; UU++) sU.push(HU.getUint8(6 + UU))
          }
          let hU = "hev1.";
          for (hU += ["", "A", "B", "C"][UU] + pU, hU += ".", hU += EU.toString(16).toUpperCase(), hU += ".", hU += 0 === XU ? "L" : "H", hU += dU; sU.length > 0 && 0 === sU[sU.length - 1];) sU.pop();
          return sU.length > 0 && (hU += ".", hU += sU.map((UU => UU.toString(16).toUpperCase())).join(".")), hU
        }
        if ("vp8" === pU) return "vp8";
        if ("vp9" === pU) {
          if (!sU) {
            const pU = UU.width * UU.height;
            let aU = (0, cU.$b)(AU).level;
            for (const UU of AU)
              if (pU <= UU.maxPictureSize) {
                aU = UU.level;
                break
              } return `vp09.00.${aU.toString().padStart(2,"0")}.08`
          }
          let pU = `vp09.${sU.profile.toString().padStart(2,"0")}.${sU.level.toString().padStart(2,"0")}.${sU.bitDepth.toString().padStart(2,"0")}.${sU.chromaSubsampling.toString().padStart(2,"0")}`;
          return pU += `.${sU.colourPrimaries.toString().padStart(2,"0")}.${sU.transferCharacteristics.toString().padStart(2,"0")}.${sU.matrixCoefficients.toString().padStart(2,"0")}.${sU.videoFullRangeFlag.toString().padStart(2,"0")}`, pU.endsWith(MU) && (pU = pU.slice(0, -15)), pU
        }
        if ("av1" === pU) {
          if (!hU) {
            const pU = UU.width * UU.height;
            let aU = (0, cU.$b)(AU).level;
            for (const UU of AU)
              if (pU <= UU.maxPictureSize) {
                aU = UU.level;
                break
              } return `av01.0.${aU.toString().padStart(2,"0")}M.08`
          }
          const pU = hU.profile,
            aU = hU.level.toString().padStart(2, "0"),
            dU = hU.tier ? "H" : "M",
            HU = hU.bitDepth.toString().padStart(2, "0"),
            sU = hU.monochrome ? "1" : "0",
            DU = 100 * hU.chromaSubsamplingX + 10 * hU.chromaSubsamplingY + 1 * (hU.chromaSubsamplingX && hU.chromaSubsamplingY ? hU.chromaSamplePosition : 0);
          let vU, nU, MU, VU;
          (0, EU.q)(hU) ? (vU = hU.colourPrimaries, nU = hU.transferCharacteristics, MU = hU.matrixCoefficients, VU = hU.videoFullRangeFlag) : (vU = XU?.primaries ? cU.h[XU.primaries] : 1, nU = XU?.transfer ? cU.x[XU.transfer] : 1, MU = XU?.matrix ? cU.q[XU.matrix] : 1, VU = XU?.fullRange ? 1 : 0);
          let bU = `av01.${pU}.${aU}${dU}.${HU}`;
          return bU += `.${sU}.${DU.toString().padStart(3,"0")}`, bU += `.${vU.toString().padStart(2,"0")}`, bU += `.${nU.toString().padStart(2,"0")}`, bU += `.${MU.toString().padStart(2,"0")}`, bU += `.${VU}`, bU.endsWith(KU) && (bU = bU.slice(0, -17)), bU
        }
        if ("prores" === pU) return DU ?? "apch";
        throw null !== pU && (0, cU.I)(pU), new TypeError(`Unhandled codec '${pU}'.`)
      },
      qU = (UU, pU, aU) => {
        if ("aac" === UU) return pU >= 2 && aU <= 24e3 ? "mp4a.40.29" : aU <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === UU) return "mp3";
        if ("opus" === UU) return "opus";
        if ("vorbis" === UU) return "vorbis";
        if ("flac" === UU) return "flac";
        if ("ac3" === UU) return "ac-3";
        if ("eac3" === UU) return "ec-3";
        if ("dts" === UU) return "dtsc";
        if (dU.includes(UU)) return UU;
        throw new TypeError(`Unhandled codec '${UU}'.`)
      },
      lU = 48e3,
      RU = /^pcm-([usf])(\d+)(be)?$/,
      FU = UU => {
        if ((0, cU.L)(dU.includes(UU)), "ulaw" === UU) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === UU) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const pU = RU.exec(UU);
        let aU;
        (0, cU.L)(pU), aU = "u" === pU[1] ? "unsigned" : "s" === pU[1] ? "signed" : "float";
        return {
          dataType: aU,
          sampleSize: Number(pU[2]) / 8,
          littleEndian: "be" !== pU[3],
          silentValue: "pcm-u8" === UU ? 128 : 0
        }
      },
      PU = UU => UU.startsWith("avc1") || UU.startsWith("avc3") ? "avc" : UU.startsWith("hev1") || UU.startsWith("hvc1") ? "hevc" : "vp8" === UU ? "vp8" : UU.startsWith("vp09") ? "vp9" : UU.startsWith("av01") ? "av1" : VU.includes(UU) ? "prores" : "mp3" === UU || "mp4a.69" === UU || "mp4a.6B" === UU || "mp4a.6b" === UU || "mp4a.40.34" === UU ? "mp3" : UU.startsWith("mp4a.40.") || "mp4a.67" === UU ? "aac" : "opus" === UU || "Opus" === UU ? "opus" : "vorbis" === UU ? "vorbis" : "flac" === UU ? "flac" : "ac-3" === UU || "ac3" === UU ? "ac3" : "ec-3" === UU || "eac3" === UU ? "eac3" : bU.includes(UU) ? "dts" : "ulaw" === UU ? "ulaw" : "alaw" === UU ? "alaw" : RU.test(UU) ? UU : "webvtt" === UU ? "webvtt" : null,
      IU = UU => "avc" === UU ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === UU ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      ZU = UU => "aac" === UU ? {
        aac: {
          format: "aac"
        }
      } : "opus" === UU ? {
        opus: {
          format: "opus"
        }
      } : {},
      xU = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...VU],
      zU = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      BU = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      uU = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      YU = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      NU = (UU, pU) => {
        if (!UU) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Video chunk metadata must be an object.");
        if (!UU.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof UU.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof UU.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!xU.some((pU => UU.decoderConfig.codec.startsWith(pU)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(UU.decoderConfig.codedWidth) || UU.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(UU.decoderConfig.codedHeight) || UU.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== UU.decoderConfig.displayAspectWidth && (!Number.isInteger(UU.decoderConfig.displayAspectWidth) || UU.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== UU.decoderConfig.displayAspectHeight && (!Number.isInteger(UU.decoderConfig.displayAspectHeight) || UU.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== UU.decoderConfig.displayAspectWidth !== (void 0 !== UU.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== UU.decoderConfig.description && !(0, cU.ub)(UU.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== UU.decoderConfig.colorSpace) {
          const {
            colorSpace: pU
          } = UU.decoderConfig;
          if ("object" !== typeof pU) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const aU = Object.keys(cU.h);
          if (null != pU.primaries && !aU.includes(pU.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${aU.join(", ")}.`);
          const EU = Object.keys(cU.x);
          if (null != pU.transfer && !EU.includes(pU.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${EU.join(", ")}.`);
          const XU = Object.keys(cU.q);
          if (null != pU.matrix && !XU.includes(pU.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${XU.join(", ")}.`);
          if (null != pU.fullRange && "boolean" !== typeof pU.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (UU.decoderConfig.codec.startsWith("avc1") || UU.decoderConfig.codec.startsWith("avc3")) {
          if (!zU.test(UU.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (UU.decoderConfig.codec.startsWith("hev1") || UU.decoderConfig.codec.startsWith("hvc1")) {
          if (!BU.test(UU.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (UU.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== UU.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (UU.decoderConfig.codec.startsWith("vp09")) {
          if (!uU.test(UU.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (UU.decoderConfig.codec.startsWith("av01")) {
          if (!YU.test(UU.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (VU.some((pU => UU.decoderConfig.codec.startsWith(pU))) && !VU.some((pU => UU.decoderConfig.codec === pU))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${VU.join(", ")}.`);
        if (null !== pU && PU(UU.decoderConfig.codec) !== pU) throw new TypeError(`Video chunk metadata decoder configuration codec string '${UU.decoderConfig.codec}' does not fit to the track codec '${pU}'.`)
      },
      LU = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      GU = (UU, pU) => {
        if (!UU) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Audio chunk metadata must be an object.");
        if (!UU.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof UU.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof UU.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!LU.some((pU => UU.decoderConfig.codec.startsWith(pU)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(UU.decoderConfig.sampleRate) || UU.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(UU.decoderConfig.numberOfChannels) || UU.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== UU.decoderConfig.description && !(0, cU.ub)(UU.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (UU.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== UU.decoderConfig.codec && "mp4a.6B" !== UU.decoderConfig.codec && "mp4a.6b" !== UU.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(UU.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (UU.decoderConfig.codec.startsWith("mp3") || UU.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== UU.decoderConfig.codec && "mp4a.69" !== UU.decoderConfig.codec && "mp4a.6B" !== UU.decoderConfig.codec && "mp4a.6b" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (UU.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (UU.decoderConfig.description && UU.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (UU.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!UU.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (UU.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const pU = 42;
          if (!UU.decoderConfig.description || UU.decoderConfig.description.byteLength < pU) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (UU.decoderConfig.codec.startsWith("ac-3") || UU.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (UU.decoderConfig.codec.startsWith("ec-3") || UU.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== UU.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (UU.decoderConfig.codec.startsWith("dts")) {
          if (!bU.includes(UU.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${bU.join(", ")}.`)
        } else if ((UU.decoderConfig.codec.startsWith("pcm") || UU.decoderConfig.codec.startsWith("ulaw") || UU.decoderConfig.codec.startsWith("alaw")) && !dU.includes(UU.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${dU.join(", ")}).`);
        if (null !== pU && PU(UU.decoderConfig.codec) !== pU) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${UU.decoderConfig.codec}' does not fit to the track codec '${pU}'.`)
      },
      SU = UU => {
        if (!UU) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof UU) throw new TypeError("Subtitle metadata must be an object.");
        if (!UU.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof UU.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof UU.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43951: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      c: () => vU,
      g: () => bU,
      k: () => sU,
      n: () => CU,
      p: () => hU,
      r: () => dU
    });
    var EU = aU(43900),
      cU = aU(43871),
      XU = aU(43960);
    new Map, new Map;
    const dU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("Encoding config must be an object.");
        if (!EU.x.includes(UU.codec)) throw new TypeError(`Invalid video codec '${UU.codec}'. Must be one of: ${EU.x.join(", ")}.`);
        const pU = UU.bitrate;
        if (void 0 === UU.quality && void 0 === pU) throw new TypeError("config.quality must be provided.");
        if (void 0 !== UU.quality && void 0 !== pU) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== UU.quality && !(UU.quality instanceof AU)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== pU && !(pU instanceof AU) && (!Number.isInteger(pU) || pU <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== UU.keyFrameInterval && (!Number.isFinite(UU.keyFrameInterval) || UU.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== UU.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(UU.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== UU.transform) {
          if ("object" !== typeof UU.transform || !UU.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== UU.transform.width && (!Number.isInteger(UU.transform.width) || UU.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.height && (!Number.isInteger(UU.transform.height) || UU.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.fit && !["fill", "contain", "cover"].includes(UU.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== UU.transform.width && void 0 !== UU.transform.height && void 0 === UU.transform.fit && !["fill", "contain", "cover"].includes(UU.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== UU.transform.fit && ["fill", "contain", "cover"].includes(UU.sizeChangeBehavior) && UU.transform.fit !== UU.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== UU.transform.rotate && ![0, 90, 180, 270].includes(UU.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== UU.transform.flip && "boolean" !== typeof UU.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== UU.transform.crop && (0, XU.k)(UU.transform.crop, "config.transform."), void 0 !== UU.transform.process && "function" !== typeof UU.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== UU.transform.frameRate && (!Number.isFinite(UU.transform.frameRate) || UU.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== UU.transform.force && "boolean" !== typeof UU.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== UU.onEncodedPacket && "function" !== typeof UU.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== UU.onEncoderConfig && "function" !== typeof UU.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== UU.onEncodedSample && "function" !== typeof UU.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        HU(UU.codec, UU)
      },
      HU = (UU, pU) => {
        if (!pU || "object" !== typeof pU) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== pU.alpha && !["discard", "keep"].includes(pU.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const aU = pU.bitrateMode;
        if (void 0 !== aU && !["constant", "variable"].includes(aU)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== pU.latencyMode && !["quality", "realtime"].includes(pU.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== pU.fullCodecString && "string" !== typeof pU.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== pU.fullCodecString && (0, EU.S)(pU.fullCodecString) !== UU) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${UU}).`);
        if (void 0 !== pU.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(pU.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== pU.scalabilityMode && "string" !== typeof pU.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== pU.contentHint && "string" !== typeof pU.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      sU = UU => {
        const pU = UU.bitrateMode,
          aU = UU.quality._toVideoRateControl(UU.codec, UU.width, UU.height, pU),
          XU = (pU, aU, cU) => ({
            codec: UU.fullCodecString ?? (0, EU.E)(UU.codec, UU.width, UU.height, cU, "keep" === UU.alpha),
            width: UU.width,
            height: UU.height,
            displayWidth: UU.squarePixelWidth,
            displayHeight: UU.squarePixelHeight,
            bitrate: pU,
            bitrateMode: aU,
            alpha: UU.alpha ?? "discard",
            framerate: UU.framerate,
            latencyMode: UU.latencyMode,
            hardwareAcceleration: UU.hardwareAcceleration,
            scalabilityMode: UU.scalabilityMode,
            contentHint: UU.contentHint,
            ...(0, EU.P)(UU.codec)
          }),
          dU = [];
        return null !== aU.quantizer && dU.push({
          config: XU(void 0, "quantizer", aU.bitrate),
          quantizer: aU.quantizer
        }), "quantizer" !== aU.bitrateMode && dU.push({
          config: XU(aU.bitrate, aU.bitrateMode, aU.bitrate),
          quantizer: null
        }), (0, cU.L)(dU.length > 0), dU
      },
      hU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("Encoding config must be an object.");
        if (!EU.e.includes(UU.codec)) throw new TypeError(`Invalid audio codec '${UU.codec}'. Must be one of: ${EU.e.join(", ")}.`);
        const pU = UU.bitrate;
        if (void 0 === UU.quality && void 0 === pU && !EU.r.includes(UU.codec) && "flac" !== UU.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== UU.quality && void 0 !== pU) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== UU.quality && !(UU.quality instanceof AU)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== pU && !(pU instanceof AU) && (!Number.isInteger(pU) || pU <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== UU.transform) {
          if ("object" !== typeof UU.transform || !UU.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== UU.transform.numberOfChannels && (!Number.isInteger(UU.transform.numberOfChannels) || UU.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.sampleRate && (!Number.isInteger(UU.transform.sampleRate) || UU.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== UU.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(UU.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== UU.transform.process && "function" !== typeof UU.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== UU.onEncodedPacket && "function" !== typeof UU.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== UU.onEncoderConfig && "function" !== typeof UU.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== UU.onEncodedSample && "function" !== typeof UU.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        DU(UU.codec, UU)
      },
      DU = (UU, pU) => {
        if (!pU || "object" !== typeof pU) throw new TypeError("Encoding options must be an object.");
        const aU = pU.bitrateMode;
        if (void 0 !== aU && !["constant", "variable"].includes(aU)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== pU.fullCodecString && "string" !== typeof pU.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== pU.fullCodecString && (0, EU.S)(pU.fullCodecString) !== UU) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${UU}).`)
      },
      vU = UU => {
        const pU = UU.bitrateMode;
        return {
          codec: UU.fullCodecString ?? (0, EU.C)(UU.codec, UU.numberOfChannels, UU.sampleRate),
          numberOfChannels: UU.numberOfChannels,
          sampleRate: UU.sampleRate,
          bitrate: UU.quality?._toAudioBitrate(UU.codec),
          bitrateMode: UU.quality?._bitrateMode ?? pU,
          ...(0, EU.N)(UU.codec)
        }
      };
    class AU {
      constructor(UU) {
        if ("number" !== typeof UU && "string" !== typeof UU || (UU = {
            quality: UU
          }), !UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.bitrateMode && !["constant", "variable"].includes(UU.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in UU) {
          if ("string" === typeof UU.quality ? !(UU.quality in nU) : "number" !== typeof UU.quality || Number.isNaN(UU.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== UU.preferBitrate && "boolean" !== typeof UU.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in UU || "quantizer" in UU) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof UU.quality ? nU[UU.quality] : UU.quality, this._preferBitrate = UU.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== UU.bitrate && (!Number.isInteger(UU.bitrate) || UU.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== UU.quantizer && (!Number.isInteger(UU.quantizer) || UU.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === UU.bitrate && void 0 === UU.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in UU) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = UU.bitrate, this._quantizer = UU.quantizer
        }
        this._bitrateMode = UU.bitrateMode
      }
      _toVideoRateControl(UU, pU, aU, EU) {
        const XU = MU[UU];
        let dU, HU = null,
          sU = this._bitrateMode ?? EU ?? "variable";
        if (void 0 !== this._quantizer) {
          if (XU)
            if (this._quantizer < XU.min || this._quantizer > XU.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${UU}'; must be between ${XU.min} and ${XU.max}.`)
            } else HU = this._quantizer, void 0 === this._bitrate && (sU = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${UU}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && XU && !this._preferBitrate && ((0, cU.L)(void 0 !== this._quality), HU = (0, cU.X)(Math.round((0, cU.bc)(XU.worst, XU.best, this._quality)), XU.min, XU.max));
        if (void 0 !== this._bitrate) dU = this._bitrate;
        else {
          let EU = this._quality;
          void 0 === EU && ((0, cU.L)(null !== HU && XU), EU = (0, cU.X)((HU - XU.worst) / (XU.best - XU.worst), 0, 1)), dU = VU(UU, pU, aU, KU(EU))
        }
        return {
          quantizer: HU,
          bitrate: dU,
          bitrateMode: sU
        }
      }
      _toVideoBitrate(UU, pU, aU) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, cU.L)(void 0 !== this._quality), VU(UU, pU, aU, KU(this._quality)))
      }
      _toAudioBitrate(UU) {
        if (EU.r.includes(UU) || "flac" === UU) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const pU = KU(this._quality),
          aU = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [UU];
        if (!aU) throw new Error(`Unhandled codec: ${UU}`);
        let cU = aU * pU;
        if ("aac" === UU) {
          cU = [96e3, 128e3, 16e4, 192e3].reduce(((UU, pU) => Math.abs(pU - cU) < Math.abs(UU - cU) ? pU : UU))
        } else if ("opus" === UU || "vorbis" === UU) cU = Math.max(6e3, cU);
        else if ("mp3" === UU) {
          cU = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((UU, pU) => Math.abs(pU - cU) < Math.abs(UU - cU) ? pU : UU))
        }
        return 1e3 * Math.round(cU / 1e3)
      }
    }
    const nU = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      MU = {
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
      KU = UU => .3 * Math.exp(2.5538 * UU),
      VU = (UU, pU, aU, EU) => {
        const cU = pU * aU,
          XU = 3e6,
          dU = XU * Math.pow(cU / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [UU] * EU;
        return 1e3 * Math.ceil(dU / 1e3)
      },
      bU = (UU, pU) => "avc" === UU ? {
        avc: {
          quantizer: pU
        }
      } : "hevc" === UU ? {
        hevc: {
          quantizer: pU
        }
      } : "vp9" === UU ? {
        vp9: {
          quantizer: pU
        }
      } : "av1" === UU ? {
        av1: {
          quantizer: pU
        }
      } : void(0, cU.L)(!1),
      CU = (UU, pU) => void 0 !== UU ? UU : void 0 !== pU ? pU instanceof AU ? pU : new AU({
        bitrate: pU
      }) : void 0
  },
  43914: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU
    });
    var EU, cU = aU(43871);
    ! function(UU) {
      UU[UU.Silent = 0] = "Silent", UU[UU.Errors = 1] = "Errors", UU[UU.Warnings = 2] = "Warnings", UU[UU.Info = 3] = "Info"
    }(EU || (EU = {}));
    class XU {
      constructor() {}
      static get level() {
        return XU._level
      }
      static set level(UU) {
        if (UU !== EU.Silent && UU !== EU.Errors && UU !== EU.Warnings && UU !== EU.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        XU._level = UU
      }
      static get _emitter() {
        return XU._emitterInstance ??= new cU.o
      }
      static on(UU, pU, aU) {
        return XU._emitter.on(UU, pU, aU)
      }
      static _error() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        XU._emitter._emit("error", pU), XU._level >= EU.Errors && console.error(...pU)
      }
      static _warn() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        XU._emitter._emit("warn", pU), XU._level >= EU.Warnings && console.warn(...pU)
      }
      static _info() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        XU._emitter._emit("info", pU), XU._level >= EU.Info && console.info(...pU)
      }
    }
    XU._level = EU.Info, XU._emitterInstance = null
  },
  43966: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      f: () => DU,
      j: () => sU,
      k: () => vU,
      l: () => dU
    });
    aU(43891);
    var EU = aU(43900);
    aU(43871), aU(43922);
    var cU = aU(43946);
    aU(43960), aU(43951);
    aU(43909), aU(43914), "function" === typeof SuppressedError && SuppressedError;
    class XU {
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
      async _flushAndClose(UU) {}
      close() {
        if (this._closingPromise) return;
        const UU = this._connectedTrack;
        if (!UU) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === UU.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== UU.output.state && "finalized" !== UU.output.state && UU.output._muxer.onTrackClose(UU)
        })()
      }
      async _flushOrWaitForOngoingClose(UU) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(UU), this._closed = !0
        })()
      }
    }
    class dU extends XU {
      constructor(UU) {
        if (super(), !EU.x.includes(UU)) throw new TypeError(`Invalid video codec '${UU}'. Must be one of: ${EU.x.join(", ")}.`);
        this._codec = UU
      }
    }
    const HU = (UU, pU) => {
      if (UU.metadata.hasOnlyKeyPackets && "key" !== pU.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class sU extends dU {
      constructor(UU) {
        super(UU)
      }
      add(UU, pU) {
        if (!(UU instanceof cU.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (UU.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== pU && (!pU || "object" !== typeof pU)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), HU(this._connectedTrack, UU), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, UU, pU)
      }
    }
    class hU extends XU {
      constructor(UU) {
        if (super(), !EU.e.includes(UU)) throw new TypeError(`Invalid audio codec '${UU}'. Must be one of: ${EU.e.join(", ")}.`);
        this._codec = UU
      }
    }
    class DU extends hU {
      constructor(UU) {
        super(UU)
      }
      add(UU, pU) {
        if (!(UU instanceof cU.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (UU.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== pU && (!pU || "object" !== typeof pU)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, UU, pU)
      }
    }
    class vU extends XU {
      constructor(UU) {
        if (super(), !EU.v.includes(UU)) throw new TypeError(`Invalid subtitle codec '${UU}'. Must be one of: ${EU.v.join(", ")}.`);
        this._codec = UU
      }
    }
  },
  43876: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      d: () => sU,
      g: () => cU,
      k: () => HU,
      l: () => dU,
      m: () => hU
    });
    var EU = aU(43871);
    class cU {
      constructor(UU, pU) {
        if (this.data = UU, this.mimeType = pU, !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof pU) throw new TypeError("mimeType must be a string.")
      }
    }
    class XU {
      constructor(UU, pU, aU, EU) {
        if (this.data = UU, this.mimeType = pU, this.name = aU, this.description = EU, !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== pU && "string" !== typeof pU) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== aU && "string" !== typeof aU) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== EU && "string" !== typeof EU) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const dU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("tags must be an object.");
        if (void 0 !== UU.title && "string" !== typeof UU.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== UU.description && "string" !== typeof UU.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== UU.artist && "string" !== typeof UU.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== UU.album && "string" !== typeof UU.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== UU.albumArtist && "string" !== typeof UU.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== UU.trackNumber && (!Number.isInteger(UU.trackNumber) || UU.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== UU.tracksTotal && (!Number.isInteger(UU.tracksTotal) || UU.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== UU.discNumber && (!Number.isInteger(UU.discNumber) || UU.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== UU.discsTotal && (!Number.isInteger(UU.discsTotal) || UU.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== UU.genre && "string" !== typeof UU.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== UU.date && (!(UU.date instanceof Date) || Number.isNaN(UU.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== UU.beatsPerMinute && (!Number.isInteger(UU.beatsPerMinute) || UU.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== UU.lyrics && "string" !== typeof UU.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== UU.images) {
          if (!Array.isArray(UU.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const pU of UU.images) {
            if (!pU || "object" !== typeof pU) throw new TypeError("Each image in tags.images must be an object.");
            if (!(pU.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof pU.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(pU.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== UU.comment && "string" !== typeof UU.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== UU.raw) {
          if (!UU.raw || "object" !== typeof UU.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const pU of Object.values(UU.raw))
            if (null !== pU && "string" !== typeof pU && (!Array.isArray(pU) || !pU.every((UU => "string" === typeof UU))) && !(pU instanceof Uint8Array) && !(pU instanceof cU) && !(pU instanceof XU) && !(0, EU.Mb)(pU)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      HU = UU => void 0 === UU.title && void 0 === UU.description && void 0 === UU.artist && void 0 === UU.album && void 0 === UU.albumArtist && void 0 === UU.trackNumber && void 0 === UU.tracksTotal && void 0 === UU.discNumber && void 0 === UU.discsTotal && void 0 === UU.genre && void 0 === UU.beatsPerMinute && void 0 === UU.date && void 0 === UU.lyrics && (!UU.images || 0 === UU.images.length) && void 0 === UU.comment && (void 0 === UU.raw || 0 === Object.keys(UU.raw).length),
      sU = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      hU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("disposition must be an object.");
        if (void 0 !== UU.default && "boolean" !== typeof UU.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== UU.primary && "boolean" !== typeof UU.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== UU.forced && "boolean" !== typeof UU.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== UU.original && "boolean" !== typeof UU.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== UU.commentary && "boolean" !== typeof UU.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== UU.hearingImpaired && "boolean" !== typeof UU.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== UU.visuallyImpaired && "boolean" !== typeof UU.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43871: (UU, pU, aU) => {
    function EU(UU) {
      if (!UU) throw new Error("Assertion failed.")
    }
    aU.d(pU, {
      $b: () => VU,
      $c: () => fp,
      A: () => gU,
      Ab: () => Dp,
      Bc: () => mU,
      C: () => Fp,
      Cb: () => Ep,
      Cc: () => nU,
      Dc: () => Gp,
      Ec: () => tU,
      F: () => Rp,
      Gb: () => IU,
      Gc: () => JU,
      I: () => jU,
      Ib: () => CU,
      Kb: () => qp,
      Kc: () => QU,
      L: () => EU,
      M: () => GU,
      Mb: () => Qp,
      Oc: () => Pp,
      P: () => Tp,
      Qb: () => Vp,
      S: () => NU,
      Sb: () => bU,
      Sc: () => FU,
      T: () => sU,
      Uc: () => PU,
      Vb: () => sp,
      Vc: () => jp,
      Wc: () => qU,
      X: () => yU,
      Xb: () => lp,
      Z: () => Sp,
      _b: () => Cp,
      _c: () => WU,
      bb: () => bp,
      bc: () => kU,
      dd: () => Ip,
      e: () => YU,
      eb: () => BU,
      ec: () => np,
      gb: () => KU,
      gd: () => ip,
      h: () => ZU,
      ib: () => Xp,
      ic: () => oU,
      jb: () => hU,
      jc: () => MU,
      k: () => dp,
      kb: () => iU,
      kc: () => dU,
      kd: () => fU,
      nb: () => OU,
      o: () => ep,
      oc: () => Wp,
      p: () => HU,
      q: () => zU,
      qb: () => eU,
      qc: () => pp,
      rb: () => Up,
      rc: () => SU,
      t: () => XU,
      tb: () => rp,
      tc: () => rU,
      ub: () => uU,
      uc: () => TU,
      v: () => cp,
      vc: () => LU,
      x: () => xU,
      xb: () => Ap,
      y: () => RU,
      yb: () => Mp,
      yc: () => vU,
      zc: () => wU
    });
    const cU = Math.PI / 180,
      XU = 180 / Math.PI,
      dU = UU => {
        const pU = (UU % 360 + 360) % 360;
        if (0 === pU || 90 === pU || 180 === pU || 270 === pU) return pU;
        throw new Error(`Invalid rotation ${UU}.`)
      },
      HU = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      sU = (UU, pU, aU) => {
        const [EU, cU, , XU, dU] = UU, HU = Math.abs(EU) * pU + Math.abs(XU) * aU, sU = Math.abs(cU) * pU + Math.abs(dU) * aU;
        return MU(MU(AU(-pU / 2, -aU / 2), UU), AU(HU / 2, sU / 2))
      },
      hU = UU => {
        const [pU, aU] = UU, EU = Math.atan2(aU, DU(UU) ? -pU : pU);
        return dU(mU(EU * XU, 90))
      },
      DU = UU => {
        const [pU, aU, , EU, cU] = UU;
        return pU * cU - aU * EU < 0
      },
      vU = UU => {
        const pU = UU * cU,
          aU = Math.round(Math.cos(pU)),
          EU = Math.round(Math.sin(pU));
        return [aU, EU, 0, -EU, aU, 0, 0, 0, 1]
      },
      AU = (UU, pU) => [1, 0, 0, 0, 1, 0, UU, pU, 1],
      nU = (UU, pU) => [UU, 0, 0, 0, pU, 0, 0, 0, 1],
      MU = (UU, pU) => {
        const aU = new Array(9);
        for (let EU = 0; EU < 3; EU++)
          for (let cU = 0; cU < 3; cU++) aU[3 * EU + cU] = UU[3 * EU] * pU[cU] + UU[3 * EU + 1] * pU[3 + cU] + UU[3 * EU + 2] * pU[6 + cU];
        return aU
      },
      KU = (UU, pU, aU, EU) => ({
        rotation: dU(UU + (pU ? -aU : aU)),
        flip: pU !== EU
      }),
      VU = UU => UU && UU[UU.length - 1],
      bU = UU => UU >= 0 && UU < 2 ** 32,
      CU = UU => UU >= -(2 ** 31) && UU < 2 ** 31,
      rU = UU => {
        let pU = 0;
        for (; 0 === UU.readBits(1) && pU < 32;) pU++;
        if (pU >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << pU) - 1 + UU.readBits(pU)
      },
      TU = UU => {
        const pU = rU(UU);
        return 0 === (1 & pU) ? -(pU >> 1) : pU + 1 >> 1
      },
      fU = (UU, pU, aU, EU) => {
        for (let cU = pU; cU < aU; cU++) {
          const pU = Math.floor(cU / 8);
          let XU = UU[pU];
          const dU = 7 - (7 & cU);
          XU &= ~(1 << dU), XU |= (EU & 1 << aU - cU - 1) >> aU - cU - 1 << dU, UU[pU] = XU
        }
      },
      WU = UU => UU.constructor === Uint8Array ? UU : ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU),
      qU = UU => UU.constructor === DataView ? UU : ArrayBuffer.isView(UU) ? new DataView(UU.buffer, UU.byteOffset, UU.byteLength) : new DataView(UU),
      lU = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const pU = new Uint8Array(3 * UU.length);
          let aU = 0;
          for (let EU = 0; EU < UU.length; EU++) {
            let cU = UU.charCodeAt(EU);
            if (cU < 128) pU[aU++] = cU;
            else if (cU < 2048) pU[aU++] = 192 | cU >> 6, pU[aU++] = 128 | 63 & cU;
            else if (cU < 55296 || cU > 57343) pU[aU++] = 224 | cU >> 12, pU[aU++] = 128 | cU >> 6 & 63, pU[aU++] = 128 | 63 & cU;
            else {
              const XU = EU + 1 < UU.length ? UU.charCodeAt(EU + 1) : 0;
              cU < 56320 && XU >= 56320 && XU <= 57343 ? (cU = 65536 + (cU - 55296 << 10) + (XU - 56320), EU++, pU[aU++] = 240 | cU >> 18, pU[aU++] = 128 | cU >> 12 & 63, pU[aU++] = 128 | cU >> 6 & 63, pU[aU++] = 128 | 63 & cU) : (pU[aU++] = 239, pU[aU++] = 191, pU[aU++] = 189)
            }
          }
          return pU.slice(0, aU)
        }
      },
      RU = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const pU = UU.trim().toLowerCase();
          if ("utf-8" === pU || "utf8" === pU || "unicode-1-1-utf-8" === pU) this.encoding = "utf-8";
          else if ("utf-16le" === pU || "utf-16" === pU) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== pU) throw new RangeError(`The encoding label provided ('${UU}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(UU) {
          const pU = UU ? WU(UU) : new Uint8Array(0),
            aU = [];
          if ("utf-8" === this.encoding) {
            let UU = pU.length >= 3 && 239 === pU[0] && 187 === pU[1] && 191 === pU[2] ? 3 : 0;
            for (; UU < pU.length;) {
              const EU = pU[UU];
              if (EU < 128) {
                aU.push(EU), UU++;
                continue
              }
              let cU, XU;
              if (EU >= 194 && EU < 224) cU = 1, XU = 31 & EU;
              else if (EU >= 224 && EU < 240) cU = 2, XU = 15 & EU;
              else {
                if (!(EU >= 240 && EU < 245)) {
                  aU.push(65533), UU++;
                  continue
                }
                cU = 3, XU = 7 & EU
              }
              let dU = 224 === EU ? 160 : 240 === EU ? 144 : 128,
                HU = 237 === EU ? 159 : 244 === EU ? 143 : 191,
                sU = 1;
              for (; sU <= cU; sU++) {
                const aU = UU + sU < pU.length ? pU[UU + sU] : 0;
                if (aU < dU || aU > HU) break;
                XU = XU << 6 | 63 & aU, dU = 128, HU = 191
              }
              UU += sU, sU <= cU ? aU.push(65533) : XU >= 65536 ? (XU -= 65536, aU.push(55296 | XU >> 10, 56320 | 1023 & XU)) : aU.push(XU)
            }
          } else {
            const UU = "utf-16le" === this.encoding,
              EU = UU ? 255 : 254,
              cU = UU ? 254 : 255;
            let XU = pU.length >= 2 && pU[0] === EU && pU[1] === cU ? 2 : 0;
            for (; XU + 1 < pU.length;) {
              const EU = UU ? pU[XU] | pU[XU + 1] << 8 : pU[XU] << 8 | pU[XU + 1];
              if (XU += 2, EU >= 55296 && EU <= 56319) {
                const cU = XU + 1 < pU.length ? UU ? pU[XU] | pU[XU + 1] << 8 : pU[XU] << 8 | pU[XU + 1] : -1;
                cU >= 56320 && cU <= 57343 ? (aU.push(EU, cU), XU += 2) : aU.push(65533)
              } else EU >= 56320 && EU <= 57343 ? aU.push(65533) : aU.push(EU)
            }
            XU < pU.length && aU.push(65533)
          }
          let EU = "";
          for (let cU = 0; cU < aU.length; cU += 8192) EU += String.fromCharCode(...aU.slice(cU, cU + 8192));
          return EU
        }
      },
      FU = new RU,
      PU = new lU,
      IU = UU => {
        for (let pU = 0; pU < UU.length; pU++) {
          if (UU.charCodeAt(pU) > 255) return !1
        }
        return !0
      },
      ZU = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      xU = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      zU = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      BU = UU => !UU || null == UU.primaries && null == UU.transfer && null == UU.matrix && null == UU.fullRange,
      uU = UU => UU instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && UU instanceof SharedArrayBuffer || ArrayBuffer.isView(UU);
    class YU {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let UU;
        const pU = new Promise((pU => {
            let aU = !1;
            UU = () => {
              aU || (pU(), this.pending--, aU = !0)
            }
          })),
          aU = this.currentPromise;
        return this.currentPromise = pU, this.pending++, await aU, UU
      }
    }
    const NU = UU => [...UU].map((UU => UU.toString(16).padStart(2, "0"))).join(""),
      LU = UU => (UU = (UU = (UU = (UU = (UU = UU >> 1 & 1431655765 | (1431655765 & UU) << 1) >> 2 & 858993459 | (858993459 & UU) << 2) >> 4 & 252645135 | (252645135 & UU) << 4) >> 8 & 16711935 | (16711935 & UU) << 8) >> 16 & 65535 | (65535 & UU) << 16) >>> 0,
      GU = (UU, pU, aU) => {
        let EU = 0,
          cU = UU.length - 1,
          XU = -1;
        for (; EU <= cU;) {
          const dU = EU + (cU - EU + 1) / 2 | 0;
          aU(UU[dU]) <= pU ? (XU = dU, EU = dU + 1) : cU = dU - 1
        }
        return XU
      },
      SU = () => {
        let UU, pU;
        return {
          promise: new Promise(((aU, EU) => {
            UU = aU, pU = EU
          })),
          resolve: UU,
          reject: pU
        }
      },
      iU = (UU, pU) => {
        for (let aU = UU.length - 1; aU >= 0; aU--)
          if (pU(UU[aU])) return aU;
        return -1
      },
      jU = UU => {
        throw new Error(`Unexpected value: ${UU}`)
      },
      eU = (UU, pU, aU) => {
        const EU = UU.getUint8(pU),
          cU = UU.getUint8(pU + 1),
          XU = UU.getUint8(pU + 2);
        return aU ? EU | cU << 8 | XU << 16 : EU << 16 | cU << 8 | XU
      },
      QU = (UU, pU, aU, EU) => {
        aU >>>= 0, aU &= 16777215, EU ? (UU.setUint8(pU, 255 & aU), UU.setUint8(pU + 1, aU >>> 8 & 255), UU.setUint8(pU + 2, aU >>> 16 & 255)) : (UU.setUint8(pU, aU >>> 16 & 255), UU.setUint8(pU + 1, aU >>> 8 & 255), UU.setUint8(pU + 2, 255 & aU))
      },
      tU = (UU, pU, aU, EU) => {
        (aU = yU(aU, -8388608, 8388607)) < 0 && (aU = aU + 16777216 & 16777215), QU(UU, pU, aU, EU)
      },
      JU = (UU, pU, aU, EU) => {
        EU ? (UU.setUint32(pU + 0, aU, !0), UU.setInt32(pU + 4, Math.floor(aU / 2 ** 32), !0)) : (UU.setInt32(pU + 0, Math.floor(aU / 2 ** 32), !0), UU.setUint32(pU + 4, aU, !0))
      },
      yU = (UU, pU, aU) => Math.max(pU, Math.min(aU, UU)),
      kU = (UU, pU, aU) => UU + (pU - UU) * aU,
      oU = (UU, pU) => UU - Math.floor(UU / pU) * pU,
      gU = "und",
      mU = (UU, pU) => Math.round(UU / pU) * pU,
      wU = (UU, pU) => Math.round(UU * pU) / pU,
      OU = (UU, pU) => Math.floor(UU * pU) / pU,
      Up = UU => {
        let pU = 0;
        for (; UU;) pU++, UU >>= 1;
        return pU
      },
      pp = UU => {
        let pU = 0;
        for (; 0 !== UU;) UU &= UU - 1, pU++;
        return pU
      },
      ap = /^[a-z]{3}$/,
      Ep = UU => ap.test(UU),
      cp = 1e6 * (1 + Number.EPSILON),
      Xp = (UU, pU) => {
        const aU = UU < 0 ? -1 : 1;
        let EU = 0,
          cU = 1,
          XU = 1,
          dU = 0,
          HU = UU = Math.abs(UU);
        for (;;) {
          const UU = Math.floor(HU),
            sU = UU * XU + EU,
            hU = UU * dU + cU;
          if (hU > pU) return {
            num: aU * XU,
            den: dU
          };
          if (EU = XU, cU = dU, XU = sU, dU = hU, HU = 1 / (HU - UU), !isFinite(HU)) break
        }
        return {
          num: aU * XU,
          den: dU
        }
      };
    class dp {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(UU) {
        return this.currentPromise = this.currentPromise.then(UU)
      }
    }
    let Hp = null;
    const sp = () => null !== Hp ? Hp : Hp = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let hp = null;
    const Dp = () => null !== hp ? hp : hp = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let vp = null;
    const Ap = () => null !== vp ? vp : vp = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const np = UU => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${UU} is not available in this environment.` : `${UU} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Mp = UU => UU instanceof DOMException && "QuotaExceededError" === UU.name && /reclaimed/i.test(UU.message),
      Kp = (async () => {})().constructor,
      Vp = UU => UU instanceof Kp || UU instanceof Promise || "function" === typeof UU?.then,
      bp = (UU, pU) => -1 !== UU ? UU : pU,
      Cp = function*(UU) {
        for (const pU in UU) {
          const aU = UU[pU];
          void 0 !== aU && (yield {
            key: pU,
            value: aU
          })
        }
      },
      rp = UU => {
        switch (UU.toLowerCase()) {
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
      Tp = UU => {
        let pU = "";
        for (let aU = 0; aU < UU.length; aU++) pU += String.fromCharCode(UU[aU]);
        return btoa(pU)
      },
      fp = (UU, pU) => {
        if (UU.length !== pU.length) return !1;
        for (let aU = 0; aU < UU.length; aU++)
          if (UU[aU] !== pU[aU]) return !1;
        return !0
      },
      Wp = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      qp = UU => "number" === typeof UU && !Number.isNaN(UU),
      lp = (UU, pU) => {
        if (pU.includes("://")) return pU;
        if (UU.includes("://")) {
          const pU = UU.indexOf("?"); - 1 !== pU && (UU = UU.slice(0, pU))
        }
        let aU;
        if (pU.startsWith("/")) {
          const EU = UU.indexOf("://");
          if (-1 === EU) aU = pU;
          else {
            const cU = UU.indexOf("/", EU + 3);
            aU = -1 === cU ? UU + pU : UU.slice(0, cU) + pU
          }
        } else {
          const EU = UU.lastIndexOf("/");
          aU = -1 === EU ? pU : UU.slice(0, EU + 1) + pU
        }
        let EU = "";
        const cU = aU.indexOf("://");
        if (-1 !== cU) {
          const UU = aU.indexOf("/", cU + 3); - 1 !== UU && (EU = aU.slice(0, UU), aU = aU.slice(UU))
        }
        const XU = aU.split("/"),
          dU = [];
        for (const HU of XU) ".." === HU ? dU.pop() : "." !== HU && dU.push(HU);
        return EU + dU.join("/")
      },
      Rp = (UU, pU) => {
        let aU = -1,
          EU = 1 / 0;
        for (let cU = 0; cU < UU.length; cU++) {
          const XU = pU(UU[cU]);
          XU < EU && (EU = XU, aU = cU)
        }
        return aU
      },
      Fp = (UU, pU) => {
        let aU = -1,
          EU = -1 / 0;
        for (let cU = 0; cU < UU.length; cU++) {
          const XU = pU(UU[cU]);
          XU > EU && (EU = XU, aU = cU)
        }
        return aU
      },
      Pp = UU => {
        EU(Number.isInteger(UU.num)), EU(Number.isInteger(UU.den)), EU(0 !== UU.den);
        let pU = Math.abs(UU.num),
          aU = Math.abs(UU.den);
        for (; 0 !== aU;) {
          const UU = pU % aU;
          pU = aU, aU = UU
        }
        const cU = pU || 1;
        return {
          num: UU.num / cU,
          den: UU.den / cU
        }
      },
      Ip = (UU, pU) => {
        if ("object" !== typeof UU || !UU) throw new TypeError(`${pU} must be an object.`);
        if (!Number.isInteger(UU.left) || UU.left < 0) throw new TypeError(`${pU}.left must be a non-negative integer.`);
        if (!Number.isInteger(UU.top) || UU.top < 0) throw new TypeError(`${pU}.top must be a non-negative integer.`);
        if (!Number.isInteger(UU.width) || UU.width < 0) throw new TypeError(`${pU}.width must be a non-negative integer.`);
        if (!Number.isInteger(UU.height) || UU.height < 0) throw new TypeError(`${pU}.height must be a non-negative integer.`)
      };
    let Zp, xp = 1;
    const zp = new Map,
      Bp = new Map,
      Yp = () => "undefined" === typeof window,
      Np = () => {
        const UU = new Map,
          pU = new Map;
        self.onmessage = aU => {
          const EU = aU.data;
          switch (EU.type) {
            case "set-timeout": {
              const pU = setTimeout((() => {
                UU.delete(EU.timerId), self.postMessage({
                  type: "fire",
                  timerId: EU.timerId
                })
              }), EU.delay);
              UU.set(EU.timerId, pU)
            }
            break;
            case "set-interval": {
              const UU = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: EU.timerId
                })
              }), EU.delay);
              pU.set(EU.timerId, UU)
            }
            break;
            case "clear-timeout": {
              const pU = UU.get(EU.timerId);
              void 0 !== pU && (clearTimeout(pU), UU.delete(EU.timerId))
            }
            break;
            case "clear-interval": {
              const UU = pU.get(EU.timerId);
              void 0 !== UU && (clearInterval(UU), pU.delete(EU.timerId))
            }
          }
        }
      },
      Lp = () => {
        if (Zp) return Zp;
        const UU = `(${Np.toString()})();`,
          pU = URL.createObjectURL(new Blob([UU], {
            type: "text/javascript"
          }));
        return Zp = new Worker(pU), URL.revokeObjectURL(pU), Zp.onmessage = UU => {
          const pU = UU.data,
            aU = zp.get(pU.timerId);
          if (aU) return zp.delete(pU.timerId), void aU();
          const EU = Bp.get(pU.timerId);
          EU && EU()
        }, Zp
      },
      Gp = (UU, pU) => {
        if (Yp()) return {
          id: setInterval(UU, pU)
        };
        const aU = xp++;
        return Bp.set(aU, (() => {
          UU()
        })), Lp().postMessage({
          type: "set-interval",
          timerId: aU,
          delay: pU
        }), {
          id: aU
        }
      },
      Sp = UU => {
        Yp() ? clearInterval(UU.id) : (EU("number" === typeof UU.id), Bp.delete(UU.id), Lp().postMessage({
          type: "clear-interval",
          timerId: UU.id
        }))
      },
      ip = UU => new Promise((pU => setTimeout(pU, UU))),
      jp = UU => Array.isArray(UU) ? UU : [UU];
    class ep {
      constructor() {
        this._listeners = new Map
      }
      on(UU, pU, aU) {
        this._listeners.has(UU) || this._listeners.set(UU, new Set);
        const EU = {
          fn: pU,
          once: aU?.once ?? !1
        };
        return this._listeners.get(UU).add(EU), () => {
          this._listeners.get(UU)?.delete(EU)
        }
      }
      _emit() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        const [EU, cU] = pU, XU = this._listeners.get(EU);
        if (XU)
          for (const HU of XU) {
            try {
              HU.fn(cU)
            } catch (dU) {
              console.error(dU)
            }
            HU.once && XU.delete(HU)
          }
      }
    }
    const Qp = UU => null !== UU && "object" === typeof UU && Object.getPrototypeOf(UU) === Object.prototype && Object.values(UU).every((UU => "string" === typeof UU))
  },
  43885: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => ja,
      f: () => ea,
      j: () => ia,
      l: () => Ga,
      m: () => ta
    });
    var EU = aU(43891),
      cU = aU(43900);
    var XU;
    ! function(UU) {
      UU[UU.FrameCount = 1] = "FrameCount", UU[UU.FileSize = 2] = "FileSize", UU[UU.Toc = 4] = "Toc"
    }(XU || (XU = {}));
    var dU = aU(43914),
      HU = aU(43871);
    class sU {
      constructor(UU, pU, aU, EU, cU) {
        this.bytes = UU, this.view = pU, this.offset = aU, this.start = EU, this.end = cU, this.bufferPos = EU - aU
      }
      static tempFromBytes(UU) {
        return new sU(UU, (0, HU.Wc)(UU), 0, 0, UU.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(UU) {
        this.bufferPos = UU - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(UU) {
        this.bufferPos += UU
      }
      slice(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - UU;
        if (UU < this.start || UU + pU > this.end) throw new RangeError("Slicing outside of original slice.");
        return new sU(this.bytes, this.view, this.offset, UU, UU + pU)
      }
    }
    const hU = (UU, pU) => {
        if (UU.filePos < UU.start || UU.filePos + pU > UU.end) throw new RangeError(`Tried reading [${UU.filePos}, ${UU.filePos+pU}), but slice is [${UU.start}, ${UU.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      DU = (UU, pU) => {
        hU(UU, pU);
        const aU = UU.bytes.subarray(UU.bufferPos, UU.bufferPos + pU);
        return UU.bufferPos += pU, aU
      };
    var vU, AU;
    ! function(UU) {
      UU[UU.Unsynchronisation = 128] = "Unsynchronisation", UU[UU.ExtendedHeader = 64] = "ExtendedHeader", UU[UU.ExperimentalIndicator = 32] = "ExperimentalIndicator", UU[UU.Footer = 16] = "Footer"
    }(vU || (vU = {})),
    function(UU) {
      UU[UU.ISO_8859_1 = 0] = "ISO_8859_1", UU[UU.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", UU[UU.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", UU[UU.UTF_8 = 3] = "UTF_8"
    }(AU || (AU = {}));
    var nU = aU(43876);
    class MU {
      constructor(UU) {
        this.mutex = new HU.e, this.trackTimestampInfo = new WeakMap, this.output = UU
      }
      onTrackClose(UU) {}
      validateTimestamp(UU, pU, aU) {
        let EU = this.trackTimestampInfo.get(UU);
        if (EU) {
          if (aU && (EU.maxTimestampBeforeLastKeyPacket = EU.maxTimestamp), null !== EU.maxTimestampBeforeLastKeyPacket && pU < EU.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${pU}s, but largest timestamp is ${EU.maxTimestampBeforeLastKeyPacket}s.`);
          EU.maxTimestamp = Math.max(EU.maxTimestamp, pU)
        } else {
          if (!aU) throw new Error("First packet must be a key packet.");
          EU = {
            maxTimestamp: pU,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(UU, EU)
        }
      }
    }
    var KU = aU(43909),
      VU = aU(43894);
    var bU = aU(43922),
      CU = aU(43920);
    class rU {
      constructor(UU) {
        this.writer = UU, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(UU) {
        this.helperView.setUint32(0, UU, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(UU) {
        this.helperView.setUint32(0, Math.floor(UU / 2 ** 32), !1), this.helperView.setUint32(4, UU, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(UU) {
        for (let pU = 0; pU < UU.length; pU++) this.helperView.setUint8(pU % 8, UU.charCodeAt(pU)), pU % 8 === 7 && this.writer.write(this.helper);
        UU.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, UU.length % 8))
      }
      writeBox(UU) {
        if (this.offsets.set(UU, this.writer.getPos()), UU.contents && !UU.children) this.writeBoxHeader(UU, UU.size ?? UU.contents.byteLength + 8), this.writer.write(UU.contents);
        else {
          const pU = this.writer.getPos();
          if (this.writeBoxHeader(UU, 0), UU.contents && this.writer.write(UU.contents), UU.children)
            for (const cU of UU.children) cU && this.writeBox(cU);
          const aU = this.writer.getPos(),
            EU = UU.size ?? aU - pU;
          this.writer.seek(pU), this.writeBoxHeader(UU, EU), this.writer.seek(aU)
        }
      }
      writeBoxHeader(UU, pU) {
        this.writeU32(UU.largeSize ? 1 : pU), this.writeAscii(UU.type), UU.largeSize && this.writeU64(pU)
      }
      measureBoxHeader(UU) {
        return 8 + (UU.largeSize ? 8 : 0)
      }
      patchBox(UU) {
        const pU = this.offsets.get(UU);
        (0, HU.L)(void 0 !== pU);
        const aU = this.writer.getPos();
        this.writer.seek(pU), this.writeBox(UU), this.writer.seek(aU)
      }
      measureBox(UU) {
        if (UU.contents && !UU.children) {
          return this.measureBoxHeader(UU) + UU.contents.byteLength
        } {
          let pU = this.measureBoxHeader(UU);
          if (UU.contents && (pU += UU.contents.byteLength), UU.children)
            for (const aU of UU.children) aU && (pU += this.measureBox(aU));
          return pU
        }
      }
    }
    const TU = new Uint8Array(8),
      fU = new DataView(TU.buffer),
      WU = UU => [(UU % 256 + 256) % 256],
      qU = UU => (fU.setUint16(0, UU, !1), [TU[0], TU[1]]),
      lU = UU => (fU.setInt16(0, UU, !1), [TU[0], TU[1]]),
      RU = UU => (fU.setUint32(0, UU, !1), [TU[1], TU[2], TU[3]]),
      FU = UU => (fU.setUint32(0, UU, !1), [TU[0], TU[1], TU[2], TU[3]]),
      PU = UU => (fU.setInt32(0, UU, !1), [TU[0], TU[1], TU[2], TU[3]]),
      IU = UU => (fU.setUint32(0, Math.floor(UU / 2 ** 32), !1), fU.setUint32(4, UU, !1), [TU[0], TU[1], TU[2], TU[3], TU[4], TU[5], TU[6], TU[7]]),
      ZU = UU => (fU.setInt32(0, Math.floor(UU / 2 ** 32), !1), fU.setUint32(4, UU, !1), [TU[0], TU[1], TU[2], TU[3], TU[4], TU[5], TU[6], TU[7]]),
      xU = UU => (fU.setInt16(0, 256 * UU, !1), [TU[0], TU[1]]),
      zU = UU => (fU.setInt32(0, 65536 * UU, !1), [TU[0], TU[1], TU[2], TU[3]]),
      BU = UU => (fU.setInt32(0, 2 ** 30 * UU, !1), [TU[0], TU[1], TU[2], TU[3]]),
      uU = (UU, pU) => {
        const aU = [];
        let EU = UU;
        do {
          let UU = 127 & EU;
          EU >>= 7, aU.length > 0 && (UU |= 128), aU.push(UU), void 0 !== pU && pU--
        } while (EU > 0 || pU);
        return aU.reverse()
      },
      YU = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aU = Array(UU.length).fill(null).map(((pU, aU) => UU.charCodeAt(aU)));
        return pU && aU.push(0), aU
      },
      NU = UU => [zU(UU[0]), zU(UU[1]), BU(UU[2]), zU(UU[3]), zU(UU[4]), BU(UU[5]), zU(UU[6]), zU(UU[7]), BU(UU[8])],
      LU = (UU, pU, aU) => ({
        type: UU,
        contents: pU && new Uint8Array(pU.flat(10)),
        children: aU
      }),
      GU = (UU, pU, aU, EU, cU) => LU(UU, [WU(pU), RU(aU), EU ?? []], cU),
      SU = UU => {
        const pU = 512;
        return UU.isQuickTime ? LU("ftyp", [YU("qt  "), FU(pU), YU("qt  ")]) : UU.fragmented ? UU.cmaf ? LU("ftyp", [YU("iso5"), FU(pU), YU("iso5"), YU("iso6"), YU("mp41"), YU("cmfc"), YU("dash")]) : LU("ftyp", [YU("iso5"), FU(pU), YU("iso5"), YU("iso6"), YU("mp41")]) : LU("ftyp", [YU("isom"), FU(pU), YU("isom"), UU.holdsAvc ? YU("avc1") : [], YU("mp41")])
      },
      iU = () => LU("styp", [YU("iso5"), FU(0), YU("iso5"), YU("iso6"), YU("mp41"), YU("cmfc"), YU("dash")]),
      jU = (UU, pU) => {
        const aU = Math.max(0, UU.minWrittenTimestamp);
        let EU = Math.max(0, UU.maxWrittenEndTimestamp - aU);
        return Number.isFinite(EU) || (EU = 0), GU("sidx", 1, 0, [FU(1), FU(na), IU(Ka(aU, na)), IU(0), qU(0), qU(1), FU(2147483647 & pU), FU(Ka(EU, na)), FU(0)])
      },
      eU = UU => ({
        type: "mdat",
        largeSize: UU
      }),
      QU = UU => LU("moov", void 0, [tU(UU.creationTime, UU.trackDatas), ...UU.trackDatas.map((pU => JU(pU, UU.creationTime))), UU.isFragmented ? zp(UU.trackDatas) : null, kp(UU)]),
      tU = (UU, pU) => {
        const aU = Math.max(0, ...pU.map((UU => Math.max(0, Ka(Va(UU), na) + Ka(UU.startTimestampOffset ?? 0, na))))),
          EU = Math.max(0, ...pU.map((UU => UU.track.id))) + 1,
          cU = !(0, HU.Sb)(UU) || !(0, HU.Sb)(aU),
          XU = cU ? IU : FU;
        return GU("mvhd", +cU, 0, [XU(UU), XU(UU), FU(na), XU(aU), zU(1), xU(1), Array(10).fill(0), NU(HU.p), Array(24).fill(0), FU(EU)])
      },
      JU = (UU, pU) => {
        const aU = Ma(UU),
          EU = null !== UU.startTimestampOffset && 0 !== UU.startTimestampOffset;
        return LU("trak", void 0, [yU(UU, pU), EU ? kU(UU) : null, oU(UU, pU), void 0 !== aU.name ? LU("udta", void 0, [LU("name", [...HU.Uc.encode(aU.name)])]) : null])
      },
      yU = (UU, pU) => {
        const aU = Math.max(0, Ka(Va(UU), na) + Ka(UU.startTimestampOffset ?? 0, na)),
          EU = !(0, HU.Sb)(pU) || !(0, HU.Sb)(aU),
          cU = EU ? IU : FU;
        let XU;
        if ("video" === UU.type && UU.track.metadata.transformationMatrix) XU = UU.track.metadata.transformationMatrix;
        else if ("video" === UU.type) {
          const {
            rotation: pU,
            flip: aU
          } = UU.track.metadata, EU = (0, HU.jc)((0, HU.yc)(pU ?? 0), (0, HU.Cc)(aU ? -1 : 1, 1));
          XU = (0, HU.T)(EU, UU.info.width, UU.info.height)
        } else XU = HU.p;
        let dU = 2;
        !1 !== UU.track.metadata.disposition?.default && (dU |= 1);
        const sU = "video" === UU.type ? 0 : "audio" === UU.type ? 1 : "subtitle" === UU.type ? 2 : (0, HU.I)(UU);
        return GU("tkhd", +EU, dU, [cU(pU), cU(pU), FU(UU.track.id), FU(0), cU(aU), Array(8).fill(0), qU(0), qU(sU), xU("audio" === UU.type ? 1 : 0), qU(0), NU(XU), zU("video" === UU.type ? UU.info.width : 0), zU("video" === UU.type ? UU.info.height : 0)])
      },
      kU = UU => {
        const pU = UU.startTimestampOffset;
        if ((0, HU.L)(null !== pU), pU > 0) {
          const aU = Ka(pU, na),
            EU = Ka(Va(UU), na),
            cU = !(0, HU.Sb)(aU) || !(0, HU.Sb)(EU),
            XU = cU ? IU : FU,
            dU = cU ? ZU : PU;
          return LU("edts", void 0, [GU("elst", cU ? 1 : 0, 0, [FU(2), XU(aU), dU(-1), zU(1), XU(EU), dU(0), zU(1)])])
        } {
          const aU = Ka(-pU, UU.timescale),
            EU = Math.max(0, Ka(Va(UU), na) + Ka(pU, na)),
            cU = !(0, HU.Ib)(aU) || !(0, HU.Sb)(EU),
            XU = cU ? IU : FU,
            dU = cU ? ZU : PU;
          return LU("edts", void 0, [GU("elst", cU ? 1 : 0, 0, [FU(1), XU(EU), dU(aU), zU(1)])])
        }
      },
      oU = (UU, pU) => LU("mdia", void 0, [gU(UU, pU), OU(!0, mU[UU.type], wU[UU.type]), Up(UU)]),
      gU = (UU, pU) => {
        const aU = Ka(Va(UU), UU.timescale),
          EU = !(0, HU.Sb)(pU) || !(0, HU.Sb)(aU),
          cU = EU ? IU : FU;
        return GU("mdhd", +EU, 0, [cU(pU), cU(pU), FU(UU.timescale), cU(aU), qU(sa(UU.track.metadata.languageCode ?? HU.A)), qU(0)])
      },
      mU = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      wU = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      OU = function(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return GU("hdlr", 0, 0, [UU ? YU("mhlr") : FU(0), YU(pU), YU(EU), FU(0), FU(0), YU(aU, !0)])
      },
      Up = UU => LU("minf", void 0, [pp[UU.type](), ap(), Xp(UU)]),
      pp = {
        video: () => GU("vmhd", 0, 1, [qU(0), qU(0), qU(0), qU(0)]),
        audio: () => GU("smhd", 0, 0, [qU(0), qU(0)]),
        subtitle: () => GU("nmhd", 0, 0)
      },
      ap = () => LU("dinf", void 0, [Ep()]),
      Ep = () => GU("dref", 0, 0, [FU(1)], [cp()]),
      cp = () => GU("url ", 0, 1),
      Xp = UU => {
        const pU = UU.compositionTimeOffsetTable.length > 1 || UU.compositionTimeOffsetTable.some((UU => 0 !== UU.sampleCompositionTimeOffset));
        return LU("stbl", void 0, [dp(UU), lp(UU), pU ? Zp(UU) : null, pU ? xp(UU) : null, Fp(UU), Pp(UU), Ip(UU), Rp(UU)])
      },
      dp = UU => {
        let pU;
        if ("video" === UU.type) pU = Hp(aa(UU.track.source._codec, UU.info.decoderConfig.codec), UU);
        else if ("audio" === UU.type) {
          const aU = ca(UU.track.source._codec, UU.info.decoderConfig.codec, UU.muxer.isQuickTime);
          (0, HU.L)(aU), pU = Ap(aU, UU)
        } else "subtitle" === UU.type && (pU = qp(da[UU.track.source._codec], UU));
        return (0, HU.L)(pU), GU("stsd", 0, 0, [FU(1)], [pU])
      },
      Hp = (UU, pU) => LU(UU, [Array(6).fill(0), qU(1), qU(0), qU(0), Array(12).fill(0), qU(pU.info.width), qU(pU.info.height), FU(4718592), FU(4718592), FU(0), qU(1), WU(CU.d.length), YU(CU.d), Array(31 - CU.d.length).fill(0), qU(pU.info.hasAlphaChannel ? 32 : 24), lU(65535)], [Ea[pU.track.source._codec]?.(pU) ?? null, hp(pU), (0, HU.eb)(pU.info.decoderConfig.colorSpace) ? null : Dp(pU), sp(pU)]),
      sp = UU => 0 === UU.avgBitrate && 0 === UU.maxBitrate ? null : LU("btrt", [FU(0), FU(UU.maxBitrate), FU(UU.avgBitrate)]),
      hp = UU => UU.info.pixelAspectRatio.num === UU.info.pixelAspectRatio.den ? null : LU("pasp", [FU(UU.info.pixelAspectRatio.num), FU(UU.info.pixelAspectRatio.den)]),
      Dp = UU => {
        const pU = UU.info.decoderConfig.colorSpace;
        return LU("colr", [YU(UU.muxer.isQuickTime ? "nclc" : "nclx"), qU(null != pU?.primaries ? HU.h[pU.primaries] : 2), qU(null != pU?.transfer ? HU.x[pU.transfer] : 2), qU(null != pU?.matrix ? HU.q[pU.matrix] : 2), UU.muxer.isQuickTime ? [] : WU((pU?.fullRange ? 1 : 0) << 7)])
      },
      vp = UU => {
        if (!UU.info.decoderConfig) return null;
        const pU = UU.info.decoderConfig,
          aU = pU.codec.split("."),
          EU = Number(aU[1]),
          cU = Number(aU[2]),
          XU = (Number(aU[3]) << 4) + ((aU[4] ? Number(aU[4]) : 1) << 1) + (aU[8] ? Number(aU[8]) : Number(pU.colorSpace?.fullRange ?? 0)),
          dU = aU[5] ? Number(aU[5]) : pU.colorSpace?.primaries ? HU.h[pU.colorSpace.primaries] : 1,
          sU = aU[6] ? Number(aU[6]) : pU.colorSpace?.transfer ? HU.x[pU.colorSpace.transfer] : 1,
          hU = aU[7] ? Number(aU[7]) : pU.colorSpace?.matrix ? HU.q[pU.colorSpace.matrix] : 1;
        return GU("vpcC", 1, 0, [WU(EU), WU(cU), WU(XU), WU(dU), WU(sU), WU(hU), qU(0)])
      },
      Ap = (UU, pU) => {
        let aU, EU = 0,
          XU = 16;
        const dU = cU.r.includes(pU.track.source._codec);
        if (dU) {
          const UU = pU.track.source._codec,
            {
              sampleSize: aU
            } = (0, cU.U)(UU);
          XU = 8 * aU, XU > 16 && (EU = 1)
        }
        if (pU.muxer.isQuickTime && (EU = 1), 0 === EU) aU = [Array(6).fill(0), qU(1), qU(EU), qU(0), FU(0), qU(pU.info.numberOfChannels), qU(XU), qU(0), qU(0), qU(pU.info.sampleRate < 65536 ? pU.info.sampleRate : 0), qU(0)];
        else {
          const UU = dU ? 0 : -2;
          aU = [Array(6).fill(0), qU(1), qU(EU), qU(0), FU(0), qU(pU.info.numberOfChannels), qU(Math.min(XU, 16)), lU(UU), qU(0), qU(pU.info.sampleRate < 65536 ? pU.info.sampleRate : 0), qU(0), dU ? [FU(1), FU(XU / 8), FU(pU.info.numberOfChannels * XU / 8)] : [FU(0), FU(0), FU(0)], FU(2)]
        }
        return LU(UU, aU, [Xa(pU.track.source._codec, pU.muxer.isQuickTime)?.(pU) ?? null, sp(pU)])
      },
      np = UU => {
        let pU;
        switch (UU.track.source._codec) {
          case "aac":
            pU = 64;
            break;
          case "mp3":
            pU = 107;
            break;
          case "vorbis":
            pU = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${UU.track.source._codec}`)
        }
        let aU = [...WU(pU), ...WU(21), ...RU(0), ...FU(UU.maxBitrate), ...FU(UU.avgBitrate)];
        if (UU.info.decoderConfig.description) {
          const pU = (0, HU._c)(UU.info.decoderConfig.description);
          aU = [...aU, ...WU(5), ...uU(pU.byteLength), ...pU]
        }
        return aU = [...qU(1), ...WU(0), ...WU(4), ...uU(aU.length), ...aU, ...WU(6), ...WU(1), ...WU(2)], aU = [...WU(3), ...uU(aU.length), ...aU], GU("esds", 0, 0, aU)
      },
      Mp = UU => LU("wave", void 0, [Kp(UU), Vp(UU), LU("\0\0\0\0")]),
      Kp = UU => LU("frma", [YU(ca(UU.track.source._codec, UU.info.decoderConfig.codec, UU.muxer.isQuickTime))]),
      Vp = UU => {
        const {
          littleEndian: pU
        } = (0, cU.U)(UU.track.source._codec);
        return LU("enda", [qU(+pU)])
      },
      bp = UU => {
        let pU = UU.info.numberOfChannels,
          aU = 3840,
          EU = UU.info.sampleRate,
          cU = 0,
          XU = 0,
          dU = new Uint8Array(0);
        const sU = UU.info.decoderConfig?.description;
        if (sU) {
          (0, HU.L)(sU.byteLength >= 18);
          const UU = (0, HU._c)(sU),
            hU = (0, KU.ib)(UU);
          pU = hU.outputChannelCount, aU = hU.preSkip, EU = hU.inputSampleRate, cU = hU.outputGain, XU = hU.channelMappingFamily, hU.channelMappingTable && (dU = hU.channelMappingTable)
        }
        return LU("dOps", [WU(0), WU(pU), qU(aU), FU(EU), lU(cU), WU(XU), ...dU])
      },
      Cp = UU => {
        const pU = UU.info.decoderConfig?.description;
        (0, HU.L)(pU);
        const aU = (0, HU._c)(pU);
        return GU("dfLa", 0, 0, [...aU.subarray(4)])
      },
      rp = UU => {
        const {
          littleEndian: pU,
          sampleSize: aU
        } = (0, cU.U)(UU.track.source._codec);
        return GU("pcmC", 0, 0, [WU(+pU), WU(8 * aU)])
      },
      Tp = UU => {
        (0, HU.L)(UU.info.primingPacket);
        const pU = (0, KU._)(UU.info.primingPacket.data);
        if (!pU) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const aU = new Uint8Array(3),
          EU = new VU.c(aU);
        return EU.writeBits(2, pU.fscod), EU.writeBits(5, pU.bsid), EU.writeBits(3, pU.bsmod), EU.writeBits(3, pU.acmod), EU.writeBits(1, pU.lfeon), EU.writeBits(5, pU.bitRateCode), EU.writeBits(5, 0), LU("dac3", [...aU])
      },
      fp = UU => {
        (0, HU.L)(UU.info.primingPacket);
        const pU = (0, KU.cb)(UU.info.primingPacket.data);
        if (!pU) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let aU = 16;
        for (const dU of pU.substreams) aU += 23, dU.numDepSub > 0 ? aU += 9 : aU += 1;
        const EU = Math.ceil(aU / 8),
          cU = new Uint8Array(EU),
          XU = new VU.c(cU);
        XU.writeBits(13, pU.dataRate), XU.writeBits(3, pU.substreams.length - 1);
        for (const dU of pU.substreams) XU.writeBits(2, dU.fscod), XU.writeBits(5, dU.bsid), XU.writeBits(1, 0), XU.writeBits(1, 0), XU.writeBits(3, dU.bsmod), XU.writeBits(3, dU.acmod), XU.writeBits(1, dU.lfeon), XU.writeBits(3, 0), XU.writeBits(4, dU.numDepSub), dU.numDepSub > 0 ? XU.writeBits(9, dU.chanLoc) : XU.writeBits(1, 0);
        return LU("dec3", [...cU])
      },
      Wp = UU => {
        (0, HU.L)(UU.info.primingPacket);
        const pU = (0, KU.bb)(UU.info.primingPacket.data);
        if (!pU) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return LU("ddts", [...(0, KU.r)(pU)])
      },
      qp = (UU, pU) => LU(UU, [Array(6).fill(0), qU(1)], [Ha[pU.track.source._codec](pU), sp(pU)]),
      lp = UU => GU("stts", 0, 0, [FU(UU.timeToSampleTable.length), UU.timeToSampleTable.map((UU => [FU(UU.sampleCount), FU(UU.sampleDelta)]))]),
      Rp = UU => {
        if (UU.samples.every((UU => "key" === UU.type))) return null;
        const pU = [...UU.samples.entries()].filter((UU => {
          let [, pU] = UU;
          return "key" === pU.type
        }));
        return GU("stss", 0, 0, [FU(pU.length), pU.map((UU => {
          let [pU] = UU;
          return FU(pU + 1)
        }))])
      },
      Fp = UU => GU("stsc", 0, 0, [FU(UU.compactlyCodedChunkTable.length), UU.compactlyCodedChunkTable.map((UU => [FU(UU.firstChunk), FU(UU.samplesPerChunk), FU(1)]))]),
      Pp = UU => {
        if ("audio" === UU.type && UU.info.requiresPcmTransformation) {
          const {
            sampleSize: pU
          } = (0, cU.U)(UU.track.source._codec);
          return GU("stsz", 0, 0, [FU(pU * UU.info.numberOfChannels), FU(UU.samples.reduce(((pU, aU) => pU + Ka(aU.duration, UU.timescale)), 0))])
        }
        return GU("stsz", 0, 0, [FU(0), FU(UU.samples.length), UU.samples.map((UU => FU(UU.size)))])
      },
      Ip = UU => UU.finalizedChunks.length > 0 && (0, HU.$b)(UU.finalizedChunks).offset >= 2 ** 32 ? GU("co64", 0, 0, [FU(UU.finalizedChunks.length), UU.finalizedChunks.map((UU => IU(UU.offset)))]) : GU("stco", 0, 0, [FU(UU.finalizedChunks.length), UU.finalizedChunks.map((UU => FU(UU.offset)))]),
      Zp = UU => GU("ctts", 1, 0, [FU(UU.compositionTimeOffsetTable.length), UU.compositionTimeOffsetTable.map((UU => [FU(UU.sampleCount), PU(UU.sampleCompositionTimeOffset)]))]),
      xp = UU => {
        let pU = 1 / 0,
          aU = -1 / 0,
          EU = 1 / 0,
          cU = -1 / 0;
        (0, HU.L)(UU.compositionTimeOffsetTable.length > 0), (0, HU.L)(UU.samples.length > 0);
        for (let dU = 0; dU < UU.compositionTimeOffsetTable.length; dU++) {
          const EU = UU.compositionTimeOffsetTable[dU];
          pU = Math.min(pU, EU.sampleCompositionTimeOffset), aU = Math.max(aU, EU.sampleCompositionTimeOffset)
        }
        for (let dU = 0; dU < UU.samples.length; dU++) {
          const pU = UU.samples[dU];
          EU = Math.min(EU, Ka(pU.timestamp, UU.timescale)), cU = Math.max(cU, Ka(pU.timestamp + pU.duration, UU.timescale))
        }
        const XU = Math.max(-pU, 0);
        return cU >= 2 ** 31 ? null : GU("cslg", 0, 0, [PU(XU), PU(pU), PU(aU), PU(EU), PU(cU)])
      },
      zp = UU => LU("mvex", void 0, UU.map(Bp)),
      Bp = UU => GU("trex", 0, 0, [FU(UU.track.id), FU(1), FU(0), FU(0), FU(0)]),
      Yp = (UU, pU) => LU("moof", void 0, [Np(UU), ...pU.map(Gp)]),
      Np = UU => GU("mfhd", 0, 0, [FU(UU)]),
      Lp = UU => {
        let pU = 0,
          aU = 0;
        const EU = "delta" === UU.type;
        return aU |= +EU, pU |= EU ? 1 : 2, pU << 24 | aU << 16
      },
      Gp = UU => LU("traf", void 0, [Sp(UU), ip(UU), jp(UU)]),
      Sp = UU => {
        (0, HU.L)(UU.currentChunk);
        let pU = 0;
        pU |= 8, pU |= 16, pU |= 32, pU |= 131072;
        const aU = UU.currentChunk.samples[1] ?? UU.currentChunk.samples[0],
          EU = {
            duration: aU.timescaleUnitsToNextSample,
            size: aU.size,
            flags: Lp(aU)
          };
        return GU("tfhd", 0, 131128, [FU(UU.track.id), FU(EU.duration), FU(EU.size), FU(EU.flags)])
      },
      ip = UU => ((0, HU.L)(UU.currentChunk), GU("tfdt", 1, 0, [IU(Ka(UU.currentChunk.startTimestamp, UU.timescale))])),
      jp = UU => {
        (0, HU.L)(UU.currentChunk);
        const pU = UU.currentChunk.samples.map((UU => UU.timescaleUnitsToNextSample)),
          aU = UU.currentChunk.samples.map((UU => UU.size)),
          EU = UU.currentChunk.samples.map(Lp),
          cU = UU.currentChunk.samples.map((pU => Ka(pU.timestamp - pU.decodeTimestamp, UU.timescale))),
          XU = new Set(pU),
          dU = new Set(aU),
          sU = new Set(EU),
          hU = new Set(cU),
          DU = 2 === sU.size && EU[0] !== EU[1],
          vU = XU.size > 1,
          AU = dU.size > 1,
          nU = !DU && sU.size > 1,
          MU = hU.size > 1 || [...hU].some((UU => 0 !== UU));
        let KU = 0;
        return KU |= 1, KU |= 4 * +DU, KU |= 256 * +vU, KU |= 512 * +AU, KU |= 1024 * +nU, KU |= 2048 * +MU, GU("trun", 1, KU, [FU(UU.currentChunk.samples.length), FU(UU.currentChunk.offset - UU.currentChunk.moofOffset || 0), DU ? FU(EU[0]) : [], UU.currentChunk.samples.map(((UU, XU) => [vU ? FU(pU[XU]) : [], AU ? FU(aU[XU]) : [], nU ? FU(EU[XU]) : [], MU ? PU(cU[XU]) : []]))])
      },
      ep = UU => GU("tfra", 1, 0, [FU(UU.track.id), FU(63), FU(UU.finalizedChunks.length), UU.finalizedChunks.map((pU => [IU(Ka(pU.samples[0].timestamp, UU.timescale)), IU(pU.moofOffset), FU(pU.trafIndex + 1), FU(1), FU(1)]))]),
      Qp = () => GU("mfro", 0, 0, [FU(0)]),
      tp = () => LU("vtte"),
      Jp = (UU, pU, aU, EU, cU) => LU("vttc", void 0, [null !== cU ? LU("vsid", [PU(cU)]) : null, null !== aU ? LU("iden", [...HU.Uc.encode(aU)]) : null, null !== pU ? LU("ctim", [...HU.Uc.encode((0, bU.d)(pU))]) : null, null !== EU ? LU("sttg", [...HU.Uc.encode(EU)]) : null, LU("payl", [...HU.Uc.encode(UU)])]),
      yp = UU => LU("vtta", [...HU.Uc.encode(UU)]),
      kp = UU => {
        const pU = [],
          aU = UU.format._options.metadataFormat ?? "auto",
          EU = UU.output._metadataTags;
        if ("mdir" === aU || "auto" === aU && !UU.isQuickTime) {
          const UU = Op(EU);
          UU && pU.push(UU)
        } else if ("mdta" === aU) {
          const UU = Ua(EU);
          UU && pU.push(UU)
        } else("udta" === aU || "auto" === aU && UU.isQuickTime) && op(pU, UU.output._metadataTags);
        return 0 === pU.length ? null : LU("udta", void 0, pU)
      },
      op = (UU, pU) => {
        for (const {
            key: aU,
            value: EU
          }
          of(0, HU._b)(pU)) switch (aU) {
          case "title":
            UU.push(gp("\xa9nam", EU));
            break;
          case "description":
            UU.push(gp("\xa9des", EU));
            break;
          case "artist":
            UU.push(gp("\xa9ART", EU));
            break;
          case "album":
            UU.push(gp("\xa9alb", EU));
            break;
          case "albumArtist":
            UU.push(gp("albr", EU));
            break;
          case "genre":
            UU.push(gp("\xa9gen", EU));
            break;
          case "date":
            UU.push(gp("\xa9day", EU.toISOString().slice(0, 10)));
            break;
          case "comment":
            UU.push(gp("\xa9cmt", EU));
            break;
          case "lyrics":
            UU.push(gp("\xa9lyr", EU));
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
            (0, HU.I)(aU)
        }
        if (pU.raw)
          for (const aU in pU.raw) {
            const EU = pU.raw[aU];
            null == EU || 4 !== aU.length || UU.some((UU => UU.type === aU)) || ("string" === typeof EU ? UU.push(gp(aU, EU)) : EU instanceof Uint8Array && UU.push(LU(aU, Array.from(EU))))
          }
      },
      gp = (UU, pU) => {
        const aU = HU.Uc.encode(pU);
        return LU(UU, [qU(aU.length), qU(sa("und")), Array.from(aU)])
      },
      mp = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      wp = (UU, pU) => {
        const aU = [];
        for (const {
            key: EU,
            value: cU
          }
          of(0, HU._b)(UU)) switch (EU) {
          case "title":
            aU.push({
              key: pU ? "title" : "\xa9nam",
              value: pa(cU)
            });
            break;
          case "description":
            aU.push({
              key: pU ? "description" : "\xa9des",
              value: pa(cU)
            });
            break;
          case "artist":
            aU.push({
              key: pU ? "artist" : "\xa9ART",
              value: pa(cU)
            });
            break;
          case "album":
            aU.push({
              key: pU ? "album" : "\xa9alb",
              value: pa(cU)
            });
            break;
          case "albumArtist":
            aU.push({
              key: pU ? "album_artist" : "aART",
              value: pa(cU)
            });
            break;
          case "comment":
            aU.push({
              key: pU ? "comment" : "\xa9cmt",
              value: pa(cU)
            });
            break;
          case "genre":
            aU.push({
              key: pU ? "genre" : "\xa9gen",
              value: pa(cU)
            });
            break;
          case "beatsPerMinute":
            pU || aU.push({
              key: "tmpo",
              value: LU("data", [FU(21), FU(0), qU(cU)])
            });
            break;
          case "lyrics":
            aU.push({
              key: pU ? "lyrics" : "\xa9lyr",
              value: pa(cU)
            });
            break;
          case "date":
            aU.push({
              key: pU ? "date" : "\xa9day",
              value: pa(cU.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const UU of cU) "coverFront" === UU.kind && aU.push({
              key: "covr",
              value: LU("data", [FU(mp[UU.mimeType] ?? 0), FU(0), Array.from(UU.data)])
            });
            break;
          case "trackNumber":
            if (pU) {
              const pU = void 0 !== UU.tracksTotal ? `${cU}/${UU.tracksTotal}` : cU.toString();
              aU.push({
                key: "track",
                value: pa(pU)
              })
            } else aU.push({
              key: "trkn",
              value: LU("data", [FU(0), FU(0), qU(0), qU(cU), qU(UU.tracksTotal ?? 0), qU(0)])
            });
            break;
          case "discNumber":
            pU || aU.push({
              key: "disc",
              value: LU("data", [FU(0), FU(0), qU(0), qU(cU), qU(UU.discsTotal ?? 0), qU(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, HU.I)(EU)
        }
        if (UU.raw)
          for (const EU in UU.raw) {
            const cU = UU.raw[EU];
            null == cU || !pU && 4 !== EU.length || aU.some((UU => UU.key === EU)) || ("string" === typeof cU ? aU.push({
              key: EU,
              value: pa(cU)
            }) : cU instanceof Uint8Array ? aU.push({
              key: EU,
              value: LU("data", [FU(0), FU(0), Array.from(cU)])
            }) : cU instanceof nU.g && aU.push({
              key: EU,
              value: LU("data", [FU(mp[cU.mimeType] ?? 0), FU(0), Array.from(cU.data)])
            }))
          }
        return aU
      },
      Op = UU => {
        const pU = wp(UU, !1);
        return 0 === pU.length ? null : GU("meta", 0, 0, void 0, [OU(!1, "mdir", "", "appl"), LU("ilst", void 0, pU.map((UU => LU(UU.key, void 0, [UU.value]))))])
      },
      Ua = UU => {
        const pU = wp(UU, !0);
        return 0 === pU.length ? null : LU("meta", void 0, [OU(!1, "mdta", ""), GU("keys", 0, 0, [FU(pU.length)], pU.map((UU => LU("mdta", [...HU.Uc.encode(UU.key)])))), LU("ilst", void 0, pU.map(((UU, pU) => {
          const aU = String.fromCharCode(...FU(pU + 1));
          return LU(aU, void 0, [UU.value])
        })))])
      },
      pa = UU => LU("data", [FU(1), FU(0), ...HU.Uc.encode(UU)]),
      aa = (UU, pU) => {
        switch (UU) {
          case "avc":
            return pU.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return pU
        }
      },
      Ea = {
        avc: UU => UU.info.decoderConfig && LU("avcC", [...(0, HU._c)(UU.info.decoderConfig.description)]),
        hevc: UU => UU.info.decoderConfig && LU("hvcC", [...(0, HU._c)(UU.info.decoderConfig.description)]),
        vp8: vp,
        vp9: vp,
        av1: UU => LU("av1C", (0, cU.I)(UU.info.decoderConfig.codec)),
        prores: null
      },
      ca = (UU, pU, aU) => {
        switch (UU) {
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
            return pU
        }
        if (aU) switch (UU) {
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
        } else switch (UU) {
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
      Xa = (UU, pU) => {
        switch (UU) {
          case "aac":
          case "mp3":
          case "vorbis":
            return np;
          case "opus":
            return bp;
          case "flac":
            return Cp;
          case "ac3":
            return Tp;
          case "eac3":
            return fp;
          case "dts":
            return Wp
        }
        if (pU) switch (UU) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Mp
        } else switch (UU) {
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
            return rp
        }
        return null
      },
      da = {
        webvtt: "wvtt"
      },
      Ha = {
        webvtt: UU => LU("vttC", [...HU.Uc.encode(UU.info.config.description)])
      },
      sa = UU => {
        (0, HU.L)(3 === UU.length);
        let pU = 0;
        for (let aU = 0; aU < 3; aU++) pU <<= 5, pU += UU.charCodeAt(aU) - 96;
        return pU
      };
    var ha = aU(43929),
      Da = aU(43933);
    const va = UU => {
        const pU = UU.filePos,
          aU = DU(UU, 9),
          EU = new VU.c(aU);
        if (4095 !== EU.readBits(12)) return null;
        EU.skipBits(1);
        if (0 !== EU.readBits(2)) return null;
        const cU = EU.readBits(1),
          XU = EU.readBits(2) + 1,
          dU = EU.readBits(4);
        if (15 === dU) return null;
        EU.skipBits(1);
        const HU = EU.readBits(3);
        if (0 === HU) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        EU.skipBits(1), EU.skipBits(1), EU.skipBits(1), EU.skipBits(1);
        const sU = EU.readBits(13);
        EU.skipBits(11);
        const hU = EU.readBits(2) + 1;
        if (1 !== hU) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let vU = null;
        return 1 === cU ? UU.filePos -= 2 : vU = EU.readBits(16), {
          objectType: XU,
          samplingFrequencyIndex: dU,
          channelConfiguration: HU,
          frameLength: sU,
          numberOfAacFrames: hU,
          crcCheck: vU,
          startPos: pU
        }
      },
      Aa = UU => {
        let pU = (UU.hasVideo ? "video/" : UU.hasAudio ? "audio/" : "application/") + (UU.isQuickTime ? "quicktime" : "mp4");
        if (UU.codecStrings.length > 0) {
          pU += `; codecs="${[...new Set(UU.codecStrings)].join(", ")}"`
        }
        return pU
      },
      na = 57600,
      Ma = UU => {
        const pU = {},
          aU = UU.track;
        return void 0 !== aU.metadata.name && (pU.name = aU.metadata.name), pU
      },
      Ka = function(UU, pU) {
        const aU = UU * pU;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(aU) : aU
      },
      Va = UU => {
        if (0 === UU.samples.length) return 0;
        let pU = 1 / 0,
          aU = -1 / 0;
        for (let EU = 0; EU < UU.samples.length; EU++) {
          const cU = UU.samples[EU];
          cU.timestamp < pU && (pU = cU.timestamp), cU.timestamp + cU.duration > aU && (aU = cU.timestamp + cU.duration)
        }
        return pU === 1 / 0 ? 0 : aU - pU
      };
    class ba extends MU {
      constructor(UU, pU) {
        super(UU), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Da.c, this.auxWriter = new ha.e(this.auxTarget, !1), this.auxBoxWriter = new rU(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, HU.rc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = pU, this.formatOptions = {
          ...pU._options
        }, this.isQuickTime = pU instanceof ea, this.isCmaf = pU instanceof ja, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (pU instanceof ja ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const UU = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((UU => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : UU instanceof Da.c)), this.boxWriter = new rU(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Da.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const UU = await this.output._getInitTarget(),
            pU = new ha.e(UU, !0);
          pU.start(), this.initWriter = pU, this.initBoxWriter = new rU(pU)
        }
        const pU = this.output.tracks.some((UU => UU.isVideoTrack() && "avc" === UU.source._codec));
        {
          const UU = this.initBoxWriter ?? this.boxWriter;
          if ((0, HU.L)(UU), this.formatOptions.onFtyp && UU.writer.startTrackingWrites(), UU.writeBox(SU({
              isQuickTime: this.isQuickTime,
              holdsAvc: pU,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: pU,
              start: aU
            } = UU.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(pU, aU)
          }
          this.ftypSize = UU.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const aU of this.output.tracks)
            if (void 0 === aU.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, HU.L)(this.writer), (0, HU.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = eU(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const aU of this.output.tracks) aU.isVideoTrack() && aU.metadata.decoderConfig ? this.getVideoTrackData(aU, aU.metadata.primingPacket ?? null, {
          decoderConfig: aU.metadata.decoderConfig
        }) : aU.isAudioTrack() && aU.metadata.decoderConfig && this.getAudioTrackData(aU, aU.metadata.primingPacket ?? null, {
          decoderConfig: aU.metadata.decoderConfig
        });
        UU()
      }
      allTracksAreKnown() {
        for (const UU of this.output.tracks)
          if (!UU.source._closed && !this.trackDatas.some((pU => pU.track === UU))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const UU = this.trackDatas.map((UU => {
          if ("video" === UU.type) return UU.info.decoderConfig.codec;
          if ("audio" === UU.type) return UU.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [UU.track.source._codec]
        }));
        return Aa({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((UU => "video" === UU.type)),
          hasAudio: this.trackDatas.some((UU => "audio" === UU.type)),
          codecStrings: UU
        })
      }
      getVideoTrackData(UU, pU, aU) {
        const EU = this.trackDatas.find((pU => pU.track === UU));
        if (EU) return EU;
        (0, cU.$)(aU, UU.source._codec), (0, HU.L)(aU), (0, HU.L)(aU.decoderConfig);
        const XU = {
          ...aU.decoderConfig
        };
        (0, HU.L)(void 0 !== XU.codedWidth), (0, HU.L)(void 0 !== XU.codedHeight);
        let dU = !1;
        if ("avc" !== UU.source._codec || XU.description) {
          if ("hevc" === UU.source._codec && !XU.description) {
            if (!pU) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const UU = (0, KU.O)(pU.data);
            if (!UU) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            XU.description = (0, KU.nb)(UU), dU = !0
          }
        } else {
          if (!pU) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const UU = (0, KU.I)(pU.data);
          if (!UU) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          XU.description = (0, KU.lb)(UU), dU = !0
        }
        const sU = (0, HU.ib)(1 / (UU.metadata.frameRate ?? na), 1e6).den,
          hU = XU.displayAspectWidth,
          DU = XU.displayAspectHeight,
          vU = void 0 === hU || void 0 === DU ? {
            num: 1,
            den: 1
          } : (0, HU.Oc)({
            num: hU * XU.codedHeight,
            den: DU * XU.codedWidth
          }),
          AU = "ap4h" === XU.codec || "ap4x" === XU.codec,
          nU = {
            muxer: this,
            track: UU,
            type: "video",
            info: {
              width: XU.codedWidth,
              height: XU.codedHeight,
              pixelAspectRatio: vU,
              decoderConfig: XU,
              requiresAnnexBTransformation: dU,
              hasAlphaChannel: AU
            },
            timescale: sU,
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
            avgBitrate: UU.source._nominalBitrate ?? UU.metadata.averageBitrate ?? 0,
            maxBitrate: UU.source._nominalBitrate ?? UU.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(nU), this.trackDatas.sort(((UU, pU) => UU.track.id - pU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), nU
      }
      getAudioTrackData(UU, pU, aU) {
        const XU = this.trackDatas.find((pU => pU.track === UU));
        if (XU) return XU;
        (0, cU.V)(aU, UU.source._codec), (0, HU.L)(aU), (0, HU.L)(aU.decoderConfig);
        const dU = {
          ...aU.decoderConfig
        };
        let hU = !1;
        if ("aac" === UU.source._codec && !dU.description) {
          if (!pU) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const UU = va(sU.tempFromBytes(pU.data));
          if (!UU) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const aU = EU.e[UU.samplingFrequencyIndex],
            cU = EU.c[UU.channelConfiguration];
          if (void 0 === aU || void 0 === cU) throw new Error("Invalid ADTS frame header.");
          dU.description = (0, EU.f)({
            objectType: UU.objectType,
            outputSampleRate: aU,
            outputNumberOfChannels: cU
          }), hU = !0
        }
        if (!pU) {
          if ("ac3" === UU.source._codec || "eac3" === UU.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === UU.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const DU = {
          muxer: this,
          track: UU,
          type: "audio",
          info: {
            numberOfChannels: aU.decoderConfig.numberOfChannels,
            sampleRate: aU.decoderConfig.sampleRate,
            decoderConfig: dU,
            requiresPcmTransformation: !this.isFragmented && cU.r.includes(UU.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: hU,
            primingPacket: pU
          },
          timescale: dU.sampleRate,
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
          avgBitrate: UU.source._nominalBitrate ?? UU.metadata.averageBitrate ?? 0,
          maxBitrate: UU.source._nominalBitrate ?? UU.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(DU), this.trackDatas.sort(((UU, pU) => UU.track.id - pU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), DU
      }
      getSubtitleTrackData(UU, pU) {
        const aU = this.trackDatas.find((pU => pU.track === UU));
        if (aU) return aU;
        (0, cU.Z)(pU), (0, HU.L)(pU), (0, HU.L)(pU.config);
        const EU = {
          muxer: this,
          track: UU,
          type: "subtitle",
          info: {
            config: pU.config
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
          avgBitrate: UU.source._nominalBitrate ?? UU.metadata.averageBitrate ?? 0,
          maxBitrate: UU.source._nominalBitrate ?? UU.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(EU), this.trackDatas.sort(((UU, pU) => UU.track.id - pU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), EU
      }
      async addEncodedVideoPacket(UU, pU, aU) {
        const EU = await this.mutex.acquire();
        try {
          const EU = this.getVideoTrackData(UU, pU, aU);
          let cU = pU.data;
          if (EU.info.requiresAnnexBTransformation) {
            const UU = [...(0, KU.V)(cU)].map((UU => cU.subarray(UU.offset, UU.offset + UU.length)));
            if (0 === UU.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            cU = (0, KU.x)(UU, 4)
          }
          this.validateTimestamp(EU.track, pU.timestamp, "key" === pU.type);
          const XU = this.createSampleForTrack(EU, cU, pU.timestamp, pU.duration, pU.type);
          await this.registerSample(EU, XU)
        } finally {
          EU()
        }
      }
      async addEncodedAudioPacket(UU, pU, aU) {
        const EU = await this.mutex.acquire();
        try {
          const EU = this.getAudioTrackData(UU, pU, aU);
          let XU = pU.data;
          if (EU.info.requiresAdtsStripping) {
            const UU = va(sU.tempFromBytes(XU));
            if (!UU) throw new Error("Expected ADTS frame, didn't get one.");
            const pU = null === UU.crcCheck ? 7 : 9;
            XU = XU.subarray(pU)
          }
          this.validateTimestamp(EU.track, pU.timestamp, "key" === pU.type);
          let dU = pU.timestamp,
            HU = pU.duration;
          if (EU.info.requiresPcmTransformation) {
            const UU = (0, cU.U)(EU.info.decoderConfig.codec).sampleSize * EU.info.numberOfChannels;
            if (HU = XU.byteLength / UU / EU.info.sampleRate, null !== EU.info.expectedNextPcmPacketTimestamp) {
              const UU = dU - EU.info.expectedNextPcmPacketTimestamp;
              if (UU < .01) dU = EU.info.expectedNextPcmPacketTimestamp;
              else {
                const pU = await this.padWithSilence(EU, EU.info.expectedNextPcmPacketTimestamp, UU);
                dU = EU.info.expectedNextPcmPacketTimestamp + pU
              }
            }
            EU.info.expectedNextPcmPacketTimestamp = dU + HU
          }
          const hU = this.createSampleForTrack(EU, XU, dU, HU, pU.type);
          await this.registerSample(EU, hU)
        } finally {
          EU()
        }
      }
      async padWithSilence(UU, pU, aU) {
        const EU = Ka(aU, UU.timescale);
        if (aU = EU / UU.timescale, EU > 0) {
          const {
            sampleSize: XU,
            silentValue: dU
          } = (0, cU.U)(UU.info.decoderConfig.codec), HU = EU * UU.info.numberOfChannels, sU = new Uint8Array(XU * HU).fill(dU), hU = this.createSampleForTrack(UU, new Uint8Array(sU.buffer), pU, aU, "key");
          await this.registerSample(UU, hU)
        }
        return aU
      }
      async addSubtitleCue(UU, pU, aU) {
        const EU = await this.mutex.acquire();
        try {
          const EU = this.getSubtitleTrackData(UU, aU);
          this.validateTimestamp(EU.track, pU.timestamp, !0), "webvtt" === UU.source._codec && (EU.cueQueue.push(pU), await this.processWebVTTCues(EU, pU.timestamp))
        } finally {
          EU()
        }
      }
      async processWebVTTCues(UU, pU) {
        for (; UU.cueQueue.length > 0;) {
          UU.lastCueEndTimestamp ??= Math.min(0, UU.cueQueue[0].timestamp);
          const aU = new Set([]);
          for (const hU of UU.cueQueue)(0, HU.L)(hU.timestamp <= pU), (0, HU.L)(UU.lastCueEndTimestamp <= hU.timestamp + hU.duration), aU.add(Math.max(hU.timestamp, UU.lastCueEndTimestamp)), aU.add(hU.timestamp + hU.duration);
          const EU = [...aU].sort(((UU, pU) => UU - pU)),
            cU = EU[0],
            XU = EU[1] ?? cU;
          if (pU < XU) break;
          if (UU.lastCueEndTimestamp < cU) {
            this.auxWriter.seek(0);
            const pU = tp();
            this.auxBoxWriter.writeBox(pU);
            const aU = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              EU = this.createSampleForTrack(UU, aU, UU.lastCueEndTimestamp, cU - UU.lastCueEndTimestamp, "key");
            await this.registerSample(UU, EU), UU.lastCueEndTimestamp = cU
          }
          this.auxWriter.seek(0);
          for (let pU = 0; pU < UU.cueQueue.length; pU++) {
            const aU = UU.cueQueue[pU];
            if (aU.timestamp >= XU) break;
            bU.e.lastIndex = 0;
            const EU = bU.e.test(aU.text),
              dU = aU.timestamp + aU.duration;
            let HU = UU.cueToSourceId.get(aU);
            if (void 0 === HU && XU < dU && (HU = UU.nextSourceId++, UU.cueToSourceId.set(aU, HU)), aU.notes) {
              const UU = yp(aU.notes);
              this.auxBoxWriter.writeBox(UU)
            }
            const sU = Jp(aU.text, EU ? cU : null, aU.identifier ?? null, aU.settings ?? null, HU ?? null);
            this.auxBoxWriter.writeBox(sU), dU === XU && UU.cueQueue.splice(pU--, 1)
          }
          const dU = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            sU = this.createSampleForTrack(UU, dU, cU, XU - cU, "key");
          await this.registerSample(UU, sU), UU.lastCueEndTimestamp = XU
        }
      }
      createSampleForTrack(UU, pU, aU, EU, cU) {
        return {
          timestamp: aU,
          decodeTimestamp: aU,
          duration: EU,
          data: pU,
          size: pU.byteLength,
          type: cU,
          timescaleUnitsToNextSample: Ka(EU, UU.timescale)
        }
      }
      processTimestamps(UU, pU) {
        if (0 === UU.timestampProcessingQueue.length) return;
        if ("audio" === UU.type && UU.info.requiresPcmTransformation) {
          (0, HU.L)(!this.isFragmented), UU.startTimestampOffset ??= UU.timestampProcessingQueue[0].timestamp;
          let pU = 0;
          for (let aU = 0; aU < UU.timestampProcessingQueue.length; aU++) {
            const EU = UU.timestampProcessingQueue[aU];
            pU += Ka(EU.duration, UU.timescale)
          }
          if (0 === UU.timeToSampleTable.length) UU.timeToSampleTable.push({
            sampleCount: pU,
            sampleDelta: 1
          });
          else {
            (0, HU.$b)(UU.timeToSampleTable).sampleCount += pU
          }
          return void(UU.timestampProcessingQueue.length = 0)
        }
        const aU = UU.timestampProcessingQueue.map((UU => UU.timestamp)).sort(((UU, pU) => UU - pU));
        this.isFragmented ? UU.startTimestampOffset ??= Math.min(aU[0], 0) : UU.startTimestampOffset ??= aU[0];
        for (let EU = 0; EU < UU.timestampProcessingQueue.length; EU++) {
          const pU = UU.timestampProcessingQueue[EU];
          pU.decodeTimestamp = aU[EU];
          const cU = Ka(pU.timestamp - pU.decodeTimestamp, UU.timescale),
            XU = Ka(pU.duration, UU.timescale);
          if (null !== UU.lastTimescaleUnits) {
            (0, HU.L)(UU.lastSample);
            const aU = Ka(pU.decodeTimestamp, UU.timescale, !1),
              EU = Math.round(aU - UU.lastTimescaleUnits);
            if ((0, HU.L)(EU >= 0), UU.lastTimescaleUnits += EU, UU.lastSample.timescaleUnitsToNextSample = EU, !this.isFragmented) {
              let pU = (0, HU.$b)(UU.timeToSampleTable);
              if ((0, HU.L)(pU), 1 === pU.sampleCount) {
                pU.sampleDelta = EU;
                const aU = UU.timeToSampleTable[UU.timeToSampleTable.length - 2];
                aU && aU.sampleDelta === EU && (aU.sampleCount++, UU.timeToSampleTable.pop(), pU = aU)
              } else pU.sampleDelta !== EU && (pU.sampleCount--, UU.timeToSampleTable.push(pU = {
                sampleCount: 1,
                sampleDelta: EU
              }));
              pU.sampleDelta === XU ? pU.sampleCount++ : UU.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: XU
              });
              const aU = (0, HU.$b)(UU.compositionTimeOffsetTable);
              (0, HU.L)(aU), aU.sampleCompositionTimeOffset === cU ? aU.sampleCount++ : UU.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: cU
              })
            }
          } else UU.lastTimescaleUnits = Ka(pU.decodeTimestamp, UU.timescale, !1), this.isFragmented || (UU.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: XU
          }), UU.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: cU
          }));
          UU.lastSample = pU
        }
        if (UU.timestampProcessingQueue.length = 0, (0, HU.L)(UU.lastSample), (0, HU.L)(null !== UU.lastTimescaleUnits), void 0 !== pU && 0 === UU.lastSample.timescaleUnitsToNextSample) {
          (0, HU.L)("key" === pU.type);
          const aU = Ka(pU.timestamp, UU.timescale, !1),
            EU = Math.round(aU - UU.lastTimescaleUnits);
          UU.lastSample.timescaleUnitsToNextSample = EU
        }
      }
      async registerSample(UU, pU) {
        "key" === pU.type && this.processTimestamps(UU, pU), UU.timestampProcessingQueue.push(pU), this.isFragmented ? (UU.sampleQueue.push(pU), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(UU, pU) : await this.addSampleToTrack(UU, pU)
      }
      async addSampleToTrack(UU, pU) {
        if (!this.isFragmented && (UU.samples.push(pU), "reserve" === this.fastStart)) {
          const pU = UU.track.metadata.maximumPacketCount;
          if ((0, HU.L)(void 0 !== pU), UU.samples.length > pU) throw new Error(`Track #${UU.track.id} has already reached the maximum packet count (${pU}). Either add less packets or increase the maximum packet count.`)
        }
        let aU = !1;
        if (UU.currentChunk) {
          UU.currentChunk.startTimestamp = Math.min(UU.currentChunk.startTimestamp, pU.timestamp);
          const EU = pU.timestamp - UU.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const cU = this.trackDatas.every((aU => {
              if (UU === aU) return "key" === pU.type;
              const EU = aU.sampleQueue[0];
              return EU ? "key" === EU.type : aU.closed
            }));
            EU >= this.minimumFragmentDuration && cU && pU.timestamp > this.maxWrittenTimestamp && (aU = !0, await this.finalizeFragment())
          } else aU = EU >= .5
        } else aU = !0;
        aU && (UU.currentChunk && await this.finalizeCurrentChunk(UU), UU.currentChunk = {
          startTimestamp: pU.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, HU.L)(UU.currentChunk), UU.currentChunk.samples.push(pU), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, pU.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, pU.timestamp + pU.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, pU.timestamp))
      }
      async finalizeCurrentChunk(UU) {
        if ((0, HU.L)(!this.isFragmented), (0, HU.L)(this.writer), !UU.currentChunk) return;
        UU.finalizedChunks.push(UU.currentChunk), this.finalizedChunks.push(UU.currentChunk);
        let pU = UU.currentChunk.samples.length;
        if ("audio" === UU.type && UU.info.requiresPcmTransformation && (pU = UU.currentChunk.samples.reduce(((pU, aU) => pU + Ka(aU.duration, UU.timescale)), 0)), 0 !== UU.compactlyCodedChunkTable.length && (0, HU.$b)(UU.compactlyCodedChunkTable).samplesPerChunk === pU || UU.compactlyCodedChunkTable.push({
            firstChunk: UU.finalizedChunks.length,
            samplesPerChunk: pU
          }), "in-memory" !== this.fastStart) {
          UU.currentChunk.offset = this.writer.getPos();
          for (const pU of UU.currentChunk.samples)(0, HU.L)(pU.data), this.writer.write(pU.data), pU.data = null;
          await this.writer.flush()
        } else UU.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, HU.L)(this.isFragmented), UU || this.allTracksAreKnown()) UU: for (;;) {
          let pU = null,
            aU = 1 / 0;
          for (const cU of this.trackDatas) {
            if (!UU && 0 === cU.sampleQueue.length && !cU.closed) break UU;
            cU.sampleQueue.length > 0 && cU.sampleQueue[0].timestamp < aU && (pU = cU, aU = cU.sampleQueue[0].timestamp)
          }
          if (!pU) break;
          const EU = pU.sampleQueue.shift();
          await this.addSampleToTrack(pU, EU)
        }
      }
      async finalizeFragment() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, HU.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const UU = this.initBoxWriter ?? this.boxWriter;
          (0, HU.L)(UU), this.formatOptions.onMoov && UU.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const pU = QU(this);
          if (UU.writeBox(pU), this.formatOptions.onMoov) {
            const {
              data: pU,
              start: aU
            } = UU.writer.stopTrackingWrites();
            this.formatOptions.onMoov(pU, aU)
          }
          if (this.isCmaf) {
            (0, HU.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new rU(this.writer);
            const UU = this.boxWriter.measureBox(iU()),
              pU = this.boxWriter.measureBox(jU(this, 0));
            this.segmentHeaderSize = UU + pU, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, HU.L)(this.writer), (0, HU.L)(this.boxWriter);
        const pU = this.trackDatas.filter((UU => UU.currentChunk));
        if (0 === pU.length) return void(UU && await this.writer.flush());
        const aU = this.nextFragmentNumber++,
          EU = Yp(aU, pU),
          cU = this.writer.getPos(),
          XU = cU + this.boxWriter.measureBox(EU);
        let dU = XU + 8,
          sU = 1 / 0;
        for (let nU = 0; nU < pU.length; nU++) {
          const UU = pU[nU];
          (0, HU.L)(UU.currentChunk), (0, HU.L)(null !== UU.startTimestampOffset), UU.currentChunk.offset = dU, UU.currentChunk.moofOffset = cU, UU.currentChunk.trafIndex = nU, UU.currentChunk.startTimestamp -= UU.startTimestampOffset;
          for (const pU of UU.currentChunk.samples) dU += pU.size, pU.timestamp -= UU.startTimestampOffset, pU.decodeTimestamp -= UU.startTimestampOffset;
          sU = Math.min(sU, UU.currentChunk.startTimestamp)
        }
        const hU = dU - XU,
          DU = hU >= 2 ** 32;
        if (DU)
          for (const HU of pU) HU.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const vU = Yp(aU, pU);
        if (this.boxWriter.writeBox(vU), this.formatOptions.onMoof) {
          const {
            data: UU,
            start: pU
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(UU, pU, sU)
        }(0, HU.L)(this.writer.getPos() === XU), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const AU = eU(DU);
        AU.size = hU, this.boxWriter.writeBox(AU), this.writer.seek(XU + (DU ? 16 : 8));
        for (const HU of pU)
          for (const UU of HU.currentChunk.samples) this.writer.write(UU.data), UU.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: UU,
            start: pU
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(UU, pU)
        }
        for (const HU of pU) HU.finalizedChunks.push(HU.currentChunk), this.finalizedChunks.push(HU.currentChunk), HU.currentChunk = null;
        UU && await this.writer.flush()
      }
      async registerSampleFastStartReserve(UU, pU) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(UU, pU)) : UU.sampleQueue.push(pU)
      }
      async createFastStartReserveMdat() {
        (0, HU.L)(this.writer), (0, HU.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const UU = QU(this),
          pU = this.boxWriter.measureBox(UU) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, HU.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + pU), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = eU(!0), this.boxWriter.writeBox(this.mdat);
        for (const aU of this.trackDatas) {
          for (const UU of aU.sampleQueue) await this.addSampleToTrack(aU, UU);
          aU.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, HU.L)("reserve" === this.fastStart);
        let UU = 0;
        for (const pU of this.trackDatas) {
          const aU = pU.track.metadata.maximumPacketCount;
          (0, HU.L)(void 0 !== aU), UU += 8 * Math.ceil(2 / 3 * aU), UU += 4 * aU, UU += 8 * Math.ceil(2 / 3 * aU), UU += 12 * Math.ceil(2 / 3 * aU), UU += 4 * aU, UU += 8 * aU
        }
        return UU
      }
      async onTrackClose(UU) {
        const pU = await this.mutex.acquire(),
          aU = this.trackDatas.find((pU => pU.track === UU));
        aU && (aU.closed = !0, "subtitle" === aU.type && "webvtt" === UU.source._codec && await this.processWebVTTCues(aU, 1 / 0), this.processTimestamps(aU)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), pU()
      }
      ensureOneEnabledTrack() {
        for (const UU of ["video", "audio", "subtitle"]) {
          const pU = this.trackDatas.filter((pU => pU.type === UU));
          if (0 === pU.length) continue;
          if (!pU.some((UU => !1 !== UU.track.metadata.disposition?.default))) {
            const UU = pU[0];
            UU.track.metadata.disposition = {
              ...UU.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, HU.L)(this.isFragmented);
        const UU = await this.mutex.acquire();
        try {
          for (const UU of this.trackDatas) "subtitle" === UU.type && "webvtt" === UU.track.source._codec && await this.processWebVTTCues(UU, 1 / 0), this.processTimestamps(UU);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          UU()
        }
      }
      async finalize() {
        const UU = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const aU of this.trackDatas) aU.closed = !0, "subtitle" === aU.type && "webvtt" === aU.track.source._codec && await this.processWebVTTCues(aU, 1 / 0), this.processTimestamps(aU);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const aU of this.trackDatas) {
            await this.finalizeCurrentChunk(aU);
            const UU = Va(aU);
            if (UU > 0) {
              let pU = 0;
              for (const UU of aU.samples) pU += UU.size;
              aU.avgBitrate = Math.round(8 * pU / UU)
            } else aU.avgBitrate = 0;
            let pU = 0,
              EU = 0,
              cU = 0;
            for (let XU = 0; XU < aU.samples.length; XU++) {
              const UU = aU.samples[XU];
              for (EU += UU.size; UU.decodeTimestamp - aU.samples[pU].decodeTimestamp >= 1;) EU -= aU.samples[pU].size, pU++;
              cU = Math.max(cU, EU)
            }
            if (aU.maxBitrate = 8 * cU, null !== aU.startTimestampOffset)
              for (let XU = 0; XU < aU.samples.length; XU++) {
                const UU = aU.samples[XU];
                UU.timestamp -= aU.startTimestampOffset, UU.decodeTimestamp -= aU.startTimestampOffset
              }
          }
        if ((0, HU.L)(this.writer), (0, HU.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let UU;
          this.mdat = eU(!1);
          for (let aU = 0; aU < 2; aU++) {
            const pU = QU(this),
              aU = this.boxWriter.measureBox(pU);
            UU = this.boxWriter.measureBox(this.mdat);
            let EU = this.writer.getPos() + aU + UU;
            for (const cU of this.finalizedChunks) {
              cU.offset = EU;
              for (const {
                  data: pU
                }
                of cU.samples)(0, HU.L)(pU), EU += pU.byteLength, UU += pU.byteLength
            }
            if (EU < 2 ** 32) break;
            UU >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const pU = QU(this);
          if (this.boxWriter.writeBox(pU), this.formatOptions.onMoov) {
            const {
              data: UU,
              start: pU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(UU, pU)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = UU, this.boxWriter.writeBox(this.mdat);
          for (const aU of this.finalizedChunks)
            for (const UU of aU.samples)(0, HU.L)(UU.data), this.writer.write(UU.data), UU.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: UU,
              start: pU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(UU, pU)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const UU = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(iU()), this.boxWriter.writeBox(jU(this, UU))
          } else {
            const UU = this.writer.getPos(),
              aU = (pU = this.trackDatas, LU("mfra", void 0, [...pU.map(ep), Qp()]));
            this.boxWriter.writeBox(aU);
            const EU = this.writer.getPos() - UU;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(EU)
          }
        else {
          (0, HU.L)(this.mdat);
          const UU = this.boxWriter.offsets.get(this.mdat);
          (0, HU.L)(void 0 !== UU);
          const pU = this.writer.getPos() - UU;
          if (this.mdat.size = pU, this.mdat.largeSize = pU >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: UU,
              start: pU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(UU, pU)
          }
          const aU = QU(this);
          if ("reserve" === this.fastStart) {
            (0, HU.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(aU);
            const UU = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: UU
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(aU);
          if (this.formatOptions.onMoov) {
            const {
              data: UU,
              start: pU
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(UU, pU)
          }
        }
        var pU;
        UU()
      }
    }
    class Ca {
      constructor(UU) {
        this.value = UU
      }
    }
    class ra {
      constructor(UU) {
        this.value = UU
      }
    }
    class Ta {
      constructor(UU) {
        this.value = UU
      }
    }
    class fa {
      constructor(UU) {
        this.value = UU
      }
    }
    var Wa;
    ! function(UU) {
      UU[UU.EBML = 440786851] = "EBML", UU[UU.EBMLVersion = 17030] = "EBMLVersion", UU[UU.EBMLReadVersion = 17143] = "EBMLReadVersion", UU[UU.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", UU[UU.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", UU[UU.DocType = 17026] = "DocType", UU[UU.DocTypeVersion = 17031] = "DocTypeVersion", UU[UU.DocTypeReadVersion = 17029] = "DocTypeReadVersion", UU[UU.Void = 236] = "Void", UU[UU.Segment = 408125543] = "Segment", UU[UU.SeekHead = 290298740] = "SeekHead", UU[UU.Seek = 19899] = "Seek", UU[UU.SeekID = 21419] = "SeekID", UU[UU.SeekPosition = 21420] = "SeekPosition", UU[UU.Duration = 17545] = "Duration", UU[UU.Info = 357149030] = "Info", UU[UU.TimestampScale = 2807729] = "TimestampScale", UU[UU.MuxingApp = 19840] = "MuxingApp", UU[UU.WritingApp = 22337] = "WritingApp", UU[UU.Tracks = 374648427] = "Tracks", UU[UU.TrackEntry = 174] = "TrackEntry", UU[UU.TrackNumber = 215] = "TrackNumber", UU[UU.TrackUID = 29637] = "TrackUID", UU[UU.TrackType = 131] = "TrackType", UU[UU.FlagEnabled = 185] = "FlagEnabled", UU[UU.FlagDefault = 136] = "FlagDefault", UU[UU.FlagForced = 21930] = "FlagForced", UU[UU.FlagOriginal = 21934] = "FlagOriginal", UU[UU.FlagHearingImpaired = 21931] = "FlagHearingImpaired", UU[UU.FlagVisualImpaired = 21932] = "FlagVisualImpaired", UU[UU.FlagCommentary = 21935] = "FlagCommentary", UU[UU.FlagLacing = 156] = "FlagLacing", UU[UU.Name = 21358] = "Name", UU[UU.Language = 2274716] = "Language", UU[UU.LanguageBCP47 = 2274717] = "LanguageBCP47", UU[UU.CodecID = 134] = "CodecID", UU[UU.CodecPrivate = 25506] = "CodecPrivate", UU[UU.CodecDelay = 22186] = "CodecDelay", UU[UU.SeekPreRoll = 22203] = "SeekPreRoll", UU[UU.DefaultDuration = 2352003] = "DefaultDuration", UU[UU.Video = 224] = "Video", UU[UU.PixelWidth = 176] = "PixelWidth", UU[UU.PixelHeight = 186] = "PixelHeight", UU[UU.DisplayWidth = 21680] = "DisplayWidth", UU[UU.DisplayHeight = 21690] = "DisplayHeight", UU[UU.DisplayUnit = 21682] = "DisplayUnit", UU[UU.AlphaMode = 21440] = "AlphaMode", UU[UU.Audio = 225] = "Audio", UU[UU.SamplingFrequency = 181] = "SamplingFrequency", UU[UU.Channels = 159] = "Channels", UU[UU.BitDepth = 25188] = "BitDepth", UU[UU.SimpleBlock = 163] = "SimpleBlock", UU[UU.BlockGroup = 160] = "BlockGroup", UU[UU.Block = 161] = "Block", UU[UU.BlockAdditions = 30113] = "BlockAdditions", UU[UU.BlockMore = 166] = "BlockMore", UU[UU.BlockAdditional = 165] = "BlockAdditional", UU[UU.BlockAddID = 238] = "BlockAddID", UU[UU.BlockDuration = 155] = "BlockDuration", UU[UU.ReferenceBlock = 251] = "ReferenceBlock", UU[UU.Cluster = 524531317] = "Cluster", UU[UU.Timestamp = 231] = "Timestamp", UU[UU.Cues = 475249515] = "Cues", UU[UU.CuePoint = 187] = "CuePoint", UU[UU.CueTime = 179] = "CueTime", UU[UU.CueTrackPositions = 183] = "CueTrackPositions", UU[UU.CueTrack = 247] = "CueTrack", UU[UU.CueClusterPosition = 241] = "CueClusterPosition", UU[UU.Colour = 21936] = "Colour", UU[UU.MatrixCoefficients = 21937] = "MatrixCoefficients", UU[UU.TransferCharacteristics = 21946] = "TransferCharacteristics", UU[UU.Primaries = 21947] = "Primaries", UU[UU.Range = 21945] = "Range", UU[UU.Projection = 30320] = "Projection", UU[UU.ProjectionType = 30321] = "ProjectionType", UU[UU.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", UU[UU.ProjectionPosePitch = 30324] = "ProjectionPosePitch", UU[UU.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", UU[UU.Attachments = 423732329] = "Attachments", UU[UU.AttachedFile = 24999] = "AttachedFile", UU[UU.FileDescription = 18046] = "FileDescription", UU[UU.FileName = 18030] = "FileName", UU[UU.FileMediaType = 18016] = "FileMediaType", UU[UU.FileData = 18012] = "FileData", UU[UU.FileUID = 18094] = "FileUID", UU[UU.Chapters = 272869232] = "Chapters", UU[UU.Tags = 307544935] = "Tags", UU[UU.Tag = 29555] = "Tag", UU[UU.Targets = 25536] = "Targets", UU[UU.TargetTypeValue = 26826] = "TargetTypeValue", UU[UU.TargetType = 25546] = "TargetType", UU[UU.TagTrackUID = 25541] = "TagTrackUID", UU[UU.TagEditionUID = 25545] = "TagEditionUID", UU[UU.TagChapterUID = 25540] = "TagChapterUID", UU[UU.TagAttachmentUID = 25542] = "TagAttachmentUID", UU[UU.SimpleTag = 26568] = "SimpleTag", UU[UU.TagName = 17827] = "TagName", UU[UU.TagLanguage = 17530] = "TagLanguage", UU[UU.TagString = 17543] = "TagString", UU[UU.TagBinary = 17541] = "TagBinary", UU[UU.ContentEncodings = 28032] = "ContentEncodings", UU[UU.ContentEncoding = 25152] = "ContentEncoding", UU[UU.ContentEncodingOrder = 20529] = "ContentEncodingOrder", UU[UU.ContentEncodingScope = 20530] = "ContentEncodingScope", UU[UU.ContentCompression = 20532] = "ContentCompression", UU[UU.ContentCompAlgo = 16980] = "ContentCompAlgo", UU[UU.ContentCompSettings = 16981] = "ContentCompSettings", UU[UU.ContentEncryption = 20533] = "ContentEncryption"
    }(Wa || (Wa = {}));
    Wa.EBML, Wa.Segment, Wa.SeekHead, Wa.Info, Wa.Cluster, Wa.Tracks, Wa.Cues, Wa.Attachments, Wa.Chapters, Wa.Tags;
    const qa = UU => UU < 256 ? 1 : UU < 65536 ? 2 : UU < 1 << 24 ? 3 : UU < 2 ** 32 ? 4 : UU < 2 ** 40 ? 5 : 6,
      la = UU => UU < 256n ? 1 : UU < 65536n ? 2 : UU < 1n << 24n ? 3 : UU < 1n << 32n ? 4 : UU < 1n << 40n ? 5 : UU < 1n << 48n ? 6 : UU < 1n << 56n ? 7 : 8,
      Ra = UU => UU >= -64 && UU < 64 ? 1 : UU >= -8192 && UU < 8192 ? 2 : UU >= -1048576 && UU < 1 << 20 ? 3 : UU >= -(1 << 27) && UU < 1 << 27 ? 4 : UU >= -(2 ** 34) && UU < 2 ** 34 ? 5 : 6,
      Fa = UU => {
        if (UU < 127) return 1;
        if (UU < 16383) return 2;
        if (UU < 2097151) return 3;
        if (UU < 268435455) return 4;
        if (UU < 2 ** 35 - 1) return 5;
        if (UU < 2 ** 42 - 1) return 6;
        throw new Error("EBML varint size not supported " + UU)
      };
    class Pa {
      constructor(UU) {
        this.writer = UU, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(UU) {
        this.helperView.setUint8(0, UU), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(UU) {
        this.helperView.setFloat32(0, UU, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(UU) {
        this.helperView.setFloat64(0, UU, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qa(UU),
          aU = 0;
        switch (pU) {
          case 6:
            this.helperView.setUint8(aU++, UU / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(aU++, UU / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(aU++, UU >> 24);
          case 3:
            this.helperView.setUint8(aU++, UU >> 16);
          case 2:
            this.helperView.setUint8(aU++, UU >> 8);
          case 1:
            this.helperView.setUint8(aU++, UU);
            break;
          default:
            throw new Error("Bad unsigned int size " + pU)
        }
        this.writer.write(this.helper.subarray(0, aU))
      }
      writeUnsignedBigInt(UU) {
        let pU = 0;
        for (let aU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : la(UU)) - 1; aU >= 0; aU--) this.helperView.setUint8(pU++, Number(UU >> BigInt(8 * aU) & 0xffn));
        this.writer.write(this.helper.subarray(0, pU))
      }
      writeSignedInt(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ra(UU);
        UU < 0 && (UU += 2 ** (8 * pU)), this.writeUnsignedInt(UU, pU)
      }
      writeVarInt(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fa(UU),
          aU = 0;
        switch (pU) {
          case 1:
            this.helperView.setUint8(aU++, 128 | UU);
            break;
          case 2:
            this.helperView.setUint8(aU++, 64 | UU >> 8), this.helperView.setUint8(aU++, UU);
            break;
          case 3:
            this.helperView.setUint8(aU++, 32 | UU >> 16), this.helperView.setUint8(aU++, UU >> 8), this.helperView.setUint8(aU++, UU);
            break;
          case 4:
            this.helperView.setUint8(aU++, 16 | UU >> 24), this.helperView.setUint8(aU++, UU >> 16), this.helperView.setUint8(aU++, UU >> 8), this.helperView.setUint8(aU++, UU);
            break;
          case 5:
            this.helperView.setUint8(aU++, 8 | UU / 2 ** 32 & 7), this.helperView.setUint8(aU++, UU >> 24), this.helperView.setUint8(aU++, UU >> 16), this.helperView.setUint8(aU++, UU >> 8), this.helperView.setUint8(aU++, UU);
            break;
          case 6:
            this.helperView.setUint8(aU++, 4 | UU / 2 ** 40 & 3), this.helperView.setUint8(aU++, UU / 2 ** 32 | 0), this.helperView.setUint8(aU++, UU >> 24), this.helperView.setUint8(aU++, UU >> 16), this.helperView.setUint8(aU++, UU >> 8), this.helperView.setUint8(aU++, UU);
            break;
          default:
            throw new Error("Bad EBML varint size " + pU)
        }
        this.writer.write(this.helper.subarray(0, aU))
      }
      writeAsciiString(UU) {
        this.writer.write(new Uint8Array(UU.split("").map((UU => UU.charCodeAt(0)))))
      }
      writeEBML(UU) {
        if (null !== UU)
          if (UU instanceof Uint8Array) this.writer.write(UU);
          else if (Array.isArray(UU))
          for (const pU of UU) this.writeEBML(pU);
        else if (this.offsets.set(UU, this.writer.getPos()), this.writeUnsignedInt(UU.id), Array.isArray(UU.data)) {
          const pU = this.writer.getPos(),
            aU = -1 === UU.size ? 1 : UU.size ?? 4; - 1 === UU.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + aU);
          const EU = this.writer.getPos();
          if (this.dataOffsets.set(UU, EU), this.writeEBML(UU.data), -1 !== UU.size) {
            const UU = this.writer.getPos() - EU,
              cU = this.writer.getPos();
            this.writer.seek(pU), this.writeVarInt(UU, aU), this.writer.seek(cU)
          }
        } else if ("number" === typeof UU.data) {
          const pU = UU.size ?? qa(UU.data);
          this.writeVarInt(pU), this.writeUnsignedInt(UU.data, pU)
        } else if ("bigint" === typeof UU.data) {
          const pU = UU.size ?? la(UU.data);
          this.writeVarInt(pU), this.writeUnsignedBigInt(UU.data, pU)
        } else if ("string" === typeof UU.data) this.writeVarInt(UU.data.length), this.writeAsciiString(UU.data);
        else if (UU.data instanceof Uint8Array) this.writeVarInt(UU.data.byteLength, UU.size), this.writer.write(UU.data);
        else if (UU.data instanceof Ca) this.writeVarInt(4), this.writeFloat32(UU.data.value);
        else if (UU.data instanceof ra) this.writeVarInt(8), this.writeFloat64(UU.data.value);
        else if (UU.data instanceof Ta) {
          const pU = UU.size ?? Ra(UU.data.value);
          this.writeVarInt(pU), this.writeSignedInt(UU.data.value, pU)
        } else if (UU.data instanceof fa) {
          const pU = HU.Uc.encode(UU.data.value);
          this.writeVarInt(pU.length), this.writer.write(pU)
        } else(0, HU.I)(UU.data)
      }
    }
    const Ia = {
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
    const Za = UU => {
        let pU = (UU.hasVideo ? "video/" : UU.hasAudio ? "audio/" : "application/") + (UU.isWebM ? "webm" : "x-matroska");
        if (UU.codecStrings.length > 0) {
          pU += `; codecs="${[...new Set(UU.codecStrings.filter(Boolean))].join(", ")}"`
        }
        return pU
      },
      xa = {
        video: 1,
        audio: 2,
        subtitle: 17
      };
    class za extends MU {
      constructor(UU, pU) {
        super(UU), this.trackDatas = [], this.allTracksKnown = (0, HU.rc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = pU
      }
      async start() {
        const UU = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Pa(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const pU of this.output.tracks) pU.isVideoTrack() && pU.metadata.decoderConfig ? this.getVideoTrackData(pU, pU.metadata.primingPacket ?? null, {
          decoderConfig: pU.metadata.decoderConfig
        }) : pU.isAudioTrack() && pU.metadata.decoderConfig && this.getAudioTrackData(pU, pU.metadata.primingPacket ?? null, {
          decoderConfig: pU.metadata.decoderConfig
        });
        UU()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const UU = {
          id: Wa.EBML,
          data: [{
            id: Wa.EBMLVersion,
            data: 1
          }, {
            id: Wa.EBMLReadVersion,
            data: 1
          }, {
            id: Wa.EBMLMaxIDLength,
            data: 4
          }, {
            id: Wa.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Wa.DocType,
            data: this.format instanceof ta ? "webm" : "matroska"
          }, {
            id: Wa.DocTypeVersion,
            data: 4
          }, {
            id: Wa.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(UU), this.format._options.onEbmlHeader) {
          const {
            data: UU,
            start: pU
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(UU, pU)
        }
      }
      maybeCreateSeekHead(UU) {
        if (this.format._options.appendOnly) return;
        const pU = new Uint8Array([28, 83, 187, 107]),
          aU = new Uint8Array([21, 73, 169, 102]),
          EU = new Uint8Array([22, 84, 174, 107]),
          cU = new Uint8Array([25, 65, 164, 105]),
          XU = new Uint8Array([18, 84, 195, 103]),
          dU = {
            id: Wa.SeekHead,
            data: [{
              id: Wa.Seek,
              data: [{
                id: Wa.SeekID,
                data: aU
              }, {
                id: Wa.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Wa.Seek,
              data: [{
                id: Wa.SeekID,
                data: EU
              }, {
                id: Wa.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Wa.Seek,
              data: [{
                id: Wa.SeekID,
                data: cU
              }, {
                id: Wa.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Wa.Seek,
              data: [{
                id: Wa.SeekID,
                data: XU
              }, {
                id: Wa.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Wa.Seek,
              data: [{
                id: Wa.SeekID,
                data: pU
              }, {
                id: Wa.SeekPosition,
                size: 5,
                data: UU ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = dU
      }
      createSegmentInfo() {
        const UU = {
          id: Wa.Duration,
          data: new ra(0)
        };
        this.segmentDuration = UU;
        const pU = {
          id: Wa.Info,
          data: [{
            id: Wa.TimestampScale,
            data: 1e6
          }, {
            id: Wa.MuxingApp,
            data: CU.d
          }, {
            id: Wa.WritingApp,
            data: CU.d
          }, this.format._options.appendOnly ? null : UU]
        };
        this.segmentInfo = pU
      }
      createTracks() {
        const UU = {
          id: Wa.Tracks,
          data: []
        };
        this.tracksElement = UU;
        for (const pU of this.trackDatas) {
          let aU = Ia[pU.track.source._codec];
          (0, HU.L)(aU), "audio" === pU.type && "dts" === pU.track.source._codec && ("dtse" === pU.info.decoderConfig.codec ? aU = "A_DTS/EXPRESS" : "dtsl" === pU.info.decoderConfig.codec && (aU = "A_DTS/LOSSLESS"));
          let EU = 0;
          if ("audio" === pU.type && "opus" === pU.track.source._codec) {
            EU = 8e7;
            const UU = pU.info.decoderConfig.description;
            if (UU) {
              const pU = (0, HU._c)(UU),
                aU = (0, KU.ib)(pU);
              EU = Math.round(aU.preSkip / cU.q * 1e9)
            }
          }
          UU.data.push({
            id: Wa.TrackEntry,
            data: [{
              id: Wa.TrackNumber,
              data: pU.track.id
            }, {
              id: Wa.TrackUID,
              data: pU.track.id
            }, {
              id: Wa.TrackType,
              data: xa[pU.type]
            }, !1 === pU.track.metadata.disposition?.default ? {
              id: Wa.FlagDefault,
              data: 0
            } : null, pU.track.metadata.disposition?.forced ? {
              id: Wa.FlagForced,
              data: 1
            } : null, pU.track.metadata.disposition?.hearingImpaired ? {
              id: Wa.FlagHearingImpaired,
              data: 1
            } : null, pU.track.metadata.disposition?.visuallyImpaired ? {
              id: Wa.FlagVisualImpaired,
              data: 1
            } : null, pU.track.metadata.disposition?.original ? {
              id: Wa.FlagOriginal,
              data: 1
            } : null, pU.track.metadata.disposition?.commentary ? {
              id: Wa.FlagCommentary,
              data: 1
            } : null, {
              id: Wa.FlagLacing,
              data: 0
            }, {
              id: Wa.Language,
              data: pU.track.metadata.languageCode ?? HU.A
            }, {
              id: Wa.CodecID,
              data: aU
            }, pU.codecPrivate ? {
              id: Wa.CodecPrivate,
              data: (0, HU._c)(pU.codecPrivate)
            } : null, EU > 0 ? {
              id: Wa.SeekPreRoll,
              data: EU
            } : null, void 0 !== pU.track.metadata.name ? {
              id: Wa.Name,
              data: new fa(pU.track.metadata.name)
            } : null, "video" === pU.type ? this.videoSpecificTrackInfo(pU) : null, "audio" === pU.type ? this.audioSpecificTrackInfo(pU) : null, "subtitle" === pU.type ? this.subtitleSpecificTrackInfo(pU) : null]
          })
        }
      }
      videoSpecificTrackInfo(UU) {
        const {
          frameRate: pU,
          transformationMatrix: aU
        } = UU.track.metadata, EU = [pU ? {
          id: Wa.DefaultDuration,
          data: 1e9 / pU
        } : null];
        let cU, XU, dU;
        if (aU) {
          cU = (0, HU.jb)(aU);
          const UU = (0, HU.jc)((0, HU.yc)(-cU), aU);
          XU = Math.sign(UU[0]), dU = Math.sign(UU[4]), -1 === dU && (dU = 1, XU = -XU, cU = (0, HU.kc)(cU + 180))
        } else cU = UU.track.metadata.rotation ?? 0, XU = UU.track.metadata.flip ? -1 : 1, dU = 1;
        const sU = cU ? (0, HU.kc)(-1 === XU ? cU : -cU) : 0,
          hU = Math.round(Math.acos(XU) * HU.t),
          DU = Math.round(Math.acos(dU) * HU.t),
          vU = !!UU.info.aspectRatio && UU.info.aspectRatio.num * UU.info.height !== UU.info.aspectRatio.den * UU.info.width,
          AU = UU.info.decoderConfig.colorSpace,
          nU = {
            id: Wa.Video,
            data: [{
              id: Wa.PixelWidth,
              data: UU.info.width
            }, {
              id: Wa.PixelHeight,
              data: UU.info.height
            }, vU ? {
              id: Wa.DisplayWidth,
              data: UU.info.aspectRatio.num
            } : null, vU ? {
              id: Wa.DisplayHeight,
              data: UU.info.aspectRatio.den
            } : null, vU ? {
              id: Wa.DisplayUnit,
              data: 3
            } : null, UU.info.alphaMode ? {
              id: Wa.AlphaMode,
              data: 1
            } : null, (0, HU.eb)(AU) ? null : {
              id: Wa.Colour,
              data: [{
                id: Wa.MatrixCoefficients,
                data: null != AU?.matrix ? HU.q[AU.matrix] : 2
              }, {
                id: Wa.TransferCharacteristics,
                data: null != AU?.transfer ? HU.x[AU.transfer] : 2
              }, {
                id: Wa.Primaries,
                data: null != AU?.primaries ? HU.h[AU.primaries] : 2
              }, {
                id: Wa.Range,
                data: null != AU?.fullRange ? AU.fullRange ? 2 : 1 : 0
              }]
            }, sU || hU || DU ? {
              id: Wa.Projection,
              data: [{
                id: Wa.ProjectionType,
                data: 0
              }, hU ? {
                id: Wa.ProjectionPoseYaw,
                data: new Ca(hU)
              } : null, DU ? {
                id: Wa.ProjectionPosePitch,
                data: new Ca(DU)
              } : null, sU ? {
                id: Wa.ProjectionPoseRoll,
                data: new Ca((sU + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return EU.push(nU), EU
      }
      audioSpecificTrackInfo(UU) {
        const pU = cU.r.includes(UU.track.source._codec) ? (0, cU.U)(UU.track.source._codec) : null;
        return [{
          id: Wa.Audio,
          data: [{
            id: Wa.SamplingFrequency,
            data: new Ca(UU.info.sampleRate)
          }, {
            id: Wa.Channels,
            data: UU.info.numberOfChannels
          }, pU ? {
            id: Wa.BitDepth,
            data: 8 * pU.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(UU) {
        return []
      }
      maybeCreateTags() {
        const UU = [],
          pU = (pU, aU) => {
            UU.push({
              id: Wa.SimpleTag,
              data: [{
                id: Wa.TagName,
                data: new fa(pU)
              }, "string" === typeof aU ? {
                id: Wa.TagString,
                data: new fa(aU)
              } : {
                id: Wa.TagBinary,
                data: aU
              }]
            })
          },
          aU = this.output._metadataTags,
          EU = new Set;
        for (const {
            key: cU,
            value: XU
          }
          of(0, HU._b)(aU)) switch (cU) {
          case "title":
            pU("TITLE", XU), EU.add("TITLE");
            break;
          case "description":
            pU("DESCRIPTION", XU), EU.add("DESCRIPTION");
            break;
          case "artist":
            pU("ARTIST", XU), EU.add("ARTIST");
            break;
          case "album":
            pU("ALBUM", XU), EU.add("ALBUM");
            break;
          case "albumArtist":
            pU("ALBUM_ARTIST", XU), EU.add("ALBUM_ARTIST");
            break;
          case "genre":
            pU("GENRE", XU), EU.add("GENRE");
            break;
          case "beatsPerMinute":
            pU("BPM", XU.toString()), EU.add("BPM");
            break;
          case "comment":
            pU("COMMENT", XU), EU.add("COMMENT");
            break;
          case "lyrics":
            pU("LYRICS", XU), EU.add("LYRICS");
            break;
          case "date":
            pU("DATE", XU.toISOString().slice(0, 10)), EU.add("DATE");
            break;
          case "trackNumber":
            pU("PART_NUMBER", void 0 !== aU.tracksTotal ? `${XU}/${aU.tracksTotal}` : XU.toString()), EU.add("PART_NUMBER");
            break;
          case "discNumber":
            pU("DISC", void 0 !== aU.discsTotal ? `${XU}/${aU.discsTotal}` : XU.toString()), EU.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, HU.I)(cU)
        }
        if (aU.raw)
          for (const cU in aU.raw) {
            const UU = aU.raw[cU];
            null == UU || EU.has(cU) || ("string" === typeof UU || UU instanceof Uint8Array) && pU(cU, UU)
          }
        0 !== UU.length && (this.tagsElement = {
          id: Wa.Tags,
          data: [{
            id: Wa.Tag,
            data: [{
              id: Wa.Targets,
              data: [{
                id: Wa.TargetTypeValue,
                data: 50
              }, {
                id: Wa.TargetType,
                data: "MOVIE"
              }]
            }, ...UU]
          }]
        })
      }
      maybeCreateAttachments() {
        const UU = this.output._metadataTags,
          pU = [],
          aU = new Set,
          EU = UU.images ?? [];
        for (const cU of EU) {
          let UU, EU = cU.name;
          if (void 0 === EU) {
            EU = ("coverFront" === cU.kind ? "cover" : "coverBack" === cU.kind ? "back" : "image") + ((0, HU.tb)(cU.mimeType) ?? "")
          }
          for (;;) {
            UU = 0n;
            for (let pU = 0; pU < 8; pU++) UU <<= 8n, UU |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== UU && !aU.has(UU)) break
          }
          aU.add(UU), pU.push({
            id: Wa.AttachedFile,
            data: [void 0 !== cU.description ? {
              id: Wa.FileDescription,
              data: new fa(cU.description)
            } : null, {
              id: Wa.FileName,
              data: new fa(EU)
            }, {
              id: Wa.FileMediaType,
              data: cU.mimeType
            }, {
              id: Wa.FileData,
              data: cU.data
            }, {
              id: Wa.FileUID,
              data: UU
            }]
          })
        }
        for (const [cU, XU] of Object.entries(UU.raw ?? {})) {
          if (!(XU instanceof nU.c)) continue;
          /^\d+$/.test(cU) && (EU.find((UU => UU.mimeType === XU.mimeType && (0, HU.$c)(UU.data, XU.data))) || pU.push({
            id: Wa.AttachedFile,
            data: [void 0 !== XU.description ? {
              id: Wa.FileDescription,
              data: new fa(XU.description)
            } : null, {
              id: Wa.FileName,
              data: new fa(XU.name ?? "")
            }, {
              id: Wa.FileMediaType,
              data: XU.mimeType ?? ""
            }, {
              id: Wa.FileData,
              data: XU.data
            }, {
              id: Wa.FileUID,
              data: BigInt(cU)
            }]
          }))
        }
        0 !== pU.length && (this.attachmentsElement = {
          id: Wa.Attachments,
          data: pU
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const UU = {
          id: Wa.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = UU, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(UU), this.format._options.onSegmentHeader) {
          const {
            data: UU,
            start: pU
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(UU, pU)
        }
      }
      createCues() {
        this.cues = {
          id: Wa.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, HU.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const UU of this.output.tracks)
          if (!UU.source._closed && !this.trackDatas.some((pU => pU.track === UU))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const UU = this.trackDatas.map((UU => {
          if ("video" === UU.type) return UU.info.decoderConfig.codec;
          if ("audio" === UU.type) return UU.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [UU.track.source._codec]
        }));
        return Za({
          isWebM: this.format instanceof ta,
          hasVideo: this.trackDatas.some((UU => "video" === UU.type)),
          hasAudio: this.trackDatas.some((UU => "audio" === UU.type)),
          codecStrings: UU
        })
      }
      getVideoTrackData(UU, pU, aU) {
        const EU = this.trackDatas.find((pU => pU.track === UU));
        if (EU) return EU;
        (0, cU.$)(aU, UU.source._codec), (0, HU.L)(aU), (0, HU.L)(aU.decoderConfig), (0, HU.L)(void 0 !== aU.decoderConfig.codedWidth), (0, HU.L)(void 0 !== aU.decoderConfig.codedHeight);
        const XU = aU.decoderConfig.displayAspectWidth,
          dU = aU.decoderConfig.displayAspectHeight,
          sU = void 0 === XU || void 0 === dU ? null : (0, HU.Oc)({
            num: XU,
            den: dU
          }),
          hU = {
            track: UU,
            type: "video",
            info: {
              width: aU.decoderConfig.codedWidth,
              height: aU.decoderConfig.codedHeight,
              aspectRatio: sU,
              decoderConfig: aU.decoderConfig,
              alphaMode: UU.metadata.canBeTransparent || (pU ? !!pU.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: aU.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === UU.source._codec ? hU.codecPrivate = new Uint8Array((0, cU.M)(hU.info.decoderConfig.codec)) : "av1" === UU.source._codec ? hU.codecPrivate = new Uint8Array((0, cU.I)(hU.info.decoderConfig.codec)) : "prores" === UU.source._codec && (hU.codecPrivate = HU.Uc.encode(aU.decoderConfig.codec)), this.trackDatas.push(hU), this.trackDatas.sort(((UU, pU) => UU.track.id - pU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), hU
      }
      getAudioTrackData(UU, pU, aU) {
        const XU = this.trackDatas.find((pU => pU.track === UU));
        if (XU) return XU;
        (0, cU.V)(aU, UU.source._codec), (0, HU.L)(aU), (0, HU.L)(aU.decoderConfig);
        const dU = {
          ...aU.decoderConfig
        };
        let hU = !1;
        if ("aac" === UU.source._codec && !dU.description) {
          if (!pU) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const UU = va(sU.tempFromBytes(pU.data));
          if (!UU) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const aU = EU.e[UU.samplingFrequencyIndex],
            cU = EU.c[UU.channelConfiguration];
          if (void 0 === aU || void 0 === cU) throw new Error("Invalid ADTS frame header.");
          dU.description = (0, EU.f)({
            objectType: UU.objectType,
            outputSampleRate: aU,
            outputNumberOfChannels: cU
          }), hU = !0
        }
        const DU = {
          track: UU,
          type: "audio",
          info: {
            numberOfChannels: aU.decoderConfig.numberOfChannels,
            sampleRate: aU.decoderConfig.sampleRate,
            decoderConfig: dU,
            requiresAdtsStripping: hU
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: dU.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(DU), this.trackDatas.sort(((UU, pU) => UU.track.id - pU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), DU
      }
      getSubtitleTrackData(UU, pU) {
        const aU = this.trackDatas.find((pU => pU.track === UU));
        if (aU) return aU;
        (0, cU.Z)(pU), (0, HU.L)(pU), (0, HU.L)(pU.config);
        const EU = {
          track: UU,
          type: "subtitle",
          info: {
            config: pU.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: HU.Uc.encode(pU.config.description),
          closed: !1
        };
        return this.trackDatas.push(EU), this.trackDatas.sort(((UU, pU) => UU.track.id - pU.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), EU
      }
      async addEncodedVideoPacket(UU, pU, aU) {
        const EU = await this.mutex.acquire();
        try {
          const EU = this.getVideoTrackData(UU, pU, aU);
          EU.info.alphaMode ??= !!pU.sideData.alpha;
          let cU = pU.data;
          if ("prores" === UU.source._codec) {
            if (cU.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            cU = cU.subarray(8)
          }
          const XU = "key" === pU.type;
          this.validateTimestamp(EU.track, pU.timestamp, XU);
          let dU = pU.timestamp,
            sU = pU.duration;
          void 0 !== UU.metadata.frameRate && (dU = (0, HU.zc)(dU, UU.metadata.frameRate), sU = (0, HU.zc)(sU, UU.metadata.frameRate));
          const hU = EU.info.alphaMode ? pU.sideData.alpha ?? null : null,
            DU = this.createInternalChunk(cU, dU, sU, pU.type, hU);
          "vp9" === UU.source._codec && this.fixVP9ColorSpace(EU, DU), EU.chunkQueue.push(DU), await this.interleaveChunks()
        } finally {
          EU()
        }
      }
      async addEncodedAudioPacket(UU, pU, aU) {
        const EU = await this.mutex.acquire();
        try {
          const EU = this.getAudioTrackData(UU, pU, aU);
          let cU = pU.data;
          if (EU.info.requiresAdtsStripping) {
            const UU = va(sU.tempFromBytes(cU));
            if (!UU) throw new Error("Expected ADTS frame, didn't get one.");
            const pU = null === UU.crcCheck ? 7 : 9;
            cU = cU.subarray(pU)
          }
          const XU = "key" === pU.type;
          this.validateTimestamp(EU.track, pU.timestamp, XU);
          const dU = this.createInternalChunk(cU, pU.timestamp, pU.duration, pU.type);
          EU.chunkQueue.push(dU), await this.interleaveChunks()
        } finally {
          EU()
        }
      }
      async addSubtitleCue(UU, pU, aU) {
        const EU = await this.mutex.acquire();
        try {
          const EU = this.getSubtitleTrackData(UU, aU);
          this.validateTimestamp(EU.track, pU.timestamp, !0);
          let cU = pU.text;
          const XU = Math.round(1e3 * pU.timestamp);
          bU.e.lastIndex = 0, cU = cU.replace(bU.e, (UU => {
            const pU = (0, bU.i)(UU.slice(1, -1)) - XU;
            return `<${(0,bU.d)(pU)}>`
          }));
          const dU = HU.Uc.encode(cU),
            sU = `${pU.settings??""}\n${pU.identifier??""}\n${pU.notes??""}`,
            hU = this.createInternalChunk(dU, pU.timestamp, pU.duration, "key", sU.trim() ? HU.Uc.encode(sU) : null);
          EU.chunkQueue.push(hU), await this.interleaveChunks()
        } finally {
          EU()
        }
      }
      async interleaveChunks() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (UU || this.allTracksAreKnown()) {
          UU: for (;;) {
            let pU = null,
              aU = 1 / 0;
            for (const cU of this.trackDatas) {
              if (!UU && 0 === cU.chunkQueue.length && !cU.closed) break UU;
              cU.chunkQueue.length > 0 && cU.chunkQueue[0].timestamp < aU && (pU = cU, aU = cU.chunkQueue[0].timestamp)
            }
            if (!pU) break;
            const EU = pU.chunkQueue.shift();
            this.writeBlock(pU, EU)
          }
          UU || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(UU, pU) {
        if ("key" !== pU.type) return;
        if (!UU.info.decoderConfig.colorSpace || !UU.info.decoderConfig.colorSpace.matrix) return;
        const aU = new VU.c(pU.data);
        aU.skipBits(2);
        const EU = aU.readBits(1),
          cU = (aU.readBits(1) << 1) + EU;
        3 === cU && aU.skipBits(1);
        if (aU.readBits(1)) return;
        if (0 !== aU.readBits(1)) return;
        aU.skipBits(2);
        if (4817730 !== aU.readBits(24)) return;
        cU >= 2 && aU.skipBits(1);
        const XU = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [UU.info.decoderConfig.colorSpace.matrix];
        (0, HU.kd)(pU.data, aU.pos, aU.pos + 3, XU)
      }
      createInternalChunk(UU, pU, aU, EU) {
        return {
          data: UU,
          type: EU,
          timestamp: pU,
          duration: aU,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(UU, pU) {
        this.segment || this.createSegment();
        const aU = Math.round(1e3 * pU.timestamp),
          EU = this.trackDatas.every((aU => {
            if (UU === aU) return "key" === pU.type;
            const EU = aU.chunkQueue[0];
            return EU ? "key" === EU.type : aU.closed
          }));
        let cU = !1;
        if (this.currentCluster) {
          (0, HU.L)(null !== this.currentClusterStartMsTimestamp), (0, HU.L)(null !== this.currentClusterMaxMsTimestamp);
          const UU = aU - this.currentClusterStartMsTimestamp;
          cU = EU && aU > this.currentClusterMaxMsTimestamp && UU >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || UU > 32767
        } else cU = !0;
        cU && this.createNewCluster(aU);
        const XU = aU - this.currentClusterStartMsTimestamp;
        if (XU < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const UU = this.format instanceof ta ? "WebM" : "Matroska";
            dU.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${UU}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const sU = new Uint8Array(4),
          hU = new DataView(sU.buffer);
        hU.setUint8(0, 128 | UU.track.id), hU.setInt16(1, XU, !1);
        const DU = Math.round(1e3 * pU.duration);
        if (!!pU.additions || "subtitle" === UU.type) {
          const EU = {
            id: Wa.BlockGroup,
            data: [{
              id: Wa.Block,
              data: [sU, pU.data]
            }, "delta" === pU.type ? {
              id: Wa.ReferenceBlock,
              data: new Ta(UU.lastWrittenMsTimestamp - aU)
            } : null, pU.additions ? {
              id: Wa.BlockAdditions,
              data: [{
                id: Wa.BlockMore,
                data: [{
                  id: Wa.BlockAddID,
                  data: 1
                }, {
                  id: Wa.BlockAdditional,
                  data: pU.additions
                }]
              }]
            } : null, DU > 0 ? {
              id: Wa.BlockDuration,
              data: DU
            } : null]
          };
          this.ebmlWriter.writeEBML(EU)
        } else {
          hU.setUint8(3, Number("key" === pU.type) << 7);
          const UU = {
            id: Wa.SimpleBlock,
            data: [sU, pU.data]
          };
          this.ebmlWriter.writeEBML(UU)
        }
        this.startTimestamp = Math.min(this.startTimestamp, aU), this.endTimestamp = Math.max(this.endTimestamp, aU + DU), UU.lastWrittenMsTimestamp = aU, this.trackDatasInCurrentCluster.has(UU) || this.trackDatasInCurrentCluster.set(UU, {
          firstMsTimestamp: aU
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, aU)
      }
      createNewCluster(UU) {
        UU = Math.max(0, UU), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Wa.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Wa.Timestamp,
            data: UU
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = UU, this.currentClusterMaxMsTimestamp = UU, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, HU.L)(this.currentCluster), !this.format._options.appendOnly) {
          const UU = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            pU = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(UU, 5), this.writer.seek(pU)
        }
        if (this.format._options.onCluster) {
          (0, HU.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: UU,
            start: pU
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(UU, pU, this.currentClusterStartMsTimestamp / 1e3)
        }
        const UU = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          pU = new Map;
        for (const [EU, {
            firstMsTimestamp: cU
          }] of this.trackDatasInCurrentCluster) pU.has(cU) || pU.set(cU, []), pU.get(cU).push(EU);
        const aU = [...pU.entries()].sort(((UU, pU) => UU[0] - pU[0]));
        for (const [EU, cU] of aU)(0, HU.L)(this.cues), this.cues.data.push({
          id: Wa.CuePoint,
          data: [{
            id: Wa.CueTime,
            data: Math.max(0, EU)
          }, ...cU.map((pU => ({
            id: Wa.CueTrackPositions,
            data: [{
              id: Wa.CueTrack,
              data: pU.track.id
            }, {
              id: Wa.CueClusterPosition,
              data: UU
            }]
          })))]
        })
      }
      async onTrackClose(UU) {
        const pU = await this.mutex.acquire(),
          aU = this.trackDatas.find((pU => pU.track === UU));
        aU && (aU.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), pU()
      }
      async finalize() {
        const UU = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const pU of this.trackDatas) pU.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, HU.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const UU = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(UU, 6);
          const pU = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new ra(pU), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, HU.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        UU()
      }
    }
    const Ba = new Uint32Array(256);
    for (let Ja = 0; Ja < 256; Ja++) {
      let UU = Ja << 24;
      for (let pU = 0; pU < 8; pU++) UU = 2147483648 & UU ? UU << 1 ^ 79764919 : UU << 1;
      Ba[Ja] = UU >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const ua = new Uint32Array(256);
    for (let Ja = 0; Ja < 256; Ja++) {
      let UU = Ja << 24;
      for (let pU = 0; pU < 8; pU++) UU = 2147483648 & UU ? UU << 1 ^ 79764919 : UU << 1;
      ua[Ja] = UU >>> 0 & 4294967295
    }
    const Ya = UU => {
        let pU = 4294967295;
        for (let aU = 0; aU < UU.length; aU++) {
          const EU = UU[aU];
          pU = (pU << 8 ^ ua[pU >>> 24 ^ EU]) >>> 0
        }
        return pU
      },
      Na = new Uint8Array(16);
    {
      const UU = (0, HU.Wc)(Na);
      Na[0] = 0, UU.setUint16(1, 45069, !1), UU.setUint16(3, 1, !1), Na[5] = 193, Na[6] = 0, Na[7] = 0, UU.setUint16(8, 1, !1), UU.setUint16(10, 61440, !1), UU.setUint32(12, Ya(Na.subarray(0, 12)), !1)
    }
    var La;
    aU(43946);
    ! function(UU) {
      UU[UU.PCM = 1] = "PCM", UU[UU.IEEE_FLOAT = 3] = "IEEE_FLOAT", UU[UU.ALAW = 6] = "ALAW", UU[UU.MULAW = 7] = "MULAW", UU[UU.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(La || (La = {}));
    aU(43951), aU(43966), aU(43862);
    class Ga {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((UU => cU.x.includes(UU)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((UU => cU.e.includes(UU)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((UU => cU.v.includes(UU)))
      }
      _codecUnsupportedHint(UU) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Sa extends Ga {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(UU.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== UU.minimumFragmentDuration && (!(0, HU.Kb)(UU.minimumFragmentDuration) || UU.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== UU.onFtyp && "function" !== typeof UU.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== UU.onMoov && "function" !== typeof UU.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== UU.onMdat && "function" !== typeof UU.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== UU.onMoof && "function" !== typeof UU.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== UU.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(UU.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = UU
      }
      getSupportedTrackCounts() {
        const UU = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: UU
          },
          audio: {
            min: 0,
            max: UU
          },
          subtitle: {
            min: 0,
            max: UU
          },
          total: {
            min: 0,
            max: UU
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
      _createMuxer(UU) {
        return new ba(UU, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class ia extends Sa {
      constructor(UU) {
        super(UU)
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
        return [...cU.x, ...cU.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...cU.v]
      }
      _codecUnsupportedHint(UU) {
        return (new ea).getSupportedCodecs().includes(UU) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class ja extends Sa {
      constructor(UU) {
        super(UU)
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
        return [...cU.x, ...cU.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...cU.v]
      }
    }
    class ea extends Sa {
      constructor(UU) {
        super(UU)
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
        return [...cU.x, ...cU.e]
      }
      _codecUnsupportedHint(UU) {
        return (new ia).getSupportedCodecs().includes(UU) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class Qa extends Ga {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.appendOnly && "boolean" !== typeof UU.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== UU.minimumClusterDuration && (!(0, HU.Kb)(UU.minimumClusterDuration) || UU.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== UU.onEbmlHeader && "function" !== typeof UU.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== UU.onSegmentHeader && "function" !== typeof UU.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== UU.onCluster && "function" !== typeof UU.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = UU
      }
      _createMuxer(UU) {
        return new za(UU, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const UU = 127;
        return {
          video: {
            min: 0,
            max: UU
          },
          audio: {
            min: 0,
            max: UU
          },
          subtitle: {
            min: 0,
            max: UU
          },
          total: {
            min: 0,
            max: UU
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
        return [...cU.x, ...cU.m, ...cU.r.filter((UU => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(UU))), ...cU.v]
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
    class ta extends Qa {
      constructor(UU) {
        super(UU)
      }
      getSupportedCodecs() {
        return [...cU.x.filter((UU => ["vp8", "vp9", "av1"].includes(UU))), ...cU.e.filter((UU => ["opus", "vorbis"].includes(UU))), ...cU.v]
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
      _codecUnsupportedHint(UU) {
        return (new Qa).getSupportedCodecs().includes(UU) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43862: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => rU
    });
    var EU = aU(43871),
      cU = aU(43876),
      XU = aU(43885),
      dU = aU(43966),
      HU = aU(43933),
      sU = aU(43929),
      hU = aU(43914),
      DU = aU(43946),
      vU = aU(43900);
    const AU = ["video", "audio", "subtitle"];
    class nU {
      constructor(UU, pU, aU, EU, cU) {
        this.id = UU, this.output = pU, this.type = aU, this.source = EU, this.metadata = cU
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
      canBePairedWith(UU) {
        if (!(UU instanceof nU)) throw new TypeError("other must be an OutputTrack.");
        if (this === UU) return !1;
        const pU = (0, EU.Vc)(this.metadata.group),
          aU = (0, EU.Vc)(UU.metadata.group);
        for (const EU of pU) {
          if (this.type !== UU.type && aU.some((UU => EU === UU))) return !0;
          if (aU.some((UU => EU._pairedGroups.has(UU)))) return !0
        }
        return !1
      }
    }
    class MU extends nU {
      constructor(UU, pU, aU, EU) {
        super(UU, pU, "video", aU, EU)
      }
    }
    class KU extends nU {
      constructor(UU, pU, aU, EU) {
        super(UU, pU, "audio", aU, EU)
      }
    }
    class VU extends nU {
      constructor(UU, pU, aU, EU) {
        super(UU, pU, "subtitle", aU, EU)
      }
    }
    class bU {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(UU) {
        if (!(UU instanceof bU)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === UU) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(UU), UU._pairedGroups.add(this)
      }
    }
    const CU = UU => {
      if (!UU || "object" !== typeof UU) throw new TypeError("metadata must be an object.");
      if (void 0 !== UU.languageCode && !(0, EU.Cb)(UU.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== UU.name && "string" !== typeof UU.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== UU.disposition && (0, cU.m)(UU.disposition), void 0 !== UU.maximumPacketCount && (!Number.isInteger(UU.maximumPacketCount) || UU.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== UU.bitrate && (!Number.isFinite(UU.bitrate) || UU.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== UU.averageBitrate && (!Number.isFinite(UU.averageBitrate) || UU.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== UU.group && !(UU.group instanceof bU) && (!Array.isArray(UU.group) || UU.group.some((UU => !(UU instanceof bU))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class rU extends EU.o {
      get target() {
        const UU = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(UU);
        const pU = this._getRootTarget();
        if ((0, EU.Qb)(pU)) throw new TypeError(UU);
        return pU
      }
      constructor(UU) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new bU, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new EU.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (!(UU.format instanceof XU.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(UU.target instanceof HU.m || UU.target instanceof HU.k)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (UU.target instanceof HU.m && this._rememberTarget(UU.target), void 0 !== UU.initTarget && !(UU.initTarget instanceof HU.m) && "function" !== typeof UU.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== UU.onFinalize && "function" !== typeof UU.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = UU.format, this._target = UU.target, this._onFinalize = UU.onFinalize ?? null, this._initTarget = UU.initTarget ?? null, this._initTarget instanceof HU.m && this._rememberTarget(this._initTarget), this._muxer = UU.format._createMuxer(this)
      }
      _getTargetValidated(UU) {
        (0, EU.L)(this._target instanceof HU.k);
        const pU = this._target.getTarget(UU),
          aU = UU => {
            if (!(UU instanceof HU.m)) throw new TypeError("getTarget must return a Target.");
            return UU
          };
        return (0, EU.Qb)(pU) ? pU.then(aU) : aU(pU)
      }
      async _getTarget(UU) {
        (0, EU.L)(this._target instanceof HU.k);
        const pU = await this._getTargetValidated(UU);
        return this._emit("target", {
          target: pU,
          request: UU,
          isRoot: UU.isRoot
        }), "canceled" === this.state ? await pU._close() : this._rememberTarget(pU), pU
      }
      _rememberTarget(UU) {
        this._unfinalizedTargets.add(UU), UU.on("finalized", (() => this._unfinalizedTargets.delete(UU)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, EU.L)(null !== this._initTarget), this._initTarget instanceof HU.m) return this._initTarget;
        const UU = await this._initTarget();
        return "canceled" === this.state ? await UU._close() : this._rememberTarget(UU), UU
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof HU.m) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const UU = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          pU = this._getTargetValidated(UU),
          aU = pU => ("canceled" === this.state ? pU._close() : this._rememberTarget(pU), this._emit("target", {
            target: pU,
            request: UU,
            isRoot: !0
          }), this._rootTarget = pU, pU);
        return (0, EU.Qb)(pU) ? this._rootTargetPromise = pU.then(aU) : aU(pU)
      }
      _getRootWriter(UU) {
        return this._rootWriterPromise ??= (async () => {
          const pU = await this._getRootTarget(),
            aU = new sU.e(pU, "boolean" === typeof UU ? UU : UU(pU));
          return aU.start(), aU
        })()
      }
      addVideoTrack(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof dU.l)) throw new TypeError("source must be a VideoSource.");
        if (CU(pU), void 0 !== pU.rotation && ![0, 90, 180, 270].includes(pU.rotation)) throw new TypeError(`Invalid video rotation: ${pU.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== pU.flip && "boolean" !== typeof pU.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== pU.transformationMatrix && (!Array.isArray(pU.transformationMatrix) || 9 !== pU.transformationMatrix.length || !pU.transformationMatrix.every((UU => Number.isFinite(UU))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== pU.frameRate && (!Number.isFinite(pU.frameRate) || pU.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${pU.frameRate}. Must be a positive number.`);
        if (void 0 !== pU.hasOnlyKeyPackets && "boolean" !== typeof pU.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== pU.canBeTransparent && "boolean" !== typeof pU.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== pU.decoderConfig && (0, vU.$)({
            decoderConfig: pU.decoderConfig
          }, UU._codec), void 0 !== pU.primingPacket) {
          if (!(pU.primingPacket instanceof DU.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === pU.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const aU = {
          ...pU
        };
        return aU.group ??= this.defaultTrackGroup, this._addTrack(new MU(this.tracks.length + 1, this, UU, aU))
      }
      addAudioTrack(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof dU.e)) throw new TypeError("source must be an AudioSource.");
        if (CU(pU), void 0 !== pU.decoderConfig && (0, vU.V)({
            decoderConfig: pU.decoderConfig
          }, UU._codec), void 0 !== pU.primingPacket) {
          if (!(pU.primingPacket instanceof DU.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === pU.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const aU = {
          ...pU
        };
        return aU.group ??= this.defaultTrackGroup, this._addTrack(new KU(this.tracks.length + 1, this, UU, aU))
      }
      addSubtitleTrack(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(UU instanceof dU.k)) throw new TypeError("source must be a SubtitleSource.");
        CU(pU);
        const aU = {
          ...pU
        };
        return aU.group ??= this.defaultTrackGroup, this._addTrack(new VU(this.tracks.length + 1, this, UU, aU))
      }
      setMetadataTags(UU) {
        if ((0, cU.l)(UU), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = UU
      }
      _addTrack(UU) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (UU.source._connectedTrack) throw new Error("Source is already used for a track.");
        const pU = this.format.getSupportedTrackCounts(),
          aU = this.tracks.reduce(((pU, aU) => pU + (aU.type === UU.type ? 1 : 0)), 0),
          EU = pU[UU.type].max;
        if (aU === EU) throw new Error(0 === EU ? `${this.format._name} does not support ${UU.type} tracks.` : `${this.format._name} does not support more than ${EU} ${UU.type} track` + (1 === EU ? "" : "s") + ".");
        const cU = pU.total.max;
        if (this.tracks.length === cU) throw new Error(`${this.format._name} does not support more than ${cU} tracks` + (1 === cU ? "" : "s") + " in total.");
        if (UU.isVideoTrack()) {
          const pU = this.format.getSupportedVideoCodecs();
          if (0 === pU.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!pU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${pU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        } else if (UU.isAudioTrack()) {
          const pU = this.format.getSupportedAudioCodecs();
          if (0 === pU.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!pU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${pU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        } else if (UU.isSubtitleTrack()) {
          const pU = this.format.getSupportedSubtitleCodecs();
          if (0 === pU.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(UU.source._codec));
          if (!pU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${pU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
        }
        return this.tracks.push(UU), UU.source._connectedTrack = UU, UU
      }
      hasEnoughTracks() {
        const UU = this.format.getSupportedTrackCounts();
        for (const aU of AU) {
          if (this.tracks.reduce(((UU, pU) => UU + (pU.type === aU ? 1 : 0)), 0) < UU[aU].min) return !1
        }
        const pU = UU.total.min;
        return !(this.tracks.length < pU)
      }
      async start() {
        const UU = this.format.getSupportedTrackCounts();
        for (const aU of AU) {
          const pU = this.tracks.reduce(((UU, pU) => UU + (pU.type === aU ? 1 : 0)), 0),
            EU = UU[aU].min;
          if (pU < EU) throw new Error(EU === UU[aU].max ? `${this.format._name} requires exactly ${EU} ${aU} track${1===EU?"":"s"}.` : `${this.format._name} requires at least ${EU} ${aU} track${1===EU?"":"s"}.`)
        }
        const pU = UU.total.min;
        if (this.tracks.length < pU) throw new Error(pU === UU.total.max ? `${this.format._name} requires exactly ${pU} track` + (1 === pU ? "" : "s") + "." : `${this.format._name} requires at least ${pU} track` + (1 === pU ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (hU.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const UU = this._mutex.acquire();
          try {
            await this._muxer.start();
            const UU = this.tracks.map((UU => UU.source._start()));
            await Promise.all(UU)
          } finally {
            (await UU)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const UU = await this._mutex.acquire();
          try {
            const UU = this.tracks.map((UU => UU.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(UU), await Promise.all([...this._unfinalizedTargets].map((UU => UU._close()))), this._unfinalizedTargets.clear()
          } finally {
            UU()
          }
        })() : void("finalized" === this.state && hU.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (hU.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const UU = await this._mutex.acquire();
          try {
            const UU = this.tracks.map((UU => UU.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(UU), await this._muxer.finalize(), this._rootWriterPromise) {
              const UU = await this._rootWriterPromise;
              UU.finalized || (await UU.flush(), await UU.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (pU) {
            throw this.state = "canceled", pU
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((UU => UU._close().catch((() => {}))))), this._unfinalizedTargets.clear(), UU()
          }
        })()
      }
    }
  },
  43946: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      d: () => cU
    });
    var EU = aU(43871);
    const cU = new Uint8Array(0);
    class XU {
      constructor(UU, pU, aU, EU) {
        let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          dU = arguments.length > 5 ? arguments[5] : void 0,
          HU = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = UU, this.type = pU, this.timestamp = aU, this.duration = EU, this.sequenceNumber = XU, UU === cU && void 0 === dU) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === dU && (dU = UU.byteLength), !(UU instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== pU && "delta" !== pU) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(aU)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(EU) || EU < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(XU)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(dU) || dU < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== HU && ("object" !== typeof HU || !HU)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== HU?.alpha && !(HU.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== HU?.alphaByteLength && (!Number.isInteger(HU.alphaByteLength) || HU.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = dU, this.sideData = HU ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === cU
      }
      get microsecondTimestamp() {
        return Math.trunc(EU.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(EU.v * this.duration)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: UU,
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
      static fromEncodedChunk(UU, pU) {
        if (!(UU instanceof EncodedVideoChunk || UU instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const aU = new Uint8Array(UU.byteLength);
        return UU.copyTo(aU), new XU(aU, UU.type, UU.timestamp / 1e6, (UU.duration ?? 0) / 1e6, void 0, void 0, pU)
      }
      clone(UU) {
        if (void 0 !== UU && ("object" !== typeof UU || null === UU)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== UU?.data && !(UU.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== UU?.type && "key" !== UU.type && "delta" !== UU.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== UU?.timestamp && !Number.isFinite(UU.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== UU?.duration && !Number.isFinite(UU.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== UU?.sequenceNumber && !Number.isFinite(UU.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== UU?.sideData && ("object" !== typeof UU.sideData || null === UU.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new XU(UU?.data ?? this.data, UU?.type ?? this.type, UU?.timestamp ?? this.timestamp, UU?.duration ?? this.duration, UU?.sequenceNumber ?? this.sequenceNumber, this.byteLength, UU?.sideData ?? this.sideData)
      }
    }
  },
  43960: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => zU,
      e: () => nU,
      f: () => iU,
      j: () => GU,
      k: () => fU
    });
    var EU = aU(43871),
      cU = aU(43914),
      XU = function(UU, pU, aU) {
        if (null !== pU && void 0 !== pU) {
          if ("object" !== typeof pU && "function" !== typeof pU) throw new TypeError("Object expected.");
          var EU, cU;
          if (aU) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            EU = pU[Symbol.asyncDispose]
          }
          if (void 0 === EU) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            EU = pU[Symbol.dispose], aU && (cU = EU)
          }
          if ("function" !== typeof EU) throw new TypeError("Object not disposable.");
          cU && (EU = function() {
            try {
              cU.call(this)
            } catch (UU) {
              return Promise.reject(UU)
            }
          }), UU.stack.push({
            value: pU,
            dispose: EU,
            async: aU
          })
        } else aU && UU.stack.push({
          async: !0
        });
        return pU
      },
      dU = function(UU) {
        return function(pU) {
          function aU(aU) {
            pU.error = pU.hasError ? new UU(aU, pU.error, "An error was suppressed during disposal.") : aU, pU.hasError = !0
          }
          var EU, cU = 0;
          return function UU() {
            for (; EU = pU.stack.pop();) try {
              if (!EU.async && 1 === cU) return cU = 0, pU.stack.push(EU), Promise.resolve().then(UU);
              if (EU.dispose) {
                var XU = EU.dispose.call(EU.value);
                if (EU.async) return cU |= 2, Promise.resolve(XU).then(UU, (function(pU) {
                  return aU(pU), UU()
                }))
              } else cU |= 1
            } catch (dU) {
              aU(dU)
            }
            if (1 === cU) return pU.hasError ? Promise.reject(pU.error) : Promise.resolve();
            if (pU.hasError) throw pU.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(UU, pU, aU) {
        var EU = new Error(aU);
        return EU.name = "SuppressedError", EU.error = UU, EU.suppressed = pU, EU
      });
    (0, EU.oc)();
    let HU = -1 / 0,
      sU = -1 / 0,
      hU = null;
    "undefined" !== typeof FinalizationRegistry && (hU = new FinalizationRegistry((UU => {
      const pU = performance.now();
      "video" === UU.type ? (pU - HU >= 1e3 && (cU.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), HU = pU), "undefined" !== typeof VideoFrame && UU.data instanceof VideoFrame && UU.data.close()) : (pU - sU >= 1e3 && (cU.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), sU = pU), "undefined" !== typeof AudioData && UU.data instanceof AudioData && UU.data.close())
    })));
    class DU {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const vU = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      AU = new Set(vU);
    class nU {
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
        return Math.trunc(EU.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(EU.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(UU, pU) {
        if (this._closed = !1, UU instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && UU instanceof SharedArrayBuffer || ArrayBuffer.isView(UU)) {
          if (!pU || "object" !== typeof pU) throw new TypeError("init must be an object.");
          if (void 0 === pU.format || !AU.has(pU.format)) throw new TypeError("init.format must be one of: " + vU.join(", "));
          if (!Number.isInteger(pU.codedWidth) || pU.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(pU.codedHeight) || pU.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== pU.rotation && ![0, 90, 180, 270].includes(pU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pU.flip && "boolean" !== typeof pU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(pU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== pU.duration && (!Number.isFinite(pU.duration) || pU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== pU.layout) {
            if (!Array.isArray(pU.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const UU of pU.layout) {
              if (!UU || "object" !== typeof UU || Array.isArray(UU)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(UU.offset) || UU.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(UU.stride) || UU.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== pU.visibleRect && (0, EU.dd)(pU.visibleRect, "init.visibleRect"), void 0 !== pU.displayWidth && (!Number.isInteger(pU.displayWidth) || pU.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== pU.displayHeight && (!Number.isInteger(pU.displayHeight) || pU.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== pU.displayWidth !== (void 0 !== pU.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = pU.format, this.rotation = pU.rotation ?? 0, this.flip = pU.flip ?? !1, this.timestamp = pU.timestamp, this.duration = pU.duration ?? 0;
          const aU = pU.layout ?? qU(pU.format, pU.codedWidth, pU.codedHeight);
          let cU = pU.colorSpace ?? null;
          null === cU && (cU = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: pU.visibleRect?.left ?? 0,
            top: pU.visibleRect?.top ?? 0,
            width: pU.visibleRect?.width ?? pU.codedWidth,
            height: pU.visibleRect?.height ?? pU.codedHeight
          }, void 0 !== pU.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? pU.displayWidth : pU.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? pU.displayHeight : pU.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = pU._doNotCopy ? (0, EU._c)(UU) : (0, EU._c)(UU).slice(), this._layout = aU, this.colorSpace = new CU(cU)
        } else if ("undefined" !== typeof VideoFrame && UU instanceof VideoFrame) {
          if (void 0 !== pU?.rotation && ![0, 90, 180, 270].includes(pU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pU?.flip && "boolean" !== typeof pU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== pU?.timestamp && !Number.isFinite(pU?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== pU?.duration && (!Number.isFinite(pU.duration) || pU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== pU?.visibleRect && (0, EU.dd)(pU.visibleRect, "init.visibleRect"), this._data = UU, this._layout = null, this.format = UU.format, this.visibleRect = {
            left: UU.visibleRect?.x ?? 0,
            top: UU.visibleRect?.y ?? 0,
            width: UU.visibleRect?.width ?? UU.codedWidth,
            height: UU.visibleRect?.height ?? UU.codedHeight
          }, this.rotation = pU?.rotation ?? 0, this.flip = pU?.flip ?? !1, this.squarePixelWidth = UU.displayWidth, this.squarePixelHeight = UU.displayHeight, this.timestamp = pU?.timestamp ?? UU.timestamp / 1e6, this.duration = pU?.duration ?? (UU.duration ?? 0) / 1e6, this.colorSpace = new CU(UU.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && UU instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && UU instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && UU instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && UU instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && UU instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && UU instanceof OffscreenCanvas) {
          if (!pU || "object" !== typeof pU) throw new TypeError("init must be an object.");
          if (void 0 !== pU.rotation && ![0, 90, 180, 270].includes(pU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pU.flip && "boolean" !== typeof pU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(pU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== pU.duration && (!Number.isFinite(pU.duration) || pU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== pU.visibleRect && (0, EU.dd)(pU.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new nU(new VideoFrame(UU, {
            timestamp: Math.trunc(pU.timestamp * EU.v),
            duration: Math.trunc((pU.duration ?? 0) * EU.v) || void 0,
            visibleRect: pU.visibleRect && {
              x: pU.visibleRect.left,
              y: pU.visibleRect.top,
              width: pU.visibleRect.width,
              height: pU.visibleRect.height
            }
          }), pU);
          let aU = 0,
            cU = 0;
          if ("naturalWidth" in UU ? (aU = UU.naturalWidth, cU = UU.naturalHeight) : "videoWidth" in UU ? (aU = UU.videoWidth, cU = UU.videoHeight) : "width" in UU && (aU = Number(UU.width), cU = Number(UU.height)), !aU || !cU) throw new TypeError("Could not determine dimensions.");
          const XU = pU.visibleRect ?? {
              left: 0,
              top: 0,
              width: aU,
              height: cU
            },
            dU = new OffscreenCanvas(XU.width, XU.height),
            HU = dU.getContext("2d", {
              alpha: (0, EU.Ab)(),
              willReadFrequently: !0
            });
          if (!HU) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          HU.drawImage(UU, -XU.left, -XU.top), this._data = dU, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: XU.width,
            height: XU.height
          }, this.squarePixelWidth = XU.width, this.squarePixelHeight = XU.height, this.rotation = pU.rotation ?? 0, this.flip = pU.flip ?? !1, this.timestamp = pU.timestamp, this.duration = pU.duration ?? 0, this.colorSpace = new CU({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(UU instanceof DU)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!pU || "object" !== typeof pU) throw new TypeError("init must be an object.");
          if (void 0 !== pU.rotation && ![0, 90, 180, 270].includes(pU.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== pU.flip && "boolean" !== typeof pU.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(pU.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== pU.duration && (!Number.isFinite(pU.duration) || pU.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), null !== this.format && !vU.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: UU.getCodedWidth(),
              height: UU.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = UU.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = UU.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = pU.rotation ?? 0, this.flip = pU.flip ?? !1, this.timestamp = pU.timestamp, this.duration = pU.duration ?? 0, this.colorSpace = UU.getColorSpace()
        }
        this.encodeOptions = pU?.encodeOptions ?? {}, this.pixelAspectRatio = (0, EU.Oc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), hU?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, EU.L)(null !== this._data), this._data instanceof DU ? new nU(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : rU(this._data) ? new nU(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, EU.L)(this._layout), new nU(this._data, {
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
        })) : new nU(this._data, {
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
        this._closed || (hU?.unregister(this), this._data instanceof DU ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : rU(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (WU(UU), this._closed) throw new Error("VideoSample is closed.");
        if (null == (UU.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (rU(this._data)) return this._data.allocationSize(UU);
        return RU(this, UU).allocationSize
      }
      async copyTo(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, EU.ub)(UU)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (WU(pU), this._closed) throw new Error("VideoSample is closed.");
        if (null == (pU.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, EU.L)(null !== this._data), rU(this._data)) return this._data.copyTo(UU, pU);
        if (pU.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(pU.format)) {
          if (!(this._data instanceof DU)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const aU = this.toVideoFrame(),
              EU = await aU.copyTo(UU, pU);
            return aU.close(), EU
          } {
            const aU = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const EU = XU(aU, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, pU.colorSpace ?? "srgb"), !1);
              if (!(EU instanceof nU)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(EU.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${EU.format}' instead.`);
              return await EU.copyTo(UU, pU)
            } catch (AU) {
              aU.error = AU, aU.hasError = !0
            } finally {
              dU(aU)
            }
          }
        }
        const aU = RU(this, pU);
        (0, EU.L)(this.format);
        const cU = (0, EU._c)(UU);
        if (cU.byteLength < aU.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${aU.allocationSize}, Available: ${cU.byteLength}`);
        const HU = lU(this.format);
        let sU;
        if (this._data instanceof DU) {
          let UU = this._data.getDataPlanes();
          if ((0, EU.Qb)(UU) && (UU = await UU), !Array.isArray(UU) || UU.some((UU => !(UU.data instanceof Uint8Array) || !Number.isInteger(UU.stride) || UU.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          sU = UU
        } else if (this._data instanceof Uint8Array)(0, EU.L)(this._layout), (0, EU.L)(this._layout.length === HU.length), sU = this._layout.map(((UU, pU) => {
          const aU = Math.ceil(this.codedHeight / HU[pU].heightDivisor);
          return {
            data: this._data.subarray(UU.offset, UU.offset + UU.stride * aU),
            stride: UU.stride
          }
        }));
        else {
          const UU = this._data.getContext("2d");
          (0, EU.L)(UU);
          const pU = UU.getImageData(0, 0, this.codedWidth, this.codedHeight);
          sU = [{
            data: (0, EU._c)(pU.data),
            stride: 4 * this.codedWidth
          }]
        }
        const hU = [],
          vU = HU.length;
        for (let EU = 0; EU < vU; EU++) {
          const UU = aU.computedLayouts[EU],
            pU = sU[EU].stride,
            XU = sU[EU].data;
          let dU = UU.sourceTop * pU;
          dU += UU.sourceLeftBytes;
          let HU = UU.destinationOffset;
          const DU = UU.sourceWidthBytes,
            vU = {
              offset: HU,
              stride: UU.destinationStride
            };
          for (let aU = 0; aU < UU.sourceHeight; aU++) {
            if (dU + DU > XU.byteLength) throw new Error("Source buffer OOB read.");
            if (HU + DU > cU.byteLength) throw new Error("Destination buffer OOB write.");
            const aU = XU.subarray(dU, dU + DU);
            cU.set(aU, HU), dU += pU, HU += UU.destinationStride
          }
          hU.push(vU)
        }
        if (void 0 !== pU.format) {
          const UU = this.format.startsWith("RGB") !== pU.format.startsWith("RGB"),
            EU = this.format.includes("X") && pU.format.includes("A");
          if (UU || EU)
            for (let pU = 0; pU < aU.allocationSize; pU += 4) {
              if (UU) {
                const UU = cU[pU],
                  aU = cU[pU + 2];
                cU[pU] = aU, cU[pU + 2] = UU
              }
              EU && (cU[pU + 3] = 255)
            }
        }
        return hU
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, EU.L)(null !== this._data), this._data instanceof DU) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const UU = this._data.getDataPlanes();
          if ((0, EU.Qb)(UU)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const pU = UU.reduce(((UU, pU) => UU + pU.data.byteLength), 0),
            aU = new Uint8Array(pU);
          let cU = 0;
          const XU = [];
          for (const EU of UU) aU.set(EU.data, cU), XU.push(cU), cU += EU.data.byteLength;
          return new VideoFrame(aU, {
            format: this.format,
            layout: UU.map(((UU, pU) => ({
              offset: XU[pU],
              stride: UU.stride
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
        return rU(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, EU.L)(this._layout), new VideoFrame(this._data, {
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
      draw(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
        let hU = 0,
          DU = 0,
          vU = this.displayWidth,
          AU = this.displayHeight,
          nU = 0,
          MU = 0,
          KU = this.displayWidth,
          VU = this.displayHeight;
        if (void 0 !== XU ? (hU = pU, DU = aU, vU = EU, AU = cU, nU = XU, MU = dU, void 0 !== HU ? (KU = HU, VU = sU) : (KU = vU, VU = AU)) : (nU = pU, MU = aU, void 0 !== EU && (KU = EU, VU = cU)), !("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && UU instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(hU)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(DU)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(vU) || vU < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(AU) || AU < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(nU)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(MU)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(KU) || KU < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(VU) || VU < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: hU,
          sy: DU,
          sWidth: vU,
          sHeight: AU
        } = this._unmapSourceRegion(hU, DU, vU, AU, this.rotation, this.flip));
        const bU = this.toCanvasImageSource();
        UU.save();
        const CU = nU + KU / 2,
          rU = MU + VU / 2;
        UU.translate(CU, rU), this.flip && UU.scale(-1, 1), UU.rotate(this.rotation * Math.PI / 180);
        const TU = this.rotation % 180 === 0 ? 1 : KU / VU;
        UU.scale(1 / TU, TU), UU.drawImage(bU, hU, DU, vU, AU, -KU / 2, -VU / 2, KU, VU), UU.restore()
      }
      drawWithFit(UU, pU) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && UU instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!pU || "object" !== typeof pU) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(pU.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== pU.rotation && ![0, 90, 180, 270].includes(pU.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== pU.flip && "boolean" !== typeof pU.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== pU.crop && fU(pU.crop, "options.");
        const aU = UU.canvas.width,
          EU = UU.canvas.height,
          cU = pU.rotation ?? this.rotation,
          XU = pU.flip ?? this.flip,
          [dU, HU] = cU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let sU, hU, DU, vU, AU = pU.crop;
        AU && (AU = TU(AU, dU, HU));
        const {
          sx: nU,
          sy: MU,
          sWidth: KU,
          sHeight: VU
        } = this._unmapSourceRegion(pU.crop?.left ?? 0, pU.crop?.top ?? 0, pU.crop?.width ?? dU, pU.crop?.height ?? HU, cU, XU);
        if ("fill" === pU.fit) sU = 0, hU = 0, DU = aU, vU = EU;
        else {
          const [UU, cU] = pU.crop ? [pU.crop.width, pU.crop.height] : [dU, HU], XU = "contain" === pU.fit ? Math.min(aU / UU, EU / cU) : Math.max(aU / UU, EU / cU);
          DU = UU * XU, vU = cU * XU, sU = (aU - DU) / 2, hU = (EU - vU) / 2
        }
        UU.save();
        const bU = cU % 180 === 0 ? 1 : DU / vU;
        UU.translate(aU / 2, EU / 2), XU && UU.scale(-1, 1), UU.rotate(cU * Math.PI / 180), UU.scale(1 / bU, bU), UU.translate(-aU / 2, -EU / 2), UU.drawImage(this.toCanvasImageSource(), nU, MU, KU, VU, sU, hU, DU, vU), UU.restore()
      }
      _unmapSourceRegion(UU, pU, aU, EU, cU, XU) {
        if (XU) {
          UU = (cU % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - UU - aU
        }
        return 90 === cU ? [UU, pU, aU, EU] = [pU, this.squarePixelHeight - UU - aU, EU, aU] : 180 === cU ? [UU, pU] = [this.squarePixelWidth - UU - aU, this.squarePixelHeight - pU - EU] : 270 === cU && ([UU, pU, aU, EU] = [this.squarePixelWidth - pU - EU, UU, EU, aU]), {
          sx: UU,
          sy: pU,
          sWidth: aU,
          sHeight: EU
        }
      }
      _drawWithFitAndMipmapping(UU, pU, aU) {
        const EU = UU.width,
          cU = UU.height,
          [XU, dU] = aU.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          HU = aU.crop ? aU.crop.width : XU,
          sU = aU.crop ? aU.crop.height : dU;
        let hU = 0;
        2 * EU < HU && 2 * cU < sU && (hU = Math.floor(Math.log2(Math.min(HU / EU, sU / cU))));
        const DU = EU * 2 ** hU,
          vU = cU * 2 ** hU,
          {
            canvas: AU,
            context: nU,
            isNew: MU
          } = hU > 0 ? bU(DU, vU) : {
            canvas: UU,
            context: pU,
            isNew: aU.targetIsFresh
          };
        nU.imageSmoothingQuality = "high", aU.fillBlack ? (nU.fillStyle = "black", nU.fillRect(0, 0, DU, vU)) : MU || nU.clearRect(0, 0, DU, vU), this.drawWithFit(nU, {
          fit: aU.fit,
          rotation: aU.rotation,
          flip: aU.flip,
          crop: aU.crop
        }), nU.globalCompositeOperation = "copy";
        for (let KU = hU; KU > 1; KU--) {
          const UU = EU * 2 ** KU,
            pU = cU * 2 ** KU;
          nU.drawImage(AU, 0, 0, UU, pU, 0, 0, UU / 2, pU / 2)
        }
        nU.globalCompositeOperation = "source-over", hU > 0 && (pU.imageSmoothingQuality = "high", pU.globalCompositeOperation = "copy", pU.drawImage(AU, 0, 0, 2 * EU, 2 * cU, 0, 0, EU, cU), pU.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, EU.L)(null !== this._data), this._data instanceof DU || this._data instanceof Uint8Array) {
          const UU = this.toVideoFrame();
          return queueMicrotask((() => UU.close())), UU
        }
        return this._data
      }
      async transform(UU) {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.width && (!Number.isInteger(UU.width) || UU.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== UU.height && (!Number.isInteger(UU.height) || UU.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== UU.roundDimensionsTo && (!Number.isInteger(UU.roundDimensionsTo) || UU.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== UU.fit && !["fill", "contain", "cover"].includes(UU.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== UU.width && void 0 !== UU.height && void 0 === UU.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== UU.rotate && ![0, 90, 180, 270].includes(UU.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== UU.flip && "boolean" !== typeof UU.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== UU.crop && fU(UU.crop, "options."), void 0 !== UU.alpha && !["keep", "discard"].includes(UU.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: pU,
          flip: aU
        } = (0, EU.gb)(this.rotation, this.flip, UU.rotate ?? 0, UU.flip ?? !1), [cU, XU] = pU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let dU = UU.crop;
        dU && (dU = TU(dU, cU, XU));
        const HU = dU ? dU.width : cU,
          sU = dU ? dU.height : XU,
          hU = HU / sU;
        let DU, vU;
        void 0 !== UU.width && void 0 === UU.height ? (DU = UU.width, vU = DU / hU) : void 0 === UU.width && void 0 !== UU.height ? (vU = UU.height, DU = vU * hU) : void 0 !== UU.width && void 0 !== UU.height ? (DU = UU.width, vU = UU.height) : (DU = HU, vU = sU), DU = (0, EU.Bc)(DU, UU.roundDimensionsTo ?? 1), vU = (0, EU.Bc)(vU, UU.roundDimensionsTo ?? 1);
        const AU = {
          width: DU,
          height: vU,
          fit: UU.fit ?? "fill",
          rotation: pU,
          flip: aU,
          crop: dU ?? {
            left: 0,
            top: 0,
            width: cU,
            height: XU
          },
          alpha: UU.alpha ?? "keep"
        };
        for (const nU of MU) {
          let UU = nU(this, AU);
          if ((0, EU.Qb)(UU) && (UU = await UU), null !== UU) return UU
        }
        const {
          canvas: KU,
          context: VU,
          isNew: CU
        } = bU(AU.width, AU.height);
        return this._drawWithFitAndMipmapping(KU, VU, {
          fit: AU.fit,
          rotation: AU.rotation,
          flip: AU.flip,
          crop: AU.crop,
          targetIsFresh: CU,
          fillBlack: "discard" === AU.alpha
        }), new nU(KU, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(UU) {
        if (![0, 90, 180, 270].includes(UU)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = UU
      }
      setFlip(UU) {
        if ("boolean" !== typeof UU) throw new TypeError("newFlip must be a boolean.");
        this.flip = UU
      }
      setTimestamp(UU) {
        if (!Number.isFinite(UU)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = UU
      }
      setDuration(UU) {
        if (!Number.isFinite(UU) || UU < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = UU
      }
      setEncodeOptions(UU) {
        if (!UU || "object" !== typeof UU) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = UU
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const MU = [],
      KU = [];
    let VU = 0;
    const bU = (UU, pU) => {
      for (const EU of KU)
        if (EU.canvas.width === UU && EU.canvas.height === pU) return EU.age = VU++, {
          canvas: EU.canvas,
          context: EU.context,
          isNew: !1
        };
      let aU;
      if ("undefined" !== typeof OffscreenCanvas) aU = new OffscreenCanvas(UU, pU);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        aU = document.createElement("canvas"), aU.width = UU, aU.height = pU
      }
      const cU = aU.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!cU) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return KU.length >= 3 && KU.splice((0, EU.F)(KU, (UU => UU.age)), 1), KU.push({
        canvas: aU,
        context: cU,
        age: VU++
      }), {
        canvas: aU,
        context: cU,
        isNew: !0
      }
    };
    class CU {
      constructor(UU) {
        if (void 0 !== UU) {
          if (!UU || "object" !== typeof UU) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const pU = Object.keys(EU.h);
          if (null != UU.primaries && !pU.includes(UU.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${pU.join(", ")}.`);
          const aU = Object.keys(EU.x);
          if (null != UU.transfer && !aU.includes(UU.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${aU.join(", ")}.`);
          const cU = Object.keys(EU.q);
          if (null != UU.matrix && !cU.includes(UU.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${cU.join(", ")}.`);
          if (null != UU.fullRange && "boolean" !== typeof UU.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = UU?.primaries ?? null, this.transfer = UU?.transfer ?? null, this.matrix = UU?.matrix ?? null, this.fullRange = UU?.fullRange ?? null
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
    const rU = UU => "undefined" !== typeof VideoFrame && UU instanceof VideoFrame,
      TU = (UU, pU, aU) => {
        const cU = Math.min(UU.left, pU),
          XU = Math.min(UU.top, aU),
          dU = Math.min(UU.width, pU - cU),
          HU = Math.min(UU.height, aU - XU);
        return (0, EU.L)(dU >= 0), (0, EU.L)(HU >= 0), {
          left: cU,
          top: XU,
          width: dU,
          height: HU
        }
      },
      fU = (UU, pU) => {
        if (!UU || "object" !== typeof UU) throw new TypeError(pU + "crop, when provided, must be an object.");
        if (!Number.isInteger(UU.left) || UU.left < 0) throw new TypeError(pU + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(UU.top) || UU.top < 0) throw new TypeError(pU + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(UU.width) || UU.width < 0) throw new TypeError(pU + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(UU.height) || UU.height < 0) throw new TypeError(pU + "crop.height must be a non-negative integer.")
      },
      WU = UU => {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (void 0 !== UU.colorSpace && !["display-p3", "srgb"].includes(UU.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== UU.format && "string" !== typeof UU.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== UU.layout) {
          if (!Array.isArray(UU.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const pU of UU.layout) {
            if (!pU || "object" !== typeof pU) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(pU.offset) || pU.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(pU.stride) || pU.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== UU.rect) {
          if (!UU.rect || "object" !== typeof UU.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== UU.rect.x && (!Number.isInteger(UU.rect.x) || UU.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== UU.rect.y && (!Number.isInteger(UU.rect.y) || UU.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== UU.rect.width && (!Number.isInteger(UU.rect.width) || UU.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== UU.rect.height && (!Number.isInteger(UU.rect.height) || UU.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      qU = (UU, pU, aU) => {
        const EU = lU(UU),
          cU = [];
        let XU = 0;
        for (const dU of EU) {
          const UU = Math.ceil(pU / dU.widthDivisor),
            EU = Math.ceil(aU / dU.heightDivisor),
            HU = UU * dU.sampleBytes,
            sU = HU * EU;
          cU.push({
            offset: XU,
            stride: HU
          }), XU += sU
        }
        return cU
      },
      lU = UU => {
        const pU = (UU, pU, aU, EU, cU) => {
          const XU = [{
            sampleBytes: UU,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: pU,
            widthDivisor: aU,
            heightDivisor: EU
          }, {
            sampleBytes: pU,
            widthDivisor: aU,
            heightDivisor: EU
          }];
          return cU && XU.push({
            sampleBytes: UU,
            widthDivisor: 1,
            heightDivisor: 1
          }), XU
        };
        switch (UU) {
          case "I420":
            return pU(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return pU(2, 2, 2, 2, !1);
          case "I420A":
            return pU(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return pU(2, 2, 2, 2, !0);
          case "I422":
            return pU(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return pU(2, 2, 2, 1, !1);
          case "I422A":
            return pU(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return pU(2, 2, 2, 1, !0);
          case "I444":
            return pU(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return pU(2, 2, 1, 1, !1);
          case "I444A":
            return pU(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return pU(2, 2, 1, 1, !0);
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
            (0, EU.I)(UU), (0, EU.L)(!1)
        }
      },
      RU = (UU, pU) => {
        const aU = {
            left: 0,
            top: 0,
            width: UU.codedWidth,
            height: UU.codedHeight
          },
          EU = pU.rect,
          cU = FU(aU, EU, UU.codedWidth, UU.codedHeight, UU.format),
          XU = pU.layout;
        let dU;
        if (pU.format && pU.format !== UU.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(pU.format)) throw new Error("NotSupportedError: Invalid destination format.");
          dU = pU.format
        } else dU = UU.format;
        return IU(cU, dU, XU)
      },
      FU = (UU, pU, aU, EU, cU) => {
        const XU = {
          ...UU
        };
        if (void 0 !== pU) {
          if (0 === pU.width || 0 === pU.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((pU.x || 0) + (pU.width || 0) > aU) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((pU.y || 0) + (pU.height || 0) > EU) throw new TypeError("visibleRect exceeds codedHeight.");
          XU.x = pU.x || 0, XU.y = pU.y || 0, XU.width = pU.width || 0, XU.height = pU.height || 0
        }
        if (!PU(cU, XU)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return XU
      },
      PU = (UU, pU) => {
        if (null === UU) return !0;
        const aU = lU(UU);
        for (let EU = 0; EU < aU.length; EU++) {
          const UU = aU[EU],
            cU = UU.widthDivisor,
            XU = UU.heightDivisor;
          if ((pU.x || 0) % cU !== 0) return !1;
          if ((pU.y || 0) % XU !== 0) return !1
        }
        return !0
      },
      IU = (UU, pU, aU) => {
        const EU = lU(pU),
          cU = EU.length;
        if (void 0 !== aU && aU.length !== cU) throw new TypeError(`Layout must have ${cU} planes.`);
        let XU = 0;
        const dU = [],
          HU = [];
        for (let sU = 0; sU < cU; sU++) {
          const pU = EU[sU],
            cU = pU.sampleBytes,
            hU = pU.widthDivisor,
            DU = pU.heightDivisor,
            vU = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (vU.sourceTop = Math.ceil(Math.trunc(UU.y || 0) / DU), vU.sourceHeight = Math.ceil(Math.trunc(UU.height || 0) / DU), vU.sourceLeftBytes = Math.floor(Math.trunc(UU.x || 0) / hU) * cU, vU.sourceWidthBytes = Math.floor(Math.trunc(UU.width || 0) / hU) * cU, void 0 !== aU) {
            const UU = aU[sU];
            if (UU.stride < vU.sourceWidthBytes) throw new TypeError(`Stride for plane ${sU} is too small.`);
            vU.destinationOffset = UU.offset, vU.destinationStride = UU.stride
          } else vU.destinationOffset = XU, vU.destinationStride = vU.sourceWidthBytes;
          const AU = vU.destinationStride * vU.sourceHeight + vU.destinationOffset;
          if (AU > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          HU.push(AU), XU = Math.max(XU, AU);
          for (let UU = 0; UU < sU; UU++) {
            const pU = dU[UU];
            if (!(HU[sU] <= pU.destinationOffset || HU[UU] <= vU.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          dU.push(vU)
        }
        return {
          allocationSize: XU,
          computedLayouts: dU
        }
      },
      ZU = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class xU {
      constructor() {
        this._referenceCount = 0
      }
    }
    class zU {
      get microsecondTimestamp() {
        return Math.trunc(EU.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(EU.v * this.duration)
      }
      constructor(UU) {
        if (this._closed = !1, LU(UU)) {
          if (null === UU.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = UU, this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = UU.numberOfFrames, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp / 1e6, this.duration = UU.numberOfFrames / UU.sampleRate
        } else if (UU instanceof xU) {
          if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), !ZU.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = UU.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = UU.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = UU.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = UU.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!UU || "object" !== typeof UU) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!ZU.has(UU.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(UU.sampleRate) || UU.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(UU.numberOfChannels) || 0 === UU.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(UU?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const pU = UU.data.byteLength / (BU(UU.format) * UU.numberOfChannels);
          if (!Number.isInteger(pU)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let aU;
          if (this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = pU, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp, this.duration = pU / UU.sampleRate, UU.data instanceof ArrayBuffer) aU = new Uint8Array(UU.data);
          else {
            if (!ArrayBuffer.isView(UU.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            aU = new Uint8Array(UU.data.buffer, UU.data.byteOffset, UU.data.byteLength)
          }
          const EU = this.numberOfFrames * this.numberOfChannels * BU(this.format);
          if (aU.byteLength < EU) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = aU
        }
        hU?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(UU) {
        if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
        if (!Number.isInteger(UU.planeIndex) || UU.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== UU.format && !ZU.has(UU.format)) throw new TypeError("Invalid format.");
        if (void 0 !== UU.frameOffset && (!Number.isInteger(UU.frameOffset) || UU.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== UU.frameCount && (!Number.isInteger(UU.frameCount) || UU.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const pU = UU.format ?? this.format,
          aU = UU.frameOffset ?? 0;
        if (aU >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const EU = void 0 !== UU.frameCount ? UU.frameCount : this.numberOfFrames - aU;
        if (EU > this.numberOfFrames - aU) throw new RangeError("frameCount out of range");
        const cU = BU(pU),
          XU = uU(pU);
        if (XU && UU.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!XU && 0 !== UU.planeIndex) throw new RangeError("planeIndex out of range");
        return (XU ? EU : EU * this.numberOfChannels) * cU
      }
      copyTo(UU, pU) {
        if (!(0, EU.ub)(UU)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!pU || "object" !== typeof pU) throw new TypeError("options must be an object.");
        if (!Number.isInteger(pU.planeIndex) || pU.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== pU.format && !ZU.has(pU.format)) throw new TypeError("Invalid format.");
        if (void 0 !== pU.frameOffset && (!Number.isInteger(pU.frameOffset) || pU.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== pU.frameCount && (!Number.isInteger(pU.frameCount) || pU.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: aU,
          frameCount: cU,
          frameOffset: XU
        } = pU;
        let {
          planeIndex: dU
        } = pU, HU = this.format;
        const sU = aU ?? this.format;
        if (!sU) throw new Error("Destination format not determined");
        const hU = this.numberOfFrames,
          DU = this.numberOfChannels,
          vU = XU ?? 0;
        if (vU >= hU) throw new RangeError("frameOffset out of range");
        const AU = void 0 !== cU ? cU : hU - vU;
        if (AU > hU - vU) throw new RangeError("frameCount out of range");
        const nU = BU(sU),
          MU = uU(sU);
        if (MU && dU >= DU) throw new RangeError("planeIndex out of range");
        if (!MU && 0 !== dU) throw new RangeError("planeIndex out of range");
        const KU = (MU ? AU : AU * DU) * nU;
        if (UU.byteLength < KU) throw new RangeError("Destination buffer is too small");
        const VU = (0, EU.Wc)(UU),
          bU = NU(sU);
        if (LU(this._data)) {
          if ((0, EU.Vb)() && DU > 2 && sU !== HU) return void SU(this._data, VU, HU, sU, DU, dU, vU, AU);
          try {
            return void this._data.copyTo(UU, {
              planeIndex: dU,
              frameOffset: vU,
              frameCount: AU,
              format: sU
            })
          } catch (qU) {
            if ("f32-planar" === sU) throw qU;
            HU = "f32-planar"
          }
        }
        const CU = YU(HU),
          rU = BU(HU),
          TU = uU(HU);
        let fU;
        if (this._data instanceof xU) {
          const UU = UU => {
            const pU = this._data.getDataPlane(UU);
            if (!(pU instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const aU = hU * rU * (TU ? 1 : DU);
            if (pU.byteLength !== aU) throw new TypeError(`Data plane ${UU} has invalid size. Expected exactly ${aU} bytes, got ${pU.byteLength} bytes.`);
            return pU
          };
          if (TU)
            if (MU) fU = UU(dU), dU = 0;
            else {
              fU = new Uint8Array(hU * rU * DU);
              for (let pU = 0; pU < DU; pU++) {
                const aU = UU(pU);
                fU.set(aU, pU * hU * rU)
              }
            }
          else fU = UU(0)
        } else if (this._data instanceof Uint8Array) fU = this._data;
        else if ((0, EU.L)("f32-planar" === HU), MU) fU = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: dU
        })), this._data.copyTo(fU, {
          format: "f32-planar",
          planeIndex: dU
        }), dU = 0;
        else {
          fU = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * DU);
          for (let UU = 0; UU < DU; UU++) this._data.copyTo(fU.subarray(UU * hU * rU, (UU + 1) * hU * rU), {
            format: "f32-planar",
            planeIndex: UU
          })
        }
        const WU = (0, EU.Wc)(fU);
        for (let EU = 0; EU < AU; EU++)
          if (MU) {
            let UU;
            UU = TU ? (dU * hU + (EU + vU)) * rU : ((EU + vU) * DU + dU) * rU;
            bU(VU, EU * nU, CU(WU, UU))
          } else
            for (let UU = 0; UU < DU; UU++) {
              let pU;
              pU = TU ? (UU * hU + (EU + vU)) * rU : ((EU + vU) * DU + UU) * rU;
              bU(VU, (EU * DU + UU) * nU, CU(WU, pU))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof xU) {
          const UU = new zU(this._data);
          return UU.setTimestamp(this.timestamp), UU
        }
        if (LU(this._data)) {
          const UU = new zU(this._data.clone());
          return UU.setTimestamp(this.timestamp), UU
        }
        return new zU({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(UU) || UU < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(pU) || pU < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (UU > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (pU > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (pU < UU) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const aU = pU - UU,
          EU = BU(this.format);
        let cU;
        if (uU(this.format)) {
          const pU = aU * EU;
          if (cU = new Uint8Array(pU * this.numberOfChannels), aU > 0)
            for (let EU = 0; EU < this.numberOfChannels; EU++) this.copyTo(cU.subarray(EU * pU, (EU + 1) * pU), {
              planeIndex: EU,
              format: this.format,
              frameOffset: UU,
              frameCount: aU
            })
        } else cU = new Uint8Array(aU * this.numberOfChannels * EU), aU > 0 && this.copyTo(cU, {
          planeIndex: 0,
          format: this.format,
          frameOffset: UU,
          frameCount: aU
        });
        return new zU({
          data: cU,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + UU / this.sampleRate
        })
      }
      close() {
        this._closed || (hU?.unregister(this), this._data instanceof xU ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : LU(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof xU ? this._createAudioDataFromData() : LU(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (uU(this.format)) {
          const UU = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            pU = new ArrayBuffer(UU * this.numberOfChannels);
          for (let aU = 0; aU < this.numberOfChannels; aU++) this.copyTo(new Uint8Array(pU, aU * UU, UU), {
            planeIndex: aU,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: pU
          })
        } {
          const UU = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(UU, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: UU
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const UU = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          pU = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let aU = 0; aU < this.numberOfChannels; aU++) this.copyTo(pU, {
          planeIndex: aU,
          format: "f32-planar"
        }), UU.copyToChannel(pU, aU);
        return UU
      }
      setTimestamp(UU) {
        if (!Number.isFinite(UU)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = UU
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(UU, pU) {
        if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const aU = UU.numberOfChannels,
          EU = UU.sampleRate,
          cU = UU.length,
          XU = Math.floor(24e4 / aU);
        let dU = 0,
          HU = cU;
        for (; HU > 0;) {
          const cU = Math.min(XU, HU),
            sU = new Float32Array(aU * cU);
          for (let pU = 0; pU < aU; pU++) UU.copyFromChannel(sU.subarray(pU * cU, (pU + 1) * cU), pU, dU);
          yield new zU({
            format: "f32-planar",
            sampleRate: EU,
            numberOfFrames: cU,
            numberOfChannels: aU,
            timestamp: pU + dU / EU,
            data: sU
          }), dU += cU, HU -= cU
        }
      }
      static fromAudioBuffer(UU, pU) {
        if (!(UU instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const aU = UU.numberOfChannels,
          EU = UU.sampleRate,
          cU = UU.length,
          XU = Math.floor(24e4 / aU);
        let dU = 0,
          HU = cU;
        const sU = [];
        for (; HU > 0;) {
          const cU = Math.min(XU, HU),
            hU = new Float32Array(aU * cU);
          for (let pU = 0; pU < aU; pU++) UU.copyFromChannel(hU.subarray(pU * cU, (pU + 1) * cU), pU, dU);
          const DU = new zU({
            format: "f32-planar",
            sampleRate: EU,
            numberOfFrames: cU,
            numberOfChannels: aU,
            timestamp: pU + dU / EU,
            data: hU
          });
          sU.push(DU), dU += cU, HU -= cU
        }
        return sU
      }
    }
    const BU = UU => {
        switch (UU) {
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
      uU = UU => {
        switch (UU) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      YU = UU => {
        switch (UU) {
          case "u8":
          case "u8-planar":
            return (UU, pU) => (UU.getUint8(pU) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (UU, pU) => UU.getInt16(pU, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (UU, pU) => UU.getInt32(pU, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (UU, pU) => UU.getFloat32(pU, !0)
        }
      },
      NU = UU => {
        switch (UU) {
          case "u8":
          case "u8-planar":
            return (UU, pU, aU) => UU.setUint8(pU, (0, EU.X)(Math.round(128 * aU) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (UU, pU, aU) => UU.setInt16(pU, (0, EU.X)(Math.round(32768 * aU), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (UU, pU, aU) => UU.setInt32(pU, (0, EU.X)(Math.round(2147483648 * aU), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (UU, pU, aU) => UU.setFloat32(pU, aU, !0)
        }
      },
      LU = UU => "undefined" !== typeof AudioData && UU instanceof AudioData,
      GU = UU => {
        switch (UU) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return UU
        }
      },
      SU = (UU, pU, aU, cU, XU, dU, HU, sU) => {
        const hU = YU(aU),
          DU = NU(cU),
          vU = BU(aU),
          AU = BU(cU),
          nU = uU(aU);
        if (uU(cU))
          if (nU) {
            const cU = new ArrayBuffer(sU * vU),
              XU = (0, EU.Wc)(cU);
            UU.copyTo(cU, {
              planeIndex: dU,
              frameOffset: HU,
              frameCount: sU,
              format: aU
            });
            for (let UU = 0; UU < sU; UU++) {
              DU(pU, UU * AU, hU(XU, UU * vU))
            }
          } else {
            const cU = new ArrayBuffer(sU * XU * vU),
              nU = (0, EU.Wc)(cU);
            UU.copyTo(cU, {
              planeIndex: 0,
              frameOffset: HU,
              frameCount: sU,
              format: aU
            });
            for (let UU = 0; UU < sU; UU++) {
              DU(pU, UU * AU, hU(nU, (UU * XU + dU) * vU))
            }
          }
        else if (nU) {
          const cU = new ArrayBuffer(sU * vU),
            dU = (0, EU.Wc)(cU);
          for (let EU = 0; EU < XU; EU++) {
            UU.copyTo(cU, {
              planeIndex: EU,
              frameOffset: HU,
              frameCount: sU,
              format: aU
            });
            for (let UU = 0; UU < sU; UU++) {
              DU(pU, (UU * XU + EU) * AU, hU(dU, UU * vU))
            }
          }
        } else {
          const cU = new ArrayBuffer(sU * XU * vU),
            dU = (0, EU.Wc)(cU);
          UU.copyTo(cU, {
            planeIndex: 0,
            frameOffset: HU,
            frameCount: sU,
            format: aU
          });
          for (let UU = 0; UU < sU; UU++)
            for (let aU = 0; aU < XU; aU++) {
              const EU = UU * XU + aU;
              DU(pU, EU * AU, hU(dU, EU * vU))
            }
        }
      },
      iU = (UU, pU) => {
        const aU = UU.allocationSize({
            format: pU,
            planeIndex: 0
          }),
          EU = new ArrayBuffer(aU);
        return UU.copyTo(EU, {
          format: pU,
          planeIndex: 0
        }), new zU({
          data: EU,
          format: pU,
          numberOfChannels: UU.numberOfChannels,
          sampleRate: UU.sampleRate,
          timestamp: UU.timestamp,
          duration: UU.duration
        })
      }
  },
  43922: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      d: () => hU,
      e: () => XU,
      i: () => sU
    });
    const EU = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      cU = /^WEBVTT(.|\n)*?\n{2}/,
      XU = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class dU {
      constructor(UU) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = UU
      }
      parse(UU) {
        let pU;
        if (UU = UU.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), EU.lastIndex = 0, !this.preambleText) {
          if (!cU.test(UU)) throw new Error("WebVTT preamble incorrect.");
          pU = EU.exec(UU);
          const aU = UU.slice(0, pU?.index ?? UU.length).trimEnd();
          if (!aU) throw new Error("No WebVTT preamble provided.");
          this.preambleText = aU, pU && (UU = UU.slice(pU.index), EU.lastIndex = 0)
        }
        for (; pU = EU.exec(UU);) {
          const aU = UU.slice(0, pU.index),
            cU = pU[1],
            XU = pU.index + pU[0].length,
            dU = UU.indexOf("\n", XU) + 1,
            HU = UU.slice(XU, dU).trim();
          let hU = UU.indexOf("\n\n", XU); - 1 === hU && (hU = UU.length);
          const DU = sU(pU[2]),
            vU = sU(pU[3]) - DU,
            AU = UU.slice(dU, hU).trim();
          UU = UU.slice(hU).trimStart(), EU.lastIndex = 0;
          const nU = {
              timestamp: DU / 1e3,
              duration: vU / 1e3,
              text: AU,
              identifier: cU,
              settings: HU,
              notes: aU
            },
            MU = {};
          this.preambleEmitted || (MU.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(nU, MU)
        }
      }
    }
    const HU = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      sU = UU => {
        const pU = HU.exec(UU);
        if (!pU) throw new Error("Expected match.");
        return 36e5 * Number(pU[1] || "0") + 6e4 * Number(pU[2]) + 1e3 * Number(pU[3]) + Number(pU[4])
      },
      hU = UU => {
        const pU = Math.floor(UU / 36e5),
          aU = Math.floor(UU % 36e5 / 6e4),
          EU = Math.floor(UU % 6e4 / 1e3),
          cU = UU % 1e3;
        return pU.toString().padStart(2, "0") + ":" + aU.toString().padStart(2, "0") + ":" + EU.toString().padStart(2, "0") + "." + cU.toString().padStart(3, "0")
      }
  },
  43933: (UU, pU, aU) => {
    var EU;
    aU.d(pU, {
      c: () => hU,
      g: () => DU,
      k: () => AU,
      m: () => dU
    });
    var cU = aU(43938),
      XU = aU(43871);
    "undefined" !== typeof(EU || (EU = aU.t(cU, 2))) && (EU || (EU = aU.t(cU, 2)));
    class dU extends XU.o {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(UU) {
        !1 !== this._monotonicity && (this._monotonicity = UU)
      }
      _dispatchWrite(UU, pU) {
        this.onwrite?.(UU, pU), this._emit("write", {
          start: UU,
          end: pU
        })
      }
      slice(UU) {
        if (!Number.isInteger(UU) || UU < 0) throw new TypeError("offset must be a non-negative integer.");
        return new vU(this, UU)
      }
    }
    const HU = 65536,
      sU = 2 ** 32;
    class hU extends dU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !UU || "object" !== typeof UU) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== UU.onFinalize && "function" !== typeof UU.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = UU, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(HU, {
            maxByteLength: sU
          })
        } catch {
          this._buffer = new ArrayBuffer(HU), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(HU);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(UU) {
        let pU = this._buffer.byteLength;
        for (; pU < UU;) pU *= 2;
        if (pU !== this._buffer.byteLength) {
          if (pU > sU) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(pU);
          else {
            const UU = new ArrayBuffer(pU),
              aU = new Uint8Array(UU);
            aU.set(this._bytes, 0), this._buffer = UU, this._bytes = aU
          }
        }
      }
      _start() {}
      _write(UU, pU) {
        this._ensureSize(pU + UU.byteLength), this._bytes.set(UU, pU), this._maxPos = Math.max(this._maxPos, pU + UU.byteLength), this._dispatchWrite(pU, pU + UU.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(UU, pU) {
        return this._bytes.slice(UU, pU)
      }
    }
    class DU extends dU {
      _start() {}
      _write(UU, pU) {
        this._dispatchWrite(pU, pU + UU.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class vU extends dU {
      constructor(UU, pU) {
        super(), this._baseTarget = UU, this._offset = pU
      }
      _start() {}
      _write(UU, pU) {
        this._baseTarget._write(UU, this._offset + pU), this._dispatchWrite(pU, pU + UU.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(UU) {
        super._setMonotonicity(UU), this._baseTarget._setMonotonicity(UU)
      }
    }
    class AU {
      constructor(UU, pU) {
        if (this.rootPath = UU, this.getTarget = pU, "string" !== typeof UU) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof pU) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43920: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = "Mediabunny v1.61.3"
  },
  43929: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    var EU = aU(43871);
    class cU {
      constructor(UU, pU) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, UU._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = UU, UU._setMonotonicity(pU), UU._writerAcquired = !0
      }
      start() {
        (0, EU.L)(!this.started), this.target._start(), this.started = !0
      }
      write(UU) {
        (0, EU.L)(this.started && !this.finalized), this.maybeTrackWrites(UU), this.target._write(UU, this.pos), this.pos += UU.byteLength
      }
      seek(UU) {
        this.pos = UU
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, EU.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, EU.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(UU) {
        if (!this.trackedWrites) return;
        let pU = this.getPos();
        if (pU < this.trackedStart) {
          if (pU + UU.byteLength <= this.trackedStart) return;
          UU = UU.subarray(this.trackedStart - pU), pU = 0
        }
        const aU = pU + UU.byteLength - this.trackedStart;
        let EU = this.trackedWrites.byteLength;
        for (; EU < aU;) EU *= 2;
        if (EU !== this.trackedWrites.byteLength) {
          const UU = new Uint8Array(EU);
          UU.set(this.trackedWrites, 0), this.trackedWrites = UU
        }
        this.trackedWrites.set(UU, pU - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, pU + UU.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const UU = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, UU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);