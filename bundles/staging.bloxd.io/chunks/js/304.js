/*! For license information please see 1snwdh.304.e904adaf.chunk.js.LICENSE.txt */
export const id = 304;
export const ids = [304];
export const modules = {
  43508: (DD, ED, aD) => {
    function cD() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function mD(DD) {
      return DD instanceof Uint8Array && (!cD() || !Buffer.isBuffer(DD))
    }

    function kD(DD) {
      return DD instanceof ArrayBuffer
    }

    function TD(DD) {
      return !!cD() && Buffer.isBuffer(DD)
    }
    var vD = aD(43513).b,
      nD = aD(43517).d,
      sD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ED.b = function(DD) {
      if (!mD(DD) && !kD(DD) && !TD(DD)) throw new TypeError(sD);
      var ED = !1,
        aD = !1;
      mD(DD) ? ED = !0 : kD(DD) && (aD = !0, DD = new Uint8Array(DD));
      var cD, vD, ID, uD = new nD(DD),
        yD = uD.maxCompressedLength();
      if (ED ? (cD = new Uint8Array(yD), ID = uD.compressToBuffer(cD)) : aD ? (cD = new ArrayBuffer(yD), vD = new Uint8Array(cD), ID = uD.compressToBuffer(vD)) : (cD = Buffer.alloc(yD), ID = uD.compressToBuffer(cD)), !cD.slice) {
        var SD = new Uint8Array(Array.prototype.slice.call(cD, 0, ID));
        if (ED) return SD;
        if (aD) return SD.buffer;
        throw new Error("Not implemented")
      }
      return cD.slice(0, ID)
    }
  },
  43517: (DD, ED) => {
    var aD = new Array(15);

    function cD(DD, ED) {
      return 506832829 * DD >>> ED
    }

    function mD(DD, ED) {
      return DD[ED] + (DD[ED + 1] << 8) + (DD[ED + 2] << 16) + (DD[ED + 3] << 24)
    }

    function kD(DD, ED, aD) {
      return DD[ED] === DD[aD] && DD[ED + 1] === DD[aD + 1] && DD[ED + 2] === DD[aD + 2] && DD[ED + 3] === DD[aD + 3]
    }

    function TD(DD, ED, aD, cD, mD) {
      return aD <= 60 ? (cD[mD] = aD - 1 << 2, mD += 1) : aD < 256 ? (cD[mD] = 240, cD[mD + 1] = aD - 1, mD += 2) : (cD[mD] = 244, cD[mD + 1] = aD - 1 & 255, cD[mD + 2] = aD - 1 >>> 8, mD += 3),
        function(DD, ED, aD, cD, mD) {
          var kD;
          for (kD = 0; kD < mD; kD++) aD[cD + kD] = DD[ED + kD]
        }(DD, ED, cD, mD, aD), mD + aD
    }

    function vD(DD, ED, aD, cD) {
      return cD < 12 && aD < 2048 ? (DD[ED] = 1 + (cD - 4 << 2) + (aD >>> 8 << 5), DD[ED + 1] = 255 & aD, ED + 2) : (DD[ED] = 2 + (cD - 1 << 2), DD[ED + 1] = 255 & aD, DD[ED + 2] = aD >>> 8, ED + 3)
    }

    function nD(DD, ED, aD, cD) {
      for (; cD >= 68;) ED = vD(DD, ED, aD, 64), cD -= 64;
      return cD > 64 && (ED = vD(DD, ED, aD, 60), cD -= 60), vD(DD, ED, aD, cD)
    }

    function sD(DD, ED, vD, sD, ID) {
      for (var uD = 1; 1 << uD <= vD && uD <= 14;) uD += 1;
      var yD = 32 - (uD -= 1);
      "undefined" === typeof aD[uD] && (aD[uD] = new Uint16Array(1 << uD));
      var SD, CD = aD[uD];
      for (SD = 0; SD < CD.length; SD++) CD[SD] = 0;
      var FD, jD, VD, eD, bD, WD, wD, MD, AD, PD, ND = ED + vD,
        GD = ED,
        tD = ED,
        KD = !0;
      if (vD >= 15)
        for (FD = ND - 15, VD = cD(mD(DD, ED += 1), yD); KD;) {
          WD = 32, eD = ED;
          do {
            if (jD = VD, wD = WD >>> 5, WD += 1, eD = (ED = eD) + wD, ED > FD) {
              KD = !1;
              break
            }
            VD = cD(mD(DD, eD), yD), bD = GD + CD[jD], CD[jD] = ED - GD
          } while (!kD(DD, ED, bD));
          if (!KD) break;
          ID = TD(DD, tD, ED - tD, sD, ID);
          do {
            for (MD = ED, AD = 4; ED + AD < ND && DD[ED + AD] === DD[bD + AD];) AD += 1;
            if (ED += AD, ID = nD(sD, ID, MD - bD, AD), tD = ED, ED >= FD) {
              KD = !1;
              break
            }
            CD[cD(mD(DD, ED - 1), yD)] = ED - 1 - GD, bD = GD + CD[PD = cD(mD(DD, ED), yD)], CD[PD] = ED - GD
          } while (kD(DD, ED, bD));
          if (!KD) break;
          VD = cD(mD(DD, ED += 1), yD)
        }
      return tD < ND && (ID = TD(DD, tD, ND - tD, sD, ID)), ID
    }

    function ID(DD) {
      this.array = DD
    }
    ID.prototype.maxCompressedLength = function() {
      var DD = this.array.length;
      return 32 + DD + Math.floor(DD / 6)
    }, ID.prototype.compressToBuffer = function(DD) {
      var ED, aD = this.array,
        cD = aD.length,
        mD = 0,
        kD = 0;
      for (kD = function(DD, ED, aD) {
          do {
            ED[aD] = 127 & DD, (DD >>>= 7) > 0 && (ED[aD] += 128), aD += 1
          } while (DD > 0);
          return aD
        }(cD, DD, kD); mD < cD;) kD = sD(aD, mD, ED = Math.min(cD - mD, 65536), DD, kD), mD += ED;
      return kD
    }, ED.d = ID
  },
  43513: (DD, ED) => {
    var aD = [0, 255, 65535, 16777215, 4294967295];

    function cD(DD, ED, aD, cD, mD) {
      var kD;
      for (kD = 0; kD < mD; kD++) aD[cD + kD] = DD[ED + kD]
    }

    function mD(DD, ED, aD, cD) {
      var mD;
      for (mD = 0; mD < cD; mD++) DD[ED + mD] = DD[ED - aD + mD]
    }

    function kD(DD) {
      this.array = DD, this.pos = 0
    }
    kD.prototype.readUncompressedLength = function() {
      for (var DD, ED, aD = 0, cD = 0; cD < 32 && this.pos < this.array.length;) {
        if (DD = this.array[this.pos], this.pos += 1, (ED = 127 & DD) << cD >>> cD !== ED) return -1;
        if (aD |= ED << cD, DD < 128) return aD;
        cD += 7
      }
      return -1
    }, kD.prototype.uncompressToBuffer = function(DD) {
      for (var ED, kD, TD, vD, nD = this.array, sD = nD.length, ID = this.pos, uD = 0; ID < nD.length;)
        if (ED = nD[ID], ID += 1, 0 === (3 & ED)) {
          if ((kD = 1 + (ED >>> 2)) > 60) {
            if (ID + 3 >= sD) return !1;
            TD = kD - 60, kD = 1 + ((kD = nD[ID] + (nD[ID + 1] << 8) + (nD[ID + 2] << 16) + (nD[ID + 3] << 24)) & aD[TD]), ID += TD
          }
          if (ID + kD > sD) return !1;
          cD(nD, ID, DD, uD, kD), ID += kD, uD += kD
        } else {
          switch (3 & ED) {
            case 1:
              kD = 4 + (ED >>> 2 & 7), vD = nD[ID] + (ED >>> 5 << 8), ID += 1;
              break;
            case 2:
              if (ID + 1 >= sD) return !1;
              kD = 1 + (ED >>> 2), vD = nD[ID] + (nD[ID + 1] << 8), ID += 2;
              break;
            case 3:
              if (ID + 3 >= sD) return !1;
              kD = 1 + (ED >>> 2), vD = nD[ID] + (nD[ID + 1] << 8) + (nD[ID + 2] << 16) + (nD[ID + 3] << 24), ID += 4
          }
          if (0 === vD || vD > uD) return !1;
          mD(DD, uD, vD, kD), uD += kD
        } return !0
    }, ED.b = kD
  },
  42301: DD => {
    DD.exports = function(DD, ED, aD, cD) {
      var mD = self || window;
      try {
        try {
          var kD;
          try {
            kD = new mD.Blob([DD])
          } catch (sD) {
            (kD = new(mD.BlobBuilder || mD.WebKitBlobBuilder || mD.MozBlobBuilder || mD.MSBlobBuilder)).append(DD), kD = kD.getBlob()
          }
          var TD = mD.URL || mD.webkitURL,
            vD = TD.createObjectURL(kD),
            nD = new mD[ED](vD, aD);
          return TD.revokeObjectURL(vD), nD
        } catch (sD) {
          return new mD[ED]("data:application/javascript,".concat(encodeURIComponent(DD)), aD)
        }
      } catch (sD) {
        if (!cD) throw Error("Inline worker is not supported");
        return new mD[ED](cD, aD)
      }
    }
  },
  43670: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => mD,
      h: () => sD,
      j: () => SD,
      m: () => TD,
      o: () => CD
    });
    var cD = aD(43672);
    const mD = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      kD = [-1, 1, 2, 3, 4, 5, 6, 8],
      TD = DD => {
        if (!DD || DD.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const ED = new cD.c(DD),
          aD = vD(ED),
          {
            frequencyIndex: mD,
            sampleRate: TD
          } = nD(ED),
          sD = ED.readBits(4);
        let ID = null;
        sD >= 1 && sD <= 7 && (ID = kD[sD]);
        let uD = aD,
          yD = !1,
          SD = TD;
        if (5 === aD || 29 === aD) yD = 29 === aD, SD = nD(ED).sampleRate, uD = vD(ED), 22 === uD && ED.skipBits(4);
        else
          for (; ED.getBitsLeft() > 15;) {
            const DD = ED.pos;
            if (695 === ED.readBits(11)) {
              5 === vD(ED) && ED.readBits(1) && (SD = nD(ED).sampleRate, ED.getBitsLeft() > 11 && 1352 === ED.readBits(11) && (yD = !!ED.readBits(1)));
              break
            }
            ED.pos = DD + 1
          }
        return null !== ID && ID > 1 && (yD = !1), {
          objectType: aD,
          coreObjectType: uD,
          frequencyIndex: mD,
          channelConfiguration: sD,
          outputSampleRate: SD,
          outputNumberOfChannels: yD && 1 === ID ? 2 : ID
        }
      },
      vD = DD => {
        const ED = DD.readBits(5);
        return 31 === ED ? 32 + DD.readBits(6) : ED
      },
      nD = DD => {
        const ED = DD.readBits(4);
        return 15 === ED ? {
          frequencyIndex: ED,
          sampleRate: DD.readBits(24)
        } : {
          frequencyIndex: ED,
          sampleRate: ED < mD.length ? mD[ED] : null
        }
      },
      sD = DD => {
        const ED = 5 === DD.objectType || 29 === DD.objectType,
          aD = 29 === DD.objectType,
          mD = ED ? DD.outputSampleRate / 2 : DD.outputSampleRate,
          TD = aD ? 1 : DD.outputNumberOfChannels,
          vD = kD.indexOf(TD);
        if (-1 === vD) throw new TypeError(`Unsupported number of channels: ${DD.outputNumberOfChannels}`);
        let nD = 16;
        DD.objectType >= 32 && (nD += 6), 15 === yD(mD) && (nD += 24), ED && (nD += 9, 15 === yD(DD.outputSampleRate) && (nD += 24));
        const sD = Math.ceil(nD / 8),
          SD = new Uint8Array(sD),
          CD = new cD.c(SD);
        return ID(CD, DD.objectType), uD(CD, mD), CD.writeBits(4, vD), ED && (uD(CD, DD.outputSampleRate), ID(CD, 2)), CD.writeBits(3, 0), SD
      },
      ID = (DD, ED) => {
        ED < 32 ? DD.writeBits(5, ED) : (DD.writeBits(5, 31), DD.writeBits(6, ED - 32))
      },
      uD = (DD, ED) => {
        const aD = yD(ED);
        DD.writeBits(4, aD), 15 === aD && DD.writeBits(24, ED)
      },
      yD = DD => {
        const ED = mD.indexOf(DD);
        return -1 === ED ? 15 : ED
      },
      SD = DD => {
        const ED = new Uint8Array(7),
          aD = new cD.c(ED),
          {
            coreObjectType: mD,
            frequencyIndex: kD,
            channelConfiguration: TD
          } = DD,
          vD = mD - 1;
        return aD.writeBits(12, 4095), aD.writeBits(1, 0), aD.writeBits(2, 0), aD.writeBits(1, 1), aD.writeBits(2, vD), aD.writeBits(4, kD), aD.writeBits(1, 0), aD.writeBits(3, TD), aD.writeBits(1, 0), aD.writeBits(1, 0), aD.writeBits(1, 0), aD.writeBits(1, 0), aD.skipBits(13), aD.writeBits(11, 2047), aD.writeBits(2, 0), {
          header: ED,
          bitstream: aD
        }
      },
      CD = (DD, ED) => {
        DD.pos = 30, DD.writeBits(13, ED)
      }
  },
  43672: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    class cD {
      constructor(DD) {
        this.bytes = DD, this.pos = 0
      }
      seekToByte(DD) {
        this.pos = 8 * DD
      }
      readBit() {
        const DD = Math.floor(this.pos / 8),
          ED = this.bytes[DD] ?? 0,
          aD = 7 - (7 & this.pos),
          cD = (ED & 1 << aD) >> aD;
        return this.pos++, cD
      }
      readBits(DD) {
        if (1 === DD) return this.readBit();
        let ED = 0;
        for (let aD = 0; aD < DD; aD++) ED <<= 1, ED |= this.readBit();
        return ED
      }
      writeBits(DD, ED) {
        const aD = this.pos + DD;
        for (let cD = this.pos; cD < aD; cD++) {
          const DD = Math.floor(cD / 8);
          let mD = this.bytes[DD];
          const kD = 7 - (7 & cD);
          mD &= ~(1 << kD), mD |= (ED & 1 << aD - cD - 1) >> aD - cD - 1 << kD, this.bytes[DD] = mD
        }
        this.pos = aD
      }
      copyBits(DD, ED) {
        let aD = 0;
        for (; aD < DD - 7; aD += 8) this.writeBits(8, ED.readBits(8));
        const cD = DD - aD;
        cD > 0 && this.writeBits(cD, ED.readBits(cD))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const DD = this.pos / 8,
          ED = this.bytes[DD] ?? 0;
        return this.pos += 8, ED
      }
      skipBits(DD) {
        this.pos += DD
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const DD = new cD(this.bytes);
        return DD.pos = this.pos, DD
      }
    }
  },
  43689: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => dD,
      f: () => nD,
      i: () => DE,
      m: () => gD,
      q: () => sD,
      r: () => fD,
      u: () => CE,
      x: () => VD,
      y: () => eD,
      A: () => ZD,
      C: () => wD,
      D: () => XD,
      E: () => pD,
      L: () => zD,
      I: () => bD,
      N: () => tD,
      O: () => CD,
      R: () => GD,
      V: () => xD,
      Z: () => yD,
      $: () => SD,
      db: () => OD,
      eb: () => uE,
      hb: () => aE,
      ib: () => UD,
      lb: () => lD,
      pb: () => YD,
      tb: () => WD,
      ub: () => RD
    });
    var cD = aD(43681),
      mD = aD(43655),
      kD = aD(43692);
    const TD = [48e3, 44100, 32e3],
      vD = [24e3, 22050, 16e3];
    var nD, sD, ID = aD(43672),
      uD = aD(43695);
    ! function(DD) {
      DD[DD.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", DD[DD.SLICE_DPA = 2] = "SLICE_DPA", DD[DD.SLICE_DPB = 3] = "SLICE_DPB", DD[DD.SLICE_DPC = 4] = "SLICE_DPC", DD[DD.IDR = 5] = "IDR", DD[DD.SEI = 6] = "SEI", DD[DD.SPS = 7] = "SPS", DD[DD.PPS = 8] = "PPS", DD[DD.AUD = 9] = "AUD", DD[DD.SPS_EXT = 13] = "SPS_EXT"
    }(nD || (nD = {})),
    function(DD) {
      DD[DD.RASL_N = 8] = "RASL_N", DD[DD.RASL_R = 9] = "RASL_R", DD[DD.BLA_W_LP = 16] = "BLA_W_LP", DD[DD.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", DD[DD.VPS_NUT = 32] = "VPS_NUT", DD[DD.SPS_NUT = 33] = "SPS_NUT", DD[DD.PPS_NUT = 34] = "PPS_NUT", DD[DD.AUD_NUT = 35] = "AUD_NUT", DD[DD.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", DD[DD.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(sD || (sD = {}));
    const yD = function*(DD) {
        let ED = 0,
          aD = -1;
        for (; ED < DD.length - 2;) {
          const cD = DD.indexOf(0, ED);
          if (-1 === cD || cD >= DD.length - 2) break;
          ED = cD;
          let mD = 0;
          ED + 3 < DD.length && 0 === DD[ED + 1] && 0 === DD[ED + 2] && 1 === DD[ED + 3] ? mD = 4 : 0 === DD[ED + 1] && 1 === DD[ED + 2] && (mD = 3), 0 !== mD ? (-1 !== aD && ED > aD && (yield {
            offset: aD,
            length: ED - aD
          }), aD = ED + mD, ED = aD) : ED++
        } - 1 !== aD && aD < DD.length && (yield {
          offset: aD,
          length: DD.length - aD
        })
      },
      SD = function*(DD, ED) {
        let aD = 0;
        const cD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
        for (; aD + ED <= DD.length;) {
          let DD;
          1 === ED ? DD = cD.getUint8(aD) : 2 === ED ? DD = cD.getUint16(aD, !1) : 3 === ED ? DD = (0, mD.pb)(cD, aD, !1) : ((0, mD.O)(4 === ED), DD = cD.getUint32(aD, !1)), aD += ED, yield {
            offset: aD,
            length: DD
          }, aD += DD
        }
      },
      CD = DD => 31 & DD,
      FD = DD => {
        const ED = [],
          aD = DD.length;
        for (let cD = 0; cD < aD; cD++) cD + 2 < aD && 0 === DD[cD] && 0 === DD[cD + 1] && 3 === DD[cD + 2] ? (ED.push(0, 0), cD += 2) : ED.push(DD[cD]);
        return new Uint8Array(ED)
      },
      jD = new Uint8Array([0, 0, 0, 1]),
      VD = DD => {
        const ED = DD.reduce(((DD, ED) => DD + jD.byteLength + ED.byteLength), 0),
          aD = new Uint8Array(ED);
        let cD = 0;
        for (const mD of DD) aD.set(jD, cD), cD += jD.byteLength, aD.set(mD, cD), cD += mD.byteLength;
        return aD
      },
      eD = (DD, ED) => {
        const aD = DD.reduce(((DD, aD) => DD + ED + aD.byteLength), 0),
          cD = new Uint8Array(aD);
        let kD = 0;
        for (const TD of DD) {
          const DD = new DataView(cD.buffer, cD.byteOffset, cD.byteLength);
          switch (ED) {
            case 1:
              DD.setUint8(kD, TD.byteLength);
              break;
            case 2:
              DD.setUint16(kD, TD.byteLength, !1);
              break;
            case 3:
              (0, mD.Nc)(DD, kD, TD.byteLength, !1);
              break;
            case 4:
              DD.setUint32(kD, TD.byteLength, !1)
          }
          kD += ED, cD.set(TD, kD), kD += TD.byteLength
        }
        return cD
      },
      bD = DD => {
        try {
          const ED = [],
            aD = [],
            cD = [];
          for (const mD of yD(DD)) {
            const kD = DD.subarray(mD.offset, mD.offset + mD.length),
              TD = CD(kD[0]);
            TD === nD.SPS ? ED.push(kD) : TD === nD.PPS ? aD.push(kD) : TD === nD.SPS_EXT && cD.push(kD)
          }
          if (0 === ED.length) return null;
          if (0 === aD.length) return null;
          const kD = ED[0],
            TD = AD(kD);
          (0, mD.O)(null !== TD);
          const vD = 100 === TD.profileIdc || 110 === TD.profileIdc || 122 === TD.profileIdc || 144 === TD.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: TD.profileIdc,
            profileCompatibility: TD.constraintFlags,
            avcLevelIndication: TD.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: ED,
            pictureParameterSets: aD,
            chromaFormat: vD ? TD.chromaFormatIdc : null,
            bitDepthLumaMinus8: vD ? TD.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: vD ? TD.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: vD ? cD : null
          }
        } catch (ED) {
          return kD.e._error("Error building AVC Decoder Configuration Record:", ED), null
        }
      },
      WD = DD => {
        const ED = [];
        ED.push(DD.configurationVersion), ED.push(DD.avcProfileIndication), ED.push(DD.profileCompatibility), ED.push(DD.avcLevelIndication), ED.push(252 | 3 & DD.lengthSizeMinusOne), ED.push(224 | 31 & DD.sequenceParameterSets.length);
        for (const aD of DD.sequenceParameterSets) {
          const DD = aD.byteLength;
          ED.push(DD >> 8), ED.push(255 & DD);
          for (let cD = 0; cD < DD; cD++) ED.push(aD[cD])
        }
        ED.push(DD.pictureParameterSets.length);
        for (const aD of DD.pictureParameterSets) {
          const DD = aD.byteLength;
          ED.push(DD >> 8), ED.push(255 & DD);
          for (let cD = 0; cD < DD; cD++) ED.push(aD[cD])
        }
        if ((100 === DD.avcProfileIndication || 110 === DD.avcProfileIndication || 122 === DD.avcProfileIndication || 144 === DD.avcProfileIndication) && null !== DD.chromaFormat) {
          (0, mD.O)(null !== DD.bitDepthLumaMinus8), (0, mD.O)(null !== DD.bitDepthChromaMinus8), (0, mD.O)(null !== DD.sequenceParameterSetExt), ED.push(252 | 3 & DD.chromaFormat), ED.push(248 | 7 & DD.bitDepthLumaMinus8), ED.push(248 | 7 & DD.bitDepthChromaMinus8), ED.push(DD.sequenceParameterSetExt.length);
          for (const aD of DD.sequenceParameterSetExt) {
            const DD = aD.byteLength;
            ED.push(DD >> 8), ED.push(255 & DD);
            for (let cD = 0; cD < DD; cD++) ED.push(aD[cD])
          }
        }
        return new Uint8Array(ED)
      },
      wD = DD => {
        try {
          const ED = (0, mD._c)(DD);
          let aD = 0;
          const cD = ED.getUint8(aD++),
            kD = ED.getUint8(aD++),
            TD = ED.getUint8(aD++),
            vD = ED.getUint8(aD++),
            nD = 3 & ED.getUint8(aD++),
            sD = 31 & ED.getUint8(aD++),
            ID = [];
          for (let mD = 0; mD < sD; mD++) {
            const cD = ED.getUint16(aD, !1);
            aD += 2, ID.push(DD.subarray(aD, aD + cD)), aD += cD
          }
          const uD = ED.getUint8(aD++),
            yD = [];
          for (let mD = 0; mD < uD; mD++) {
            const cD = ED.getUint16(aD, !1);
            aD += 2, yD.push(DD.subarray(aD, aD + cD)), aD += cD
          }
          const SD = {
            configurationVersion: cD,
            avcProfileIndication: kD,
            profileCompatibility: TD,
            avcLevelIndication: vD,
            lengthSizeMinusOne: nD,
            sequenceParameterSets: ID,
            pictureParameterSets: yD,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === kD || 110 === kD || 122 === kD || 144 === kD) && aD + 4 <= DD.length) {
            const cD = 3 & ED.getUint8(aD++),
              mD = 7 & ED.getUint8(aD++),
              kD = 7 & ED.getUint8(aD++),
              TD = ED.getUint8(aD++);
            SD.chromaFormat = cD, SD.bitDepthLumaMinus8 = mD, SD.bitDepthChromaMinus8 = kD;
            const vD = [];
            for (let nD = 0; nD < TD; nD++) {
              const cD = ED.getUint16(aD, !1);
              aD += 2, vD.push(DD.subarray(aD, aD + cD)), aD += cD
            }
            SD.sequenceParameterSetExt = vD
          }
          return SD
        } catch (ED) {
          return kD.e._error("Error deserializing AVC Decoder Configuration Record:", ED), null
        }
      },
      MD = {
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
      AD = DD => {
        try {
          const ED = FD(DD),
            aD = new ID.c(ED);
          aD.skipBits(1), aD.skipBits(2);
          if (7 !== aD.readBits(5)) return null;
          const kD = aD.readAlignedByte(),
            TD = aD.readAlignedByte(),
            vD = aD.readAlignedByte();
          (0, mD.sc)(aD);
          let nD = 1,
            sD = 0,
            uD = 0,
            yD = 0;
          if (100 === kD || 110 === kD || 122 === kD || 244 === kD || 44 === kD || 83 === kD || 86 === kD || 118 === kD || 128 === kD) {
            nD = (0, mD.sc)(aD), 3 === nD && (yD = aD.readBits(1)), sD = (0, mD.sc)(aD), uD = (0, mD.sc)(aD), aD.skipBits(1);
            if (aD.readBits(1))
              for (let DD = 0; DD < (3 !== nD ? 8 : 12); DD++) {
                if (aD.readBits(1)) {
                  const ED = DD < 6 ? 16 : 64;
                  let cD = 8,
                    kD = 8;
                  for (let DD = 0; DD < ED; DD++) {
                    if (0 !== kD) {
                      kD = (cD + (0, mD.uc)(aD) + 256) % 256
                    }
                    cD = 0 === kD ? cD : kD
                  }
                }
              }
          }(0, mD.sc)(aD);
          const SD = (0, mD.sc)(aD);
          if (0 === SD)(0, mD.sc)(aD);
          else if (1 === SD) {
            aD.skipBits(1), (0, mD.uc)(aD), (0, mD.uc)(aD);
            const DD = (0, mD.sc)(aD);
            for (let ED = 0; ED < DD; ED++)(0, mD.uc)(aD)
          }(0, mD.sc)(aD), aD.skipBits(1);
          const CD = (0, mD.sc)(aD),
            jD = (0, mD.sc)(aD),
            VD = 16 * (CD + 1),
            eD = 16 * (jD + 1);
          let bD = VD,
            WD = eD;
          const wD = aD.readBits(1);
          wD || aD.skipBits(1), aD.skipBits(1);
          if (aD.readBits(1)) {
            const DD = (0, mD.sc)(aD),
              ED = (0, mD.sc)(aD),
              cD = (0, mD.sc)(aD),
              kD = (0, mD.sc)(aD);
            let TD, vD;
            if (0 === (0 === yD ? nD : 0)) TD = 1, vD = 2 - wD;
            else {
              TD = 3 === nD ? 1 : 2, vD = (1 === nD ? 2 : 1) * (2 - wD)
            }
            bD -= TD * (DD + ED), WD -= vD * (cD + kD)
          }
          let AD = 2,
            ND = 2,
            GD = 2,
            tD = 0,
            KD = {
              num: 1,
              den: 1
            },
            HD = null,
            QD = null,
            rD = null,
            qD = null;
          const BD = aD.pos;
          if (aD.readBits(1)) {
            if (aD.readBits(1)) {
              const DD = aD.readBits(8);
              if (255 === DD) KD = {
                num: aD.readBits(16),
                den: aD.readBits(16)
              };
              else {
                const ED = MD[DD];
                ED && (KD = ED)
              }
            }
            aD.readBits(1) && aD.skipBits(1);
            if (aD.readBits(1)) {
              aD.skipBits(3), tD = aD.readBits(1);
              aD.readBits(1) && (AD = aD.readBits(8), ND = aD.readBits(8), GD = aD.readBits(8))
            }
            aD.readBits(1) && ((0, mD.sc)(aD), (0, mD.sc)(aD));
            aD.readBits(1) && (aD.skipBits(32), aD.skipBits(32), aD.skipBits(1));
            const DD = aD.readBits(1);
            DD && PD(aD);
            const ED = aD.readBits(1);
            ED && PD(aD), (DD || ED) && aD.skipBits(1), aD.skipBits(1), rD = aD.pos, qD = aD.readBits(1), qD && (aD.skipBits(1), (0, mD.sc)(aD), (0, mD.sc)(aD), (0, mD.sc)(aD), (0, mD.sc)(aD), HD = (0, mD.sc)(aD), QD = (0, mD.sc)(aD))
          }
          if (null === HD) {
            (0, mD.O)(null === QD);
            if (44 !== kD && 86 !== kD && 100 !== kD && 110 !== kD && 122 !== kD && 244 !== kD || !(16 & TD)) {
              const DD = CD + 1,
                ED = (2 - wD) * (jD + 1),
                aD = cD.d.find((DD => DD.level >= vD)) ?? (0, mD.$b)(cD.d),
                kD = Math.min(Math.floor(aD.maxDpbMbs / (DD * ED)), 16);
              HD = kD, QD = kD
            } else HD = 0, QD = 0
          }
          return (0, mD.O)(null !== QD), {
            emulationUnpreventedBytes: ED,
            profileIdc: kD,
            constraintFlags: TD,
            levelIdc: vD,
            frameMbsOnlyFlag: wD,
            chromaFormatIdc: nD,
            bitDepthLumaMinus8: sD,
            bitDepthChromaMinus8: uD,
            codedWidth: VD,
            codedHeight: eD,
            displayWidth: bD,
            displayHeight: WD,
            pixelAspectRatio: KD,
            colourPrimaries: AD,
            matrixCoefficients: GD,
            transferCharacteristics: ND,
            fullRangeFlag: tD,
            numReorderFrames: HD,
            maxDecFrameBuffering: QD,
            vuiParametersFlagBitOffset: BD,
            bitstreamRestrictionFlagBitOffset: rD,
            bitstreamRestrictionFlag: qD
          }
        } catch (ED) {
          return kD.e._error("Error parsing AVC SPS:", ED), null
        }
      },
      PD = DD => {
        const ED = (0, mD.sc)(DD);
        DD.skipBits(4), DD.skipBits(4);
        for (let aD = 0; aD <= ED; aD++)(0, mD.sc)(DD), (0, mD.sc)(DD), DD.skipBits(1);
        DD.skipBits(5), DD.skipBits(5), DD.skipBits(5), DD.skipBits(5)
      },
      ND = (DD, ED) => {
        if (ED.description) {
          const aD = 3 & (0, mD.bd)(ED.description)[21];
          return SD(DD, aD + 1)
        }
        return yD(DD)
      },
      GD = DD => DD >> 1 & 63,
      tD = DD => {
        try {
          const ED = [],
            aD = [],
            cD = [],
            TD = [];
          for (const mD of yD(DD)) {
            const kD = DD.subarray(mD.offset, mD.offset + mD.length),
              vD = GD(kD[0]);
            vD === sD.VPS_NUT ? ED.push(kD) : vD === sD.SPS_NUT ? aD.push(kD) : vD === sD.PPS_NUT ? cD.push(kD) : vD !== sD.PREFIX_SEI_NUT && vD !== sD.SUFFIX_SEI_NUT || TD.push(kD)
          }
          if (0 === aD.length || 0 === cD.length) return null;
          const vD = (DD => {
            try {
              const ED = new ID.c(FD(DD));
              ED.skipBits(16), ED.readBits(4);
              const aD = ED.readBits(3),
                cD = ED.readBits(1),
                {
                  general_profile_space: kD,
                  general_tier_flag: TD,
                  general_profile_idc: vD,
                  general_profile_compatibility_flags: nD,
                  general_constraint_indicator_flags: sD,
                  general_level_idc: uD
                } = KD(ED, aD);
              (0, mD.sc)(ED);
              const yD = (0, mD.sc)(ED);
              let SD = 0;
              3 === yD && (SD = ED.readBits(1));
              const CD = (0, mD.sc)(ED),
                jD = (0, mD.sc)(ED);
              let VD = CD,
                eD = jD;
              if (ED.readBits(1)) {
                const DD = (0, mD.sc)(ED),
                  aD = (0, mD.sc)(ED),
                  cD = (0, mD.sc)(ED),
                  kD = (0, mD.sc)(ED);
                let TD = 1,
                  vD = 1;
                const nD = 0 === SD ? yD : 0;
                1 === nD ? (TD = 2, vD = 2) : 2 === nD && (TD = 2, vD = 1), VD -= (DD + aD) * TD, eD -= (cD + kD) * vD
              }
              const bD = (0, mD.sc)(ED),
                WD = (0, mD.sc)(ED);
              (0, mD.sc)(ED);
              const wD = ED.readBits(1);
              let MD = 0;
              for (let DD = wD ? 0 : aD; DD <= aD; DD++)(0, mD.sc)(ED), MD = (0, mD.sc)(ED), (0, mD.sc)(ED);
              (0, mD.sc)(ED), (0, mD.sc)(ED), (0, mD.sc)(ED), (0, mD.sc)(ED), (0, mD.sc)(ED), (0, mD.sc)(ED), ED.readBits(1) && ED.readBits(1) && HD(ED), ED.skipBits(1), ED.skipBits(1), ED.readBits(1) && (ED.skipBits(4), ED.skipBits(4), (0, mD.sc)(ED), (0, mD.sc)(ED), ED.skipBits(1));
              const AD = (0, mD.sc)(ED);
              if (QD(ED, AD), ED.readBits(1)) {
                const DD = (0, mD.sc)(ED);
                for (let aD = 0; aD < DD; aD++)(0, mD.sc)(ED), ED.skipBits(1)
              }
              ED.skipBits(1), ED.skipBits(1);
              let PD = 2,
                ND = 2,
                GD = 2,
                tD = 0,
                rD = 0,
                BD = {
                  num: 1,
                  den: 1
                };
              if (ED.readBits(1)) {
                const DD = qD(ED, aD);
                BD = DD.pixelAspectRatio, PD = DD.colourPrimaries, ND = DD.transferCharacteristics, GD = DD.matrixCoefficients, tD = DD.fullRangeFlag, rD = DD.minSpatialSegmentationIdc
              }
              return {
                displayWidth: VD,
                displayHeight: eD,
                pixelAspectRatio: BD,
                colourPrimaries: PD,
                transferCharacteristics: ND,
                matrixCoefficients: GD,
                fullRangeFlag: tD,
                maxDecFrameBuffering: MD + 1,
                spsMaxSubLayersMinus1: aD,
                spsTemporalIdNestingFlag: cD,
                generalProfileSpace: kD,
                generalTierFlag: TD,
                generalProfileIdc: vD,
                generalProfileCompatibilityFlags: nD,
                generalConstraintIndicatorFlags: sD,
                generalLevelIdc: uD,
                chromaFormatIdc: yD,
                bitDepthLumaMinus8: bD,
                bitDepthChromaMinus8: WD,
                minSpatialSegmentationIdc: rD
              }
            } catch (ED) {
              return kD.e._error("Error parsing HEVC SPS:", ED), null
            }
          })(aD[0]);
          if (!vD) return null;
          let nD = 0;
          if (cD.length > 0) {
            const DD = cD[0],
              ED = new ID.c(FD(DD));
            ED.skipBits(16), (0, mD.sc)(ED), (0, mD.sc)(ED), ED.skipBits(1), ED.skipBits(1), ED.skipBits(3), ED.skipBits(1), ED.skipBits(1), (0, mD.sc)(ED), (0, mD.sc)(ED), (0, mD.uc)(ED), ED.skipBits(1), ED.skipBits(1), ED.readBits(1) && (0, mD.sc)(ED), (0, mD.uc)(ED), (0, mD.uc)(ED), ED.skipBits(1), ED.skipBits(1), ED.skipBits(1), ED.skipBits(1);
            const aD = ED.readBits(1),
              kD = ED.readBits(1);
            nD = aD || kD ? aD && !kD ? 2 : !aD && kD ? 3 : 0 : 0
          }
          const uD = [...ED.length ? [{
            arrayCompleteness: 1,
            nalUnitType: sD.VPS_NUT,
            nalUnits: ED
          }] : [], ...aD.length ? [{
            arrayCompleteness: 1,
            nalUnitType: sD.SPS_NUT,
            nalUnits: aD
          }] : [], ...cD.length ? [{
            arrayCompleteness: 1,
            nalUnitType: sD.PPS_NUT,
            nalUnits: cD
          }] : [], ...TD.length ? [{
            arrayCompleteness: 1,
            nalUnitType: GD(TD[0][0]),
            nalUnits: TD
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: vD.generalProfileSpace,
            generalTierFlag: vD.generalTierFlag,
            generalProfileIdc: vD.generalProfileIdc,
            generalProfileCompatibilityFlags: vD.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: vD.generalConstraintIndicatorFlags,
            generalLevelIdc: vD.generalLevelIdc,
            minSpatialSegmentationIdc: vD.minSpatialSegmentationIdc,
            parallelismType: nD,
            chromaFormatIdc: vD.chromaFormatIdc,
            bitDepthLumaMinus8: vD.bitDepthLumaMinus8,
            bitDepthChromaMinus8: vD.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: vD.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: vD.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: uD
          }
        } catch (ED) {
          return kD.e._error("Error building HEVC Decoder Configuration Record:", ED), null
        }
      },
      KD = (DD, ED) => {
        const aD = DD.readBits(2),
          cD = DD.readBits(1),
          mD = DD.readBits(5);
        let kD = 0;
        for (let ID = 0; ID < 32; ID++) kD = kD << 1 | DD.readBits(1);
        const TD = new Uint8Array(6);
        for (let ID = 0; ID < 6; ID++) TD[ID] = DD.readBits(8);
        const vD = DD.readBits(8),
          nD = [],
          sD = [];
        for (let ID = 0; ID < ED; ID++) nD.push(DD.readBits(1)), sD.push(DD.readBits(1));
        if (ED > 0)
          for (let ID = ED; ID < 8; ID++) DD.skipBits(2);
        for (let ID = 0; ID < ED; ID++) nD[ID] && DD.skipBits(88), sD[ID] && DD.skipBits(8);
        return {
          general_profile_space: aD,
          general_tier_flag: cD,
          general_profile_idc: mD,
          general_profile_compatibility_flags: kD,
          general_constraint_indicator_flags: TD,
          general_level_idc: vD
        }
      },
      HD = DD => {
        for (let ED = 0; ED < 4; ED++)
          for (let aD = 0; aD < (3 === ED ? 2 : 6); aD++) {
            if (DD.readBits(1)) {
              const aD = Math.min(64, 1 << 4 + (ED << 1));
              ED > 1 && (0, mD.uc)(DD);
              for (let ED = 0; ED < aD; ED++)(0, mD.uc)(DD)
            } else(0, mD.sc)(DD)
          }
      },
      QD = (DD, ED) => {
        const aD = [];
        for (let cD = 0; cD < ED; cD++) aD[cD] = rD(DD, cD, ED, aD)
      },
      rD = (DD, ED, aD, cD) => {
        let kD = 0,
          TD = 0,
          vD = 0;
        if (0 !== ED && (TD = DD.readBits(1)), TD) {
          if (ED === aD) {
            vD = ED - ((0, mD.sc)(DD) + 1)
          } else vD = ED - 1;
          DD.readBits(1), (0, mD.sc)(DD);
          const TD = cD[vD] ?? 0;
          for (let ED = 0; ED <= TD; ED++) {
            DD.readBits(1) || DD.readBits(1)
          }
          kD = cD[vD]
        } else {
          const ED = (0, mD.sc)(DD),
            aD = (0, mD.sc)(DD);
          for (let cD = 0; cD < ED; cD++)(0, mD.sc)(DD), DD.readBits(1);
          for (let cD = 0; cD < aD; cD++)(0, mD.sc)(DD), DD.readBits(1);
          kD = ED + aD
        }
        return kD
      },
      qD = (DD, ED) => {
        let aD = 2,
          cD = 2,
          kD = 2,
          TD = 0,
          vD = 0,
          nD = {
            num: 1,
            den: 1
          };
        if (DD.readBits(1)) {
          const ED = DD.readBits(8);
          if (255 === ED) nD = {
            num: DD.readBits(16),
            den: DD.readBits(16)
          };
          else {
            const DD = MD[ED];
            DD && (nD = DD)
          }
        }
        return DD.readBits(1) && DD.readBits(1), DD.readBits(1) && (DD.readBits(3), TD = DD.readBits(1), DD.readBits(1) && (aD = DD.readBits(8), cD = DD.readBits(8), kD = DD.readBits(8))), DD.readBits(1) && ((0, mD.sc)(DD), (0, mD.sc)(DD)), DD.readBits(1), DD.readBits(1), DD.readBits(1), DD.readBits(1) && ((0, mD.sc)(DD), (0, mD.sc)(DD), (0, mD.sc)(DD), (0, mD.sc)(DD)), DD.readBits(1) && (DD.readBits(32), DD.readBits(32), DD.readBits(1) && (0, mD.sc)(DD), DD.readBits(1) && BD(DD, !0, ED)), DD.readBits(1) && (DD.readBits(1), DD.readBits(1), DD.readBits(1), vD = (0, mD.sc)(DD), (0, mD.sc)(DD), (0, mD.sc)(DD), (0, mD.sc)(DD), (0, mD.sc)(DD)), {
          pixelAspectRatio: nD,
          colourPrimaries: aD,
          transferCharacteristics: cD,
          matrixCoefficients: kD,
          fullRangeFlag: TD,
          minSpatialSegmentationIdc: vD
        }
      },
      BD = (DD, ED, aD) => {
        let cD = !1,
          kD = !1,
          TD = !1;
        ED && (cD = 1 === DD.readBits(1), kD = 1 === DD.readBits(1), (cD || kD) && (TD = 1 === DD.readBits(1), TD && (DD.readBits(8), DD.readBits(5), DD.readBits(1), DD.readBits(5)), DD.readBits(4), DD.readBits(4), TD && DD.readBits(4), DD.readBits(5), DD.readBits(5), DD.readBits(5)));
        for (let vD = 0; vD <= aD; vD++) {
          let ED = !0;
          1 === DD.readBits(1) || (ED = 1 === DD.readBits(1));
          let aD = !1;
          ED ? (0, mD.sc)(DD) : aD = 1 === DD.readBits(1);
          let vD = 1;
          if (!aD) {
            vD = (0, mD.sc)(DD) + 1
          }
          cD && JD(DD, vD, TD), kD && JD(DD, vD, TD)
        }
      },
      JD = (DD, ED, aD) => {
        for (let cD = 0; cD < ED; cD++)(0, mD.sc)(DD), (0, mD.sc)(DD), aD && ((0, mD.sc)(DD), (0, mD.sc)(DD)), DD.readBits(1)
      },
      RD = DD => {
        const ED = [];
        ED.push(DD.configurationVersion), ED.push((3 & DD.generalProfileSpace) << 6 | (1 & DD.generalTierFlag) << 5 | 31 & DD.generalProfileIdc), ED.push(DD.generalProfileCompatibilityFlags >>> 24 & 255), ED.push(DD.generalProfileCompatibilityFlags >>> 16 & 255), ED.push(DD.generalProfileCompatibilityFlags >>> 8 & 255), ED.push(255 & DD.generalProfileCompatibilityFlags), ED.push(...DD.generalConstraintIndicatorFlags), ED.push(255 & DD.generalLevelIdc), ED.push(240 | DD.minSpatialSegmentationIdc >> 8 & 15), ED.push(255 & DD.minSpatialSegmentationIdc), ED.push(252 | 3 & DD.parallelismType), ED.push(252 | 3 & DD.chromaFormatIdc), ED.push(248 | 7 & DD.bitDepthLumaMinus8), ED.push(248 | 7 & DD.bitDepthChromaMinus8), ED.push(DD.avgFrameRate >> 8 & 255), ED.push(255 & DD.avgFrameRate), ED.push((3 & DD.constantFrameRate) << 6 | (7 & DD.numTemporalLayers) << 3 | (1 & DD.temporalIdNested) << 2 | 3 & DD.lengthSizeMinusOne), ED.push(255 & DD.arrays.length);
        for (const aD of DD.arrays) {
          ED.push((1 & aD.arrayCompleteness) << 7 | 63 & aD.nalUnitType), ED.push(aD.nalUnits.length >> 8 & 255), ED.push(255 & aD.nalUnits.length);
          for (const DD of aD.nalUnits) {
            ED.push(DD.length >> 8 & 255), ED.push(255 & DD.length);
            for (let aD = 0; aD < DD.length; aD++) ED.push(DD[aD])
          }
        }
        return new Uint8Array(ED)
      },
      XD = DD => {
        try {
          const ED = (0, mD._c)(DD);
          let aD = 0;
          const cD = ED.getUint8(aD++),
            kD = ED.getUint8(aD++),
            TD = kD >> 6 & 3,
            vD = kD >> 5 & 1,
            nD = 31 & kD,
            sD = ED.getUint32(aD, !1);
          aD += 4;
          const ID = DD.subarray(aD, aD + 6);
          aD += 6;
          const uD = ED.getUint8(aD++),
            yD = (15 & ED.getUint8(aD++)) << 8 | ED.getUint8(aD++),
            SD = 3 & ED.getUint8(aD++),
            CD = 3 & ED.getUint8(aD++),
            FD = 7 & ED.getUint8(aD++),
            jD = 7 & ED.getUint8(aD++),
            VD = ED.getUint16(aD, !1);
          aD += 2;
          const eD = ED.getUint8(aD++),
            bD = eD >> 6 & 3,
            WD = eD >> 3 & 7,
            wD = eD >> 2 & 1,
            MD = 3 & eD,
            AD = ED.getUint8(aD++),
            PD = [];
          for (let mD = 0; mD < AD; mD++) {
            const cD = ED.getUint8(aD++),
              mD = cD >> 7 & 1,
              kD = 63 & cD,
              TD = ED.getUint16(aD, !1);
            aD += 2;
            const vD = [];
            for (let nD = 0; nD < TD; nD++) {
              const cD = ED.getUint16(aD, !1);
              aD += 2, vD.push(DD.subarray(aD, aD + cD)), aD += cD
            }
            PD.push({
              arrayCompleteness: mD,
              nalUnitType: kD,
              nalUnits: vD
            })
          }
          return {
            configurationVersion: cD,
            generalProfileSpace: TD,
            generalTierFlag: vD,
            generalProfileIdc: nD,
            generalProfileCompatibilityFlags: sD,
            generalConstraintIndicatorFlags: ID,
            generalLevelIdc: uD,
            minSpatialSegmentationIdc: yD,
            parallelismType: SD,
            chromaFormatIdc: CD,
            bitDepthLumaMinus8: FD,
            bitDepthChromaMinus8: jD,
            avgFrameRate: VD,
            constantFrameRate: bD,
            numTemporalLayers: WD,
            temporalIdNested: wD,
            lengthSizeMinusOne: MD,
            arrays: PD
          }
        } catch (ED) {
          return kD.e._error("Error deserializing HEVC Decoder Configuration Record:", ED), null
        }
      };
    var oD;
    ! function(DD) {
      DD[DD.audAllowed = 0] = "audAllowed", DD[DD.beforeFirstVcl = 1] = "beforeFirstVcl", DD[DD.afterFirstVcl = 2] = "afterFirstVcl", DD[DD.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", DD[DD.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(oD || (oD = {}));
    const LD = {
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
      xD = DD => {
        const ED = new ID.c(DD);
        if (2 !== ED.readBits(2)) return null;
        const aD = ED.readBits(1),
          kD = (ED.readBits(1) << 1) + aD;
        3 === kD && ED.skipBits(1);
        if (1 === ED.readBits(1)) return null;
        if (0 !== ED.readBits(1)) return null;
        ED.skipBits(2);
        if (4817730 !== ED.readBits(24)) return null;
        let TD = 8;
        if (kD >= 2) {
          TD = ED.readBits(1) ? 12 : 10
        }
        const vD = ED.readBits(3);
        let nD = 0,
          sD = 0;
        if (7 !== vD) {
          if (sD = ED.readBits(1), 1 === kD || 3 === kD) {
            const DD = ED.readBits(1),
              aD = ED.readBits(1);
            nD = DD || aD ? DD && !aD ? 2 : 1 : 3, ED.skipBits(1)
          } else nD = 1
        } else nD = 3, sD = 1;
        const uD = (ED.readBits(16) + 1) * (ED.readBits(16) + 1);
        let yD = (0, mD.$b)(cD.s).level;
        for (const mD of cD.s)
          if (uD <= mD.maxPictureSize) {
            yD = mD.level;
            break
          } const SD = LD[vD];
        return {
          profile: kD,
          level: yD,
          bitDepth: TD,
          chromaSubsampling: nD,
          videoFullRangeFlag: sD,
          colourPrimaries: SD?.colourPrimaries ?? 2,
          transferCharacteristics: SD?.transferCharacteristics ?? 2,
          matrixCoefficients: SD?.matrixCoefficients ?? 2
        }
      },
      iD = function*(DD) {
        const ED = new ID.c(DD),
          aD = () => {
            let DD = 0;
            for (let aD = 0; aD < 8; aD++) {
              const cD = ED.readAlignedByte();
              if (DD += (127 & cD) * 2 ** (7 * aD), !(128 & cD)) break;
              if (7 === aD && 128 & cD) return null
            }
            return DD > 2 ** 32 - 1 ? null : DD
          };
        for (; ED.getBitsLeft() >= 8;) {
          ED.skipBits(1);
          const cD = ED.readBits(4),
            kD = ED.readBits(1),
            TD = ED.readBits(1);
          let vD;
          if (ED.skipBits(1), kD && ED.skipBits(8), TD) {
            const DD = aD();
            if (null === DD) return;
            vD = DD
          } else vD = Math.floor(ED.getBitsLeft() / 8);
          (0, mD.O)(ED.pos % 8 === 0), yield {
            type: cD,
            data: DD.subarray(ED.pos / 8, ED.pos / 8 + vD)
          }, ED.skipBits(8 * vD)
        }
      },
      zD = DD => {
        for (const {
            type: ED,
            data: aD
          }
          of iD(DD)) {
          if (1 !== ED) continue;
          const DD = new ID.c(aD),
            cD = DD.readBits(3),
            mD = (DD.readBits(1), DD.readBits(1));
          let kD = 0,
            TD = 0,
            vD = 0;
          if (mD) kD = DD.readBits(5);
          else {
            let ED = 0;
            if (DD.readBits(1)) {
              DD.skipBits(32), DD.skipBits(32);
              if (DD.readBits(1)) {
                let ED = 0;
                for (; ED < 32 && !DD.readBits(1);) ED++;
                ED < 32 && DD.skipBits(ED)
              }
              ED = DD.readBits(1), ED && (vD = DD.readBits(5), DD.skipBits(32), DD.skipBits(5), DD.skipBits(5))
            }
            const aD = DD.readBits(1),
              cD = DD.readBits(5);
            for (let mD = 0; mD <= cD; mD++) {
              DD.skipBits(12);
              const cD = DD.readBits(5);
              if (0 === mD && (kD = cD), cD > 7) {
                const ED = DD.readBits(1);
                0 === mD && (TD = ED)
              }
              if (ED) {
                if (DD.readBits(1)) {
                  const ED = vD + 1;
                  DD.skipBits(ED), DD.skipBits(ED), DD.skipBits(1)
                }
              }
              if (aD) {
                DD.readBits(1) && DD.skipBits(4)
              }
            }
          }
          const nD = DD.readBits(4),
            sD = DD.readBits(4),
            uD = nD + 1;
          DD.skipBits(uD);
          const yD = sD + 1;
          DD.skipBits(yD);
          let SD = 0;
          if (SD = mD ? 0 : DD.readBits(1), SD && (DD.skipBits(4), DD.skipBits(3)), DD.skipBits(1), DD.skipBits(1), DD.skipBits(1), !mD) {
            DD.skipBits(1), DD.skipBits(1), DD.skipBits(1), DD.skipBits(1);
            const ED = DD.readBits(1);
            ED && (DD.skipBits(1), DD.skipBits(1));
            let aD = 0;
            if (aD = DD.readBits(1) ? 2 : DD.readBits(1), aD > 0) {
              DD.readBits(1) || DD.skipBits(1)
            }
            ED && DD.skipBits(3)
          }
          DD.skipBits(1), DD.skipBits(1), DD.skipBits(1);
          const CD = DD.readBits(1);
          let FD = 8;
          if (2 === cD && CD) {
            FD = DD.readBits(1) ? 12 : 10
          } else cD <= 2 && (FD = CD ? 10 : 8);
          let jD = 0;
          1 !== cD && (jD = DD.readBits(1));
          let VD = 2,
            eD = 2,
            bD = 2;
          DD.readBits(1) && (VD = DD.readBits(8), eD = DD.readBits(8), bD = DD.readBits(8));
          let WD = 0,
            wD = 1,
            MD = 1,
            AD = 0;
          return jD ? WD = DD.readBits(1) : 1 === VD && 13 === eD && 0 === bD ? (WD = 1, wD = 0, MD = 0) : (WD = DD.readBits(1), 0 === cD ? (wD = 1, MD = 1) : 1 === cD ? (wD = 0, MD = 0) : 12 === FD ? (wD = DD.readBits(1), MD = wD ? DD.readBits(1) : 0) : (wD = 1, MD = 0), wD && MD && (AD = DD.readBits(2))), {
            profile: cD,
            level: kD,
            tier: TD,
            bitDepth: FD,
            monochrome: jD,
            chromaSubsamplingX: wD,
            chromaSubsamplingY: MD,
            chromaSamplePosition: AD,
            videoFullRangeFlag: WD,
            colourPrimaries: VD,
            transferCharacteristics: eD,
            matrixCoefficients: bD
          }
        }
        return null
      },
      fD = DD => 2 !== DD.colourPrimaries || 2 !== DD.transferCharacteristics || 2 !== DD.matrixCoefficients,
      lD = DD => {
        const ED = (0, mD._c)(DD),
          aD = ED.getUint8(9),
          cD = ED.getUint16(10, !0),
          kD = ED.getUint32(12, !0),
          TD = ED.getInt16(16, !0),
          vD = ED.getUint8(18);
        let nD = null;
        return vD && (nD = DD.subarray(19, 21 + aD)), {
          outputChannelCount: aD,
          preSkip: cD,
          inputSampleRate: kD,
          outputGain: TD,
          channelMappingFamily: vD,
          channelMappingTable: nD
        }
      },
      hD = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      YD = DD => {
        const ED = DD[0] >> 3,
          aD = 3 & DD[0];
        let cD;
        return cD = 0 === aD ? 1 : 1 === aD || 2 === aD ? 2 : 63 & DD[1], {
          durationInSamples: hD[ED] * cD
        }
      },
      UD = DD => {
        if (DD.length < 7) throw new Error("Setup header is too short.");
        if (5 !== DD[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...DD.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const ED = DD.length,
          aD = new Uint8Array(ED);
        for (let ID = 0; ID < ED; ID++) aD[ID] = DD[ED - 1 - ID];
        const cD = new ID.c(aD);
        let mD = 0;
        for (; cD.getBitsLeft() > 97;)
          if (1 === cD.readBits(1)) {
            mD = cD.pos;
            break
          } if (0 === mD) throw new Error("Invalid Setup header: framing bit not found.");
        let kD = 0,
          TD = !1,
          vD = 0;
        for (; cD.getBitsLeft() >= 97;) {
          const DD = cD.pos,
            ED = cD.readBits(8),
            aD = cD.readBits(16),
            mD = cD.readBits(16);
          if (ED > 63 || 0 !== aD || 0 !== mD) {
            cD.pos = DD;
            break
          }
          if (cD.skipBits(1), kD++, kD > 64) break;
          cD.clone().readBits(6) + 1 === kD && (TD = !0, vD = kD)
        }
        if (!TD) throw new Error("Invalid Setup header: mode header not found.");
        if (vD > 63) throw new Error(`Unsupported mode count: ${vD}.`);
        const nD = vD;
        cD.pos = 0, cD.skipBits(mD);
        const sD = Array(nD).fill(0);
        for (let ID = nD - 1; ID >= 0; ID--) cD.skipBits(40), sD[ID] = cD.readBits(1);
        return {
          modeBlockflags: sD
        }
      },
      pD = (DD, ED, aD) => {
        switch (DD) {
          case "avc":
            for (const DD of ((DD, ED) => {
                if (ED.description) {
                  const aD = 3 & (0, mD.bd)(ED.description)[4];
                  return SD(DD, aD + 1)
                }
                return yD(DD)
              })(aD, ED)) {
              const ED = aD[DD.offset],
                cD = CD(ED);
              if (cD >= nD.NON_IDR_SLICE && cD <= nD.SLICE_DPC) return "delta";
              if (cD === nD.IDR) return "key";
              if (cD === nD.SEI && !(0, mD.zb)()) {
                const ED = aD.subarray(DD.offset, DD.offset + DD.length),
                  cD = FD(ED);
                let kD = 1;
                do {
                  let DD = 0;
                  for (;;) {
                    const ED = cD[kD++];
                    if (void 0 === ED) break;
                    if (DD += ED, ED < 255) break
                  }
                  let ED = 0;
                  for (;;) {
                    const DD = cD[kD++];
                    if (void 0 === DD) break;
                    if (ED += DD, DD < 255) break
                  }
                  if (DD === 6) {
                    const DD = new ID.c(cD);
                    DD.pos = 8 * kD;
                    const ED = (0, mD.sc)(DD),
                      aD = DD.readBits(1);
                    if (0 === ED && 1 === aD) return "key"
                  }
                  kD += ED
                } while (kD < cD.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const DD of ND(aD, ED)) {
              const ED = GD(aD[DD.offset]);
              if (ED < sD.BLA_W_LP) return "delta";
              if (ED <= sD.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & aD[0]) ? "key" : "delta";
          case "vp9": {
            const DD = new ID.c(aD);
            if (2 !== DD.readBits(2)) return null;
            const ED = DD.readBits(1);
            3 === (DD.readBits(1) << 1) + ED && DD.skipBits(1);
            if (DD.readBits(1)) return null;
            return 0 === DD.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let DD = !1;
            for (const {
                type: ED,
                data: cD
              }
              of iD(aD))
              if (1 === ED) {
                const ED = new ID.c(cD);
                ED.skipBits(4), DD = !!ED.readBits(1)
              } else if (3 === ED || 6 === ED || 7 === ED) {
              if (DD) return "key";
              const ED = new ID.c(cD);
              if (ED.readBits(1)) return null;
              return 0 === ED.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, mD.N)(DD), (0, mD.O)(!1)
        }
      };
    var gD;
    ! function(DD) {
      DD[DD.STREAMINFO = 0] = "STREAMINFO", DD[DD.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", DD[DD.PICTURE = 6] = "PICTURE"
    }(gD || (gD = {}));
    const ZD = (DD, ED, aD) => {
        const cD = [DD],
          kD = mD.Wc.encode(uD.d);
        let TD = new Uint8Array(4 + kD.length),
          vD = new DataView(TD.buffer);
        vD.setUint32(0, kD.length, !0), TD.set(kD, 4), cD.push(TD);
        const nD = [],
          sD = (DD, ED) => {
            const aD = `${DD}=${ED}`,
              kD = mD.Wc.encode(aD);
            TD = new Uint8Array(4 + kD.length), vD = new DataView(TD.buffer), vD.setUint32(0, kD.length, !0), TD.set(kD, 4), cD.push(TD), nD.push(DD)
          };
        for (const {
            key: uD,
            value: FD
          }
          of(0, mD._b)(ED)) switch (uD) {
          case "title":
            sD("TITLE", FD);
            break;
          case "description":
            sD("DESCRIPTION", FD);
            break;
          case "artist":
            sD("ARTIST", FD);
            break;
          case "album":
            sD("ALBUM", FD);
            break;
          case "albumArtist":
            sD("ALBUMARTIST", FD);
            break;
          case "genre":
            sD("GENRE", FD);
            break;
          case "date":
            sD("DATE", FD.toISOString().slice(0, 10));
            break;
          case "comment":
            sD("COMMENT", FD);
            break;
          case "lyrics":
            sD("LYRICS", FD);
            break;
          case "trackNumber":
            sD("TRACKNUMBER", FD.toString());
            break;
          case "tracksTotal":
            sD("TRACKTOTAL", FD.toString());
            break;
          case "discNumber":
            sD("DISCNUMBER", FD.toString());
            break;
          case "discsTotal":
            sD("DISCTOTAL", FD.toString());
            break;
          case "beatsPerMinute":
            sD("BPM", FD.toString());
            break;
          case "images":
            if (!aD) break;
            for (const DD of FD) {
              const ED = "coverFront" === DD.kind ? 3 : "coverBack" === DD.kind ? 4 : 0,
                aD = new Uint8Array(DD.mimeType.length);
              for (let mD = 0; mD < DD.mimeType.length; mD++) aD[mD] = DD.mimeType.charCodeAt(mD);
              const cD = mD.Wc.encode(DD.description ?? ""),
                kD = new Uint8Array(8 + aD.length + 4 + cD.length + 16 + 4 + DD.data.length),
                TD = (0, mD._c)(kD);
              TD.setUint32(0, ED, !1), TD.setUint32(4, aD.length, !1), kD.set(aD, 8), TD.setUint32(8 + aD.length, cD.length, !1), kD.set(cD, 12 + aD.length), TD.setUint32(28 + aD.length + cD.length, DD.data.length, !1), kD.set(DD.data, 32 + aD.length + cD.length);
              sD("METADATA_BLOCK_PICTURE", (0, mD.W)(kD))
            }
            break;
          case "raw":
            break;
          default:
            (0, mD.N)(uD)
        }
        if (ED.raw)
          for (const mD in ED.raw) {
            const DD = ED.raw[mD] ?? ED.raw[mD.toLowerCase()];
            if ("vendor" !== mD && null != DD && !nD.includes(mD))
              if ("string" === typeof DD) sD(mD, DD);
              else if (Array.isArray(DD)) {
              if (DD.every((DD => "string" === typeof DD)))
                for (const ED of DD) sD(mD, ED)
            }
          }
        const ID = new Uint8Array(4);
        (0, mD._c)(ID).setUint32(0, nD.length, !0), cD.splice(2, 0, ID);
        const yD = cD.reduce(((DD, ED) => DD + ED.length), 0),
          SD = new Uint8Array(yD);
        let CD = 0;
        for (const mD of cD) SD.set(mD, CD), CD += mD.length;
        return SD
      },
      OD = DD => {
        if (DD.length < 7) return null;
        if (11 !== DD[0] || 119 !== DD[1]) return null;
        const ED = new ID.c(DD);
        ED.skipBits(16), ED.skipBits(16);
        const aD = ED.readBits(2);
        if (3 === aD) return null;
        const cD = ED.readBits(6),
          mD = ED.readBits(5);
        if (mD > 8) return null;
        const kD = ED.readBits(3),
          TD = ED.readBits(3);
        0 !== (1 & TD) && 1 !== TD && ED.skipBits(2), 0 !== (4 & TD) && ED.skipBits(2), 2 === TD && ED.skipBits(2);
        return {
          fscod: aD,
          bsid: mD,
          bsmod: kD,
          acmod: TD,
          lfeon: ED.readBits(1),
          bitRateCode: Math.floor(cD / 2)
        }
      },
      dD = new Uint8Array([5, 4, 65, 67, 45, 51]),
      DE = new Uint8Array([5, 4, 69, 65, 67, 51]),
      EE = [1, 2, 3, 6],
      aE = DD => {
        if (DD.length < 6) return null;
        if (11 !== DD[0] || 119 !== DD[1]) return null;
        const ED = new ID.c(DD);
        ED.skipBits(16);
        const aD = ED.readBits(2);
        if (ED.skipBits(3), 0 !== aD && 2 !== aD) return null;
        const cD = ED.readBits(11),
          mD = ED.readBits(2);
        let kD, nD = 0;
        3 === mD ? (nD = ED.readBits(2), kD = 3) : kD = ED.readBits(2);
        const sD = ED.readBits(3),
          uD = ED.readBits(1),
          yD = ED.readBits(5);
        if (yD < 11 || yD > 16) return null;
        const SD = EE[kD];
        let CD;
        CD = mD < 3 ? TD[mD] / 1e3 : vD[nD] / 1e3;
        return {
          dataRate: Math.round((cD + 1) * CD / (16 * SD)),
          substreams: [{
            fscod: mD,
            fscod2: nD,
            bsid: yD,
            bsmod: 0,
            acmod: sD,
            lfeon: uD,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      cE = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      mE = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      kE = [16, 16, 20, 20, 0, 24, 24, 0],
      TE = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      vE = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      nE = [32e3, 44100, 48e3, 0],
      sE = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      IE = [512, 1024, 2048, 4096],
      uE = DD => {
        const ED = yE(DD),
          aD = (0, mD._c)(DD);
        let cD = ED ? 4 * Math.ceil(ED.frameSize / 4) : 0,
          kD = null;
        for (; cD + 4 <= DD.length && 1683496997 === aD.getUint32(cD);) {
          const ED = SE(DD.subarray(cD));
          if (!ED) break;
          kD ??= ED, cD += ED.frameSize
        }
        if (ED) return {
          frameSize: kD ? cD : ED.frameSize,
          sampleRate: ED.sampleRate,
          numberOfChannels: ED.numberOfChannels,
          sampleCount: ED.sampleCount,
          channelLayout: ED.channelLayout,
          pcmResolution: ED.pcmResolution,
          bitRate: ED.bitRate,
          core: ED,
          hasExtensions: null !== kD
        };
        if (!kD?.asset) return null;
        const {
          asset: TD
        } = kD;
        return {
          frameSize: cD,
          sampleRate: TD.sampleRate,
          numberOfChannels: TD.numberOfChannels,
          sampleCount: TD.sampleCount,
          channelLayout: TD.channelLayout,
          pcmResolution: TD.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      yE = DD => {
        if (DD.length < 18) return null;
        if (127 !== DD[0] || 254 !== DD[1] || 128 !== DD[2] || 1 !== DD[3]) return null;
        const ED = new ID.c(DD);
        if (ED.skipBits(32), ED.skipBits(1), 31 !== ED.readBits(5)) return null;
        const aD = ED.readBits(1),
          cD = ED.readBits(7) + 1;
        if (cD % 8 !== 0) return null;
        const mD = ED.readBits(14) + 1;
        if (mD < 96) return null;
        const kD = ED.readBits(6);
        if (kD >= TE.length) return null;
        const TD = cE[ED.readBits(4)];
        if (0 === TD) return null;
        const vD = mE[ED.readBits(5)];
        if (0 !== ED.readBits(1)) return null;
        ED.skipBits(4), ED.skipBits(5);
        const nD = ED.readBits(2);
        if (3 === nD) return null;
        ED.skipBits(1), aD && ED.skipBits(16), ED.skipBits(7);
        const sD = kE[ED.readBits(3)];
        if (0 === sD) return null;
        const uD = 0 !== nD;
        return {
          frameSize: mD,
          sampleRate: TD,
          numberOfChannels: TE[kD] + (uD ? 1 : 0),
          sampleCount: 32 * cD,
          channelLayout: vE[kD] | (uD ? 8 : 0),
          amode: kD,
          lfePresent: uD,
          bitRate: vD,
          pcmResolution: sD
        }
      },
      SE = DD => {
        if (DD.length < 10) return null;
        if (100 !== DD[0] || 88 !== DD[1] || 32 !== DD[2] || 37 !== DD[3]) return null;
        const ED = new ID.c(DD);
        ED.skipBits(32), ED.skipBits(8);
        const aD = ED.readBits(2),
          cD = ED.readBits(1),
          kD = 8 + 4 * cD,
          TD = 16 + 4 * cD;
        ED.skipBits(kD);
        const vD = ED.readBits(TD) + 1,
          nD = {
            frameSize: vD,
            asset: null
          };
        if (!ED.readBits(1)) return nD;
        const sD = nE[ED.readBits(2)],
          uD = 512 * (ED.readBits(3) + 1);
        ED.readBits(1) && ED.skipBits(36);
        const yD = ED.readBits(3) + 1,
          SD = ED.readBits(3) + 1,
          CD = [];
        for (let mD = 0; mD < yD; mD++) CD.push(ED.readBits(aD + 1));
        for (const ID of CD) ED.skipBits(8 * (0, mD.oc)(ID));
        if (ED.readBits(1)) {
          ED.skipBits(2);
          const DD = ED.readBits(2) + 1 << 2,
            aD = ED.readBits(2) + 1;
          ED.skipBits(aD * DD)
        }
        for (let mD = 0; mD < SD; mD++) ED.skipBits(TD);
        ED.skipBits(9), ED.skipBits(3), ED.readBits(1) && ED.skipBits(4), ED.readBits(1) && ED.skipBits(24), ED.readBits(1) && ED.skipBits(8 * (ED.readBits(10) + 1));
        const FD = ED.readBits(5) + 1,
          jD = sE[ED.readBits(4)],
          VD = ED.readBits(8) + 1;
        let eD = 0;
        if (ED.readBits(1) && (VD > 2 && ED.skipBits(1), VD > 6 && ED.skipBits(1), ED.readBits(1))) {
          const DD = ED.readBits(2) + 1 << 2;
          eD = ED.readBits(DD)
        }
        return 0 === sD || ED.getBitsLeft() < 0 ? nD : {
          frameSize: vD,
          asset: {
            sampleRate: jD,
            numberOfChannels: VD,
            sampleCount: Math.round(uD * jD / sD),
            channelLayout: eD,
            pcmResolution: FD
          }
        }
      },
      CE = DD => {
        const ED = new Uint8Array(20),
          aD = (0, mD._c)(ED);
        aD.setUint32(0, DD.sampleRate), aD.setUint32(4, DD.bitRate), aD.setUint32(8, DD.bitRate), ED[12] = DD.pcmResolution;
        const cD = DD.core && !DD.hasExtensions ? 1 : 0,
          kD = new ID.c(ED);
        return kD.seekToByte(13), kD.writeBits(2, Math.max(IE.indexOf(DD.sampleCount), 0)), kD.writeBits(5, cD), kD.writeBits(1, DD.core?.lfePresent ? 1 : 0), kD.writeBits(6, DD.core?.amode ?? 0), kD.writeBits(14, DD.core ? DD.core.frameSize - 1 : 0), kD.writeBits(1, 0), kD.writeBits(3, 0), kD.writeBits(16, DD.channelLayout), kD.writeBits(1, 0), kD.writeBits(1, 0), kD.writeBits(1, 0), kD.writeBits(5, 0), ED
      }
  },
  43681: (DD, ED, aD) => {
    aD.d(ED, {
      C: () => MD,
      G: () => wD,
      K: () => WD,
      L: () => HD,
      O: () => KD,
      S: () => tD,
      V: () => GD,
      Y: () => oD,
      ab: () => LD,
      b: () => nD,
      bb: () => RD,
      d: () => ID,
      h: () => vD,
      j: () => PD,
      n: () => TD,
      p: () => sD,
      r: () => kD,
      s: () => yD,
      w: () => AD,
      y: () => bD
    });
    var cD = aD(43689),
      mD = aD(43655);
    const kD = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      TD = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      vD = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      nD = [...vD, ...TD],
      sD = ["webvtt"],
      ID = [{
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
      uD = [{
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
      yD = [{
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
      SD = [{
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
      CD = ".01.01.01.01.00",
      FD = ".0.110.01.01.01.0",
      jD = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      VD = ["dtsc", "dtsh", "dtsl", "dtse"],
      eD = [{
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
      bD = (DD, ED, aD, cD, kD) => {
        if ("avc" === DD) {
          const DD = 100,
            kD = Math.ceil(ED / 16) * Math.ceil(aD / 16),
            TD = ID.find((DD => kD <= DD.maxMacroblocks && cD <= DD.maxBitrate)) ?? (0, mD.$b)(ID),
            vD = TD ? TD.level : 0;
          return `avc1.${DD.toString(16).padStart(2,"0")}${"00"}${vD.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === DD) {
          const DD = "",
            kD = 1,
            TD = "6",
            vD = ED * aD,
            nD = uD.find((DD => vD <= DD.maxPictureSize && cD <= DD.maxBitrate)) ?? (0, mD.$b)(uD),
            sD = "B0";
          return `hev1.${DD}${kD}.${TD}.${nD.tier}${nD.level}.${sD}`
        }
        if ("vp8" === DD) return "vp8";
        if ("vp9" === DD) {
          const DD = ED * aD,
            kD = "08";
          return `vp09.${"00"}.${(yD.find((ED=>DD<=ED.maxPictureSize&&cD<=ED.maxBitrate))??(0,mD.$b)(yD)).level.toString().padStart(2,"0")}.${kD}`
        }
        if ("av1" === DD) {
          const DD = 0,
            kD = ED * aD,
            TD = SD.find((DD => kD <= DD.maxPictureSize && cD <= DD.maxBitrate)) ?? (0, mD.$b)(SD),
            vD = "08";
          return `av01.${DD}.${TD.level.toString().padStart(2,"0")}${TD.tier}.${vD}`
        }
        if ("prores" === DD) {
          const DD = 2073600,
            mD = Math.pow(ED * aD / DD, .95),
            TD = eD.filter((DD => DD.alpha === kD));
          let vD = TD[0].fourCc,
            nD = 1 / 0;
          for (const {
              fourCc: ED,
              bitrate: aD
            }
            of TD) {
            const DD = Math.abs(aD * mD - cD);
            DD < nD && (nD = DD, vD = ED)
          }
          return vD
        }
        throw (0, mD.N)(DD), new TypeError(`Unhandled codec '${String(DD)}'.`)
      },
      WD = DD => {
        const ED = DD.split(".");
        return [1, 1, Number(ED[1]), 2, 1, Number(ED[2]), 3, 1, Number(ED[3]), 4, 1, ED[4] ? Number(ED[4]) : 1]
      },
      wD = DD => {
        const ED = DD.split("."),
          aD = Number(ED[1]),
          cD = ED[2],
          mD = (aD << 5) + Number(cD.slice(0, -1)),
          kD = "H" === cD.slice(-1) ? 1 : 0,
          TD = Number(ED[3]);
        return [129, mD, (kD << 7) + ((8 === TD ? 0 : 1) << 6) + ((12 === TD ? 1 : 0) << 5) + ((ED[4] ? Number(ED[4]) : 0) << 4) + ((ED[5] ? Number(ED[5][0]) : 1) << 3) + ((ED[5] ? Number(ED[5][1]) : 1) << 2) + (ED[5] ? Number(ED[5][2]) : 0), 0]
      },
      MD = DD => {
        const {
          codec: ED,
          codecDescription: aD,
          colorSpace: kD,
          avcCodecInfo: TD,
          hevcCodecInfo: vD,
          vp9CodecInfo: nD,
          av1CodecInfo: sD,
          proresFormat: ID
        } = DD;
        if ("avc" === ED) {
          if ((0, mD.O)(null !== DD.avcType), TD) {
            const ED = new Uint8Array([TD.avcProfileIndication, TD.profileCompatibility, TD.avcLevelIndication]);
            return `avc${DD.avcType}.${(0,mD.X)(ED)}`
          }
          if (!aD || aD.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${DD.avcType}.${(0,mD.X)(aD.subarray(1,4))}`
        }
        if ("hevc" === ED) {
          let DD, ED, cD, kD, TD, nD;
          if (vD) DD = vD.generalProfileSpace, ED = vD.generalProfileIdc, cD = (0, mD.wc)(vD.generalProfileCompatibilityFlags), kD = vD.generalTierFlag, TD = vD.generalLevelIdc, nD = [...vD.generalConstraintIndicatorFlags];
          else {
            if (!aD || aD.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const vD = (0, mD._c)(aD),
              sD = vD.getUint8(1);
            DD = sD >> 6 & 3, ED = 31 & sD, cD = (0, mD.wc)(vD.getUint32(2)), kD = sD >> 5 & 1, TD = vD.getUint8(12), nD = [];
            for (let DD = 0; DD < 6; DD++) nD.push(vD.getUint8(6 + DD))
          }
          let sD = "hev1.";
          for (sD += ["", "A", "B", "C"][DD] + ED, sD += ".", sD += cD.toString(16).toUpperCase(), sD += ".", sD += 0 === kD ? "L" : "H", sD += TD; nD.length > 0 && 0 === nD[nD.length - 1];) nD.pop();
          return nD.length > 0 && (sD += ".", sD += nD.map((DD => DD.toString(16).toUpperCase())).join(".")), sD
        }
        if ("vp8" === ED) return "vp8";
        if ("vp9" === ED) {
          if (!nD) {
            const ED = DD.width * DD.height;
            let aD = (0, mD.$b)(yD).level;
            for (const DD of yD)
              if (ED <= DD.maxPictureSize) {
                aD = DD.level;
                break
              } return `vp09.00.${aD.toString().padStart(2,"0")}.08`
          }
          let ED = `vp09.${nD.profile.toString().padStart(2,"0")}.${nD.level.toString().padStart(2,"0")}.${nD.bitDepth.toString().padStart(2,"0")}.${nD.chromaSubsampling.toString().padStart(2,"0")}`;
          return ED += `.${nD.colourPrimaries.toString().padStart(2,"0")}.${nD.transferCharacteristics.toString().padStart(2,"0")}.${nD.matrixCoefficients.toString().padStart(2,"0")}.${nD.videoFullRangeFlag.toString().padStart(2,"0")}`, ED.endsWith(CD) && (ED = ED.slice(0, -15)), ED
        }
        if ("av1" === ED) {
          if (!sD) {
            const ED = DD.width * DD.height;
            let aD = (0, mD.$b)(yD).level;
            for (const DD of yD)
              if (ED <= DD.maxPictureSize) {
                aD = DD.level;
                break
              } return `av01.0.${aD.toString().padStart(2,"0")}M.08`
          }
          const ED = sD.profile,
            aD = sD.level.toString().padStart(2, "0"),
            TD = sD.tier ? "H" : "M",
            vD = sD.bitDepth.toString().padStart(2, "0"),
            nD = sD.monochrome ? "1" : "0",
            ID = 100 * sD.chromaSubsamplingX + 10 * sD.chromaSubsamplingY + 1 * (sD.chromaSubsamplingX && sD.chromaSubsamplingY ? sD.chromaSamplePosition : 0);
          let uD, SD, CD, jD;
          (0, cD.r)(sD) ? (uD = sD.colourPrimaries, SD = sD.transferCharacteristics, CD = sD.matrixCoefficients, jD = sD.videoFullRangeFlag) : (uD = kD?.primaries ? mD.h[kD.primaries] : 1, SD = kD?.transfer ? mD.A[kD.transfer] : 1, CD = kD?.matrix ? mD.p[kD.matrix] : 1, jD = kD?.fullRange ? 1 : 0);
          let VD = `av01.${ED}.${aD}${TD}.${vD}`;
          return VD += `.${nD}.${ID.toString().padStart(3,"0")}`, VD += `.${uD.toString().padStart(2,"0")}`, VD += `.${SD.toString().padStart(2,"0")}`, VD += `.${CD.toString().padStart(2,"0")}`, VD += `.${jD}`, VD.endsWith(FD) && (VD = VD.slice(0, -17)), VD
        }
        if ("prores" === ED) return ID ?? "apch";
        throw null !== ED && (0, mD.N)(ED), new TypeError(`Unhandled codec '${ED}'.`)
      },
      AD = (DD, ED, aD) => {
        if ("aac" === DD) return ED >= 2 && aD <= 24e3 ? "mp4a.40.29" : aD <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === DD) return "mp3";
        if ("opus" === DD) return "opus";
        if ("vorbis" === DD) return "vorbis";
        if ("flac" === DD) return "flac";
        if ("ac3" === DD) return "ac-3";
        if ("eac3" === DD) return "ec-3";
        if ("dts" === DD) return "dtsc";
        if (TD.includes(DD)) return DD;
        throw new TypeError(`Unhandled codec '${DD}'.`)
      },
      PD = 48e3,
      ND = /^pcm-([usf])(\d+)(be)?$/,
      GD = DD => {
        if ((0, mD.O)(TD.includes(DD)), "ulaw" === DD) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === DD) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const ED = ND.exec(DD);
        let aD;
        (0, mD.O)(ED), aD = "u" === ED[1] ? "unsigned" : "s" === ED[1] ? "signed" : "float";
        return {
          dataType: aD,
          sampleSize: Number(ED[2]) / 8,
          littleEndian: "be" !== ED[3],
          silentValue: "pcm-u8" === DD ? 128 : 0
        }
      },
      tD = DD => DD.startsWith("avc1") || DD.startsWith("avc3") ? "avc" : DD.startsWith("hev1") || DD.startsWith("hvc1") ? "hevc" : "vp8" === DD ? "vp8" : DD.startsWith("vp09") ? "vp9" : DD.startsWith("av01") ? "av1" : jD.includes(DD) ? "prores" : "mp3" === DD || "mp4a.69" === DD || "mp4a.6B" === DD || "mp4a.6b" === DD || "mp4a.40.34" === DD ? "mp3" : DD.startsWith("mp4a.40.") || "mp4a.67" === DD ? "aac" : "opus" === DD || "Opus" === DD ? "opus" : "vorbis" === DD ? "vorbis" : "flac" === DD ? "flac" : "ac-3" === DD || "ac3" === DD ? "ac3" : "ec-3" === DD || "eac3" === DD ? "eac3" : VD.includes(DD) ? "dts" : "ulaw" === DD ? "ulaw" : "alaw" === DD ? "alaw" : ND.test(DD) ? DD : "webvtt" === DD ? "webvtt" : null,
      KD = DD => "avc" === DD ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === DD ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      HD = DD => "aac" === DD ? {
        aac: {
          format: "aac"
        }
      } : "opus" === DD ? {
        opus: {
          format: "opus"
        }
      } : {},
      QD = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...jD],
      rD = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      qD = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      BD = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      JD = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      RD = (DD, ED) => {
        if (!DD) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof DD) throw new TypeError("Video chunk metadata must be an object.");
        if (!DD.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof DD.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof DD.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!QD.some((ED => DD.decoderConfig.codec.startsWith(ED)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(DD.decoderConfig.codedWidth) || DD.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(DD.decoderConfig.codedHeight) || DD.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== DD.decoderConfig.displayAspectWidth && (!Number.isInteger(DD.decoderConfig.displayAspectWidth) || DD.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== DD.decoderConfig.displayAspectHeight && (!Number.isInteger(DD.decoderConfig.displayAspectHeight) || DD.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== DD.decoderConfig.displayAspectWidth !== (void 0 !== DD.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== DD.decoderConfig.description && !(0, mD.vb)(DD.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== DD.decoderConfig.colorSpace) {
          const {
            colorSpace: ED
          } = DD.decoderConfig;
          if ("object" !== typeof ED) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const aD = Object.keys(mD.h);
          if (null != ED.primaries && !aD.includes(ED.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${aD.join(", ")}.`);
          const cD = Object.keys(mD.A);
          if (null != ED.transfer && !cD.includes(ED.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${cD.join(", ")}.`);
          const kD = Object.keys(mD.p);
          if (null != ED.matrix && !kD.includes(ED.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${kD.join(", ")}.`);
          if (null != ED.fullRange && "boolean" !== typeof ED.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (DD.decoderConfig.codec.startsWith("avc1") || DD.decoderConfig.codec.startsWith("avc3")) {
          if (!rD.test(DD.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (DD.decoderConfig.codec.startsWith("hev1") || DD.decoderConfig.codec.startsWith("hvc1")) {
          if (!qD.test(DD.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (DD.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== DD.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (DD.decoderConfig.codec.startsWith("vp09")) {
          if (!BD.test(DD.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (DD.decoderConfig.codec.startsWith("av01")) {
          if (!JD.test(DD.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (jD.some((ED => DD.decoderConfig.codec.startsWith(ED))) && !jD.some((ED => DD.decoderConfig.codec === ED))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${jD.join(", ")}.`);
        if (null !== ED && tD(DD.decoderConfig.codec) !== ED) throw new TypeError(`Video chunk metadata decoder configuration codec string '${DD.decoderConfig.codec}' does not fit to the track codec '${ED}'.`)
      },
      XD = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      oD = (DD, ED) => {
        if (!DD) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof DD) throw new TypeError("Audio chunk metadata must be an object.");
        if (!DD.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof DD.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof DD.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!XD.some((ED => DD.decoderConfig.codec.startsWith(ED)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(DD.decoderConfig.sampleRate) || DD.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(DD.decoderConfig.numberOfChannels) || DD.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== DD.decoderConfig.description && !(0, mD.vb)(DD.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (DD.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== DD.decoderConfig.codec && "mp4a.6B" !== DD.decoderConfig.codec && "mp4a.6b" !== DD.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(DD.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (DD.decoderConfig.codec.startsWith("mp3") || DD.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== DD.decoderConfig.codec && "mp4a.69" !== DD.decoderConfig.codec && "mp4a.6B" !== DD.decoderConfig.codec && "mp4a.6b" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (DD.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (DD.decoderConfig.description && DD.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (DD.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!DD.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (DD.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const ED = 42;
          if (!DD.decoderConfig.description || DD.decoderConfig.description.byteLength < ED) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (DD.decoderConfig.codec.startsWith("ac-3") || DD.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (DD.decoderConfig.codec.startsWith("ec-3") || DD.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== DD.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (DD.decoderConfig.codec.startsWith("dts")) {
          if (!VD.includes(DD.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${VD.join(", ")}.`)
        } else if ((DD.decoderConfig.codec.startsWith("pcm") || DD.decoderConfig.codec.startsWith("ulaw") || DD.decoderConfig.codec.startsWith("alaw")) && !TD.includes(DD.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${TD.join(", ")}).`);
        if (null !== ED && tD(DD.decoderConfig.codec) !== ED) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${DD.decoderConfig.codec}' does not fit to the track codec '${ED}'.`)
      },
      LD = DD => {
        if (!DD) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof DD) throw new TypeError("Subtitle metadata must be an object.");
        if (!DD.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof DD.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof DD.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43724: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      g: () => uD,
      j: () => VD,
      m: () => nD,
      n: () => eD,
      o: () => sD,
      r: () => TD
    });
    var cD = aD(43681),
      mD = aD(43655),
      kD = aD(43733);
    new Map, new Map;
    const TD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("Encoding config must be an object.");
        if (!cD.r.includes(DD.codec)) throw new TypeError(`Invalid video codec '${DD.codec}'. Must be one of: ${cD.r.join(", ")}.`);
        const ED = DD.bitrate;
        if (void 0 === DD.quality && void 0 === ED) throw new TypeError("config.quality must be provided.");
        if (void 0 !== DD.quality && void 0 !== ED) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== DD.quality && !(DD.quality instanceof yD)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ED && !(ED instanceof yD) && (!Number.isInteger(ED) || ED <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== DD.keyFrameInterval && (!Number.isFinite(DD.keyFrameInterval) || DD.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== DD.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(DD.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== DD.transform) {
          if ("object" !== typeof DD.transform || !DD.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== DD.transform.width && (!Number.isInteger(DD.transform.width) || DD.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.height && (!Number.isInteger(DD.transform.height) || DD.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.fit && !["fill", "contain", "cover"].includes(DD.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== DD.transform.width && void 0 !== DD.transform.height && void 0 === DD.transform.fit && !["fill", "contain", "cover"].includes(DD.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== DD.transform.fit && ["fill", "contain", "cover"].includes(DD.sizeChangeBehavior) && DD.transform.fit !== DD.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== DD.transform.rotate && ![0, 90, 180, 270].includes(DD.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== DD.transform.flip && "boolean" !== typeof DD.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== DD.transform.crop && (0, kD.p)(DD.transform.crop, "config.transform."), void 0 !== DD.transform.process && "function" !== typeof DD.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== DD.transform.frameRate && (!Number.isFinite(DD.transform.frameRate) || DD.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== DD.transform.force && "boolean" !== typeof DD.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== DD.onEncodedPacket && "function" !== typeof DD.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== DD.onEncoderConfig && "function" !== typeof DD.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== DD.onEncodedSample && "function" !== typeof DD.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        vD(DD.codec, DD)
      },
      vD = (DD, ED) => {
        if (!ED || "object" !== typeof ED) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== ED.alpha && !["discard", "keep"].includes(ED.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const aD = ED.bitrateMode;
        if (void 0 !== aD && !["constant", "variable"].includes(aD)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ED.latencyMode && !["quality", "realtime"].includes(ED.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== ED.fullCodecString && "string" !== typeof ED.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ED.fullCodecString && (0, cD.S)(ED.fullCodecString) !== DD) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${DD}).`);
        if (void 0 !== ED.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(ED.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== ED.scalabilityMode && "string" !== typeof ED.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== ED.contentHint && "string" !== typeof ED.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      nD = DD => {
        const ED = DD.bitrateMode,
          aD = DD.quality._toVideoRateControl(DD.codec, DD.width, DD.height, ED),
          kD = (ED, aD, mD) => ({
            codec: DD.fullCodecString ?? (0, cD.y)(DD.codec, DD.width, DD.height, mD, "keep" === DD.alpha),
            width: DD.width,
            height: DD.height,
            displayWidth: DD.squarePixelWidth,
            displayHeight: DD.squarePixelHeight,
            bitrate: ED,
            bitrateMode: aD,
            alpha: DD.alpha ?? "discard",
            framerate: DD.framerate,
            latencyMode: DD.latencyMode,
            hardwareAcceleration: DD.hardwareAcceleration,
            scalabilityMode: DD.scalabilityMode,
            contentHint: DD.contentHint,
            ...(0, cD.O)(DD.codec)
          }),
          TD = [];
        return null !== aD.quantizer && TD.push({
          config: kD(void 0, "quantizer", aD.bitrate),
          quantizer: aD.quantizer
        }), "quantizer" !== aD.bitrateMode && TD.push({
          config: kD(aD.bitrate, aD.bitrateMode, aD.bitrate),
          quantizer: null
        }), (0, mD.O)(TD.length > 0), TD
      },
      sD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("Encoding config must be an object.");
        if (!cD.b.includes(DD.codec)) throw new TypeError(`Invalid audio codec '${DD.codec}'. Must be one of: ${cD.b.join(", ")}.`);
        const ED = DD.bitrate;
        if (void 0 === DD.quality && void 0 === ED && !cD.n.includes(DD.codec) && "flac" !== DD.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== DD.quality && void 0 !== ED) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== DD.quality && !(DD.quality instanceof yD)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ED && !(ED instanceof yD) && (!Number.isInteger(ED) || ED <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== DD.transform) {
          if ("object" !== typeof DD.transform || !DD.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== DD.transform.numberOfChannels && (!Number.isInteger(DD.transform.numberOfChannels) || DD.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.sampleRate && (!Number.isInteger(DD.transform.sampleRate) || DD.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== DD.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(DD.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== DD.transform.process && "function" !== typeof DD.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== DD.onEncodedPacket && "function" !== typeof DD.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== DD.onEncoderConfig && "function" !== typeof DD.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== DD.onEncodedSample && "function" !== typeof DD.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        ID(DD.codec, DD)
      },
      ID = (DD, ED) => {
        if (!ED || "object" !== typeof ED) throw new TypeError("Encoding options must be an object.");
        const aD = ED.bitrateMode;
        if (void 0 !== aD && !["constant", "variable"].includes(aD)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ED.fullCodecString && "string" !== typeof ED.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ED.fullCodecString && (0, cD.S)(ED.fullCodecString) !== DD) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${DD}).`)
      },
      uD = DD => {
        const ED = DD.bitrateMode;
        return {
          codec: DD.fullCodecString ?? (0, cD.w)(DD.codec, DD.numberOfChannels, DD.sampleRate),
          numberOfChannels: DD.numberOfChannels,
          sampleRate: DD.sampleRate,
          bitrate: DD.quality?._toAudioBitrate(DD.codec),
          bitrateMode: DD.quality?._bitrateMode ?? ED,
          ...(0, cD.L)(DD.codec)
        }
      };
    class yD {
      constructor(DD) {
        if ("number" !== typeof DD && "string" !== typeof DD || (DD = {
            quality: DD
          }), !DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.bitrateMode && !["constant", "variable"].includes(DD.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in DD) {
          if ("string" === typeof DD.quality ? !(DD.quality in SD) : "number" !== typeof DD.quality || Number.isNaN(DD.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== DD.preferBitrate && "boolean" !== typeof DD.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in DD || "quantizer" in DD) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof DD.quality ? SD[DD.quality] : DD.quality, this._preferBitrate = DD.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== DD.bitrate && (!Number.isInteger(DD.bitrate) || DD.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== DD.quantizer && (!Number.isInteger(DD.quantizer) || DD.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === DD.bitrate && void 0 === DD.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in DD) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = DD.bitrate, this._quantizer = DD.quantizer
        }
        this._bitrateMode = DD.bitrateMode
      }
      _toVideoRateControl(DD, ED, aD, cD) {
        const kD = CD[DD];
        let TD, vD = null,
          nD = this._bitrateMode ?? cD ?? "variable";
        if (void 0 !== this._quantizer) {
          if (kD)
            if (this._quantizer < kD.min || this._quantizer > kD.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${DD}'; must be between ${kD.min} and ${kD.max}.`)
            } else vD = this._quantizer, void 0 === this._bitrate && (nD = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${DD}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && kD && !this._preferBitrate && ((0, mD.O)(void 0 !== this._quality), vD = (0, mD._)(Math.round((0, mD.bc)(kD.worst, kD.best, this._quality)), kD.min, kD.max));
        if (void 0 !== this._bitrate) TD = this._bitrate;
        else {
          let cD = this._quality;
          void 0 === cD && ((0, mD.O)(null !== vD && kD), cD = (0, mD._)((vD - kD.worst) / (kD.best - kD.worst), 0, 1)), TD = jD(DD, ED, aD, FD(cD))
        }
        return {
          quantizer: vD,
          bitrate: TD,
          bitrateMode: nD
        }
      }
      _toVideoBitrate(DD, ED, aD) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, mD.O)(void 0 !== this._quality), jD(DD, ED, aD, FD(this._quality)))
      }
      _toAudioBitrate(DD) {
        if (cD.n.includes(DD) || "flac" === DD) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const ED = FD(this._quality),
          aD = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [DD];
        if (!aD) throw new Error(`Unhandled codec: ${DD}`);
        let mD = aD * ED;
        if ("aac" === DD) {
          mD = [96e3, 128e3, 16e4, 192e3].reduce(((DD, ED) => Math.abs(ED - mD) < Math.abs(DD - mD) ? ED : DD))
        } else if ("opus" === DD || "vorbis" === DD) mD = Math.max(6e3, mD);
        else if ("mp3" === DD) {
          mD = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((DD, ED) => Math.abs(ED - mD) < Math.abs(DD - mD) ? ED : DD))
        }
        return 1e3 * Math.round(mD / 1e3)
      }
    }
    const SD = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      CD = {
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
      FD = DD => .3 * Math.exp(2.5538 * DD),
      jD = (DD, ED, aD, cD) => {
        const mD = ED * aD,
          kD = 3e6,
          TD = kD * Math.pow(mD / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [DD] * cD;
        return 1e3 * Math.ceil(TD / 1e3)
      },
      VD = (DD, ED) => "avc" === DD ? {
        avc: {
          quantizer: ED
        }
      } : "hevc" === DD ? {
        hevc: {
          quantizer: ED
        }
      } : "vp9" === DD ? {
        vp9: {
          quantizer: ED
        }
      } : "av1" === DD ? {
        av1: {
          quantizer: ED
        }
      } : void(0, mD.O)(!1),
      eD = (DD, ED) => void 0 !== DD ? DD : void 0 !== ED ? ED instanceof yD ? ED : new yD({
        bitrate: ED
      }) : void 0
  },
  43692: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD, mD = aD(43655);
    ! function(DD) {
      DD[DD.Silent = 0] = "Silent", DD[DD.Errors = 1] = "Errors", DD[DD.Warnings = 2] = "Warnings", DD[DD.Info = 3] = "Info"
    }(cD || (cD = {}));
    class kD {
      constructor() {}
      static get level() {
        return kD._level
      }
      static set level(DD) {
        if (DD !== cD.Silent && DD !== cD.Errors && DD !== cD.Warnings && DD !== cD.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        kD._level = DD
      }
      static get _emitter() {
        return kD._emitterInstance ??= new mD.m
      }
      static on(DD, ED, aD) {
        return kD._emitter.on(DD, ED, aD)
      }
      static _error() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        kD._emitter._emit("error", ED), kD._level >= cD.Errors && console.error(...ED)
      }
      static _warn() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        kD._emitter._emit("warn", ED), kD._level >= cD.Warnings && console.warn(...ED)
      }
      static _info() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        kD._emitter._emit("info", ED), kD._level >= cD.Info && console.info(...ED)
      }
    }
    kD._level = cD.Info, kD._emitterInstance = null
  },
  43736: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      e: () => ID,
      i: () => nD,
      j: () => uD,
      m: () => TD
    });
    aD(43670);
    var cD = aD(43681);
    aD(43655), aD(43698);
    var mD = aD(43718);
    aD(43733), aD(43724);
    aD(43689), aD(43692), "function" === typeof SuppressedError && SuppressedError;
    class kD {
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
      async _flushAndClose(DD) {}
      close() {
        if (this._closingPromise) return;
        const DD = this._connectedTrack;
        if (!DD) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === DD.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== DD.output.state && "finalized" !== DD.output.state && DD.output._muxer.onTrackClose(DD)
        })()
      }
      async _flushOrWaitForOngoingClose(DD) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(DD), this._closed = !0
        })()
      }
    }
    class TD extends kD {
      constructor(DD) {
        if (super(), !cD.r.includes(DD)) throw new TypeError(`Invalid video codec '${DD}'. Must be one of: ${cD.r.join(", ")}.`);
        this._codec = DD
      }
    }
    const vD = (DD, ED) => {
      if (DD.metadata.hasOnlyKeyPackets && "key" !== ED.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class nD extends TD {
      constructor(DD) {
        super(DD)
      }
      add(DD, ED) {
        if (!(DD instanceof mD.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (DD.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ED && (!ED || "object" !== typeof ED)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), vD(this._connectedTrack, DD), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, DD, ED)
      }
    }
    class sD extends kD {
      constructor(DD) {
        if (super(), !cD.b.includes(DD)) throw new TypeError(`Invalid audio codec '${DD}'. Must be one of: ${cD.b.join(", ")}.`);
        this._codec = DD
      }
    }
    class ID extends sD {
      constructor(DD) {
        super(DD)
      }
      add(DD, ED) {
        if (!(DD instanceof mD.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (DD.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ED && (!ED || "object" !== typeof ED)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, DD, ED)
      }
    }
    class uD extends kD {
      constructor(DD) {
        if (super(), !cD.p.includes(DD)) throw new TypeError(`Invalid subtitle codec '${DD}'. Must be one of: ${cD.p.join(", ")}.`);
        this._codec = DD
      }
    }
  },
  43658: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      f: () => nD,
      g: () => mD,
      h: () => vD,
      k: () => TD,
      l: () => sD
    });
    var cD = aD(43655);
    class mD {
      constructor(DD, ED) {
        if (this.data = DD, this.mimeType = ED, !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof ED) throw new TypeError("mimeType must be a string.")
      }
    }
    class kD {
      constructor(DD, ED, aD, cD) {
        if (this.data = DD, this.mimeType = ED, this.name = aD, this.description = cD, !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== ED && "string" !== typeof ED) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== aD && "string" !== typeof aD) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== cD && "string" !== typeof cD) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const TD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("tags must be an object.");
        if (void 0 !== DD.title && "string" !== typeof DD.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== DD.description && "string" !== typeof DD.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== DD.artist && "string" !== typeof DD.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== DD.album && "string" !== typeof DD.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== DD.albumArtist && "string" !== typeof DD.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== DD.trackNumber && (!Number.isInteger(DD.trackNumber) || DD.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== DD.tracksTotal && (!Number.isInteger(DD.tracksTotal) || DD.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== DD.discNumber && (!Number.isInteger(DD.discNumber) || DD.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== DD.discsTotal && (!Number.isInteger(DD.discsTotal) || DD.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== DD.genre && "string" !== typeof DD.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== DD.date && (!(DD.date instanceof Date) || Number.isNaN(DD.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== DD.beatsPerMinute && (!Number.isInteger(DD.beatsPerMinute) || DD.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== DD.lyrics && "string" !== typeof DD.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== DD.images) {
          if (!Array.isArray(DD.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const ED of DD.images) {
            if (!ED || "object" !== typeof ED) throw new TypeError("Each image in tags.images must be an object.");
            if (!(ED.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof ED.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(ED.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== DD.comment && "string" !== typeof DD.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== DD.raw) {
          if (!DD.raw || "object" !== typeof DD.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const ED of Object.values(DD.raw))
            if (null !== ED && "string" !== typeof ED && (!Array.isArray(ED) || !ED.every((DD => "string" === typeof DD))) && !(ED instanceof Uint8Array) && !(ED instanceof mD) && !(ED instanceof kD) && !(0, cD.Sb)(ED)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      vD = DD => void 0 === DD.title && void 0 === DD.description && void 0 === DD.artist && void 0 === DD.album && void 0 === DD.albumArtist && void 0 === DD.trackNumber && void 0 === DD.tracksTotal && void 0 === DD.discNumber && void 0 === DD.discsTotal && void 0 === DD.genre && void 0 === DD.beatsPerMinute && void 0 === DD.date && void 0 === DD.lyrics && (!DD.images || 0 === DD.images.length) && void 0 === DD.comment && (void 0 === DD.raw || 0 === Object.keys(DD.raw).length),
      nD = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      sD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("disposition must be an object.");
        if (void 0 !== DD.default && "boolean" !== typeof DD.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== DD.primary && "boolean" !== typeof DD.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== DD.forced && "boolean" !== typeof DD.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== DD.original && "boolean" !== typeof DD.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== DD.commentary && "boolean" !== typeof DD.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== DD.hearingImpaired && "boolean" !== typeof DD.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== DD.visuallyImpaired && "boolean" !== typeof DD.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43655: (DD, ED, aD) => {
    function cD(DD) {
      if (!DD) throw new Error("Assertion failed.")
    }
    aD.d(ED, {
      $: () => oE,
      $b: () => jD,
      A: () => QD,
      Bc: () => ZD,
      Cb: () => CE,
      Cc: () => SD,
      E: () => ND,
      G: () => gD,
      Gb: () => IE,
      Gc: () => XE,
      H: () => GE,
      Jb: () => cE,
      Jc: () => lD,
      L: () => NE,
      Lc: () => hD,
      N: () => iD,
      Nb: () => KD,
      Nc: () => fD,
      O: () => cD,
      Ob: () => eD,
      Qb: () => AE,
      Qc: () => tE,
      S: () => oD,
      Sb: () => zE,
      Ub: () => jE,
      Uc: () => GD,
      Vb: () => VD,
      W: () => WE,
      Wb: () => nE,
      Wc: () => tD,
      X: () => RD,
      Xb: () => PE,
      Y: () => nD,
      Zc: () => xE,
      _: () => YD,
      _b: () => eE,
      _c: () => AD,
      bb: () => VE,
      bc: () => UD,
      bd: () => MD,
      db: () => qD,
      dd: () => wE,
      e: () => JD,
      fb: () => FD,
      fc: () => SE,
      h: () => HD,
      hb: () => kE,
      hd: () => KE,
      ib: () => sD,
      ic: () => pD,
      id: () => LE,
      jd: () => wD,
      kc: () => CD,
      l: () => TE,
      lb: () => xD,
      lc: () => TD,
      m: () => iE,
      mc: () => ME,
      n: () => vD,
      nb: () => dD,
      oc: () => EE,
      p: () => rD,
      pb: () => zD,
      pc: () => LD,
      qb: () => DE,
      rb: () => bE,
      s: () => kD,
      sc: () => bD,
      uc: () => WD,
      vb: () => BD,
      w: () => mE,
      wc: () => XD,
      xc: () => uD,
      yc: () => OD,
      zb: () => yE
    });
    const mD = Math.PI / 180,
      kD = 180 / Math.PI,
      TD = DD => {
        const ED = (DD % 360 + 360) % 360;
        if (0 === ED || 90 === ED || 180 === ED || 270 === ED) return ED;
        throw new Error(`Invalid rotation ${DD}.`)
      },
      vD = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      nD = (DD, ED, aD) => {
        const [cD, mD, , kD, TD] = DD, vD = Math.abs(cD) * ED + Math.abs(kD) * aD, nD = Math.abs(mD) * ED + Math.abs(TD) * aD;
        return CD(CD(yD(-ED / 2, -aD / 2), DD), yD(vD / 2, nD / 2))
      },
      sD = DD => {
        const [ED, aD] = DD, cD = Math.atan2(aD, ID(DD) ? -ED : ED);
        return TD(ZD(cD * kD, 90))
      },
      ID = DD => {
        const [ED, aD, , cD, mD] = DD;
        return ED * mD - aD * cD < 0
      },
      uD = DD => {
        const ED = DD * mD,
          aD = Math.round(Math.cos(ED)),
          cD = Math.round(Math.sin(ED));
        return [aD, cD, 0, -cD, aD, 0, 0, 0, 1]
      },
      yD = (DD, ED) => [1, 0, 0, 0, 1, 0, DD, ED, 1],
      SD = (DD, ED) => [DD, 0, 0, 0, ED, 0, 0, 0, 1],
      CD = (DD, ED) => {
        const aD = new Array(9);
        for (let cD = 0; cD < 3; cD++)
          for (let mD = 0; mD < 3; mD++) aD[3 * cD + mD] = DD[3 * cD] * ED[mD] + DD[3 * cD + 1] * ED[3 + mD] + DD[3 * cD + 2] * ED[6 + mD];
        return aD
      },
      FD = (DD, ED, aD, cD) => ({
        rotation: TD(DD + (ED ? -aD : aD)),
        flip: ED !== cD
      }),
      jD = DD => DD && DD[DD.length - 1],
      VD = DD => DD >= 0 && DD < 2 ** 32,
      eD = DD => DD >= -(2 ** 31) && DD < 2 ** 31,
      bD = DD => {
        let ED = 0;
        for (; 0 === DD.readBits(1) && ED < 32;) ED++;
        if (ED >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << ED) - 1 + DD.readBits(ED)
      },
      WD = DD => {
        const ED = bD(DD);
        return 0 === (1 & ED) ? -(ED >> 1) : ED + 1 >> 1
      },
      wD = (DD, ED, aD, cD) => {
        for (let mD = ED; mD < aD; mD++) {
          const ED = Math.floor(mD / 8);
          let kD = DD[ED];
          const TD = 7 - (7 & mD);
          kD &= ~(1 << TD), kD |= (cD & 1 << aD - mD - 1) >> aD - mD - 1 << TD, DD[ED] = kD
        }
      },
      MD = DD => DD.constructor === Uint8Array ? DD : ArrayBuffer.isView(DD) ? new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength) : new Uint8Array(DD),
      AD = DD => DD.constructor === DataView ? DD : ArrayBuffer.isView(DD) ? new DataView(DD.buffer, DD.byteOffset, DD.byteLength) : new DataView(DD),
      PD = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const ED = new Uint8Array(3 * DD.length);
          let aD = 0;
          for (let cD = 0; cD < DD.length; cD++) {
            let mD = DD.charCodeAt(cD);
            if (mD < 128) ED[aD++] = mD;
            else if (mD < 2048) ED[aD++] = 192 | mD >> 6, ED[aD++] = 128 | 63 & mD;
            else if (mD < 55296 || mD > 57343) ED[aD++] = 224 | mD >> 12, ED[aD++] = 128 | mD >> 6 & 63, ED[aD++] = 128 | 63 & mD;
            else {
              const kD = cD + 1 < DD.length ? DD.charCodeAt(cD + 1) : 0;
              mD < 56320 && kD >= 56320 && kD <= 57343 ? (mD = 65536 + (mD - 55296 << 10) + (kD - 56320), cD++, ED[aD++] = 240 | mD >> 18, ED[aD++] = 128 | mD >> 12 & 63, ED[aD++] = 128 | mD >> 6 & 63, ED[aD++] = 128 | 63 & mD) : (ED[aD++] = 239, ED[aD++] = 191, ED[aD++] = 189)
            }
          }
          return ED.slice(0, aD)
        }
      },
      ND = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const ED = DD.trim().toLowerCase();
          if ("utf-8" === ED || "utf8" === ED || "unicode-1-1-utf-8" === ED) this.encoding = "utf-8";
          else if ("utf-16le" === ED || "utf-16" === ED) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== ED) throw new RangeError(`The encoding label provided ('${DD}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(DD) {
          const ED = DD ? MD(DD) : new Uint8Array(0),
            aD = [];
          if ("utf-8" === this.encoding) {
            let DD = ED.length >= 3 && 239 === ED[0] && 187 === ED[1] && 191 === ED[2] ? 3 : 0;
            for (; DD < ED.length;) {
              const cD = ED[DD];
              if (cD < 128) {
                aD.push(cD), DD++;
                continue
              }
              let mD, kD;
              if (cD >= 194 && cD < 224) mD = 1, kD = 31 & cD;
              else if (cD >= 224 && cD < 240) mD = 2, kD = 15 & cD;
              else {
                if (!(cD >= 240 && cD < 245)) {
                  aD.push(65533), DD++;
                  continue
                }
                mD = 3, kD = 7 & cD
              }
              let TD = 224 === cD ? 160 : 240 === cD ? 144 : 128,
                vD = 237 === cD ? 159 : 244 === cD ? 143 : 191,
                nD = 1;
              for (; nD <= mD; nD++) {
                const aD = DD + nD < ED.length ? ED[DD + nD] : 0;
                if (aD < TD || aD > vD) break;
                kD = kD << 6 | 63 & aD, TD = 128, vD = 191
              }
              DD += nD, nD <= mD ? aD.push(65533) : kD >= 65536 ? (kD -= 65536, aD.push(55296 | kD >> 10, 56320 | 1023 & kD)) : aD.push(kD)
            }
          } else {
            const DD = "utf-16le" === this.encoding,
              cD = DD ? 255 : 254,
              mD = DD ? 254 : 255;
            let kD = ED.length >= 2 && ED[0] === cD && ED[1] === mD ? 2 : 0;
            for (; kD + 1 < ED.length;) {
              const cD = DD ? ED[kD] | ED[kD + 1] << 8 : ED[kD] << 8 | ED[kD + 1];
              if (kD += 2, cD >= 55296 && cD <= 56319) {
                const mD = kD + 1 < ED.length ? DD ? ED[kD] | ED[kD + 1] << 8 : ED[kD] << 8 | ED[kD + 1] : -1;
                mD >= 56320 && mD <= 57343 ? (aD.push(cD, mD), kD += 2) : aD.push(65533)
              } else cD >= 56320 && cD <= 57343 ? aD.push(65533) : aD.push(cD)
            }
            kD < ED.length && aD.push(65533)
          }
          let cD = "";
          for (let mD = 0; mD < aD.length; mD += 8192) cD += String.fromCharCode(...aD.slice(mD, mD + 8192));
          return cD
        }
      },
      GD = new ND,
      tD = new PD,
      KD = DD => {
        for (let ED = 0; ED < DD.length; ED++) {
          if (DD.charCodeAt(ED) > 255) return !1
        }
        return !0
      },
      HD = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      QD = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      rD = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      qD = DD => !DD || null == DD.primaries && null == DD.transfer && null == DD.matrix && null == DD.fullRange,
      BD = DD => DD instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && DD instanceof SharedArrayBuffer || ArrayBuffer.isView(DD);
    class JD {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let DD;
        const ED = new Promise((ED => {
            let aD = !1;
            DD = () => {
              aD || (ED(), this.pending--, aD = !0)
            }
          })),
          aD = this.currentPromise;
        return this.currentPromise = ED, this.pending++, await aD, DD
      }
    }
    const RD = DD => [...DD].map((DD => DD.toString(16).padStart(2, "0"))).join(""),
      XD = DD => (DD = (DD = (DD = (DD = (DD = DD >> 1 & 1431655765 | (1431655765 & DD) << 1) >> 2 & 858993459 | (858993459 & DD) << 2) >> 4 & 252645135 | (252645135 & DD) << 4) >> 8 & 16711935 | (16711935 & DD) << 8) >> 16 & 65535 | (65535 & DD) << 16) >>> 0,
      oD = (DD, ED, aD) => {
        let cD = 0,
          mD = DD.length - 1,
          kD = -1;
        for (; cD <= mD;) {
          const TD = cD + (mD - cD + 1) / 2 | 0;
          aD(DD[TD]) <= ED ? (kD = TD, cD = TD + 1) : mD = TD - 1
        }
        return kD
      },
      LD = () => {
        let DD, ED;
        return {
          promise: new Promise(((aD, cD) => {
            DD = aD, ED = cD
          })),
          resolve: DD,
          reject: ED
        }
      },
      xD = (DD, ED) => {
        for (let aD = DD.length - 1; aD >= 0; aD--)
          if (ED(DD[aD])) return aD;
        return -1
      },
      iD = DD => {
        throw new Error(`Unexpected value: ${DD}`)
      },
      zD = (DD, ED, aD) => {
        const cD = DD.getUint8(ED),
          mD = DD.getUint8(ED + 1),
          kD = DD.getUint8(ED + 2);
        return aD ? cD | mD << 8 | kD << 16 : cD << 16 | mD << 8 | kD
      },
      fD = (DD, ED, aD, cD) => {
        aD >>>= 0, aD &= 16777215, cD ? (DD.setUint8(ED, 255 & aD), DD.setUint8(ED + 1, aD >>> 8 & 255), DD.setUint8(ED + 2, aD >>> 16 & 255)) : (DD.setUint8(ED, aD >>> 16 & 255), DD.setUint8(ED + 1, aD >>> 8 & 255), DD.setUint8(ED + 2, 255 & aD))
      },
      lD = (DD, ED, aD, cD) => {
        (aD = YD(aD, -8388608, 8388607)) < 0 && (aD = aD + 16777216 & 16777215), fD(DD, ED, aD, cD)
      },
      hD = (DD, ED, aD, cD) => {
        cD ? (DD.setUint32(ED + 0, aD, !0), DD.setInt32(ED + 4, Math.floor(aD / 2 ** 32), !0)) : (DD.setInt32(ED + 0, Math.floor(aD / 2 ** 32), !0), DD.setUint32(ED + 4, aD, !0))
      },
      YD = (DD, ED, aD) => Math.max(ED, Math.min(aD, DD)),
      UD = (DD, ED, aD) => DD + (ED - DD) * aD,
      pD = (DD, ED) => DD - Math.floor(DD / ED) * ED,
      gD = "und",
      ZD = (DD, ED) => Math.round(DD / ED) * ED,
      OD = (DD, ED) => Math.round(DD * ED) / ED,
      dD = (DD, ED) => Math.floor(DD * ED) / ED,
      DE = DD => {
        let ED = 0;
        for (; DD;) ED++, DD >>= 1;
        return ED
      },
      EE = DD => {
        let ED = 0;
        for (; 0 !== DD;) DD &= DD - 1, ED++;
        return ED
      },
      aE = /^[a-z]{3}$/,
      cE = DD => aE.test(DD),
      mE = 1e6 * (1 + Number.EPSILON),
      kE = (DD, ED) => {
        const aD = DD < 0 ? -1 : 1;
        let cD = 0,
          mD = 1,
          kD = 1,
          TD = 0,
          vD = DD = Math.abs(DD);
        for (;;) {
          const DD = Math.floor(vD),
            nD = DD * kD + cD,
            sD = DD * TD + mD;
          if (sD > ED) return {
            num: aD * kD,
            den: TD
          };
          if (cD = kD, mD = TD, kD = nD, TD = sD, vD = 1 / (vD - DD), !isFinite(vD)) break
        }
        return {
          num: aD * kD,
          den: TD
        }
      };
    class TE {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(DD) {
        return this.currentPromise = this.currentPromise.then(DD)
      }
    }
    let vE = null;
    const nE = () => null !== vE ? vE : vE = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let sE = null;
    const IE = () => null !== sE ? sE : sE = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let uE = null;
    const yE = () => null !== uE ? uE : uE = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const SE = DD => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${DD} is not available in this environment.` : `${DD} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      CE = DD => DD instanceof DOMException && "QuotaExceededError" === DD.name && /reclaimed/i.test(DD.message),
      FE = (async () => {})().constructor,
      jE = DD => DD instanceof FE || DD instanceof Promise || "function" === typeof DD?.then,
      VE = (DD, ED) => -1 !== DD ? DD : ED,
      eE = function*(DD) {
        for (const ED in DD) {
          const aD = DD[ED];
          void 0 !== aD && (yield {
            key: ED,
            value: aD
          })
        }
      },
      bE = DD => {
        switch (DD.toLowerCase()) {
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
      WE = DD => {
        let ED = "";
        for (let aD = 0; aD < DD.length; aD++) ED += String.fromCharCode(DD[aD]);
        return btoa(ED)
      },
      wE = (DD, ED) => {
        if (DD.length !== ED.length) return !1;
        for (let aD = 0; aD < DD.length; aD++)
          if (DD[aD] !== ED[aD]) return !1;
        return !0
      },
      ME = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      AE = DD => "number" === typeof DD && !Number.isNaN(DD),
      PE = (DD, ED) => {
        if (ED.includes("://")) return ED;
        if (DD.includes("://")) {
          const ED = DD.indexOf("?"); - 1 !== ED && (DD = DD.slice(0, ED))
        }
        let aD;
        if (ED.startsWith("/")) {
          const cD = DD.indexOf("://");
          if (-1 === cD) aD = ED;
          else {
            const mD = DD.indexOf("/", cD + 3);
            aD = -1 === mD ? DD + ED : DD.slice(0, mD) + ED
          }
        } else {
          const cD = DD.lastIndexOf("/");
          aD = -1 === cD ? ED : DD.slice(0, cD + 1) + ED
        }
        let cD = "";
        const mD = aD.indexOf("://");
        if (-1 !== mD) {
          const DD = aD.indexOf("/", mD + 3); - 1 !== DD && (cD = aD.slice(0, DD), aD = aD.slice(DD))
        }
        const kD = aD.split("/"),
          TD = [];
        for (const vD of kD) ".." === vD ? TD.pop() : "." !== vD && TD.push(vD);
        return cD + TD.join("/")
      },
      NE = (DD, ED) => {
        let aD = -1,
          cD = 1 / 0;
        for (let mD = 0; mD < DD.length; mD++) {
          const kD = ED(DD[mD]);
          kD < cD && (cD = kD, aD = mD)
        }
        return aD
      },
      GE = (DD, ED) => {
        let aD = -1,
          cD = -1 / 0;
        for (let mD = 0; mD < DD.length; mD++) {
          const kD = ED(DD[mD]);
          kD > cD && (cD = kD, aD = mD)
        }
        return aD
      },
      tE = DD => {
        cD(Number.isInteger(DD.num)), cD(Number.isInteger(DD.den)), cD(0 !== DD.den);
        let ED = Math.abs(DD.num),
          aD = Math.abs(DD.den);
        for (; 0 !== aD;) {
          const DD = ED % aD;
          ED = aD, aD = DD
        }
        const mD = ED || 1;
        return {
          num: DD.num / mD,
          den: DD.den / mD
        }
      },
      KE = (DD, ED) => {
        if ("object" !== typeof DD || !DD) throw new TypeError(`${ED} must be an object.`);
        if (!Number.isInteger(DD.left) || DD.left < 0) throw new TypeError(`${ED}.left must be a non-negative integer.`);
        if (!Number.isInteger(DD.top) || DD.top < 0) throw new TypeError(`${ED}.top must be a non-negative integer.`);
        if (!Number.isInteger(DD.width) || DD.width < 0) throw new TypeError(`${ED}.width must be a non-negative integer.`);
        if (!Number.isInteger(DD.height) || DD.height < 0) throw new TypeError(`${ED}.height must be a non-negative integer.`)
      };
    let HE, QE = 1;
    const rE = new Map,
      qE = new Map,
      BE = () => "undefined" === typeof window,
      JE = () => {
        const DD = new Map,
          ED = new Map;
        self.onmessage = aD => {
          const cD = aD.data;
          switch (cD.type) {
            case "set-timeout": {
              const ED = setTimeout((() => {
                DD.delete(cD.timerId), self.postMessage({
                  type: "fire",
                  timerId: cD.timerId
                })
              }), cD.delay);
              DD.set(cD.timerId, ED)
            }
            break;
            case "set-interval": {
              const DD = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: cD.timerId
                })
              }), cD.delay);
              ED.set(cD.timerId, DD)
            }
            break;
            case "clear-timeout": {
              const ED = DD.get(cD.timerId);
              void 0 !== ED && (clearTimeout(ED), DD.delete(cD.timerId))
            }
            break;
            case "clear-interval": {
              const DD = ED.get(cD.timerId);
              void 0 !== DD && (clearInterval(DD), ED.delete(cD.timerId))
            }
          }
        }
      },
      RE = () => {
        if (HE) return HE;
        const DD = `(${JE.toString()})();`,
          ED = URL.createObjectURL(new Blob([DD], {
            type: "text/javascript"
          }));
        return HE = new Worker(ED), URL.revokeObjectURL(ED), HE.onmessage = DD => {
          const ED = DD.data,
            aD = rE.get(ED.timerId);
          if (aD) return rE.delete(ED.timerId), void aD();
          const cD = qE.get(ED.timerId);
          cD && cD()
        }, HE
      },
      XE = (DD, ED) => {
        if (BE()) return {
          id: setInterval(DD, ED)
        };
        const aD = QE++;
        return qE.set(aD, (() => {
          DD()
        })), RE().postMessage({
          type: "set-interval",
          timerId: aD,
          delay: ED
        }), {
          id: aD
        }
      },
      oE = DD => {
        BE() ? clearInterval(DD.id) : (cD("number" === typeof DD.id), qE.delete(DD.id), RE().postMessage({
          type: "clear-interval",
          timerId: DD.id
        }))
      },
      LE = DD => new Promise((ED => setTimeout(ED, DD))),
      xE = DD => Array.isArray(DD) ? DD : [DD];
    class iE {
      constructor() {
        this._listeners = new Map
      }
      on(DD, ED, aD) {
        this._listeners.has(DD) || this._listeners.set(DD, new Set);
        const cD = {
          fn: ED,
          once: aD?.once ?? !1
        };
        return this._listeners.get(DD).add(cD), () => {
          this._listeners.get(DD)?.delete(cD)
        }
      }
      _emit() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        const [cD, mD] = ED, kD = this._listeners.get(cD);
        if (kD)
          for (const vD of kD) {
            try {
              vD.fn(mD)
            } catch (TD) {
              console.error(TD)
            }
            vD.once && kD.delete(vD)
          }
      }
    }
    const zE = DD => null !== DD && "object" === typeof DD && Object.getPrototypeOf(DD) === Object.prototype && Object.values(DD).every((DD => "string" === typeof DD))
  },
  43661: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => Ra,
      e: () => Xa,
      g: () => Ja,
      k: () => qa,
      o: () => La
    });
    var cD = aD(43670),
      mD = aD(43681);
    var kD;
    ! function(DD) {
      DD[DD.FrameCount = 1] = "FrameCount", DD[DD.FileSize = 2] = "FileSize", DD[DD.Toc = 4] = "Toc"
    }(kD || (kD = {}));
    var TD = aD(43692),
      vD = aD(43655);
    class nD {
      constructor(DD, ED, aD, cD, mD) {
        this.bytes = DD, this.view = ED, this.offset = aD, this.start = cD, this.end = mD, this.bufferPos = cD - aD
      }
      static tempFromBytes(DD) {
        return new nD(DD, (0, vD._c)(DD), 0, 0, DD.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(DD) {
        this.bufferPos = DD - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(DD) {
        this.bufferPos += DD
      }
      slice(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - DD;
        if (DD < this.start || DD + ED > this.end) throw new RangeError("Slicing outside of original slice.");
        return new nD(this.bytes, this.view, this.offset, DD, DD + ED)
      }
    }
    const sD = (DD, ED) => {
        if (DD.filePos < DD.start || DD.filePos + ED > DD.end) throw new RangeError(`Tried reading [${DD.filePos}, ${DD.filePos+ED}), but slice is [${DD.start}, ${DD.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      ID = (DD, ED) => {
        sD(DD, ED);
        const aD = DD.bytes.subarray(DD.bufferPos, DD.bufferPos + ED);
        return DD.bufferPos += ED, aD
      };
    var uD, yD;
    ! function(DD) {
      DD[DD.Unsynchronisation = 128] = "Unsynchronisation", DD[DD.ExtendedHeader = 64] = "ExtendedHeader", DD[DD.ExperimentalIndicator = 32] = "ExperimentalIndicator", DD[DD.Footer = 16] = "Footer"
    }(uD || (uD = {})),
    function(DD) {
      DD[DD.ISO_8859_1 = 0] = "ISO_8859_1", DD[DD.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", DD[DD.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", DD[DD.UTF_8 = 3] = "UTF_8"
    }(yD || (yD = {}));
    var SD = aD(43658);
    class CD {
      constructor(DD) {
        this.mutex = new vD.e, this.trackTimestampInfo = new WeakMap, this.output = DD
      }
      onTrackClose(DD) {}
      validateTimestamp(DD, ED, aD) {
        let cD = this.trackTimestampInfo.get(DD);
        if (cD) {
          if (aD && (cD.maxTimestampBeforeLastKeyPacket = cD.maxTimestamp), null !== cD.maxTimestampBeforeLastKeyPacket && ED < cD.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ED}s, but largest timestamp is ${cD.maxTimestampBeforeLastKeyPacket}s.`);
          cD.maxTimestamp = Math.max(cD.maxTimestamp, ED)
        } else {
          if (!aD) throw new Error("First packet must be a key packet.");
          cD = {
            maxTimestamp: ED,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(DD, cD)
        }
      }
    }
    var FD = aD(43689),
      jD = aD(43672);
    var VD = aD(43698),
      eD = aD(43695);
    class bD {
      constructor(DD) {
        this.writer = DD, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(DD) {
        this.helperView.setUint32(0, DD, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(DD) {
        this.helperView.setUint32(0, Math.floor(DD / 2 ** 32), !1), this.helperView.setUint32(4, DD, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(DD) {
        for (let ED = 0; ED < DD.length; ED++) this.helperView.setUint8(ED % 8, DD.charCodeAt(ED)), ED % 8 === 7 && this.writer.write(this.helper);
        DD.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, DD.length % 8))
      }
      writeBox(DD) {
        if (this.offsets.set(DD, this.writer.getPos()), DD.contents && !DD.children) this.writeBoxHeader(DD, DD.size ?? DD.contents.byteLength + 8), this.writer.write(DD.contents);
        else {
          const ED = this.writer.getPos();
          if (this.writeBoxHeader(DD, 0), DD.contents && this.writer.write(DD.contents), DD.children)
            for (const mD of DD.children) mD && this.writeBox(mD);
          const aD = this.writer.getPos(),
            cD = DD.size ?? aD - ED;
          this.writer.seek(ED), this.writeBoxHeader(DD, cD), this.writer.seek(aD)
        }
      }
      writeBoxHeader(DD, ED) {
        this.writeU32(DD.largeSize ? 1 : ED), this.writeAscii(DD.type), DD.largeSize && this.writeU64(ED)
      }
      measureBoxHeader(DD) {
        return 8 + (DD.largeSize ? 8 : 0)
      }
      patchBox(DD) {
        const ED = this.offsets.get(DD);
        (0, vD.O)(void 0 !== ED);
        const aD = this.writer.getPos();
        this.writer.seek(ED), this.writeBox(DD), this.writer.seek(aD)
      }
      measureBox(DD) {
        if (DD.contents && !DD.children) {
          return this.measureBoxHeader(DD) + DD.contents.byteLength
        } {
          let ED = this.measureBoxHeader(DD);
          if (DD.contents && (ED += DD.contents.byteLength), DD.children)
            for (const aD of DD.children) aD && (ED += this.measureBox(aD));
          return ED
        }
      }
    }
    const WD = new Uint8Array(8),
      wD = new DataView(WD.buffer),
      MD = DD => [(DD % 256 + 256) % 256],
      AD = DD => (wD.setUint16(0, DD, !1), [WD[0], WD[1]]),
      PD = DD => (wD.setInt16(0, DD, !1), [WD[0], WD[1]]),
      ND = DD => (wD.setUint32(0, DD, !1), [WD[1], WD[2], WD[3]]),
      GD = DD => (wD.setUint32(0, DD, !1), [WD[0], WD[1], WD[2], WD[3]]),
      tD = DD => (wD.setInt32(0, DD, !1), [WD[0], WD[1], WD[2], WD[3]]),
      KD = DD => (wD.setUint32(0, Math.floor(DD / 2 ** 32), !1), wD.setUint32(4, DD, !1), [WD[0], WD[1], WD[2], WD[3], WD[4], WD[5], WD[6], WD[7]]),
      HD = DD => (wD.setInt32(0, Math.floor(DD / 2 ** 32), !1), wD.setUint32(4, DD, !1), [WD[0], WD[1], WD[2], WD[3], WD[4], WD[5], WD[6], WD[7]]),
      QD = DD => (wD.setInt16(0, 256 * DD, !1), [WD[0], WD[1]]),
      rD = DD => (wD.setInt32(0, 65536 * DD, !1), [WD[0], WD[1], WD[2], WD[3]]),
      qD = DD => (wD.setInt32(0, 2 ** 30 * DD, !1), [WD[0], WD[1], WD[2], WD[3]]),
      BD = (DD, ED) => {
        const aD = [];
        let cD = DD;
        do {
          let DD = 127 & cD;
          cD >>= 7, aD.length > 0 && (DD |= 128), aD.push(DD), void 0 !== ED && ED--
        } while (cD > 0 || ED);
        return aD.reverse()
      },
      JD = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const aD = Array(DD.length).fill(null).map(((ED, aD) => DD.charCodeAt(aD)));
        return ED && aD.push(0), aD
      },
      RD = DD => [rD(DD[0]), rD(DD[1]), qD(DD[2]), rD(DD[3]), rD(DD[4]), qD(DD[5]), rD(DD[6]), rD(DD[7]), qD(DD[8])],
      XD = (DD, ED, aD) => ({
        type: DD,
        contents: ED && new Uint8Array(ED.flat(10)),
        children: aD
      }),
      oD = (DD, ED, aD, cD, mD) => XD(DD, [MD(ED), ND(aD), cD ?? []], mD),
      LD = () => XD("styp", [JD("iso5"), GD(0), JD("iso5"), JD("iso6"), JD("mp41"), JD("cmfc"), JD("dash")]),
      xD = (DD, ED) => {
        const aD = Math.max(0, DD.minWrittenTimestamp);
        let cD = Math.max(0, DD.maxWrittenEndTimestamp - aD);
        return Number.isFinite(cD) || (cD = 0), oD("sidx", 1, 0, [GD(1), GD(Ia), KD(ya(aD, Ia)), KD(0), AD(0), AD(1), GD(2147483647 & ED), GD(ya(cD, Ia)), GD(0)])
      },
      iD = DD => ({
        type: "mdat",
        largeSize: DD
      }),
      zD = DD => XD("moov", void 0, [fD(DD.creationTime, DD.trackDatas), ...DD.trackDatas.map((ED => lD(ED, DD.creationTime))), DD.isFragmented ? QE(DD.trackDatas) : null, hE(DD)]),
      fD = (DD, ED) => {
        const aD = Math.max(0, ...ED.map((DD => Math.max(0, ya(Sa(DD), Ia) + ya(DD.startTimestampOffset ?? 0, Ia))))),
          cD = Math.max(0, ...ED.map((DD => DD.track.id))) + 1,
          mD = !(0, vD.Vb)(DD) || !(0, vD.Vb)(aD),
          kD = mD ? KD : GD;
        return oD("mvhd", +mD, 0, [kD(DD), kD(DD), GD(Ia), kD(aD), rD(1), QD(1), Array(10).fill(0), RD(vD.n), Array(24).fill(0), GD(cD)])
      },
      lD = (DD, ED) => {
        const aD = ua(DD),
          cD = null !== DD.startTimestampOffset && 0 !== DD.startTimestampOffset;
        return XD("trak", void 0, [hD(DD, ED), cD ? YD(DD) : null, UD(DD, ED), void 0 !== aD.name ? XD("udta", void 0, [XD("name", [...vD.Wc.encode(aD.name)])]) : null])
      },
      hD = (DD, ED) => {
        const aD = Math.max(0, ya(Sa(DD), Ia) + ya(DD.startTimestampOffset ?? 0, Ia)),
          cD = !(0, vD.Vb)(ED) || !(0, vD.Vb)(aD),
          mD = cD ? KD : GD;
        let kD;
        if ("video" === DD.type && DD.track.metadata.transformationMatrix) kD = DD.track.metadata.transformationMatrix;
        else if ("video" === DD.type) {
          const {
            rotation: ED,
            flip: aD
          } = DD.track.metadata, cD = (0, vD.kc)((0, vD.xc)(ED ?? 0), (0, vD.Cc)(aD ? -1 : 1, 1));
          kD = (0, vD.Y)(cD, DD.info.width, DD.info.height)
        } else kD = vD.n;
        let TD = 2;
        !1 !== DD.track.metadata.disposition?.default && (TD |= 1);
        const nD = "video" === DD.type ? 0 : "audio" === DD.type ? 1 : "subtitle" === DD.type ? 2 : (0, vD.N)(DD);
        return oD("tkhd", +cD, TD, [mD(ED), mD(ED), GD(DD.track.id), GD(0), mD(aD), Array(8).fill(0), AD(0), AD(nD), QD("audio" === DD.type ? 1 : 0), AD(0), RD(kD), rD("video" === DD.type ? DD.info.width : 0), rD("video" === DD.type ? DD.info.height : 0)])
      },
      YD = DD => {
        const ED = DD.startTimestampOffset;
        if ((0, vD.O)(null !== ED), ED > 0) {
          const aD = ya(ED, Ia),
            cD = ya(Sa(DD), Ia),
            mD = !(0, vD.Vb)(aD) || !(0, vD.Vb)(cD),
            kD = mD ? KD : GD,
            TD = mD ? HD : tD;
          return XD("edts", void 0, [oD("elst", mD ? 1 : 0, 0, [GD(2), kD(aD), TD(-1), rD(1), kD(cD), TD(0), rD(1)])])
        } {
          const aD = ya(-ED, DD.timescale),
            cD = Math.max(0, ya(Sa(DD), Ia) + ya(ED, Ia)),
            mD = !(0, vD.Ob)(aD) || !(0, vD.Vb)(cD),
            kD = mD ? KD : GD,
            TD = mD ? HD : tD;
          return XD("edts", void 0, [oD("elst", mD ? 1 : 0, 0, [GD(1), kD(cD), TD(aD), rD(1)])])
        }
      },
      UD = (DD, ED) => XD("mdia", void 0, [pD(DD, ED), OD(!0, gD[DD.type], ZD[DD.type]), dD(DD)]),
      pD = (DD, ED) => {
        const aD = ya(Sa(DD), DD.timescale),
          cD = !(0, vD.Vb)(ED) || !(0, vD.Vb)(aD),
          mD = cD ? KD : GD;
        return oD("mdhd", +cD, 0, [mD(ED), mD(ED), GD(DD.timescale), mD(aD), AD(Ta(DD.track.metadata.languageCode ?? vD.G)), AD(0)])
      },
      gD = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      ZD = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      OD = function(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return oD("hdlr", 0, 0, [DD ? JD("mhlr") : GD(0), JD(ED), JD(cD), GD(0), GD(0), JD(aD, !0)])
      },
      dD = DD => XD("minf", void 0, [DE[DD.type](), EE(), mE(DD)]),
      DE = {
        video: () => oD("vmhd", 0, 1, [AD(0), AD(0), AD(0), AD(0)]),
        audio: () => oD("smhd", 0, 0, [AD(0), AD(0)]),
        subtitle: () => oD("nmhd", 0, 0)
      },
      EE = () => XD("dinf", void 0, [aE()]),
      aE = () => oD("dref", 0, 0, [GD(1)], [cE()]),
      cE = () => oD("url ", 0, 1),
      mE = DD => {
        const ED = DD.compositionTimeOffsetTable.length > 1 || DD.compositionTimeOffsetTable.some((DD => 0 !== DD.sampleCompositionTimeOffset));
        return XD("stbl", void 0, [kE(DD), AE(DD), ED ? KE(DD) : null, ED ? HE(DD) : null, NE(DD), GE(DD), tE(DD), PE(DD)])
      },
      kE = DD => {
        let ED;
        if ("video" === DD.type) ED = TE(Da(DD.track.source._codec, DD.info.decoderConfig.codec), DD);
        else if ("audio" === DD.type) {
          const aD = aa(DD.track.source._codec, DD.info.decoderConfig.codec, DD.muxer.isQuickTime);
          (0, vD.O)(aD), ED = uE(aD, DD)
        } else "subtitle" === DD.type && (ED = ME(ma[DD.track.source._codec], DD));
        return (0, vD.O)(ED), oD("stsd", 0, 0, [GD(1)], [ED])
      },
      TE = (DD, ED) => XD(DD, [Array(6).fill(0), AD(1), AD(0), AD(0), Array(12).fill(0), AD(ED.info.width), AD(ED.info.height), GD(4718592), GD(4718592), GD(0), AD(1), MD(eD.d.length), JD(eD.d), Array(31 - eD.d.length).fill(0), AD(ED.info.hasAlphaChannel ? 32 : 24), PD(65535)], [Ea[ED.track.source._codec]?.(ED) ?? null, nE(ED), (0, vD.db)(ED.info.decoderConfig.colorSpace) ? null : sE(ED), vE(ED)]),
      vE = DD => 0 === DD.avgBitrate && 0 === DD.maxBitrate ? null : XD("btrt", [GD(0), GD(DD.maxBitrate), GD(DD.avgBitrate)]),
      nE = DD => DD.info.pixelAspectRatio.num === DD.info.pixelAspectRatio.den ? null : XD("pasp", [GD(DD.info.pixelAspectRatio.num), GD(DD.info.pixelAspectRatio.den)]),
      sE = DD => {
        const ED = DD.info.decoderConfig.colorSpace;
        return XD("colr", [JD(DD.muxer.isQuickTime ? "nclc" : "nclx"), AD(null != ED?.primaries ? vD.h[ED.primaries] : 2), AD(null != ED?.transfer ? vD.A[ED.transfer] : 2), AD(null != ED?.matrix ? vD.p[ED.matrix] : 2), DD.muxer.isQuickTime ? [] : MD((ED?.fullRange ? 1 : 0) << 7)])
      },
      IE = DD => {
        if (!DD.info.decoderConfig) return null;
        const ED = DD.info.decoderConfig,
          aD = ED.codec.split("."),
          cD = Number(aD[1]),
          mD = Number(aD[2]),
          kD = (Number(aD[3]) << 4) + ((aD[4] ? Number(aD[4]) : 1) << 1) + (aD[8] ? Number(aD[8]) : Number(ED.colorSpace?.fullRange ?? 0)),
          TD = aD[5] ? Number(aD[5]) : ED.colorSpace?.primaries ? vD.h[ED.colorSpace.primaries] : 1,
          nD = aD[6] ? Number(aD[6]) : ED.colorSpace?.transfer ? vD.A[ED.colorSpace.transfer] : 1,
          sD = aD[7] ? Number(aD[7]) : ED.colorSpace?.matrix ? vD.p[ED.colorSpace.matrix] : 1;
        return oD("vpcC", 1, 0, [MD(cD), MD(mD), MD(kD), MD(TD), MD(nD), MD(sD), AD(0)])
      },
      uE = (DD, ED) => {
        let aD, cD = 0,
          kD = 16;
        const TD = mD.n.includes(ED.track.source._codec);
        if (TD) {
          const DD = ED.track.source._codec,
            {
              sampleSize: aD
            } = (0, mD.V)(DD);
          kD = 8 * aD, kD > 16 && (cD = 1)
        }
        if (ED.muxer.isQuickTime && (cD = 1), 0 === cD) aD = [Array(6).fill(0), AD(1), AD(cD), AD(0), GD(0), AD(ED.info.numberOfChannels), AD(kD), AD(0), AD(0), AD(ED.info.sampleRate < 65536 ? ED.info.sampleRate : 0), AD(0)];
        else {
          const DD = TD ? 0 : -2;
          aD = [Array(6).fill(0), AD(1), AD(cD), AD(0), GD(0), AD(ED.info.numberOfChannels), AD(Math.min(kD, 16)), PD(DD), AD(0), AD(ED.info.sampleRate < 65536 ? ED.info.sampleRate : 0), AD(0), TD ? [GD(1), GD(kD / 8), GD(ED.info.numberOfChannels * kD / 8)] : [GD(0), GD(0), GD(0)], GD(2)]
        }
        return XD(DD, aD, [ca(ED.track.source._codec, ED.muxer.isQuickTime)?.(ED) ?? null, vE(ED)])
      },
      yE = DD => {
        let ED;
        switch (DD.track.source._codec) {
          case "aac":
            ED = 64;
            break;
          case "mp3":
            ED = 107;
            break;
          case "vorbis":
            ED = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${DD.track.source._codec}`)
        }
        let aD = [...MD(ED), ...MD(21), ...ND(0), ...GD(DD.maxBitrate), ...GD(DD.avgBitrate)];
        if (DD.info.decoderConfig.description) {
          const ED = (0, vD.bd)(DD.info.decoderConfig.description);
          aD = [...aD, ...MD(5), ...BD(ED.byteLength), ...ED]
        }
        return aD = [...AD(1), ...MD(0), ...MD(4), ...BD(aD.length), ...aD, ...MD(6), ...MD(1), ...MD(2)], aD = [...MD(3), ...BD(aD.length), ...aD], oD("esds", 0, 0, aD)
      },
      SE = DD => XD("wave", void 0, [CE(DD), FE(DD), XD("\0\0\0\0")]),
      CE = DD => XD("frma", [JD(aa(DD.track.source._codec, DD.info.decoderConfig.codec, DD.muxer.isQuickTime))]),
      FE = DD => {
        const {
          littleEndian: ED
        } = (0, mD.V)(DD.track.source._codec);
        return XD("enda", [AD(+ED)])
      },
      jE = DD => {
        let ED = DD.info.numberOfChannels,
          aD = 3840,
          cD = DD.info.sampleRate,
          mD = 0,
          kD = 0,
          TD = new Uint8Array(0);
        const nD = DD.info.decoderConfig?.description;
        if (nD) {
          (0, vD.O)(nD.byteLength >= 18);
          const DD = (0, vD.bd)(nD),
            sD = (0, FD.lb)(DD);
          ED = sD.outputChannelCount, aD = sD.preSkip, cD = sD.inputSampleRate, mD = sD.outputGain, kD = sD.channelMappingFamily, sD.channelMappingTable && (TD = sD.channelMappingTable)
        }
        return XD("dOps", [MD(0), MD(ED), AD(aD), GD(cD), PD(mD), MD(kD), ...TD])
      },
      VE = DD => {
        const ED = DD.info.decoderConfig?.description;
        (0, vD.O)(ED);
        const aD = (0, vD.bd)(ED);
        return oD("dfLa", 0, 0, [...aD.subarray(4)])
      },
      eE = DD => {
        const {
          littleEndian: ED,
          sampleSize: aD
        } = (0, mD.V)(DD.track.source._codec);
        return oD("pcmC", 0, 0, [MD(+ED), MD(8 * aD)])
      },
      bE = DD => {
        (0, vD.O)(DD.info.primingPacket);
        const ED = (0, FD.db)(DD.info.primingPacket.data);
        if (!ED) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const aD = new Uint8Array(3),
          cD = new jD.c(aD);
        return cD.writeBits(2, ED.fscod), cD.writeBits(5, ED.bsid), cD.writeBits(3, ED.bsmod), cD.writeBits(3, ED.acmod), cD.writeBits(1, ED.lfeon), cD.writeBits(5, ED.bitRateCode), cD.writeBits(5, 0), XD("dac3", [...aD])
      },
      WE = DD => {
        (0, vD.O)(DD.info.primingPacket);
        const ED = (0, FD.hb)(DD.info.primingPacket.data);
        if (!ED) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let aD = 16;
        for (const TD of ED.substreams) aD += 23, TD.numDepSub > 0 ? aD += 9 : aD += 1;
        const cD = Math.ceil(aD / 8),
          mD = new Uint8Array(cD),
          kD = new jD.c(mD);
        kD.writeBits(13, ED.dataRate), kD.writeBits(3, ED.substreams.length - 1);
        for (const TD of ED.substreams) kD.writeBits(2, TD.fscod), kD.writeBits(5, TD.bsid), kD.writeBits(1, 0), kD.writeBits(1, 0), kD.writeBits(3, TD.bsmod), kD.writeBits(3, TD.acmod), kD.writeBits(1, TD.lfeon), kD.writeBits(3, 0), kD.writeBits(4, TD.numDepSub), TD.numDepSub > 0 ? kD.writeBits(9, TD.chanLoc) : kD.writeBits(1, 0);
        return XD("dec3", [...mD])
      },
      wE = DD => {
        (0, vD.O)(DD.info.primingPacket);
        const ED = (0, FD.eb)(DD.info.primingPacket.data);
        if (!ED) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return XD("ddts", [...(0, FD.u)(ED)])
      },
      ME = (DD, ED) => XD(DD, [Array(6).fill(0), AD(1)], [ka[ED.track.source._codec](ED), vE(ED)]),
      AE = DD => oD("stts", 0, 0, [GD(DD.timeToSampleTable.length), DD.timeToSampleTable.map((DD => [GD(DD.sampleCount), GD(DD.sampleDelta)]))]),
      PE = DD => {
        if (DD.samples.every((DD => "key" === DD.type))) return null;
        const ED = [...DD.samples.entries()].filter((DD => {
          let [, ED] = DD;
          return "key" === ED.type
        }));
        return oD("stss", 0, 0, [GD(ED.length), ED.map((DD => {
          let [ED] = DD;
          return GD(ED + 1)
        }))])
      },
      NE = DD => oD("stsc", 0, 0, [GD(DD.compactlyCodedChunkTable.length), DD.compactlyCodedChunkTable.map((DD => [GD(DD.firstChunk), GD(DD.samplesPerChunk), GD(1)]))]),
      GE = DD => {
        if ("audio" === DD.type && DD.info.requiresPcmTransformation) {
          const {
            sampleSize: ED
          } = (0, mD.V)(DD.track.source._codec);
          return oD("stsz", 0, 0, [GD(ED * DD.info.numberOfChannels), GD(DD.samples.reduce(((ED, aD) => ED + ya(aD.duration, DD.timescale)), 0))])
        }
        return oD("stsz", 0, 0, [GD(0), GD(DD.samples.length), DD.samples.map((DD => GD(DD.size)))])
      },
      tE = DD => DD.finalizedChunks.length > 0 && (0, vD.$b)(DD.finalizedChunks).offset >= 2 ** 32 ? oD("co64", 0, 0, [GD(DD.finalizedChunks.length), DD.finalizedChunks.map((DD => KD(DD.offset)))]) : oD("stco", 0, 0, [GD(DD.finalizedChunks.length), DD.finalizedChunks.map((DD => GD(DD.offset)))]),
      KE = DD => oD("ctts", 1, 0, [GD(DD.compositionTimeOffsetTable.length), DD.compositionTimeOffsetTable.map((DD => [GD(DD.sampleCount), tD(DD.sampleCompositionTimeOffset)]))]),
      HE = DD => {
        let ED = 1 / 0,
          aD = -1 / 0,
          cD = 1 / 0,
          mD = -1 / 0;
        (0, vD.O)(DD.compositionTimeOffsetTable.length > 0), (0, vD.O)(DD.samples.length > 0);
        for (let TD = 0; TD < DD.compositionTimeOffsetTable.length; TD++) {
          const cD = DD.compositionTimeOffsetTable[TD];
          ED = Math.min(ED, cD.sampleCompositionTimeOffset), aD = Math.max(aD, cD.sampleCompositionTimeOffset)
        }
        for (let TD = 0; TD < DD.samples.length; TD++) {
          const ED = DD.samples[TD];
          cD = Math.min(cD, ya(ED.timestamp, DD.timescale)), mD = Math.max(mD, ya(ED.timestamp + ED.duration, DD.timescale))
        }
        const kD = Math.max(-ED, 0);
        return mD >= 2 ** 31 ? null : oD("cslg", 0, 0, [tD(kD), tD(ED), tD(aD), tD(cD), tD(mD)])
      },
      QE = DD => XD("mvex", void 0, DD.map(rE)),
      rE = DD => oD("trex", 0, 0, [GD(DD.track.id), GD(1), GD(0), GD(0), GD(0)]),
      qE = (DD, ED) => XD("moof", void 0, [BE(DD), ...ED.map(RE)]),
      BE = DD => oD("mfhd", 0, 0, [GD(DD)]),
      JE = DD => {
        let ED = 0,
          aD = 0;
        const cD = "delta" === DD.type;
        return aD |= +cD, ED |= cD ? 1 : 2, ED << 24 | aD << 16
      },
      RE = DD => XD("traf", void 0, [XE(DD), oE(DD), LE(DD)]),
      XE = DD => {
        (0, vD.O)(DD.currentChunk);
        let ED = 0;
        ED |= 8, ED |= 16, ED |= 32, ED |= 131072;
        const aD = DD.currentChunk.samples[1] ?? DD.currentChunk.samples[0],
          cD = {
            duration: aD.timescaleUnitsToNextSample,
            size: aD.size,
            flags: JE(aD)
          };
        return oD("tfhd", 0, 131128, [GD(DD.track.id), GD(cD.duration), GD(cD.size), GD(cD.flags)])
      },
      oE = DD => ((0, vD.O)(DD.currentChunk), oD("tfdt", 1, 0, [KD(ya(DD.currentChunk.startTimestamp, DD.timescale))])),
      LE = DD => {
        (0, vD.O)(DD.currentChunk);
        const ED = DD.currentChunk.samples.map((DD => DD.timescaleUnitsToNextSample)),
          aD = DD.currentChunk.samples.map((DD => DD.size)),
          cD = DD.currentChunk.samples.map(JE),
          mD = DD.currentChunk.samples.map((ED => ya(ED.timestamp - ED.decodeTimestamp, DD.timescale))),
          kD = new Set(ED),
          TD = new Set(aD),
          nD = new Set(cD),
          sD = new Set(mD),
          ID = 2 === nD.size && cD[0] !== cD[1],
          uD = kD.size > 1,
          yD = TD.size > 1,
          SD = !ID && nD.size > 1,
          CD = sD.size > 1 || [...sD].some((DD => 0 !== DD));
        let FD = 0;
        return FD |= 1, FD |= 4 * +ID, FD |= 256 * +uD, FD |= 512 * +yD, FD |= 1024 * +SD, FD |= 2048 * +CD, oD("trun", 1, FD, [GD(DD.currentChunk.samples.length), GD(DD.currentChunk.offset - DD.currentChunk.moofOffset || 0), ID ? GD(cD[0]) : [], DD.currentChunk.samples.map(((DD, kD) => [uD ? GD(ED[kD]) : [], yD ? GD(aD[kD]) : [], SD ? GD(cD[kD]) : [], CD ? tD(mD[kD]) : []]))])
      },
      xE = DD => oD("tfra", 1, 0, [GD(DD.track.id), GD(63), GD(DD.finalizedChunks.length), DD.finalizedChunks.map((ED => [KD(ya(ED.samples[0].timestamp, DD.timescale)), KD(ED.moofOffset), GD(ED.trafIndex + 1), GD(1), GD(1)]))]),
      iE = () => oD("mfro", 0, 0, [GD(0)]),
      zE = () => XD("vtte"),
      fE = (DD, ED, aD, cD, mD) => XD("vttc", void 0, [null !== mD ? XD("vsid", [tD(mD)]) : null, null !== aD ? XD("iden", [...vD.Wc.encode(aD)]) : null, null !== ED ? XD("ctim", [...vD.Wc.encode((0, VD.f)(ED))]) : null, null !== cD ? XD("sttg", [...vD.Wc.encode(cD)]) : null, XD("payl", [...vD.Wc.encode(DD)])]),
      lE = DD => XD("vtta", [...vD.Wc.encode(DD)]),
      hE = DD => {
        const ED = [],
          aD = DD.format._options.metadataFormat ?? "auto",
          cD = DD.output._metadataTags;
        if ("mdir" === aD || "auto" === aD && !DD.isQuickTime) {
          const DD = ZE(cD);
          DD && ED.push(DD)
        } else if ("mdta" === aD) {
          const DD = OE(cD);
          DD && ED.push(DD)
        } else("udta" === aD || "auto" === aD && DD.isQuickTime) && YE(ED, DD.output._metadataTags);
        return 0 === ED.length ? null : XD("udta", void 0, ED)
      },
      YE = (DD, ED) => {
        for (const {
            key: aD,
            value: cD
          }
          of(0, vD._b)(ED)) switch (aD) {
          case "title":
            DD.push(UE("\xa9nam", cD));
            break;
          case "description":
            DD.push(UE("\xa9des", cD));
            break;
          case "artist":
            DD.push(UE("\xa9ART", cD));
            break;
          case "album":
            DD.push(UE("\xa9alb", cD));
            break;
          case "albumArtist":
            DD.push(UE("albr", cD));
            break;
          case "genre":
            DD.push(UE("\xa9gen", cD));
            break;
          case "date":
            DD.push(UE("\xa9day", cD.toISOString().slice(0, 10)));
            break;
          case "comment":
            DD.push(UE("\xa9cmt", cD));
            break;
          case "lyrics":
            DD.push(UE("\xa9lyr", cD));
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
            (0, vD.N)(aD)
        }
        if (ED.raw)
          for (const aD in ED.raw) {
            const cD = ED.raw[aD];
            null == cD || 4 !== aD.length || DD.some((DD => DD.type === aD)) || ("string" === typeof cD ? DD.push(UE(aD, cD)) : cD instanceof Uint8Array && DD.push(XD(aD, Array.from(cD))))
          }
      },
      UE = (DD, ED) => {
        const aD = vD.Wc.encode(ED);
        return XD(DD, [AD(aD.length), AD(Ta("und")), Array.from(aD)])
      },
      pE = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      gE = (DD, ED) => {
        const aD = [];
        for (const {
            key: cD,
            value: mD
          }
          of(0, vD._b)(DD)) switch (cD) {
          case "title":
            aD.push({
              key: ED ? "title" : "\xa9nam",
              value: dE(mD)
            });
            break;
          case "description":
            aD.push({
              key: ED ? "description" : "\xa9des",
              value: dE(mD)
            });
            break;
          case "artist":
            aD.push({
              key: ED ? "artist" : "\xa9ART",
              value: dE(mD)
            });
            break;
          case "album":
            aD.push({
              key: ED ? "album" : "\xa9alb",
              value: dE(mD)
            });
            break;
          case "albumArtist":
            aD.push({
              key: ED ? "album_artist" : "aART",
              value: dE(mD)
            });
            break;
          case "comment":
            aD.push({
              key: ED ? "comment" : "\xa9cmt",
              value: dE(mD)
            });
            break;
          case "genre":
            aD.push({
              key: ED ? "genre" : "\xa9gen",
              value: dE(mD)
            });
            break;
          case "beatsPerMinute":
            ED || aD.push({
              key: "tmpo",
              value: XD("data", [GD(21), GD(0), AD(mD)])
            });
            break;
          case "lyrics":
            aD.push({
              key: ED ? "lyrics" : "\xa9lyr",
              value: dE(mD)
            });
            break;
          case "date":
            aD.push({
              key: ED ? "date" : "\xa9day",
              value: dE(mD.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const DD of mD) "coverFront" === DD.kind && aD.push({
              key: "covr",
              value: XD("data", [GD(pE[DD.mimeType] ?? 0), GD(0), Array.from(DD.data)])
            });
            break;
          case "trackNumber":
            if (ED) {
              const ED = void 0 !== DD.tracksTotal ? `${mD}/${DD.tracksTotal}` : mD.toString();
              aD.push({
                key: "track",
                value: dE(ED)
              })
            } else aD.push({
              key: "trkn",
              value: XD("data", [GD(0), GD(0), AD(0), AD(mD), AD(DD.tracksTotal ?? 0), AD(0)])
            });
            break;
          case "discNumber":
            ED || aD.push({
              key: "disc",
              value: XD("data", [GD(0), GD(0), AD(0), AD(mD), AD(DD.discsTotal ?? 0), AD(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, vD.N)(cD)
        }
        if (DD.raw)
          for (const cD in DD.raw) {
            const mD = DD.raw[cD];
            null == mD || !ED && 4 !== cD.length || aD.some((DD => DD.key === cD)) || ("string" === typeof mD ? aD.push({
              key: cD,
              value: dE(mD)
            }) : mD instanceof Uint8Array ? aD.push({
              key: cD,
              value: XD("data", [GD(0), GD(0), Array.from(mD)])
            }) : mD instanceof SD.g && aD.push({
              key: cD,
              value: XD("data", [GD(pE[mD.mimeType] ?? 0), GD(0), Array.from(mD.data)])
            }))
          }
        return aD
      },
      ZE = DD => {
        const ED = gE(DD, !1);
        return 0 === ED.length ? null : oD("meta", 0, 0, void 0, [OD(!1, "mdir", "", "appl"), XD("ilst", void 0, ED.map((DD => XD(DD.key, void 0, [DD.value]))))])
      },
      OE = DD => {
        const ED = gE(DD, !0);
        return 0 === ED.length ? null : XD("meta", void 0, [OD(!1, "mdta", ""), oD("keys", 0, 0, [GD(ED.length)], ED.map((DD => XD("mdta", [...vD.Wc.encode(DD.key)])))), XD("ilst", void 0, ED.map(((DD, ED) => {
          const aD = String.fromCharCode(...GD(ED + 1));
          return XD(aD, void 0, [DD.value])
        })))])
      },
      dE = DD => XD("data", [GD(1), GD(0), ...vD.Wc.encode(DD)]),
      Da = (DD, ED) => {
        switch (DD) {
          case "avc":
            return ED.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return ED
        }
      },
      Ea = {
        avc: DD => DD.info.decoderConfig && XD("avcC", [...(0, vD.bd)(DD.info.decoderConfig.description)]),
        hevc: DD => DD.info.decoderConfig && XD("hvcC", [...(0, vD.bd)(DD.info.decoderConfig.description)]),
        vp8: IE,
        vp9: IE,
        av1: DD => XD("av1C", (0, mD.G)(DD.info.decoderConfig.codec)),
        prores: null
      },
      aa = (DD, ED, aD) => {
        switch (DD) {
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
            return ED
        }
        if (aD) switch (DD) {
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
        } else switch (DD) {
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
      ca = (DD, ED) => {
        switch (DD) {
          case "aac":
          case "mp3":
          case "vorbis":
            return yE;
          case "opus":
            return jE;
          case "flac":
            return VE;
          case "ac3":
            return bE;
          case "eac3":
            return WE;
          case "dts":
            return wE
        }
        if (ED) switch (DD) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return SE
        } else switch (DD) {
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
            return eE
        }
        return null
      },
      ma = {
        webvtt: "wvtt"
      },
      ka = {
        webvtt: DD => XD("vttC", [...vD.Wc.encode(DD.info.config.description)])
      },
      Ta = DD => {
        (0, vD.O)(3 === DD.length);
        let ED = 0;
        for (let aD = 0; aD < 3; aD++) ED <<= 5, ED += DD.charCodeAt(aD) - 96;
        return ED
      };
    var va = aD(43705),
      na = aD(43709);
    const sa = DD => {
        const ED = DD.filePos,
          aD = ID(DD, 9),
          cD = new jD.c(aD);
        if (4095 !== cD.readBits(12)) return null;
        cD.skipBits(1);
        if (0 !== cD.readBits(2)) return null;
        const mD = cD.readBits(1),
          kD = cD.readBits(2) + 1,
          TD = cD.readBits(4);
        if (15 === TD) return null;
        cD.skipBits(1);
        const vD = cD.readBits(3);
        if (0 === vD) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        cD.skipBits(1), cD.skipBits(1), cD.skipBits(1), cD.skipBits(1);
        const nD = cD.readBits(13);
        cD.skipBits(11);
        const sD = cD.readBits(2) + 1;
        if (1 !== sD) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let uD = null;
        return 1 === mD ? DD.filePos -= 2 : uD = cD.readBits(16), {
          objectType: kD,
          samplingFrequencyIndex: TD,
          channelConfiguration: vD,
          frameLength: nD,
          numberOfAacFrames: sD,
          crcCheck: uD,
          startPos: ED
        }
      },
      Ia = 57600,
      ua = DD => {
        const ED = {},
          aD = DD.track;
        return void 0 !== aD.metadata.name && (ED.name = aD.metadata.name), ED
      },
      ya = function(DD, ED) {
        const aD = DD * ED;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(aD) : aD
      },
      Sa = DD => {
        if (0 === DD.samples.length) return 0;
        let ED = 1 / 0,
          aD = -1 / 0;
        for (let cD = 0; cD < DD.samples.length; cD++) {
          const mD = DD.samples[cD];
          mD.timestamp < ED && (ED = mD.timestamp), mD.timestamp + mD.duration > aD && (aD = mD.timestamp + mD.duration)
        }
        return ED === 1 / 0 ? 0 : aD - ED
      };
    class Ca extends CD {
      constructor(DD, ED) {
        super(DD), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new na.b, this.auxWriter = new va.d(this.auxTarget, !1), this.auxBoxWriter = new bD(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, vD.pc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = ED, this.formatOptions = {
          ...ED._options
        }, this.isQuickTime = ED instanceof Xa, this.isCmaf = ED instanceof Ra, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (ED instanceof Ra ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const DD = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((DD => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : DD instanceof na.b)), this.boxWriter = new bD(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof na.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const DD = await this.output._getInitTarget(),
            ED = new va.d(DD, !0);
          ED.start(), this.initWriter = ED, this.initBoxWriter = new bD(ED)
        }
        const ED = this.output.tracks.some((DD => DD.isVideoTrack() && "avc" === DD.source._codec));
        {
          const DD = this.initBoxWriter ?? this.boxWriter;
          if ((0, vD.O)(DD), this.formatOptions.onFtyp && DD.writer.startTrackingWrites(), DD.writeBox((DD => {
              const ED = 512;
              return DD.isQuickTime ? XD("ftyp", [JD("qt  "), GD(ED), JD("qt  ")]) : DD.fragmented ? DD.cmaf ? XD("ftyp", [JD("iso5"), GD(ED), JD("iso5"), JD("iso6"), JD("mp41"), JD("cmfc"), JD("dash")]) : XD("ftyp", [JD("iso5"), GD(ED), JD("iso5"), JD("iso6"), JD("mp41")]) : XD("ftyp", [JD("isom"), GD(ED), JD("isom"), DD.holdsAvc ? JD("avc1") : [], JD("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: ED,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: ED,
              start: aD
            } = DD.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(ED, aD)
          }
          this.ftypSize = DD.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const aD of this.output.tracks)
            if (void 0 === aD.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, vD.O)(this.writer), (0, vD.O)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = iD(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const aD of this.output.tracks) aD.isVideoTrack() && aD.metadata.decoderConfig ? this.getVideoTrackData(aD, aD.metadata.primingPacket ?? null, {
          decoderConfig: aD.metadata.decoderConfig
        }) : aD.isAudioTrack() && aD.metadata.decoderConfig && this.getAudioTrackData(aD, aD.metadata.primingPacket ?? null, {
          decoderConfig: aD.metadata.decoderConfig
        });
        DD()
      }
      allTracksAreKnown() {
        for (const DD of this.output.tracks)
          if (!DD.source._closed && !this.trackDatas.some((ED => ED.track === DD))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const DD = this.trackDatas.map((DD => {
          if ("video" === DD.type) return DD.info.decoderConfig.codec;
          if ("audio" === DD.type) return DD.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [DD.track.source._codec]
        }));
        return (DD => {
          let ED = (DD.hasVideo ? "video/" : DD.hasAudio ? "audio/" : "application/") + (DD.isQuickTime ? "quicktime" : "mp4");
          DD.codecStrings.length > 0 && (ED += `; codecs="${[...new Set(DD.codecStrings)].join(", ")}"`);
          return ED
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((DD => "video" === DD.type)),
          hasAudio: this.trackDatas.some((DD => "audio" === DD.type)),
          codecStrings: DD
        })
      }
      getVideoTrackData(DD, ED, aD) {
        const cD = this.trackDatas.find((ED => ED.track === DD));
        if (cD) return cD;
        (0, mD.bb)(aD, DD.source._codec), (0, vD.O)(aD), (0, vD.O)(aD.decoderConfig);
        const kD = {
          ...aD.decoderConfig
        };
        (0, vD.O)(void 0 !== kD.codedWidth), (0, vD.O)(void 0 !== kD.codedHeight);
        let TD = !1;
        if ("avc" !== DD.source._codec || kD.description) {
          if ("hevc" === DD.source._codec && !kD.description) {
            if (!ED) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const DD = (0, FD.N)(ED.data);
            if (!DD) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            kD.description = (0, FD.ub)(DD), TD = !0
          }
        } else {
          if (!ED) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const DD = (0, FD.I)(ED.data);
          if (!DD) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          kD.description = (0, FD.tb)(DD), TD = !0
        }
        const nD = (0, vD.hb)(1 / (DD.metadata.frameRate ?? Ia), 1e6).den,
          sD = kD.displayAspectWidth,
          ID = kD.displayAspectHeight,
          uD = void 0 === sD || void 0 === ID ? {
            num: 1,
            den: 1
          } : (0, vD.Qc)({
            num: sD * kD.codedHeight,
            den: ID * kD.codedWidth
          }),
          yD = "ap4h" === kD.codec || "ap4x" === kD.codec,
          SD = {
            muxer: this,
            track: DD,
            type: "video",
            info: {
              width: kD.codedWidth,
              height: kD.codedHeight,
              pixelAspectRatio: uD,
              decoderConfig: kD,
              requiresAnnexBTransformation: TD,
              hasAlphaChannel: yD
            },
            timescale: nD,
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
            avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
            maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(SD), this.trackDatas.sort(((DD, ED) => DD.track.id - ED.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), SD
      }
      getAudioTrackData(DD, ED, aD) {
        const kD = this.trackDatas.find((ED => ED.track === DD));
        if (kD) return kD;
        (0, mD.Y)(aD, DD.source._codec), (0, vD.O)(aD), (0, vD.O)(aD.decoderConfig);
        const TD = {
          ...aD.decoderConfig
        };
        let sD = !1;
        if ("aac" === DD.source._codec && !TD.description) {
          if (!ED) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const DD = sa(nD.tempFromBytes(ED.data));
          if (!DD) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const aD = cD.f[DD.samplingFrequencyIndex],
            mD = cD.e[DD.channelConfiguration];
          if (void 0 === aD || void 0 === mD) throw new Error("Invalid ADTS frame header.");
          TD.description = (0, cD.h)({
            objectType: DD.objectType,
            outputSampleRate: aD,
            outputNumberOfChannels: mD
          }), sD = !0
        }
        if (!ED) {
          if ("ac3" === DD.source._codec || "eac3" === DD.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === DD.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const ID = {
          muxer: this,
          track: DD,
          type: "audio",
          info: {
            numberOfChannels: aD.decoderConfig.numberOfChannels,
            sampleRate: aD.decoderConfig.sampleRate,
            decoderConfig: TD,
            requiresPcmTransformation: !this.isFragmented && mD.n.includes(DD.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: sD,
            primingPacket: ED
          },
          timescale: TD.sampleRate,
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
          avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
          maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(ID), this.trackDatas.sort(((DD, ED) => DD.track.id - ED.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ID
      }
      getSubtitleTrackData(DD, ED) {
        const aD = this.trackDatas.find((ED => ED.track === DD));
        if (aD) return aD;
        (0, mD.ab)(ED), (0, vD.O)(ED), (0, vD.O)(ED.config);
        const cD = {
          muxer: this,
          track: DD,
          type: "subtitle",
          info: {
            config: ED.config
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
          avgBitrate: DD.source._nominalBitrate ?? DD.metadata.averageBitrate ?? 0,
          maxBitrate: DD.source._nominalBitrate ?? DD.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(cD), this.trackDatas.sort(((DD, ED) => DD.track.id - ED.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), cD
      }
      async addEncodedVideoPacket(DD, ED, aD) {
        const cD = await this.mutex.acquire();
        try {
          const cD = this.getVideoTrackData(DD, ED, aD);
          let mD = ED.data;
          if (cD.info.requiresAnnexBTransformation) {
            const DD = [...(0, FD.Z)(mD)].map((DD => mD.subarray(DD.offset, DD.offset + DD.length)));
            if (0 === DD.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            mD = (0, FD.y)(DD, 4)
          }
          this.validateTimestamp(cD.track, ED.timestamp, "key" === ED.type);
          const kD = this.createSampleForTrack(cD, mD, ED.timestamp, ED.duration, ED.type);
          await this.registerSample(cD, kD)
        } finally {
          cD()
        }
      }
      async addEncodedAudioPacket(DD, ED, aD) {
        const cD = await this.mutex.acquire();
        try {
          const cD = this.getAudioTrackData(DD, ED, aD);
          let kD = ED.data;
          if (cD.info.requiresAdtsStripping) {
            const DD = sa(nD.tempFromBytes(kD));
            if (!DD) throw new Error("Expected ADTS frame, didn't get one.");
            const ED = null === DD.crcCheck ? 7 : 9;
            kD = kD.subarray(ED)
          }
          this.validateTimestamp(cD.track, ED.timestamp, "key" === ED.type);
          let TD = ED.timestamp,
            vD = ED.duration;
          if (cD.info.requiresPcmTransformation) {
            const DD = (0, mD.V)(cD.info.decoderConfig.codec).sampleSize * cD.info.numberOfChannels;
            if (vD = kD.byteLength / DD / cD.info.sampleRate, null !== cD.info.expectedNextPcmPacketTimestamp) {
              const DD = TD - cD.info.expectedNextPcmPacketTimestamp;
              if (DD < .01) TD = cD.info.expectedNextPcmPacketTimestamp;
              else {
                const ED = await this.padWithSilence(cD, cD.info.expectedNextPcmPacketTimestamp, DD);
                TD = cD.info.expectedNextPcmPacketTimestamp + ED
              }
            }
            cD.info.expectedNextPcmPacketTimestamp = TD + vD
          }
          const sD = this.createSampleForTrack(cD, kD, TD, vD, ED.type);
          await this.registerSample(cD, sD)
        } finally {
          cD()
        }
      }
      async padWithSilence(DD, ED, aD) {
        const cD = ya(aD, DD.timescale);
        if (aD = cD / DD.timescale, cD > 0) {
          const {
            sampleSize: kD,
            silentValue: TD
          } = (0, mD.V)(DD.info.decoderConfig.codec), vD = cD * DD.info.numberOfChannels, nD = new Uint8Array(kD * vD).fill(TD), sD = this.createSampleForTrack(DD, new Uint8Array(nD.buffer), ED, aD, "key");
          await this.registerSample(DD, sD)
        }
        return aD
      }
      async addSubtitleCue(DD, ED, aD) {
        const cD = await this.mutex.acquire();
        try {
          const cD = this.getSubtitleTrackData(DD, aD);
          this.validateTimestamp(cD.track, ED.timestamp, !0), "webvtt" === DD.source._codec && (cD.cueQueue.push(ED), await this.processWebVTTCues(cD, ED.timestamp))
        } finally {
          cD()
        }
      }
      async processWebVTTCues(DD, ED) {
        for (; DD.cueQueue.length > 0;) {
          DD.lastCueEndTimestamp ??= Math.min(0, DD.cueQueue[0].timestamp);
          const aD = new Set([]);
          for (const sD of DD.cueQueue)(0, vD.O)(sD.timestamp <= ED), (0, vD.O)(DD.lastCueEndTimestamp <= sD.timestamp + sD.duration), aD.add(Math.max(sD.timestamp, DD.lastCueEndTimestamp)), aD.add(sD.timestamp + sD.duration);
          const cD = [...aD].sort(((DD, ED) => DD - ED)),
            mD = cD[0],
            kD = cD[1] ?? mD;
          if (ED < kD) break;
          if (DD.lastCueEndTimestamp < mD) {
            this.auxWriter.seek(0);
            const ED = zE();
            this.auxBoxWriter.writeBox(ED);
            const aD = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              cD = this.createSampleForTrack(DD, aD, DD.lastCueEndTimestamp, mD - DD.lastCueEndTimestamp, "key");
            await this.registerSample(DD, cD), DD.lastCueEndTimestamp = mD
          }
          this.auxWriter.seek(0);
          for (let ED = 0; ED < DD.cueQueue.length; ED++) {
            const aD = DD.cueQueue[ED];
            if (aD.timestamp >= kD) break;
            VD.h.lastIndex = 0;
            const cD = VD.h.test(aD.text),
              TD = aD.timestamp + aD.duration;
            let vD = DD.cueToSourceId.get(aD);
            if (void 0 === vD && kD < TD && (vD = DD.nextSourceId++, DD.cueToSourceId.set(aD, vD)), aD.notes) {
              const DD = lE(aD.notes);
              this.auxBoxWriter.writeBox(DD)
            }
            const nD = fE(aD.text, cD ? mD : null, aD.identifier ?? null, aD.settings ?? null, vD ?? null);
            this.auxBoxWriter.writeBox(nD), TD === kD && DD.cueQueue.splice(ED--, 1)
          }
          const TD = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            nD = this.createSampleForTrack(DD, TD, mD, kD - mD, "key");
          await this.registerSample(DD, nD), DD.lastCueEndTimestamp = kD
        }
      }
      createSampleForTrack(DD, ED, aD, cD, mD) {
        return {
          timestamp: aD,
          decodeTimestamp: aD,
          duration: cD,
          data: ED,
          size: ED.byteLength,
          type: mD,
          timescaleUnitsToNextSample: ya(cD, DD.timescale)
        }
      }
      processTimestamps(DD, ED) {
        if (0 === DD.timestampProcessingQueue.length) return;
        if ("audio" === DD.type && DD.info.requiresPcmTransformation) {
          (0, vD.O)(!this.isFragmented), DD.startTimestampOffset ??= DD.timestampProcessingQueue[0].timestamp;
          let ED = 0;
          for (let aD = 0; aD < DD.timestampProcessingQueue.length; aD++) {
            const cD = DD.timestampProcessingQueue[aD];
            ED += ya(cD.duration, DD.timescale)
          }
          if (0 === DD.timeToSampleTable.length) DD.timeToSampleTable.push({
            sampleCount: ED,
            sampleDelta: 1
          });
          else {
            (0, vD.$b)(DD.timeToSampleTable).sampleCount += ED
          }
          return void(DD.timestampProcessingQueue.length = 0)
        }
        const aD = DD.timestampProcessingQueue.map((DD => DD.timestamp)).sort(((DD, ED) => DD - ED));
        this.isFragmented ? DD.startTimestampOffset ??= Math.min(aD[0], 0) : DD.startTimestampOffset ??= aD[0];
        for (let cD = 0; cD < DD.timestampProcessingQueue.length; cD++) {
          const ED = DD.timestampProcessingQueue[cD];
          ED.decodeTimestamp = aD[cD];
          const mD = ya(ED.timestamp - ED.decodeTimestamp, DD.timescale),
            kD = ya(ED.duration, DD.timescale);
          if (null !== DD.lastTimescaleUnits) {
            (0, vD.O)(DD.lastSample);
            const aD = ya(ED.decodeTimestamp, DD.timescale, !1),
              cD = Math.round(aD - DD.lastTimescaleUnits);
            if ((0, vD.O)(cD >= 0), DD.lastTimescaleUnits += cD, DD.lastSample.timescaleUnitsToNextSample = cD, !this.isFragmented) {
              let ED = (0, vD.$b)(DD.timeToSampleTable);
              if ((0, vD.O)(ED), 1 === ED.sampleCount) {
                ED.sampleDelta = cD;
                const aD = DD.timeToSampleTable[DD.timeToSampleTable.length - 2];
                aD && aD.sampleDelta === cD && (aD.sampleCount++, DD.timeToSampleTable.pop(), ED = aD)
              } else ED.sampleDelta !== cD && (ED.sampleCount--, DD.timeToSampleTable.push(ED = {
                sampleCount: 1,
                sampleDelta: cD
              }));
              ED.sampleDelta === kD ? ED.sampleCount++ : DD.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: kD
              });
              const aD = (0, vD.$b)(DD.compositionTimeOffsetTable);
              (0, vD.O)(aD), aD.sampleCompositionTimeOffset === mD ? aD.sampleCount++ : DD.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: mD
              })
            }
          } else DD.lastTimescaleUnits = ya(ED.decodeTimestamp, DD.timescale, !1), this.isFragmented || (DD.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: kD
          }), DD.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: mD
          }));
          DD.lastSample = ED
        }
        if (DD.timestampProcessingQueue.length = 0, (0, vD.O)(DD.lastSample), (0, vD.O)(null !== DD.lastTimescaleUnits), void 0 !== ED && 0 === DD.lastSample.timescaleUnitsToNextSample) {
          (0, vD.O)("key" === ED.type);
          const aD = ya(ED.timestamp, DD.timescale, !1),
            cD = Math.round(aD - DD.lastTimescaleUnits);
          DD.lastSample.timescaleUnitsToNextSample = cD
        }
      }
      async registerSample(DD, ED) {
        "key" === ED.type && this.processTimestamps(DD, ED), DD.timestampProcessingQueue.push(ED), this.isFragmented ? (DD.sampleQueue.push(ED), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(DD, ED) : await this.addSampleToTrack(DD, ED)
      }
      async addSampleToTrack(DD, ED) {
        if (!this.isFragmented && (DD.samples.push(ED), "reserve" === this.fastStart)) {
          const ED = DD.track.metadata.maximumPacketCount;
          if ((0, vD.O)(void 0 !== ED), DD.samples.length > ED) throw new Error(`Track #${DD.track.id} has already reached the maximum packet count (${ED}). Either add less packets or increase the maximum packet count.`)
        }
        let aD = !1;
        if (DD.currentChunk) {
          DD.currentChunk.startTimestamp = Math.min(DD.currentChunk.startTimestamp, ED.timestamp);
          const cD = ED.timestamp - DD.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const mD = this.trackDatas.every((aD => {
              if (DD === aD) return "key" === ED.type;
              const cD = aD.sampleQueue[0];
              return cD ? "key" === cD.type : aD.closed
            }));
            cD >= this.minimumFragmentDuration && mD && ED.timestamp > this.maxWrittenTimestamp && (aD = !0, await this.finalizeFragment())
          } else aD = cD >= .5
        } else aD = !0;
        aD && (DD.currentChunk && await this.finalizeCurrentChunk(DD), DD.currentChunk = {
          startTimestamp: ED.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, vD.O)(DD.currentChunk), DD.currentChunk.samples.push(ED), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, ED.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, ED.timestamp + ED.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, ED.timestamp))
      }
      async finalizeCurrentChunk(DD) {
        if ((0, vD.O)(!this.isFragmented), (0, vD.O)(this.writer), !DD.currentChunk) return;
        DD.finalizedChunks.push(DD.currentChunk), this.finalizedChunks.push(DD.currentChunk);
        let ED = DD.currentChunk.samples.length;
        if ("audio" === DD.type && DD.info.requiresPcmTransformation && (ED = DD.currentChunk.samples.reduce(((ED, aD) => ED + ya(aD.duration, DD.timescale)), 0)), 0 !== DD.compactlyCodedChunkTable.length && (0, vD.$b)(DD.compactlyCodedChunkTable).samplesPerChunk === ED || DD.compactlyCodedChunkTable.push({
            firstChunk: DD.finalizedChunks.length,
            samplesPerChunk: ED
          }), "in-memory" !== this.fastStart) {
          DD.currentChunk.offset = this.writer.getPos();
          for (const ED of DD.currentChunk.samples)(0, vD.O)(ED.data), this.writer.write(ED.data), ED.data = null;
          await this.writer.flush()
        } else DD.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, vD.O)(this.isFragmented), DD || this.allTracksAreKnown()) DD: for (;;) {
          let ED = null,
            aD = 1 / 0;
          for (const mD of this.trackDatas) {
            if (!DD && 0 === mD.sampleQueue.length && !mD.closed) break DD;
            mD.sampleQueue.length > 0 && mD.sampleQueue[0].timestamp < aD && (ED = mD, aD = mD.sampleQueue[0].timestamp)
          }
          if (!ED) break;
          const cD = ED.sampleQueue.shift();
          await this.addSampleToTrack(ED, cD)
        }
      }
      async finalizeFragment() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, vD.O)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const DD = this.initBoxWriter ?? this.boxWriter;
          (0, vD.O)(DD), this.formatOptions.onMoov && DD.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const ED = zD(this);
          if (DD.writeBox(ED), this.formatOptions.onMoov) {
            const {
              data: ED,
              start: aD
            } = DD.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ED, aD)
          }
          if (this.isCmaf) {
            (0, vD.O)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new bD(this.writer);
            const DD = this.boxWriter.measureBox(LD()),
              ED = this.boxWriter.measureBox(xD(this, 0));
            this.segmentHeaderSize = DD + ED, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, vD.O)(this.writer), (0, vD.O)(this.boxWriter);
        const ED = this.trackDatas.filter((DD => DD.currentChunk));
        if (0 === ED.length) return void(DD && await this.writer.flush());
        const aD = this.nextFragmentNumber++,
          cD = qE(aD, ED),
          mD = this.writer.getPos(),
          kD = mD + this.boxWriter.measureBox(cD);
        let TD = kD + 8,
          nD = 1 / 0;
        for (let SD = 0; SD < ED.length; SD++) {
          const DD = ED[SD];
          (0, vD.O)(DD.currentChunk), (0, vD.O)(null !== DD.startTimestampOffset), DD.currentChunk.offset = TD, DD.currentChunk.moofOffset = mD, DD.currentChunk.trafIndex = SD, DD.currentChunk.startTimestamp -= DD.startTimestampOffset;
          for (const ED of DD.currentChunk.samples) TD += ED.size, ED.timestamp -= DD.startTimestampOffset, ED.decodeTimestamp -= DD.startTimestampOffset;
          nD = Math.min(nD, DD.currentChunk.startTimestamp)
        }
        const sD = TD - kD,
          ID = sD >= 2 ** 32;
        if (ID)
          for (const vD of ED) vD.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const uD = qE(aD, ED);
        if (this.boxWriter.writeBox(uD), this.formatOptions.onMoof) {
          const {
            data: DD,
            start: ED
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(DD, ED, nD)
        }(0, vD.O)(this.writer.getPos() === kD), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const yD = iD(ID);
        yD.size = sD, this.boxWriter.writeBox(yD), this.writer.seek(kD + (ID ? 16 : 8));
        for (const vD of ED)
          for (const DD of vD.currentChunk.samples) this.writer.write(DD.data), DD.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: DD,
            start: ED
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(DD, ED)
        }
        for (const vD of ED) vD.finalizedChunks.push(vD.currentChunk), this.finalizedChunks.push(vD.currentChunk), vD.currentChunk = null;
        DD && await this.writer.flush()
      }
      async registerSampleFastStartReserve(DD, ED) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(DD, ED)) : DD.sampleQueue.push(ED)
      }
      async createFastStartReserveMdat() {
        (0, vD.O)(this.writer), (0, vD.O)(this.boxWriter), this.ensureOneEnabledTrack();
        const DD = zD(this),
          ED = this.boxWriter.measureBox(DD) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, vD.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize + ED), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = iD(!0), this.boxWriter.writeBox(this.mdat);
        for (const aD of this.trackDatas) {
          for (const DD of aD.sampleQueue) await this.addSampleToTrack(aD, DD);
          aD.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, vD.O)("reserve" === this.fastStart);
        let DD = 0;
        for (const ED of this.trackDatas) {
          const aD = ED.track.metadata.maximumPacketCount;
          (0, vD.O)(void 0 !== aD), DD += 8 * Math.ceil(2 / 3 * aD), DD += 4 * aD, DD += 8 * Math.ceil(2 / 3 * aD), DD += 12 * Math.ceil(2 / 3 * aD), DD += 4 * aD, DD += 8 * aD
        }
        return DD
      }
      async onTrackClose(DD) {
        const ED = await this.mutex.acquire(),
          aD = this.trackDatas.find((ED => ED.track === DD));
        aD && (aD.closed = !0, "subtitle" === aD.type && "webvtt" === DD.source._codec && await this.processWebVTTCues(aD, 1 / 0), this.processTimestamps(aD)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), ED()
      }
      ensureOneEnabledTrack() {
        for (const DD of ["video", "audio", "subtitle"]) {
          const ED = this.trackDatas.filter((ED => ED.type === DD));
          if (0 === ED.length) continue;
          if (!ED.some((DD => !1 !== DD.track.metadata.disposition?.default))) {
            const DD = ED[0];
            DD.track.metadata.disposition = {
              ...DD.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, vD.O)(this.isFragmented);
        const DD = await this.mutex.acquire();
        try {
          for (const DD of this.trackDatas) "subtitle" === DD.type && "webvtt" === DD.track.source._codec && await this.processWebVTTCues(DD, 1 / 0), this.processTimestamps(DD);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          DD()
        }
      }
      async finalize() {
        const DD = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const aD of this.trackDatas) aD.closed = !0, "subtitle" === aD.type && "webvtt" === aD.track.source._codec && await this.processWebVTTCues(aD, 1 / 0), this.processTimestamps(aD);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const aD of this.trackDatas) {
            await this.finalizeCurrentChunk(aD);
            const DD = Sa(aD);
            if (DD > 0) {
              let ED = 0;
              for (const DD of aD.samples) ED += DD.size;
              aD.avgBitrate = Math.round(8 * ED / DD)
            } else aD.avgBitrate = 0;
            let ED = 0,
              cD = 0,
              mD = 0;
            for (let kD = 0; kD < aD.samples.length; kD++) {
              const DD = aD.samples[kD];
              for (cD += DD.size; DD.decodeTimestamp - aD.samples[ED].decodeTimestamp >= 1;) cD -= aD.samples[ED].size, ED++;
              mD = Math.max(mD, cD)
            }
            if (aD.maxBitrate = 8 * mD, null !== aD.startTimestampOffset)
              for (let kD = 0; kD < aD.samples.length; kD++) {
                const DD = aD.samples[kD];
                DD.timestamp -= aD.startTimestampOffset, DD.decodeTimestamp -= aD.startTimestampOffset
              }
          }
        if ((0, vD.O)(this.writer), (0, vD.O)(this.boxWriter), "in-memory" === this.fastStart) {
          let DD;
          this.mdat = iD(!1);
          for (let aD = 0; aD < 2; aD++) {
            const ED = zD(this),
              aD = this.boxWriter.measureBox(ED);
            DD = this.boxWriter.measureBox(this.mdat);
            let cD = this.writer.getPos() + aD + DD;
            for (const mD of this.finalizedChunks) {
              mD.offset = cD;
              for (const {
                  data: ED
                }
                of mD.samples)(0, vD.O)(ED), cD += ED.byteLength, DD += ED.byteLength
            }
            if (cD < 2 ** 32) break;
            DD >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const ED = zD(this);
          if (this.boxWriter.writeBox(ED), this.formatOptions.onMoov) {
            const {
              data: DD,
              start: ED
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(DD, ED)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = DD, this.boxWriter.writeBox(this.mdat);
          for (const aD of this.finalizedChunks)
            for (const DD of aD.samples)(0, vD.O)(DD.data), this.writer.write(DD.data), DD.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: DD,
              start: ED
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(DD, ED)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const DD = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(LD()), this.boxWriter.writeBox(xD(this, DD))
          } else {
            const DD = this.writer.getPos(),
              aD = (ED = this.trackDatas, XD("mfra", void 0, [...ED.map(xE), iE()]));
            this.boxWriter.writeBox(aD);
            const cD = this.writer.getPos() - DD;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(cD)
          }
        else {
          (0, vD.O)(this.mdat);
          const DD = this.boxWriter.offsets.get(this.mdat);
          (0, vD.O)(void 0 !== DD);
          const ED = this.writer.getPos() - DD;
          if (this.mdat.size = ED, this.mdat.largeSize = ED >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: DD,
              start: ED
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(DD, ED)
          }
          const aD = zD(this);
          if ("reserve" === this.fastStart) {
            (0, vD.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(aD);
            const DD = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: DD
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(aD);
          if (this.formatOptions.onMoov) {
            const {
              data: DD,
              start: ED
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(DD, ED)
          }
        }
        var ED;
        DD()
      }
    }
    class Fa {
      constructor(DD) {
        this.value = DD
      }
    }
    class ja {
      constructor(DD) {
        this.value = DD
      }
    }
    class Va {
      constructor(DD) {
        this.value = DD
      }
    }
    class ea {
      constructor(DD) {
        this.value = DD
      }
    }
    var ba;
    ! function(DD) {
      DD[DD.EBML = 440786851] = "EBML", DD[DD.EBMLVersion = 17030] = "EBMLVersion", DD[DD.EBMLReadVersion = 17143] = "EBMLReadVersion", DD[DD.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", DD[DD.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", DD[DD.DocType = 17026] = "DocType", DD[DD.DocTypeVersion = 17031] = "DocTypeVersion", DD[DD.DocTypeReadVersion = 17029] = "DocTypeReadVersion", DD[DD.Void = 236] = "Void", DD[DD.Segment = 408125543] = "Segment", DD[DD.SeekHead = 290298740] = "SeekHead", DD[DD.Seek = 19899] = "Seek", DD[DD.SeekID = 21419] = "SeekID", DD[DD.SeekPosition = 21420] = "SeekPosition", DD[DD.Duration = 17545] = "Duration", DD[DD.Info = 357149030] = "Info", DD[DD.TimestampScale = 2807729] = "TimestampScale", DD[DD.MuxingApp = 19840] = "MuxingApp", DD[DD.WritingApp = 22337] = "WritingApp", DD[DD.Tracks = 374648427] = "Tracks", DD[DD.TrackEntry = 174] = "TrackEntry", DD[DD.TrackNumber = 215] = "TrackNumber", DD[DD.TrackUID = 29637] = "TrackUID", DD[DD.TrackType = 131] = "TrackType", DD[DD.FlagEnabled = 185] = "FlagEnabled", DD[DD.FlagDefault = 136] = "FlagDefault", DD[DD.FlagForced = 21930] = "FlagForced", DD[DD.FlagOriginal = 21934] = "FlagOriginal", DD[DD.FlagHearingImpaired = 21931] = "FlagHearingImpaired", DD[DD.FlagVisualImpaired = 21932] = "FlagVisualImpaired", DD[DD.FlagCommentary = 21935] = "FlagCommentary", DD[DD.FlagLacing = 156] = "FlagLacing", DD[DD.Name = 21358] = "Name", DD[DD.Language = 2274716] = "Language", DD[DD.LanguageBCP47 = 2274717] = "LanguageBCP47", DD[DD.CodecID = 134] = "CodecID", DD[DD.CodecPrivate = 25506] = "CodecPrivate", DD[DD.CodecDelay = 22186] = "CodecDelay", DD[DD.SeekPreRoll = 22203] = "SeekPreRoll", DD[DD.DefaultDuration = 2352003] = "DefaultDuration", DD[DD.Video = 224] = "Video", DD[DD.PixelWidth = 176] = "PixelWidth", DD[DD.PixelHeight = 186] = "PixelHeight", DD[DD.DisplayWidth = 21680] = "DisplayWidth", DD[DD.DisplayHeight = 21690] = "DisplayHeight", DD[DD.DisplayUnit = 21682] = "DisplayUnit", DD[DD.AlphaMode = 21440] = "AlphaMode", DD[DD.Audio = 225] = "Audio", DD[DD.SamplingFrequency = 181] = "SamplingFrequency", DD[DD.Channels = 159] = "Channels", DD[DD.BitDepth = 25188] = "BitDepth", DD[DD.SimpleBlock = 163] = "SimpleBlock", DD[DD.BlockGroup = 160] = "BlockGroup", DD[DD.Block = 161] = "Block", DD[DD.BlockAdditions = 30113] = "BlockAdditions", DD[DD.BlockMore = 166] = "BlockMore", DD[DD.BlockAdditional = 165] = "BlockAdditional", DD[DD.BlockAddID = 238] = "BlockAddID", DD[DD.BlockDuration = 155] = "BlockDuration", DD[DD.ReferenceBlock = 251] = "ReferenceBlock", DD[DD.Cluster = 524531317] = "Cluster", DD[DD.Timestamp = 231] = "Timestamp", DD[DD.Cues = 475249515] = "Cues", DD[DD.CuePoint = 187] = "CuePoint", DD[DD.CueTime = 179] = "CueTime", DD[DD.CueTrackPositions = 183] = "CueTrackPositions", DD[DD.CueTrack = 247] = "CueTrack", DD[DD.CueClusterPosition = 241] = "CueClusterPosition", DD[DD.Colour = 21936] = "Colour", DD[DD.MatrixCoefficients = 21937] = "MatrixCoefficients", DD[DD.TransferCharacteristics = 21946] = "TransferCharacteristics", DD[DD.Primaries = 21947] = "Primaries", DD[DD.Range = 21945] = "Range", DD[DD.Projection = 30320] = "Projection", DD[DD.ProjectionType = 30321] = "ProjectionType", DD[DD.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", DD[DD.ProjectionPosePitch = 30324] = "ProjectionPosePitch", DD[DD.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", DD[DD.Attachments = 423732329] = "Attachments", DD[DD.AttachedFile = 24999] = "AttachedFile", DD[DD.FileDescription = 18046] = "FileDescription", DD[DD.FileName = 18030] = "FileName", DD[DD.FileMediaType = 18016] = "FileMediaType", DD[DD.FileData = 18012] = "FileData", DD[DD.FileUID = 18094] = "FileUID", DD[DD.Chapters = 272869232] = "Chapters", DD[DD.Tags = 307544935] = "Tags", DD[DD.Tag = 29555] = "Tag", DD[DD.Targets = 25536] = "Targets", DD[DD.TargetTypeValue = 26826] = "TargetTypeValue", DD[DD.TargetType = 25546] = "TargetType", DD[DD.TagTrackUID = 25541] = "TagTrackUID", DD[DD.TagEditionUID = 25545] = "TagEditionUID", DD[DD.TagChapterUID = 25540] = "TagChapterUID", DD[DD.TagAttachmentUID = 25542] = "TagAttachmentUID", DD[DD.SimpleTag = 26568] = "SimpleTag", DD[DD.TagName = 17827] = "TagName", DD[DD.TagLanguage = 17530] = "TagLanguage", DD[DD.TagString = 17543] = "TagString", DD[DD.TagBinary = 17541] = "TagBinary", DD[DD.ContentEncodings = 28032] = "ContentEncodings", DD[DD.ContentEncoding = 25152] = "ContentEncoding", DD[DD.ContentEncodingOrder = 20529] = "ContentEncodingOrder", DD[DD.ContentEncodingScope = 20530] = "ContentEncodingScope", DD[DD.ContentCompression = 20532] = "ContentCompression", DD[DD.ContentCompAlgo = 16980] = "ContentCompAlgo", DD[DD.ContentCompSettings = 16981] = "ContentCompSettings", DD[DD.ContentEncryption = 20533] = "ContentEncryption"
    }(ba || (ba = {}));
    ba.EBML, ba.Segment, ba.SeekHead, ba.Info, ba.Cluster, ba.Tracks, ba.Cues, ba.Attachments, ba.Chapters, ba.Tags;
    const Wa = DD => DD < 256 ? 1 : DD < 65536 ? 2 : DD < 1 << 24 ? 3 : DD < 2 ** 32 ? 4 : DD < 2 ** 40 ? 5 : 6,
      wa = DD => DD < 256n ? 1 : DD < 65536n ? 2 : DD < 1n << 24n ? 3 : DD < 1n << 32n ? 4 : DD < 1n << 40n ? 5 : DD < 1n << 48n ? 6 : DD < 1n << 56n ? 7 : 8,
      Ma = DD => DD >= -64 && DD < 64 ? 1 : DD >= -8192 && DD < 8192 ? 2 : DD >= -1048576 && DD < 1 << 20 ? 3 : DD >= -(1 << 27) && DD < 1 << 27 ? 4 : DD >= -(2 ** 34) && DD < 2 ** 34 ? 5 : 6;
    class Aa {
      constructor(DD) {
        this.writer = DD, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(DD) {
        this.helperView.setUint8(0, DD), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(DD) {
        this.helperView.setFloat32(0, DD, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(DD) {
        this.helperView.setFloat64(0, DD, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wa(DD),
          aD = 0;
        switch (ED) {
          case 6:
            this.helperView.setUint8(aD++, DD / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(aD++, DD / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(aD++, DD >> 24);
          case 3:
            this.helperView.setUint8(aD++, DD >> 16);
          case 2:
            this.helperView.setUint8(aD++, DD >> 8);
          case 1:
            this.helperView.setUint8(aD++, DD);
            break;
          default:
            throw new Error("Bad unsigned int size " + ED)
        }
        this.writer.write(this.helper.subarray(0, aD))
      }
      writeUnsignedBigInt(DD) {
        let ED = 0;
        for (let aD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wa(DD)) - 1; aD >= 0; aD--) this.helperView.setUint8(ED++, Number(DD >> BigInt(8 * aD) & 0xffn));
        this.writer.write(this.helper.subarray(0, ED))
      }
      writeSignedInt(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ma(DD);
        DD < 0 && (DD += 2 ** (8 * ED)), this.writeUnsignedInt(DD, ED)
      }
      writeVarInt(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (DD => {
            if (DD < 127) return 1;
            if (DD < 16383) return 2;
            if (DD < 2097151) return 3;
            if (DD < 268435455) return 4;
            if (DD < 2 ** 35 - 1) return 5;
            if (DD < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + DD)
          })(DD),
          aD = 0;
        switch (ED) {
          case 1:
            this.helperView.setUint8(aD++, 128 | DD);
            break;
          case 2:
            this.helperView.setUint8(aD++, 64 | DD >> 8), this.helperView.setUint8(aD++, DD);
            break;
          case 3:
            this.helperView.setUint8(aD++, 32 | DD >> 16), this.helperView.setUint8(aD++, DD >> 8), this.helperView.setUint8(aD++, DD);
            break;
          case 4:
            this.helperView.setUint8(aD++, 16 | DD >> 24), this.helperView.setUint8(aD++, DD >> 16), this.helperView.setUint8(aD++, DD >> 8), this.helperView.setUint8(aD++, DD);
            break;
          case 5:
            this.helperView.setUint8(aD++, 8 | DD / 2 ** 32 & 7), this.helperView.setUint8(aD++, DD >> 24), this.helperView.setUint8(aD++, DD >> 16), this.helperView.setUint8(aD++, DD >> 8), this.helperView.setUint8(aD++, DD);
            break;
          case 6:
            this.helperView.setUint8(aD++, 4 | DD / 2 ** 40 & 3), this.helperView.setUint8(aD++, DD / 2 ** 32 | 0), this.helperView.setUint8(aD++, DD >> 24), this.helperView.setUint8(aD++, DD >> 16), this.helperView.setUint8(aD++, DD >> 8), this.helperView.setUint8(aD++, DD);
            break;
          default:
            throw new Error("Bad EBML varint size " + ED)
        }
        this.writer.write(this.helper.subarray(0, aD))
      }
      writeAsciiString(DD) {
        this.writer.write(new Uint8Array(DD.split("").map((DD => DD.charCodeAt(0)))))
      }
      writeEBML(DD) {
        if (null !== DD)
          if (DD instanceof Uint8Array) this.writer.write(DD);
          else if (Array.isArray(DD))
          for (const ED of DD) this.writeEBML(ED);
        else if (this.offsets.set(DD, this.writer.getPos()), this.writeUnsignedInt(DD.id), Array.isArray(DD.data)) {
          const ED = this.writer.getPos(),
            aD = -1 === DD.size ? 1 : DD.size ?? 4; - 1 === DD.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + aD);
          const cD = this.writer.getPos();
          if (this.dataOffsets.set(DD, cD), this.writeEBML(DD.data), -1 !== DD.size) {
            const DD = this.writer.getPos() - cD,
              mD = this.writer.getPos();
            this.writer.seek(ED), this.writeVarInt(DD, aD), this.writer.seek(mD)
          }
        } else if ("number" === typeof DD.data) {
          const ED = DD.size ?? Wa(DD.data);
          this.writeVarInt(ED), this.writeUnsignedInt(DD.data, ED)
        } else if ("bigint" === typeof DD.data) {
          const ED = DD.size ?? wa(DD.data);
          this.writeVarInt(ED), this.writeUnsignedBigInt(DD.data, ED)
        } else if ("string" === typeof DD.data) this.writeVarInt(DD.data.length), this.writeAsciiString(DD.data);
        else if (DD.data instanceof Uint8Array) this.writeVarInt(DD.data.byteLength, DD.size), this.writer.write(DD.data);
        else if (DD.data instanceof Fa) this.writeVarInt(4), this.writeFloat32(DD.data.value);
        else if (DD.data instanceof ja) this.writeVarInt(8), this.writeFloat64(DD.data.value);
        else if (DD.data instanceof Va) {
          const ED = DD.size ?? Ma(DD.data.value);
          this.writeVarInt(ED), this.writeSignedInt(DD.data.value, ED)
        } else if (DD.data instanceof ea) {
          const ED = vD.Wc.encode(DD.data.value);
          this.writeVarInt(ED.length), this.writer.write(ED)
        } else(0, vD.N)(DD.data)
      }
    }
    const Pa = {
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
    const Na = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Ga extends CD {
      constructor(DD, ED) {
        super(DD), this.trackDatas = [], this.allTracksKnown = (0, vD.pc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = ED
      }
      async start() {
        const DD = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Aa(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const ED of this.output.tracks) ED.isVideoTrack() && ED.metadata.decoderConfig ? this.getVideoTrackData(ED, ED.metadata.primingPacket ?? null, {
          decoderConfig: ED.metadata.decoderConfig
        }) : ED.isAudioTrack() && ED.metadata.decoderConfig && this.getAudioTrackData(ED, ED.metadata.primingPacket ?? null, {
          decoderConfig: ED.metadata.decoderConfig
        });
        DD()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const DD = {
          id: ba.EBML,
          data: [{
            id: ba.EBMLVersion,
            data: 1
          }, {
            id: ba.EBMLReadVersion,
            data: 1
          }, {
            id: ba.EBMLMaxIDLength,
            data: 4
          }, {
            id: ba.EBMLMaxSizeLength,
            data: 8
          }, {
            id: ba.DocType,
            data: this.format instanceof La ? "webm" : "matroska"
          }, {
            id: ba.DocTypeVersion,
            data: 4
          }, {
            id: ba.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(DD), this.format._options.onEbmlHeader) {
          const {
            data: DD,
            start: ED
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(DD, ED)
        }
      }
      maybeCreateSeekHead(DD) {
        if (this.format._options.appendOnly) return;
        const ED = new Uint8Array([28, 83, 187, 107]),
          aD = new Uint8Array([21, 73, 169, 102]),
          cD = new Uint8Array([22, 84, 174, 107]),
          mD = new Uint8Array([25, 65, 164, 105]),
          kD = new Uint8Array([18, 84, 195, 103]),
          TD = {
            id: ba.SeekHead,
            data: [{
              id: ba.Seek,
              data: [{
                id: ba.SeekID,
                data: aD
              }, {
                id: ba.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: ba.Seek,
              data: [{
                id: ba.SeekID,
                data: cD
              }, {
                id: ba.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: ba.Seek,
              data: [{
                id: ba.SeekID,
                data: mD
              }, {
                id: ba.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: ba.Seek,
              data: [{
                id: ba.SeekID,
                data: kD
              }, {
                id: ba.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: ba.Seek,
              data: [{
                id: ba.SeekID,
                data: ED
              }, {
                id: ba.SeekPosition,
                size: 5,
                data: DD ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = TD
      }
      createSegmentInfo() {
        const DD = {
          id: ba.Duration,
          data: new ja(0)
        };
        this.segmentDuration = DD;
        const ED = {
          id: ba.Info,
          data: [{
            id: ba.TimestampScale,
            data: 1e6
          }, {
            id: ba.MuxingApp,
            data: eD.d
          }, {
            id: ba.WritingApp,
            data: eD.d
          }, this.format._options.appendOnly ? null : DD]
        };
        this.segmentInfo = ED
      }
      createTracks() {
        const DD = {
          id: ba.Tracks,
          data: []
        };
        this.tracksElement = DD;
        for (const ED of this.trackDatas) {
          let aD = Pa[ED.track.source._codec];
          (0, vD.O)(aD), "audio" === ED.type && "dts" === ED.track.source._codec && ("dtse" === ED.info.decoderConfig.codec ? aD = "A_DTS/EXPRESS" : "dtsl" === ED.info.decoderConfig.codec && (aD = "A_DTS/LOSSLESS"));
          let cD = 0;
          if ("audio" === ED.type && "opus" === ED.track.source._codec) {
            cD = 8e7;
            const DD = ED.info.decoderConfig.description;
            if (DD) {
              const ED = (0, vD.bd)(DD),
                aD = (0, FD.lb)(ED);
              cD = Math.round(aD.preSkip / mD.j * 1e9)
            }
          }
          DD.data.push({
            id: ba.TrackEntry,
            data: [{
              id: ba.TrackNumber,
              data: ED.track.id
            }, {
              id: ba.TrackUID,
              data: ED.track.id
            }, {
              id: ba.TrackType,
              data: Na[ED.type]
            }, !1 === ED.track.metadata.disposition?.default ? {
              id: ba.FlagDefault,
              data: 0
            } : null, ED.track.metadata.disposition?.forced ? {
              id: ba.FlagForced,
              data: 1
            } : null, ED.track.metadata.disposition?.hearingImpaired ? {
              id: ba.FlagHearingImpaired,
              data: 1
            } : null, ED.track.metadata.disposition?.visuallyImpaired ? {
              id: ba.FlagVisualImpaired,
              data: 1
            } : null, ED.track.metadata.disposition?.original ? {
              id: ba.FlagOriginal,
              data: 1
            } : null, ED.track.metadata.disposition?.commentary ? {
              id: ba.FlagCommentary,
              data: 1
            } : null, {
              id: ba.FlagLacing,
              data: 0
            }, {
              id: ba.Language,
              data: ED.track.metadata.languageCode ?? vD.G
            }, {
              id: ba.CodecID,
              data: aD
            }, ED.codecPrivate ? {
              id: ba.CodecPrivate,
              data: (0, vD.bd)(ED.codecPrivate)
            } : null, cD > 0 ? {
              id: ba.SeekPreRoll,
              data: cD
            } : null, void 0 !== ED.track.metadata.name ? {
              id: ba.Name,
              data: new ea(ED.track.metadata.name)
            } : null, "video" === ED.type ? this.videoSpecificTrackInfo(ED) : null, "audio" === ED.type ? this.audioSpecificTrackInfo(ED) : null, "subtitle" === ED.type ? this.subtitleSpecificTrackInfo(ED) : null]
          })
        }
      }
      videoSpecificTrackInfo(DD) {
        const {
          frameRate: ED,
          transformationMatrix: aD
        } = DD.track.metadata, cD = [ED ? {
          id: ba.DefaultDuration,
          data: 1e9 / ED
        } : null];
        let mD, kD, TD;
        if (aD) {
          mD = (0, vD.ib)(aD);
          const DD = (0, vD.kc)((0, vD.xc)(-mD), aD);
          kD = Math.sign(DD[0]), TD = Math.sign(DD[4]), -1 === TD && (TD = 1, kD = -kD, mD = (0, vD.lc)(mD + 180))
        } else mD = DD.track.metadata.rotation ?? 0, kD = DD.track.metadata.flip ? -1 : 1, TD = 1;
        const nD = mD ? (0, vD.lc)(-1 === kD ? mD : -mD) : 0,
          sD = Math.round(Math.acos(kD) * vD.s),
          ID = Math.round(Math.acos(TD) * vD.s),
          uD = !!DD.info.aspectRatio && DD.info.aspectRatio.num * DD.info.height !== DD.info.aspectRatio.den * DD.info.width,
          yD = DD.info.decoderConfig.colorSpace,
          SD = {
            id: ba.Video,
            data: [{
              id: ba.PixelWidth,
              data: DD.info.width
            }, {
              id: ba.PixelHeight,
              data: DD.info.height
            }, uD ? {
              id: ba.DisplayWidth,
              data: DD.info.aspectRatio.num
            } : null, uD ? {
              id: ba.DisplayHeight,
              data: DD.info.aspectRatio.den
            } : null, uD ? {
              id: ba.DisplayUnit,
              data: 3
            } : null, DD.info.alphaMode ? {
              id: ba.AlphaMode,
              data: 1
            } : null, (0, vD.db)(yD) ? null : {
              id: ba.Colour,
              data: [{
                id: ba.MatrixCoefficients,
                data: null != yD?.matrix ? vD.p[yD.matrix] : 2
              }, {
                id: ba.TransferCharacteristics,
                data: null != yD?.transfer ? vD.A[yD.transfer] : 2
              }, {
                id: ba.Primaries,
                data: null != yD?.primaries ? vD.h[yD.primaries] : 2
              }, {
                id: ba.Range,
                data: null != yD?.fullRange ? yD.fullRange ? 2 : 1 : 0
              }]
            }, nD || sD || ID ? {
              id: ba.Projection,
              data: [{
                id: ba.ProjectionType,
                data: 0
              }, sD ? {
                id: ba.ProjectionPoseYaw,
                data: new Fa(sD)
              } : null, ID ? {
                id: ba.ProjectionPosePitch,
                data: new Fa(ID)
              } : null, nD ? {
                id: ba.ProjectionPoseRoll,
                data: new Fa((nD + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return cD.push(SD), cD
      }
      audioSpecificTrackInfo(DD) {
        const ED = mD.n.includes(DD.track.source._codec) ? (0, mD.V)(DD.track.source._codec) : null;
        return [{
          id: ba.Audio,
          data: [{
            id: ba.SamplingFrequency,
            data: new Fa(DD.info.sampleRate)
          }, {
            id: ba.Channels,
            data: DD.info.numberOfChannels
          }, ED ? {
            id: ba.BitDepth,
            data: 8 * ED.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(DD) {
        return []
      }
      maybeCreateTags() {
        const DD = [],
          ED = (ED, aD) => {
            DD.push({
              id: ba.SimpleTag,
              data: [{
                id: ba.TagName,
                data: new ea(ED)
              }, "string" === typeof aD ? {
                id: ba.TagString,
                data: new ea(aD)
              } : {
                id: ba.TagBinary,
                data: aD
              }]
            })
          },
          aD = this.output._metadataTags,
          cD = new Set;
        for (const {
            key: mD,
            value: kD
          }
          of(0, vD._b)(aD)) switch (mD) {
          case "title":
            ED("TITLE", kD), cD.add("TITLE");
            break;
          case "description":
            ED("DESCRIPTION", kD), cD.add("DESCRIPTION");
            break;
          case "artist":
            ED("ARTIST", kD), cD.add("ARTIST");
            break;
          case "album":
            ED("ALBUM", kD), cD.add("ALBUM");
            break;
          case "albumArtist":
            ED("ALBUM_ARTIST", kD), cD.add("ALBUM_ARTIST");
            break;
          case "genre":
            ED("GENRE", kD), cD.add("GENRE");
            break;
          case "beatsPerMinute":
            ED("BPM", kD.toString()), cD.add("BPM");
            break;
          case "comment":
            ED("COMMENT", kD), cD.add("COMMENT");
            break;
          case "lyrics":
            ED("LYRICS", kD), cD.add("LYRICS");
            break;
          case "date":
            ED("DATE", kD.toISOString().slice(0, 10)), cD.add("DATE");
            break;
          case "trackNumber":
            ED("PART_NUMBER", void 0 !== aD.tracksTotal ? `${kD}/${aD.tracksTotal}` : kD.toString()), cD.add("PART_NUMBER");
            break;
          case "discNumber":
            ED("DISC", void 0 !== aD.discsTotal ? `${kD}/${aD.discsTotal}` : kD.toString()), cD.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, vD.N)(mD)
        }
        if (aD.raw)
          for (const mD in aD.raw) {
            const DD = aD.raw[mD];
            null == DD || cD.has(mD) || ("string" === typeof DD || DD instanceof Uint8Array) && ED(mD, DD)
          }
        0 !== DD.length && (this.tagsElement = {
          id: ba.Tags,
          data: [{
            id: ba.Tag,
            data: [{
              id: ba.Targets,
              data: [{
                id: ba.TargetTypeValue,
                data: 50
              }, {
                id: ba.TargetType,
                data: "MOVIE"
              }]
            }, ...DD]
          }]
        })
      }
      maybeCreateAttachments() {
        const DD = this.output._metadataTags,
          ED = [],
          aD = new Set,
          cD = DD.images ?? [];
        for (const mD of cD) {
          let DD, cD = mD.name;
          if (void 0 === cD) {
            cD = ("coverFront" === mD.kind ? "cover" : "coverBack" === mD.kind ? "back" : "image") + ((0, vD.rb)(mD.mimeType) ?? "")
          }
          for (;;) {
            DD = 0n;
            for (let ED = 0; ED < 8; ED++) DD <<= 8n, DD |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== DD && !aD.has(DD)) break
          }
          aD.add(DD), ED.push({
            id: ba.AttachedFile,
            data: [void 0 !== mD.description ? {
              id: ba.FileDescription,
              data: new ea(mD.description)
            } : null, {
              id: ba.FileName,
              data: new ea(cD)
            }, {
              id: ba.FileMediaType,
              data: mD.mimeType
            }, {
              id: ba.FileData,
              data: mD.data
            }, {
              id: ba.FileUID,
              data: DD
            }]
          })
        }
        for (const [mD, kD] of Object.entries(DD.raw ?? {})) {
          if (!(kD instanceof SD.e)) continue;
          /^\d+$/.test(mD) && (cD.find((DD => DD.mimeType === kD.mimeType && (0, vD.dd)(DD.data, kD.data))) || ED.push({
            id: ba.AttachedFile,
            data: [void 0 !== kD.description ? {
              id: ba.FileDescription,
              data: new ea(kD.description)
            } : null, {
              id: ba.FileName,
              data: new ea(kD.name ?? "")
            }, {
              id: ba.FileMediaType,
              data: kD.mimeType ?? ""
            }, {
              id: ba.FileData,
              data: kD.data
            }, {
              id: ba.FileUID,
              data: BigInt(mD)
            }]
          }))
        }
        0 !== ED.length && (this.attachmentsElement = {
          id: ba.Attachments,
          data: ED
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const DD = {
          id: ba.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = DD, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(DD), this.format._options.onSegmentHeader) {
          const {
            data: DD,
            start: ED
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(DD, ED)
        }
      }
      createCues() {
        this.cues = {
          id: ba.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, vD.O)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const DD of this.output.tracks)
          if (!DD.source._closed && !this.trackDatas.some((ED => ED.track === DD))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const DD = this.trackDatas.map((DD => {
          if ("video" === DD.type) return DD.info.decoderConfig.codec;
          if ("audio" === DD.type) return DD.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [DD.track.source._codec]
        }));
        return (DD => {
          let ED = (DD.hasVideo ? "video/" : DD.hasAudio ? "audio/" : "application/") + (DD.isWebM ? "webm" : "x-matroska");
          DD.codecStrings.length > 0 && (ED += `; codecs="${[...new Set(DD.codecStrings.filter(Boolean))].join(", ")}"`);
          return ED
        })({
          isWebM: this.format instanceof La,
          hasVideo: this.trackDatas.some((DD => "video" === DD.type)),
          hasAudio: this.trackDatas.some((DD => "audio" === DD.type)),
          codecStrings: DD
        })
      }
      getVideoTrackData(DD, ED, aD) {
        const cD = this.trackDatas.find((ED => ED.track === DD));
        if (cD) return cD;
        (0, mD.bb)(aD, DD.source._codec), (0, vD.O)(aD), (0, vD.O)(aD.decoderConfig), (0, vD.O)(void 0 !== aD.decoderConfig.codedWidth), (0, vD.O)(void 0 !== aD.decoderConfig.codedHeight);
        const kD = aD.decoderConfig.displayAspectWidth,
          TD = aD.decoderConfig.displayAspectHeight,
          nD = void 0 === kD || void 0 === TD ? null : (0, vD.Qc)({
            num: kD,
            den: TD
          }),
          sD = {
            track: DD,
            type: "video",
            info: {
              width: aD.decoderConfig.codedWidth,
              height: aD.decoderConfig.codedHeight,
              aspectRatio: nD,
              decoderConfig: aD.decoderConfig,
              alphaMode: DD.metadata.canBeTransparent || (ED ? !!ED.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: aD.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === DD.source._codec ? sD.codecPrivate = new Uint8Array((0, mD.K)(sD.info.decoderConfig.codec)) : "av1" === DD.source._codec ? sD.codecPrivate = new Uint8Array((0, mD.G)(sD.info.decoderConfig.codec)) : "prores" === DD.source._codec && (sD.codecPrivate = vD.Wc.encode(aD.decoderConfig.codec)), this.trackDatas.push(sD), this.trackDatas.sort(((DD, ED) => DD.track.id - ED.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), sD
      }
      getAudioTrackData(DD, ED, aD) {
        const kD = this.trackDatas.find((ED => ED.track === DD));
        if (kD) return kD;
        (0, mD.Y)(aD, DD.source._codec), (0, vD.O)(aD), (0, vD.O)(aD.decoderConfig);
        const TD = {
          ...aD.decoderConfig
        };
        let sD = !1;
        if ("aac" === DD.source._codec && !TD.description) {
          if (!ED) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const DD = sa(nD.tempFromBytes(ED.data));
          if (!DD) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const aD = cD.f[DD.samplingFrequencyIndex],
            mD = cD.e[DD.channelConfiguration];
          if (void 0 === aD || void 0 === mD) throw new Error("Invalid ADTS frame header.");
          TD.description = (0, cD.h)({
            objectType: DD.objectType,
            outputSampleRate: aD,
            outputNumberOfChannels: mD
          }), sD = !0
        }
        const ID = {
          track: DD,
          type: "audio",
          info: {
            numberOfChannels: aD.decoderConfig.numberOfChannels,
            sampleRate: aD.decoderConfig.sampleRate,
            decoderConfig: TD,
            requiresAdtsStripping: sD
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: TD.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(ID), this.trackDatas.sort(((DD, ED) => DD.track.id - ED.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ID
      }
      getSubtitleTrackData(DD, ED) {
        const aD = this.trackDatas.find((ED => ED.track === DD));
        if (aD) return aD;
        (0, mD.ab)(ED), (0, vD.O)(ED), (0, vD.O)(ED.config);
        const cD = {
          track: DD,
          type: "subtitle",
          info: {
            config: ED.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: vD.Wc.encode(ED.config.description),
          closed: !1
        };
        return this.trackDatas.push(cD), this.trackDatas.sort(((DD, ED) => DD.track.id - ED.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), cD
      }
      async addEncodedVideoPacket(DD, ED, aD) {
        const cD = await this.mutex.acquire();
        try {
          const cD = this.getVideoTrackData(DD, ED, aD);
          cD.info.alphaMode ??= !!ED.sideData.alpha;
          let mD = ED.data;
          if ("prores" === DD.source._codec) {
            if (mD.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            mD = mD.subarray(8)
          }
          const kD = "key" === ED.type;
          this.validateTimestamp(cD.track, ED.timestamp, kD);
          let TD = ED.timestamp,
            nD = ED.duration;
          void 0 !== DD.metadata.frameRate && (TD = (0, vD.yc)(TD, DD.metadata.frameRate), nD = (0, vD.yc)(nD, DD.metadata.frameRate));
          const sD = cD.info.alphaMode ? ED.sideData.alpha ?? null : null,
            ID = this.createInternalChunk(mD, TD, nD, ED.type, sD);
          "vp9" === DD.source._codec && this.fixVP9ColorSpace(cD, ID), cD.chunkQueue.push(ID), await this.interleaveChunks()
        } finally {
          cD()
        }
      }
      async addEncodedAudioPacket(DD, ED, aD) {
        const cD = await this.mutex.acquire();
        try {
          const cD = this.getAudioTrackData(DD, ED, aD);
          let mD = ED.data;
          if (cD.info.requiresAdtsStripping) {
            const DD = sa(nD.tempFromBytes(mD));
            if (!DD) throw new Error("Expected ADTS frame, didn't get one.");
            const ED = null === DD.crcCheck ? 7 : 9;
            mD = mD.subarray(ED)
          }
          const kD = "key" === ED.type;
          this.validateTimestamp(cD.track, ED.timestamp, kD);
          const TD = this.createInternalChunk(mD, ED.timestamp, ED.duration, ED.type);
          cD.chunkQueue.push(TD), await this.interleaveChunks()
        } finally {
          cD()
        }
      }
      async addSubtitleCue(DD, ED, aD) {
        const cD = await this.mutex.acquire();
        try {
          const cD = this.getSubtitleTrackData(DD, aD);
          this.validateTimestamp(cD.track, ED.timestamp, !0);
          let mD = ED.text;
          const kD = Math.round(1e3 * ED.timestamp);
          VD.h.lastIndex = 0, mD = mD.replace(VD.h, (DD => {
            const ED = (0, VD.l)(DD.slice(1, -1)) - kD;
            return `<${(0,VD.f)(ED)}>`
          }));
          const TD = vD.Wc.encode(mD),
            nD = `${ED.settings??""}\n${ED.identifier??""}\n${ED.notes??""}`,
            sD = this.createInternalChunk(TD, ED.timestamp, ED.duration, "key", nD.trim() ? vD.Wc.encode(nD) : null);
          cD.chunkQueue.push(sD), await this.interleaveChunks()
        } finally {
          cD()
        }
      }
      async interleaveChunks() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (DD || this.allTracksAreKnown()) {
          DD: for (;;) {
            let ED = null,
              aD = 1 / 0;
            for (const mD of this.trackDatas) {
              if (!DD && 0 === mD.chunkQueue.length && !mD.closed) break DD;
              mD.chunkQueue.length > 0 && mD.chunkQueue[0].timestamp < aD && (ED = mD, aD = mD.chunkQueue[0].timestamp)
            }
            if (!ED) break;
            const cD = ED.chunkQueue.shift();
            this.writeBlock(ED, cD)
          }
          DD || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(DD, ED) {
        if ("key" !== ED.type) return;
        if (!DD.info.decoderConfig.colorSpace || !DD.info.decoderConfig.colorSpace.matrix) return;
        const aD = new jD.c(ED.data);
        aD.skipBits(2);
        const cD = aD.readBits(1),
          mD = (aD.readBits(1) << 1) + cD;
        3 === mD && aD.skipBits(1);
        if (aD.readBits(1)) return;
        if (0 !== aD.readBits(1)) return;
        aD.skipBits(2);
        if (4817730 !== aD.readBits(24)) return;
        mD >= 2 && aD.skipBits(1);
        const kD = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [DD.info.decoderConfig.colorSpace.matrix];
        (0, vD.jd)(ED.data, aD.pos, aD.pos + 3, kD)
      }
      createInternalChunk(DD, ED, aD, cD) {
        return {
          data: DD,
          type: cD,
          timestamp: ED,
          duration: aD,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(DD, ED) {
        this.segment || this.createSegment();
        const aD = Math.round(1e3 * ED.timestamp),
          cD = this.trackDatas.every((aD => {
            if (DD === aD) return "key" === ED.type;
            const cD = aD.chunkQueue[0];
            return cD ? "key" === cD.type : aD.closed
          }));
        let mD = !1;
        if (this.currentCluster) {
          (0, vD.O)(null !== this.currentClusterStartMsTimestamp), (0, vD.O)(null !== this.currentClusterMaxMsTimestamp);
          const DD = aD - this.currentClusterStartMsTimestamp;
          mD = cD && aD > this.currentClusterMaxMsTimestamp && DD >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || DD > 32767
        } else mD = !0;
        mD && this.createNewCluster(aD);
        const kD = aD - this.currentClusterStartMsTimestamp;
        if (kD < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const DD = this.format instanceof La ? "WebM" : "Matroska";
            TD.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${DD}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const nD = new Uint8Array(4),
          sD = new DataView(nD.buffer);
        sD.setUint8(0, 128 | DD.track.id), sD.setInt16(1, kD, !1);
        const ID = Math.round(1e3 * ED.duration);
        if (!!ED.additions || "subtitle" === DD.type) {
          const cD = {
            id: ba.BlockGroup,
            data: [{
              id: ba.Block,
              data: [nD, ED.data]
            }, "delta" === ED.type ? {
              id: ba.ReferenceBlock,
              data: new Va(DD.lastWrittenMsTimestamp - aD)
            } : null, ED.additions ? {
              id: ba.BlockAdditions,
              data: [{
                id: ba.BlockMore,
                data: [{
                  id: ba.BlockAddID,
                  data: 1
                }, {
                  id: ba.BlockAdditional,
                  data: ED.additions
                }]
              }]
            } : null, ID > 0 ? {
              id: ba.BlockDuration,
              data: ID
            } : null]
          };
          this.ebmlWriter.writeEBML(cD)
        } else {
          sD.setUint8(3, Number("key" === ED.type) << 7);
          const DD = {
            id: ba.SimpleBlock,
            data: [nD, ED.data]
          };
          this.ebmlWriter.writeEBML(DD)
        }
        this.startTimestamp = Math.min(this.startTimestamp, aD), this.endTimestamp = Math.max(this.endTimestamp, aD + ID), DD.lastWrittenMsTimestamp = aD, this.trackDatasInCurrentCluster.has(DD) || this.trackDatasInCurrentCluster.set(DD, {
          firstMsTimestamp: aD
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, aD)
      }
      createNewCluster(DD) {
        DD = Math.max(0, DD), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: ba.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: ba.Timestamp,
            data: DD
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = DD, this.currentClusterMaxMsTimestamp = DD, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, vD.O)(this.currentCluster), !this.format._options.appendOnly) {
          const DD = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            ED = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(DD, 5), this.writer.seek(ED)
        }
        if (this.format._options.onCluster) {
          (0, vD.O)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: DD,
            start: ED
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(DD, ED, this.currentClusterStartMsTimestamp / 1e3)
        }
        const DD = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          ED = new Map;
        for (const [cD, {
            firstMsTimestamp: mD
          }] of this.trackDatasInCurrentCluster) ED.has(mD) || ED.set(mD, []), ED.get(mD).push(cD);
        const aD = [...ED.entries()].sort(((DD, ED) => DD[0] - ED[0]));
        for (const [cD, mD] of aD)(0, vD.O)(this.cues), this.cues.data.push({
          id: ba.CuePoint,
          data: [{
            id: ba.CueTime,
            data: Math.max(0, cD)
          }, ...mD.map((ED => ({
            id: ba.CueTrackPositions,
            data: [{
              id: ba.CueTrack,
              data: ED.track.id
            }, {
              id: ba.CueClusterPosition,
              data: DD
            }]
          })))]
        })
      }
      async onTrackClose(DD) {
        const ED = await this.mutex.acquire(),
          aD = this.trackDatas.find((ED => ED.track === DD));
        aD && (aD.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), ED()
      }
      async finalize() {
        const DD = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const ED of this.trackDatas) ED.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, vD.O)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const DD = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(DD, 6);
          const ED = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new ja(ED), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, vD.O)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        DD()
      }
    }
    const ta = new Uint32Array(256);
    for (let xa = 0; xa < 256; xa++) {
      let DD = xa << 24;
      for (let ED = 0; ED < 8; ED++) DD = 2147483648 & DD ? DD << 1 ^ 79764919 : DD << 1;
      ta[xa] = DD >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Ka = new Uint32Array(256);
    for (let xa = 0; xa < 256; xa++) {
      let DD = xa << 24;
      for (let ED = 0; ED < 8; ED++) DD = 2147483648 & DD ? DD << 1 ^ 79764919 : DD << 1;
      Ka[xa] = DD >>> 0 & 4294967295
    }
    const Ha = DD => {
        let ED = 4294967295;
        for (let aD = 0; aD < DD.length; aD++) {
          const cD = DD[aD];
          ED = (ED << 8 ^ Ka[ED >>> 24 ^ cD]) >>> 0
        }
        return ED
      },
      Qa = new Uint8Array(16);
    {
      const DD = (0, vD._c)(Qa);
      Qa[0] = 0, DD.setUint16(1, 45069, !1), DD.setUint16(3, 1, !1), Qa[5] = 193, Qa[6] = 0, Qa[7] = 0, DD.setUint16(8, 1, !1), DD.setUint16(10, 61440, !1), DD.setUint32(12, Ha(Qa.subarray(0, 12)), !1)
    }
    var ra;
    aD(43718);
    ! function(DD) {
      DD[DD.PCM = 1] = "PCM", DD[DD.IEEE_FLOAT = 3] = "IEEE_FLOAT", DD[DD.ALAW = 6] = "ALAW", DD[DD.MULAW = 7] = "MULAW", DD[DD.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(ra || (ra = {}));
    aD(43724), aD(43736), aD(43652);
    class qa {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((DD => mD.r.includes(DD)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((DD => mD.b.includes(DD)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((DD => mD.p.includes(DD)))
      }
      _codecUnsupportedHint(DD) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Ba extends qa {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(DD.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== DD.minimumFragmentDuration && (!(0, vD.Qb)(DD.minimumFragmentDuration) || DD.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== DD.onFtyp && "function" !== typeof DD.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== DD.onMoov && "function" !== typeof DD.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== DD.onMdat && "function" !== typeof DD.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== DD.onMoof && "function" !== typeof DD.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== DD.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(DD.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = DD
      }
      getSupportedTrackCounts() {
        const DD = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: DD
          },
          audio: {
            min: 0,
            max: DD
          },
          subtitle: {
            min: 0,
            max: DD
          },
          total: {
            min: 0,
            max: DD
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
      _createMuxer(DD) {
        return new Ca(DD, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Ja extends Ba {
      constructor(DD) {
        super(DD)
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
        return [...mD.r, ...mD.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...mD.p]
      }
      _codecUnsupportedHint(DD) {
        return (new Xa).getSupportedCodecs().includes(DD) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Ra extends Ba {
      constructor(DD) {
        super(DD)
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
        return [...mD.r, ...mD.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...mD.p]
      }
    }
    class Xa extends Ba {
      constructor(DD) {
        super(DD)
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
        return [...mD.r, ...mD.b]
      }
      _codecUnsupportedHint(DD) {
        return (new Ja).getSupportedCodecs().includes(DD) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class oa extends qa {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.appendOnly && "boolean" !== typeof DD.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== DD.minimumClusterDuration && (!(0, vD.Qb)(DD.minimumClusterDuration) || DD.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== DD.onEbmlHeader && "function" !== typeof DD.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== DD.onSegmentHeader && "function" !== typeof DD.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== DD.onCluster && "function" !== typeof DD.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = DD
      }
      _createMuxer(DD) {
        return new Ga(DD, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const DD = 127;
        return {
          video: {
            min: 0,
            max: DD
          },
          audio: {
            min: 0,
            max: DD
          },
          subtitle: {
            min: 0,
            max: DD
          },
          total: {
            min: 0,
            max: DD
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
        return [...mD.r, ...mD.h, ...mD.n.filter((DD => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(DD))), ...mD.p]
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
    class La extends oa {
      constructor(DD) {
        super(DD)
      }
      getSupportedCodecs() {
        return [...mD.r.filter((DD => ["vp8", "vp9", "av1"].includes(DD))), ...mD.b.filter((DD => ["opus", "vorbis"].includes(DD))), ...mD.p]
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
      _codecUnsupportedHint(DD) {
        return (new oa).getSupportedCodecs().includes(DD) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43652: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => bD
    });
    var cD = aD(43655),
      mD = aD(43658),
      kD = aD(43661),
      TD = aD(43736),
      vD = aD(43709),
      nD = aD(43705),
      sD = aD(43692),
      ID = aD(43718),
      uD = aD(43681);
    const yD = ["video", "audio", "subtitle"];
    class SD {
      constructor(DD, ED, aD, cD, mD) {
        this.id = DD, this.output = ED, this.type = aD, this.source = cD, this.metadata = mD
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
      canBePairedWith(DD) {
        if (!(DD instanceof SD)) throw new TypeError("other must be an OutputTrack.");
        if (this === DD) return !1;
        const ED = (0, cD.Zc)(this.metadata.group),
          aD = (0, cD.Zc)(DD.metadata.group);
        for (const cD of ED) {
          if (this.type !== DD.type && aD.some((DD => cD === DD))) return !0;
          if (aD.some((DD => cD._pairedGroups.has(DD)))) return !0
        }
        return !1
      }
    }
    class CD extends SD {
      constructor(DD, ED, aD, cD) {
        super(DD, ED, "video", aD, cD)
      }
    }
    class FD extends SD {
      constructor(DD, ED, aD, cD) {
        super(DD, ED, "audio", aD, cD)
      }
    }
    class jD extends SD {
      constructor(DD, ED, aD, cD) {
        super(DD, ED, "subtitle", aD, cD)
      }
    }
    class VD {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(DD) {
        if (!(DD instanceof VD)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === DD) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(DD), DD._pairedGroups.add(this)
      }
    }
    const eD = DD => {
      if (!DD || "object" !== typeof DD) throw new TypeError("metadata must be an object.");
      if (void 0 !== DD.languageCode && !(0, cD.Jb)(DD.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== DD.name && "string" !== typeof DD.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== DD.disposition && (0, mD.l)(DD.disposition), void 0 !== DD.maximumPacketCount && (!Number.isInteger(DD.maximumPacketCount) || DD.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== DD.bitrate && (!Number.isFinite(DD.bitrate) || DD.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== DD.averageBitrate && (!Number.isFinite(DD.averageBitrate) || DD.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== DD.group && !(DD.group instanceof VD) && (!Array.isArray(DD.group) || DD.group.some((DD => !(DD instanceof VD))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class bD extends cD.m {
      get target() {
        const DD = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(DD);
        const ED = this._getRootTarget();
        if ((0, cD.Ub)(ED)) throw new TypeError(DD);
        return ED
      }
      constructor(DD) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new VD, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new cD.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (!(DD.format instanceof kD.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(DD.target instanceof vD.i || DD.target instanceof vD.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (DD.target instanceof vD.i && this._rememberTarget(DD.target), void 0 !== DD.initTarget && !(DD.initTarget instanceof vD.i) && "function" !== typeof DD.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== DD.onFinalize && "function" !== typeof DD.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = DD.format, this._target = DD.target, this._onFinalize = DD.onFinalize ?? null, this._initTarget = DD.initTarget ?? null, this._initTarget instanceof vD.i && this._rememberTarget(this._initTarget), this._muxer = DD.format._createMuxer(this)
      }
      _getTargetValidated(DD) {
        (0, cD.O)(this._target instanceof vD.f);
        const ED = this._target.getTarget(DD),
          aD = DD => {
            if (!(DD instanceof vD.i)) throw new TypeError("getTarget must return a Target.");
            return DD
          };
        return (0, cD.Ub)(ED) ? ED.then(aD) : aD(ED)
      }
      async _getTarget(DD) {
        (0, cD.O)(this._target instanceof vD.f);
        const ED = await this._getTargetValidated(DD);
        return this._emit("target", {
          target: ED,
          request: DD,
          isRoot: DD.isRoot
        }), "canceled" === this.state ? await ED._close() : this._rememberTarget(ED), ED
      }
      _rememberTarget(DD) {
        this._unfinalizedTargets.add(DD), DD.on("finalized", (() => this._unfinalizedTargets.delete(DD)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, cD.O)(null !== this._initTarget), this._initTarget instanceof vD.i) return this._initTarget;
        const DD = await this._initTarget();
        return "canceled" === this.state ? await DD._close() : this._rememberTarget(DD), DD
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof vD.i) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const DD = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          ED = this._getTargetValidated(DD),
          aD = ED => ("canceled" === this.state ? ED._close() : this._rememberTarget(ED), this._emit("target", {
            target: ED,
            request: DD,
            isRoot: !0
          }), this._rootTarget = ED, ED);
        return (0, cD.Ub)(ED) ? this._rootTargetPromise = ED.then(aD) : aD(ED)
      }
      _getRootWriter(DD) {
        return this._rootWriterPromise ??= (async () => {
          const ED = await this._getRootTarget(),
            aD = new nD.d(ED, "boolean" === typeof DD ? DD : DD(ED));
          return aD.start(), aD
        })()
      }
      addVideoTrack(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(DD instanceof TD.m)) throw new TypeError("source must be a VideoSource.");
        if (eD(ED), void 0 !== ED.rotation && ![0, 90, 180, 270].includes(ED.rotation)) throw new TypeError(`Invalid video rotation: ${ED.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== ED.flip && "boolean" !== typeof ED.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== ED.transformationMatrix && (!Array.isArray(ED.transformationMatrix) || 9 !== ED.transformationMatrix.length || !ED.transformationMatrix.every((DD => Number.isFinite(DD))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== ED.frameRate && (!Number.isFinite(ED.frameRate) || ED.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${ED.frameRate}. Must be a positive number.`);
        if (void 0 !== ED.hasOnlyKeyPackets && "boolean" !== typeof ED.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== ED.canBeTransparent && "boolean" !== typeof ED.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== ED.decoderConfig && (0, uD.bb)({
            decoderConfig: ED.decoderConfig
          }, DD._codec), void 0 !== ED.primingPacket) {
          if (!(ED.primingPacket instanceof ID.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ED.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const aD = {
          ...ED
        };
        return aD.group ??= this.defaultTrackGroup, this._addTrack(new CD(this.tracks.length + 1, this, DD, aD))
      }
      addAudioTrack(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(DD instanceof TD.b)) throw new TypeError("source must be an AudioSource.");
        if (eD(ED), void 0 !== ED.decoderConfig && (0, uD.Y)({
            decoderConfig: ED.decoderConfig
          }, DD._codec), void 0 !== ED.primingPacket) {
          if (!(ED.primingPacket instanceof ID.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ED.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const aD = {
          ...ED
        };
        return aD.group ??= this.defaultTrackGroup, this._addTrack(new FD(this.tracks.length + 1, this, DD, aD))
      }
      addSubtitleTrack(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(DD instanceof TD.j)) throw new TypeError("source must be a SubtitleSource.");
        eD(ED);
        const aD = {
          ...ED
        };
        return aD.group ??= this.defaultTrackGroup, this._addTrack(new jD(this.tracks.length + 1, this, DD, aD))
      }
      setMetadataTags(DD) {
        if ((0, mD.k)(DD), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = DD
      }
      _addTrack(DD) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (DD.source._connectedTrack) throw new Error("Source is already used for a track.");
        const ED = this.format.getSupportedTrackCounts(),
          aD = this.tracks.reduce(((ED, aD) => ED + (aD.type === DD.type ? 1 : 0)), 0),
          cD = ED[DD.type].max;
        if (aD === cD) throw new Error(0 === cD ? `${this.format._name} does not support ${DD.type} tracks.` : `${this.format._name} does not support more than ${cD} ${DD.type} track` + (1 === cD ? "" : "s") + ".");
        const mD = ED.total.max;
        if (this.tracks.length === mD) throw new Error(`${this.format._name} does not support more than ${mD} tracks` + (1 === mD ? "" : "s") + " in total.");
        if (DD.isVideoTrack()) {
          const ED = this.format.getSupportedVideoCodecs();
          if (0 === ED.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(DD.source._codec));
          if (!ED.includes(DD.source._codec)) throw new Error(`Codec '${DD.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${ED.map((DD=>`'${DD}'`)).join(", ")}.` + this.format._codecUnsupportedHint(DD.source._codec))
        } else if (DD.isAudioTrack()) {
          const ED = this.format.getSupportedAudioCodecs();
          if (0 === ED.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(DD.source._codec));
          if (!ED.includes(DD.source._codec)) throw new Error(`Codec '${DD.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ED.map((DD=>`'${DD}'`)).join(", ")}.` + this.format._codecUnsupportedHint(DD.source._codec))
        } else if (DD.isSubtitleTrack()) {
          const ED = this.format.getSupportedSubtitleCodecs();
          if (0 === ED.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(DD.source._codec));
          if (!ED.includes(DD.source._codec)) throw new Error(`Codec '${DD.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ED.map((DD=>`'${DD}'`)).join(", ")}.` + this.format._codecUnsupportedHint(DD.source._codec))
        }
        return this.tracks.push(DD), DD.source._connectedTrack = DD, DD
      }
      hasEnoughTracks() {
        const DD = this.format.getSupportedTrackCounts();
        for (const aD of yD) {
          if (this.tracks.reduce(((DD, ED) => DD + (ED.type === aD ? 1 : 0)), 0) < DD[aD].min) return !1
        }
        const ED = DD.total.min;
        return !(this.tracks.length < ED)
      }
      async start() {
        const DD = this.format.getSupportedTrackCounts();
        for (const aD of yD) {
          const ED = this.tracks.reduce(((DD, ED) => DD + (ED.type === aD ? 1 : 0)), 0),
            cD = DD[aD].min;
          if (ED < cD) throw new Error(cD === DD[aD].max ? `${this.format._name} requires exactly ${cD} ${aD} track${1===cD?"":"s"}.` : `${this.format._name} requires at least ${cD} ${aD} track${1===cD?"":"s"}.`)
        }
        const ED = DD.total.min;
        if (this.tracks.length < ED) throw new Error(ED === DD.total.max ? `${this.format._name} requires exactly ${ED} track` + (1 === ED ? "" : "s") + "." : `${this.format._name} requires at least ${ED} track` + (1 === ED ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (sD.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const DD = this._mutex.acquire();
          try {
            await this._muxer.start();
            const DD = this.tracks.map((DD => DD.source._start()));
            await Promise.all(DD)
          } finally {
            (await DD)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const DD = await this._mutex.acquire();
          try {
            const DD = this.tracks.map((DD => DD.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(DD), await Promise.all([...this._unfinalizedTargets].map((DD => DD._close()))), this._unfinalizedTargets.clear()
          } finally {
            DD()
          }
        })() : void("finalized" === this.state && sD.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (sD.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const DD = await this._mutex.acquire();
          try {
            const DD = this.tracks.map((DD => DD.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(DD), await this._muxer.finalize(), this._rootWriterPromise) {
              const DD = await this._rootWriterPromise;
              DD.finalized || (await DD.flush(), await DD.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (ED) {
            throw this.state = "canceled", ED
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((DD => DD._close().catch((() => {}))))), this._unfinalizedTargets.clear(), DD()
          }
        })()
      }
    }
  },
  43718: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      d: () => mD
    });
    var cD = aD(43655);
    const mD = new Uint8Array(0);
    class kD {
      constructor(DD, ED, aD, cD) {
        let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          TD = arguments.length > 5 ? arguments[5] : void 0,
          vD = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = DD, this.type = ED, this.timestamp = aD, this.duration = cD, this.sequenceNumber = kD, DD === mD && void 0 === TD) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === TD && (TD = DD.byteLength), !(DD instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== ED && "delta" !== ED) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(aD)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(cD) || cD < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(kD)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(TD) || TD < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== vD && ("object" !== typeof vD || !vD)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== vD?.alpha && !(vD.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== vD?.alphaByteLength && (!Number.isInteger(vD.alphaByteLength) || vD.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = TD, this.sideData = vD ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === mD
      }
      get microsecondTimestamp() {
        return Math.trunc(cD.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(cD.w * this.duration)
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: DD,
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
      static fromEncodedChunk(DD, ED) {
        if (!(DD instanceof EncodedVideoChunk || DD instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const aD = new Uint8Array(DD.byteLength);
        return DD.copyTo(aD), new kD(aD, DD.type, DD.timestamp / 1e6, (DD.duration ?? 0) / 1e6, void 0, void 0, ED)
      }
      clone(DD) {
        if (void 0 !== DD && ("object" !== typeof DD || null === DD)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== DD?.data && !(DD.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== DD?.type && "key" !== DD.type && "delta" !== DD.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== DD?.timestamp && !Number.isFinite(DD.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== DD?.duration && !Number.isFinite(DD.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== DD?.sequenceNumber && !Number.isFinite(DD.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== DD?.sideData && ("object" !== typeof DD.sideData || null === DD.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new kD(DD?.data ?? this.data, DD?.type ?? this.type, DD?.timestamp ?? this.timestamp, DD?.duration ?? this.duration, DD?.sequenceNumber ?? this.sequenceNumber, this.byteLength, DD?.sideData ?? this.sideData)
      }
    }
  },
  43733: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => rD,
      h: () => SD,
      j: () => xD,
      l: () => oD,
      p: () => wD
    });
    var cD = aD(43655),
      mD = aD(43692),
      kD = function(DD, ED, aD) {
        if (null !== ED && void 0 !== ED) {
          if ("object" !== typeof ED && "function" !== typeof ED) throw new TypeError("Object expected.");
          var cD, mD;
          if (aD) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            cD = ED[Symbol.asyncDispose]
          }
          if (void 0 === cD) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            cD = ED[Symbol.dispose], aD && (mD = cD)
          }
          if ("function" !== typeof cD) throw new TypeError("Object not disposable.");
          mD && (cD = function() {
            try {
              mD.call(this)
            } catch (DD) {
              return Promise.reject(DD)
            }
          }), DD.stack.push({
            value: ED,
            dispose: cD,
            async: aD
          })
        } else aD && DD.stack.push({
          async: !0
        });
        return ED
      },
      TD = function(DD) {
        return function(ED) {
          function aD(aD) {
            ED.error = ED.hasError ? new DD(aD, ED.error, "An error was suppressed during disposal.") : aD, ED.hasError = !0
          }
          var cD, mD = 0;
          return function DD() {
            for (; cD = ED.stack.pop();) try {
              if (!cD.async && 1 === mD) return mD = 0, ED.stack.push(cD), Promise.resolve().then(DD);
              if (cD.dispose) {
                var kD = cD.dispose.call(cD.value);
                if (cD.async) return mD |= 2, Promise.resolve(kD).then(DD, (function(ED) {
                  return aD(ED), DD()
                }))
              } else mD |= 1
            } catch (TD) {
              aD(TD)
            }
            if (1 === mD) return ED.hasError ? Promise.reject(ED.error) : Promise.resolve();
            if (ED.hasError) throw ED.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(DD, ED, aD) {
        var cD = new Error(aD);
        return cD.name = "SuppressedError", cD.error = DD, cD.suppressed = ED, cD
      });
    (0, cD.mc)();
    let vD = -1 / 0,
      nD = -1 / 0,
      sD = null;
    "undefined" !== typeof FinalizationRegistry && (sD = new FinalizationRegistry((DD => {
      const ED = performance.now();
      "video" === DD.type ? (ED - vD >= 1e3 && (mD.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), vD = ED), "undefined" !== typeof VideoFrame && DD.data instanceof VideoFrame && DD.data.close()) : (ED - nD >= 1e3 && (mD.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), nD = ED), "undefined" !== typeof AudioData && DD.data instanceof AudioData && DD.data.close())
    })));
    class ID {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const uD = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      yD = new Set(uD);
    class SD {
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
        return Math.trunc(cD.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(cD.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(DD, ED) {
        if (this._closed = !1, DD instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && DD instanceof SharedArrayBuffer || ArrayBuffer.isView(DD)) {
          if (!ED || "object" !== typeof ED) throw new TypeError("init must be an object.");
          if (void 0 === ED.format || !yD.has(ED.format)) throw new TypeError("init.format must be one of: " + uD.join(", "));
          if (!Number.isInteger(ED.codedWidth) || ED.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(ED.codedHeight) || ED.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== ED.rotation && ![0, 90, 180, 270].includes(ED.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ED.flip && "boolean" !== typeof ED.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ED.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ED.duration && (!Number.isFinite(ED.duration) || ED.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ED.layout) {
            if (!Array.isArray(ED.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const DD of ED.layout) {
              if (!DD || "object" !== typeof DD || Array.isArray(DD)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(DD.offset) || DD.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(DD.stride) || DD.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== ED.visibleRect && (0, cD.hd)(ED.visibleRect, "init.visibleRect"), void 0 !== ED.displayWidth && (!Number.isInteger(ED.displayWidth) || ED.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== ED.displayHeight && (!Number.isInteger(ED.displayHeight) || ED.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== ED.displayWidth !== (void 0 !== ED.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = ED.format, this.rotation = ED.rotation ?? 0, this.flip = ED.flip ?? !1, this.timestamp = ED.timestamp, this.duration = ED.duration ?? 0;
          const aD = ED.layout ?? AD(ED.format, ED.codedWidth, ED.codedHeight);
          let mD = ED.colorSpace ?? null;
          null === mD && (mD = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: ED.visibleRect?.left ?? 0,
            top: ED.visibleRect?.top ?? 0,
            width: ED.visibleRect?.width ?? ED.codedWidth,
            height: ED.visibleRect?.height ?? ED.codedHeight
          }, void 0 !== ED.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? ED.displayWidth : ED.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? ED.displayHeight : ED.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = ED._doNotCopy ? (0, cD.bd)(DD) : (0, cD.bd)(DD).slice(), this._layout = aD, this.colorSpace = new eD(mD)
        } else if ("undefined" !== typeof VideoFrame && DD instanceof VideoFrame) {
          if (void 0 !== ED?.rotation && ![0, 90, 180, 270].includes(ED.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ED?.flip && "boolean" !== typeof ED.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== ED?.timestamp && !Number.isFinite(ED?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== ED?.duration && (!Number.isFinite(ED.duration) || ED.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== ED?.visibleRect && (0, cD.hd)(ED.visibleRect, "init.visibleRect"), this._data = DD, this._layout = null, this.format = DD.format, this.visibleRect = {
            left: DD.visibleRect?.x ?? 0,
            top: DD.visibleRect?.y ?? 0,
            width: DD.visibleRect?.width ?? DD.codedWidth,
            height: DD.visibleRect?.height ?? DD.codedHeight
          }, this.rotation = ED?.rotation ?? 0, this.flip = ED?.flip ?? !1, this.squarePixelWidth = DD.displayWidth, this.squarePixelHeight = DD.displayHeight, this.timestamp = ED?.timestamp ?? DD.timestamp / 1e6, this.duration = ED?.duration ?? (DD.duration ?? 0) / 1e6, this.colorSpace = new eD(DD.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && DD instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && DD instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && DD instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && DD instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && DD instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && DD instanceof OffscreenCanvas) {
          if (!ED || "object" !== typeof ED) throw new TypeError("init must be an object.");
          if (void 0 !== ED.rotation && ![0, 90, 180, 270].includes(ED.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ED.flip && "boolean" !== typeof ED.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ED.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ED.duration && (!Number.isFinite(ED.duration) || ED.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ED.visibleRect && (0, cD.hd)(ED.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new SD(new VideoFrame(DD, {
            timestamp: Math.trunc(ED.timestamp * cD.w),
            duration: Math.trunc((ED.duration ?? 0) * cD.w) || void 0,
            visibleRect: ED.visibleRect && {
              x: ED.visibleRect.left,
              y: ED.visibleRect.top,
              width: ED.visibleRect.width,
              height: ED.visibleRect.height
            }
          }), ED);
          let aD = 0,
            mD = 0;
          if ("naturalWidth" in DD ? (aD = DD.naturalWidth, mD = DD.naturalHeight) : "videoWidth" in DD ? (aD = DD.videoWidth, mD = DD.videoHeight) : "width" in DD && (aD = Number(DD.width), mD = Number(DD.height)), !aD || !mD) throw new TypeError("Could not determine dimensions.");
          const kD = ED.visibleRect ?? {
              left: 0,
              top: 0,
              width: aD,
              height: mD
            },
            TD = new OffscreenCanvas(kD.width, kD.height),
            vD = TD.getContext("2d", {
              alpha: (0, cD.Gb)(),
              willReadFrequently: !0
            });
          if (!vD) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          vD.drawImage(DD, -kD.left, -kD.top), this._data = TD, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: kD.width,
            height: kD.height
          }, this.squarePixelWidth = kD.width, this.squarePixelHeight = kD.height, this.rotation = ED.rotation ?? 0, this.flip = ED.flip ?? !1, this.timestamp = ED.timestamp, this.duration = ED.duration ?? 0, this.colorSpace = new eD({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(DD instanceof ID)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!ED || "object" !== typeof ED) throw new TypeError("init must be an object.");
          if (void 0 !== ED.rotation && ![0, 90, 180, 270].includes(ED.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ED.flip && "boolean" !== typeof ED.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ED.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ED.duration && (!Number.isFinite(ED.duration) || ED.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = DD, DD._referenceCount++, this.format = DD.getFormat(), null !== this.format && !uD.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: DD.getCodedWidth(),
              height: DD.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = DD.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = DD.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = ED.rotation ?? 0, this.flip = ED.flip ?? !1, this.timestamp = ED.timestamp, this.duration = ED.duration ?? 0, this.colorSpace = DD.getColorSpace()
        }
        this.encodeOptions = ED?.encodeOptions ?? {}, this.pixelAspectRatio = (0, cD.Qc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), sD?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, cD.O)(null !== this._data), this._data instanceof ID ? new SD(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : bD(this._data) ? new SD(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, cD.O)(this._layout), new SD(this._data, {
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
        })) : new SD(this._data, {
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
        this._closed || (sD?.unregister(this), this._data instanceof ID ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : bD(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (MD(DD), this._closed) throw new Error("VideoSample is closed.");
        if (null == (DD.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (bD(this._data)) return this._data.allocationSize(DD);
        return ND(this, DD).allocationSize
      }
      async copyTo(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, cD.vb)(DD)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (MD(ED), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ED.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, cD.O)(null !== this._data), bD(this._data)) return this._data.copyTo(DD, ED);
        if (ED.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(ED.format)) {
          if (!(this._data instanceof ID)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const aD = this.toVideoFrame(),
              cD = await aD.copyTo(DD, ED);
            return aD.close(), cD
          } {
            const aD = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const cD = kD(aD, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, ED.colorSpace ?? "srgb"), !1);
              if (!(cD instanceof SD)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(cD.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${cD.format}' instead.`);
              return await cD.copyTo(DD, ED)
            } catch (yD) {
              aD.error = yD, aD.hasError = !0
            } finally {
              TD(aD)
            }
          }
        }
        const aD = ND(this, ED);
        (0, cD.O)(this.format);
        const mD = (0, cD.bd)(DD);
        if (mD.byteLength < aD.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${aD.allocationSize}, Available: ${mD.byteLength}`);
        const vD = PD(this.format);
        let nD;
        if (this._data instanceof ID) {
          let DD = this._data.getDataPlanes();
          if ((0, cD.Ub)(DD) && (DD = await DD), !Array.isArray(DD) || DD.some((DD => !(DD.data instanceof Uint8Array) || !Number.isInteger(DD.stride) || DD.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          nD = DD
        } else if (this._data instanceof Uint8Array)(0, cD.O)(this._layout), (0, cD.O)(this._layout.length === vD.length), nD = this._layout.map(((DD, ED) => {
          const aD = Math.ceil(this.codedHeight / vD[ED].heightDivisor);
          return {
            data: this._data.subarray(DD.offset, DD.offset + DD.stride * aD),
            stride: DD.stride
          }
        }));
        else {
          const DD = this._data.getContext("2d");
          (0, cD.O)(DD);
          const ED = DD.getImageData(0, 0, this.codedWidth, this.codedHeight);
          nD = [{
            data: (0, cD.bd)(ED.data),
            stride: 4 * this.codedWidth
          }]
        }
        const sD = [],
          uD = vD.length;
        for (let cD = 0; cD < uD; cD++) {
          const DD = aD.computedLayouts[cD],
            ED = nD[cD].stride,
            kD = nD[cD].data;
          let TD = DD.sourceTop * ED;
          TD += DD.sourceLeftBytes;
          let vD = DD.destinationOffset;
          const ID = DD.sourceWidthBytes,
            uD = {
              offset: vD,
              stride: DD.destinationStride
            };
          for (let aD = 0; aD < DD.sourceHeight; aD++) {
            if (TD + ID > kD.byteLength) throw new Error("Source buffer OOB read.");
            if (vD + ID > mD.byteLength) throw new Error("Destination buffer OOB write.");
            const aD = kD.subarray(TD, TD + ID);
            mD.set(aD, vD), TD += ED, vD += DD.destinationStride
          }
          sD.push(uD)
        }
        if (void 0 !== ED.format) {
          const DD = this.format.startsWith("RGB") !== ED.format.startsWith("RGB"),
            cD = this.format.includes("X") && ED.format.includes("A");
          if (DD || cD)
            for (let ED = 0; ED < aD.allocationSize; ED += 4) {
              if (DD) {
                const DD = mD[ED],
                  aD = mD[ED + 2];
                mD[ED] = aD, mD[ED + 2] = DD
              }
              cD && (mD[ED + 3] = 255)
            }
        }
        return sD
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, cD.O)(null !== this._data), this._data instanceof ID) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const DD = this._data.getDataPlanes();
          if ((0, cD.Ub)(DD)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const ED = DD.reduce(((DD, ED) => DD + ED.data.byteLength), 0),
            aD = new Uint8Array(ED);
          let mD = 0;
          const kD = [];
          for (const cD of DD) aD.set(cD.data, mD), kD.push(mD), mD += cD.data.byteLength;
          return new VideoFrame(aD, {
            format: this.format,
            layout: DD.map(((DD, ED) => ({
              offset: kD[ED],
              stride: DD.stride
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
        return bD(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, cD.O)(this._layout), new VideoFrame(this._data, {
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
      draw(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
        let sD = 0,
          ID = 0,
          uD = this.displayWidth,
          yD = this.displayHeight,
          SD = 0,
          CD = 0,
          FD = this.displayWidth,
          jD = this.displayHeight;
        if (void 0 !== kD ? (sD = ED, ID = aD, uD = cD, yD = mD, SD = kD, CD = TD, void 0 !== vD ? (FD = vD, jD = nD) : (FD = uD, jD = yD)) : (SD = ED, CD = aD, void 0 !== cD && (FD = cD, jD = mD)), !("undefined" !== typeof CanvasRenderingContext2D && DD instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && DD instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(sD)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(ID)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(uD) || uD < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(yD) || yD < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(SD)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(CD)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(FD) || FD < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(jD) || jD < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: sD,
          sy: ID,
          sWidth: uD,
          sHeight: yD
        } = this._unmapSourceRegion(sD, ID, uD, yD, this.rotation, this.flip));
        const VD = this.toCanvasImageSource();
        DD.save();
        const eD = SD + FD / 2,
          bD = CD + jD / 2;
        DD.translate(eD, bD), this.flip && DD.scale(-1, 1), DD.rotate(this.rotation * Math.PI / 180);
        const WD = this.rotation % 180 === 0 ? 1 : FD / jD;
        DD.scale(1 / WD, WD), DD.drawImage(VD, sD, ID, uD, yD, -FD / 2, -jD / 2, FD, jD), DD.restore()
      }
      drawWithFit(DD, ED) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && DD instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && DD instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!ED || "object" !== typeof ED) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(ED.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== ED.rotation && ![0, 90, 180, 270].includes(ED.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== ED.flip && "boolean" !== typeof ED.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== ED.crop && wD(ED.crop, "options.");
        const aD = DD.canvas.width,
          cD = DD.canvas.height,
          mD = ED.rotation ?? this.rotation,
          kD = ED.flip ?? this.flip,
          [TD, vD] = mD % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let nD, sD, ID, uD, yD = ED.crop;
        yD && (yD = WD(yD, TD, vD));
        const {
          sx: SD,
          sy: CD,
          sWidth: FD,
          sHeight: jD
        } = this._unmapSourceRegion(ED.crop?.left ?? 0, ED.crop?.top ?? 0, ED.crop?.width ?? TD, ED.crop?.height ?? vD, mD, kD);
        if ("fill" === ED.fit) nD = 0, sD = 0, ID = aD, uD = cD;
        else {
          const [DD, mD] = ED.crop ? [ED.crop.width, ED.crop.height] : [TD, vD], kD = "contain" === ED.fit ? Math.min(aD / DD, cD / mD) : Math.max(aD / DD, cD / mD);
          ID = DD * kD, uD = mD * kD, nD = (aD - ID) / 2, sD = (cD - uD) / 2
        }
        DD.save();
        const VD = mD % 180 === 0 ? 1 : ID / uD;
        DD.translate(aD / 2, cD / 2), kD && DD.scale(-1, 1), DD.rotate(mD * Math.PI / 180), DD.scale(1 / VD, VD), DD.translate(-aD / 2, -cD / 2), DD.drawImage(this.toCanvasImageSource(), SD, CD, FD, jD, nD, sD, ID, uD), DD.restore()
      }
      _unmapSourceRegion(DD, ED, aD, cD, mD, kD) {
        if (kD) {
          DD = (mD % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - DD - aD
        }
        return 90 === mD ? [DD, ED, aD, cD] = [ED, this.squarePixelHeight - DD - aD, cD, aD] : 180 === mD ? [DD, ED] = [this.squarePixelWidth - DD - aD, this.squarePixelHeight - ED - cD] : 270 === mD && ([DD, ED, aD, cD] = [this.squarePixelWidth - ED - cD, DD, cD, aD]), {
          sx: DD,
          sy: ED,
          sWidth: aD,
          sHeight: cD
        }
      }
      _drawWithFitAndMipmapping(DD, ED, aD) {
        const cD = DD.width,
          mD = DD.height,
          [kD, TD] = aD.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          vD = aD.crop ? aD.crop.width : kD,
          nD = aD.crop ? aD.crop.height : TD;
        let sD = 0;
        2 * cD < vD && 2 * mD < nD && (sD = Math.floor(Math.log2(Math.min(vD / cD, nD / mD))));
        const ID = cD * 2 ** sD,
          uD = mD * 2 ** sD,
          {
            canvas: yD,
            context: SD,
            isNew: CD
          } = sD > 0 ? VD(ID, uD) : {
            canvas: DD,
            context: ED,
            isNew: aD.targetIsFresh
          };
        SD.imageSmoothingQuality = "high", aD.fillBlack ? (SD.fillStyle = "black", SD.fillRect(0, 0, ID, uD)) : CD || SD.clearRect(0, 0, ID, uD), this.drawWithFit(SD, {
          fit: aD.fit,
          rotation: aD.rotation,
          flip: aD.flip,
          crop: aD.crop
        }), SD.globalCompositeOperation = "copy";
        for (let FD = sD; FD > 1; FD--) {
          const DD = cD * 2 ** FD,
            ED = mD * 2 ** FD;
          SD.drawImage(yD, 0, 0, DD, ED, 0, 0, DD / 2, ED / 2)
        }
        SD.globalCompositeOperation = "source-over", sD > 0 && (ED.imageSmoothingQuality = "high", ED.globalCompositeOperation = "copy", ED.drawImage(yD, 0, 0, 2 * cD, 2 * mD, 0, 0, cD, mD), ED.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, cD.O)(null !== this._data), this._data instanceof ID || this._data instanceof Uint8Array) {
          const DD = this.toVideoFrame();
          return queueMicrotask((() => DD.close())), DD
        }
        return this._data
      }
      async transform(DD) {
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.width && (!Number.isInteger(DD.width) || DD.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== DD.height && (!Number.isInteger(DD.height) || DD.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== DD.roundDimensionsTo && (!Number.isInteger(DD.roundDimensionsTo) || DD.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== DD.fit && !["fill", "contain", "cover"].includes(DD.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== DD.width && void 0 !== DD.height && void 0 === DD.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== DD.rotate && ![0, 90, 180, 270].includes(DD.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== DD.flip && "boolean" !== typeof DD.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== DD.crop && wD(DD.crop, "options."), void 0 !== DD.alpha && !["keep", "discard"].includes(DD.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: ED,
          flip: aD
        } = (0, cD.fb)(this.rotation, this.flip, DD.rotate ?? 0, DD.flip ?? !1), [mD, kD] = ED % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let TD = DD.crop;
        TD && (TD = WD(TD, mD, kD));
        const vD = TD ? TD.width : mD,
          nD = TD ? TD.height : kD,
          sD = vD / nD;
        let ID, uD;
        void 0 !== DD.width && void 0 === DD.height ? (ID = DD.width, uD = ID / sD) : void 0 === DD.width && void 0 !== DD.height ? (uD = DD.height, ID = uD * sD) : void 0 !== DD.width && void 0 !== DD.height ? (ID = DD.width, uD = DD.height) : (ID = vD, uD = nD), ID = (0, cD.Bc)(ID, DD.roundDimensionsTo ?? 1), uD = (0, cD.Bc)(uD, DD.roundDimensionsTo ?? 1);
        const yD = {
          width: ID,
          height: uD,
          fit: DD.fit ?? "fill",
          rotation: ED,
          flip: aD,
          crop: TD ?? {
            left: 0,
            top: 0,
            width: mD,
            height: kD
          },
          alpha: DD.alpha ?? "keep"
        };
        for (const SD of CD) {
          let DD = SD(this, yD);
          if ((0, cD.Ub)(DD) && (DD = await DD), null !== DD) return DD
        }
        const {
          canvas: FD,
          context: jD,
          isNew: eD
        } = VD(yD.width, yD.height);
        return this._drawWithFitAndMipmapping(FD, jD, {
          fit: yD.fit,
          rotation: yD.rotation,
          flip: yD.flip,
          crop: yD.crop,
          targetIsFresh: eD,
          fillBlack: "discard" === yD.alpha
        }), new SD(FD, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(DD) {
        if (![0, 90, 180, 270].includes(DD)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = DD
      }
      setFlip(DD) {
        if ("boolean" !== typeof DD) throw new TypeError("newFlip must be a boolean.");
        this.flip = DD
      }
      setTimestamp(DD) {
        if (!Number.isFinite(DD)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = DD
      }
      setDuration(DD) {
        if (!Number.isFinite(DD) || DD < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = DD
      }
      setEncodeOptions(DD) {
        if (!DD || "object" !== typeof DD) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = DD
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const CD = [],
      FD = [];
    let jD = 0;
    const VD = (DD, ED) => {
      for (const cD of FD)
        if (cD.canvas.width === DD && cD.canvas.height === ED) return cD.age = jD++, {
          canvas: cD.canvas,
          context: cD.context,
          isNew: !1
        };
      let aD;
      if ("undefined" !== typeof OffscreenCanvas) aD = new OffscreenCanvas(DD, ED);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        aD = document.createElement("canvas"), aD.width = DD, aD.height = ED
      }
      const mD = aD.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!mD) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return FD.length >= 3 && FD.splice((0, cD.L)(FD, (DD => DD.age)), 1), FD.push({
        canvas: aD,
        context: mD,
        age: jD++
      }), {
        canvas: aD,
        context: mD,
        isNew: !0
      }
    };
    class eD {
      constructor(DD) {
        if (void 0 !== DD) {
          if (!DD || "object" !== typeof DD) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const ED = Object.keys(cD.h);
          if (null != DD.primaries && !ED.includes(DD.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ED.join(", ")}.`);
          const aD = Object.keys(cD.A);
          if (null != DD.transfer && !aD.includes(DD.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${aD.join(", ")}.`);
          const mD = Object.keys(cD.p);
          if (null != DD.matrix && !mD.includes(DD.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${mD.join(", ")}.`);
          if (null != DD.fullRange && "boolean" !== typeof DD.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = DD?.primaries ?? null, this.transfer = DD?.transfer ?? null, this.matrix = DD?.matrix ?? null, this.fullRange = DD?.fullRange ?? null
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
    const bD = DD => "undefined" !== typeof VideoFrame && DD instanceof VideoFrame,
      WD = (DD, ED, aD) => {
        const mD = Math.min(DD.left, ED),
          kD = Math.min(DD.top, aD),
          TD = Math.min(DD.width, ED - mD),
          vD = Math.min(DD.height, aD - kD);
        return (0, cD.O)(TD >= 0), (0, cD.O)(vD >= 0), {
          left: mD,
          top: kD,
          width: TD,
          height: vD
        }
      },
      wD = (DD, ED) => {
        if (!DD || "object" !== typeof DD) throw new TypeError(ED + "crop, when provided, must be an object.");
        if (!Number.isInteger(DD.left) || DD.left < 0) throw new TypeError(ED + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(DD.top) || DD.top < 0) throw new TypeError(ED + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(DD.width) || DD.width < 0) throw new TypeError(ED + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(DD.height) || DD.height < 0) throw new TypeError(ED + "crop.height must be a non-negative integer.")
      },
      MD = DD => {
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (void 0 !== DD.colorSpace && !["display-p3", "srgb"].includes(DD.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== DD.format && "string" !== typeof DD.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== DD.layout) {
          if (!Array.isArray(DD.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const ED of DD.layout) {
            if (!ED || "object" !== typeof ED) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(ED.offset) || ED.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(ED.stride) || ED.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== DD.rect) {
          if (!DD.rect || "object" !== typeof DD.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== DD.rect.x && (!Number.isInteger(DD.rect.x) || DD.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== DD.rect.y && (!Number.isInteger(DD.rect.y) || DD.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== DD.rect.width && (!Number.isInteger(DD.rect.width) || DD.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== DD.rect.height && (!Number.isInteger(DD.rect.height) || DD.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      AD = (DD, ED, aD) => {
        const cD = PD(DD),
          mD = [];
        let kD = 0;
        for (const TD of cD) {
          const DD = Math.ceil(ED / TD.widthDivisor),
            cD = Math.ceil(aD / TD.heightDivisor),
            vD = DD * TD.sampleBytes,
            nD = vD * cD;
          mD.push({
            offset: kD,
            stride: vD
          }), kD += nD
        }
        return mD
      },
      PD = DD => {
        const ED = (DD, ED, aD, cD, mD) => {
          const kD = [{
            sampleBytes: DD,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: ED,
            widthDivisor: aD,
            heightDivisor: cD
          }, {
            sampleBytes: ED,
            widthDivisor: aD,
            heightDivisor: cD
          }];
          return mD && kD.push({
            sampleBytes: DD,
            widthDivisor: 1,
            heightDivisor: 1
          }), kD
        };
        switch (DD) {
          case "I420":
            return ED(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return ED(2, 2, 2, 2, !1);
          case "I420A":
            return ED(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return ED(2, 2, 2, 2, !0);
          case "I422":
            return ED(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return ED(2, 2, 2, 1, !1);
          case "I422A":
            return ED(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return ED(2, 2, 2, 1, !0);
          case "I444":
            return ED(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return ED(2, 2, 1, 1, !1);
          case "I444A":
            return ED(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return ED(2, 2, 1, 1, !0);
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
            (0, cD.N)(DD), (0, cD.O)(!1)
        }
      },
      ND = (DD, ED) => {
        const aD = {
            left: 0,
            top: 0,
            width: DD.codedWidth,
            height: DD.codedHeight
          },
          cD = ED.rect,
          mD = GD(aD, cD, DD.codedWidth, DD.codedHeight, DD.format),
          kD = ED.layout;
        let TD;
        if (ED.format && ED.format !== DD.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ED.format)) throw new Error("NotSupportedError: Invalid destination format.");
          TD = ED.format
        } else TD = DD.format;
        return KD(mD, TD, kD)
      },
      GD = (DD, ED, aD, cD, mD) => {
        const kD = {
          ...DD
        };
        if (void 0 !== ED) {
          if (0 === ED.width || 0 === ED.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((ED.x || 0) + (ED.width || 0) > aD) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((ED.y || 0) + (ED.height || 0) > cD) throw new TypeError("visibleRect exceeds codedHeight.");
          kD.x = ED.x || 0, kD.y = ED.y || 0, kD.width = ED.width || 0, kD.height = ED.height || 0
        }
        if (!tD(mD, kD)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return kD
      },
      tD = (DD, ED) => {
        if (null === DD) return !0;
        const aD = PD(DD);
        for (let cD = 0; cD < aD.length; cD++) {
          const DD = aD[cD],
            mD = DD.widthDivisor,
            kD = DD.heightDivisor;
          if ((ED.x || 0) % mD !== 0) return !1;
          if ((ED.y || 0) % kD !== 0) return !1
        }
        return !0
      },
      KD = (DD, ED, aD) => {
        const cD = PD(ED),
          mD = cD.length;
        if (void 0 !== aD && aD.length !== mD) throw new TypeError(`Layout must have ${mD} planes.`);
        let kD = 0;
        const TD = [],
          vD = [];
        for (let nD = 0; nD < mD; nD++) {
          const ED = cD[nD],
            mD = ED.sampleBytes,
            sD = ED.widthDivisor,
            ID = ED.heightDivisor,
            uD = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (uD.sourceTop = Math.ceil(Math.trunc(DD.y || 0) / ID), uD.sourceHeight = Math.ceil(Math.trunc(DD.height || 0) / ID), uD.sourceLeftBytes = Math.floor(Math.trunc(DD.x || 0) / sD) * mD, uD.sourceWidthBytes = Math.floor(Math.trunc(DD.width || 0) / sD) * mD, void 0 !== aD) {
            const DD = aD[nD];
            if (DD.stride < uD.sourceWidthBytes) throw new TypeError(`Stride for plane ${nD} is too small.`);
            uD.destinationOffset = DD.offset, uD.destinationStride = DD.stride
          } else uD.destinationOffset = kD, uD.destinationStride = uD.sourceWidthBytes;
          const yD = uD.destinationStride * uD.sourceHeight + uD.destinationOffset;
          if (yD > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          vD.push(yD), kD = Math.max(kD, yD);
          for (let DD = 0; DD < nD; DD++) {
            const ED = TD[DD];
            if (!(vD[nD] <= ED.destinationOffset || vD[DD] <= uD.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          TD.push(uD)
        }
        return {
          allocationSize: kD,
          computedLayouts: TD
        }
      },
      HD = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class QD {
      constructor() {
        this._referenceCount = 0
      }
    }
    class rD {
      get microsecondTimestamp() {
        return Math.trunc(cD.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(cD.w * this.duration)
      }
      constructor(DD) {
        if (this._closed = !1, XD(DD)) {
          if (null === DD.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = DD, this.format = DD.format, this.sampleRate = DD.sampleRate, this.numberOfFrames = DD.numberOfFrames, this.numberOfChannels = DD.numberOfChannels, this.timestamp = DD.timestamp / 1e6, this.duration = DD.numberOfFrames / DD.sampleRate
        } else if (DD instanceof QD) {
          if (this._data = DD, DD._referenceCount++, this.format = DD.getFormat(), !HD.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = DD.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = DD.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = DD.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = DD.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!DD || "object" !== typeof DD) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!HD.has(DD.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(DD.sampleRate) || DD.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(DD.numberOfChannels) || 0 === DD.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(DD?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const ED = DD.data.byteLength / (qD(DD.format) * DD.numberOfChannels);
          if (!Number.isInteger(ED)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let aD;
          if (this.format = DD.format, this.sampleRate = DD.sampleRate, this.numberOfFrames = ED, this.numberOfChannels = DD.numberOfChannels, this.timestamp = DD.timestamp, this.duration = ED / DD.sampleRate, DD.data instanceof ArrayBuffer) aD = new Uint8Array(DD.data);
          else {
            if (!ArrayBuffer.isView(DD.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            aD = new Uint8Array(DD.data.buffer, DD.data.byteOffset, DD.data.byteLength)
          }
          const cD = this.numberOfFrames * this.numberOfChannels * qD(this.format);
          if (aD.byteLength < cD) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = aD
        }
        sD?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(DD) {
        if (!DD || "object" !== typeof DD) throw new TypeError("options must be an object.");
        if (!Number.isInteger(DD.planeIndex) || DD.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== DD.format && !HD.has(DD.format)) throw new TypeError("Invalid format.");
        if (void 0 !== DD.frameOffset && (!Number.isInteger(DD.frameOffset) || DD.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== DD.frameCount && (!Number.isInteger(DD.frameCount) || DD.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ED = DD.format ?? this.format,
          aD = DD.frameOffset ?? 0;
        if (aD >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const cD = void 0 !== DD.frameCount ? DD.frameCount : this.numberOfFrames - aD;
        if (cD > this.numberOfFrames - aD) throw new RangeError("frameCount out of range");
        const mD = qD(ED),
          kD = BD(ED);
        if (kD && DD.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!kD && 0 !== DD.planeIndex) throw new RangeError("planeIndex out of range");
        return (kD ? cD : cD * this.numberOfChannels) * mD
      }
      copyTo(DD, ED) {
        if (!(0, cD.vb)(DD)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!ED || "object" !== typeof ED) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ED.planeIndex) || ED.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ED.format && !HD.has(ED.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ED.frameOffset && (!Number.isInteger(ED.frameOffset) || ED.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ED.frameCount && (!Number.isInteger(ED.frameCount) || ED.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: aD,
          frameCount: mD,
          frameOffset: kD
        } = ED;
        let {
          planeIndex: TD
        } = ED, vD = this.format;
        const nD = aD ?? this.format;
        if (!nD) throw new Error("Destination format not determined");
        const sD = this.numberOfFrames,
          ID = this.numberOfChannels,
          uD = kD ?? 0;
        if (uD >= sD) throw new RangeError("frameOffset out of range");
        const yD = void 0 !== mD ? mD : sD - uD;
        if (yD > sD - uD) throw new RangeError("frameCount out of range");
        const SD = qD(nD),
          CD = BD(nD);
        if (CD && TD >= ID) throw new RangeError("planeIndex out of range");
        if (!CD && 0 !== TD) throw new RangeError("planeIndex out of range");
        const FD = (CD ? yD : yD * ID) * SD;
        if (DD.byteLength < FD) throw new RangeError("Destination buffer is too small");
        const jD = (0, cD._c)(DD),
          VD = RD(nD);
        if (XD(this._data)) {
          if ((0, cD.Wb)() && ID > 2 && nD !== vD) return void LD(this._data, jD, vD, nD, ID, TD, uD, yD);
          try {
            return void this._data.copyTo(DD, {
              planeIndex: TD,
              frameOffset: uD,
              frameCount: yD,
              format: nD
            })
          } catch (AD) {
            if ("f32-planar" === nD) throw AD;
            vD = "f32-planar"
          }
        }
        const eD = JD(vD),
          bD = qD(vD),
          WD = BD(vD);
        let wD;
        if (this._data instanceof QD) {
          const DD = DD => {
            const ED = this._data.getDataPlane(DD);
            if (!(ED instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const aD = sD * bD * (WD ? 1 : ID);
            if (ED.byteLength !== aD) throw new TypeError(`Data plane ${DD} has invalid size. Expected exactly ${aD} bytes, got ${ED.byteLength} bytes.`);
            return ED
          };
          if (WD)
            if (CD) wD = DD(TD), TD = 0;
            else {
              wD = new Uint8Array(sD * bD * ID);
              for (let ED = 0; ED < ID; ED++) {
                const aD = DD(ED);
                wD.set(aD, ED * sD * bD)
              }
            }
          else wD = DD(0)
        } else if (this._data instanceof Uint8Array) wD = this._data;
        else if ((0, cD.O)("f32-planar" === vD), CD) wD = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: TD
        })), this._data.copyTo(wD, {
          format: "f32-planar",
          planeIndex: TD
        }), TD = 0;
        else {
          wD = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * ID);
          for (let DD = 0; DD < ID; DD++) this._data.copyTo(wD.subarray(DD * sD * bD, (DD + 1) * sD * bD), {
            format: "f32-planar",
            planeIndex: DD
          })
        }
        const MD = (0, cD._c)(wD);
        for (let cD = 0; cD < yD; cD++)
          if (CD) {
            let DD;
            DD = WD ? (TD * sD + (cD + uD)) * bD : ((cD + uD) * ID + TD) * bD;
            VD(jD, cD * SD, eD(MD, DD))
          } else
            for (let DD = 0; DD < ID; DD++) {
              let ED;
              ED = WD ? (DD * sD + (cD + uD)) * bD : ((cD + uD) * ID + DD) * bD;
              VD(jD, (cD * ID + DD) * SD, eD(MD, ED))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof QD) {
          const DD = new rD(this._data);
          return DD.setTimestamp(this.timestamp), DD
        }
        if (XD(this._data)) {
          const DD = new rD(this._data.clone());
          return DD.setTimestamp(this.timestamp), DD
        }
        return new rD({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(DD) || DD < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(ED) || ED < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (DD > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (ED > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (ED < DD) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const aD = ED - DD,
          cD = qD(this.format);
        let mD;
        if (BD(this.format)) {
          const ED = aD * cD;
          if (mD = new Uint8Array(ED * this.numberOfChannels), aD > 0)
            for (let cD = 0; cD < this.numberOfChannels; cD++) this.copyTo(mD.subarray(cD * ED, (cD + 1) * ED), {
              planeIndex: cD,
              format: this.format,
              frameOffset: DD,
              frameCount: aD
            })
        } else mD = new Uint8Array(aD * this.numberOfChannels * cD), aD > 0 && this.copyTo(mD, {
          planeIndex: 0,
          format: this.format,
          frameOffset: DD,
          frameCount: aD
        });
        return new rD({
          data: mD,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + DD / this.sampleRate
        })
      }
      close() {
        this._closed || (sD?.unregister(this), this._data instanceof QD ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : XD(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof QD ? this._createAudioDataFromData() : XD(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (BD(this.format)) {
          const DD = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            ED = new ArrayBuffer(DD * this.numberOfChannels);
          for (let aD = 0; aD < this.numberOfChannels; aD++) this.copyTo(new Uint8Array(ED, aD * DD, DD), {
            planeIndex: aD,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ED
          })
        } {
          const DD = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(DD, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: DD
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const DD = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          ED = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let aD = 0; aD < this.numberOfChannels; aD++) this.copyTo(ED, {
          planeIndex: aD,
          format: "f32-planar"
        }), DD.copyToChannel(ED, aD);
        return DD
      }
      setTimestamp(DD) {
        if (!Number.isFinite(DD)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = DD
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(DD, ED) {
        if (!(DD instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const aD = DD.numberOfChannels,
          cD = DD.sampleRate,
          mD = DD.length,
          kD = Math.floor(24e4 / aD);
        let TD = 0,
          vD = mD;
        for (; vD > 0;) {
          const mD = Math.min(kD, vD),
            nD = new Float32Array(aD * mD);
          for (let ED = 0; ED < aD; ED++) DD.copyFromChannel(nD.subarray(ED * mD, (ED + 1) * mD), ED, TD);
          yield new rD({
            format: "f32-planar",
            sampleRate: cD,
            numberOfFrames: mD,
            numberOfChannels: aD,
            timestamp: ED + TD / cD,
            data: nD
          }), TD += mD, vD -= mD
        }
      }
      static fromAudioBuffer(DD, ED) {
        if (!(DD instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const aD = DD.numberOfChannels,
          cD = DD.sampleRate,
          mD = DD.length,
          kD = Math.floor(24e4 / aD);
        let TD = 0,
          vD = mD;
        const nD = [];
        for (; vD > 0;) {
          const mD = Math.min(kD, vD),
            sD = new Float32Array(aD * mD);
          for (let ED = 0; ED < aD; ED++) DD.copyFromChannel(sD.subarray(ED * mD, (ED + 1) * mD), ED, TD);
          const ID = new rD({
            format: "f32-planar",
            sampleRate: cD,
            numberOfFrames: mD,
            numberOfChannels: aD,
            timestamp: ED + TD / cD,
            data: sD
          });
          nD.push(ID), TD += mD, vD -= mD
        }
        return nD
      }
    }
    const qD = DD => {
        switch (DD) {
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
      BD = DD => {
        switch (DD) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      JD = DD => {
        switch (DD) {
          case "u8":
          case "u8-planar":
            return (DD, ED) => (DD.getUint8(ED) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (DD, ED) => DD.getInt16(ED, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (DD, ED) => DD.getInt32(ED, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (DD, ED) => DD.getFloat32(ED, !0)
        }
      },
      RD = DD => {
        switch (DD) {
          case "u8":
          case "u8-planar":
            return (DD, ED, aD) => DD.setUint8(ED, (0, cD._)(Math.round(128 * aD) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (DD, ED, aD) => DD.setInt16(ED, (0, cD._)(Math.round(32768 * aD), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (DD, ED, aD) => DD.setInt32(ED, (0, cD._)(Math.round(2147483648 * aD), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (DD, ED, aD) => DD.setFloat32(ED, aD, !0)
        }
      },
      XD = DD => "undefined" !== typeof AudioData && DD instanceof AudioData,
      oD = DD => {
        switch (DD) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return DD
        }
      },
      LD = (DD, ED, aD, mD, kD, TD, vD, nD) => {
        const sD = JD(aD),
          ID = RD(mD),
          uD = qD(aD),
          yD = qD(mD),
          SD = BD(aD);
        if (BD(mD))
          if (SD) {
            const mD = new ArrayBuffer(nD * uD),
              kD = (0, cD._c)(mD);
            DD.copyTo(mD, {
              planeIndex: TD,
              frameOffset: vD,
              frameCount: nD,
              format: aD
            });
            for (let DD = 0; DD < nD; DD++) {
              ID(ED, DD * yD, sD(kD, DD * uD))
            }
          } else {
            const mD = new ArrayBuffer(nD * kD * uD),
              SD = (0, cD._c)(mD);
            DD.copyTo(mD, {
              planeIndex: 0,
              frameOffset: vD,
              frameCount: nD,
              format: aD
            });
            for (let DD = 0; DD < nD; DD++) {
              ID(ED, DD * yD, sD(SD, (DD * kD + TD) * uD))
            }
          }
        else if (SD) {
          const mD = new ArrayBuffer(nD * uD),
            TD = (0, cD._c)(mD);
          for (let cD = 0; cD < kD; cD++) {
            DD.copyTo(mD, {
              planeIndex: cD,
              frameOffset: vD,
              frameCount: nD,
              format: aD
            });
            for (let DD = 0; DD < nD; DD++) {
              ID(ED, (DD * kD + cD) * yD, sD(TD, DD * uD))
            }
          }
        } else {
          const mD = new ArrayBuffer(nD * kD * uD),
            TD = (0, cD._c)(mD);
          DD.copyTo(mD, {
            planeIndex: 0,
            frameOffset: vD,
            frameCount: nD,
            format: aD
          });
          for (let DD = 0; DD < nD; DD++)
            for (let aD = 0; aD < kD; aD++) {
              const cD = DD * kD + aD;
              ID(ED, cD * yD, sD(TD, cD * uD))
            }
        }
      },
      xD = (DD, ED) => {
        const aD = DD.allocationSize({
            format: ED,
            planeIndex: 0
          }),
          cD = new ArrayBuffer(aD);
        return DD.copyTo(cD, {
          format: ED,
          planeIndex: 0
        }), new rD({
          data: cD,
          format: ED,
          numberOfChannels: DD.numberOfChannels,
          sampleRate: DD.sampleRate,
          timestamp: DD.timestamp,
          duration: DD.duration
        })
      }
  },
  43698: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      f: () => sD,
      h: () => kD,
      l: () => nD
    });
    const cD = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      mD = /^WEBVTT(.|\n)*?\n{2}/,
      kD = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class TD {
      constructor(DD) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = DD
      }
      parse(DD) {
        let ED;
        if (DD = DD.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), cD.lastIndex = 0, !this.preambleText) {
          if (!mD.test(DD)) throw new Error("WebVTT preamble incorrect.");
          ED = cD.exec(DD);
          const aD = DD.slice(0, ED?.index ?? DD.length).trimEnd();
          if (!aD) throw new Error("No WebVTT preamble provided.");
          this.preambleText = aD, ED && (DD = DD.slice(ED.index), cD.lastIndex = 0)
        }
        for (; ED = cD.exec(DD);) {
          const aD = DD.slice(0, ED.index),
            mD = ED[1],
            kD = ED.index + ED[0].length,
            TD = DD.indexOf("\n", kD) + 1,
            vD = DD.slice(kD, TD).trim();
          let sD = DD.indexOf("\n\n", kD); - 1 === sD && (sD = DD.length);
          const ID = nD(ED[2]),
            uD = nD(ED[3]) - ID,
            yD = DD.slice(TD, sD).trim();
          DD = DD.slice(sD).trimStart(), cD.lastIndex = 0;
          const SD = {
              timestamp: ID / 1e3,
              duration: uD / 1e3,
              text: yD,
              identifier: mD,
              settings: vD,
              notes: aD
            },
            CD = {};
          this.preambleEmitted || (CD.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(SD, CD)
        }
      }
    }
    const vD = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      nD = DD => {
        const ED = vD.exec(DD);
        if (!ED) throw new Error("Expected match.");
        return 36e5 * Number(ED[1] || "0") + 6e4 * Number(ED[2]) + 1e3 * Number(ED[3]) + Number(ED[4])
      },
      sD = DD => {
        const ED = Math.floor(DD / 36e5),
          aD = Math.floor(DD % 36e5 / 6e4),
          cD = Math.floor(DD % 6e4 / 1e3),
          mD = DD % 1e3;
        return ED.toString().padStart(2, "0") + ":" + aD.toString().padStart(2, "0") + ":" + cD.toString().padStart(2, "0") + "." + mD.toString().padStart(3, "0")
      }
  },
  43709: (DD, ED, aD) => {
    var cD;
    aD.d(ED, {
      b: () => sD,
      c: () => ID,
      f: () => yD,
      i: () => TD
    });
    var mD = aD(43716),
      kD = aD(43655);
    "undefined" !== typeof(cD || (cD = aD.t(mD, 2))) && (cD || (cD = aD.t(mD, 2)));
    class TD extends kD.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(DD) {
        !1 !== this._monotonicity && (this._monotonicity = DD)
      }
      _dispatchWrite(DD, ED) {
        this.onwrite?.(DD, ED), this._emit("write", {
          start: DD,
          end: ED
        })
      }
      slice(DD) {
        if (!Number.isInteger(DD) || DD < 0) throw new TypeError("offset must be a non-negative integer.");
        return new uD(this, DD)
      }
    }
    const vD = 65536,
      nD = 2 ** 32;
    class sD extends TD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !DD || "object" !== typeof DD) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== DD.onFinalize && "function" !== typeof DD.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = DD, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(vD, {
            maxByteLength: nD
          })
        } catch {
          this._buffer = new ArrayBuffer(vD), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(vD);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(DD) {
        let ED = this._buffer.byteLength;
        for (; ED < DD;) ED *= 2;
        if (ED !== this._buffer.byteLength) {
          if (ED > nD) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(ED);
          else {
            const DD = new ArrayBuffer(ED),
              aD = new Uint8Array(DD);
            aD.set(this._bytes, 0), this._buffer = DD, this._bytes = aD
          }
        }
      }
      _start() {}
      _write(DD, ED) {
        this._ensureSize(ED + DD.byteLength), this._bytes.set(DD, ED), this._maxPos = Math.max(this._maxPos, ED + DD.byteLength), this._dispatchWrite(ED, ED + DD.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(DD, ED) {
        return this._bytes.slice(DD, ED)
      }
    }
    class ID extends TD {
      _start() {}
      _write(DD, ED) {
        this._dispatchWrite(ED, ED + DD.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class uD extends TD {
      constructor(DD, ED) {
        super(), this._baseTarget = DD, this._offset = ED
      }
      _start() {}
      _write(DD, ED) {
        this._baseTarget._write(DD, this._offset + ED), this._dispatchWrite(ED, ED + DD.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(DD) {
        super._setMonotonicity(DD), this._baseTarget._setMonotonicity(DD)
      }
    }
    class yD {
      constructor(DD, ED) {
        if (this.rootPath = DD, this.getTarget = ED, "string" !== typeof DD) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof ED) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43695: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD
    });
    const cD = "Mediabunny v1.61.3"
  },
  43705: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(43655);
    class mD {
      constructor(DD, ED) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, DD._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = DD, DD._setMonotonicity(ED), DD._writerAcquired = !0
      }
      start() {
        (0, cD.O)(!this.started), this.target._start(), this.started = !0
      }
      write(DD) {
        (0, cD.O)(this.started && !this.finalized), this.maybeTrackWrites(DD), this.target._write(DD, this.pos), this.pos += DD.byteLength
      }
      seek(DD) {
        this.pos = DD
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, cD.O)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, cD.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(DD) {
        if (!this.trackedWrites) return;
        let ED = this.getPos();
        if (ED < this.trackedStart) {
          if (ED + DD.byteLength <= this.trackedStart) return;
          DD = DD.subarray(this.trackedStart - ED), ED = 0
        }
        const aD = ED + DD.byteLength - this.trackedStart;
        let cD = this.trackedWrites.byteLength;
        for (; cD < aD;) cD *= 2;
        if (cD !== this.trackedWrites.byteLength) {
          const DD = new Uint8Array(cD);
          DD.set(this.trackedWrites, 0), this.trackedWrites = DD
        }
        this.trackedWrites.set(DD, ED - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, ED + DD.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const DD = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, DD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);