/*! For license information please see 6mv4m.293.cb4ad1bc.chunk.js.LICENSE.txt */
export const id = 293;
export const ids = [293];
export const modules = {
  42333: (EE, mE, XE) => {
    function uE() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function OE(EE) {
      return EE instanceof Uint8Array && (!uE() || !Buffer.isBuffer(EE))
    }

    function pE(EE) {
      return EE instanceof ArrayBuffer
    }

    function lE(EE) {
      return !!uE() && Buffer.isBuffer(EE)
    }
    var UE = XE(42337).e,
      DE = XE(42342).e,
      qE = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    mE.b = function(EE) {
      if (!OE(EE) && !pE(EE) && !lE(EE)) throw new TypeError(qE);
      var mE = !1,
        XE = !1;
      OE(EE) ? mE = !0 : pE(EE) && (XE = !0, EE = new Uint8Array(EE));
      var uE, UE, CE, IE = new DE(EE),
        cE = IE.maxCompressedLength();
      if (mE ? (uE = new Uint8Array(cE), CE = IE.compressToBuffer(uE)) : XE ? (uE = new ArrayBuffer(cE), UE = new Uint8Array(uE), CE = IE.compressToBuffer(UE)) : (uE = Buffer.alloc(cE), CE = IE.compressToBuffer(uE)), !uE.slice) {
        var LE = new Uint8Array(Array.prototype.slice.call(uE, 0, CE));
        if (mE) return LE;
        if (XE) return LE.buffer;
        throw new Error("Not implemented")
      }
      return uE.slice(0, CE)
    }
  },
  42342: (EE, mE) => {
    var XE = new Array(15);

    function uE(EE, mE) {
      return 506832829 * EE >>> mE
    }

    function OE(EE, mE) {
      return EE[mE] + (EE[mE + 1] << 8) + (EE[mE + 2] << 16) + (EE[mE + 3] << 24)
    }

    function pE(EE, mE, XE) {
      return EE[mE] === EE[XE] && EE[mE + 1] === EE[XE + 1] && EE[mE + 2] === EE[XE + 2] && EE[mE + 3] === EE[XE + 3]
    }

    function lE(EE, mE, XE, uE, OE) {
      return XE <= 60 ? (uE[OE] = XE - 1 << 2, OE += 1) : XE < 256 ? (uE[OE] = 240, uE[OE + 1] = XE - 1, OE += 2) : (uE[OE] = 244, uE[OE + 1] = XE - 1 & 255, uE[OE + 2] = XE - 1 >>> 8, OE += 3),
        function(EE, mE, XE, uE, OE) {
          var pE;
          for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
        }(EE, mE, uE, OE, XE), OE + XE
    }

    function UE(EE, mE, XE, uE) {
      return uE < 12 && XE < 2048 ? (EE[mE] = 1 + (uE - 4 << 2) + (XE >>> 8 << 5), EE[mE + 1] = 255 & XE, mE + 2) : (EE[mE] = 2 + (uE - 1 << 2), EE[mE + 1] = 255 & XE, EE[mE + 2] = XE >>> 8, mE + 3)
    }

    function DE(EE, mE, XE, uE) {
      for (; uE >= 68;) mE = UE(EE, mE, XE, 64), uE -= 64;
      return uE > 64 && (mE = UE(EE, mE, XE, 60), uE -= 60), UE(EE, mE, XE, uE)
    }

    function qE(EE, mE, UE, qE, CE) {
      for (var IE = 1; 1 << IE <= UE && IE <= 14;) IE += 1;
      var cE = 32 - (IE -= 1);
      "undefined" === typeof XE[IE] && (XE[IE] = new Uint16Array(1 << IE));
      var LE, ME = XE[IE];
      for (LE = 0; LE < ME.length; LE++) ME[LE] = 0;
      var eE, AE, PE, oE, JE, TE, yE, bE, HE, hE, jE = mE + UE,
        zE = mE,
        QE = mE,
        SE = !0;
      if (UE >= 15)
        for (eE = jE - 15, PE = uE(OE(EE, mE += 1), cE); SE;) {
          TE = 32, oE = mE;
          do {
            if (AE = PE, yE = TE >>> 5, TE += 1, oE = (mE = oE) + yE, mE > eE) {
              SE = !1;
              break
            }
            PE = uE(OE(EE, oE), cE), JE = zE + ME[AE], ME[AE] = mE - zE
          } while (!pE(EE, mE, JE));
          if (!SE) break;
          CE = lE(EE, QE, mE - QE, qE, CE);
          do {
            for (bE = mE, HE = 4; mE + HE < jE && EE[mE + HE] === EE[JE + HE];) HE += 1;
            if (mE += HE, CE = DE(qE, CE, bE - JE, HE), QE = mE, mE >= eE) {
              SE = !1;
              break
            }
            ME[uE(OE(EE, mE - 1), cE)] = mE - 1 - zE, JE = zE + ME[hE = uE(OE(EE, mE), cE)], ME[hE] = mE - zE
          } while (pE(EE, mE, JE));
          if (!SE) break;
          PE = uE(OE(EE, mE += 1), cE)
        }
      return QE < jE && (CE = lE(EE, QE, jE - QE, qE, CE)), CE
    }

    function CE(EE) {
      this.array = EE
    }
    CE.prototype.maxCompressedLength = function() {
      var EE = this.array.length;
      return 32 + EE + Math.floor(EE / 6)
    }, CE.prototype.compressToBuffer = function(EE) {
      var mE, XE = this.array,
        uE = XE.length,
        OE = 0,
        pE = 0;
      for (pE = function(EE, mE, XE) {
          do {
            mE[XE] = 127 & EE, (EE >>>= 7) > 0 && (mE[XE] += 128), XE += 1
          } while (EE > 0);
          return XE
        }(uE, EE, pE); OE < uE;) pE = qE(XE, OE, mE = Math.min(uE - OE, 65536), EE, pE), OE += mE;
      return pE
    }, mE.e = CE
  },
  42337: (EE, mE) => {
    var XE = [0, 255, 65535, 16777215, 4294967295];

    function uE(EE, mE, XE, uE, OE) {
      var pE;
      for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
    }

    function OE(EE, mE, XE, uE) {
      var OE;
      for (OE = 0; OE < uE; OE++) EE[mE + OE] = EE[mE - XE + OE]
    }

    function pE(EE) {
      this.array = EE, this.pos = 0
    }
    pE.prototype.readUncompressedLength = function() {
      for (var EE, mE, XE = 0, uE = 0; uE < 32 && this.pos < this.array.length;) {
        if (EE = this.array[this.pos], this.pos += 1, (mE = 127 & EE) << uE >>> uE !== mE) return -1;
        if (XE |= mE << uE, EE < 128) return XE;
        uE += 7
      }
      return -1
    }, pE.prototype.uncompressToBuffer = function(EE) {
      for (var mE, pE, lE, UE, DE = this.array, qE = DE.length, CE = this.pos, IE = 0; CE < DE.length;)
        if (mE = DE[CE], CE += 1, 0 === (3 & mE)) {
          if ((pE = 1 + (mE >>> 2)) > 60) {
            if (CE + 3 >= qE) return !1;
            lE = pE - 60, pE = 1 + ((pE = DE[CE] + (DE[CE + 1] << 8) + (DE[CE + 2] << 16) + (DE[CE + 3] << 24)) & XE[lE]), CE += lE
          }
          if (CE + pE > qE) return !1;
          uE(DE, CE, EE, IE, pE), CE += pE, IE += pE
        } else {
          switch (3 & mE) {
            case 1:
              pE = 4 + (mE >>> 2 & 7), UE = DE[CE] + (mE >>> 5 << 8), CE += 1;
              break;
            case 2:
              if (CE + 1 >= qE) return !1;
              pE = 1 + (mE >>> 2), UE = DE[CE] + (DE[CE + 1] << 8), CE += 2;
              break;
            case 3:
              if (CE + 3 >= qE) return !1;
              pE = 1 + (mE >>> 2), UE = DE[CE] + (DE[CE + 1] << 8) + (DE[CE + 2] << 16) + (DE[CE + 3] << 24), CE += 4
          }
          if (0 === UE || UE > IE) return !1;
          OE(EE, IE, UE, pE), IE += pE
        } return !0
    }, mE.e = pE
  },
  41081: EE => {
    EE.exports = function(EE, mE, XE, uE) {
      var OE = self || window;
      try {
        try {
          var pE;
          try {
            pE = new OE.Blob([EE])
          } catch (qE) {
            (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
          }
          var lE = OE.URL || OE.webkitURL,
            UE = lE.createObjectURL(pE),
            DE = new OE[mE](UE, XE);
          return lE.revokeObjectURL(UE), DE
        } catch (qE) {
          return new OE[mE]("data:application/javascript,".concat(encodeURIComponent(EE)), XE)
        }
      } catch (qE) {
        if (!uE) throw Error("Inline worker is not supported");
        return new OE[mE](uE, XE)
      }
    }
  },
  42486: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      i: () => OE,
      m: () => qE,
      o: () => LE,
      p: () => lE,
      s: () => ME
    });
    var uE = XE(42492);
    const OE = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      pE = [-1, 1, 2, 3, 4, 5, 6, 8],
      lE = EE => {
        if (!EE || EE.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const mE = new uE.c(EE),
          XE = UE(mE),
          {
            frequencyIndex: OE,
            sampleRate: lE
          } = DE(mE),
          qE = mE.readBits(4);
        let CE = null;
        qE >= 1 && qE <= 7 && (CE = pE[qE]);
        let IE = XE,
          cE = !1,
          LE = lE;
        if (5 === XE || 29 === XE) cE = 29 === XE, LE = DE(mE).sampleRate, IE = UE(mE), 22 === IE && mE.skipBits(4);
        else
          for (; mE.getBitsLeft() > 15;) {
            const EE = mE.pos;
            if (695 === mE.readBits(11)) {
              5 === UE(mE) && mE.readBits(1) && (LE = DE(mE).sampleRate, mE.getBitsLeft() > 11 && 1352 === mE.readBits(11) && (cE = !!mE.readBits(1)));
              break
            }
            mE.pos = EE + 1
          }
        return null !== CE && CE > 1 && (cE = !1), {
          objectType: XE,
          coreObjectType: IE,
          frequencyIndex: OE,
          channelConfiguration: qE,
          outputSampleRate: LE,
          outputNumberOfChannels: cE && 1 === CE ? 2 : CE
        }
      },
      UE = EE => {
        const mE = EE.readBits(5);
        return 31 === mE ? 32 + EE.readBits(6) : mE
      },
      DE = EE => {
        const mE = EE.readBits(4);
        return 15 === mE ? {
          frequencyIndex: mE,
          sampleRate: EE.readBits(24)
        } : {
          frequencyIndex: mE,
          sampleRate: mE < OE.length ? OE[mE] : null
        }
      },
      qE = EE => {
        const mE = 5 === EE.objectType || 29 === EE.objectType,
          XE = 29 === EE.objectType,
          OE = mE ? EE.outputSampleRate / 2 : EE.outputSampleRate,
          lE = XE ? 1 : EE.outputNumberOfChannels,
          UE = pE.indexOf(lE);
        if (-1 === UE) throw new TypeError(`Unsupported number of channels: ${EE.outputNumberOfChannels}`);
        let DE = 16;
        EE.objectType >= 32 && (DE += 6), 15 === cE(OE) && (DE += 24), mE && (DE += 9, 15 === cE(EE.outputSampleRate) && (DE += 24));
        const qE = Math.ceil(DE / 8),
          LE = new Uint8Array(qE),
          ME = new uE.c(LE);
        return CE(ME, EE.objectType), IE(ME, OE), ME.writeBits(4, UE), mE && (IE(ME, EE.outputSampleRate), CE(ME, 2)), ME.writeBits(3, 0), LE
      },
      CE = (EE, mE) => {
        mE < 32 ? EE.writeBits(5, mE) : (EE.writeBits(5, 31), EE.writeBits(6, mE - 32))
      },
      IE = (EE, mE) => {
        const XE = cE(mE);
        EE.writeBits(4, XE), 15 === XE && EE.writeBits(24, mE)
      },
      cE = EE => {
        const mE = OE.indexOf(EE);
        return -1 === mE ? 15 : mE
      },
      LE = EE => {
        const mE = new Uint8Array(7),
          XE = new uE.c(mE),
          {
            coreObjectType: OE,
            frequencyIndex: pE,
            channelConfiguration: lE
          } = EE,
          UE = OE - 1;
        return XE.writeBits(12, 4095), XE.writeBits(1, 0), XE.writeBits(2, 0), XE.writeBits(1, 1), XE.writeBits(2, UE), XE.writeBits(4, pE), XE.writeBits(1, 0), XE.writeBits(3, lE), XE.writeBits(1, 0), XE.writeBits(1, 0), XE.writeBits(1, 0), XE.writeBits(1, 0), XE.skipBits(13), XE.writeBits(11, 2047), XE.writeBits(2, 0), {
          header: mE,
          bitstream: XE
        }
      },
      ME = (EE, mE) => {
        EE.pos = 30, EE.writeBits(13, mE)
      }
  },
  42492: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    class uE {
      constructor(EE) {
        this.bytes = EE, this.pos = 0
      }
      seekToByte(EE) {
        this.pos = 8 * EE
      }
      readBit() {
        const EE = Math.floor(this.pos / 8),
          mE = this.bytes[EE] ?? 0,
          XE = 7 - (7 & this.pos),
          uE = (mE & 1 << XE) >> XE;
        return this.pos++, uE
      }
      readBits(EE) {
        if (1 === EE) return this.readBit();
        let mE = 0;
        for (let XE = 0; XE < EE; XE++) mE <<= 1, mE |= this.readBit();
        return mE
      }
      writeBits(EE, mE) {
        const XE = this.pos + EE;
        for (let uE = this.pos; uE < XE; uE++) {
          const EE = Math.floor(uE / 8);
          let OE = this.bytes[EE];
          const pE = 7 - (7 & uE);
          OE &= ~(1 << pE), OE |= (mE & 1 << XE - uE - 1) >> XE - uE - 1 << pE, this.bytes[EE] = OE
        }
        this.pos = XE
      }
      copyBits(EE, mE) {
        let XE = 0;
        for (; XE < EE - 7; XE += 8) this.writeBits(8, mE.readBits(8));
        const uE = EE - XE;
        uE > 0 && this.writeBits(uE, mE.readBits(uE))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const EE = this.pos / 8,
          mE = this.bytes[EE] ?? 0;
        return this.pos += 8, mE
      }
      skipBits(EE) {
        this.pos += EE
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const EE = new uE(this.bytes);
        return EE.pos = this.pos, EE
      }
    }
  },
  42509: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => tE,
      h: () => DE,
      l: () => Em,
      m: () => ZE,
      o: () => qE,
      r: () => vE,
      t: () => Mm,
      v: () => PE,
      z: () => oE,
      C: () => dE,
      D: () => yE,
      E: () => WE,
      G: () => rE,
      L: () => GE,
      J: () => JE,
      N: () => QE,
      O: () => ME,
      R: () => zE,
      S: () => FE,
      V: () => cE,
      X: () => LE,
      $: () => aE,
      bb: () => Im,
      fb: () => Xm,
      ib: () => kE,
      kb: () => nE,
      ob: () => YE,
      sb: () => TE,
      vb: () => gE
    });
    var uE = XE(42501),
      OE = XE(42473),
      pE = XE(42517);
    const lE = [48e3, 44100, 32e3],
      UE = [24e3, 22050, 16e3];
    var DE, qE, CE = XE(42492),
      IE = XE(42523);
    ! function(EE) {
      EE[EE.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", EE[EE.SLICE_DPA = 2] = "SLICE_DPA", EE[EE.SLICE_DPB = 3] = "SLICE_DPB", EE[EE.SLICE_DPC = 4] = "SLICE_DPC", EE[EE.IDR = 5] = "IDR", EE[EE.SEI = 6] = "SEI", EE[EE.SPS = 7] = "SPS", EE[EE.PPS = 8] = "PPS", EE[EE.AUD = 9] = "AUD", EE[EE.SPS_EXT = 13] = "SPS_EXT"
    }(DE || (DE = {})),
    function(EE) {
      EE[EE.RASL_N = 8] = "RASL_N", EE[EE.RASL_R = 9] = "RASL_R", EE[EE.BLA_W_LP = 16] = "BLA_W_LP", EE[EE.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", EE[EE.VPS_NUT = 32] = "VPS_NUT", EE[EE.SPS_NUT = 33] = "SPS_NUT", EE[EE.PPS_NUT = 34] = "PPS_NUT", EE[EE.AUD_NUT = 35] = "AUD_NUT", EE[EE.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", EE[EE.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(qE || (qE = {}));
    const cE = function*(EE) {
        let mE = 0,
          XE = -1;
        for (; mE < EE.length - 2;) {
          const uE = EE.indexOf(0, mE);
          if (-1 === uE || uE >= EE.length - 2) break;
          mE = uE;
          let OE = 0;
          mE + 3 < EE.length && 0 === EE[mE + 1] && 0 === EE[mE + 2] && 1 === EE[mE + 3] ? OE = 4 : 0 === EE[mE + 1] && 1 === EE[mE + 2] && (OE = 3), 0 !== OE ? (-1 !== XE && mE > XE && (yield {
            offset: XE,
            length: mE - XE
          }), XE = mE + OE, mE = XE) : mE++
        } - 1 !== XE && XE < EE.length && (yield {
          offset: XE,
          length: EE.length - XE
        })
      },
      LE = function*(EE, mE) {
        let XE = 0;
        const uE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
        for (; XE + mE <= EE.length;) {
          let EE;
          1 === mE ? EE = uE.getUint8(XE) : 2 === mE ? EE = uE.getUint16(XE, !1) : 3 === mE ? EE = (0, OE.yb)(uE, XE, !1) : ((0, OE.R)(4 === mE), EE = uE.getUint32(XE, !1)), XE += mE, yield {
            offset: XE,
            length: EE
          }, XE += EE
        }
      },
      ME = EE => 31 & EE,
      eE = EE => {
        const mE = [],
          XE = EE.length;
        for (let uE = 0; uE < XE; uE++) uE + 2 < XE && 0 === EE[uE] && 0 === EE[uE + 1] && 3 === EE[uE + 2] ? (mE.push(0, 0), uE += 2) : mE.push(EE[uE]);
        return new Uint8Array(mE)
      },
      AE = new Uint8Array([0, 0, 0, 1]),
      PE = EE => {
        const mE = EE.reduce(((EE, mE) => EE + AE.byteLength + mE.byteLength), 0),
          XE = new Uint8Array(mE);
        let uE = 0;
        for (const OE of EE) XE.set(AE, uE), uE += AE.byteLength, XE.set(OE, uE), uE += OE.byteLength;
        return XE
      },
      oE = (EE, mE) => {
        const XE = EE.reduce(((EE, XE) => EE + mE + XE.byteLength), 0),
          uE = new Uint8Array(XE);
        let pE = 0;
        for (const lE of EE) {
          const EE = new DataView(uE.buffer, uE.byteOffset, uE.byteLength);
          switch (mE) {
            case 1:
              EE.setUint8(pE, lE.byteLength);
              break;
            case 2:
              EE.setUint16(pE, lE.byteLength, !1);
              break;
            case 3:
              (0, OE.dd)(EE, pE, lE.byteLength, !1);
              break;
            case 4:
              EE.setUint32(pE, lE.byteLength, !1)
          }
          pE += mE, uE.set(lE, pE), pE += lE.byteLength
        }
        return uE
      },
      JE = EE => {
        try {
          const mE = [],
            XE = [],
            uE = [];
          for (const OE of cE(EE)) {
            const pE = EE.subarray(OE.offset, OE.offset + OE.length),
              lE = ME(pE[0]);
            lE === DE.SPS ? mE.push(pE) : lE === DE.PPS ? XE.push(pE) : lE === DE.SPS_EXT && uE.push(pE)
          }
          if (0 === mE.length) return null;
          if (0 === XE.length) return null;
          const pE = mE[0],
            lE = HE(pE);
          (0, OE.R)(null !== lE);
          const UE = 100 === lE.profileIdc || 110 === lE.profileIdc || 122 === lE.profileIdc || 144 === lE.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: lE.profileIdc,
            profileCompatibility: lE.constraintFlags,
            avcLevelIndication: lE.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: mE,
            pictureParameterSets: XE,
            chromaFormat: UE ? lE.chromaFormatIdc : null,
            bitDepthLumaMinus8: UE ? lE.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: UE ? lE.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: UE ? uE : null
          }
        } catch (mE) {
          return pE.d._error("Error building AVC Decoder Configuration Record:", mE), null
        }
      },
      TE = EE => {
        const mE = [];
        mE.push(EE.configurationVersion), mE.push(EE.avcProfileIndication), mE.push(EE.profileCompatibility), mE.push(EE.avcLevelIndication), mE.push(252 | 3 & EE.lengthSizeMinusOne), mE.push(224 | 31 & EE.sequenceParameterSets.length);
        for (const XE of EE.sequenceParameterSets) {
          const EE = XE.byteLength;
          mE.push(EE >> 8), mE.push(255 & EE);
          for (let uE = 0; uE < EE; uE++) mE.push(XE[uE])
        }
        mE.push(EE.pictureParameterSets.length);
        for (const XE of EE.pictureParameterSets) {
          const EE = XE.byteLength;
          mE.push(EE >> 8), mE.push(255 & EE);
          for (let uE = 0; uE < EE; uE++) mE.push(XE[uE])
        }
        if ((100 === EE.avcProfileIndication || 110 === EE.avcProfileIndication || 122 === EE.avcProfileIndication || 144 === EE.avcProfileIndication) && null !== EE.chromaFormat) {
          (0, OE.R)(null !== EE.bitDepthLumaMinus8), (0, OE.R)(null !== EE.bitDepthChromaMinus8), (0, OE.R)(null !== EE.sequenceParameterSetExt), mE.push(252 | 3 & EE.chromaFormat), mE.push(248 | 7 & EE.bitDepthLumaMinus8), mE.push(248 | 7 & EE.bitDepthChromaMinus8), mE.push(EE.sequenceParameterSetExt.length);
          for (const XE of EE.sequenceParameterSetExt) {
            const EE = XE.byteLength;
            mE.push(EE >> 8), mE.push(255 & EE);
            for (let uE = 0; uE < EE; uE++) mE.push(XE[uE])
          }
        }
        return new Uint8Array(mE)
      },
      yE = EE => {
        try {
          const mE = (0, OE.qd)(EE);
          let XE = 0;
          const uE = mE.getUint8(XE++),
            pE = mE.getUint8(XE++),
            lE = mE.getUint8(XE++),
            UE = mE.getUint8(XE++),
            DE = 3 & mE.getUint8(XE++),
            qE = 31 & mE.getUint8(XE++),
            CE = [];
          for (let OE = 0; OE < qE; OE++) {
            const uE = mE.getUint16(XE, !1);
            XE += 2, CE.push(EE.subarray(XE, XE + uE)), XE += uE
          }
          const IE = mE.getUint8(XE++),
            cE = [];
          for (let OE = 0; OE < IE; OE++) {
            const uE = mE.getUint16(XE, !1);
            XE += 2, cE.push(EE.subarray(XE, XE + uE)), XE += uE
          }
          const LE = {
            configurationVersion: uE,
            avcProfileIndication: pE,
            profileCompatibility: lE,
            avcLevelIndication: UE,
            lengthSizeMinusOne: DE,
            sequenceParameterSets: CE,
            pictureParameterSets: cE,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === pE || 110 === pE || 122 === pE || 144 === pE) && XE + 4 <= EE.length) {
            const uE = 3 & mE.getUint8(XE++),
              OE = 7 & mE.getUint8(XE++),
              pE = 7 & mE.getUint8(XE++),
              lE = mE.getUint8(XE++);
            LE.chromaFormat = uE, LE.bitDepthLumaMinus8 = OE, LE.bitDepthChromaMinus8 = pE;
            const UE = [];
            for (let DE = 0; DE < lE; DE++) {
              const uE = mE.getUint16(XE, !1);
              XE += 2, UE.push(EE.subarray(XE, XE + uE)), XE += uE
            }
            LE.sequenceParameterSetExt = UE
          }
          return LE
        } catch (mE) {
          return pE.d._error("Error deserializing AVC Decoder Configuration Record:", mE), null
        }
      },
      bE = {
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
      HE = EE => {
        try {
          const mE = eE(EE),
            XE = new CE.c(mE);
          XE.skipBits(1), XE.skipBits(2);
          if (7 !== XE.readBits(5)) return null;
          const pE = XE.readAlignedByte(),
            lE = XE.readAlignedByte(),
            UE = XE.readAlignedByte();
          (0, OE.Jc)(XE);
          let DE = 1,
            qE = 0,
            IE = 0,
            cE = 0;
          if (100 === pE || 110 === pE || 122 === pE || 244 === pE || 44 === pE || 83 === pE || 86 === pE || 118 === pE || 128 === pE) {
            DE = (0, OE.Jc)(XE), 3 === DE && (cE = XE.readBits(1)), qE = (0, OE.Jc)(XE), IE = (0, OE.Jc)(XE), XE.skipBits(1);
            if (XE.readBits(1))
              for (let EE = 0; EE < (3 !== DE ? 8 : 12); EE++) {
                if (XE.readBits(1)) {
                  const mE = EE < 6 ? 16 : 64;
                  let uE = 8,
                    pE = 8;
                  for (let EE = 0; EE < mE; EE++) {
                    if (0 !== pE) {
                      pE = (uE + (0, OE.Kc)(XE) + 256) % 256
                    }
                    uE = 0 === pE ? uE : pE
                  }
                }
              }
          }(0, OE.Jc)(XE);
          const LE = (0, OE.Jc)(XE);
          if (0 === LE)(0, OE.Jc)(XE);
          else if (1 === LE) {
            XE.skipBits(1), (0, OE.Kc)(XE), (0, OE.Kc)(XE);
            const EE = (0, OE.Jc)(XE);
            for (let mE = 0; mE < EE; mE++)(0, OE.Kc)(XE)
          }(0, OE.Jc)(XE), XE.skipBits(1);
          const ME = (0, OE.Jc)(XE),
            AE = (0, OE.Jc)(XE),
            PE = 16 * (ME + 1),
            oE = 16 * (AE + 1);
          let JE = PE,
            TE = oE;
          const yE = XE.readBits(1);
          yE || XE.skipBits(1), XE.skipBits(1);
          if (XE.readBits(1)) {
            const EE = (0, OE.Jc)(XE),
              mE = (0, OE.Jc)(XE),
              uE = (0, OE.Jc)(XE),
              pE = (0, OE.Jc)(XE);
            let lE, UE;
            if (0 === (0 === cE ? DE : 0)) lE = 1, UE = 2 - yE;
            else {
              lE = 3 === DE ? 1 : 2, UE = (1 === DE ? 2 : 1) * (2 - yE)
            }
            JE -= lE * (EE + mE), TE -= UE * (uE + pE)
          }
          let HE = 2,
            jE = 2,
            zE = 2,
            QE = 0,
            SE = {
              num: 1,
              den: 1
            },
            iE = null,
            sE = null,
            RE = null,
            BE = null;
          const fE = XE.pos;
          if (XE.readBits(1)) {
            if (XE.readBits(1)) {
              const EE = XE.readBits(8);
              if (255 === EE) SE = {
                num: XE.readBits(16),
                den: XE.readBits(16)
              };
              else {
                const mE = bE[EE];
                mE && (SE = mE)
              }
            }
            XE.readBits(1) && XE.skipBits(1);
            if (XE.readBits(1)) {
              XE.skipBits(3), QE = XE.readBits(1);
              XE.readBits(1) && (HE = XE.readBits(8), jE = XE.readBits(8), zE = XE.readBits(8))
            }
            XE.readBits(1) && ((0, OE.Jc)(XE), (0, OE.Jc)(XE));
            XE.readBits(1) && (XE.skipBits(32), XE.skipBits(32), XE.skipBits(1));
            const EE = XE.readBits(1);
            EE && hE(XE);
            const mE = XE.readBits(1);
            mE && hE(XE), (EE || mE) && XE.skipBits(1), XE.skipBits(1), RE = XE.pos, BE = XE.readBits(1), BE && (XE.skipBits(1), (0, OE.Jc)(XE), (0, OE.Jc)(XE), (0, OE.Jc)(XE), (0, OE.Jc)(XE), iE = (0, OE.Jc)(XE), sE = (0, OE.Jc)(XE))
          }
          if (null === iE) {
            (0, OE.R)(null === sE);
            if (44 !== pE && 86 !== pE && 100 !== pE && 110 !== pE && 122 !== pE && 244 !== pE || !(16 & lE)) {
              const EE = ME + 1,
                mE = (2 - yE) * (AE + 1),
                XE = uE.e.find((EE => EE.level >= UE)) ?? (0, OE.oc)(uE.e),
                pE = Math.min(Math.floor(XE.maxDpbMbs / (EE * mE)), 16);
              iE = pE, sE = pE
            } else iE = 0, sE = 0
          }
          return (0, OE.R)(null !== sE), {
            emulationUnpreventedBytes: mE,
            profileIdc: pE,
            constraintFlags: lE,
            levelIdc: UE,
            frameMbsOnlyFlag: yE,
            chromaFormatIdc: DE,
            bitDepthLumaMinus8: qE,
            bitDepthChromaMinus8: IE,
            codedWidth: PE,
            codedHeight: oE,
            displayWidth: JE,
            displayHeight: TE,
            pixelAspectRatio: SE,
            colourPrimaries: HE,
            matrixCoefficients: zE,
            transferCharacteristics: jE,
            fullRangeFlag: QE,
            numReorderFrames: iE,
            maxDecFrameBuffering: sE,
            vuiParametersFlagBitOffset: fE,
            bitstreamRestrictionFlagBitOffset: RE,
            bitstreamRestrictionFlag: BE
          }
        } catch (mE) {
          return pE.d._error("Error parsing AVC SPS:", mE), null
        }
      },
      hE = EE => {
        const mE = (0, OE.Jc)(EE);
        EE.skipBits(4), EE.skipBits(4);
        for (let XE = 0; XE <= mE; XE++)(0, OE.Jc)(EE), (0, OE.Jc)(EE), EE.skipBits(1);
        EE.skipBits(5), EE.skipBits(5), EE.skipBits(5), EE.skipBits(5)
      },
      jE = (EE, mE) => {
        if (mE.description) {
          const XE = 3 & (0, OE.rd)(mE.description)[21];
          return LE(EE, XE + 1)
        }
        return cE(EE)
      },
      zE = EE => EE >> 1 & 63,
      QE = EE => {
        try {
          const mE = [],
            XE = [],
            uE = [],
            lE = [];
          for (const OE of cE(EE)) {
            const pE = EE.subarray(OE.offset, OE.offset + OE.length),
              UE = zE(pE[0]);
            UE === qE.VPS_NUT ? mE.push(pE) : UE === qE.SPS_NUT ? XE.push(pE) : UE === qE.PPS_NUT ? uE.push(pE) : UE !== qE.PREFIX_SEI_NUT && UE !== qE.SUFFIX_SEI_NUT || lE.push(pE)
          }
          if (0 === XE.length || 0 === uE.length) return null;
          const UE = (EE => {
            try {
              const mE = new CE.c(eE(EE));
              mE.skipBits(16), mE.readBits(4);
              const XE = mE.readBits(3),
                uE = mE.readBits(1),
                {
                  general_profile_space: pE,
                  general_tier_flag: lE,
                  general_profile_idc: UE,
                  general_profile_compatibility_flags: DE,
                  general_constraint_indicator_flags: qE,
                  general_level_idc: IE
                } = SE(mE, XE);
              (0, OE.Jc)(mE);
              const cE = (0, OE.Jc)(mE);
              let LE = 0;
              3 === cE && (LE = mE.readBits(1));
              const ME = (0, OE.Jc)(mE),
                AE = (0, OE.Jc)(mE);
              let PE = ME,
                oE = AE;
              if (mE.readBits(1)) {
                const EE = (0, OE.Jc)(mE),
                  XE = (0, OE.Jc)(mE),
                  uE = (0, OE.Jc)(mE),
                  pE = (0, OE.Jc)(mE);
                let lE = 1,
                  UE = 1;
                const DE = 0 === LE ? cE : 0;
                1 === DE ? (lE = 2, UE = 2) : 2 === DE && (lE = 2, UE = 1), PE -= (EE + XE) * lE, oE -= (uE + pE) * UE
              }
              const JE = (0, OE.Jc)(mE),
                TE = (0, OE.Jc)(mE);
              (0, OE.Jc)(mE);
              const yE = mE.readBits(1);
              let bE = 0;
              for (let EE = yE ? 0 : XE; EE <= XE; EE++)(0, OE.Jc)(mE), bE = (0, OE.Jc)(mE), (0, OE.Jc)(mE);
              (0, OE.Jc)(mE), (0, OE.Jc)(mE), (0, OE.Jc)(mE), (0, OE.Jc)(mE), (0, OE.Jc)(mE), (0, OE.Jc)(mE), mE.readBits(1) && mE.readBits(1) && iE(mE), mE.skipBits(1), mE.skipBits(1), mE.readBits(1) && (mE.skipBits(4), mE.skipBits(4), (0, OE.Jc)(mE), (0, OE.Jc)(mE), mE.skipBits(1));
              const HE = (0, OE.Jc)(mE);
              if (sE(mE, HE), mE.readBits(1)) {
                const EE = (0, OE.Jc)(mE);
                for (let XE = 0; XE < EE; XE++)(0, OE.Jc)(mE), mE.skipBits(1)
              }
              mE.skipBits(1), mE.skipBits(1);
              let hE = 2,
                jE = 2,
                zE = 2,
                QE = 0,
                RE = 0,
                fE = {
                  num: 1,
                  den: 1
                };
              if (mE.readBits(1)) {
                const EE = BE(mE, XE);
                fE = EE.pixelAspectRatio, hE = EE.colourPrimaries, jE = EE.transferCharacteristics, zE = EE.matrixCoefficients, QE = EE.fullRangeFlag, RE = EE.minSpatialSegmentationIdc
              }
              return {
                displayWidth: PE,
                displayHeight: oE,
                pixelAspectRatio: fE,
                colourPrimaries: hE,
                transferCharacteristics: jE,
                matrixCoefficients: zE,
                fullRangeFlag: QE,
                maxDecFrameBuffering: bE + 1,
                spsMaxSubLayersMinus1: XE,
                spsTemporalIdNestingFlag: uE,
                generalProfileSpace: pE,
                generalTierFlag: lE,
                generalProfileIdc: UE,
                generalProfileCompatibilityFlags: DE,
                generalConstraintIndicatorFlags: qE,
                generalLevelIdc: IE,
                chromaFormatIdc: cE,
                bitDepthLumaMinus8: JE,
                bitDepthChromaMinus8: TE,
                minSpatialSegmentationIdc: RE
              }
            } catch (mE) {
              return pE.d._error("Error parsing HEVC SPS:", mE), null
            }
          })(XE[0]);
          if (!UE) return null;
          let DE = 0;
          if (uE.length > 0) {
            const EE = uE[0],
              mE = new CE.c(eE(EE));
            mE.skipBits(16), (0, OE.Jc)(mE), (0, OE.Jc)(mE), mE.skipBits(1), mE.skipBits(1), mE.skipBits(3), mE.skipBits(1), mE.skipBits(1), (0, OE.Jc)(mE), (0, OE.Jc)(mE), (0, OE.Kc)(mE), mE.skipBits(1), mE.skipBits(1), mE.readBits(1) && (0, OE.Jc)(mE), (0, OE.Kc)(mE), (0, OE.Kc)(mE), mE.skipBits(1), mE.skipBits(1), mE.skipBits(1), mE.skipBits(1);
            const XE = mE.readBits(1),
              pE = mE.readBits(1);
            DE = XE || pE ? XE && !pE ? 2 : !XE && pE ? 3 : 0 : 0
          }
          const IE = [...mE.length ? [{
            arrayCompleteness: 1,
            nalUnitType: qE.VPS_NUT,
            nalUnits: mE
          }] : [], ...XE.length ? [{
            arrayCompleteness: 1,
            nalUnitType: qE.SPS_NUT,
            nalUnits: XE
          }] : [], ...uE.length ? [{
            arrayCompleteness: 1,
            nalUnitType: qE.PPS_NUT,
            nalUnits: uE
          }] : [], ...lE.length ? [{
            arrayCompleteness: 1,
            nalUnitType: zE(lE[0][0]),
            nalUnits: lE
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: UE.generalProfileSpace,
            generalTierFlag: UE.generalTierFlag,
            generalProfileIdc: UE.generalProfileIdc,
            generalProfileCompatibilityFlags: UE.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: UE.generalConstraintIndicatorFlags,
            generalLevelIdc: UE.generalLevelIdc,
            minSpatialSegmentationIdc: UE.minSpatialSegmentationIdc,
            parallelismType: DE,
            chromaFormatIdc: UE.chromaFormatIdc,
            bitDepthLumaMinus8: UE.bitDepthLumaMinus8,
            bitDepthChromaMinus8: UE.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: UE.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: UE.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: IE
          }
        } catch (mE) {
          return pE.d._error("Error building HEVC Decoder Configuration Record:", mE), null
        }
      },
      SE = (EE, mE) => {
        const XE = EE.readBits(2),
          uE = EE.readBits(1),
          OE = EE.readBits(5);
        let pE = 0;
        for (let CE = 0; CE < 32; CE++) pE = pE << 1 | EE.readBits(1);
        const lE = new Uint8Array(6);
        for (let CE = 0; CE < 6; CE++) lE[CE] = EE.readBits(8);
        const UE = EE.readBits(8),
          DE = [],
          qE = [];
        for (let CE = 0; CE < mE; CE++) DE.push(EE.readBits(1)), qE.push(EE.readBits(1));
        if (mE > 0)
          for (let CE = mE; CE < 8; CE++) EE.skipBits(2);
        for (let CE = 0; CE < mE; CE++) DE[CE] && EE.skipBits(88), qE[CE] && EE.skipBits(8);
        return {
          general_profile_space: XE,
          general_tier_flag: uE,
          general_profile_idc: OE,
          general_profile_compatibility_flags: pE,
          general_constraint_indicator_flags: lE,
          general_level_idc: UE
        }
      },
      iE = EE => {
        for (let mE = 0; mE < 4; mE++)
          for (let XE = 0; XE < (3 === mE ? 2 : 6); XE++) {
            if (EE.readBits(1)) {
              const XE = Math.min(64, 1 << 4 + (mE << 1));
              mE > 1 && (0, OE.Kc)(EE);
              for (let mE = 0; mE < XE; mE++)(0, OE.Kc)(EE)
            } else(0, OE.Jc)(EE)
          }
      },
      sE = (EE, mE) => {
        const XE = [];
        for (let uE = 0; uE < mE; uE++) XE[uE] = RE(EE, uE, mE, XE)
      },
      RE = (EE, mE, XE, uE) => {
        let pE = 0,
          lE = 0,
          UE = 0;
        if (0 !== mE && (lE = EE.readBits(1)), lE) {
          if (mE === XE) {
            UE = mE - ((0, OE.Jc)(EE) + 1)
          } else UE = mE - 1;
          EE.readBits(1), (0, OE.Jc)(EE);
          const lE = uE[UE] ?? 0;
          for (let mE = 0; mE <= lE; mE++) {
            EE.readBits(1) || EE.readBits(1)
          }
          pE = uE[UE]
        } else {
          const mE = (0, OE.Jc)(EE),
            XE = (0, OE.Jc)(EE);
          for (let uE = 0; uE < mE; uE++)(0, OE.Jc)(EE), EE.readBits(1);
          for (let uE = 0; uE < XE; uE++)(0, OE.Jc)(EE), EE.readBits(1);
          pE = mE + XE
        }
        return pE
      },
      BE = (EE, mE) => {
        let XE = 2,
          uE = 2,
          pE = 2,
          lE = 0,
          UE = 0,
          DE = {
            num: 1,
            den: 1
          };
        if (EE.readBits(1)) {
          const mE = EE.readBits(8);
          if (255 === mE) DE = {
            num: EE.readBits(16),
            den: EE.readBits(16)
          };
          else {
            const EE = bE[mE];
            EE && (DE = EE)
          }
        }
        return EE.readBits(1) && EE.readBits(1), EE.readBits(1) && (EE.readBits(3), lE = EE.readBits(1), EE.readBits(1) && (XE = EE.readBits(8), uE = EE.readBits(8), pE = EE.readBits(8))), EE.readBits(1) && ((0, OE.Jc)(EE), (0, OE.Jc)(EE)), EE.readBits(1), EE.readBits(1), EE.readBits(1), EE.readBits(1) && ((0, OE.Jc)(EE), (0, OE.Jc)(EE), (0, OE.Jc)(EE), (0, OE.Jc)(EE)), EE.readBits(1) && (EE.readBits(32), EE.readBits(32), EE.readBits(1) && (0, OE.Jc)(EE), EE.readBits(1) && fE(EE, !0, mE)), EE.readBits(1) && (EE.readBits(1), EE.readBits(1), EE.readBits(1), UE = (0, OE.Jc)(EE), (0, OE.Jc)(EE), (0, OE.Jc)(EE), (0, OE.Jc)(EE), (0, OE.Jc)(EE)), {
          pixelAspectRatio: DE,
          colourPrimaries: XE,
          transferCharacteristics: uE,
          matrixCoefficients: pE,
          fullRangeFlag: lE,
          minSpatialSegmentationIdc: UE
        }
      },
      fE = (EE, mE, XE) => {
        let uE = !1,
          pE = !1,
          lE = !1;
        mE && (uE = 1 === EE.readBits(1), pE = 1 === EE.readBits(1), (uE || pE) && (lE = 1 === EE.readBits(1), lE && (EE.readBits(8), EE.readBits(5), EE.readBits(1), EE.readBits(5)), EE.readBits(4), EE.readBits(4), lE && EE.readBits(4), EE.readBits(5), EE.readBits(5), EE.readBits(5)));
        for (let UE = 0; UE <= XE; UE++) {
          let mE = !0;
          1 === EE.readBits(1) || (mE = 1 === EE.readBits(1));
          let XE = !1;
          mE ? (0, OE.Jc)(EE) : XE = 1 === EE.readBits(1);
          let UE = 1;
          if (!XE) {
            UE = (0, OE.Jc)(EE) + 1
          }
          uE && KE(EE, UE, lE), pE && KE(EE, UE, lE)
        }
      },
      KE = (EE, mE, XE) => {
        for (let uE = 0; uE < mE; uE++)(0, OE.Jc)(EE), (0, OE.Jc)(EE), XE && ((0, OE.Jc)(EE), (0, OE.Jc)(EE)), EE.readBits(1)
      },
      gE = EE => {
        const mE = [];
        mE.push(EE.configurationVersion), mE.push((3 & EE.generalProfileSpace) << 6 | (1 & EE.generalTierFlag) << 5 | 31 & EE.generalProfileIdc), mE.push(EE.generalProfileCompatibilityFlags >>> 24 & 255), mE.push(EE.generalProfileCompatibilityFlags >>> 16 & 255), mE.push(EE.generalProfileCompatibilityFlags >>> 8 & 255), mE.push(255 & EE.generalProfileCompatibilityFlags), mE.push(...EE.generalConstraintIndicatorFlags), mE.push(255 & EE.generalLevelIdc), mE.push(240 | EE.minSpatialSegmentationIdc >> 8 & 15), mE.push(255 & EE.minSpatialSegmentationIdc), mE.push(252 | 3 & EE.parallelismType), mE.push(252 | 3 & EE.chromaFormatIdc), mE.push(248 | 7 & EE.bitDepthLumaMinus8), mE.push(248 | 7 & EE.bitDepthChromaMinus8), mE.push(EE.avgFrameRate >> 8 & 255), mE.push(255 & EE.avgFrameRate), mE.push((3 & EE.constantFrameRate) << 6 | (7 & EE.numTemporalLayers) << 3 | (1 & EE.temporalIdNested) << 2 | 3 & EE.lengthSizeMinusOne), mE.push(255 & EE.arrays.length);
        for (const XE of EE.arrays) {
          mE.push((1 & XE.arrayCompleteness) << 7 | 63 & XE.nalUnitType), mE.push(XE.nalUnits.length >> 8 & 255), mE.push(255 & XE.nalUnits.length);
          for (const EE of XE.nalUnits) {
            mE.push(EE.length >> 8 & 255), mE.push(255 & EE.length);
            for (let XE = 0; XE < EE.length; XE++) mE.push(EE[XE])
          }
        }
        return new Uint8Array(mE)
      },
      WE = EE => {
        try {
          const mE = (0, OE.qd)(EE);
          let XE = 0;
          const uE = mE.getUint8(XE++),
            pE = mE.getUint8(XE++),
            lE = pE >> 6 & 3,
            UE = pE >> 5 & 1,
            DE = 31 & pE,
            qE = mE.getUint32(XE, !1);
          XE += 4;
          const CE = EE.subarray(XE, XE + 6);
          XE += 6;
          const IE = mE.getUint8(XE++),
            cE = (15 & mE.getUint8(XE++)) << 8 | mE.getUint8(XE++),
            LE = 3 & mE.getUint8(XE++),
            ME = 3 & mE.getUint8(XE++),
            eE = 7 & mE.getUint8(XE++),
            AE = 7 & mE.getUint8(XE++),
            PE = mE.getUint16(XE, !1);
          XE += 2;
          const oE = mE.getUint8(XE++),
            JE = oE >> 6 & 3,
            TE = oE >> 3 & 7,
            yE = oE >> 2 & 1,
            bE = 3 & oE,
            HE = mE.getUint8(XE++),
            hE = [];
          for (let OE = 0; OE < HE; OE++) {
            const uE = mE.getUint8(XE++),
              OE = uE >> 7 & 1,
              pE = 63 & uE,
              lE = mE.getUint16(XE, !1);
            XE += 2;
            const UE = [];
            for (let DE = 0; DE < lE; DE++) {
              const uE = mE.getUint16(XE, !1);
              XE += 2, UE.push(EE.subarray(XE, XE + uE)), XE += uE
            }
            hE.push({
              arrayCompleteness: OE,
              nalUnitType: pE,
              nalUnits: UE
            })
          }
          return {
            configurationVersion: uE,
            generalProfileSpace: lE,
            generalTierFlag: UE,
            generalProfileIdc: DE,
            generalProfileCompatibilityFlags: qE,
            generalConstraintIndicatorFlags: CE,
            generalLevelIdc: IE,
            minSpatialSegmentationIdc: cE,
            parallelismType: LE,
            chromaFormatIdc: ME,
            bitDepthLumaMinus8: eE,
            bitDepthChromaMinus8: AE,
            avgFrameRate: PE,
            constantFrameRate: JE,
            numTemporalLayers: TE,
            temporalIdNested: yE,
            lengthSizeMinusOne: bE,
            arrays: hE
          }
        } catch (mE) {
          return pE.d._error("Error deserializing HEVC Decoder Configuration Record:", mE), null
        }
      };
    var xE;
    ! function(EE) {
      EE[EE.audAllowed = 0] = "audAllowed", EE[EE.beforeFirstVcl = 1] = "beforeFirstVcl", EE[EE.afterFirstVcl = 2] = "afterFirstVcl", EE[EE.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", EE[EE.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(xE || (xE = {}));
    const NE = {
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
      FE = EE => {
        const mE = new CE.c(EE);
        if (2 !== mE.readBits(2)) return null;
        const XE = mE.readBits(1),
          pE = (mE.readBits(1) << 1) + XE;
        3 === pE && mE.skipBits(1);
        if (1 === mE.readBits(1)) return null;
        if (0 !== mE.readBits(1)) return null;
        mE.skipBits(2);
        if (4817730 !== mE.readBits(24)) return null;
        let lE = 8;
        if (pE >= 2) {
          lE = mE.readBits(1) ? 12 : 10
        }
        const UE = mE.readBits(3);
        let DE = 0,
          qE = 0;
        if (7 !== UE) {
          if (qE = mE.readBits(1), 1 === pE || 3 === pE) {
            const EE = mE.readBits(1),
              XE = mE.readBits(1);
            DE = EE || XE ? EE && !XE ? 2 : 1 : 3, mE.skipBits(1)
          } else DE = 1
        } else DE = 3, qE = 1;
        const IE = (mE.readBits(16) + 1) * (mE.readBits(16) + 1);
        let cE = (0, OE.oc)(uE.t).level;
        for (const OE of uE.t)
          if (IE <= OE.maxPictureSize) {
            cE = OE.level;
            break
          } const LE = NE[UE];
        return {
          profile: pE,
          level: cE,
          bitDepth: lE,
          chromaSubsampling: DE,
          videoFullRangeFlag: qE,
          colourPrimaries: LE?.colourPrimaries ?? 2,
          transferCharacteristics: LE?.transferCharacteristics ?? 2,
          matrixCoefficients: LE?.matrixCoefficients ?? 2
        }
      },
      wE = function*(EE) {
        const mE = new CE.c(EE),
          XE = () => {
            let EE = 0;
            for (let XE = 0; XE < 8; XE++) {
              const uE = mE.readAlignedByte();
              if (EE += (127 & uE) * 2 ** (7 * XE), !(128 & uE)) break;
              if (7 === XE && 128 & uE) return null
            }
            return EE > 2 ** 32 - 1 ? null : EE
          };
        for (; mE.getBitsLeft() >= 8;) {
          mE.skipBits(1);
          const uE = mE.readBits(4),
            pE = mE.readBits(1),
            lE = mE.readBits(1);
          let UE;
          if (mE.skipBits(1), pE && mE.skipBits(8), lE) {
            const EE = XE();
            if (null === EE) return;
            UE = EE
          } else UE = Math.floor(mE.getBitsLeft() / 8);
          (0, OE.R)(mE.pos % 8 === 0), yield {
            type: uE,
            data: EE.subarray(mE.pos / 8, mE.pos / 8 + UE)
          }, mE.skipBits(8 * UE)
        }
      },
      GE = EE => {
        for (const {
            type: mE,
            data: XE
          }
          of wE(EE)) {
          if (1 !== mE) continue;
          const EE = new CE.c(XE),
            uE = EE.readBits(3),
            OE = (EE.readBits(1), EE.readBits(1));
          let pE = 0,
            lE = 0,
            UE = 0;
          if (OE) pE = EE.readBits(5);
          else {
            let mE = 0;
            if (EE.readBits(1)) {
              EE.skipBits(32), EE.skipBits(32);
              if (EE.readBits(1)) {
                let mE = 0;
                for (; mE < 32 && !EE.readBits(1);) mE++;
                mE < 32 && EE.skipBits(mE)
              }
              mE = EE.readBits(1), mE && (UE = EE.readBits(5), EE.skipBits(32), EE.skipBits(5), EE.skipBits(5))
            }
            const XE = EE.readBits(1),
              uE = EE.readBits(5);
            for (let OE = 0; OE <= uE; OE++) {
              EE.skipBits(12);
              const uE = EE.readBits(5);
              if (0 === OE && (pE = uE), uE > 7) {
                const mE = EE.readBits(1);
                0 === OE && (lE = mE)
              }
              if (mE) {
                if (EE.readBits(1)) {
                  const mE = UE + 1;
                  EE.skipBits(mE), EE.skipBits(mE), EE.skipBits(1)
                }
              }
              if (XE) {
                EE.readBits(1) && EE.skipBits(4)
              }
            }
          }
          const DE = EE.readBits(4),
            qE = EE.readBits(4),
            IE = DE + 1;
          EE.skipBits(IE);
          const cE = qE + 1;
          EE.skipBits(cE);
          let LE = 0;
          if (LE = OE ? 0 : EE.readBits(1), LE && (EE.skipBits(4), EE.skipBits(3)), EE.skipBits(1), EE.skipBits(1), EE.skipBits(1), !OE) {
            EE.skipBits(1), EE.skipBits(1), EE.skipBits(1), EE.skipBits(1);
            const mE = EE.readBits(1);
            mE && (EE.skipBits(1), EE.skipBits(1));
            let XE = 0;
            if (XE = EE.readBits(1) ? 2 : EE.readBits(1), XE > 0) {
              EE.readBits(1) || EE.skipBits(1)
            }
            mE && EE.skipBits(3)
          }
          EE.skipBits(1), EE.skipBits(1), EE.skipBits(1);
          const ME = EE.readBits(1);
          let eE = 8;
          if (2 === uE && ME) {
            eE = EE.readBits(1) ? 12 : 10
          } else uE <= 2 && (eE = ME ? 10 : 8);
          let AE = 0;
          1 !== uE && (AE = EE.readBits(1));
          let PE = 2,
            oE = 2,
            JE = 2;
          EE.readBits(1) && (PE = EE.readBits(8), oE = EE.readBits(8), JE = EE.readBits(8));
          let TE = 0,
            yE = 1,
            bE = 1,
            HE = 0;
          return AE ? TE = EE.readBits(1) : 1 === PE && 13 === oE && 0 === JE ? (TE = 1, yE = 0, bE = 0) : (TE = EE.readBits(1), 0 === uE ? (yE = 1, bE = 1) : 1 === uE ? (yE = 0, bE = 0) : 12 === eE ? (yE = EE.readBits(1), bE = yE ? EE.readBits(1) : 0) : (yE = 1, bE = 0), yE && bE && (HE = EE.readBits(2))), {
            profile: uE,
            level: pE,
            tier: lE,
            bitDepth: eE,
            monochrome: AE,
            chromaSubsamplingX: yE,
            chromaSubsamplingY: bE,
            chromaSamplePosition: HE,
            videoFullRangeFlag: TE,
            colourPrimaries: PE,
            transferCharacteristics: oE,
            matrixCoefficients: JE
          }
        }
        return null
      },
      vE = EE => 2 !== EE.colourPrimaries || 2 !== EE.transferCharacteristics || 2 !== EE.matrixCoefficients,
      nE = EE => {
        const mE = (0, OE.qd)(EE),
          XE = mE.getUint8(9),
          uE = mE.getUint16(10, !0),
          pE = mE.getUint32(12, !0),
          lE = mE.getInt16(16, !0),
          UE = mE.getUint8(18);
        let DE = null;
        return UE && (DE = EE.subarray(19, 21 + XE)), {
          outputChannelCount: XE,
          preSkip: uE,
          inputSampleRate: pE,
          outputGain: lE,
          channelMappingFamily: UE,
          channelMappingTable: DE
        }
      },
      VE = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      YE = EE => {
        const mE = EE[0] >> 3,
          XE = 3 & EE[0];
        let uE;
        return uE = 0 === XE ? 1 : 1 === XE || 2 === XE ? 2 : 63 & EE[1], {
          durationInSamples: VE[mE] * uE
        }
      },
      kE = EE => {
        if (EE.length < 7) throw new Error("Setup header is too short.");
        if (5 !== EE[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...EE.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const mE = EE.length,
          XE = new Uint8Array(mE);
        for (let CE = 0; CE < mE; CE++) XE[CE] = EE[mE - 1 - CE];
        const uE = new CE.c(XE);
        let OE = 0;
        for (; uE.getBitsLeft() > 97;)
          if (1 === uE.readBits(1)) {
            OE = uE.pos;
            break
          } if (0 === OE) throw new Error("Invalid Setup header: framing bit not found.");
        let pE = 0,
          lE = !1,
          UE = 0;
        for (; uE.getBitsLeft() >= 97;) {
          const EE = uE.pos,
            mE = uE.readBits(8),
            XE = uE.readBits(16),
            OE = uE.readBits(16);
          if (mE > 63 || 0 !== XE || 0 !== OE) {
            uE.pos = EE;
            break
          }
          if (uE.skipBits(1), pE++, pE > 64) break;
          uE.clone().readBits(6) + 1 === pE && (lE = !0, UE = pE)
        }
        if (!lE) throw new Error("Invalid Setup header: mode header not found.");
        if (UE > 63) throw new Error(`Unsupported mode count: ${UE}.`);
        const DE = UE;
        uE.pos = 0, uE.skipBits(OE);
        const qE = Array(DE).fill(0);
        for (let CE = DE - 1; CE >= 0; CE--) uE.skipBits(40), qE[CE] = uE.readBits(1);
        return {
          modeBlockflags: qE
        }
      },
      rE = (EE, mE, XE) => {
        switch (EE) {
          case "avc":
            for (const EE of ((EE, mE) => {
                if (mE.description) {
                  const XE = 3 & (0, OE.rd)(mE.description)[4];
                  return LE(EE, XE + 1)
                }
                return cE(EE)
              })(XE, mE)) {
              const mE = XE[EE.offset],
                uE = ME(mE);
              if (uE >= DE.NON_IDR_SLICE && uE <= DE.SLICE_DPC) return "delta";
              if (uE === DE.IDR) return "key";
              if (uE === DE.SEI && !(0, OE.Lb)()) {
                const mE = XE.subarray(EE.offset, EE.offset + EE.length),
                  uE = eE(mE);
                let pE = 1;
                do {
                  let EE = 0;
                  for (;;) {
                    const mE = uE[pE++];
                    if (void 0 === mE) break;
                    if (EE += mE, mE < 255) break
                  }
                  let mE = 0;
                  for (;;) {
                    const EE = uE[pE++];
                    if (void 0 === EE) break;
                    if (mE += EE, EE < 255) break
                  }
                  if (EE === 6) {
                    const EE = new CE.c(uE);
                    EE.pos = 8 * pE;
                    const mE = (0, OE.Jc)(EE),
                      XE = EE.readBits(1);
                    if (0 === mE && 1 === XE) return "key"
                  }
                  pE += mE
                } while (pE < uE.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const EE of jE(XE, mE)) {
              const mE = zE(XE[EE.offset]);
              if (mE < qE.BLA_W_LP) return "delta";
              if (mE <= qE.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & XE[0]) ? "key" : "delta";
          case "vp9": {
            const EE = new CE.c(XE);
            if (2 !== EE.readBits(2)) return null;
            const mE = EE.readBits(1);
            3 === (EE.readBits(1) << 1) + mE && EE.skipBits(1);
            if (EE.readBits(1)) return null;
            return 0 === EE.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let EE = !1;
            for (const {
                type: mE,
                data: uE
              }
              of wE(XE))
              if (1 === mE) {
                const mE = new CE.c(uE);
                mE.skipBits(4), EE = !!mE.readBits(1)
              } else if (3 === mE || 6 === mE || 7 === mE) {
              if (EE) return "key";
              const mE = new CE.c(uE);
              if (mE.readBits(1)) return null;
              return 0 === mE.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, OE.N)(EE), (0, OE.R)(!1)
        }
      };
    var ZE;
    ! function(EE) {
      EE[EE.STREAMINFO = 0] = "STREAMINFO", EE[EE.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", EE[EE.PICTURE = 6] = "PICTURE"
    }(ZE || (ZE = {}));
    const dE = (EE, mE, XE) => {
        const uE = [EE],
          pE = OE.jd.encode(IE.d);
        let lE = new Uint8Array(4 + pE.length),
          UE = new DataView(lE.buffer);
        UE.setUint32(0, pE.length, !0), lE.set(pE, 4), uE.push(lE);
        const DE = [],
          qE = (EE, mE) => {
            const XE = `${EE}=${mE}`,
              pE = OE.jd.encode(XE);
            lE = new Uint8Array(4 + pE.length), UE = new DataView(lE.buffer), UE.setUint32(0, pE.length, !0), lE.set(pE, 4), uE.push(lE), DE.push(EE)
          };
        for (const {
            key: IE,
            value: eE
          }
          of(0, OE.mc)(mE)) switch (IE) {
          case "title":
            qE("TITLE", eE);
            break;
          case "description":
            qE("DESCRIPTION", eE);
            break;
          case "artist":
            qE("ARTIST", eE);
            break;
          case "album":
            qE("ALBUM", eE);
            break;
          case "albumArtist":
            qE("ALBUMARTIST", eE);
            break;
          case "genre":
            qE("GENRE", eE);
            break;
          case "date":
            qE("DATE", eE.toISOString().slice(0, 10));
            break;
          case "comment":
            qE("COMMENT", eE);
            break;
          case "lyrics":
            qE("LYRICS", eE);
            break;
          case "trackNumber":
            qE("TRACKNUMBER", eE.toString());
            break;
          case "tracksTotal":
            qE("TRACKTOTAL", eE.toString());
            break;
          case "discNumber":
            qE("DISCNUMBER", eE.toString());
            break;
          case "discsTotal":
            qE("DISCTOTAL", eE.toString());
            break;
          case "beatsPerMinute":
            qE("BPM", eE.toString());
            break;
          case "images":
            if (!XE) break;
            for (const EE of eE) {
              const mE = "coverFront" === EE.kind ? 3 : "coverBack" === EE.kind ? 4 : 0,
                XE = new Uint8Array(EE.mimeType.length);
              for (let OE = 0; OE < EE.mimeType.length; OE++) XE[OE] = EE.mimeType.charCodeAt(OE);
              const uE = OE.jd.encode(EE.description ?? ""),
                pE = new Uint8Array(8 + XE.length + 4 + uE.length + 16 + 4 + EE.data.length),
                lE = (0, OE.qd)(pE);
              lE.setUint32(0, mE, !1), lE.setUint32(4, XE.length, !1), pE.set(XE, 8), lE.setUint32(8 + XE.length, uE.length, !1), pE.set(uE, 12 + XE.length), lE.setUint32(28 + XE.length + uE.length, EE.data.length, !1), pE.set(EE.data, 32 + XE.length + uE.length);
              qE("METADATA_BLOCK_PICTURE", (0, OE.V)(pE))
            }
            break;
          case "raw":
            break;
          default:
            (0, OE.N)(IE)
        }
        if (mE.raw)
          for (const OE in mE.raw) {
            const EE = mE.raw[OE] ?? mE.raw[OE.toLowerCase()];
            if ("vendor" !== OE && null != EE && !DE.includes(OE))
              if ("string" === typeof EE) qE(OE, EE);
              else if (Array.isArray(EE)) {
              if (EE.every((EE => "string" === typeof EE)))
                for (const mE of EE) qE(OE, mE)
            }
          }
        const CE = new Uint8Array(4);
        (0, OE.qd)(CE).setUint32(0, DE.length, !0), uE.splice(2, 0, CE);
        const cE = uE.reduce(((EE, mE) => EE + mE.length), 0),
          LE = new Uint8Array(cE);
        let ME = 0;
        for (const OE of uE) LE.set(OE, ME), ME += OE.length;
        return LE
      },
      aE = EE => {
        if (EE.length < 7) return null;
        if (11 !== EE[0] || 119 !== EE[1]) return null;
        const mE = new CE.c(EE);
        mE.skipBits(16), mE.skipBits(16);
        const XE = mE.readBits(2);
        if (3 === XE) return null;
        const uE = mE.readBits(6),
          OE = mE.readBits(5);
        if (OE > 8) return null;
        const pE = mE.readBits(3),
          lE = mE.readBits(3);
        0 !== (1 & lE) && 1 !== lE && mE.skipBits(2), 0 !== (4 & lE) && mE.skipBits(2), 2 === lE && mE.skipBits(2);
        return {
          fscod: XE,
          bsid: OE,
          bsmod: pE,
          acmod: lE,
          lfeon: mE.readBits(1),
          bitRateCode: Math.floor(uE / 2)
        }
      },
      tE = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Em = new Uint8Array([5, 4, 69, 65, 67, 51]),
      mm = [1, 2, 3, 6],
      Xm = EE => {
        if (EE.length < 6) return null;
        if (11 !== EE[0] || 119 !== EE[1]) return null;
        const mE = new CE.c(EE);
        mE.skipBits(16);
        const XE = mE.readBits(2);
        if (mE.skipBits(3), 0 !== XE && 2 !== XE) return null;
        const uE = mE.readBits(11),
          OE = mE.readBits(2);
        let pE, DE = 0;
        3 === OE ? (DE = mE.readBits(2), pE = 3) : pE = mE.readBits(2);
        const qE = mE.readBits(3),
          IE = mE.readBits(1),
          cE = mE.readBits(5);
        if (cE < 11 || cE > 16) return null;
        const LE = mm[pE];
        let ME;
        ME = OE < 3 ? lE[OE] / 1e3 : UE[DE] / 1e3;
        return {
          dataRate: Math.round((uE + 1) * ME / (16 * LE)),
          substreams: [{
            fscod: OE,
            fscod2: DE,
            bsid: cE,
            bsmod: 0,
            acmod: qE,
            lfeon: IE,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      um = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Om = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      pm = [16, 16, 20, 20, 0, 24, 24, 0],
      lm = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Um = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Dm = [32e3, 44100, 48e3, 0],
      qm = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Cm = [512, 1024, 2048, 4096],
      Im = EE => {
        const mE = cm(EE),
          XE = (0, OE.qd)(EE);
        let uE = mE ? 4 * Math.ceil(mE.frameSize / 4) : 0,
          pE = null;
        for (; uE + 4 <= EE.length && 1683496997 === XE.getUint32(uE);) {
          const mE = Lm(EE.subarray(uE));
          if (!mE) break;
          pE ??= mE, uE += mE.frameSize
        }
        if (mE) return {
          frameSize: pE ? uE : mE.frameSize,
          sampleRate: mE.sampleRate,
          numberOfChannels: mE.numberOfChannels,
          sampleCount: mE.sampleCount,
          channelLayout: mE.channelLayout,
          pcmResolution: mE.pcmResolution,
          bitRate: mE.bitRate,
          core: mE,
          hasExtensions: null !== pE
        };
        if (!pE?.asset) return null;
        const {
          asset: lE
        } = pE;
        return {
          frameSize: uE,
          sampleRate: lE.sampleRate,
          numberOfChannels: lE.numberOfChannels,
          sampleCount: lE.sampleCount,
          channelLayout: lE.channelLayout,
          pcmResolution: lE.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      cm = EE => {
        if (EE.length < 18) return null;
        if (127 !== EE[0] || 254 !== EE[1] || 128 !== EE[2] || 1 !== EE[3]) return null;
        const mE = new CE.c(EE);
        if (mE.skipBits(32), mE.skipBits(1), 31 !== mE.readBits(5)) return null;
        const XE = mE.readBits(1),
          uE = mE.readBits(7) + 1;
        if (uE % 8 !== 0) return null;
        const OE = mE.readBits(14) + 1;
        if (OE < 96) return null;
        const pE = mE.readBits(6);
        if (pE >= lm.length) return null;
        const lE = um[mE.readBits(4)];
        if (0 === lE) return null;
        const UE = Om[mE.readBits(5)];
        if (0 !== mE.readBits(1)) return null;
        mE.skipBits(4), mE.skipBits(5);
        const DE = mE.readBits(2);
        if (3 === DE) return null;
        mE.skipBits(1), XE && mE.skipBits(16), mE.skipBits(7);
        const qE = pm[mE.readBits(3)];
        if (0 === qE) return null;
        const IE = 0 !== DE;
        return {
          frameSize: OE,
          sampleRate: lE,
          numberOfChannels: lm[pE] + (IE ? 1 : 0),
          sampleCount: 32 * uE,
          channelLayout: Um[pE] | (IE ? 8 : 0),
          amode: pE,
          lfePresent: IE,
          bitRate: UE,
          pcmResolution: qE
        }
      },
      Lm = EE => {
        if (EE.length < 10) return null;
        if (100 !== EE[0] || 88 !== EE[1] || 32 !== EE[2] || 37 !== EE[3]) return null;
        const mE = new CE.c(EE);
        mE.skipBits(32), mE.skipBits(8);
        const XE = mE.readBits(2),
          uE = mE.readBits(1),
          pE = 8 + 4 * uE,
          lE = 16 + 4 * uE;
        mE.skipBits(pE);
        const UE = mE.readBits(lE) + 1,
          DE = {
            frameSize: UE,
            asset: null
          };
        if (!mE.readBits(1)) return DE;
        const qE = Dm[mE.readBits(2)],
          IE = 512 * (mE.readBits(3) + 1);
        mE.readBits(1) && mE.skipBits(36);
        const cE = mE.readBits(3) + 1,
          LE = mE.readBits(3) + 1,
          ME = [];
        for (let OE = 0; OE < cE; OE++) ME.push(mE.readBits(XE + 1));
        for (const CE of ME) mE.skipBits(8 * (0, OE.Fc)(CE));
        if (mE.readBits(1)) {
          mE.skipBits(2);
          const EE = mE.readBits(2) + 1 << 2,
            XE = mE.readBits(2) + 1;
          mE.skipBits(XE * EE)
        }
        for (let OE = 0; OE < LE; OE++) mE.skipBits(lE);
        mE.skipBits(9), mE.skipBits(3), mE.readBits(1) && mE.skipBits(4), mE.readBits(1) && mE.skipBits(24), mE.readBits(1) && mE.skipBits(8 * (mE.readBits(10) + 1));
        const eE = mE.readBits(5) + 1,
          AE = qm[mE.readBits(4)],
          PE = mE.readBits(8) + 1;
        let oE = 0;
        if (mE.readBits(1) && (PE > 2 && mE.skipBits(1), PE > 6 && mE.skipBits(1), mE.readBits(1))) {
          const EE = mE.readBits(2) + 1 << 2;
          oE = mE.readBits(EE)
        }
        return 0 === qE || mE.getBitsLeft() < 0 ? DE : {
          frameSize: UE,
          asset: {
            sampleRate: AE,
            numberOfChannels: PE,
            sampleCount: Math.round(IE * AE / qE),
            channelLayout: oE,
            pcmResolution: eE
          }
        }
      },
      Mm = EE => {
        const mE = new Uint8Array(20),
          XE = (0, OE.qd)(mE);
        XE.setUint32(0, EE.sampleRate), XE.setUint32(4, EE.bitRate), XE.setUint32(8, EE.bitRate), mE[12] = EE.pcmResolution;
        const uE = EE.core && !EE.hasExtensions ? 1 : 0,
          pE = new CE.c(mE);
        return pE.seekToByte(13), pE.writeBits(2, Math.max(Cm.indexOf(EE.sampleCount), 0)), pE.writeBits(5, uE), pE.writeBits(1, EE.core?.lfePresent ? 1 : 0), pE.writeBits(6, EE.core?.amode ?? 0), pE.writeBits(14, EE.core ? EE.core.frameSize - 1 : 0), pE.writeBits(1, 0), pE.writeBits(3, 0), pE.writeBits(16, EE.channelLayout), pE.writeBits(1, 0), pE.writeBits(1, 0), pE.writeBits(1, 0), pE.writeBits(5, 0), mE
      }
  },
  42501: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => TE,
      D: () => iE,
      F: () => SE,
      G: () => QE,
      K: () => zE,
      N: () => xE,
      R: () => NE,
      V: () => gE,
      b: () => DE,
      e: () => CE,
      h: () => UE,
      j: () => hE,
      k: () => lE,
      o: () => qE,
      r: () => pE,
      t: () => cE,
      v: () => HE,
      w: () => JE,
      x: () => bE,
      y: () => yE
    });
    var uE = XE(42509),
      OE = XE(42473);
    const pE = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      lE = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      UE = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      DE = [...UE, ...lE],
      qE = ["webvtt"],
      CE = [{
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
      IE = [{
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
      cE = [{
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
      LE = [{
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
      ME = ".01.01.01.01.00",
      eE = ".0.110.01.01.01.0",
      AE = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      PE = ["dtsc", "dtsh", "dtsl", "dtse"],
      oE = [{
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
      JE = (EE, mE, XE, uE, pE) => {
        if ("avc" === EE) {
          const EE = 100,
            pE = Math.ceil(mE / 16) * Math.ceil(XE / 16),
            lE = CE.find((EE => pE <= EE.maxMacroblocks && uE <= EE.maxBitrate)) ?? (0, OE.oc)(CE),
            UE = lE ? lE.level : 0;
          return `avc1.${EE.toString(16).padStart(2,"0")}${"00"}${UE.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === EE) {
          const EE = "",
            pE = 1,
            lE = "6",
            UE = mE * XE,
            DE = IE.find((EE => UE <= EE.maxPictureSize && uE <= EE.maxBitrate)) ?? (0, OE.oc)(IE),
            qE = "B0";
          return `hev1.${EE}${pE}.${lE}.${DE.tier}${DE.level}.${qE}`
        }
        if ("vp8" === EE) return "vp8";
        if ("vp9" === EE) {
          const EE = mE * XE,
            pE = "08";
          return `vp09.${"00"}.${(cE.find((mE=>EE<=mE.maxPictureSize&&uE<=mE.maxBitrate))??(0,OE.oc)(cE)).level.toString().padStart(2,"0")}.${pE}`
        }
        if ("av1" === EE) {
          const EE = 0,
            pE = mE * XE,
            lE = LE.find((EE => pE <= EE.maxPictureSize && uE <= EE.maxBitrate)) ?? (0, OE.oc)(LE),
            UE = "08";
          return `av01.${EE}.${lE.level.toString().padStart(2,"0")}${lE.tier}.${UE}`
        }
        if ("prores" === EE) {
          const EE = 2073600,
            OE = Math.pow(mE * XE / EE, .95),
            lE = oE.filter((EE => EE.alpha === pE));
          let UE = lE[0].fourCc,
            DE = 1 / 0;
          for (const {
              fourCc: mE,
              bitrate: XE
            }
            of lE) {
            const EE = Math.abs(XE * OE - uE);
            EE < DE && (DE = EE, UE = mE)
          }
          return UE
        }
        throw (0, OE.N)(EE), new TypeError(`Unhandled codec '${String(EE)}'.`)
      },
      TE = EE => {
        const mE = EE.split(".");
        return [1, 1, Number(mE[1]), 2, 1, Number(mE[2]), 3, 1, Number(mE[3]), 4, 1, mE[4] ? Number(mE[4]) : 1]
      },
      yE = EE => {
        const mE = EE.split("."),
          XE = Number(mE[1]),
          uE = mE[2],
          OE = (XE << 5) + Number(uE.slice(0, -1)),
          pE = "H" === uE.slice(-1) ? 1 : 0,
          lE = Number(mE[3]);
        return [129, OE, (pE << 7) + ((8 === lE ? 0 : 1) << 6) + ((12 === lE ? 1 : 0) << 5) + ((mE[4] ? Number(mE[4]) : 0) << 4) + ((mE[5] ? Number(mE[5][0]) : 1) << 3) + ((mE[5] ? Number(mE[5][1]) : 1) << 2) + (mE[5] ? Number(mE[5][2]) : 0), 0]
      },
      bE = EE => {
        const {
          codec: mE,
          codecDescription: XE,
          colorSpace: pE,
          avcCodecInfo: lE,
          hevcCodecInfo: UE,
          vp9CodecInfo: DE,
          av1CodecInfo: qE,
          proresFormat: CE
        } = EE;
        if ("avc" === mE) {
          if ((0, OE.R)(null !== EE.avcType), lE) {
            const mE = new Uint8Array([lE.avcProfileIndication, lE.profileCompatibility, lE.avcLevelIndication]);
            return `avc${EE.avcType}.${(0,OE.X)(mE)}`
          }
          if (!XE || XE.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${EE.avcType}.${(0,OE.X)(XE.subarray(1,4))}`
        }
        if ("hevc" === mE) {
          let EE, mE, uE, pE, lE, DE;
          if (UE) EE = UE.generalProfileSpace, mE = UE.generalProfileIdc, uE = (0, OE.Lc)(UE.generalProfileCompatibilityFlags), pE = UE.generalTierFlag, lE = UE.generalLevelIdc, DE = [...UE.generalConstraintIndicatorFlags];
          else {
            if (!XE || XE.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const UE = (0, OE.qd)(XE),
              qE = UE.getUint8(1);
            EE = qE >> 6 & 3, mE = 31 & qE, uE = (0, OE.Lc)(UE.getUint32(2)), pE = qE >> 5 & 1, lE = UE.getUint8(12), DE = [];
            for (let EE = 0; EE < 6; EE++) DE.push(UE.getUint8(6 + EE))
          }
          let qE = "hev1.";
          for (qE += ["", "A", "B", "C"][EE] + mE, qE += ".", qE += uE.toString(16).toUpperCase(), qE += ".", qE += 0 === pE ? "L" : "H", qE += lE; DE.length > 0 && 0 === DE[DE.length - 1];) DE.pop();
          return DE.length > 0 && (qE += ".", qE += DE.map((EE => EE.toString(16).toUpperCase())).join(".")), qE
        }
        if ("vp8" === mE) return "vp8";
        if ("vp9" === mE) {
          if (!DE) {
            const mE = EE.width * EE.height;
            let XE = (0, OE.oc)(cE).level;
            for (const EE of cE)
              if (mE <= EE.maxPictureSize) {
                XE = EE.level;
                break
              } return `vp09.00.${XE.toString().padStart(2,"0")}.08`
          }
          let mE = `vp09.${DE.profile.toString().padStart(2,"0")}.${DE.level.toString().padStart(2,"0")}.${DE.bitDepth.toString().padStart(2,"0")}.${DE.chromaSubsampling.toString().padStart(2,"0")}`;
          return mE += `.${DE.colourPrimaries.toString().padStart(2,"0")}.${DE.transferCharacteristics.toString().padStart(2,"0")}.${DE.matrixCoefficients.toString().padStart(2,"0")}.${DE.videoFullRangeFlag.toString().padStart(2,"0")}`, mE.endsWith(ME) && (mE = mE.slice(0, -15)), mE
        }
        if ("av1" === mE) {
          if (!qE) {
            const mE = EE.width * EE.height;
            let XE = (0, OE.oc)(cE).level;
            for (const EE of cE)
              if (mE <= EE.maxPictureSize) {
                XE = EE.level;
                break
              } return `av01.0.${XE.toString().padStart(2,"0")}M.08`
          }
          const mE = qE.profile,
            XE = qE.level.toString().padStart(2, "0"),
            lE = qE.tier ? "H" : "M",
            UE = qE.bitDepth.toString().padStart(2, "0"),
            DE = qE.monochrome ? "1" : "0",
            CE = 100 * qE.chromaSubsamplingX + 10 * qE.chromaSubsamplingY + 1 * (qE.chromaSubsamplingX && qE.chromaSubsamplingY ? qE.chromaSamplePosition : 0);
          let IE, LE, ME, AE;
          (0, uE.r)(qE) ? (IE = qE.colourPrimaries, LE = qE.transferCharacteristics, ME = qE.matrixCoefficients, AE = qE.videoFullRangeFlag) : (IE = pE?.primaries ? OE.g[pE.primaries] : 1, LE = pE?.transfer ? OE.A[pE.transfer] : 1, ME = pE?.matrix ? OE.s[pE.matrix] : 1, AE = pE?.fullRange ? 1 : 0);
          let PE = `av01.${mE}.${XE}${lE}.${UE}`;
          return PE += `.${DE}.${CE.toString().padStart(3,"0")}`, PE += `.${IE.toString().padStart(2,"0")}`, PE += `.${LE.toString().padStart(2,"0")}`, PE += `.${ME.toString().padStart(2,"0")}`, PE += `.${AE}`, PE.endsWith(eE) && (PE = PE.slice(0, -17)), PE
        }
        if ("prores" === mE) return CE ?? "apch";
        throw null !== mE && (0, OE.N)(mE), new TypeError(`Unhandled codec '${mE}'.`)
      },
      HE = (EE, mE, XE) => {
        if ("aac" === EE) return mE >= 2 && XE <= 24e3 ? "mp4a.40.29" : XE <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === EE) return "mp3";
        if ("opus" === EE) return "opus";
        if ("vorbis" === EE) return "vorbis";
        if ("flac" === EE) return "flac";
        if ("ac3" === EE) return "ac-3";
        if ("eac3" === EE) return "ec-3";
        if ("dts" === EE) return "dtsc";
        if (lE.includes(EE)) return EE;
        throw new TypeError(`Unhandled codec '${EE}'.`)
      },
      hE = 48e3,
      jE = /^pcm-([usf])(\d+)(be)?$/,
      zE = EE => {
        if ((0, OE.R)(lE.includes(EE)), "ulaw" === EE) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === EE) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const mE = jE.exec(EE);
        let XE;
        (0, OE.R)(mE), XE = "u" === mE[1] ? "unsigned" : "s" === mE[1] ? "signed" : "float";
        return {
          dataType: XE,
          sampleSize: Number(mE[2]) / 8,
          littleEndian: "be" !== mE[3],
          silentValue: "pcm-u8" === EE ? 128 : 0
        }
      },
      QE = EE => EE.startsWith("avc1") || EE.startsWith("avc3") ? "avc" : EE.startsWith("hev1") || EE.startsWith("hvc1") ? "hevc" : "vp8" === EE ? "vp8" : EE.startsWith("vp09") ? "vp9" : EE.startsWith("av01") ? "av1" : AE.includes(EE) ? "prores" : "mp3" === EE || "mp4a.69" === EE || "mp4a.6B" === EE || "mp4a.6b" === EE || "mp4a.40.34" === EE ? "mp3" : EE.startsWith("mp4a.40.") || "mp4a.67" === EE ? "aac" : "opus" === EE || "Opus" === EE ? "opus" : "vorbis" === EE ? "vorbis" : "flac" === EE ? "flac" : "ac-3" === EE || "ac3" === EE ? "ac3" : "ec-3" === EE || "eac3" === EE ? "eac3" : PE.includes(EE) ? "dts" : "ulaw" === EE ? "ulaw" : "alaw" === EE ? "alaw" : jE.test(EE) ? EE : "webvtt" === EE ? "webvtt" : null,
      SE = EE => "avc" === EE ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === EE ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      iE = EE => "aac" === EE ? {
        aac: {
          format: "aac"
        }
      } : "opus" === EE ? {
        opus: {
          format: "opus"
        }
      } : {},
      sE = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...AE],
      RE = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      BE = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      fE = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      KE = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      gE = (EE, mE) => {
        if (!EE) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof EE) throw new TypeError("Video chunk metadata must be an object.");
        if (!EE.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof EE.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof EE.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!sE.some((mE => EE.decoderConfig.codec.startsWith(mE)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(EE.decoderConfig.codedWidth) || EE.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(EE.decoderConfig.codedHeight) || EE.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== EE.decoderConfig.displayAspectWidth && (!Number.isInteger(EE.decoderConfig.displayAspectWidth) || EE.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== EE.decoderConfig.displayAspectHeight && (!Number.isInteger(EE.decoderConfig.displayAspectHeight) || EE.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== EE.decoderConfig.displayAspectWidth !== (void 0 !== EE.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== EE.decoderConfig.description && !(0, OE.Jb)(EE.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== EE.decoderConfig.colorSpace) {
          const {
            colorSpace: mE
          } = EE.decoderConfig;
          if ("object" !== typeof mE) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const XE = Object.keys(OE.g);
          if (null != mE.primaries && !XE.includes(mE.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${XE.join(", ")}.`);
          const uE = Object.keys(OE.A);
          if (null != mE.transfer && !uE.includes(mE.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${uE.join(", ")}.`);
          const pE = Object.keys(OE.s);
          if (null != mE.matrix && !pE.includes(mE.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${pE.join(", ")}.`);
          if (null != mE.fullRange && "boolean" !== typeof mE.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (EE.decoderConfig.codec.startsWith("avc1") || EE.decoderConfig.codec.startsWith("avc3")) {
          if (!RE.test(EE.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (EE.decoderConfig.codec.startsWith("hev1") || EE.decoderConfig.codec.startsWith("hvc1")) {
          if (!BE.test(EE.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (EE.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== EE.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (EE.decoderConfig.codec.startsWith("vp09")) {
          if (!fE.test(EE.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (EE.decoderConfig.codec.startsWith("av01")) {
          if (!KE.test(EE.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (AE.some((mE => EE.decoderConfig.codec.startsWith(mE))) && !AE.some((mE => EE.decoderConfig.codec === mE))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${AE.join(", ")}.`);
        if (null !== mE && QE(EE.decoderConfig.codec) !== mE) throw new TypeError(`Video chunk metadata decoder configuration codec string '${EE.decoderConfig.codec}' does not fit to the track codec '${mE}'.`)
      },
      WE = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      xE = (EE, mE) => {
        if (!EE) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof EE) throw new TypeError("Audio chunk metadata must be an object.");
        if (!EE.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof EE.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof EE.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!WE.some((mE => EE.decoderConfig.codec.startsWith(mE)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(EE.decoderConfig.sampleRate) || EE.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(EE.decoderConfig.numberOfChannels) || EE.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== EE.decoderConfig.description && !(0, OE.Jb)(EE.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (EE.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== EE.decoderConfig.codec && "mp4a.6B" !== EE.decoderConfig.codec && "mp4a.6b" !== EE.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(EE.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (EE.decoderConfig.codec.startsWith("mp3") || EE.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== EE.decoderConfig.codec && "mp4a.69" !== EE.decoderConfig.codec && "mp4a.6B" !== EE.decoderConfig.codec && "mp4a.6b" !== EE.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (EE.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== EE.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (EE.decoderConfig.description && EE.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (EE.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== EE.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!EE.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (EE.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== EE.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const mE = 42;
          if (!EE.decoderConfig.description || EE.decoderConfig.description.byteLength < mE) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (EE.decoderConfig.codec.startsWith("ac-3") || EE.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== EE.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (EE.decoderConfig.codec.startsWith("ec-3") || EE.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== EE.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (EE.decoderConfig.codec.startsWith("dts")) {
          if (!PE.includes(EE.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${PE.join(", ")}.`)
        } else if ((EE.decoderConfig.codec.startsWith("pcm") || EE.decoderConfig.codec.startsWith("ulaw") || EE.decoderConfig.codec.startsWith("alaw")) && !lE.includes(EE.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${lE.join(", ")}).`);
        if (null !== mE && QE(EE.decoderConfig.codec) !== mE) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${EE.decoderConfig.codec}' does not fit to the track codec '${mE}'.`)
      },
      NE = EE => {
        if (!EE) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof EE) throw new TypeError("Subtitle metadata must be an object.");
        if (!EE.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof EE.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof EE.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42562: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      h: () => IE,
      k: () => PE,
      l: () => DE,
      m: () => oE,
      p: () => qE,
      t: () => lE
    });
    var uE = XE(42501),
      OE = XE(42473),
      pE = XE(42569);
    new Map, new Map;
    const lE = EE => {
        if (!EE || "object" !== typeof EE) throw new TypeError("Encoding config must be an object.");
        if (!uE.r.includes(EE.codec)) throw new TypeError(`Invalid video codec '${EE.codec}'. Must be one of: ${uE.r.join(", ")}.`);
        const mE = EE.bitrate;
        if (void 0 === EE.quality && void 0 === mE) throw new TypeError("config.quality must be provided.");
        if (void 0 !== EE.quality && void 0 !== mE) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== EE.quality && !(EE.quality instanceof cE)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== mE && !(mE instanceof cE) && (!Number.isInteger(mE) || mE <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== EE.keyFrameInterval && (!Number.isFinite(EE.keyFrameInterval) || EE.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== EE.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(EE.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== EE.transform) {
          if ("object" !== typeof EE.transform || !EE.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== EE.transform.width && (!Number.isInteger(EE.transform.width) || EE.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== EE.transform.height && (!Number.isInteger(EE.transform.height) || EE.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== EE.transform.fit && !["fill", "contain", "cover"].includes(EE.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== EE.transform.width && void 0 !== EE.transform.height && void 0 === EE.transform.fit && !["fill", "contain", "cover"].includes(EE.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== EE.transform.fit && ["fill", "contain", "cover"].includes(EE.sizeChangeBehavior) && EE.transform.fit !== EE.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== EE.transform.rotate && ![0, 90, 180, 270].includes(EE.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== EE.transform.flip && "boolean" !== typeof EE.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== EE.transform.crop && (0, pE.k)(EE.transform.crop, "config.transform."), void 0 !== EE.transform.process && "function" !== typeof EE.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== EE.transform.frameRate && (!Number.isFinite(EE.transform.frameRate) || EE.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== EE.transform.force && "boolean" !== typeof EE.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== EE.onEncodedPacket && "function" !== typeof EE.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== EE.onEncoderConfig && "function" !== typeof EE.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== EE.onEncodedSample && "function" !== typeof EE.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        UE(EE.codec, EE)
      },
      UE = (EE, mE) => {
        if (!mE || "object" !== typeof mE) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== mE.alpha && !["discard", "keep"].includes(mE.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const XE = mE.bitrateMode;
        if (void 0 !== XE && !["constant", "variable"].includes(XE)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== mE.latencyMode && !["quality", "realtime"].includes(mE.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== mE.fullCodecString && "string" !== typeof mE.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== mE.fullCodecString && (0, uE.G)(mE.fullCodecString) !== EE) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${EE}).`);
        if (void 0 !== mE.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(mE.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== mE.scalabilityMode && "string" !== typeof mE.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== mE.contentHint && "string" !== typeof mE.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      DE = EE => {
        const mE = EE.bitrateMode,
          XE = EE.quality._toVideoRateControl(EE.codec, EE.width, EE.height, mE),
          pE = (mE, XE, OE) => ({
            codec: EE.fullCodecString ?? (0, uE.w)(EE.codec, EE.width, EE.height, OE, "keep" === EE.alpha),
            width: EE.width,
            height: EE.height,
            displayWidth: EE.squarePixelWidth,
            displayHeight: EE.squarePixelHeight,
            bitrate: mE,
            bitrateMode: XE,
            alpha: EE.alpha ?? "discard",
            framerate: EE.framerate,
            latencyMode: EE.latencyMode,
            hardwareAcceleration: EE.hardwareAcceleration,
            scalabilityMode: EE.scalabilityMode,
            contentHint: EE.contentHint,
            ...(0, uE.F)(EE.codec)
          }),
          lE = [];
        return null !== XE.quantizer && lE.push({
          config: pE(void 0, "quantizer", XE.bitrate),
          quantizer: XE.quantizer
        }), "quantizer" !== XE.bitrateMode && lE.push({
          config: pE(XE.bitrate, XE.bitrateMode, XE.bitrate),
          quantizer: null
        }), (0, OE.R)(lE.length > 0), lE
      },
      qE = EE => {
        if (!EE || "object" !== typeof EE) throw new TypeError("Encoding config must be an object.");
        if (!uE.b.includes(EE.codec)) throw new TypeError(`Invalid audio codec '${EE.codec}'. Must be one of: ${uE.b.join(", ")}.`);
        const mE = EE.bitrate;
        if (void 0 === EE.quality && void 0 === mE && !uE.k.includes(EE.codec) && "flac" !== EE.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== EE.quality && void 0 !== mE) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== EE.quality && !(EE.quality instanceof cE)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== mE && !(mE instanceof cE) && (!Number.isInteger(mE) || mE <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== EE.transform) {
          if ("object" !== typeof EE.transform || !EE.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== EE.transform.numberOfChannels && (!Number.isInteger(EE.transform.numberOfChannels) || EE.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== EE.transform.sampleRate && (!Number.isInteger(EE.transform.sampleRate) || EE.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== EE.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(EE.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== EE.transform.process && "function" !== typeof EE.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== EE.onEncodedPacket && "function" !== typeof EE.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== EE.onEncoderConfig && "function" !== typeof EE.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== EE.onEncodedSample && "function" !== typeof EE.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        CE(EE.codec, EE)
      },
      CE = (EE, mE) => {
        if (!mE || "object" !== typeof mE) throw new TypeError("Encoding options must be an object.");
        const XE = mE.bitrateMode;
        if (void 0 !== XE && !["constant", "variable"].includes(XE)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== mE.fullCodecString && "string" !== typeof mE.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== mE.fullCodecString && (0, uE.G)(mE.fullCodecString) !== EE) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${EE}).`)
      },
      IE = EE => {
        const mE = EE.bitrateMode;
        return {
          codec: EE.fullCodecString ?? (0, uE.v)(EE.codec, EE.numberOfChannels, EE.sampleRate),
          numberOfChannels: EE.numberOfChannels,
          sampleRate: EE.sampleRate,
          bitrate: EE.quality?._toAudioBitrate(EE.codec),
          bitrateMode: EE.quality?._bitrateMode ?? mE,
          ...(0, uE.D)(EE.codec)
        }
      };
    class cE {
      constructor(EE) {
        if ("number" !== typeof EE && "string" !== typeof EE || (EE = {
            quality: EE
          }), !EE || "object" !== typeof EE) throw new TypeError("options must be an object.");
        if (void 0 !== EE.bitrateMode && !["constant", "variable"].includes(EE.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in EE) {
          if ("string" === typeof EE.quality ? !(EE.quality in LE) : "number" !== typeof EE.quality || Number.isNaN(EE.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== EE.preferBitrate && "boolean" !== typeof EE.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in EE || "quantizer" in EE) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof EE.quality ? LE[EE.quality] : EE.quality, this._preferBitrate = EE.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== EE.bitrate && (!Number.isInteger(EE.bitrate) || EE.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== EE.quantizer && (!Number.isInteger(EE.quantizer) || EE.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === EE.bitrate && void 0 === EE.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in EE) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = EE.bitrate, this._quantizer = EE.quantizer
        }
        this._bitrateMode = EE.bitrateMode
      }
      _toVideoRateControl(EE, mE, XE, uE) {
        const pE = ME[EE];
        let lE, UE = null,
          DE = this._bitrateMode ?? uE ?? "variable";
        if (void 0 !== this._quantizer) {
          if (pE)
            if (this._quantizer < pE.min || this._quantizer > pE.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${EE}'; must be between ${pE.min} and ${pE.max}.`)
            } else UE = this._quantizer, void 0 === this._bitrate && (DE = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${EE}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && pE && !this._preferBitrate && ((0, OE.R)(void 0 !== this._quality), UE = (0, OE.db)(Math.round((0, OE.rc)(pE.worst, pE.best, this._quality)), pE.min, pE.max));
        if (void 0 !== this._bitrate) lE = this._bitrate;
        else {
          let uE = this._quality;
          void 0 === uE && ((0, OE.R)(null !== UE && pE), uE = (0, OE.db)((UE - pE.worst) / (pE.best - pE.worst), 0, 1)), lE = AE(EE, mE, XE, eE(uE))
        }
        return {
          quantizer: UE,
          bitrate: lE,
          bitrateMode: DE
        }
      }
      _toVideoBitrate(EE, mE, XE) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, OE.R)(void 0 !== this._quality), AE(EE, mE, XE, eE(this._quality)))
      }
      _toAudioBitrate(EE) {
        if (uE.k.includes(EE) || "flac" === EE) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const mE = eE(this._quality),
          XE = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [EE];
        if (!XE) throw new Error(`Unhandled codec: ${EE}`);
        let OE = XE * mE;
        if ("aac" === EE) {
          OE = [96e3, 128e3, 16e4, 192e3].reduce(((EE, mE) => Math.abs(mE - OE) < Math.abs(EE - OE) ? mE : EE))
        } else if ("opus" === EE || "vorbis" === EE) OE = Math.max(6e3, OE);
        else if ("mp3" === EE) {
          OE = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((EE, mE) => Math.abs(mE - OE) < Math.abs(EE - OE) ? mE : EE))
        }
        return 1e3 * Math.round(OE / 1e3)
      }
    }
    const LE = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      ME = {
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
      eE = EE => .3 * Math.exp(2.5538 * EE),
      AE = (EE, mE, XE, uE) => {
        const OE = mE * XE,
          pE = 3e6,
          lE = pE * Math.pow(OE / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [EE] * uE;
        return 1e3 * Math.ceil(lE / 1e3)
      },
      PE = (EE, mE) => "avc" === EE ? {
        avc: {
          quantizer: mE
        }
      } : "hevc" === EE ? {
        hevc: {
          quantizer: mE
        }
      } : "vp9" === EE ? {
        vp9: {
          quantizer: mE
        }
      } : "av1" === EE ? {
        av1: {
          quantizer: mE
        }
      } : void(0, OE.R)(!1),
      oE = (EE, mE) => void 0 !== EE ? EE : void 0 !== mE ? mE instanceof cE ? mE : new cE({
        bitrate: mE
      }) : void 0
  },
  42517: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE
    });
    var uE, OE = XE(42473);
    ! function(EE) {
      EE[EE.Silent = 0] = "Silent", EE[EE.Errors = 1] = "Errors", EE[EE.Warnings = 2] = "Warnings", EE[EE.Info = 3] = "Info"
    }(uE || (uE = {}));
    class pE {
      constructor() {}
      static get level() {
        return pE._level
      }
      static set level(EE) {
        if (EE !== uE.Silent && EE !== uE.Errors && EE !== uE.Warnings && EE !== uE.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        pE._level = EE
      }
      static get _emitter() {
        return pE._emitterInstance ??= new OE.l
      }
      static on(EE, mE, XE) {
        return pE._emitter.on(EE, mE, XE)
      }
      static _error() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        pE._emitter._emit("error", mE), pE._level >= uE.Errors && console.error(...mE)
      }
      static _warn() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        pE._emitter._emit("warn", mE), pE._level >= uE.Warnings && console.warn(...mE)
      }
      static _info() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        pE._emitter._emit("info", mE), pE._level >= uE.Info && console.info(...mE)
      }
    }
    pE._level = uE.Info, pE._emitterInstance = null
  },
  42575: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      e: () => CE,
      i: () => DE,
      m: () => IE,
      n: () => lE
    });
    XE(42486);
    var uE = XE(42501);
    XE(42473), XE(42530);
    var OE = XE(42558);
    XE(42569), XE(42562);
    XE(42509), XE(42517), "function" === typeof SuppressedError && SuppressedError;
    class pE {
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
      async _flushAndClose(EE) {}
      close() {
        if (this._closingPromise) return;
        const EE = this._connectedTrack;
        if (!EE) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === EE.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== EE.output.state && "finalized" !== EE.output.state && EE.output._muxer.onTrackClose(EE)
        })()
      }
      async _flushOrWaitForOngoingClose(EE) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(EE), this._closed = !0
        })()
      }
    }
    class lE extends pE {
      constructor(EE) {
        if (super(), !uE.r.includes(EE)) throw new TypeError(`Invalid video codec '${EE}'. Must be one of: ${uE.r.join(", ")}.`);
        this._codec = EE
      }
    }
    const UE = (EE, mE) => {
      if (EE.metadata.hasOnlyKeyPackets && "key" !== mE.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class DE extends lE {
      constructor(EE) {
        super(EE)
      }
      add(EE, mE) {
        if (!(EE instanceof OE.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (EE.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== mE && (!mE || "object" !== typeof mE)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), UE(this._connectedTrack, EE), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, EE, mE)
      }
    }
    class qE extends pE {
      constructor(EE) {
        if (super(), !uE.b.includes(EE)) throw new TypeError(`Invalid audio codec '${EE}'. Must be one of: ${uE.b.join(", ")}.`);
        this._codec = EE
      }
    }
    class CE extends qE {
      constructor(EE) {
        super(EE)
      }
      add(EE, mE) {
        if (!(EE instanceof OE.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (EE.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== mE && (!mE || "object" !== typeof mE)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, EE, mE)
      }
    }
    class IE extends pE {
      constructor(EE) {
        if (super(), !uE.o.includes(EE)) throw new TypeError(`Invalid subtitle codec '${EE}'. Must be one of: ${uE.o.join(", ")}.`);
        this._codec = EE
      }
    }
  },
  42477: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      g: () => DE,
      j: () => OE,
      n: () => UE,
      o: () => lE,
      p: () => qE
    });
    var uE = XE(42473);
    class OE {
      constructor(EE, mE) {
        if (this.data = EE, this.mimeType = mE, !(EE instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof mE) throw new TypeError("mimeType must be a string.")
      }
    }
    class pE {
      constructor(EE, mE, XE, uE) {
        if (this.data = EE, this.mimeType = mE, this.name = XE, this.description = uE, !(EE instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== mE && "string" !== typeof mE) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== XE && "string" !== typeof XE) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== uE && "string" !== typeof uE) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const lE = EE => {
        if (!EE || "object" !== typeof EE) throw new TypeError("tags must be an object.");
        if (void 0 !== EE.title && "string" !== typeof EE.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== EE.description && "string" !== typeof EE.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== EE.artist && "string" !== typeof EE.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== EE.album && "string" !== typeof EE.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== EE.albumArtist && "string" !== typeof EE.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== EE.trackNumber && (!Number.isInteger(EE.trackNumber) || EE.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== EE.tracksTotal && (!Number.isInteger(EE.tracksTotal) || EE.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== EE.discNumber && (!Number.isInteger(EE.discNumber) || EE.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== EE.discsTotal && (!Number.isInteger(EE.discsTotal) || EE.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== EE.genre && "string" !== typeof EE.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== EE.date && (!(EE.date instanceof Date) || Number.isNaN(EE.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== EE.beatsPerMinute && (!Number.isInteger(EE.beatsPerMinute) || EE.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== EE.lyrics && "string" !== typeof EE.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== EE.images) {
          if (!Array.isArray(EE.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const mE of EE.images) {
            if (!mE || "object" !== typeof mE) throw new TypeError("Each image in tags.images must be an object.");
            if (!(mE.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof mE.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(mE.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== EE.comment && "string" !== typeof EE.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== EE.raw) {
          if (!EE.raw || "object" !== typeof EE.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const mE of Object.values(EE.raw))
            if (null !== mE && "string" !== typeof mE && (!Array.isArray(mE) || !mE.every((EE => "string" === typeof EE))) && !(mE instanceof Uint8Array) && !(mE instanceof OE) && !(mE instanceof pE) && !(0, uE.$b)(mE)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      UE = EE => void 0 === EE.title && void 0 === EE.description && void 0 === EE.artist && void 0 === EE.album && void 0 === EE.albumArtist && void 0 === EE.trackNumber && void 0 === EE.tracksTotal && void 0 === EE.discNumber && void 0 === EE.discsTotal && void 0 === EE.genre && void 0 === EE.beatsPerMinute && void 0 === EE.date && void 0 === EE.lyrics && (!EE.images || 0 === EE.images.length) && void 0 === EE.comment && (void 0 === EE.raw || 0 === Object.keys(EE.raw).length),
      DE = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      qE = EE => {
        if (!EE || "object" !== typeof EE) throw new TypeError("disposition must be an object.");
        if (void 0 !== EE.default && "boolean" !== typeof EE.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== EE.primary && "boolean" !== typeof EE.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== EE.forced && "boolean" !== typeof EE.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== EE.original && "boolean" !== typeof EE.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== EE.commentary && "boolean" !== typeof EE.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== EE.hearingImpaired && "boolean" !== typeof EE.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== EE.visuallyImpaired && "boolean" !== typeof EE.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42473: (EE, mE, XE) => {
    function uE(EE) {
      if (!EE) throw new Error("Assertion failed.")
    }
    XE.d(mE, {
      $: () => DE,
      $b: () => Gm,
      A: () => sE,
      Ac: () => lE,
      Ad: () => Nm,
      Bb: () => Em,
      Bd: () => yE,
      C: () => jE,
      Cc: () => bm,
      Fb: () => Jm,
      Fc: () => mm,
      G: () => ZE,
      I: () => zm,
      Ic: () => NE,
      Jb: () => fE,
      Jc: () => JE,
      K: () => jm,
      Kc: () => TE,
      Lb: () => cm,
      Lc: () => WE,
      N: () => wE,
      Nb: () => Mm,
      Oc: () => IE,
      Pb: () => Cm,
      R: () => uE,
      Sb: () => um,
      Sc: () => aE,
      T: () => xE,
      Tc: () => dE,
      Ub: () => SE,
      V: () => Tm,
      Vc: () => LE,
      Wb: () => oE,
      X: () => gE,
      Xc: () => Wm,
      Yb: () => Hm,
      _c: () => nE,
      ac: () => Am,
      ad: () => VE,
      c: () => KE,
      db: () => YE,
      dc: () => PE,
      dd: () => vE,
      fc: () => Dm,
      fd: () => Qm,
      g: () => iE,
      hb: () => xm,
      i: () => lm,
      ib: () => Pm,
      ic: () => hm,
      id: () => zE,
      jb: () => BE,
      jd: () => QE,
      l: () => wm,
      mc: () => om,
      md: () => Fm,
      nb: () => eE,
      o: () => UE,
      oc: () => AE,
      pb: () => pm,
      qd: () => HE,
      rb: () => qE,
      rc: () => kE,
      rd: () => bE,
      s: () => RE,
      tb: () => FE,
      uc: () => Lm,
      v: () => pE,
      vb: () => tE,
      vd: () => ym,
      w: () => Om,
      xd: () => Sm,
      yb: () => GE,
      yc: () => rE,
      zc: () => ME
    });
    const OE = Math.PI / 180,
      pE = 180 / Math.PI,
      lE = EE => {
        const mE = (EE % 360 + 360) % 360;
        if (0 === mE || 90 === mE || 180 === mE || 270 === mE) return mE;
        throw new Error(`Invalid rotation ${EE}.`)
      },
      UE = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      DE = (EE, mE, XE) => {
        const [uE, OE, , pE, lE] = EE, UE = Math.abs(uE) * mE + Math.abs(pE) * XE, DE = Math.abs(OE) * mE + Math.abs(lE) * XE;
        return ME(ME(cE(-mE / 2, -XE / 2), EE), cE(UE / 2, DE / 2))
      },
      qE = EE => {
        const [mE, XE] = EE, uE = Math.atan2(XE, CE(EE) ? -mE : mE);
        return lE(dE(uE * pE, 90))
      },
      CE = EE => {
        const [mE, XE, , uE, OE] = EE;
        return mE * OE - XE * uE < 0
      },
      IE = EE => {
        const mE = EE * OE,
          XE = Math.round(Math.cos(mE)),
          uE = Math.round(Math.sin(mE));
        return [XE, uE, 0, -uE, XE, 0, 0, 0, 1]
      },
      cE = (EE, mE) => [1, 0, 0, 0, 1, 0, EE, mE, 1],
      LE = (EE, mE) => [EE, 0, 0, 0, mE, 0, 0, 0, 1],
      ME = (EE, mE) => {
        const XE = new Array(9);
        for (let uE = 0; uE < 3; uE++)
          for (let OE = 0; OE < 3; OE++) XE[3 * uE + OE] = EE[3 * uE] * mE[OE] + EE[3 * uE + 1] * mE[3 + OE] + EE[3 * uE + 2] * mE[6 + OE];
        return XE
      },
      eE = (EE, mE, XE, uE) => ({
        rotation: lE(EE + (mE ? -XE : XE)),
        flip: mE !== uE
      }),
      AE = EE => EE && EE[EE.length - 1],
      PE = EE => EE >= 0 && EE < 2 ** 32,
      oE = EE => EE >= -(2 ** 31) && EE < 2 ** 31,
      JE = EE => {
        let mE = 0;
        for (; 0 === EE.readBits(1) && mE < 32;) mE++;
        if (mE >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << mE) - 1 + EE.readBits(mE)
      },
      TE = EE => {
        const mE = JE(EE);
        return 0 === (1 & mE) ? -(mE >> 1) : mE + 1 >> 1
      },
      yE = (EE, mE, XE, uE) => {
        for (let OE = mE; OE < XE; OE++) {
          const mE = Math.floor(OE / 8);
          let pE = EE[mE];
          const lE = 7 - (7 & OE);
          pE &= ~(1 << lE), pE |= (uE & 1 << XE - OE - 1) >> XE - OE - 1 << lE, EE[mE] = pE
        }
      },
      bE = EE => EE.constructor === Uint8Array ? EE : ArrayBuffer.isView(EE) ? new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength) : new Uint8Array(EE),
      HE = EE => EE.constructor === DataView ? EE : ArrayBuffer.isView(EE) ? new DataView(EE.buffer, EE.byteOffset, EE.byteLength) : new DataView(EE),
      hE = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const mE = new Uint8Array(3 * EE.length);
          let XE = 0;
          for (let uE = 0; uE < EE.length; uE++) {
            let OE = EE.charCodeAt(uE);
            if (OE < 128) mE[XE++] = OE;
            else if (OE < 2048) mE[XE++] = 192 | OE >> 6, mE[XE++] = 128 | 63 & OE;
            else if (OE < 55296 || OE > 57343) mE[XE++] = 224 | OE >> 12, mE[XE++] = 128 | OE >> 6 & 63, mE[XE++] = 128 | 63 & OE;
            else {
              const pE = uE + 1 < EE.length ? EE.charCodeAt(uE + 1) : 0;
              OE < 56320 && pE >= 56320 && pE <= 57343 ? (OE = 65536 + (OE - 55296 << 10) + (pE - 56320), uE++, mE[XE++] = 240 | OE >> 18, mE[XE++] = 128 | OE >> 12 & 63, mE[XE++] = 128 | OE >> 6 & 63, mE[XE++] = 128 | 63 & OE) : (mE[XE++] = 239, mE[XE++] = 191, mE[XE++] = 189)
            }
          }
          return mE.slice(0, XE)
        }
      },
      jE = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const mE = EE.trim().toLowerCase();
          if ("utf-8" === mE || "utf8" === mE || "unicode-1-1-utf-8" === mE) this.encoding = "utf-8";
          else if ("utf-16le" === mE || "utf-16" === mE) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== mE) throw new RangeError(`The encoding label provided ('${EE}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(EE) {
          const mE = EE ? bE(EE) : new Uint8Array(0),
            XE = [];
          if ("utf-8" === this.encoding) {
            let EE = mE.length >= 3 && 239 === mE[0] && 187 === mE[1] && 191 === mE[2] ? 3 : 0;
            for (; EE < mE.length;) {
              const uE = mE[EE];
              if (uE < 128) {
                XE.push(uE), EE++;
                continue
              }
              let OE, pE;
              if (uE >= 194 && uE < 224) OE = 1, pE = 31 & uE;
              else if (uE >= 224 && uE < 240) OE = 2, pE = 15 & uE;
              else {
                if (!(uE >= 240 && uE < 245)) {
                  XE.push(65533), EE++;
                  continue
                }
                OE = 3, pE = 7 & uE
              }
              let lE = 224 === uE ? 160 : 240 === uE ? 144 : 128,
                UE = 237 === uE ? 159 : 244 === uE ? 143 : 191,
                DE = 1;
              for (; DE <= OE; DE++) {
                const XE = EE + DE < mE.length ? mE[EE + DE] : 0;
                if (XE < lE || XE > UE) break;
                pE = pE << 6 | 63 & XE, lE = 128, UE = 191
              }
              EE += DE, DE <= OE ? XE.push(65533) : pE >= 65536 ? (pE -= 65536, XE.push(55296 | pE >> 10, 56320 | 1023 & pE)) : XE.push(pE)
            }
          } else {
            const EE = "utf-16le" === this.encoding,
              uE = EE ? 255 : 254,
              OE = EE ? 254 : 255;
            let pE = mE.length >= 2 && mE[0] === uE && mE[1] === OE ? 2 : 0;
            for (; pE + 1 < mE.length;) {
              const uE = EE ? mE[pE] | mE[pE + 1] << 8 : mE[pE] << 8 | mE[pE + 1];
              if (pE += 2, uE >= 55296 && uE <= 56319) {
                const OE = pE + 1 < mE.length ? EE ? mE[pE] | mE[pE + 1] << 8 : mE[pE] << 8 | mE[pE + 1] : -1;
                OE >= 56320 && OE <= 57343 ? (XE.push(uE, OE), pE += 2) : XE.push(65533)
              } else uE >= 56320 && uE <= 57343 ? XE.push(65533) : XE.push(uE)
            }
            pE < mE.length && XE.push(65533)
          }
          let uE = "";
          for (let OE = 0; OE < XE.length; OE += 8192) uE += String.fromCharCode(...XE.slice(OE, OE + 8192));
          return uE
        }
      },
      zE = new jE,
      QE = new hE,
      SE = EE => {
        for (let mE = 0; mE < EE.length; mE++) {
          if (EE.charCodeAt(mE) > 255) return !1
        }
        return !0
      },
      iE = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      sE = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      RE = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      BE = EE => !EE || null == EE.primaries && null == EE.transfer && null == EE.matrix && null == EE.fullRange,
      fE = EE => EE instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && EE instanceof SharedArrayBuffer || ArrayBuffer.isView(EE);
    class KE {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let EE;
        const mE = new Promise((mE => {
            let XE = !1;
            EE = () => {
              XE || (mE(), this.pending--, XE = !0)
            }
          })),
          XE = this.currentPromise;
        return this.currentPromise = mE, this.pending++, await XE, EE
      }
    }
    const gE = EE => [...EE].map((EE => EE.toString(16).padStart(2, "0"))).join(""),
      WE = EE => (EE = (EE = (EE = (EE = (EE = EE >> 1 & 1431655765 | (1431655765 & EE) << 1) >> 2 & 858993459 | (858993459 & EE) << 2) >> 4 & 252645135 | (252645135 & EE) << 4) >> 8 & 16711935 | (16711935 & EE) << 8) >> 16 & 65535 | (65535 & EE) << 16) >>> 0,
      xE = (EE, mE, XE) => {
        let uE = 0,
          OE = EE.length - 1,
          pE = -1;
        for (; uE <= OE;) {
          const lE = uE + (OE - uE + 1) / 2 | 0;
          XE(EE[lE]) <= mE ? (pE = lE, uE = lE + 1) : OE = lE - 1
        }
        return pE
      },
      NE = () => {
        let EE, mE;
        return {
          promise: new Promise(((XE, uE) => {
            EE = XE, mE = uE
          })),
          resolve: EE,
          reject: mE
        }
      },
      FE = (EE, mE) => {
        for (let XE = EE.length - 1; XE >= 0; XE--)
          if (mE(EE[XE])) return XE;
        return -1
      },
      wE = EE => {
        throw new Error(`Unexpected value: ${EE}`)
      },
      GE = (EE, mE, XE) => {
        const uE = EE.getUint8(mE),
          OE = EE.getUint8(mE + 1),
          pE = EE.getUint8(mE + 2);
        return XE ? uE | OE << 8 | pE << 16 : uE << 16 | OE << 8 | pE
      },
      vE = (EE, mE, XE, uE) => {
        XE >>>= 0, XE &= 16777215, uE ? (EE.setUint8(mE, 255 & XE), EE.setUint8(mE + 1, XE >>> 8 & 255), EE.setUint8(mE + 2, XE >>> 16 & 255)) : (EE.setUint8(mE, XE >>> 16 & 255), EE.setUint8(mE + 1, XE >>> 8 & 255), EE.setUint8(mE + 2, 255 & XE))
      },
      nE = (EE, mE, XE, uE) => {
        (XE = YE(XE, -8388608, 8388607)) < 0 && (XE = XE + 16777216 & 16777215), vE(EE, mE, XE, uE)
      },
      VE = (EE, mE, XE, uE) => {
        uE ? (EE.setUint32(mE + 0, XE, !0), EE.setInt32(mE + 4, Math.floor(XE / 2 ** 32), !0)) : (EE.setInt32(mE + 0, Math.floor(XE / 2 ** 32), !0), EE.setUint32(mE + 4, XE, !0))
      },
      YE = (EE, mE, XE) => Math.max(mE, Math.min(XE, EE)),
      kE = (EE, mE, XE) => EE + (mE - EE) * XE,
      rE = (EE, mE) => EE - Math.floor(EE / mE) * mE,
      ZE = "und",
      dE = (EE, mE) => Math.round(EE / mE) * mE,
      aE = (EE, mE) => Math.round(EE * mE) / mE,
      tE = (EE, mE) => Math.floor(EE * mE) / mE,
      Em = EE => {
        let mE = 0;
        for (; EE;) mE++, EE >>= 1;
        return mE
      },
      mm = EE => {
        let mE = 0;
        for (; 0 !== EE;) EE &= EE - 1, mE++;
        return mE
      },
      Xm = /^[a-z]{3}$/,
      um = EE => Xm.test(EE),
      Om = 1e6 * (1 + Number.EPSILON),
      pm = (EE, mE) => {
        const XE = EE < 0 ? -1 : 1;
        let uE = 0,
          OE = 1,
          pE = 1,
          lE = 0,
          UE = EE = Math.abs(EE);
        for (;;) {
          const EE = Math.floor(UE),
            DE = EE * pE + uE,
            qE = EE * lE + OE;
          if (qE > mE) return {
            num: XE * pE,
            den: lE
          };
          if (uE = pE, OE = lE, pE = DE, lE = qE, UE = 1 / (UE - EE), !isFinite(UE)) break
        }
        return {
          num: XE * pE,
          den: lE
        }
      };
    class lm {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(EE) {
        return this.currentPromise = this.currentPromise.then(EE)
      }
    }
    let Um = null;
    const Dm = () => null !== Um ? Um : Um = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let qm = null;
    const Cm = () => null !== qm ? qm : qm = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Im = null;
    const cm = () => null !== Im ? Im : Im = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Lm = EE => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${EE} is not available in this environment.` : `${EE} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Mm = EE => EE instanceof DOMException && "QuotaExceededError" === EE.name && /reclaimed/i.test(EE.message),
      em = (async () => {})().constructor,
      Am = EE => EE instanceof em || EE instanceof Promise || "function" === typeof EE?.then,
      Pm = (EE, mE) => -1 !== EE ? EE : mE,
      om = function*(EE) {
        for (const mE in EE) {
          const XE = EE[mE];
          void 0 !== XE && (yield {
            key: mE,
            value: XE
          })
        }
      },
      Jm = EE => {
        switch (EE.toLowerCase()) {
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
      Tm = EE => {
        let mE = "";
        for (let XE = 0; XE < EE.length; XE++) mE += String.fromCharCode(EE[XE]);
        return btoa(mE)
      },
      ym = (EE, mE) => {
        if (EE.length !== mE.length) return !1;
        for (let XE = 0; XE < EE.length; XE++)
          if (EE[XE] !== mE[XE]) return !1;
        return !0
      },
      bm = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Hm = EE => "number" === typeof EE && !Number.isNaN(EE),
      hm = (EE, mE) => {
        if (mE.includes("://")) return mE;
        if (EE.includes("://")) {
          const mE = EE.indexOf("?"); - 1 !== mE && (EE = EE.slice(0, mE))
        }
        let XE;
        if (mE.startsWith("/")) {
          const uE = EE.indexOf("://");
          if (-1 === uE) XE = mE;
          else {
            const OE = EE.indexOf("/", uE + 3);
            XE = -1 === OE ? EE + mE : EE.slice(0, OE) + mE
          }
        } else {
          const uE = EE.lastIndexOf("/");
          XE = -1 === uE ? mE : EE.slice(0, uE + 1) + mE
        }
        let uE = "";
        const OE = XE.indexOf("://");
        if (-1 !== OE) {
          const EE = XE.indexOf("/", OE + 3); - 1 !== EE && (uE = XE.slice(0, EE), XE = XE.slice(EE))
        }
        const pE = XE.split("/"),
          lE = [];
        for (const UE of pE) ".." === UE ? lE.pop() : "." !== UE && lE.push(UE);
        return uE + lE.join("/")
      },
      jm = (EE, mE) => {
        let XE = -1,
          uE = 1 / 0;
        for (let OE = 0; OE < EE.length; OE++) {
          const pE = mE(EE[OE]);
          pE < uE && (uE = pE, XE = OE)
        }
        return XE
      },
      zm = (EE, mE) => {
        let XE = -1,
          uE = -1 / 0;
        for (let OE = 0; OE < EE.length; OE++) {
          const pE = mE(EE[OE]);
          pE > uE && (uE = pE, XE = OE)
        }
        return XE
      },
      Qm = EE => {
        uE(Number.isInteger(EE.num)), uE(Number.isInteger(EE.den)), uE(0 !== EE.den);
        let mE = Math.abs(EE.num),
          XE = Math.abs(EE.den);
        for (; 0 !== XE;) {
          const EE = mE % XE;
          mE = XE, XE = EE
        }
        const OE = mE || 1;
        return {
          num: EE.num / OE,
          den: EE.den / OE
        }
      },
      Sm = (EE, mE) => {
        if ("object" !== typeof EE || !EE) throw new TypeError(`${mE} must be an object.`);
        if (!Number.isInteger(EE.left) || EE.left < 0) throw new TypeError(`${mE}.left must be a non-negative integer.`);
        if (!Number.isInteger(EE.top) || EE.top < 0) throw new TypeError(`${mE}.top must be a non-negative integer.`);
        if (!Number.isInteger(EE.width) || EE.width < 0) throw new TypeError(`${mE}.width must be a non-negative integer.`);
        if (!Number.isInteger(EE.height) || EE.height < 0) throw new TypeError(`${mE}.height must be a non-negative integer.`)
      };
    let im, sm = 1;
    const Rm = new Map,
      Bm = new Map,
      fm = () => "undefined" === typeof window,
      Km = () => {
        const EE = new Map,
          mE = new Map;
        self.onmessage = XE => {
          const uE = XE.data;
          switch (uE.type) {
            case "set-timeout": {
              const mE = setTimeout((() => {
                EE.delete(uE.timerId), self.postMessage({
                  type: "fire",
                  timerId: uE.timerId
                })
              }), uE.delay);
              EE.set(uE.timerId, mE)
            }
            break;
            case "set-interval": {
              const EE = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: uE.timerId
                })
              }), uE.delay);
              mE.set(uE.timerId, EE)
            }
            break;
            case "clear-timeout": {
              const mE = EE.get(uE.timerId);
              void 0 !== mE && (clearTimeout(mE), EE.delete(uE.timerId))
            }
            break;
            case "clear-interval": {
              const EE = mE.get(uE.timerId);
              void 0 !== EE && (clearInterval(EE), mE.delete(uE.timerId))
            }
          }
        }
      },
      gm = () => {
        if (im) return im;
        const EE = `(${Km.toString()})();`,
          mE = URL.createObjectURL(new Blob([EE], {
            type: "text/javascript"
          }));
        return im = new Worker(mE), URL.revokeObjectURL(mE), im.onmessage = EE => {
          const mE = EE.data,
            XE = Rm.get(mE.timerId);
          if (XE) return Rm.delete(mE.timerId), void XE();
          const uE = Bm.get(mE.timerId);
          uE && uE()
        }, im
      },
      Wm = (EE, mE) => {
        if (fm()) return {
          id: setInterval(EE, mE)
        };
        const XE = sm++;
        return Bm.set(XE, (() => {
          EE()
        })), gm().postMessage({
          type: "set-interval",
          timerId: XE,
          delay: mE
        }), {
          id: XE
        }
      },
      xm = EE => {
        fm() ? clearInterval(EE.id) : (uE("number" === typeof EE.id), Bm.delete(EE.id), gm().postMessage({
          type: "clear-interval",
          timerId: EE.id
        }))
      },
      Nm = EE => new Promise((mE => setTimeout(mE, EE))),
      Fm = EE => Array.isArray(EE) ? EE : [EE];
    class wm {
      constructor() {
        this._listeners = new Map
      }
      on(EE, mE, XE) {
        this._listeners.has(EE) || this._listeners.set(EE, new Set);
        const uE = {
          eI: mE,
          once: XE?.once ?? !1
        };
        return this._listeners.get(EE).add(uE), () => {
          this._listeners.get(EE)?.delete(uE)
        }
      }
      _emit() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        const [uE, OE] = mE, pE = this._listeners.get(uE);
        if (pE)
          for (const UE of pE) {
            try {
              UE.eI(OE)
            } catch (lE) {
              console.error(lE)
            }
            UE.once && pE.delete(UE)
          }
      }
    }
    const Gm = EE => null !== EE && "object" === typeof EE && Object.getPrototypeOf(EE) === Object.prototype && Object.values(EE).every((EE => "string" === typeof EE))
  },
  42482: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => WX,
      f: () => xX,
      h: () => gX,
      i: () => fX,
      l: () => FX
    });
    var uE = XE(42486),
      OE = XE(42501);
    var pE;
    ! function(EE) {
      EE[EE.FrameCount = 1] = "FrameCount", EE[EE.FileSize = 2] = "FileSize", EE[EE.Toc = 4] = "Toc"
    }(pE || (pE = {}));
    var lE = XE(42517),
      UE = XE(42473);
    class DE {
      constructor(EE, mE, XE, uE, OE) {
        this.bytes = EE, this.view = mE, this.offset = XE, this.start = uE, this.end = OE, this.bufferPos = uE - XE
      }
      static tempFromBytes(EE) {
        return new DE(EE, (0, UE.qd)(EE), 0, 0, EE.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(EE) {
        this.bufferPos = EE - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(EE) {
        this.bufferPos += EE
      }
      slice(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - EE;
        if (EE < this.start || EE + mE > this.end) throw new RangeError("Slicing outside of original slice.");
        return new DE(this.bytes, this.view, this.offset, EE, EE + mE)
      }
    }
    const qE = (EE, mE) => {
        if (EE.filePos < EE.start || EE.filePos + mE > EE.end) throw new RangeError(`Tried reading [${EE.filePos}, ${EE.filePos+mE}), but slice is [${EE.start}, ${EE.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      CE = (EE, mE) => {
        qE(EE, mE);
        const XE = EE.bytes.subarray(EE.bufferPos, EE.bufferPos + mE);
        return EE.bufferPos += mE, XE
      };
    var IE, cE;
    ! function(EE) {
      EE[EE.Unsynchronisation = 128] = "Unsynchronisation", EE[EE.ExtendedHeader = 64] = "ExtendedHeader", EE[EE.ExperimentalIndicator = 32] = "ExperimentalIndicator", EE[EE.Footer = 16] = "Footer"
    }(IE || (IE = {})),
    function(EE) {
      EE[EE.ISO_8859_1 = 0] = "ISO_8859_1", EE[EE.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", EE[EE.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", EE[EE.UTF_8 = 3] = "UTF_8"
    }(cE || (cE = {}));
    var LE = XE(42477);
    class ME {
      constructor(EE) {
        this.mutex = new UE.c, this.trackTimestampInfo = new WeakMap, this.output = EE
      }
      onTrackClose(EE) {}
      validateTimestamp(EE, mE, XE) {
        let uE = this.trackTimestampInfo.get(EE);
        if (uE) {
          if (XE && (uE.maxTimestampBeforeLastKeyPacket = uE.maxTimestamp), null !== uE.maxTimestampBeforeLastKeyPacket && mE < uE.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${mE}s, but largest timestamp is ${uE.maxTimestampBeforeLastKeyPacket}s.`);
          uE.maxTimestamp = Math.max(uE.maxTimestamp, mE)
        } else {
          if (!XE) throw new Error("First packet must be a key packet.");
          uE = {
            maxTimestamp: mE,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(EE, uE)
        }
      }
    }
    var eE = XE(42509),
      AE = XE(42492);
    var PE = XE(42530),
      oE = XE(42523);
    class JE {
      constructor(EE) {
        this.writer = EE, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(EE) {
        this.helperView.setUint32(0, EE, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(EE) {
        this.helperView.setUint32(0, Math.floor(EE / 2 ** 32), !1), this.helperView.setUint32(4, EE, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(EE) {
        for (let mE = 0; mE < EE.length; mE++) this.helperView.setUint8(mE % 8, EE.charCodeAt(mE)), mE % 8 === 7 && this.writer.write(this.helper);
        EE.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, EE.length % 8))
      }
      writeBox(EE) {
        if (this.offsets.set(EE, this.writer.getPos()), EE.contents && !EE.children) this.writeBoxHeader(EE, EE.size ?? EE.contents.byteLength + 8), this.writer.write(EE.contents);
        else {
          const mE = this.writer.getPos();
          if (this.writeBoxHeader(EE, 0), EE.contents && this.writer.write(EE.contents), EE.children)
            for (const OE of EE.children) OE && this.writeBox(OE);
          const XE = this.writer.getPos(),
            uE = EE.size ?? XE - mE;
          this.writer.seek(mE), this.writeBoxHeader(EE, uE), this.writer.seek(XE)
        }
      }
      writeBoxHeader(EE, mE) {
        this.writeU32(EE.largeSize ? 1 : mE), this.writeAscii(EE.type), EE.largeSize && this.writeU64(mE)
      }
      measureBoxHeader(EE) {
        return 8 + (EE.largeSize ? 8 : 0)
      }
      patchBox(EE) {
        const mE = this.offsets.get(EE);
        (0, UE.R)(void 0 !== mE);
        const XE = this.writer.getPos();
        this.writer.seek(mE), this.writeBox(EE), this.writer.seek(XE)
      }
      measureBox(EE) {
        if (EE.contents && !EE.children) {
          return this.measureBoxHeader(EE) + EE.contents.byteLength
        } {
          let mE = this.measureBoxHeader(EE);
          if (EE.contents && (mE += EE.contents.byteLength), EE.children)
            for (const XE of EE.children) XE && (mE += this.measureBox(XE));
          return mE
        }
      }
    }
    const TE = new Uint8Array(8),
      yE = new DataView(TE.buffer),
      bE = EE => [(EE % 256 + 256) % 256],
      HE = EE => (yE.setUint16(0, EE, !1), [TE[0], TE[1]]),
      hE = EE => (yE.setInt16(0, EE, !1), [TE[0], TE[1]]),
      jE = EE => (yE.setUint32(0, EE, !1), [TE[1], TE[2], TE[3]]),
      zE = EE => (yE.setUint32(0, EE, !1), [TE[0], TE[1], TE[2], TE[3]]),
      QE = EE => (yE.setInt32(0, EE, !1), [TE[0], TE[1], TE[2], TE[3]]),
      SE = EE => (yE.setUint32(0, Math.floor(EE / 2 ** 32), !1), yE.setUint32(4, EE, !1), [TE[0], TE[1], TE[2], TE[3], TE[4], TE[5], TE[6], TE[7]]),
      iE = EE => (yE.setInt32(0, Math.floor(EE / 2 ** 32), !1), yE.setUint32(4, EE, !1), [TE[0], TE[1], TE[2], TE[3], TE[4], TE[5], TE[6], TE[7]]),
      sE = EE => (yE.setInt16(0, 256 * EE, !1), [TE[0], TE[1]]),
      RE = EE => (yE.setInt32(0, 65536 * EE, !1), [TE[0], TE[1], TE[2], TE[3]]),
      BE = EE => (yE.setInt32(0, 2 ** 30 * EE, !1), [TE[0], TE[1], TE[2], TE[3]]),
      fE = (EE, mE) => {
        const XE = [];
        let uE = EE;
        do {
          let EE = 127 & uE;
          uE >>= 7, XE.length > 0 && (EE |= 128), XE.push(EE), void 0 !== mE && mE--
        } while (uE > 0 || mE);
        return XE.reverse()
      },
      KE = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const XE = Array(EE.length).fill(null).map(((mE, XE) => EE.charCodeAt(XE)));
        return mE && XE.push(0), XE
      },
      gE = EE => [RE(EE[0]), RE(EE[1]), BE(EE[2]), RE(EE[3]), RE(EE[4]), BE(EE[5]), RE(EE[6]), RE(EE[7]), BE(EE[8])],
      WE = (EE, mE, XE) => ({
        type: EE,
        contents: mE && new Uint8Array(mE.flat(10)),
        children: XE
      }),
      xE = (EE, mE, XE, uE, OE) => WE(EE, [bE(mE), jE(XE), uE ?? []], OE),
      NE = () => WE("styp", [KE("iso5"), zE(0), KE("iso5"), KE("iso6"), KE("mp41"), KE("cmfc"), KE("dash")]),
      FE = (EE, mE) => {
        const XE = Math.max(0, EE.minWrittenTimestamp);
        let uE = Math.max(0, EE.maxWrittenEndTimestamp - XE);
        return Number.isFinite(uE) || (uE = 0), xE("sidx", 1, 0, [zE(1), zE(IX), SE(LX(XE, IX)), SE(0), HE(0), HE(1), zE(2147483647 & mE), zE(LX(uE, IX)), zE(0)])
      },
      wE = EE => ({
        type: "mdat",
        largeSize: EE
      }),
      GE = EE => WE("moov", void 0, [vE(EE.creationTime, EE.trackDatas), ...EE.trackDatas.map((mE => nE(mE, EE.creationTime))), EE.isFragmented ? sm(EE.trackDatas) : null, Ym(EE)]),
      vE = (EE, mE) => {
        const XE = Math.max(0, ...mE.map((EE => Math.max(0, LX(MX(EE), IX) + LX(EE.startTimestampOffset ?? 0, IX))))),
          uE = Math.max(0, ...mE.map((EE => EE.track.id))) + 1,
          OE = !(0, UE.dc)(EE) || !(0, UE.dc)(XE),
          pE = OE ? SE : zE;
        return xE("mvhd", +OE, 0, [pE(EE), pE(EE), zE(IX), pE(XE), RE(1), sE(1), Array(10).fill(0), gE(UE.o), Array(24).fill(0), zE(uE)])
      },
      nE = (EE, mE) => {
        const XE = cX(EE),
          uE = null !== EE.startTimestampOffset && 0 !== EE.startTimestampOffset;
        return WE("trak", void 0, [VE(EE, mE), uE ? YE(EE) : null, kE(EE, mE), void 0 !== XE.name ? WE("udta", void 0, [WE("name", [...UE.jd.encode(XE.name)])]) : null])
      },
      VE = (EE, mE) => {
        const XE = Math.max(0, LX(MX(EE), IX) + LX(EE.startTimestampOffset ?? 0, IX)),
          uE = !(0, UE.dc)(mE) || !(0, UE.dc)(XE),
          OE = uE ? SE : zE;
        let pE;
        if ("video" === EE.type && EE.track.metadata.transformationMatrix) pE = EE.track.metadata.transformationMatrix;
        else if ("video" === EE.type) {
          const {
            rotation: mE,
            flip: XE
          } = EE.track.metadata, uE = (0, UE.zc)((0, UE.Oc)(mE ?? 0), (0, UE.Vc)(XE ? -1 : 1, 1));
          pE = (0, UE.$)(uE, EE.info.width, EE.info.height)
        } else pE = UE.o;
        let lE = 2;
        !1 !== EE.track.metadata.disposition?.default && (lE |= 1);
        const DE = "video" === EE.type ? 0 : "audio" === EE.type ? 1 : "subtitle" === EE.type ? 2 : (0, UE.N)(EE);
        return xE("tkhd", +uE, lE, [OE(mE), OE(mE), zE(EE.track.id), zE(0), OE(XE), Array(8).fill(0), HE(0), HE(DE), sE("audio" === EE.type ? 1 : 0), HE(0), gE(pE), RE("video" === EE.type ? EE.info.width : 0), RE("video" === EE.type ? EE.info.height : 0)])
      },
      YE = EE => {
        const mE = EE.startTimestampOffset;
        if ((0, UE.R)(null !== mE), mE > 0) {
          const XE = LX(mE, IX),
            uE = LX(MX(EE), IX),
            OE = !(0, UE.dc)(XE) || !(0, UE.dc)(uE),
            pE = OE ? SE : zE,
            lE = OE ? iE : QE;
          return WE("edts", void 0, [xE("elst", OE ? 1 : 0, 0, [zE(2), pE(XE), lE(-1), RE(1), pE(uE), lE(0), RE(1)])])
        } {
          const XE = LX(-mE, EE.timescale),
            uE = Math.max(0, LX(MX(EE), IX) + LX(mE, IX)),
            OE = !(0, UE.Wb)(XE) || !(0, UE.dc)(uE),
            pE = OE ? SE : zE,
            lE = OE ? iE : QE;
          return WE("edts", void 0, [xE("elst", OE ? 1 : 0, 0, [zE(1), pE(uE), lE(XE), RE(1)])])
        }
      },
      kE = (EE, mE) => WE("mdia", void 0, [rE(EE, mE), aE(!0, ZE[EE.type], dE[EE.type]), tE(EE)]),
      rE = (EE, mE) => {
        const XE = LX(MX(EE), EE.timescale),
          uE = !(0, UE.dc)(mE) || !(0, UE.dc)(XE),
          OE = uE ? SE : zE;
        return xE("mdhd", +uE, 0, [OE(mE), OE(mE), zE(EE.timescale), OE(XE), HE(UX(EE.track.metadata.languageCode ?? UE.G)), HE(0)])
      },
      ZE = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      dE = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      aE = function(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return xE("hdlr", 0, 0, [EE ? KE("mhlr") : zE(0), KE(mE), KE(uE), zE(0), zE(0), KE(XE, !0)])
      },
      tE = EE => WE("minf", void 0, [Em[EE.type](), mm(), Om(EE)]),
      Em = {
        video: () => xE("vmhd", 0, 1, [HE(0), HE(0), HE(0), HE(0)]),
        audio: () => xE("smhd", 0, 0, [HE(0), HE(0)]),
        subtitle: () => xE("nmhd", 0, 0)
      },
      mm = () => WE("dinf", void 0, [Xm()]),
      Xm = () => xE("dref", 0, 0, [zE(1)], [um()]),
      um = () => xE("url ", 0, 1),
      Om = EE => {
        const mE = EE.compositionTimeOffsetTable.length > 1 || EE.compositionTimeOffsetTable.some((EE => 0 !== EE.sampleCompositionTimeOffset));
        return WE("stbl", void 0, [pm(EE), Hm(EE), mE ? Sm(EE) : null, mE ? im(EE) : null, jm(EE), zm(EE), Qm(EE), hm(EE)])
      },
      pm = EE => {
        let mE;
        if ("video" === EE.type) mE = lm(mX(EE.track.source._codec, EE.info.decoderConfig.codec), EE);
        else if ("audio" === EE.type) {
          const XE = uX(EE.track.source._codec, EE.info.decoderConfig.codec, EE.muxer.isQuickTime);
          (0, UE.R)(XE), mE = Im(XE, EE)
        } else "subtitle" === EE.type && (mE = bm(pX[EE.track.source._codec], EE));
        return (0, UE.R)(mE), xE("stsd", 0, 0, [zE(1)], [mE])
      },
      lm = (EE, mE) => WE(EE, [Array(6).fill(0), HE(1), HE(0), HE(0), Array(12).fill(0), HE(mE.info.width), HE(mE.info.height), zE(4718592), zE(4718592), zE(0), HE(1), bE(oE.d.length), KE(oE.d), Array(31 - oE.d.length).fill(0), HE(mE.info.hasAlphaChannel ? 32 : 24), hE(65535)], [XX[mE.track.source._codec]?.(mE) ?? null, Dm(mE), (0, UE.jb)(mE.info.decoderConfig.colorSpace) ? null : qm(mE), Um(mE)]),
      Um = EE => 0 === EE.avgBitrate && 0 === EE.maxBitrate ? null : WE("btrt", [zE(0), zE(EE.maxBitrate), zE(EE.avgBitrate)]),
      Dm = EE => EE.info.pixelAspectRatio.num === EE.info.pixelAspectRatio.den ? null : WE("pasp", [zE(EE.info.pixelAspectRatio.num), zE(EE.info.pixelAspectRatio.den)]),
      qm = EE => {
        const mE = EE.info.decoderConfig.colorSpace;
        return WE("colr", [KE(EE.muxer.isQuickTime ? "nclc" : "nclx"), HE(null != mE?.primaries ? UE.g[mE.primaries] : 2), HE(null != mE?.transfer ? UE.A[mE.transfer] : 2), HE(null != mE?.matrix ? UE.s[mE.matrix] : 2), EE.muxer.isQuickTime ? [] : bE((mE?.fullRange ? 1 : 0) << 7)])
      },
      Cm = EE => {
        if (!EE.info.decoderConfig) return null;
        const mE = EE.info.decoderConfig,
          XE = mE.codec.split("."),
          uE = Number(XE[1]),
          OE = Number(XE[2]),
          pE = (Number(XE[3]) << 4) + ((XE[4] ? Number(XE[4]) : 1) << 1) + (XE[8] ? Number(XE[8]) : Number(mE.colorSpace?.fullRange ?? 0)),
          lE = XE[5] ? Number(XE[5]) : mE.colorSpace?.primaries ? UE.g[mE.colorSpace.primaries] : 1,
          DE = XE[6] ? Number(XE[6]) : mE.colorSpace?.transfer ? UE.A[mE.colorSpace.transfer] : 1,
          qE = XE[7] ? Number(XE[7]) : mE.colorSpace?.matrix ? UE.s[mE.colorSpace.matrix] : 1;
        return xE("vpcC", 1, 0, [bE(uE), bE(OE), bE(pE), bE(lE), bE(DE), bE(qE), HE(0)])
      },
      Im = (EE, mE) => {
        let XE, uE = 0,
          pE = 16;
        const lE = OE.k.includes(mE.track.source._codec);
        if (lE) {
          const EE = mE.track.source._codec,
            {
              sampleSize: XE
            } = (0, OE.K)(EE);
          pE = 8 * XE, pE > 16 && (uE = 1)
        }
        if (mE.muxer.isQuickTime && (uE = 1), 0 === uE) XE = [Array(6).fill(0), HE(1), HE(uE), HE(0), zE(0), HE(mE.info.numberOfChannels), HE(pE), HE(0), HE(0), HE(mE.info.sampleRate < 65536 ? mE.info.sampleRate : 0), HE(0)];
        else {
          const EE = lE ? 0 : -2;
          XE = [Array(6).fill(0), HE(1), HE(uE), HE(0), zE(0), HE(mE.info.numberOfChannels), HE(Math.min(pE, 16)), hE(EE), HE(0), HE(mE.info.sampleRate < 65536 ? mE.info.sampleRate : 0), HE(0), lE ? [zE(1), zE(pE / 8), zE(mE.info.numberOfChannels * pE / 8)] : [zE(0), zE(0), zE(0)], zE(2)]
        }
        return WE(EE, XE, [OX(mE.track.source._codec, mE.muxer.isQuickTime)?.(mE) ?? null, Um(mE)])
      },
      cm = EE => {
        let mE;
        switch (EE.track.source._codec) {
          case "aac":
            mE = 64;
            break;
          case "mp3":
            mE = 107;
            break;
          case "vorbis":
            mE = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${EE.track.source._codec}`)
        }
        let XE = [...bE(mE), ...bE(21), ...jE(0), ...zE(EE.maxBitrate), ...zE(EE.avgBitrate)];
        if (EE.info.decoderConfig.description) {
          const mE = (0, UE.rd)(EE.info.decoderConfig.description);
          XE = [...XE, ...bE(5), ...fE(mE.byteLength), ...mE]
        }
        return XE = [...HE(1), ...bE(0), ...bE(4), ...fE(XE.length), ...XE, ...bE(6), ...bE(1), ...bE(2)], XE = [...bE(3), ...fE(XE.length), ...XE], xE("esds", 0, 0, XE)
      },
      Lm = EE => WE("wave", void 0, [Mm(EE), em(EE), WE("\0\0\0\0")]),
      Mm = EE => WE("frma", [KE(uX(EE.track.source._codec, EE.info.decoderConfig.codec, EE.muxer.isQuickTime))]),
      em = EE => {
        const {
          littleEndian: mE
        } = (0, OE.K)(EE.track.source._codec);
        return WE("enda", [HE(+mE)])
      },
      Am = EE => {
        let mE = EE.info.numberOfChannels,
          XE = 3840,
          uE = EE.info.sampleRate,
          OE = 0,
          pE = 0,
          lE = new Uint8Array(0);
        const DE = EE.info.decoderConfig?.description;
        if (DE) {
          (0, UE.R)(DE.byteLength >= 18);
          const EE = (0, UE.rd)(DE),
            qE = (0, eE.kb)(EE);
          mE = qE.outputChannelCount, XE = qE.preSkip, uE = qE.inputSampleRate, OE = qE.outputGain, pE = qE.channelMappingFamily, qE.channelMappingTable && (lE = qE.channelMappingTable)
        }
        return WE("dOps", [bE(0), bE(mE), HE(XE), zE(uE), hE(OE), bE(pE), ...lE])
      },
      Pm = EE => {
        const mE = EE.info.decoderConfig?.description;
        (0, UE.R)(mE);
        const XE = (0, UE.rd)(mE);
        return xE("dfLa", 0, 0, [...XE.subarray(4)])
      },
      om = EE => {
        const {
          littleEndian: mE,
          sampleSize: XE
        } = (0, OE.K)(EE.track.source._codec);
        return xE("pcmC", 0, 0, [bE(+mE), bE(8 * XE)])
      },
      Jm = EE => {
        (0, UE.R)(EE.info.primingPacket);
        const mE = (0, eE.$)(EE.info.primingPacket.data);
        if (!mE) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const XE = new Uint8Array(3),
          uE = new AE.c(XE);
        return uE.writeBits(2, mE.fscod), uE.writeBits(5, mE.bsid), uE.writeBits(3, mE.bsmod), uE.writeBits(3, mE.acmod), uE.writeBits(1, mE.lfeon), uE.writeBits(5, mE.bitRateCode), uE.writeBits(5, 0), WE("dac3", [...XE])
      },
      Tm = EE => {
        (0, UE.R)(EE.info.primingPacket);
        const mE = (0, eE.fb)(EE.info.primingPacket.data);
        if (!mE) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let XE = 16;
        for (const lE of mE.substreams) XE += 23, lE.numDepSub > 0 ? XE += 9 : XE += 1;
        const uE = Math.ceil(XE / 8),
          OE = new Uint8Array(uE),
          pE = new AE.c(OE);
        pE.writeBits(13, mE.dataRate), pE.writeBits(3, mE.substreams.length - 1);
        for (const lE of mE.substreams) pE.writeBits(2, lE.fscod), pE.writeBits(5, lE.bsid), pE.writeBits(1, 0), pE.writeBits(1, 0), pE.writeBits(3, lE.bsmod), pE.writeBits(3, lE.acmod), pE.writeBits(1, lE.lfeon), pE.writeBits(3, 0), pE.writeBits(4, lE.numDepSub), lE.numDepSub > 0 ? pE.writeBits(9, lE.chanLoc) : pE.writeBits(1, 0);
        return WE("dec3", [...OE])
      },
      ym = EE => {
        (0, UE.R)(EE.info.primingPacket);
        const mE = (0, eE.bb)(EE.info.primingPacket.data);
        if (!mE) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return WE("ddts", [...(0, eE.t)(mE)])
      },
      bm = (EE, mE) => WE(EE, [Array(6).fill(0), HE(1)], [lX[mE.track.source._codec](mE), Um(mE)]),
      Hm = EE => xE("stts", 0, 0, [zE(EE.timeToSampleTable.length), EE.timeToSampleTable.map((EE => [zE(EE.sampleCount), zE(EE.sampleDelta)]))]),
      hm = EE => {
        if (EE.samples.every((EE => "key" === EE.type))) return null;
        const mE = [...EE.samples.entries()].filter((EE => {
          let [, mE] = EE;
          return "key" === mE.type
        }));
        return xE("stss", 0, 0, [zE(mE.length), mE.map((EE => {
          let [mE] = EE;
          return zE(mE + 1)
        }))])
      },
      jm = EE => xE("stsc", 0, 0, [zE(EE.compactlyCodedChunkTable.length), EE.compactlyCodedChunkTable.map((EE => [zE(EE.firstChunk), zE(EE.samplesPerChunk), zE(1)]))]),
      zm = EE => {
        if ("audio" === EE.type && EE.info.requiresPcmTransformation) {
          const {
            sampleSize: mE
          } = (0, OE.K)(EE.track.source._codec);
          return xE("stsz", 0, 0, [zE(mE * EE.info.numberOfChannels), zE(EE.samples.reduce(((mE, XE) => mE + LX(XE.duration, EE.timescale)), 0))])
        }
        return xE("stsz", 0, 0, [zE(0), zE(EE.samples.length), EE.samples.map((EE => zE(EE.size)))])
      },
      Qm = EE => EE.finalizedChunks.length > 0 && (0, UE.oc)(EE.finalizedChunks).offset >= 2 ** 32 ? xE("co64", 0, 0, [zE(EE.finalizedChunks.length), EE.finalizedChunks.map((EE => SE(EE.offset)))]) : xE("stco", 0, 0, [zE(EE.finalizedChunks.length), EE.finalizedChunks.map((EE => zE(EE.offset)))]),
      Sm = EE => xE("ctts", 1, 0, [zE(EE.compositionTimeOffsetTable.length), EE.compositionTimeOffsetTable.map((EE => [zE(EE.sampleCount), QE(EE.sampleCompositionTimeOffset)]))]),
      im = EE => {
        let mE = 1 / 0,
          XE = -1 / 0,
          uE = 1 / 0,
          OE = -1 / 0;
        (0, UE.R)(EE.compositionTimeOffsetTable.length > 0), (0, UE.R)(EE.samples.length > 0);
        for (let lE = 0; lE < EE.compositionTimeOffsetTable.length; lE++) {
          const uE = EE.compositionTimeOffsetTable[lE];
          mE = Math.min(mE, uE.sampleCompositionTimeOffset), XE = Math.max(XE, uE.sampleCompositionTimeOffset)
        }
        for (let lE = 0; lE < EE.samples.length; lE++) {
          const mE = EE.samples[lE];
          uE = Math.min(uE, LX(mE.timestamp, EE.timescale)), OE = Math.max(OE, LX(mE.timestamp + mE.duration, EE.timescale))
        }
        const pE = Math.max(-mE, 0);
        return OE >= 2 ** 31 ? null : xE("cslg", 0, 0, [QE(pE), QE(mE), QE(XE), QE(uE), QE(OE)])
      },
      sm = EE => WE("mvex", void 0, EE.map(Rm)),
      Rm = EE => xE("trex", 0, 0, [zE(EE.track.id), zE(1), zE(0), zE(0), zE(0)]),
      Bm = (EE, mE) => WE("moof", void 0, [fm(EE), ...mE.map(gm)]),
      fm = EE => xE("mfhd", 0, 0, [zE(EE)]),
      Km = EE => {
        let mE = 0,
          XE = 0;
        const uE = "delta" === EE.type;
        return XE |= +uE, mE |= uE ? 1 : 2, mE << 24 | XE << 16
      },
      gm = EE => WE("traf", void 0, [Wm(EE), xm(EE), Nm(EE)]),
      Wm = EE => {
        (0, UE.R)(EE.currentChunk);
        let mE = 0;
        mE |= 8, mE |= 16, mE |= 32, mE |= 131072;
        const XE = EE.currentChunk.samples[1] ?? EE.currentChunk.samples[0],
          uE = {
            duration: XE.timescaleUnitsToNextSample,
            size: XE.size,
            flags: Km(XE)
          };
        return xE("tfhd", 0, 131128, [zE(EE.track.id), zE(uE.duration), zE(uE.size), zE(uE.flags)])
      },
      xm = EE => ((0, UE.R)(EE.currentChunk), xE("tfdt", 1, 0, [SE(LX(EE.currentChunk.startTimestamp, EE.timescale))])),
      Nm = EE => {
        (0, UE.R)(EE.currentChunk);
        const mE = EE.currentChunk.samples.map((EE => EE.timescaleUnitsToNextSample)),
          XE = EE.currentChunk.samples.map((EE => EE.size)),
          uE = EE.currentChunk.samples.map(Km),
          OE = EE.currentChunk.samples.map((mE => LX(mE.timestamp - mE.decodeTimestamp, EE.timescale))),
          pE = new Set(mE),
          lE = new Set(XE),
          DE = new Set(uE),
          qE = new Set(OE),
          CE = 2 === DE.size && uE[0] !== uE[1],
          IE = pE.size > 1,
          cE = lE.size > 1,
          LE = !CE && DE.size > 1,
          ME = qE.size > 1 || [...qE].some((EE => 0 !== EE));
        let eE = 0;
        return eE |= 1, eE |= 4 * +CE, eE |= 256 * +IE, eE |= 512 * +cE, eE |= 1024 * +LE, eE |= 2048 * +ME, xE("trun", 1, eE, [zE(EE.currentChunk.samples.length), zE(EE.currentChunk.offset - EE.currentChunk.moofOffset || 0), CE ? zE(uE[0]) : [], EE.currentChunk.samples.map(((EE, pE) => [IE ? zE(mE[pE]) : [], cE ? zE(XE[pE]) : [], LE ? zE(uE[pE]) : [], ME ? QE(OE[pE]) : []]))])
      },
      Fm = EE => xE("tfra", 1, 0, [zE(EE.track.id), zE(63), zE(EE.finalizedChunks.length), EE.finalizedChunks.map((mE => [SE(LX(mE.samples[0].timestamp, EE.timescale)), SE(mE.moofOffset), zE(mE.trafIndex + 1), zE(1), zE(1)]))]),
      wm = () => xE("mfro", 0, 0, [zE(0)]),
      Gm = () => WE("vtte"),
      nm = (EE, mE, XE, uE, OE) => WE("vttc", void 0, [null !== OE ? WE("vsid", [QE(OE)]) : null, null !== XE ? WE("iden", [...UE.jd.encode(XE)]) : null, null !== mE ? WE("ctim", [...UE.jd.encode((0, PE.f)(mE))]) : null, null !== uE ? WE("sttg", [...UE.jd.encode(uE)]) : null, WE("payl", [...UE.jd.encode(EE)])]),
      Vm = EE => WE("vtta", [...UE.jd.encode(EE)]),
      Ym = EE => {
        const mE = [],
          XE = EE.format._options.metadataFormat ?? "auto",
          uE = EE.output._metadataTags;
        if ("mdir" === XE || "auto" === XE && !EE.isQuickTime) {
          const EE = am(uE);
          EE && mE.push(EE)
        } else if ("mdta" === XE) {
          const EE = tm(uE);
          EE && mE.push(EE)
        } else("udta" === XE || "auto" === XE && EE.isQuickTime) && km(mE, EE.output._metadataTags);
        return 0 === mE.length ? null : WE("udta", void 0, mE)
      },
      km = (EE, mE) => {
        for (const {
            key: XE,
            value: uE
          }
          of(0, UE.mc)(mE)) switch (XE) {
          case "title":
            EE.push(rm("\xa9nam", uE));
            break;
          case "description":
            EE.push(rm("\xa9des", uE));
            break;
          case "artist":
            EE.push(rm("\xa9ART", uE));
            break;
          case "album":
            EE.push(rm("\xa9alb", uE));
            break;
          case "albumArtist":
            EE.push(rm("albr", uE));
            break;
          case "genre":
            EE.push(rm("\xa9gen", uE));
            break;
          case "date":
            EE.push(rm("\xa9day", uE.toISOString().slice(0, 10)));
            break;
          case "comment":
            EE.push(rm("\xa9cmt", uE));
            break;
          case "lyrics":
            EE.push(rm("\xa9lyr", uE));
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
            (0, UE.N)(XE)
        }
        if (mE.raw)
          for (const XE in mE.raw) {
            const uE = mE.raw[XE];
            null == uE || 4 !== XE.length || EE.some((EE => EE.type === XE)) || ("string" === typeof uE ? EE.push(rm(XE, uE)) : uE instanceof Uint8Array && EE.push(WE(XE, Array.from(uE))))
          }
      },
      rm = (EE, mE) => {
        const XE = UE.jd.encode(mE);
        return WE(EE, [HE(XE.length), HE(UX("und")), Array.from(XE)])
      },
      Zm = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      dm = (EE, mE) => {
        const XE = [];
        for (const {
            key: uE,
            value: OE
          }
          of(0, UE.mc)(EE)) switch (uE) {
          case "title":
            XE.push({
              key: mE ? "title" : "\xa9nam",
              value: EX(OE)
            });
            break;
          case "description":
            XE.push({
              key: mE ? "description" : "\xa9des",
              value: EX(OE)
            });
            break;
          case "artist":
            XE.push({
              key: mE ? "artist" : "\xa9ART",
              value: EX(OE)
            });
            break;
          case "album":
            XE.push({
              key: mE ? "album" : "\xa9alb",
              value: EX(OE)
            });
            break;
          case "albumArtist":
            XE.push({
              key: mE ? "album_artist" : "aART",
              value: EX(OE)
            });
            break;
          case "comment":
            XE.push({
              key: mE ? "comment" : "\xa9cmt",
              value: EX(OE)
            });
            break;
          case "genre":
            XE.push({
              key: mE ? "genre" : "\xa9gen",
              value: EX(OE)
            });
            break;
          case "beatsPerMinute":
            mE || XE.push({
              key: "tmpo",
              value: WE("data", [zE(21), zE(0), HE(OE)])
            });
            break;
          case "lyrics":
            XE.push({
              key: mE ? "lyrics" : "\xa9lyr",
              value: EX(OE)
            });
            break;
          case "date":
            XE.push({
              key: mE ? "date" : "\xa9day",
              value: EX(OE.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const EE of OE) "coverFront" === EE.kind && XE.push({
              key: "covr",
              value: WE("data", [zE(Zm[EE.mimeType] ?? 0), zE(0), Array.from(EE.data)])
            });
            break;
          case "trackNumber":
            if (mE) {
              const mE = void 0 !== EE.tracksTotal ? `${OE}/${EE.tracksTotal}` : OE.toString();
              XE.push({
                key: "track",
                value: EX(mE)
              })
            } else XE.push({
              key: "trkn",
              value: WE("data", [zE(0), zE(0), HE(0), HE(OE), HE(EE.tracksTotal ?? 0), HE(0)])
            });
            break;
          case "discNumber":
            mE || XE.push({
              key: "disc",
              value: WE("data", [zE(0), zE(0), HE(0), HE(OE), HE(EE.discsTotal ?? 0), HE(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, UE.N)(uE)
        }
        if (EE.raw)
          for (const uE in EE.raw) {
            const OE = EE.raw[uE];
            null == OE || !mE && 4 !== uE.length || XE.some((EE => EE.key === uE)) || ("string" === typeof OE ? XE.push({
              key: uE,
              value: EX(OE)
            }) : OE instanceof Uint8Array ? XE.push({
              key: uE,
              value: WE("data", [zE(0), zE(0), Array.from(OE)])
            }) : OE instanceof LE.j && XE.push({
              key: uE,
              value: WE("data", [zE(Zm[OE.mimeType] ?? 0), zE(0), Array.from(OE.data)])
            }))
          }
        return XE
      },
      am = EE => {
        const mE = dm(EE, !1);
        return 0 === mE.length ? null : xE("meta", 0, 0, void 0, [aE(!1, "mdir", "", "appl"), WE("ilst", void 0, mE.map((EE => WE(EE.key, void 0, [EE.value]))))])
      },
      tm = EE => {
        const mE = dm(EE, !0);
        return 0 === mE.length ? null : WE("meta", void 0, [aE(!1, "mdta", ""), xE("keys", 0, 0, [zE(mE.length)], mE.map((EE => WE("mdta", [...UE.jd.encode(EE.key)])))), WE("ilst", void 0, mE.map(((EE, mE) => {
          const XE = String.fromCharCode(...zE(mE + 1));
          return WE(XE, void 0, [EE.value])
        })))])
      },
      EX = EE => WE("data", [zE(1), zE(0), ...UE.jd.encode(EE)]),
      mX = (EE, mE) => {
        switch (EE) {
          case "avc":
            return mE.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return mE
        }
      },
      XX = {
        avc: EE => EE.info.decoderConfig && WE("avcC", [...(0, UE.rd)(EE.info.decoderConfig.description)]),
        hevc: EE => EE.info.decoderConfig && WE("hvcC", [...(0, UE.rd)(EE.info.decoderConfig.description)]),
        vp8: Cm,
        vp9: Cm,
        av1: EE => WE("av1C", (0, OE.y)(EE.info.decoderConfig.codec)),
        prores: null
      },
      uX = (EE, mE, XE) => {
        switch (EE) {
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
            return mE
        }
        if (XE) switch (EE) {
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
        } else switch (EE) {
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
      OX = (EE, mE) => {
        switch (EE) {
          case "aac":
          case "mp3":
          case "vorbis":
            return cm;
          case "opus":
            return Am;
          case "flac":
            return Pm;
          case "ac3":
            return Jm;
          case "eac3":
            return Tm;
          case "dts":
            return ym
        }
        if (mE) switch (EE) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Lm
        } else switch (EE) {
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
            return om
        }
        return null
      },
      pX = {
        webvtt: "wvtt"
      },
      lX = {
        webvtt: EE => WE("vttC", [...UE.jd.encode(EE.info.config.description)])
      },
      UX = EE => {
        (0, UE.R)(3 === EE.length);
        let mE = 0;
        for (let XE = 0; XE < 3; XE++) mE <<= 5, mE += EE.charCodeAt(XE) - 96;
        return mE
      };
    var DX = XE(42536),
      qX = XE(42544);
    const CX = EE => {
        const mE = EE.filePos,
          XE = CE(EE, 9),
          uE = new AE.c(XE);
        if (4095 !== uE.readBits(12)) return null;
        uE.skipBits(1);
        if (0 !== uE.readBits(2)) return null;
        const OE = uE.readBits(1),
          pE = uE.readBits(2) + 1,
          lE = uE.readBits(4);
        if (15 === lE) return null;
        uE.skipBits(1);
        const UE = uE.readBits(3);
        if (0 === UE) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        uE.skipBits(1), uE.skipBits(1), uE.skipBits(1), uE.skipBits(1);
        const DE = uE.readBits(13);
        uE.skipBits(11);
        const qE = uE.readBits(2) + 1;
        if (1 !== qE) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let IE = null;
        return 1 === OE ? EE.filePos -= 2 : IE = uE.readBits(16), {
          objectType: pE,
          samplingFrequencyIndex: lE,
          channelConfiguration: UE,
          frameLength: DE,
          numberOfAacFrames: qE,
          crcCheck: IE,
          startPos: mE
        }
      },
      IX = 57600,
      cX = EE => {
        const mE = {},
          XE = EE.track;
        return void 0 !== XE.metadata.name && (mE.name = XE.metadata.name), mE
      },
      LX = function(EE, mE) {
        const XE = EE * mE;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(XE) : XE
      },
      MX = EE => {
        if (0 === EE.samples.length) return 0;
        let mE = 1 / 0,
          XE = -1 / 0;
        for (let uE = 0; uE < EE.samples.length; uE++) {
          const OE = EE.samples[uE];
          OE.timestamp < mE && (mE = OE.timestamp), OE.timestamp + OE.duration > XE && (XE = OE.timestamp + OE.duration)
        }
        return mE === 1 / 0 ? 0 : XE - mE
      };
    class eX extends ME {
      constructor(EE, mE) {
        super(EE), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new qX.d, this.auxWriter = new DX.c(this.auxTarget, !1), this.auxBoxWriter = new JE(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, UE.Ic)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = mE, this.formatOptions = {
          ...mE._options
        }, this.isQuickTime = mE instanceof xX, this.isCmaf = mE instanceof WX, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (mE instanceof WX ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const EE = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((EE => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : EE instanceof qX.d)), this.boxWriter = new JE(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof qX.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const EE = await this.output._getInitTarget(),
            mE = new DX.c(EE, !0);
          mE.start(), this.initWriter = mE, this.initBoxWriter = new JE(mE)
        }
        const mE = this.output.tracks.some((EE => EE.isVideoTrack() && "avc" === EE.source._codec));
        {
          const EE = this.initBoxWriter ?? this.boxWriter;
          if ((0, UE.R)(EE), this.formatOptions.onFtyp && EE.writer.startTrackingWrites(), EE.writeBox((EE => {
              const mE = 512;
              return EE.isQuickTime ? WE("ftyp", [KE("qt  "), zE(mE), KE("qt  ")]) : EE.fragmented ? EE.cmaf ? WE("ftyp", [KE("iso5"), zE(mE), KE("iso5"), KE("iso6"), KE("mp41"), KE("cmfc"), KE("dash")]) : WE("ftyp", [KE("iso5"), zE(mE), KE("iso5"), KE("iso6"), KE("mp41")]) : WE("ftyp", [KE("isom"), zE(mE), KE("isom"), EE.holdsAvc ? KE("avc1") : [], KE("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: mE,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: mE,
              start: XE
            } = EE.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(mE, XE)
          }
          this.ftypSize = EE.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const XE of this.output.tracks)
            if (void 0 === XE.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, UE.R)(this.writer), (0, UE.R)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = wE(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const XE of this.output.tracks) XE.isVideoTrack() && XE.metadata.decoderConfig ? this.getVideoTrackData(XE, XE.metadata.primingPacket ?? null, {
          decoderConfig: XE.metadata.decoderConfig
        }) : XE.isAudioTrack() && XE.metadata.decoderConfig && this.getAudioTrackData(XE, XE.metadata.primingPacket ?? null, {
          decoderConfig: XE.metadata.decoderConfig
        });
        EE()
      }
      allTracksAreKnown() {
        for (const EE of this.output.tracks)
          if (!EE.source._closed && !this.trackDatas.some((mE => mE.track === EE))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const EE = this.trackDatas.map((EE => {
          if ("video" === EE.type) return EE.info.decoderConfig.codec;
          if ("audio" === EE.type) return EE.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [EE.track.source._codec]
        }));
        return (EE => {
          let mE = (EE.hasVideo ? "video/" : EE.hasAudio ? "audio/" : "application/") + (EE.isQuickTime ? "quicktime" : "mp4");
          EE.codecStrings.length > 0 && (mE += `; codecs="${[...new Set(EE.codecStrings)].join(", ")}"`);
          return mE
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((EE => "video" === EE.type)),
          hasAudio: this.trackDatas.some((EE => "audio" === EE.type)),
          codecStrings: EE
        })
      }
      getVideoTrackData(EE, mE, XE) {
        const uE = this.trackDatas.find((mE => mE.track === EE));
        if (uE) return uE;
        (0, OE.V)(XE, EE.source._codec), (0, UE.R)(XE), (0, UE.R)(XE.decoderConfig);
        const pE = {
          ...XE.decoderConfig
        };
        (0, UE.R)(void 0 !== pE.codedWidth), (0, UE.R)(void 0 !== pE.codedHeight);
        let lE = !1;
        if ("avc" !== EE.source._codec || pE.description) {
          if ("hevc" === EE.source._codec && !pE.description) {
            if (!mE) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const EE = (0, eE.N)(mE.data);
            if (!EE) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            pE.description = (0, eE.vb)(EE), lE = !0
          }
        } else {
          if (!mE) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const EE = (0, eE.J)(mE.data);
          if (!EE) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          pE.description = (0, eE.sb)(EE), lE = !0
        }
        const DE = (0, UE.pb)(1 / (EE.metadata.frameRate ?? IX), 1e6).den,
          qE = pE.displayAspectWidth,
          CE = pE.displayAspectHeight,
          IE = void 0 === qE || void 0 === CE ? {
            num: 1,
            den: 1
          } : (0, UE.fd)({
            num: qE * pE.codedHeight,
            den: CE * pE.codedWidth
          }),
          cE = "ap4h" === pE.codec || "ap4x" === pE.codec,
          LE = {
            muxer: this,
            track: EE,
            type: "video",
            info: {
              width: pE.codedWidth,
              height: pE.codedHeight,
              pixelAspectRatio: IE,
              decoderConfig: pE,
              requiresAnnexBTransformation: lE,
              hasAlphaChannel: cE
            },
            timescale: DE,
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
            avgBitrate: EE.source._nominalBitrate ?? EE.metadata.averageBitrate ?? 0,
            maxBitrate: EE.source._nominalBitrate ?? EE.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(LE), this.trackDatas.sort(((EE, mE) => EE.track.id - mE.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), LE
      }
      getAudioTrackData(EE, mE, XE) {
        const pE = this.trackDatas.find((mE => mE.track === EE));
        if (pE) return pE;
        (0, OE.N)(XE, EE.source._codec), (0, UE.R)(XE), (0, UE.R)(XE.decoderConfig);
        const lE = {
          ...XE.decoderConfig
        };
        let qE = !1;
        if ("aac" === EE.source._codec && !lE.description) {
          if (!mE) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const EE = CX(DE.tempFromBytes(mE.data));
          if (!EE) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const XE = uE.i[EE.samplingFrequencyIndex],
            OE = uE.e[EE.channelConfiguration];
          if (void 0 === XE || void 0 === OE) throw new Error("Invalid ADTS frame header.");
          lE.description = (0, uE.m)({
            objectType: EE.objectType,
            outputSampleRate: XE,
            outputNumberOfChannels: OE
          }), qE = !0
        }
        if (!mE) {
          if ("ac3" === EE.source._codec || "eac3" === EE.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === EE.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const CE = {
          muxer: this,
          track: EE,
          type: "audio",
          info: {
            numberOfChannels: XE.decoderConfig.numberOfChannels,
            sampleRate: XE.decoderConfig.sampleRate,
            decoderConfig: lE,
            requiresPcmTransformation: !this.isFragmented && OE.k.includes(EE.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: qE,
            primingPacket: mE
          },
          timescale: lE.sampleRate,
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
          avgBitrate: EE.source._nominalBitrate ?? EE.metadata.averageBitrate ?? 0,
          maxBitrate: EE.source._nominalBitrate ?? EE.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(CE), this.trackDatas.sort(((EE, mE) => EE.track.id - mE.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), CE
      }
      getSubtitleTrackData(EE, mE) {
        const XE = this.trackDatas.find((mE => mE.track === EE));
        if (XE) return XE;
        (0, OE.R)(mE), (0, UE.R)(mE), (0, UE.R)(mE.config);
        const uE = {
          muxer: this,
          track: EE,
          type: "subtitle",
          info: {
            config: mE.config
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
          avgBitrate: EE.source._nominalBitrate ?? EE.metadata.averageBitrate ?? 0,
          maxBitrate: EE.source._nominalBitrate ?? EE.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(uE), this.trackDatas.sort(((EE, mE) => EE.track.id - mE.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), uE
      }
      async addEncodedVideoPacket(EE, mE, XE) {
        const uE = await this.mutex.acquire();
        try {
          const uE = this.getVideoTrackData(EE, mE, XE);
          let OE = mE.data;
          if (uE.info.requiresAnnexBTransformation) {
            const EE = [...(0, eE.V)(OE)].map((EE => OE.subarray(EE.offset, EE.offset + EE.length)));
            if (0 === EE.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            OE = (0, eE.z)(EE, 4)
          }
          this.validateTimestamp(uE.track, mE.timestamp, "key" === mE.type);
          const pE = this.createSampleForTrack(uE, OE, mE.timestamp, mE.duration, mE.type);
          await this.registerSample(uE, pE)
        } finally {
          uE()
        }
      }
      async addEncodedAudioPacket(EE, mE, XE) {
        const uE = await this.mutex.acquire();
        try {
          const uE = this.getAudioTrackData(EE, mE, XE);
          let pE = mE.data;
          if (uE.info.requiresAdtsStripping) {
            const EE = CX(DE.tempFromBytes(pE));
            if (!EE) throw new Error("Expected ADTS frame, didn't get one.");
            const mE = null === EE.crcCheck ? 7 : 9;
            pE = pE.subarray(mE)
          }
          this.validateTimestamp(uE.track, mE.timestamp, "key" === mE.type);
          let lE = mE.timestamp,
            UE = mE.duration;
          if (uE.info.requiresPcmTransformation) {
            const EE = (0, OE.K)(uE.info.decoderConfig.codec).sampleSize * uE.info.numberOfChannels;
            if (UE = pE.byteLength / EE / uE.info.sampleRate, null !== uE.info.expectedNextPcmPacketTimestamp) {
              const EE = lE - uE.info.expectedNextPcmPacketTimestamp;
              if (EE < .01) lE = uE.info.expectedNextPcmPacketTimestamp;
              else {
                const mE = await this.padWithSilence(uE, uE.info.expectedNextPcmPacketTimestamp, EE);
                lE = uE.info.expectedNextPcmPacketTimestamp + mE
              }
            }
            uE.info.expectedNextPcmPacketTimestamp = lE + UE
          }
          const qE = this.createSampleForTrack(uE, pE, lE, UE, mE.type);
          await this.registerSample(uE, qE)
        } finally {
          uE()
        }
      }
      async padWithSilence(EE, mE, XE) {
        const uE = LX(XE, EE.timescale);
        if (XE = uE / EE.timescale, uE > 0) {
          const {
            sampleSize: pE,
            silentValue: lE
          } = (0, OE.K)(EE.info.decoderConfig.codec), UE = uE * EE.info.numberOfChannels, DE = new Uint8Array(pE * UE).fill(lE), qE = this.createSampleForTrack(EE, new Uint8Array(DE.buffer), mE, XE, "key");
          await this.registerSample(EE, qE)
        }
        return XE
      }
      async addSubtitleCue(EE, mE, XE) {
        const uE = await this.mutex.acquire();
        try {
          const uE = this.getSubtitleTrackData(EE, XE);
          this.validateTimestamp(uE.track, mE.timestamp, !0), "webvtt" === EE.source._codec && (uE.cueQueue.push(mE), await this.processWebVTTCues(uE, mE.timestamp))
        } finally {
          uE()
        }
      }
      async processWebVTTCues(EE, mE) {
        for (; EE.cueQueue.length > 0;) {
          EE.lastCueEndTimestamp ??= Math.min(0, EE.cueQueue[0].timestamp);
          const XE = new Set([]);
          for (const qE of EE.cueQueue)(0, UE.R)(qE.timestamp <= mE), (0, UE.R)(EE.lastCueEndTimestamp <= qE.timestamp + qE.duration), XE.add(Math.max(qE.timestamp, EE.lastCueEndTimestamp)), XE.add(qE.timestamp + qE.duration);
          const uE = [...XE].sort(((EE, mE) => EE - mE)),
            OE = uE[0],
            pE = uE[1] ?? OE;
          if (mE < pE) break;
          if (EE.lastCueEndTimestamp < OE) {
            this.auxWriter.seek(0);
            const mE = Gm();
            this.auxBoxWriter.writeBox(mE);
            const XE = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              uE = this.createSampleForTrack(EE, XE, EE.lastCueEndTimestamp, OE - EE.lastCueEndTimestamp, "key");
            await this.registerSample(EE, uE), EE.lastCueEndTimestamp = OE
          }
          this.auxWriter.seek(0);
          for (let mE = 0; mE < EE.cueQueue.length; mE++) {
            const XE = EE.cueQueue[mE];
            if (XE.timestamp >= pE) break;
            PE.g.lastIndex = 0;
            const uE = PE.g.test(XE.text),
              lE = XE.timestamp + XE.duration;
            let UE = EE.cueToSourceId.get(XE);
            if (void 0 === UE && pE < lE && (UE = EE.nextSourceId++, EE.cueToSourceId.set(XE, UE)), XE.notes) {
              const EE = Vm(XE.notes);
              this.auxBoxWriter.writeBox(EE)
            }
            const DE = nm(XE.text, uE ? OE : null, XE.identifier ?? null, XE.settings ?? null, UE ?? null);
            this.auxBoxWriter.writeBox(DE), lE === pE && EE.cueQueue.splice(mE--, 1)
          }
          const lE = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            DE = this.createSampleForTrack(EE, lE, OE, pE - OE, "key");
          await this.registerSample(EE, DE), EE.lastCueEndTimestamp = pE
        }
      }
      createSampleForTrack(EE, mE, XE, uE, OE) {
        return {
          timestamp: XE,
          decodeTimestamp: XE,
          duration: uE,
          data: mE,
          size: mE.byteLength,
          type: OE,
          timescaleUnitsToNextSample: LX(uE, EE.timescale)
        }
      }
      processTimestamps(EE, mE) {
        if (0 === EE.timestampProcessingQueue.length) return;
        if ("audio" === EE.type && EE.info.requiresPcmTransformation) {
          (0, UE.R)(!this.isFragmented), EE.startTimestampOffset ??= EE.timestampProcessingQueue[0].timestamp;
          let mE = 0;
          for (let XE = 0; XE < EE.timestampProcessingQueue.length; XE++) {
            const uE = EE.timestampProcessingQueue[XE];
            mE += LX(uE.duration, EE.timescale)
          }
          if (0 === EE.timeToSampleTable.length) EE.timeToSampleTable.push({
            sampleCount: mE,
            sampleDelta: 1
          });
          else {
            (0, UE.oc)(EE.timeToSampleTable).sampleCount += mE
          }
          return void(EE.timestampProcessingQueue.length = 0)
        }
        const XE = EE.timestampProcessingQueue.map((EE => EE.timestamp)).sort(((EE, mE) => EE - mE));
        this.isFragmented ? EE.startTimestampOffset ??= Math.min(XE[0], 0) : EE.startTimestampOffset ??= XE[0];
        for (let uE = 0; uE < EE.timestampProcessingQueue.length; uE++) {
          const mE = EE.timestampProcessingQueue[uE];
          mE.decodeTimestamp = XE[uE];
          const OE = LX(mE.timestamp - mE.decodeTimestamp, EE.timescale),
            pE = LX(mE.duration, EE.timescale);
          if (null !== EE.lastTimescaleUnits) {
            (0, UE.R)(EE.lastSample);
            const XE = LX(mE.decodeTimestamp, EE.timescale, !1),
              uE = Math.round(XE - EE.lastTimescaleUnits);
            if ((0, UE.R)(uE >= 0), EE.lastTimescaleUnits += uE, EE.lastSample.timescaleUnitsToNextSample = uE, !this.isFragmented) {
              let mE = (0, UE.oc)(EE.timeToSampleTable);
              if ((0, UE.R)(mE), 1 === mE.sampleCount) {
                mE.sampleDelta = uE;
                const XE = EE.timeToSampleTable[EE.timeToSampleTable.length - 2];
                XE && XE.sampleDelta === uE && (XE.sampleCount++, EE.timeToSampleTable.pop(), mE = XE)
              } else mE.sampleDelta !== uE && (mE.sampleCount--, EE.timeToSampleTable.push(mE = {
                sampleCount: 1,
                sampleDelta: uE
              }));
              mE.sampleDelta === pE ? mE.sampleCount++ : EE.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: pE
              });
              const XE = (0, UE.oc)(EE.compositionTimeOffsetTable);
              (0, UE.R)(XE), XE.sampleCompositionTimeOffset === OE ? XE.sampleCount++ : EE.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: OE
              })
            }
          } else EE.lastTimescaleUnits = LX(mE.decodeTimestamp, EE.timescale, !1), this.isFragmented || (EE.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: pE
          }), EE.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: OE
          }));
          EE.lastSample = mE
        }
        if (EE.timestampProcessingQueue.length = 0, (0, UE.R)(EE.lastSample), (0, UE.R)(null !== EE.lastTimescaleUnits), void 0 !== mE && 0 === EE.lastSample.timescaleUnitsToNextSample) {
          (0, UE.R)("key" === mE.type);
          const XE = LX(mE.timestamp, EE.timescale, !1),
            uE = Math.round(XE - EE.lastTimescaleUnits);
          EE.lastSample.timescaleUnitsToNextSample = uE
        }
      }
      async registerSample(EE, mE) {
        "key" === mE.type && this.processTimestamps(EE, mE), EE.timestampProcessingQueue.push(mE), this.isFragmented ? (EE.sampleQueue.push(mE), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(EE, mE) : await this.addSampleToTrack(EE, mE)
      }
      async addSampleToTrack(EE, mE) {
        if (!this.isFragmented && (EE.samples.push(mE), "reserve" === this.fastStart)) {
          const mE = EE.track.metadata.maximumPacketCount;
          if ((0, UE.R)(void 0 !== mE), EE.samples.length > mE) throw new Error(`Track #${EE.track.id} has already reached the maximum packet count (${mE}). Either add less packets or increase the maximum packet count.`)
        }
        let XE = !1;
        if (EE.currentChunk) {
          EE.currentChunk.startTimestamp = Math.min(EE.currentChunk.startTimestamp, mE.timestamp);
          const uE = mE.timestamp - EE.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const OE = this.trackDatas.every((XE => {
              if (EE === XE) return "key" === mE.type;
              const uE = XE.sampleQueue[0];
              return uE ? "key" === uE.type : XE.closed
            }));
            uE >= this.minimumFragmentDuration && OE && mE.timestamp > this.maxWrittenTimestamp && (XE = !0, await this.finalizeFragment())
          } else XE = uE >= .5
        } else XE = !0;
        XE && (EE.currentChunk && await this.finalizeCurrentChunk(EE), EE.currentChunk = {
          startTimestamp: mE.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, UE.R)(EE.currentChunk), EE.currentChunk.samples.push(mE), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, mE.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, mE.timestamp + mE.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, mE.timestamp))
      }
      async finalizeCurrentChunk(EE) {
        if ((0, UE.R)(!this.isFragmented), (0, UE.R)(this.writer), !EE.currentChunk) return;
        EE.finalizedChunks.push(EE.currentChunk), this.finalizedChunks.push(EE.currentChunk);
        let mE = EE.currentChunk.samples.length;
        if ("audio" === EE.type && EE.info.requiresPcmTransformation && (mE = EE.currentChunk.samples.reduce(((mE, XE) => mE + LX(XE.duration, EE.timescale)), 0)), 0 !== EE.compactlyCodedChunkTable.length && (0, UE.oc)(EE.compactlyCodedChunkTable).samplesPerChunk === mE || EE.compactlyCodedChunkTable.push({
            firstChunk: EE.finalizedChunks.length,
            samplesPerChunk: mE
          }), "in-memory" !== this.fastStart) {
          EE.currentChunk.offset = this.writer.getPos();
          for (const mE of EE.currentChunk.samples)(0, UE.R)(mE.data), this.writer.write(mE.data), mE.data = null;
          await this.writer.flush()
        } else EE.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, UE.R)(this.isFragmented), EE || this.allTracksAreKnown()) EE: for (;;) {
          let mE = null,
            XE = 1 / 0;
          for (const OE of this.trackDatas) {
            if (!EE && 0 === OE.sampleQueue.length && !OE.closed) break EE;
            OE.sampleQueue.length > 0 && OE.sampleQueue[0].timestamp < XE && (mE = OE, XE = OE.sampleQueue[0].timestamp)
          }
          if (!mE) break;
          const uE = mE.sampleQueue.shift();
          await this.addSampleToTrack(mE, uE)
        }
      }
      async finalizeFragment() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, UE.R)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const EE = this.initBoxWriter ?? this.boxWriter;
          (0, UE.R)(EE), this.formatOptions.onMoov && EE.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const mE = GE(this);
          if (EE.writeBox(mE), this.formatOptions.onMoov) {
            const {
              data: mE,
              start: XE
            } = EE.writer.stopTrackingWrites();
            this.formatOptions.onMoov(mE, XE)
          }
          if (this.isCmaf) {
            (0, UE.R)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new JE(this.writer);
            const EE = this.boxWriter.measureBox(NE()),
              mE = this.boxWriter.measureBox(FE(this, 0));
            this.segmentHeaderSize = EE + mE, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, UE.R)(this.writer), (0, UE.R)(this.boxWriter);
        const mE = this.trackDatas.filter((EE => EE.currentChunk));
        if (0 === mE.length) return void(EE && await this.writer.flush());
        const XE = this.nextFragmentNumber++,
          uE = Bm(XE, mE),
          OE = this.writer.getPos(),
          pE = OE + this.boxWriter.measureBox(uE);
        let lE = pE + 8,
          DE = 1 / 0;
        for (let LE = 0; LE < mE.length; LE++) {
          const EE = mE[LE];
          (0, UE.R)(EE.currentChunk), (0, UE.R)(null !== EE.startTimestampOffset), EE.currentChunk.offset = lE, EE.currentChunk.moofOffset = OE, EE.currentChunk.trafIndex = LE, EE.currentChunk.startTimestamp -= EE.startTimestampOffset;
          for (const mE of EE.currentChunk.samples) lE += mE.size, mE.timestamp -= EE.startTimestampOffset, mE.decodeTimestamp -= EE.startTimestampOffset;
          DE = Math.min(DE, EE.currentChunk.startTimestamp)
        }
        const qE = lE - pE,
          CE = qE >= 2 ** 32;
        if (CE)
          for (const UE of mE) UE.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const IE = Bm(XE, mE);
        if (this.boxWriter.writeBox(IE), this.formatOptions.onMoof) {
          const {
            data: EE,
            start: mE
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(EE, mE, DE)
        }(0, UE.R)(this.writer.getPos() === pE), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const cE = wE(CE);
        cE.size = qE, this.boxWriter.writeBox(cE), this.writer.seek(pE + (CE ? 16 : 8));
        for (const UE of mE)
          for (const EE of UE.currentChunk.samples) this.writer.write(EE.data), EE.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: EE,
            start: mE
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(EE, mE)
        }
        for (const UE of mE) UE.finalizedChunks.push(UE.currentChunk), this.finalizedChunks.push(UE.currentChunk), UE.currentChunk = null;
        EE && await this.writer.flush()
      }
      async registerSampleFastStartReserve(EE, mE) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(EE, mE)) : EE.sampleQueue.push(mE)
      }
      async createFastStartReserveMdat() {
        (0, UE.R)(this.writer), (0, UE.R)(this.boxWriter), this.ensureOneEnabledTrack();
        const EE = GE(this),
          mE = this.boxWriter.measureBox(EE) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, UE.R)(null !== this.ftypSize), this.writer.seek(this.ftypSize + mE), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = wE(!0), this.boxWriter.writeBox(this.mdat);
        for (const XE of this.trackDatas) {
          for (const EE of XE.sampleQueue) await this.addSampleToTrack(XE, EE);
          XE.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, UE.R)("reserve" === this.fastStart);
        let EE = 0;
        for (const mE of this.trackDatas) {
          const XE = mE.track.metadata.maximumPacketCount;
          (0, UE.R)(void 0 !== XE), EE += 8 * Math.ceil(2 / 3 * XE), EE += 4 * XE, EE += 8 * Math.ceil(2 / 3 * XE), EE += 12 * Math.ceil(2 / 3 * XE), EE += 4 * XE, EE += 8 * XE
        }
        return EE
      }
      async onTrackClose(EE) {
        const mE = await this.mutex.acquire(),
          XE = this.trackDatas.find((mE => mE.track === EE));
        XE && (XE.closed = !0, "subtitle" === XE.type && "webvtt" === EE.source._codec && await this.processWebVTTCues(XE, 1 / 0), this.processTimestamps(XE)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), mE()
      }
      ensureOneEnabledTrack() {
        for (const EE of ["video", "audio", "subtitle"]) {
          const mE = this.trackDatas.filter((mE => mE.type === EE));
          if (0 === mE.length) continue;
          if (!mE.some((EE => !1 !== EE.track.metadata.disposition?.default))) {
            const EE = mE[0];
            EE.track.metadata.disposition = {
              ...EE.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, UE.R)(this.isFragmented);
        const EE = await this.mutex.acquire();
        try {
          for (const EE of this.trackDatas) "subtitle" === EE.type && "webvtt" === EE.track.source._codec && await this.processWebVTTCues(EE, 1 / 0), this.processTimestamps(EE);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          EE()
        }
      }
      async finalize() {
        const EE = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const XE of this.trackDatas) XE.closed = !0, "subtitle" === XE.type && "webvtt" === XE.track.source._codec && await this.processWebVTTCues(XE, 1 / 0), this.processTimestamps(XE);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const XE of this.trackDatas) {
            await this.finalizeCurrentChunk(XE);
            const EE = MX(XE);
            if (EE > 0) {
              let mE = 0;
              for (const EE of XE.samples) mE += EE.size;
              XE.avgBitrate = Math.round(8 * mE / EE)
            } else XE.avgBitrate = 0;
            let mE = 0,
              uE = 0,
              OE = 0;
            for (let pE = 0; pE < XE.samples.length; pE++) {
              const EE = XE.samples[pE];
              for (uE += EE.size; EE.decodeTimestamp - XE.samples[mE].decodeTimestamp >= 1;) uE -= XE.samples[mE].size, mE++;
              OE = Math.max(OE, uE)
            }
            if (XE.maxBitrate = 8 * OE, null !== XE.startTimestampOffset)
              for (let pE = 0; pE < XE.samples.length; pE++) {
                const EE = XE.samples[pE];
                EE.timestamp -= XE.startTimestampOffset, EE.decodeTimestamp -= XE.startTimestampOffset
              }
          }
        if ((0, UE.R)(this.writer), (0, UE.R)(this.boxWriter), "in-memory" === this.fastStart) {
          let EE;
          this.mdat = wE(!1);
          for (let XE = 0; XE < 2; XE++) {
            const mE = GE(this),
              XE = this.boxWriter.measureBox(mE);
            EE = this.boxWriter.measureBox(this.mdat);
            let uE = this.writer.getPos() + XE + EE;
            for (const OE of this.finalizedChunks) {
              OE.offset = uE;
              for (const {
                  data: mE
                }
                of OE.samples)(0, UE.R)(mE), uE += mE.byteLength, EE += mE.byteLength
            }
            if (uE < 2 ** 32) break;
            EE >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const mE = GE(this);
          if (this.boxWriter.writeBox(mE), this.formatOptions.onMoov) {
            const {
              data: EE,
              start: mE
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(EE, mE)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = EE, this.boxWriter.writeBox(this.mdat);
          for (const XE of this.finalizedChunks)
            for (const EE of XE.samples)(0, UE.R)(EE.data), this.writer.write(EE.data), EE.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: EE,
              start: mE
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(EE, mE)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const EE = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(NE()), this.boxWriter.writeBox(FE(this, EE))
          } else {
            const EE = this.writer.getPos(),
              XE = (mE = this.trackDatas, WE("mfra", void 0, [...mE.map(Fm), wm()]));
            this.boxWriter.writeBox(XE);
            const uE = this.writer.getPos() - EE;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(uE)
          }
        else {
          (0, UE.R)(this.mdat);
          const EE = this.boxWriter.offsets.get(this.mdat);
          (0, UE.R)(void 0 !== EE);
          const mE = this.writer.getPos() - EE;
          if (this.mdat.size = mE, this.mdat.largeSize = mE >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: EE,
              start: mE
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(EE, mE)
          }
          const XE = GE(this);
          if ("reserve" === this.fastStart) {
            (0, UE.R)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(XE);
            const EE = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: EE
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(XE);
          if (this.formatOptions.onMoov) {
            const {
              data: EE,
              start: mE
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(EE, mE)
          }
        }
        var mE;
        EE()
      }
    }
    class AX {
      constructor(EE) {
        this.value = EE
      }
    }
    class PX {
      constructor(EE) {
        this.value = EE
      }
    }
    class oX {
      constructor(EE) {
        this.value = EE
      }
    }
    class JX {
      constructor(EE) {
        this.value = EE
      }
    }
    var TX;
    ! function(EE) {
      EE[EE.EBML = 440786851] = "EBML", EE[EE.EBMLVersion = 17030] = "EBMLVersion", EE[EE.EBMLReadVersion = 17143] = "EBMLReadVersion", EE[EE.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", EE[EE.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", EE[EE.DocType = 17026] = "DocType", EE[EE.DocTypeVersion = 17031] = "DocTypeVersion", EE[EE.DocTypeReadVersion = 17029] = "DocTypeReadVersion", EE[EE.Void = 236] = "Void", EE[EE.Segment = 408125543] = "Segment", EE[EE.SeekHead = 290298740] = "SeekHead", EE[EE.Seek = 19899] = "Seek", EE[EE.SeekID = 21419] = "SeekID", EE[EE.SeekPosition = 21420] = "SeekPosition", EE[EE.Duration = 17545] = "Duration", EE[EE.Info = 357149030] = "Info", EE[EE.TimestampScale = 2807729] = "TimestampScale", EE[EE.MuxingApp = 19840] = "MuxingApp", EE[EE.WritingApp = 22337] = "WritingApp", EE[EE.Tracks = 374648427] = "Tracks", EE[EE.TrackEntry = 174] = "TrackEntry", EE[EE.TrackNumber = 215] = "TrackNumber", EE[EE.TrackUID = 29637] = "TrackUID", EE[EE.TrackType = 131] = "TrackType", EE[EE.FlagEnabled = 185] = "FlagEnabled", EE[EE.FlagDefault = 136] = "FlagDefault", EE[EE.FlagForced = 21930] = "FlagForced", EE[EE.FlagOriginal = 21934] = "FlagOriginal", EE[EE.FlagHearingImpaired = 21931] = "FlagHearingImpaired", EE[EE.FlagVisualImpaired = 21932] = "FlagVisualImpaired", EE[EE.FlagCommentary = 21935] = "FlagCommentary", EE[EE.FlagLacing = 156] = "FlagLacing", EE[EE.Name = 21358] = "Name", EE[EE.Language = 2274716] = "Language", EE[EE.LanguageBCP47 = 2274717] = "LanguageBCP47", EE[EE.CodecID = 134] = "CodecID", EE[EE.CodecPrivate = 25506] = "CodecPrivate", EE[EE.CodecDelay = 22186] = "CodecDelay", EE[EE.SeekPreRoll = 22203] = "SeekPreRoll", EE[EE.DefaultDuration = 2352003] = "DefaultDuration", EE[EE.Video = 224] = "Video", EE[EE.PixelWidth = 176] = "PixelWidth", EE[EE.PixelHeight = 186] = "PixelHeight", EE[EE.DisplayWidth = 21680] = "DisplayWidth", EE[EE.DisplayHeight = 21690] = "DisplayHeight", EE[EE.DisplayUnit = 21682] = "DisplayUnit", EE[EE.AlphaMode = 21440] = "AlphaMode", EE[EE.Audio = 225] = "Audio", EE[EE.SamplingFrequency = 181] = "SamplingFrequency", EE[EE.Channels = 159] = "Channels", EE[EE.BitDepth = 25188] = "BitDepth", EE[EE.SimpleBlock = 163] = "SimpleBlock", EE[EE.BlockGroup = 160] = "BlockGroup", EE[EE.Block = 161] = "Block", EE[EE.BlockAdditions = 30113] = "BlockAdditions", EE[EE.BlockMore = 166] = "BlockMore", EE[EE.BlockAdditional = 165] = "BlockAdditional", EE[EE.BlockAddID = 238] = "BlockAddID", EE[EE.BlockDuration = 155] = "BlockDuration", EE[EE.ReferenceBlock = 251] = "ReferenceBlock", EE[EE.Cluster = 524531317] = "Cluster", EE[EE.Timestamp = 231] = "Timestamp", EE[EE.Cues = 475249515] = "Cues", EE[EE.CuePoint = 187] = "CuePoint", EE[EE.CueTime = 179] = "CueTime", EE[EE.CueTrackPositions = 183] = "CueTrackPositions", EE[EE.CueTrack = 247] = "CueTrack", EE[EE.CueClusterPosition = 241] = "CueClusterPosition", EE[EE.Colour = 21936] = "Colour", EE[EE.MatrixCoefficients = 21937] = "MatrixCoefficients", EE[EE.TransferCharacteristics = 21946] = "TransferCharacteristics", EE[EE.Primaries = 21947] = "Primaries", EE[EE.Range = 21945] = "Range", EE[EE.Projection = 30320] = "Projection", EE[EE.ProjectionType = 30321] = "ProjectionType", EE[EE.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", EE[EE.ProjectionPosePitch = 30324] = "ProjectionPosePitch", EE[EE.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", EE[EE.Attachments = 423732329] = "Attachments", EE[EE.AttachedFile = 24999] = "AttachedFile", EE[EE.FileDescription = 18046] = "FileDescription", EE[EE.FileName = 18030] = "FileName", EE[EE.FileMediaType = 18016] = "FileMediaType", EE[EE.FileData = 18012] = "FileData", EE[EE.FileUID = 18094] = "FileUID", EE[EE.Chapters = 272869232] = "Chapters", EE[EE.Tags = 307544935] = "Tags", EE[EE.Tag = 29555] = "Tag", EE[EE.Targets = 25536] = "Targets", EE[EE.TargetTypeValue = 26826] = "TargetTypeValue", EE[EE.TargetType = 25546] = "TargetType", EE[EE.TagTrackUID = 25541] = "TagTrackUID", EE[EE.TagEditionUID = 25545] = "TagEditionUID", EE[EE.TagChapterUID = 25540] = "TagChapterUID", EE[EE.TagAttachmentUID = 25542] = "TagAttachmentUID", EE[EE.SimpleTag = 26568] = "SimpleTag", EE[EE.TagName = 17827] = "TagName", EE[EE.TagLanguage = 17530] = "TagLanguage", EE[EE.TagString = 17543] = "TagString", EE[EE.TagBinary = 17541] = "TagBinary", EE[EE.ContentEncodings = 28032] = "ContentEncodings", EE[EE.ContentEncoding = 25152] = "ContentEncoding", EE[EE.ContentEncodingOrder = 20529] = "ContentEncodingOrder", EE[EE.ContentEncodingScope = 20530] = "ContentEncodingScope", EE[EE.ContentCompression = 20532] = "ContentCompression", EE[EE.ContentCompAlgo = 16980] = "ContentCompAlgo", EE[EE.ContentCompSettings = 16981] = "ContentCompSettings", EE[EE.ContentEncryption = 20533] = "ContentEncryption"
    }(TX || (TX = {}));
    TX.EBML, TX.Segment, TX.SeekHead, TX.Info, TX.Cluster, TX.Tracks, TX.Cues, TX.Attachments, TX.Chapters, TX.Tags;
    const yX = EE => EE < 256 ? 1 : EE < 65536 ? 2 : EE < 1 << 24 ? 3 : EE < 2 ** 32 ? 4 : EE < 2 ** 40 ? 5 : 6,
      bX = EE => EE < 256n ? 1 : EE < 65536n ? 2 : EE < 1n << 24n ? 3 : EE < 1n << 32n ? 4 : EE < 1n << 40n ? 5 : EE < 1n << 48n ? 6 : EE < 1n << 56n ? 7 : 8,
      HX = EE => EE >= -64 && EE < 64 ? 1 : EE >= -8192 && EE < 8192 ? 2 : EE >= -1048576 && EE < 1 << 20 ? 3 : EE >= -(1 << 27) && EE < 1 << 27 ? 4 : EE >= -(2 ** 34) && EE < 2 ** 34 ? 5 : 6;
    class hX {
      constructor(EE) {
        this.writer = EE, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(EE) {
        this.helperView.setUint8(0, EE), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(EE) {
        this.helperView.setFloat32(0, EE, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(EE) {
        this.helperView.setFloat64(0, EE, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yX(EE),
          XE = 0;
        switch (mE) {
          case 6:
            this.helperView.setUint8(XE++, EE / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(XE++, EE / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(XE++, EE >> 24);
          case 3:
            this.helperView.setUint8(XE++, EE >> 16);
          case 2:
            this.helperView.setUint8(XE++, EE >> 8);
          case 1:
            this.helperView.setUint8(XE++, EE);
            break;
          default:
            throw new Error("Bad unsigned int size " + mE)
        }
        this.writer.write(this.helper.subarray(0, XE))
      }
      writeUnsignedBigInt(EE) {
        let mE = 0;
        for (let XE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bX(EE)) - 1; XE >= 0; XE--) this.helperView.setUint8(mE++, Number(EE >> BigInt(8 * XE) & 0xffn));
        this.writer.write(this.helper.subarray(0, mE))
      }
      writeSignedInt(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HX(EE);
        EE < 0 && (EE += 2 ** (8 * mE)), this.writeUnsignedInt(EE, mE)
      }
      writeVarInt(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (EE => {
            if (EE < 127) return 1;
            if (EE < 16383) return 2;
            if (EE < 2097151) return 3;
            if (EE < 268435455) return 4;
            if (EE < 2 ** 35 - 1) return 5;
            if (EE < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + EE)
          })(EE),
          XE = 0;
        switch (mE) {
          case 1:
            this.helperView.setUint8(XE++, 128 | EE);
            break;
          case 2:
            this.helperView.setUint8(XE++, 64 | EE >> 8), this.helperView.setUint8(XE++, EE);
            break;
          case 3:
            this.helperView.setUint8(XE++, 32 | EE >> 16), this.helperView.setUint8(XE++, EE >> 8), this.helperView.setUint8(XE++, EE);
            break;
          case 4:
            this.helperView.setUint8(XE++, 16 | EE >> 24), this.helperView.setUint8(XE++, EE >> 16), this.helperView.setUint8(XE++, EE >> 8), this.helperView.setUint8(XE++, EE);
            break;
          case 5:
            this.helperView.setUint8(XE++, 8 | EE / 2 ** 32 & 7), this.helperView.setUint8(XE++, EE >> 24), this.helperView.setUint8(XE++, EE >> 16), this.helperView.setUint8(XE++, EE >> 8), this.helperView.setUint8(XE++, EE);
            break;
          case 6:
            this.helperView.setUint8(XE++, 4 | EE / 2 ** 40 & 3), this.helperView.setUint8(XE++, EE / 2 ** 32 | 0), this.helperView.setUint8(XE++, EE >> 24), this.helperView.setUint8(XE++, EE >> 16), this.helperView.setUint8(XE++, EE >> 8), this.helperView.setUint8(XE++, EE);
            break;
          default:
            throw new Error("Bad EBML varint size " + mE)
        }
        this.writer.write(this.helper.subarray(0, XE))
      }
      writeAsciiString(EE) {
        this.writer.write(new Uint8Array(EE.split("").map((EE => EE.charCodeAt(0)))))
      }
      writeEBML(EE) {
        if (null !== EE)
          if (EE instanceof Uint8Array) this.writer.write(EE);
          else if (Array.isArray(EE))
          for (const mE of EE) this.writeEBML(mE);
        else if (this.offsets.set(EE, this.writer.getPos()), this.writeUnsignedInt(EE.id), Array.isArray(EE.data)) {
          const mE = this.writer.getPos(),
            XE = -1 === EE.size ? 1 : EE.size ?? 4; - 1 === EE.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + XE);
          const uE = this.writer.getPos();
          if (this.dataOffsets.set(EE, uE), this.writeEBML(EE.data), -1 !== EE.size) {
            const EE = this.writer.getPos() - uE,
              OE = this.writer.getPos();
            this.writer.seek(mE), this.writeVarInt(EE, XE), this.writer.seek(OE)
          }
        } else if ("number" === typeof EE.data) {
          const mE = EE.size ?? yX(EE.data);
          this.writeVarInt(mE), this.writeUnsignedInt(EE.data, mE)
        } else if ("bigint" === typeof EE.data) {
          const mE = EE.size ?? bX(EE.data);
          this.writeVarInt(mE), this.writeUnsignedBigInt(EE.data, mE)
        } else if ("string" === typeof EE.data) this.writeVarInt(EE.data.length), this.writeAsciiString(EE.data);
        else if (EE.data instanceof Uint8Array) this.writeVarInt(EE.data.byteLength, EE.size), this.writer.write(EE.data);
        else if (EE.data instanceof AX) this.writeVarInt(4), this.writeFloat32(EE.data.value);
        else if (EE.data instanceof PX) this.writeVarInt(8), this.writeFloat64(EE.data.value);
        else if (EE.data instanceof oX) {
          const mE = EE.size ?? HX(EE.data.value);
          this.writeVarInt(mE), this.writeSignedInt(EE.data.value, mE)
        } else if (EE.data instanceof JX) {
          const mE = UE.jd.encode(EE.data.value);
          this.writeVarInt(mE.length), this.writer.write(mE)
        } else(0, UE.N)(EE.data)
      }
    }
    const jX = {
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
    const zX = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class QX extends ME {
      constructor(EE, mE) {
        super(EE), this.trackDatas = [], this.allTracksKnown = (0, UE.Ic)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = mE
      }
      async start() {
        const EE = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new hX(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const mE of this.output.tracks) mE.isVideoTrack() && mE.metadata.decoderConfig ? this.getVideoTrackData(mE, mE.metadata.primingPacket ?? null, {
          decoderConfig: mE.metadata.decoderConfig
        }) : mE.isAudioTrack() && mE.metadata.decoderConfig && this.getAudioTrackData(mE, mE.metadata.primingPacket ?? null, {
          decoderConfig: mE.metadata.decoderConfig
        });
        EE()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const EE = {
          id: TX.EBML,
          data: [{
            id: TX.EBMLVersion,
            data: 1
          }, {
            id: TX.EBMLReadVersion,
            data: 1
          }, {
            id: TX.EBMLMaxIDLength,
            data: 4
          }, {
            id: TX.EBMLMaxSizeLength,
            data: 8
          }, {
            id: TX.DocType,
            data: this.format instanceof FX ? "webm" : "matroska"
          }, {
            id: TX.DocTypeVersion,
            data: 4
          }, {
            id: TX.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(EE), this.format._options.onEbmlHeader) {
          const {
            data: EE,
            start: mE
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(EE, mE)
        }
      }
      maybeCreateSeekHead(EE) {
        if (this.format._options.appendOnly) return;
        const mE = new Uint8Array([28, 83, 187, 107]),
          XE = new Uint8Array([21, 73, 169, 102]),
          uE = new Uint8Array([22, 84, 174, 107]),
          OE = new Uint8Array([25, 65, 164, 105]),
          pE = new Uint8Array([18, 84, 195, 103]),
          lE = {
            id: TX.SeekHead,
            data: [{
              id: TX.Seek,
              data: [{
                id: TX.SeekID,
                data: XE
              }, {
                id: TX.SeekPosition,
                size: 5,
                data: EE ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: TX.Seek,
              data: [{
                id: TX.SeekID,
                data: uE
              }, {
                id: TX.SeekPosition,
                size: 5,
                data: EE ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: TX.Seek,
              data: [{
                id: TX.SeekID,
                data: OE
              }, {
                id: TX.SeekPosition,
                size: 5,
                data: EE ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: TX.Seek,
              data: [{
                id: TX.SeekID,
                data: pE
              }, {
                id: TX.SeekPosition,
                size: 5,
                data: EE ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: TX.Seek,
              data: [{
                id: TX.SeekID,
                data: mE
              }, {
                id: TX.SeekPosition,
                size: 5,
                data: EE ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = lE
      }
      createSegmentInfo() {
        const EE = {
          id: TX.Duration,
          data: new PX(0)
        };
        this.segmentDuration = EE;
        const mE = {
          id: TX.Info,
          data: [{
            id: TX.TimestampScale,
            data: 1e6
          }, {
            id: TX.MuxingApp,
            data: oE.d
          }, {
            id: TX.WritingApp,
            data: oE.d
          }, this.format._options.appendOnly ? null : EE]
        };
        this.segmentInfo = mE
      }
      createTracks() {
        const EE = {
          id: TX.Tracks,
          data: []
        };
        this.tracksElement = EE;
        for (const mE of this.trackDatas) {
          let XE = jX[mE.track.source._codec];
          (0, UE.R)(XE), "audio" === mE.type && "dts" === mE.track.source._codec && ("dtse" === mE.info.decoderConfig.codec ? XE = "A_DTS/EXPRESS" : "dtsl" === mE.info.decoderConfig.codec && (XE = "A_DTS/LOSSLESS"));
          let uE = 0;
          if ("audio" === mE.type && "opus" === mE.track.source._codec) {
            uE = 8e7;
            const EE = mE.info.decoderConfig.description;
            if (EE) {
              const mE = (0, UE.rd)(EE),
                XE = (0, eE.kb)(mE);
              uE = Math.round(XE.preSkip / OE.j * 1e9)
            }
          }
          EE.data.push({
            id: TX.TrackEntry,
            data: [{
              id: TX.TrackNumber,
              data: mE.track.id
            }, {
              id: TX.TrackUID,
              data: mE.track.id
            }, {
              id: TX.TrackType,
              data: zX[mE.type]
            }, !1 === mE.track.metadata.disposition?.default ? {
              id: TX.FlagDefault,
              data: 0
            } : null, mE.track.metadata.disposition?.forced ? {
              id: TX.FlagForced,
              data: 1
            } : null, mE.track.metadata.disposition?.hearingImpaired ? {
              id: TX.FlagHearingImpaired,
              data: 1
            } : null, mE.track.metadata.disposition?.visuallyImpaired ? {
              id: TX.FlagVisualImpaired,
              data: 1
            } : null, mE.track.metadata.disposition?.original ? {
              id: TX.FlagOriginal,
              data: 1
            } : null, mE.track.metadata.disposition?.commentary ? {
              id: TX.FlagCommentary,
              data: 1
            } : null, {
              id: TX.FlagLacing,
              data: 0
            }, {
              id: TX.Language,
              data: mE.track.metadata.languageCode ?? UE.G
            }, {
              id: TX.CodecID,
              data: XE
            }, mE.codecPrivate ? {
              id: TX.CodecPrivate,
              data: (0, UE.rd)(mE.codecPrivate)
            } : null, uE > 0 ? {
              id: TX.SeekPreRoll,
              data: uE
            } : null, void 0 !== mE.track.metadata.name ? {
              id: TX.Name,
              data: new JX(mE.track.metadata.name)
            } : null, "video" === mE.type ? this.videoSpecificTrackInfo(mE) : null, "audio" === mE.type ? this.audioSpecificTrackInfo(mE) : null, "subtitle" === mE.type ? this.subtitleSpecificTrackInfo(mE) : null]
          })
        }
      }
      videoSpecificTrackInfo(EE) {
        const {
          frameRate: mE,
          transformationMatrix: XE
        } = EE.track.metadata, uE = [mE ? {
          id: TX.DefaultDuration,
          data: 1e9 / mE
        } : null];
        let OE, pE, lE;
        if (XE) {
          OE = (0, UE.rb)(XE);
          const EE = (0, UE.zc)((0, UE.Oc)(-OE), XE);
          pE = Math.sign(EE[0]), lE = Math.sign(EE[4]), -1 === lE && (lE = 1, pE = -pE, OE = (0, UE.Ac)(OE + 180))
        } else OE = EE.track.metadata.rotation ?? 0, pE = EE.track.metadata.flip ? -1 : 1, lE = 1;
        const DE = OE ? (0, UE.Ac)(-1 === pE ? OE : -OE) : 0,
          qE = Math.round(Math.acos(pE) * UE.v),
          CE = Math.round(Math.acos(lE) * UE.v),
          IE = !!EE.info.aspectRatio && EE.info.aspectRatio.num * EE.info.height !== EE.info.aspectRatio.den * EE.info.width,
          cE = EE.info.decoderConfig.colorSpace,
          LE = {
            id: TX.Video,
            data: [{
              id: TX.PixelWidth,
              data: EE.info.width
            }, {
              id: TX.PixelHeight,
              data: EE.info.height
            }, IE ? {
              id: TX.DisplayWidth,
              data: EE.info.aspectRatio.num
            } : null, IE ? {
              id: TX.DisplayHeight,
              data: EE.info.aspectRatio.den
            } : null, IE ? {
              id: TX.DisplayUnit,
              data: 3
            } : null, EE.info.alphaMode ? {
              id: TX.AlphaMode,
              data: 1
            } : null, (0, UE.jb)(cE) ? null : {
              id: TX.Colour,
              data: [{
                id: TX.MatrixCoefficients,
                data: null != cE?.matrix ? UE.s[cE.matrix] : 2
              }, {
                id: TX.TransferCharacteristics,
                data: null != cE?.transfer ? UE.A[cE.transfer] : 2
              }, {
                id: TX.Primaries,
                data: null != cE?.primaries ? UE.g[cE.primaries] : 2
              }, {
                id: TX.Range,
                data: null != cE?.fullRange ? cE.fullRange ? 2 : 1 : 0
              }]
            }, DE || qE || CE ? {
              id: TX.Projection,
              data: [{
                id: TX.ProjectionType,
                data: 0
              }, qE ? {
                id: TX.ProjectionPoseYaw,
                data: new AX(qE)
              } : null, CE ? {
                id: TX.ProjectionPosePitch,
                data: new AX(CE)
              } : null, DE ? {
                id: TX.ProjectionPoseRoll,
                data: new AX((DE + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return uE.push(LE), uE
      }
      audioSpecificTrackInfo(EE) {
        const mE = OE.k.includes(EE.track.source._codec) ? (0, OE.K)(EE.track.source._codec) : null;
        return [{
          id: TX.Audio,
          data: [{
            id: TX.SamplingFrequency,
            data: new AX(EE.info.sampleRate)
          }, {
            id: TX.Channels,
            data: EE.info.numberOfChannels
          }, mE ? {
            id: TX.BitDepth,
            data: 8 * mE.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(EE) {
        return []
      }
      maybeCreateTags() {
        const EE = [],
          mE = (mE, XE) => {
            EE.push({
              id: TX.SimpleTag,
              data: [{
                id: TX.TagName,
                data: new JX(mE)
              }, "string" === typeof XE ? {
                id: TX.TagString,
                data: new JX(XE)
              } : {
                id: TX.TagBinary,
                data: XE
              }]
            })
          },
          XE = this.output._metadataTags,
          uE = new Set;
        for (const {
            key: OE,
            value: pE
          }
          of(0, UE.mc)(XE)) switch (OE) {
          case "title":
            mE("TITLE", pE), uE.add("TITLE");
            break;
          case "description":
            mE("DESCRIPTION", pE), uE.add("DESCRIPTION");
            break;
          case "artist":
            mE("ARTIST", pE), uE.add("ARTIST");
            break;
          case "album":
            mE("ALBUM", pE), uE.add("ALBUM");
            break;
          case "albumArtist":
            mE("ALBUM_ARTIST", pE), uE.add("ALBUM_ARTIST");
            break;
          case "genre":
            mE("GENRE", pE), uE.add("GENRE");
            break;
          case "beatsPerMinute":
            mE("BPM", pE.toString()), uE.add("BPM");
            break;
          case "comment":
            mE("COMMENT", pE), uE.add("COMMENT");
            break;
          case "lyrics":
            mE("LYRICS", pE), uE.add("LYRICS");
            break;
          case "date":
            mE("DATE", pE.toISOString().slice(0, 10)), uE.add("DATE");
            break;
          case "trackNumber":
            mE("PART_NUMBER", void 0 !== XE.tracksTotal ? `${pE}/${XE.tracksTotal}` : pE.toString()), uE.add("PART_NUMBER");
            break;
          case "discNumber":
            mE("DISC", void 0 !== XE.discsTotal ? `${pE}/${XE.discsTotal}` : pE.toString()), uE.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, UE.N)(OE)
        }
        if (XE.raw)
          for (const OE in XE.raw) {
            const EE = XE.raw[OE];
            null == EE || uE.has(OE) || ("string" === typeof EE || EE instanceof Uint8Array) && mE(OE, EE)
          }
        0 !== EE.length && (this.tagsElement = {
          id: TX.Tags,
          data: [{
            id: TX.Tag,
            data: [{
              id: TX.Targets,
              data: [{
                id: TX.TargetTypeValue,
                data: 50
              }, {
                id: TX.TargetType,
                data: "MOVIE"
              }]
            }, ...EE]
          }]
        })
      }
      maybeCreateAttachments() {
        const EE = this.output._metadataTags,
          mE = [],
          XE = new Set,
          uE = EE.images ?? [];
        for (const OE of uE) {
          let EE, uE = OE.name;
          if (void 0 === uE) {
            uE = ("coverFront" === OE.kind ? "cover" : "coverBack" === OE.kind ? "back" : "image") + ((0, UE.Fb)(OE.mimeType) ?? "")
          }
          for (;;) {
            EE = 0n;
            for (let mE = 0; mE < 8; mE++) EE <<= 8n, EE |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== EE && !XE.has(EE)) break
          }
          XE.add(EE), mE.push({
            id: TX.AttachedFile,
            data: [void 0 !== OE.description ? {
              id: TX.FileDescription,
              data: new JX(OE.description)
            } : null, {
              id: TX.FileName,
              data: new JX(uE)
            }, {
              id: TX.FileMediaType,
              data: OE.mimeType
            }, {
              id: TX.FileData,
              data: OE.data
            }, {
              id: TX.FileUID,
              data: EE
            }]
          })
        }
        for (const [OE, pE] of Object.entries(EE.raw ?? {})) {
          if (!(pE instanceof LE.d)) continue;
          /^\d+$/.test(OE) && (uE.find((EE => EE.mimeType === pE.mimeType && (0, UE.vd)(EE.data, pE.data))) || mE.push({
            id: TX.AttachedFile,
            data: [void 0 !== pE.description ? {
              id: TX.FileDescription,
              data: new JX(pE.description)
            } : null, {
              id: TX.FileName,
              data: new JX(pE.name ?? "")
            }, {
              id: TX.FileMediaType,
              data: pE.mimeType ?? ""
            }, {
              id: TX.FileData,
              data: pE.data
            }, {
              id: TX.FileUID,
              data: BigInt(OE)
            }]
          }))
        }
        0 !== mE.length && (this.attachmentsElement = {
          id: TX.Attachments,
          data: mE
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const EE = {
          id: TX.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = EE, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(EE), this.format._options.onSegmentHeader) {
          const {
            data: EE,
            start: mE
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(EE, mE)
        }
      }
      createCues() {
        this.cues = {
          id: TX.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, UE.R)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const EE of this.output.tracks)
          if (!EE.source._closed && !this.trackDatas.some((mE => mE.track === EE))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const EE = this.trackDatas.map((EE => {
          if ("video" === EE.type) return EE.info.decoderConfig.codec;
          if ("audio" === EE.type) return EE.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [EE.track.source._codec]
        }));
        return (EE => {
          let mE = (EE.hasVideo ? "video/" : EE.hasAudio ? "audio/" : "application/") + (EE.isWebM ? "webm" : "x-matroska");
          EE.codecStrings.length > 0 && (mE += `; codecs="${[...new Set(EE.codecStrings.filter(Boolean))].join(", ")}"`);
          return mE
        })({
          isWebM: this.format instanceof FX,
          hasVideo: this.trackDatas.some((EE => "video" === EE.type)),
          hasAudio: this.trackDatas.some((EE => "audio" === EE.type)),
          codecStrings: EE
        })
      }
      getVideoTrackData(EE, mE, XE) {
        const uE = this.trackDatas.find((mE => mE.track === EE));
        if (uE) return uE;
        (0, OE.V)(XE, EE.source._codec), (0, UE.R)(XE), (0, UE.R)(XE.decoderConfig), (0, UE.R)(void 0 !== XE.decoderConfig.codedWidth), (0, UE.R)(void 0 !== XE.decoderConfig.codedHeight);
        const pE = XE.decoderConfig.displayAspectWidth,
          lE = XE.decoderConfig.displayAspectHeight,
          DE = void 0 === pE || void 0 === lE ? null : (0, UE.fd)({
            num: pE,
            den: lE
          }),
          qE = {
            track: EE,
            type: "video",
            info: {
              width: XE.decoderConfig.codedWidth,
              height: XE.decoderConfig.codedHeight,
              aspectRatio: DE,
              decoderConfig: XE.decoderConfig,
              alphaMode: EE.metadata.canBeTransparent || (mE ? !!mE.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: XE.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === EE.source._codec ? qE.codecPrivate = new Uint8Array((0, OE.A)(qE.info.decoderConfig.codec)) : "av1" === EE.source._codec ? qE.codecPrivate = new Uint8Array((0, OE.y)(qE.info.decoderConfig.codec)) : "prores" === EE.source._codec && (qE.codecPrivate = UE.jd.encode(XE.decoderConfig.codec)), this.trackDatas.push(qE), this.trackDatas.sort(((EE, mE) => EE.track.id - mE.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), qE
      }
      getAudioTrackData(EE, mE, XE) {
        const pE = this.trackDatas.find((mE => mE.track === EE));
        if (pE) return pE;
        (0, OE.N)(XE, EE.source._codec), (0, UE.R)(XE), (0, UE.R)(XE.decoderConfig);
        const lE = {
          ...XE.decoderConfig
        };
        let qE = !1;
        if ("aac" === EE.source._codec && !lE.description) {
          if (!mE) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const EE = CX(DE.tempFromBytes(mE.data));
          if (!EE) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const XE = uE.i[EE.samplingFrequencyIndex],
            OE = uE.e[EE.channelConfiguration];
          if (void 0 === XE || void 0 === OE) throw new Error("Invalid ADTS frame header.");
          lE.description = (0, uE.m)({
            objectType: EE.objectType,
            outputSampleRate: XE,
            outputNumberOfChannels: OE
          }), qE = !0
        }
        const CE = {
          track: EE,
          type: "audio",
          info: {
            numberOfChannels: XE.decoderConfig.numberOfChannels,
            sampleRate: XE.decoderConfig.sampleRate,
            decoderConfig: lE,
            requiresAdtsStripping: qE
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: lE.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(CE), this.trackDatas.sort(((EE, mE) => EE.track.id - mE.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), CE
      }
      getSubtitleTrackData(EE, mE) {
        const XE = this.trackDatas.find((mE => mE.track === EE));
        if (XE) return XE;
        (0, OE.R)(mE), (0, UE.R)(mE), (0, UE.R)(mE.config);
        const uE = {
          track: EE,
          type: "subtitle",
          info: {
            config: mE.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: UE.jd.encode(mE.config.description),
          closed: !1
        };
        return this.trackDatas.push(uE), this.trackDatas.sort(((EE, mE) => EE.track.id - mE.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), uE
      }
      async addEncodedVideoPacket(EE, mE, XE) {
        const uE = await this.mutex.acquire();
        try {
          const uE = this.getVideoTrackData(EE, mE, XE);
          uE.info.alphaMode ??= !!mE.sideData.alpha;
          let OE = mE.data;
          if ("prores" === EE.source._codec) {
            if (OE.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            OE = OE.subarray(8)
          }
          const pE = "key" === mE.type;
          this.validateTimestamp(uE.track, mE.timestamp, pE);
          let lE = mE.timestamp,
            DE = mE.duration;
          void 0 !== EE.metadata.frameRate && (lE = (0, UE.Sc)(lE, EE.metadata.frameRate), DE = (0, UE.Sc)(DE, EE.metadata.frameRate));
          const qE = uE.info.alphaMode ? mE.sideData.alpha ?? null : null,
            CE = this.createInternalChunk(OE, lE, DE, mE.type, qE);
          "vp9" === EE.source._codec && this.fixVP9ColorSpace(uE, CE), uE.chunkQueue.push(CE), await this.interleaveChunks()
        } finally {
          uE()
        }
      }
      async addEncodedAudioPacket(EE, mE, XE) {
        const uE = await this.mutex.acquire();
        try {
          const uE = this.getAudioTrackData(EE, mE, XE);
          let OE = mE.data;
          if (uE.info.requiresAdtsStripping) {
            const EE = CX(DE.tempFromBytes(OE));
            if (!EE) throw new Error("Expected ADTS frame, didn't get one.");
            const mE = null === EE.crcCheck ? 7 : 9;
            OE = OE.subarray(mE)
          }
          const pE = "key" === mE.type;
          this.validateTimestamp(uE.track, mE.timestamp, pE);
          const lE = this.createInternalChunk(OE, mE.timestamp, mE.duration, mE.type);
          uE.chunkQueue.push(lE), await this.interleaveChunks()
        } finally {
          uE()
        }
      }
      async addSubtitleCue(EE, mE, XE) {
        const uE = await this.mutex.acquire();
        try {
          const uE = this.getSubtitleTrackData(EE, XE);
          this.validateTimestamp(uE.track, mE.timestamp, !0);
          let OE = mE.text;
          const pE = Math.round(1e3 * mE.timestamp);
          PE.g.lastIndex = 0, OE = OE.replace(PE.g, (EE => {
            const mE = (0, PE.h)(EE.slice(1, -1)) - pE;
            return `<${(0,PE.f)(mE)}>`
          }));
          const lE = UE.jd.encode(OE),
            DE = `${mE.settings??""}\n${mE.identifier??""}\n${mE.notes??""}`,
            qE = this.createInternalChunk(lE, mE.timestamp, mE.duration, "key", DE.trim() ? UE.jd.encode(DE) : null);
          uE.chunkQueue.push(qE), await this.interleaveChunks()
        } finally {
          uE()
        }
      }
      async interleaveChunks() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (EE || this.allTracksAreKnown()) {
          EE: for (;;) {
            let mE = null,
              XE = 1 / 0;
            for (const OE of this.trackDatas) {
              if (!EE && 0 === OE.chunkQueue.length && !OE.closed) break EE;
              OE.chunkQueue.length > 0 && OE.chunkQueue[0].timestamp < XE && (mE = OE, XE = OE.chunkQueue[0].timestamp)
            }
            if (!mE) break;
            const uE = mE.chunkQueue.shift();
            this.writeBlock(mE, uE)
          }
          EE || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(EE, mE) {
        if ("key" !== mE.type) return;
        if (!EE.info.decoderConfig.colorSpace || !EE.info.decoderConfig.colorSpace.matrix) return;
        const XE = new AE.c(mE.data);
        XE.skipBits(2);
        const uE = XE.readBits(1),
          OE = (XE.readBits(1) << 1) + uE;
        3 === OE && XE.skipBits(1);
        if (XE.readBits(1)) return;
        if (0 !== XE.readBits(1)) return;
        XE.skipBits(2);
        if (4817730 !== XE.readBits(24)) return;
        OE >= 2 && XE.skipBits(1);
        const pE = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [EE.info.decoderConfig.colorSpace.matrix];
        (0, UE.Bd)(mE.data, XE.pos, XE.pos + 3, pE)
      }
      createInternalChunk(EE, mE, XE, uE) {
        return {
          data: EE,
          type: uE,
          timestamp: mE,
          duration: XE,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(EE, mE) {
        this.segment || this.createSegment();
        const XE = Math.round(1e3 * mE.timestamp),
          uE = this.trackDatas.every((XE => {
            if (EE === XE) return "key" === mE.type;
            const uE = XE.chunkQueue[0];
            return uE ? "key" === uE.type : XE.closed
          }));
        let OE = !1;
        if (this.currentCluster) {
          (0, UE.R)(null !== this.currentClusterStartMsTimestamp), (0, UE.R)(null !== this.currentClusterMaxMsTimestamp);
          const EE = XE - this.currentClusterStartMsTimestamp;
          OE = uE && XE > this.currentClusterMaxMsTimestamp && EE >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || EE > 32767
        } else OE = !0;
        OE && this.createNewCluster(XE);
        const pE = XE - this.currentClusterStartMsTimestamp;
        if (pE < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const EE = this.format instanceof FX ? "WebM" : "Matroska";
            lE.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${EE}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const DE = new Uint8Array(4),
          qE = new DataView(DE.buffer);
        qE.setUint8(0, 128 | EE.track.id), qE.setInt16(1, pE, !1);
        const CE = Math.round(1e3 * mE.duration);
        if (!!mE.additions || "subtitle" === EE.type) {
          const uE = {
            id: TX.BlockGroup,
            data: [{
              id: TX.Block,
              data: [DE, mE.data]
            }, "delta" === mE.type ? {
              id: TX.ReferenceBlock,
              data: new oX(EE.lastWrittenMsTimestamp - XE)
            } : null, mE.additions ? {
              id: TX.BlockAdditions,
              data: [{
                id: TX.BlockMore,
                data: [{
                  id: TX.BlockAddID,
                  data: 1
                }, {
                  id: TX.BlockAdditional,
                  data: mE.additions
                }]
              }]
            } : null, CE > 0 ? {
              id: TX.BlockDuration,
              data: CE
            } : null]
          };
          this.ebmlWriter.writeEBML(uE)
        } else {
          qE.setUint8(3, Number("key" === mE.type) << 7);
          const EE = {
            id: TX.SimpleBlock,
            data: [DE, mE.data]
          };
          this.ebmlWriter.writeEBML(EE)
        }
        this.startTimestamp = Math.min(this.startTimestamp, XE), this.endTimestamp = Math.max(this.endTimestamp, XE + CE), EE.lastWrittenMsTimestamp = XE, this.trackDatasInCurrentCluster.has(EE) || this.trackDatasInCurrentCluster.set(EE, {
          firstMsTimestamp: XE
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, XE)
      }
      createNewCluster(EE) {
        EE = Math.max(0, EE), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: TX.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: TX.Timestamp,
            data: EE
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = EE, this.currentClusterMaxMsTimestamp = EE, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, UE.R)(this.currentCluster), !this.format._options.appendOnly) {
          const EE = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            mE = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(EE, 5), this.writer.seek(mE)
        }
        if (this.format._options.onCluster) {
          (0, UE.R)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: EE,
            start: mE
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(EE, mE, this.currentClusterStartMsTimestamp / 1e3)
        }
        const EE = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          mE = new Map;
        for (const [uE, {
            firstMsTimestamp: OE
          }] of this.trackDatasInCurrentCluster) mE.has(OE) || mE.set(OE, []), mE.get(OE).push(uE);
        const XE = [...mE.entries()].sort(((EE, mE) => EE[0] - mE[0]));
        for (const [uE, OE] of XE)(0, UE.R)(this.cues), this.cues.data.push({
          id: TX.CuePoint,
          data: [{
            id: TX.CueTime,
            data: Math.max(0, uE)
          }, ...OE.map((mE => ({
            id: TX.CueTrackPositions,
            data: [{
              id: TX.CueTrack,
              data: mE.track.id
            }, {
              id: TX.CueClusterPosition,
              data: EE
            }]
          })))]
        })
      }
      async onTrackClose(EE) {
        const mE = await this.mutex.acquire(),
          XE = this.trackDatas.find((mE => mE.track === EE));
        XE && (XE.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), mE()
      }
      async finalize() {
        const EE = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const mE of this.trackDatas) mE.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, UE.R)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const EE = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(EE, 6);
          const mE = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new PX(mE), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, UE.R)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        EE()
      }
    }
    const SX = new Uint32Array(256);
    for (let wX = 0; wX < 256; wX++) {
      let EE = wX << 24;
      for (let mE = 0; mE < 8; mE++) EE = 2147483648 & EE ? EE << 1 ^ 79764919 : EE << 1;
      SX[wX] = EE >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const iX = new Uint32Array(256);
    for (let wX = 0; wX < 256; wX++) {
      let EE = wX << 24;
      for (let mE = 0; mE < 8; mE++) EE = 2147483648 & EE ? EE << 1 ^ 79764919 : EE << 1;
      iX[wX] = EE >>> 0 & 4294967295
    }
    const sX = EE => {
        let mE = 4294967295;
        for (let XE = 0; XE < EE.length; XE++) {
          const uE = EE[XE];
          mE = (mE << 8 ^ iX[mE >>> 24 ^ uE]) >>> 0
        }
        return mE
      },
      RX = new Uint8Array(16);
    {
      const EE = (0, UE.qd)(RX);
      RX[0] = 0, EE.setUint16(1, 45069, !1), EE.setUint16(3, 1, !1), RX[5] = 193, RX[6] = 0, RX[7] = 0, EE.setUint16(8, 1, !1), EE.setUint16(10, 61440, !1), EE.setUint32(12, sX(RX.subarray(0, 12)), !1)
    }
    var BX;
    XE(42558);
    ! function(EE) {
      EE[EE.PCM = 1] = "PCM", EE[EE.IEEE_FLOAT = 3] = "IEEE_FLOAT", EE[EE.ALAW = 6] = "ALAW", EE[EE.MULAW = 7] = "MULAW", EE[EE.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(BX || (BX = {}));
    XE(42562), XE(42575), XE(42467);
    class fX {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((EE => OE.r.includes(EE)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((EE => OE.b.includes(EE)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((EE => OE.o.includes(EE)))
      }
      _codecUnsupportedHint(EE) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class KX extends fX {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!EE || "object" !== typeof EE) throw new TypeError("options must be an object.");
        if (void 0 !== EE.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(EE.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== EE.minimumFragmentDuration && (!(0, UE.Yb)(EE.minimumFragmentDuration) || EE.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== EE.onFtyp && "function" !== typeof EE.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== EE.onMoov && "function" !== typeof EE.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== EE.onMdat && "function" !== typeof EE.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== EE.onMoof && "function" !== typeof EE.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== EE.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(EE.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = EE
      }
      getSupportedTrackCounts() {
        const EE = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: EE
          },
          audio: {
            min: 0,
            max: EE
          },
          subtitle: {
            min: 0,
            max: EE
          },
          total: {
            min: 0,
            max: EE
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
      _createMuxer(EE) {
        return new eX(EE, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class gX extends KX {
      constructor(EE) {
        super(EE)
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
        return [...OE.r, ...OE.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...OE.o]
      }
      _codecUnsupportedHint(EE) {
        return (new xX).getSupportedCodecs().includes(EE) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class WX extends KX {
      constructor(EE) {
        super(EE)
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
        return [...OE.r, ...OE.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...OE.o]
      }
    }
    class xX extends KX {
      constructor(EE) {
        super(EE)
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
        return [...OE.r, ...OE.b]
      }
      _codecUnsupportedHint(EE) {
        return (new gX).getSupportedCodecs().includes(EE) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class NX extends fX {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!EE || "object" !== typeof EE) throw new TypeError("options must be an object.");
        if (void 0 !== EE.appendOnly && "boolean" !== typeof EE.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== EE.minimumClusterDuration && (!(0, UE.Yb)(EE.minimumClusterDuration) || EE.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== EE.onEbmlHeader && "function" !== typeof EE.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== EE.onSegmentHeader && "function" !== typeof EE.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== EE.onCluster && "function" !== typeof EE.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = EE
      }
      _createMuxer(EE) {
        return new QX(EE, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const EE = 127;
        return {
          video: {
            min: 0,
            max: EE
          },
          audio: {
            min: 0,
            max: EE
          },
          subtitle: {
            min: 0,
            max: EE
          },
          total: {
            min: 0,
            max: EE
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
        return [...OE.r, ...OE.h, ...OE.k.filter((EE => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(EE))), ...OE.o]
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
    class FX extends NX {
      constructor(EE) {
        super(EE)
      }
      getSupportedCodecs() {
        return [...OE.r.filter((EE => ["vp8", "vp9", "av1"].includes(EE))), ...OE.b.filter((EE => ["opus", "vorbis"].includes(EE))), ...OE.o]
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
      _codecUnsupportedHint(EE) {
        return (new NX).getSupportedCodecs().includes(EE) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42467: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => JE
    });
    var uE = XE(42473),
      OE = XE(42477),
      pE = XE(42482),
      lE = XE(42575),
      UE = XE(42544),
      DE = XE(42536),
      qE = XE(42517),
      CE = XE(42558),
      IE = XE(42501);
    const cE = ["video", "audio", "subtitle"];
    class LE {
      constructor(EE, mE, XE, uE, OE) {
        this.id = EE, this.output = mE, this.type = XE, this.source = uE, this.metadata = OE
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
      canBePairedWith(EE) {
        if (!(EE instanceof LE)) throw new TypeError("other must be an OutputTrack.");
        if (this === EE) return !1;
        const mE = (0, uE.md)(this.metadata.group),
          XE = (0, uE.md)(EE.metadata.group);
        for (const uE of mE) {
          if (this.type !== EE.type && XE.some((EE => uE === EE))) return !0;
          if (XE.some((EE => uE._pairedGroups.has(EE)))) return !0
        }
        return !1
      }
    }
    class ME extends LE {
      constructor(EE, mE, XE, uE) {
        super(EE, mE, "video", XE, uE)
      }
    }
    class eE extends LE {
      constructor(EE, mE, XE, uE) {
        super(EE, mE, "audio", XE, uE)
      }
    }
    class AE extends LE {
      constructor(EE, mE, XE, uE) {
        super(EE, mE, "subtitle", XE, uE)
      }
    }
    class PE {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(EE) {
        if (!(EE instanceof PE)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === EE) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(EE), EE._pairedGroups.add(this)
      }
    }
    const oE = EE => {
      if (!EE || "object" !== typeof EE) throw new TypeError("metadata must be an object.");
      if (void 0 !== EE.languageCode && !(0, uE.Sb)(EE.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== EE.name && "string" !== typeof EE.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== EE.disposition && (0, OE.p)(EE.disposition), void 0 !== EE.maximumPacketCount && (!Number.isInteger(EE.maximumPacketCount) || EE.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== EE.bitrate && (!Number.isFinite(EE.bitrate) || EE.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== EE.averageBitrate && (!Number.isFinite(EE.averageBitrate) || EE.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== EE.group && !(EE.group instanceof PE) && (!Array.isArray(EE.group) || EE.group.some((EE => !(EE instanceof PE))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class JE extends uE.l {
      get target() {
        const EE = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(EE);
        const mE = this._getRootTarget();
        if ((0, uE.ac)(mE)) throw new TypeError(EE);
        return mE
      }
      constructor(EE) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new PE, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new uE.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !EE || "object" !== typeof EE) throw new TypeError("options must be an object.");
        if (!(EE.format instanceof pE.i)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(EE.target instanceof UE.l || EE.target instanceof UE.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (EE.target instanceof UE.l && this._rememberTarget(EE.target), void 0 !== EE.initTarget && !(EE.initTarget instanceof UE.l) && "function" !== typeof EE.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== EE.onFinalize && "function" !== typeof EE.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = EE.format, this.gI = EE.target, this._onFinalize = EE.onFinalize ?? null, this._initTarget = EE.initTarget ?? null, this._initTarget instanceof UE.l && this._rememberTarget(this._initTarget), this._muxer = EE.format._createMuxer(this)
      }
      _getTargetValidated(EE) {
        (0, uE.R)(this.gI instanceof UE.h);
        const mE = this.gI.getTarget(EE),
          XE = EE => {
            if (!(EE instanceof UE.l)) throw new TypeError("getTarget must return a Target.");
            return EE
          };
        return (0, uE.ac)(mE) ? mE.then(XE) : XE(mE)
      }
      async _getTarget(EE) {
        (0, uE.R)(this.gI instanceof UE.h);
        const mE = await this._getTargetValidated(EE);
        return this._emit("target", {
          target: mE,
          request: EE,
          isRoot: EE.isRoot
        }), "canceled" === this.state ? await mE._close() : this._rememberTarget(mE), mE
      }
      _rememberTarget(EE) {
        this._unfinalizedTargets.add(EE), EE.on("finalized", (() => this._unfinalizedTargets.delete(EE)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, uE.R)(null !== this._initTarget), this._initTarget instanceof UE.l) return this._initTarget;
        const EE = await this._initTarget();
        return "canceled" === this.state ? await EE._close() : this._rememberTarget(EE), EE
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.gI instanceof UE.l) return this._emit("target", {
          target: this.gI,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.gI, this.gI;
        const EE = {
            path: this.gI.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          mE = this._getTargetValidated(EE),
          XE = mE => ("canceled" === this.state ? mE._close() : this._rememberTarget(mE), this._emit("target", {
            target: mE,
            request: EE,
            isRoot: !0
          }), this._rootTarget = mE, mE);
        return (0, uE.ac)(mE) ? this._rootTargetPromise = mE.then(XE) : XE(mE)
      }
      _getRootWriter(EE) {
        return this._rootWriterPromise ??= (async () => {
          const mE = await this._getRootTarget(),
            XE = new DE.c(mE, "boolean" === typeof EE ? EE : EE(mE));
          return XE.start(), XE
        })()
      }
      addVideoTrack(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(EE instanceof lE.n)) throw new TypeError("source must be a VideoSource.");
        if (oE(mE), void 0 !== mE.rotation && ![0, 90, 180, 270].includes(mE.rotation)) throw new TypeError(`Invalid video rotation: ${mE.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== mE.flip && "boolean" !== typeof mE.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== mE.transformationMatrix && (!Array.isArray(mE.transformationMatrix) || 9 !== mE.transformationMatrix.length || !mE.transformationMatrix.every((EE => Number.isFinite(EE))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== mE.frameRate && (!Number.isFinite(mE.frameRate) || mE.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${mE.frameRate}. Must be a positive number.`);
        if (void 0 !== mE.hasOnlyKeyPackets && "boolean" !== typeof mE.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== mE.canBeTransparent && "boolean" !== typeof mE.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== mE.decoderConfig && (0, IE.V)({
            decoderConfig: mE.decoderConfig
          }, EE._codec), void 0 !== mE.primingPacket) {
          if (!(mE.primingPacket instanceof CE.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === mE.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const XE = {
          ...mE
        };
        return XE.group ??= this.defaultTrackGroup, this._addTrack(new ME(this.tracks.length + 1, this, EE, XE))
      }
      addAudioTrack(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(EE instanceof lE.b)) throw new TypeError("source must be an AudioSource.");
        if (oE(mE), void 0 !== mE.decoderConfig && (0, IE.N)({
            decoderConfig: mE.decoderConfig
          }, EE._codec), void 0 !== mE.primingPacket) {
          if (!(mE.primingPacket instanceof CE.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === mE.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const XE = {
          ...mE
        };
        return XE.group ??= this.defaultTrackGroup, this._addTrack(new eE(this.tracks.length + 1, this, EE, XE))
      }
      addSubtitleTrack(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(EE instanceof lE.m)) throw new TypeError("source must be a SubtitleSource.");
        oE(mE);
        const XE = {
          ...mE
        };
        return XE.group ??= this.defaultTrackGroup, this._addTrack(new AE(this.tracks.length + 1, this, EE, XE))
      }
      setMetadataTags(EE) {
        if ((0, OE.o)(EE), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = EE
      }
      _addTrack(EE) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (EE.source._connectedTrack) throw new Error("Source is already used for a track.");
        const mE = this.format.getSupportedTrackCounts(),
          XE = this.tracks.reduce(((mE, XE) => mE + (XE.type === EE.type ? 1 : 0)), 0),
          uE = mE[EE.type].max;
        if (XE === uE) throw new Error(0 === uE ? `${this.format._name} does not support ${EE.type} tracks.` : `${this.format._name} does not support more than ${uE} ${EE.type} track` + (1 === uE ? "" : "s") + ".");
        const OE = mE.total.max;
        if (this.tracks.length === OE) throw new Error(`${this.format._name} does not support more than ${OE} tracks` + (1 === OE ? "" : "s") + " in total.");
        if (EE.isVideoTrack()) {
          const mE = this.format.getSupportedVideoCodecs();
          if (0 === mE.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(EE.source._codec));
          if (!mE.includes(EE.source._codec)) throw new Error(`Codec '${EE.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${mE.map((EE=>`'${EE}'`)).join(", ")}.` + this.format._codecUnsupportedHint(EE.source._codec))
        } else if (EE.isAudioTrack()) {
          const mE = this.format.getSupportedAudioCodecs();
          if (0 === mE.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(EE.source._codec));
          if (!mE.includes(EE.source._codec)) throw new Error(`Codec '${EE.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${mE.map((EE=>`'${EE}'`)).join(", ")}.` + this.format._codecUnsupportedHint(EE.source._codec))
        } else if (EE.isSubtitleTrack()) {
          const mE = this.format.getSupportedSubtitleCodecs();
          if (0 === mE.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(EE.source._codec));
          if (!mE.includes(EE.source._codec)) throw new Error(`Codec '${EE.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${mE.map((EE=>`'${EE}'`)).join(", ")}.` + this.format._codecUnsupportedHint(EE.source._codec))
        }
        return this.tracks.push(EE), EE.source._connectedTrack = EE, EE
      }
      hasEnoughTracks() {
        const EE = this.format.getSupportedTrackCounts();
        for (const XE of cE) {
          if (this.tracks.reduce(((EE, mE) => EE + (mE.type === XE ? 1 : 0)), 0) < EE[XE].min) return !1
        }
        const mE = EE.total.min;
        return !(this.tracks.length < mE)
      }
      async start() {
        const EE = this.format.getSupportedTrackCounts();
        for (const XE of cE) {
          const mE = this.tracks.reduce(((EE, mE) => EE + (mE.type === XE ? 1 : 0)), 0),
            uE = EE[XE].min;
          if (mE < uE) throw new Error(uE === EE[XE].max ? `${this.format._name} requires exactly ${uE} ${XE} track${1===uE?"":"s"}.` : `${this.format._name} requires at least ${uE} ${XE} track${1===uE?"":"s"}.`)
        }
        const mE = EE.total.min;
        if (this.tracks.length < mE) throw new Error(mE === EE.total.max ? `${this.format._name} requires exactly ${mE} track` + (1 === mE ? "" : "s") + "." : `${this.format._name} requires at least ${mE} track` + (1 === mE ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (qE.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const EE = this._mutex.acquire();
          try {
            await this._muxer.start();
            const EE = this.tracks.map((EE => EE.source._start()));
            await Promise.all(EE)
          } finally {
            (await EE)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const EE = await this._mutex.acquire();
          try {
            const EE = this.tracks.map((EE => EE.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(EE), await Promise.all([...this._unfinalizedTargets].map((EE => EE._close()))), this._unfinalizedTargets.clear()
          } finally {
            EE()
          }
        })() : void("finalized" === this.state && qE.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (qE.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const EE = await this._mutex.acquire();
          try {
            const EE = this.tracks.map((EE => EE.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(EE), await this._muxer.finalize(), this._rootWriterPromise) {
              const EE = await this._rootWriterPromise;
              EE.finalized || (await EE.flush(), await EE.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (mE) {
            throw this.state = "canceled", mE
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((EE => EE._close().catch((() => {}))))), this._unfinalizedTargets.clear(), EE()
          }
        })()
      }
    }
  },
  42558: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => OE
    });
    var uE = XE(42473);
    const OE = new Uint8Array(0);
    class pE {
      constructor(EE, mE, XE, uE) {
        let pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          lE = arguments.length > 5 ? arguments[5] : void 0,
          UE = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = EE, this.type = mE, this.timestamp = XE, this.duration = uE, this.sequenceNumber = pE, EE === OE && void 0 === lE) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === lE && (lE = EE.byteLength), !(EE instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== mE && "delta" !== mE) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(XE)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(uE) || uE < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(pE)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(lE) || lE < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== UE && ("object" !== typeof UE || !UE)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== UE?.alpha && !(UE.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== UE?.alphaByteLength && (!Number.isInteger(UE.alphaByteLength) || UE.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = lE, this.sideData = UE ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === OE
      }
      get microsecondTimestamp() {
        return Math.trunc(uE.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(uE.w * this.duration)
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
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: EE,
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
      static fromEncodedChunk(EE, mE) {
        if (!(EE instanceof EncodedVideoChunk || EE instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const XE = new Uint8Array(EE.byteLength);
        return EE.copyTo(XE), new pE(XE, EE.type, EE.timestamp / 1e6, (EE.duration ?? 0) / 1e6, void 0, void 0, mE)
      }
      clone(EE) {
        if (void 0 !== EE && ("object" !== typeof EE || null === EE)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== EE?.data && !(EE.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== EE?.type && "key" !== EE.type && "delta" !== EE.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== EE?.timestamp && !Number.isFinite(EE.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== EE?.duration && !Number.isFinite(EE.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== EE?.sequenceNumber && !Number.isFinite(EE.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== EE?.sideData && ("object" !== typeof EE.sideData || null === EE.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new pE(EE?.data ?? this.data, EE?.type ?? this.type, EE?.timestamp ?? this.timestamp, EE?.duration ?? this.duration, EE?.sequenceNumber ?? this.sequenceNumber, this.byteLength, EE?.sideData ?? this.sideData)
      }
    }
  },
  42569: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => RE,
      g: () => LE,
      h: () => FE,
      i: () => xE,
      k: () => yE
    });
    var uE = XE(42473),
      OE = XE(42517),
      pE = function(EE, mE, XE) {
        if (null !== mE && void 0 !== mE) {
          if ("object" !== typeof mE && "function" !== typeof mE) throw new TypeError("Object expected.");
          var uE, OE;
          if (XE) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            uE = mE[Symbol.asyncDispose]
          }
          if (void 0 === uE) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            uE = mE[Symbol.dispose], XE && (OE = uE)
          }
          if ("function" !== typeof uE) throw new TypeError("Object not disposable.");
          OE && (uE = function() {
            try {
              OE.call(this)
            } catch (EE) {
              return Promise.reject(EE)
            }
          }), EE.stack.push({
            value: mE,
            dispose: uE,
            async: XE
          })
        } else XE && EE.stack.push({
          async: !0
        });
        return mE
      },
      lE = function(EE) {
        return function(mE) {
          function XE(XE) {
            mE.error = mE.hasError ? new EE(XE, mE.error, "An error was suppressed during disposal.") : XE, mE.hasError = !0
          }
          var uE, OE = 0;
          return function EE() {
            for (; uE = mE.stack.pop();) try {
              if (!uE.async && 1 === OE) return OE = 0, mE.stack.push(uE), Promise.resolve().then(EE);
              if (uE.dispose) {
                var pE = uE.dispose.call(uE.value);
                if (uE.async) return OE |= 2, Promise.resolve(pE).then(EE, (function(mE) {
                  return XE(mE), EE()
                }))
              } else OE |= 1
            } catch (lE) {
              XE(lE)
            }
            if (1 === OE) return mE.hasError ? Promise.reject(mE.error) : Promise.resolve();
            if (mE.hasError) throw mE.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(EE, mE, XE) {
        var uE = new Error(XE);
        return uE.name = "SuppressedError", uE.error = EE, uE.suppressed = mE, uE
      });
    (0, uE.Cc)();
    let UE = -1 / 0,
      DE = -1 / 0,
      qE = null;
    "undefined" !== typeof FinalizationRegistry && (qE = new FinalizationRegistry((EE => {
      const mE = performance.now();
      "video" === EE.type ? (mE - UE >= 1e3 && (OE.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), UE = mE), "undefined" !== typeof VideoFrame && EE.data instanceof VideoFrame && EE.data.close()) : (mE - DE >= 1e3 && (OE.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), DE = mE), "undefined" !== typeof AudioData && EE.data instanceof AudioData && EE.data.close())
    })));
    class CE {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const IE = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      cE = new Set(IE);
    class LE {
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
        return Math.trunc(uE.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(uE.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(EE, mE) {
        if (this._closed = !1, EE instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && EE instanceof SharedArrayBuffer || ArrayBuffer.isView(EE)) {
          if (!mE || "object" !== typeof mE) throw new TypeError("init must be an object.");
          if (void 0 === mE.format || !cE.has(mE.format)) throw new TypeError("init.format must be one of: " + IE.join(", "));
          if (!Number.isInteger(mE.codedWidth) || mE.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(mE.codedHeight) || mE.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== mE.rotation && ![0, 90, 180, 270].includes(mE.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mE.flip && "boolean" !== typeof mE.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(mE.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== mE.duration && (!Number.isFinite(mE.duration) || mE.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== mE.layout) {
            if (!Array.isArray(mE.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const EE of mE.layout) {
              if (!EE || "object" !== typeof EE || Array.isArray(EE)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(EE.offset) || EE.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(EE.stride) || EE.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== mE.visibleRect && (0, uE.xd)(mE.visibleRect, "init.visibleRect"), void 0 !== mE.displayWidth && (!Number.isInteger(mE.displayWidth) || mE.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== mE.displayHeight && (!Number.isInteger(mE.displayHeight) || mE.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== mE.displayWidth !== (void 0 !== mE.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = mE.format, this.rotation = mE.rotation ?? 0, this.flip = mE.flip ?? !1, this.timestamp = mE.timestamp, this.duration = mE.duration ?? 0;
          const XE = mE.layout ?? HE(mE.format, mE.codedWidth, mE.codedHeight);
          let OE = mE.colorSpace ?? null;
          null === OE && (OE = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: mE.visibleRect?.left ?? 0,
            top: mE.visibleRect?.top ?? 0,
            width: mE.visibleRect?.width ?? mE.codedWidth,
            height: mE.visibleRect?.height ?? mE.codedHeight
          }, void 0 !== mE.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? mE.displayWidth : mE.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? mE.displayHeight : mE.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = mE._doNotCopy ? (0, uE.rd)(EE) : (0, uE.rd)(EE).slice(), this._layout = XE, this.colorSpace = new oE(OE)
        } else if ("undefined" !== typeof VideoFrame && EE instanceof VideoFrame) {
          if (void 0 !== mE?.rotation && ![0, 90, 180, 270].includes(mE.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mE?.flip && "boolean" !== typeof mE.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== mE?.timestamp && !Number.isFinite(mE?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== mE?.duration && (!Number.isFinite(mE.duration) || mE.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== mE?.visibleRect && (0, uE.xd)(mE.visibleRect, "init.visibleRect"), this._data = EE, this._layout = null, this.format = EE.format, this.visibleRect = {
            left: EE.visibleRect?.x ?? 0,
            top: EE.visibleRect?.y ?? 0,
            width: EE.visibleRect?.width ?? EE.codedWidth,
            height: EE.visibleRect?.height ?? EE.codedHeight
          }, this.rotation = mE?.rotation ?? 0, this.flip = mE?.flip ?? !1, this.squarePixelWidth = EE.displayWidth, this.squarePixelHeight = EE.displayHeight, this.timestamp = mE?.timestamp ?? EE.timestamp / 1e6, this.duration = mE?.duration ?? (EE.duration ?? 0) / 1e6, this.colorSpace = new oE(EE.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && EE instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && EE instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && EE instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && EE instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && EE instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && EE instanceof OffscreenCanvas) {
          if (!mE || "object" !== typeof mE) throw new TypeError("init must be an object.");
          if (void 0 !== mE.rotation && ![0, 90, 180, 270].includes(mE.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mE.flip && "boolean" !== typeof mE.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(mE.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== mE.duration && (!Number.isFinite(mE.duration) || mE.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== mE.visibleRect && (0, uE.xd)(mE.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new LE(new VideoFrame(EE, {
            timestamp: Math.trunc(mE.timestamp * uE.w),
            duration: Math.trunc((mE.duration ?? 0) * uE.w) || void 0,
            visibleRect: mE.visibleRect && {
              x: mE.visibleRect.left,
              y: mE.visibleRect.top,
              width: mE.visibleRect.width,
              height: mE.visibleRect.height
            }
          }), mE);
          let XE = 0,
            OE = 0;
          if ("naturalWidth" in EE ? (XE = EE.naturalWidth, OE = EE.naturalHeight) : "videoWidth" in EE ? (XE = EE.videoWidth, OE = EE.videoHeight) : "width" in EE && (XE = Number(EE.width), OE = Number(EE.height)), !XE || !OE) throw new TypeError("Could not determine dimensions.");
          const pE = mE.visibleRect ?? {
              left: 0,
              top: 0,
              width: XE,
              height: OE
            },
            lE = new OffscreenCanvas(pE.width, pE.height),
            UE = lE.getContext("2d", {
              alpha: (0, uE.Pb)(),
              willReadFrequently: !0
            });
          if (!UE) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          UE.drawImage(EE, -pE.left, -pE.top), this._data = lE, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: pE.width,
            height: pE.height
          }, this.squarePixelWidth = pE.width, this.squarePixelHeight = pE.height, this.rotation = mE.rotation ?? 0, this.flip = mE.flip ?? !1, this.timestamp = mE.timestamp, this.duration = mE.duration ?? 0, this.colorSpace = new oE({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(EE instanceof CE)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!mE || "object" !== typeof mE) throw new TypeError("init must be an object.");
          if (void 0 !== mE.rotation && ![0, 90, 180, 270].includes(mE.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mE.flip && "boolean" !== typeof mE.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(mE.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== mE.duration && (!Number.isFinite(mE.duration) || mE.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = EE, EE._referenceCount++, this.format = EE.getFormat(), null !== this.format && !IE.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: EE.getCodedWidth(),
              height: EE.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = EE.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = EE.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = mE.rotation ?? 0, this.flip = mE.flip ?? !1, this.timestamp = mE.timestamp, this.duration = mE.duration ?? 0, this.colorSpace = EE.getColorSpace()
        }
        this.encodeOptions = mE?.encodeOptions ?? {}, this.pixelAspectRatio = (0, uE.fd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), qE?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, uE.R)(null !== this._data), this._data instanceof CE ? new LE(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : JE(this._data) ? new LE(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, uE.R)(this._layout), new LE(this._data, {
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
        })) : new LE(this._data, {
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
        this._closed || (qE?.unregister(this), this._data instanceof CE ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : JE(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (bE(EE), this._closed) throw new Error("VideoSample is closed.");
        if (null == (EE.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (JE(this._data)) return this._data.allocationSize(EE);
        return jE(this, EE).allocationSize
      }
      async copyTo(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, uE.Jb)(EE)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (bE(mE), this._closed) throw new Error("VideoSample is closed.");
        if (null == (mE.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, uE.R)(null !== this._data), JE(this._data)) return this._data.copyTo(EE, mE);
        if (mE.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(mE.format)) {
          if (!(this._data instanceof CE)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const XE = this.toVideoFrame(),
              uE = await XE.copyTo(EE, mE);
            return XE.close(), uE
          } {
            const XE = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const uE = pE(XE, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, mE.colorSpace ?? "srgb"), !1);
              if (!(uE instanceof LE)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(uE.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${uE.format}' instead.`);
              return await uE.copyTo(EE, mE)
            } catch (cE) {
              XE.error = cE, XE.hasError = !0
            } finally {
              lE(XE)
            }
          }
        }
        const XE = jE(this, mE);
        (0, uE.R)(this.format);
        const OE = (0, uE.rd)(EE);
        if (OE.byteLength < XE.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${XE.allocationSize}, Available: ${OE.byteLength}`);
        const UE = hE(this.format);
        let DE;
        if (this._data instanceof CE) {
          let EE = this._data.getDataPlanes();
          if ((0, uE.ac)(EE) && (EE = await EE), !Array.isArray(EE) || EE.some((EE => !(EE.data instanceof Uint8Array) || !Number.isInteger(EE.stride) || EE.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          DE = EE
        } else if (this._data instanceof Uint8Array)(0, uE.R)(this._layout), (0, uE.R)(this._layout.length === UE.length), DE = this._layout.map(((EE, mE) => {
          const XE = Math.ceil(this.codedHeight / UE[mE].heightDivisor);
          return {
            data: this._data.subarray(EE.offset, EE.offset + EE.stride * XE),
            stride: EE.stride
          }
        }));
        else {
          const EE = this._data.getContext("2d");
          (0, uE.R)(EE);
          const mE = EE.getImageData(0, 0, this.codedWidth, this.codedHeight);
          DE = [{
            data: (0, uE.rd)(mE.data),
            stride: 4 * this.codedWidth
          }]
        }
        const qE = [],
          IE = UE.length;
        for (let uE = 0; uE < IE; uE++) {
          const EE = XE.computedLayouts[uE],
            mE = DE[uE].stride,
            pE = DE[uE].data;
          let lE = EE.sourceTop * mE;
          lE += EE.sourceLeftBytes;
          let UE = EE.destinationOffset;
          const CE = EE.sourceWidthBytes,
            IE = {
              offset: UE,
              stride: EE.destinationStride
            };
          for (let XE = 0; XE < EE.sourceHeight; XE++) {
            if (lE + CE > pE.byteLength) throw new Error("Source buffer OOB read.");
            if (UE + CE > OE.byteLength) throw new Error("Destination buffer OOB write.");
            const XE = pE.subarray(lE, lE + CE);
            OE.set(XE, UE), lE += mE, UE += EE.destinationStride
          }
          qE.push(IE)
        }
        if (void 0 !== mE.format) {
          const EE = this.format.startsWith("RGB") !== mE.format.startsWith("RGB"),
            uE = this.format.includes("X") && mE.format.includes("A");
          if (EE || uE)
            for (let mE = 0; mE < XE.allocationSize; mE += 4) {
              if (EE) {
                const EE = OE[mE],
                  XE = OE[mE + 2];
                OE[mE] = XE, OE[mE + 2] = EE
              }
              uE && (OE[mE + 3] = 255)
            }
        }
        return qE
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, uE.R)(null !== this._data), this._data instanceof CE) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const EE = this._data.getDataPlanes();
          if ((0, uE.ac)(EE)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const mE = EE.reduce(((EE, mE) => EE + mE.data.byteLength), 0),
            XE = new Uint8Array(mE);
          let OE = 0;
          const pE = [];
          for (const uE of EE) XE.set(uE.data, OE), pE.push(OE), OE += uE.data.byteLength;
          return new VideoFrame(XE, {
            format: this.format,
            layout: EE.map(((EE, mE) => ({
              offset: pE[mE],
              stride: EE.stride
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
        return JE(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, uE.R)(this._layout), new VideoFrame(this._data, {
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
      draw(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        let qE = 0,
          CE = 0,
          IE = this.displayWidth,
          cE = this.displayHeight,
          LE = 0,
          ME = 0,
          eE = this.displayWidth,
          AE = this.displayHeight;
        if (void 0 !== pE ? (qE = mE, CE = XE, IE = uE, cE = OE, LE = pE, ME = lE, void 0 !== UE ? (eE = UE, AE = DE) : (eE = IE, AE = cE)) : (LE = mE, ME = XE, void 0 !== uE && (eE = uE, AE = OE)), !("undefined" !== typeof CanvasRenderingContext2D && EE instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && EE instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(qE)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(CE)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(IE) || IE < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(cE) || cE < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(LE)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(ME)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(eE) || eE < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(AE) || AE < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: qE,
          sy: CE,
          sWidth: IE,
          sHeight: cE
        } = this._unmapSourceRegion(qE, CE, IE, cE, this.rotation, this.flip));
        const PE = this.toCanvasImageSource();
        EE.save();
        const oE = LE + eE / 2,
          JE = ME + AE / 2;
        EE.translate(oE, JE), this.flip && EE.scale(-1, 1), EE.rotate(this.rotation * Math.PI / 180);
        const TE = this.rotation % 180 === 0 ? 1 : eE / AE;
        EE.scale(1 / TE, TE), EE.drawImage(PE, qE, CE, IE, cE, -eE / 2, -AE / 2, eE, AE), EE.restore()
      }
      drawWithFit(EE, mE) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && EE instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && EE instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!mE || "object" !== typeof mE) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(mE.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== mE.rotation && ![0, 90, 180, 270].includes(mE.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== mE.flip && "boolean" !== typeof mE.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== mE.crop && yE(mE.crop, "options.");
        const XE = EE.canvas.width,
          uE = EE.canvas.height,
          OE = mE.rotation ?? this.rotation,
          pE = mE.flip ?? this.flip,
          [lE, UE] = OE % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let DE, qE, CE, IE, cE = mE.crop;
        cE && (cE = TE(cE, lE, UE));
        const {
          sx: LE,
          sy: ME,
          sWidth: eE,
          sHeight: AE
        } = this._unmapSourceRegion(mE.crop?.left ?? 0, mE.crop?.top ?? 0, mE.crop?.width ?? lE, mE.crop?.height ?? UE, OE, pE);
        if ("fill" === mE.fit) DE = 0, qE = 0, CE = XE, IE = uE;
        else {
          const [EE, OE] = mE.crop ? [mE.crop.width, mE.crop.height] : [lE, UE], pE = "contain" === mE.fit ? Math.min(XE / EE, uE / OE) : Math.max(XE / EE, uE / OE);
          CE = EE * pE, IE = OE * pE, DE = (XE - CE) / 2, qE = (uE - IE) / 2
        }
        EE.save();
        const PE = OE % 180 === 0 ? 1 : CE / IE;
        EE.translate(XE / 2, uE / 2), pE && EE.scale(-1, 1), EE.rotate(OE * Math.PI / 180), EE.scale(1 / PE, PE), EE.translate(-XE / 2, -uE / 2), EE.drawImage(this.toCanvasImageSource(), LE, ME, eE, AE, DE, qE, CE, IE), EE.restore()
      }
      _unmapSourceRegion(EE, mE, XE, uE, OE, pE) {
        if (pE) {
          EE = (OE % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - EE - XE
        }
        return 90 === OE ? [EE, mE, XE, uE] = [mE, this.squarePixelHeight - EE - XE, uE, XE] : 180 === OE ? [EE, mE] = [this.squarePixelWidth - EE - XE, this.squarePixelHeight - mE - uE] : 270 === OE && ([EE, mE, XE, uE] = [this.squarePixelWidth - mE - uE, EE, uE, XE]), {
          sx: EE,
          sy: mE,
          sWidth: XE,
          sHeight: uE
        }
      }
      _drawWithFitAndMipmapping(EE, mE, XE) {
        const uE = EE.width,
          OE = EE.height,
          [pE, lE] = XE.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          UE = XE.crop ? XE.crop.width : pE,
          DE = XE.crop ? XE.crop.height : lE;
        let qE = 0;
        2 * uE < UE && 2 * OE < DE && (qE = Math.floor(Math.log2(Math.min(UE / uE, DE / OE))));
        const CE = uE * 2 ** qE,
          IE = OE * 2 ** qE,
          {
            canvas: cE,
            context: LE,
            isNew: ME
          } = qE > 0 ? PE(CE, IE) : {
            canvas: EE,
            context: mE,
            isNew: XE.targetIsFresh
          };
        LE.imageSmoothingQuality = "high", XE.fillBlack ? (LE.fillStyle = "black", LE.fillRect(0, 0, CE, IE)) : ME || LE.clearRect(0, 0, CE, IE), this.drawWithFit(LE, {
          fit: XE.fit,
          rotation: XE.rotation,
          flip: XE.flip,
          crop: XE.crop
        }), LE.globalCompositeOperation = "copy";
        for (let eE = qE; eE > 1; eE--) {
          const EE = uE * 2 ** eE,
            mE = OE * 2 ** eE;
          LE.drawImage(cE, 0, 0, EE, mE, 0, 0, EE / 2, mE / 2)
        }
        LE.globalCompositeOperation = "source-over", qE > 0 && (mE.imageSmoothingQuality = "high", mE.globalCompositeOperation = "copy", mE.drawImage(cE, 0, 0, 2 * uE, 2 * OE, 0, 0, uE, OE), mE.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, uE.R)(null !== this._data), this._data instanceof CE || this._data instanceof Uint8Array) {
          const EE = this.toVideoFrame();
          return queueMicrotask((() => EE.close())), EE
        }
        return this._data
      }
      async transform(EE) {
        if (!EE || "object" !== typeof EE) throw new TypeError("options must be an object.");
        if (void 0 !== EE.width && (!Number.isInteger(EE.width) || EE.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== EE.height && (!Number.isInteger(EE.height) || EE.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== EE.roundDimensionsTo && (!Number.isInteger(EE.roundDimensionsTo) || EE.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== EE.fit && !["fill", "contain", "cover"].includes(EE.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== EE.width && void 0 !== EE.height && void 0 === EE.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== EE.rotate && ![0, 90, 180, 270].includes(EE.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== EE.flip && "boolean" !== typeof EE.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== EE.crop && yE(EE.crop, "options."), void 0 !== EE.alpha && !["keep", "discard"].includes(EE.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: mE,
          flip: XE
        } = (0, uE.nb)(this.rotation, this.flip, EE.rotate ?? 0, EE.flip ?? !1), [OE, pE] = mE % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let lE = EE.crop;
        lE && (lE = TE(lE, OE, pE));
        const UE = lE ? lE.width : OE,
          DE = lE ? lE.height : pE,
          qE = UE / DE;
        let CE, IE;
        void 0 !== EE.width && void 0 === EE.height ? (CE = EE.width, IE = CE / qE) : void 0 === EE.width && void 0 !== EE.height ? (IE = EE.height, CE = IE * qE) : void 0 !== EE.width && void 0 !== EE.height ? (CE = EE.width, IE = EE.height) : (CE = UE, IE = DE), CE = (0, uE.Tc)(CE, EE.roundDimensionsTo ?? 1), IE = (0, uE.Tc)(IE, EE.roundDimensionsTo ?? 1);
        const cE = {
          width: CE,
          height: IE,
          fit: EE.fit ?? "fill",
          rotation: mE,
          flip: XE,
          crop: lE ?? {
            left: 0,
            top: 0,
            width: OE,
            height: pE
          },
          alpha: EE.alpha ?? "keep"
        };
        for (const LE of ME) {
          let EE = LE(this, cE);
          if ((0, uE.ac)(EE) && (EE = await EE), null !== EE) return EE
        }
        const {
          canvas: eE,
          context: AE,
          isNew: oE
        } = PE(cE.width, cE.height);
        return this._drawWithFitAndMipmapping(eE, AE, {
          fit: cE.fit,
          rotation: cE.rotation,
          flip: cE.flip,
          crop: cE.crop,
          targetIsFresh: oE,
          fillBlack: "discard" === cE.alpha
        }), new LE(eE, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(EE) {
        if (![0, 90, 180, 270].includes(EE)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = EE
      }
      setFlip(EE) {
        if ("boolean" !== typeof EE) throw new TypeError("newFlip must be a boolean.");
        this.flip = EE
      }
      setTimestamp(EE) {
        if (!Number.isFinite(EE)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = EE
      }
      setDuration(EE) {
        if (!Number.isFinite(EE) || EE < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = EE
      }
      setEncodeOptions(EE) {
        if (!EE || "object" !== typeof EE) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = EE
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const ME = [],
      eE = [];
    let AE = 0;
    const PE = (EE, mE) => {
      for (const uE of eE)
        if (uE.canvas.width === EE && uE.canvas.height === mE) return uE.age = AE++, {
          canvas: uE.canvas,
          context: uE.context,
          isNew: !1
        };
      let XE;
      if ("undefined" !== typeof OffscreenCanvas) XE = new OffscreenCanvas(EE, mE);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        XE = document.createElement("canvas"), XE.width = EE, XE.height = mE
      }
      const OE = XE.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!OE) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return eE.length >= 3 && eE.splice((0, uE.K)(eE, (EE => EE.age)), 1), eE.push({
        canvas: XE,
        context: OE,
        age: AE++
      }), {
        canvas: XE,
        context: OE,
        isNew: !0
      }
    };
    class oE {
      constructor(EE) {
        if (void 0 !== EE) {
          if (!EE || "object" !== typeof EE) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const mE = Object.keys(uE.g);
          if (null != EE.primaries && !mE.includes(EE.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${mE.join(", ")}.`);
          const XE = Object.keys(uE.A);
          if (null != EE.transfer && !XE.includes(EE.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${XE.join(", ")}.`);
          const OE = Object.keys(uE.s);
          if (null != EE.matrix && !OE.includes(EE.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${OE.join(", ")}.`);
          if (null != EE.fullRange && "boolean" !== typeof EE.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = EE?.primaries ?? null, this.transfer = EE?.transfer ?? null, this.matrix = EE?.matrix ?? null, this.fullRange = EE?.fullRange ?? null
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
    const JE = EE => "undefined" !== typeof VideoFrame && EE instanceof VideoFrame,
      TE = (EE, mE, XE) => {
        const OE = Math.min(EE.left, mE),
          pE = Math.min(EE.top, XE),
          lE = Math.min(EE.width, mE - OE),
          UE = Math.min(EE.height, XE - pE);
        return (0, uE.R)(lE >= 0), (0, uE.R)(UE >= 0), {
          left: OE,
          top: pE,
          width: lE,
          height: UE
        }
      },
      yE = (EE, mE) => {
        if (!EE || "object" !== typeof EE) throw new TypeError(mE + "crop, when provided, must be an object.");
        if (!Number.isInteger(EE.left) || EE.left < 0) throw new TypeError(mE + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(EE.top) || EE.top < 0) throw new TypeError(mE + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(EE.width) || EE.width < 0) throw new TypeError(mE + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(EE.height) || EE.height < 0) throw new TypeError(mE + "crop.height must be a non-negative integer.")
      },
      bE = EE => {
        if (!EE || "object" !== typeof EE) throw new TypeError("options must be an object.");
        if (void 0 !== EE.colorSpace && !["display-p3", "srgb"].includes(EE.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== EE.format && "string" !== typeof EE.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== EE.layout) {
          if (!Array.isArray(EE.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const mE of EE.layout) {
            if (!mE || "object" !== typeof mE) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(mE.offset) || mE.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(mE.stride) || mE.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== EE.rect) {
          if (!EE.rect || "object" !== typeof EE.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== EE.rect.x && (!Number.isInteger(EE.rect.x) || EE.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== EE.rect.y && (!Number.isInteger(EE.rect.y) || EE.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== EE.rect.width && (!Number.isInteger(EE.rect.width) || EE.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== EE.rect.height && (!Number.isInteger(EE.rect.height) || EE.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      HE = (EE, mE, XE) => {
        const uE = hE(EE),
          OE = [];
        let pE = 0;
        for (const lE of uE) {
          const EE = Math.ceil(mE / lE.widthDivisor),
            uE = Math.ceil(XE / lE.heightDivisor),
            UE = EE * lE.sampleBytes,
            DE = UE * uE;
          OE.push({
            offset: pE,
            stride: UE
          }), pE += DE
        }
        return OE
      },
      hE = EE => {
        const mE = (EE, mE, XE, uE, OE) => {
          const pE = [{
            sampleBytes: EE,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: mE,
            widthDivisor: XE,
            heightDivisor: uE
          }, {
            sampleBytes: mE,
            widthDivisor: XE,
            heightDivisor: uE
          }];
          return OE && pE.push({
            sampleBytes: EE,
            widthDivisor: 1,
            heightDivisor: 1
          }), pE
        };
        switch (EE) {
          case "I420":
            return mE(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return mE(2, 2, 2, 2, !1);
          case "I420A":
            return mE(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return mE(2, 2, 2, 2, !0);
          case "I422":
            return mE(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return mE(2, 2, 2, 1, !1);
          case "I422A":
            return mE(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return mE(2, 2, 2, 1, !0);
          case "I444":
            return mE(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return mE(2, 2, 1, 1, !1);
          case "I444A":
            return mE(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return mE(2, 2, 1, 1, !0);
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
            (0, uE.N)(EE), (0, uE.R)(!1)
        }
      },
      jE = (EE, mE) => {
        const XE = {
            left: 0,
            top: 0,
            width: EE.codedWidth,
            height: EE.codedHeight
          },
          uE = mE.rect,
          OE = zE(XE, uE, EE.codedWidth, EE.codedHeight, EE.format),
          pE = mE.layout;
        let lE;
        if (mE.format && mE.format !== EE.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(mE.format)) throw new Error("NotSupportedError: Invalid destination format.");
          lE = mE.format
        } else lE = EE.format;
        return SE(OE, lE, pE)
      },
      zE = (EE, mE, XE, uE, OE) => {
        const pE = {
          ...EE
        };
        if (void 0 !== mE) {
          if (0 === mE.width || 0 === mE.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((mE.x || 0) + (mE.width || 0) > XE) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((mE.y || 0) + (mE.height || 0) > uE) throw new TypeError("visibleRect exceeds codedHeight.");
          pE.x = mE.x || 0, pE.y = mE.y || 0, pE.width = mE.width || 0, pE.height = mE.height || 0
        }
        if (!QE(OE, pE)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return pE
      },
      QE = (EE, mE) => {
        if (null === EE) return !0;
        const XE = hE(EE);
        for (let uE = 0; uE < XE.length; uE++) {
          const EE = XE[uE],
            OE = EE.widthDivisor,
            pE = EE.heightDivisor;
          if ((mE.x || 0) % OE !== 0) return !1;
          if ((mE.y || 0) % pE !== 0) return !1
        }
        return !0
      },
      SE = (EE, mE, XE) => {
        const uE = hE(mE),
          OE = uE.length;
        if (void 0 !== XE && XE.length !== OE) throw new TypeError(`Layout must have ${OE} planes.`);
        let pE = 0;
        const lE = [],
          UE = [];
        for (let DE = 0; DE < OE; DE++) {
          const mE = uE[DE],
            OE = mE.sampleBytes,
            qE = mE.widthDivisor,
            CE = mE.heightDivisor,
            IE = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (IE.sourceTop = Math.ceil(Math.trunc(EE.y || 0) / CE), IE.sourceHeight = Math.ceil(Math.trunc(EE.height || 0) / CE), IE.sourceLeftBytes = Math.floor(Math.trunc(EE.x || 0) / qE) * OE, IE.sourceWidthBytes = Math.floor(Math.trunc(EE.width || 0) / qE) * OE, void 0 !== XE) {
            const EE = XE[DE];
            if (EE.stride < IE.sourceWidthBytes) throw new TypeError(`Stride for plane ${DE} is too small.`);
            IE.destinationOffset = EE.offset, IE.destinationStride = EE.stride
          } else IE.destinationOffset = pE, IE.destinationStride = IE.sourceWidthBytes;
          const cE = IE.destinationStride * IE.sourceHeight + IE.destinationOffset;
          if (cE > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          UE.push(cE), pE = Math.max(pE, cE);
          for (let EE = 0; EE < DE; EE++) {
            const mE = lE[EE];
            if (!(UE[DE] <= mE.destinationOffset || UE[EE] <= IE.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          lE.push(IE)
        }
        return {
          allocationSize: pE,
          computedLayouts: lE
        }
      },
      iE = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class sE {
      constructor() {
        this._referenceCount = 0
      }
    }
    class RE {
      get microsecondTimestamp() {
        return Math.trunc(uE.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(uE.w * this.duration)
      }
      constructor(EE) {
        if (this._closed = !1, WE(EE)) {
          if (null === EE.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = EE, this.format = EE.format, this.sampleRate = EE.sampleRate, this.numberOfFrames = EE.numberOfFrames, this.numberOfChannels = EE.numberOfChannels, this.timestamp = EE.timestamp / 1e6, this.duration = EE.numberOfFrames / EE.sampleRate
        } else if (EE instanceof sE) {
          if (this._data = EE, EE._referenceCount++, this.format = EE.getFormat(), !iE.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = EE.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = EE.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = EE.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = EE.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!EE || "object" !== typeof EE) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!iE.has(EE.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(EE.sampleRate) || EE.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(EE.numberOfChannels) || 0 === EE.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(EE?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const mE = EE.data.byteLength / (BE(EE.format) * EE.numberOfChannels);
          if (!Number.isInteger(mE)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let XE;
          if (this.format = EE.format, this.sampleRate = EE.sampleRate, this.numberOfFrames = mE, this.numberOfChannels = EE.numberOfChannels, this.timestamp = EE.timestamp, this.duration = mE / EE.sampleRate, EE.data instanceof ArrayBuffer) XE = new Uint8Array(EE.data);
          else {
            if (!ArrayBuffer.isView(EE.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            XE = new Uint8Array(EE.data.buffer, EE.data.byteOffset, EE.data.byteLength)
          }
          const uE = this.numberOfFrames * this.numberOfChannels * BE(this.format);
          if (XE.byteLength < uE) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = XE
        }
        qE?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(EE) {
        if (!EE || "object" !== typeof EE) throw new TypeError("options must be an object.");
        if (!Number.isInteger(EE.planeIndex) || EE.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== EE.format && !iE.has(EE.format)) throw new TypeError("Invalid format.");
        if (void 0 !== EE.frameOffset && (!Number.isInteger(EE.frameOffset) || EE.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== EE.frameCount && (!Number.isInteger(EE.frameCount) || EE.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const mE = EE.format ?? this.format,
          XE = EE.frameOffset ?? 0;
        if (XE >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const uE = void 0 !== EE.frameCount ? EE.frameCount : this.numberOfFrames - XE;
        if (uE > this.numberOfFrames - XE) throw new RangeError("frameCount out of range");
        const OE = BE(mE),
          pE = fE(mE);
        if (pE && EE.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!pE && 0 !== EE.planeIndex) throw new RangeError("planeIndex out of range");
        return (pE ? uE : uE * this.numberOfChannels) * OE
      }
      copyTo(EE, mE) {
        if (!(0, uE.Jb)(EE)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!mE || "object" !== typeof mE) throw new TypeError("options must be an object.");
        if (!Number.isInteger(mE.planeIndex) || mE.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== mE.format && !iE.has(mE.format)) throw new TypeError("Invalid format.");
        if (void 0 !== mE.frameOffset && (!Number.isInteger(mE.frameOffset) || mE.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== mE.frameCount && (!Number.isInteger(mE.frameCount) || mE.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: XE,
          frameCount: OE,
          frameOffset: pE
        } = mE;
        let {
          planeIndex: lE
        } = mE, UE = this.format;
        const DE = XE ?? this.format;
        if (!DE) throw new Error("Destination format not determined");
        const qE = this.numberOfFrames,
          CE = this.numberOfChannels,
          IE = pE ?? 0;
        if (IE >= qE) throw new RangeError("frameOffset out of range");
        const cE = void 0 !== OE ? OE : qE - IE;
        if (cE > qE - IE) throw new RangeError("frameCount out of range");
        const LE = BE(DE),
          ME = fE(DE);
        if (ME && lE >= CE) throw new RangeError("planeIndex out of range");
        if (!ME && 0 !== lE) throw new RangeError("planeIndex out of range");
        const eE = (ME ? cE : cE * CE) * LE;
        if (EE.byteLength < eE) throw new RangeError("Destination buffer is too small");
        const AE = (0, uE.qd)(EE),
          PE = gE(DE);
        if (WE(this._data)) {
          if ((0, uE.fc)() && CE > 2 && DE !== UE) return void NE(this._data, AE, UE, DE, CE, lE, IE, cE);
          try {
            return void this._data.copyTo(EE, {
              planeIndex: lE,
              frameOffset: IE,
              frameCount: cE,
              format: DE
            })
          } catch (HE) {
            if ("f32-planar" === DE) throw HE;
            UE = "f32-planar"
          }
        }
        const oE = KE(UE),
          JE = BE(UE),
          TE = fE(UE);
        let yE;
        if (this._data instanceof sE) {
          const EE = EE => {
            const mE = this._data.getDataPlane(EE);
            if (!(mE instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const XE = qE * JE * (TE ? 1 : CE);
            if (mE.byteLength !== XE) throw new TypeError(`Data plane ${EE} has invalid size. Expected exactly ${XE} bytes, got ${mE.byteLength} bytes.`);
            return mE
          };
          if (TE)
            if (ME) yE = EE(lE), lE = 0;
            else {
              yE = new Uint8Array(qE * JE * CE);
              for (let mE = 0; mE < CE; mE++) {
                const XE = EE(mE);
                yE.set(XE, mE * qE * JE)
              }
            }
          else yE = EE(0)
        } else if (this._data instanceof Uint8Array) yE = this._data;
        else if ((0, uE.R)("f32-planar" === UE), ME) yE = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: lE
        })), this._data.copyTo(yE, {
          format: "f32-planar",
          planeIndex: lE
        }), lE = 0;
        else {
          yE = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * CE);
          for (let EE = 0; EE < CE; EE++) this._data.copyTo(yE.subarray(EE * qE * JE, (EE + 1) * qE * JE), {
            format: "f32-planar",
            planeIndex: EE
          })
        }
        const bE = (0, uE.qd)(yE);
        for (let uE = 0; uE < cE; uE++)
          if (ME) {
            let EE;
            EE = TE ? (lE * qE + (uE + IE)) * JE : ((uE + IE) * CE + lE) * JE;
            PE(AE, uE * LE, oE(bE, EE))
          } else
            for (let EE = 0; EE < CE; EE++) {
              let mE;
              mE = TE ? (EE * qE + (uE + IE)) * JE : ((uE + IE) * CE + EE) * JE;
              PE(AE, (uE * CE + EE) * LE, oE(bE, mE))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof sE) {
          const EE = new RE(this._data);
          return EE.setTimestamp(this.timestamp), EE
        }
        if (WE(this._data)) {
          const EE = new RE(this._data.clone());
          return EE.setTimestamp(this.timestamp), EE
        }
        return new RE({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(EE) || EE < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(mE) || mE < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (EE > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (mE > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (mE < EE) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const XE = mE - EE,
          uE = BE(this.format);
        let OE;
        if (fE(this.format)) {
          const mE = XE * uE;
          if (OE = new Uint8Array(mE * this.numberOfChannels), XE > 0)
            for (let uE = 0; uE < this.numberOfChannels; uE++) this.copyTo(OE.subarray(uE * mE, (uE + 1) * mE), {
              planeIndex: uE,
              format: this.format,
              frameOffset: EE,
              frameCount: XE
            })
        } else OE = new Uint8Array(XE * this.numberOfChannels * uE), XE > 0 && this.copyTo(OE, {
          planeIndex: 0,
          format: this.format,
          frameOffset: EE,
          frameCount: XE
        });
        return new RE({
          data: OE,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + EE / this.sampleRate
        })
      }
      close() {
        this._closed || (qE?.unregister(this), this._data instanceof sE ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : WE(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof sE ? this._createAudioDataFromData() : WE(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (fE(this.format)) {
          const EE = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            mE = new ArrayBuffer(EE * this.numberOfChannels);
          for (let XE = 0; XE < this.numberOfChannels; XE++) this.copyTo(new Uint8Array(mE, XE * EE, EE), {
            planeIndex: XE,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: mE
          })
        } {
          const EE = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(EE, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: EE
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const EE = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          mE = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let XE = 0; XE < this.numberOfChannels; XE++) this.copyTo(mE, {
          planeIndex: XE,
          format: "f32-planar"
        }), EE.copyToChannel(mE, XE);
        return EE
      }
      setTimestamp(EE) {
        if (!Number.isFinite(EE)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = EE
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(EE, mE) {
        if (!(EE instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const XE = EE.numberOfChannels,
          uE = EE.sampleRate,
          OE = EE.length,
          pE = Math.floor(24e4 / XE);
        let lE = 0,
          UE = OE;
        for (; UE > 0;) {
          const OE = Math.min(pE, UE),
            DE = new Float32Array(XE * OE);
          for (let mE = 0; mE < XE; mE++) EE.copyFromChannel(DE.subarray(mE * OE, (mE + 1) * OE), mE, lE);
          yield new RE({
            format: "f32-planar",
            sampleRate: uE,
            numberOfFrames: OE,
            numberOfChannels: XE,
            timestamp: mE + lE / uE,
            data: DE
          }), lE += OE, UE -= OE
        }
      }
      static fromAudioBuffer(EE, mE) {
        if (!(EE instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const XE = EE.numberOfChannels,
          uE = EE.sampleRate,
          OE = EE.length,
          pE = Math.floor(24e4 / XE);
        let lE = 0,
          UE = OE;
        const DE = [];
        for (; UE > 0;) {
          const OE = Math.min(pE, UE),
            qE = new Float32Array(XE * OE);
          for (let mE = 0; mE < XE; mE++) EE.copyFromChannel(qE.subarray(mE * OE, (mE + 1) * OE), mE, lE);
          const CE = new RE({
            format: "f32-planar",
            sampleRate: uE,
            numberOfFrames: OE,
            numberOfChannels: XE,
            timestamp: mE + lE / uE,
            data: qE
          });
          DE.push(CE), lE += OE, UE -= OE
        }
        return DE
      }
    }
    const BE = EE => {
        switch (EE) {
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
      fE = EE => {
        switch (EE) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      KE = EE => {
        switch (EE) {
          case "u8":
          case "u8-planar":
            return (EE, mE) => (EE.getUint8(mE) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (EE, mE) => EE.getInt16(mE, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (EE, mE) => EE.getInt32(mE, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (EE, mE) => EE.getFloat32(mE, !0)
        }
      },
      gE = EE => {
        switch (EE) {
          case "u8":
          case "u8-planar":
            return (EE, mE, XE) => EE.setUint8(mE, (0, uE.db)(Math.round(128 * XE) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (EE, mE, XE) => EE.setInt16(mE, (0, uE.db)(Math.round(32768 * XE), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (EE, mE, XE) => EE.setInt32(mE, (0, uE.db)(Math.round(2147483648 * XE), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (EE, mE, XE) => EE.setFloat32(mE, XE, !0)
        }
      },
      WE = EE => "undefined" !== typeof AudioData && EE instanceof AudioData,
      xE = EE => {
        switch (EE) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return EE
        }
      },
      NE = (EE, mE, XE, OE, pE, lE, UE, DE) => {
        const qE = KE(XE),
          CE = gE(OE),
          IE = BE(XE),
          cE = BE(OE),
          LE = fE(XE);
        if (fE(OE))
          if (LE) {
            const OE = new ArrayBuffer(DE * IE),
              pE = (0, uE.qd)(OE);
            EE.copyTo(OE, {
              planeIndex: lE,
              frameOffset: UE,
              frameCount: DE,
              format: XE
            });
            for (let EE = 0; EE < DE; EE++) {
              CE(mE, EE * cE, qE(pE, EE * IE))
            }
          } else {
            const OE = new ArrayBuffer(DE * pE * IE),
              LE = (0, uE.qd)(OE);
            EE.copyTo(OE, {
              planeIndex: 0,
              frameOffset: UE,
              frameCount: DE,
              format: XE
            });
            for (let EE = 0; EE < DE; EE++) {
              CE(mE, EE * cE, qE(LE, (EE * pE + lE) * IE))
            }
          }
        else if (LE) {
          const OE = new ArrayBuffer(DE * IE),
            lE = (0, uE.qd)(OE);
          for (let uE = 0; uE < pE; uE++) {
            EE.copyTo(OE, {
              planeIndex: uE,
              frameOffset: UE,
              frameCount: DE,
              format: XE
            });
            for (let EE = 0; EE < DE; EE++) {
              CE(mE, (EE * pE + uE) * cE, qE(lE, EE * IE))
            }
          }
        } else {
          const OE = new ArrayBuffer(DE * pE * IE),
            lE = (0, uE.qd)(OE);
          EE.copyTo(OE, {
            planeIndex: 0,
            frameOffset: UE,
            frameCount: DE,
            format: XE
          });
          for (let EE = 0; EE < DE; EE++)
            for (let XE = 0; XE < pE; XE++) {
              const uE = EE * pE + XE;
              CE(mE, uE * cE, qE(lE, uE * IE))
            }
        }
      },
      FE = (EE, mE) => {
        const XE = EE.allocationSize({
            format: mE,
            planeIndex: 0
          }),
          uE = new ArrayBuffer(XE);
        return EE.copyTo(uE, {
          format: mE,
          planeIndex: 0
        }), new RE({
          data: uE,
          format: mE,
          numberOfChannels: EE.numberOfChannels,
          sampleRate: EE.sampleRate,
          timestamp: EE.timestamp,
          duration: EE.duration
        })
      }
  },
  42530: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      f: () => qE,
      g: () => pE,
      h: () => DE
    });
    const uE = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      OE = /^WEBVTT(.|\n)*?\n{2}/,
      pE = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class lE {
      constructor(EE) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = EE
      }
      parse(EE) {
        let mE;
        if (EE = EE.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), uE.lastIndex = 0, !this.preambleText) {
          if (!OE.test(EE)) throw new Error("WebVTT preamble incorrect.");
          mE = uE.exec(EE);
          const XE = EE.slice(0, mE?.index ?? EE.length).trimEnd();
          if (!XE) throw new Error("No WebVTT preamble provided.");
          this.preambleText = XE, mE && (EE = EE.slice(mE.index), uE.lastIndex = 0)
        }
        for (; mE = uE.exec(EE);) {
          const XE = EE.slice(0, mE.index),
            OE = mE[1],
            pE = mE.index + mE[0].length,
            lE = EE.indexOf("\n", pE) + 1,
            UE = EE.slice(pE, lE).trim();
          let qE = EE.indexOf("\n\n", pE); - 1 === qE && (qE = EE.length);
          const CE = DE(mE[2]),
            IE = DE(mE[3]) - CE,
            cE = EE.slice(lE, qE).trim();
          EE = EE.slice(qE).trimStart(), uE.lastIndex = 0;
          const LE = {
              timestamp: CE / 1e3,
              duration: IE / 1e3,
              text: cE,
              identifier: OE,
              settings: UE,
              notes: XE
            },
            ME = {};
          this.preambleEmitted || (ME.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(LE, ME)
        }
      }
    }
    const UE = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      DE = EE => {
        const mE = UE.exec(EE);
        if (!mE) throw new Error("Expected match.");
        return 36e5 * Number(mE[1] || "0") + 6e4 * Number(mE[2]) + 1e3 * Number(mE[3]) + Number(mE[4])
      },
      qE = EE => {
        const mE = Math.floor(EE / 36e5),
          XE = Math.floor(EE % 36e5 / 6e4),
          uE = Math.floor(EE % 6e4 / 1e3),
          OE = EE % 1e3;
        return mE.toString().padStart(2, "0") + ":" + XE.toString().padStart(2, "0") + ":" + uE.toString().padStart(2, "0") + "." + OE.toString().padStart(3, "0")
      }
  },
  42544: (EE, mE, XE) => {
    var uE;
    XE.d(mE, {
      d: () => qE,
      e: () => CE,
      h: () => cE,
      l: () => lE
    });
    var OE = XE(42553),
      pE = XE(42473);
    "undefined" !== typeof(uE || (uE = XE.t(OE, 2))) && (uE || (uE = XE.t(OE, 2)));
    class lE extends pE.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(EE) {
        !1 !== this._monotonicity && (this._monotonicity = EE)
      }
      _dispatchWrite(EE, mE) {
        this.onwrite?.(EE, mE), this._emit("write", {
          start: EE,
          end: mE
        })
      }
      slice(EE) {
        if (!Number.isInteger(EE) || EE < 0) throw new TypeError("offset must be a non-negative integer.");
        return new IE(this, EE)
      }
    }
    const UE = 65536,
      DE = 2 ** 32;
    class qE extends lE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !EE || "object" !== typeof EE) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== EE.onFinalize && "function" !== typeof EE.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = EE, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(UE, {
            maxByteLength: DE
          })
        } catch {
          this._buffer = new ArrayBuffer(UE), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(UE);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(EE) {
        let mE = this._buffer.byteLength;
        for (; mE < EE;) mE *= 2;
        if (mE !== this._buffer.byteLength) {
          if (mE > DE) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(mE);
          else {
            const EE = new ArrayBuffer(mE),
              XE = new Uint8Array(EE);
            XE.set(this._bytes, 0), this._buffer = EE, this._bytes = XE
          }
        }
      }
      _start() {}
      _write(EE, mE) {
        this._ensureSize(mE + EE.byteLength), this._bytes.set(EE, mE), this._maxPos = Math.max(this._maxPos, mE + EE.byteLength), this._dispatchWrite(mE, mE + EE.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(EE, mE) {
        return this._bytes.slice(EE, mE)
      }
    }
    class CE extends lE {
      _start() {}
      _write(EE, mE) {
        this._dispatchWrite(mE, mE + EE.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class IE extends lE {
      constructor(EE, mE) {
        super(), this._baseTarget = EE, this._offset = mE
      }
      _start() {}
      _write(EE, mE) {
        this._baseTarget._write(EE, this._offset + mE), this._dispatchWrite(mE, mE + EE.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(EE) {
        super._setMonotonicity(EE), this._baseTarget._setMonotonicity(EE)
      }
    }
    class cE {
      constructor(EE, mE) {
        if (this.rootPath = EE, this.getTarget = mE, "string" !== typeof EE) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof mE) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42523: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE
    });
    const uE = "Mediabunny v1.61.3"
  },
  42536: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = XE(42473);
    class OE {
      constructor(EE, mE) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, EE._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = EE, EE._setMonotonicity(mE), EE._writerAcquired = !0
      }
      start() {
        (0, uE.R)(!this.started), this.target._start(), this.started = !0
      }
      write(EE) {
        (0, uE.R)(this.started && !this.finalized), this.maybeTrackWrites(EE), this.target._write(EE, this.pos), this.pos += EE.byteLength
      }
      seek(EE) {
        this.pos = EE
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, uE.R)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, uE.R)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(EE) {
        if (!this.trackedWrites) return;
        let mE = this.getPos();
        if (mE < this.trackedStart) {
          if (mE + EE.byteLength <= this.trackedStart) return;
          EE = EE.subarray(this.trackedStart - mE), mE = 0
        }
        const XE = mE + EE.byteLength - this.trackedStart;
        let uE = this.trackedWrites.byteLength;
        for (; uE < XE;) uE *= 2;
        if (uE !== this.trackedWrites.byteLength) {
          const EE = new Uint8Array(uE);
          EE.set(this.trackedWrites, 0), this.trackedWrites = EE
        }
        this.trackedWrites.set(EE, mE - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, mE + EE.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const EE = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, EE
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);