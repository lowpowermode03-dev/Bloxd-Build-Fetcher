/*! For license information please see uvb2m.305.a17f132c.chunk.js.LICENSE.txt */
export const id = 305;
export const ids = [305];
export const modules = {
  43503: (CC, FC, zC) => {
    function IC() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function wC(CC) {
      return CC instanceof Uint8Array && (!IC() || !Buffer.isBuffer(CC))
    }

    function cC(CC) {
      return CC instanceof ArrayBuffer
    }

    function gC(CC) {
      return !!IC() && Buffer.isBuffer(CC)
    }
    var yC = zC(43509).b,
      kC = zC(43518).c,
      GC = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    FC.b = function(CC) {
      if (!wC(CC) && !cC(CC) && !gC(CC)) throw new TypeError(GC);
      var FC = !1,
        zC = !1;
      wC(CC) ? FC = !0 : cC(CC) && (zC = !0, CC = new Uint8Array(CC));
      var IC, yC, vC, pC = new kC(CC),
        nC = pC.maxCompressedLength();
      if (FC ? (IC = new Uint8Array(nC), vC = pC.compressToBuffer(IC)) : zC ? (IC = new ArrayBuffer(nC), yC = new Uint8Array(IC), vC = pC.compressToBuffer(yC)) : (IC = Buffer.alloc(nC), vC = pC.compressToBuffer(IC)), !IC.slice) {
        var MC = new Uint8Array(Array.prototype.slice.call(IC, 0, vC));
        if (FC) return MC;
        if (zC) return MC.buffer;
        throw new Error("Not implemented")
      }
      return IC.slice(0, vC)
    }
  },
  43518: (CC, FC) => {
    var zC = new Array(15);

    function IC(CC, FC) {
      return 506832829 * CC >>> FC
    }

    function wC(CC, FC) {
      return CC[FC] + (CC[FC + 1] << 8) + (CC[FC + 2] << 16) + (CC[FC + 3] << 24)
    }

    function cC(CC, FC, zC) {
      return CC[FC] === CC[zC] && CC[FC + 1] === CC[zC + 1] && CC[FC + 2] === CC[zC + 2] && CC[FC + 3] === CC[zC + 3]
    }

    function gC(CC, FC, zC, IC, wC) {
      var cC;
      for (cC = 0; cC < wC; cC++) zC[IC + cC] = CC[FC + cC]
    }

    function yC(CC, FC, zC, IC, wC) {
      return zC <= 60 ? (IC[wC] = zC - 1 << 2, wC += 1) : zC < 256 ? (IC[wC] = 240, IC[wC + 1] = zC - 1, wC += 2) : (IC[wC] = 244, IC[wC + 1] = zC - 1 & 255, IC[wC + 2] = zC - 1 >>> 8, wC += 3), gC(CC, FC, IC, wC, zC), wC + zC
    }

    function kC(CC, FC, zC, IC) {
      return IC < 12 && zC < 2048 ? (CC[FC] = 1 + (IC - 4 << 2) + (zC >>> 8 << 5), CC[FC + 1] = 255 & zC, FC + 2) : (CC[FC] = 2 + (IC - 1 << 2), CC[FC + 1] = 255 & zC, CC[FC + 2] = zC >>> 8, FC + 3)
    }

    function GC(CC, FC, zC, IC) {
      for (; IC >= 68;) FC = kC(CC, FC, zC, 64), IC -= 64;
      return IC > 64 && (FC = kC(CC, FC, zC, 60), IC -= 60), kC(CC, FC, zC, IC)
    }

    function vC(CC, FC, gC, kC, vC) {
      for (var pC = 1; 1 << pC <= gC && pC <= 14;) pC += 1;
      var nC = 32 - (pC -= 1);
      "undefined" === typeof zC[pC] && (zC[pC] = new Uint16Array(1 << pC));
      var MC, NC = zC[pC];
      for (MC = 0; MC < NC.length; MC++) NC[MC] = 0;
      var iC, tC, JC, fC, UC, SC, PC, WC, VC, aC, HC = FC + gC,
        RC = FC,
        OC = FC,
        bC = !0;
      if (gC >= 15)
        for (iC = HC - 15, JC = IC(wC(CC, FC += 1), nC); bC;) {
          SC = 32, fC = FC;
          do {
            if (tC = JC, PC = SC >>> 5, SC += 1, fC = (FC = fC) + PC, FC > iC) {
              bC = !1;
              break
            }
            JC = IC(wC(CC, fC), nC), UC = RC + NC[tC], NC[tC] = FC - RC
          } while (!cC(CC, FC, UC));
          if (!bC) break;
          vC = yC(CC, OC, FC - OC, kC, vC);
          do {
            for (WC = FC, VC = 4; FC + VC < HC && CC[FC + VC] === CC[UC + VC];) VC += 1;
            if (FC += VC, vC = GC(kC, vC, WC - UC, VC), OC = FC, FC >= iC) {
              bC = !1;
              break
            }
            NC[IC(wC(CC, FC - 1), nC)] = FC - 1 - RC, UC = RC + NC[aC = IC(wC(CC, FC), nC)], NC[aC] = FC - RC
          } while (cC(CC, FC, UC));
          if (!bC) break;
          JC = IC(wC(CC, FC += 1), nC)
        }
      return OC < HC && (vC = yC(CC, OC, HC - OC, kC, vC)), vC
    }

    function pC(CC, FC, zC) {
      do {
        FC[zC] = 127 & CC, (CC >>>= 7) > 0 && (FC[zC] += 128), zC += 1
      } while (CC > 0);
      return zC
    }

    function nC(CC) {
      this.array = CC
    }
    nC.prototype.maxCompressedLength = function() {
      var CC = this.array.length;
      return 32 + CC + Math.floor(CC / 6)
    }, nC.prototype.compressToBuffer = function(CC) {
      var FC, zC = this.array,
        IC = zC.length,
        wC = 0,
        cC = 0;
      for (cC = pC(IC, CC, cC); wC < IC;) cC = vC(zC, wC, FC = Math.min(IC - wC, 65536), CC, cC), wC += FC;
      return cC
    }, FC.c = nC
  },
  43509: (CC, FC) => {
    var zC = [0, 255, 65535, 16777215, 4294967295];

    function IC(CC, FC, zC, IC, wC) {
      var cC;
      for (cC = 0; cC < wC; cC++) zC[IC + cC] = CC[FC + cC]
    }

    function wC(CC, FC, zC, IC) {
      var wC;
      for (wC = 0; wC < IC; wC++) CC[FC + wC] = CC[FC - zC + wC]
    }

    function cC(CC) {
      this.array = CC, this.pos = 0
    }
    cC.prototype.readUncompressedLength = function() {
      for (var CC, FC, zC = 0, IC = 0; IC < 32 && this.pos < this.array.length;) {
        if (CC = this.array[this.pos], this.pos += 1, (FC = 127 & CC) << IC >>> IC !== FC) return -1;
        if (zC |= FC << IC, CC < 128) return zC;
        IC += 7
      }
      return -1
    }, cC.prototype.uncompressToBuffer = function(CC) {
      for (var FC, cC, gC, yC, kC = this.array, GC = kC.length, vC = this.pos, pC = 0; vC < kC.length;)
        if (FC = kC[vC], vC += 1, 0 === (3 & FC)) {
          if ((cC = 1 + (FC >>> 2)) > 60) {
            if (vC + 3 >= GC) return !1;
            gC = cC - 60, cC = 1 + ((cC = kC[vC] + (kC[vC + 1] << 8) + (kC[vC + 2] << 16) + (kC[vC + 3] << 24)) & zC[gC]), vC += gC
          }
          if (vC + cC > GC) return !1;
          IC(kC, vC, CC, pC, cC), vC += cC, pC += cC
        } else {
          switch (3 & FC) {
            case 1:
              cC = 4 + (FC >>> 2 & 7), yC = kC[vC] + (FC >>> 5 << 8), vC += 1;
              break;
            case 2:
              if (vC + 1 >= GC) return !1;
              cC = 1 + (FC >>> 2), yC = kC[vC] + (kC[vC + 1] << 8), vC += 2;
              break;
            case 3:
              if (vC + 3 >= GC) return !1;
              cC = 1 + (FC >>> 2), yC = kC[vC] + (kC[vC + 1] << 8) + (kC[vC + 2] << 16) + (kC[vC + 3] << 24), vC += 4
          }
          if (0 === yC || yC > pC) return !1;
          wC(CC, pC, yC, cC), pC += cC
        } return !0
    }, FC.b = cC
  },
  42269: CC => {
    CC.exports = function(CC, FC, zC, IC) {
      var wC = self || window;
      try {
        try {
          var cC;
          try {
            cC = new wC.Blob([CC])
          } catch (GC) {
            (cC = new(wC.BlobBuilder || wC.WebKitBlobBuilder || wC.MozBlobBuilder || wC.MSBlobBuilder)).append(CC), cC = cC.getBlob()
          }
          var gC = wC.URL || wC.webkitURL,
            yC = gC.createObjectURL(cC),
            kC = new wC[FC](yC, zC);
          return gC.revokeObjectURL(yC), kC
        } catch (GC) {
          return new wC[FC]("data:application/javascript,".concat(encodeURIComponent(CC)), zC)
        }
      } catch (GC) {
        if (!IC) throw Error("Inline worker is not supported");
        return new wC[FC](IC, zC)
      }
    }
  },
  43682: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      f: () => wC,
      i: () => GC,
      k: () => MC,
      n: () => gC,
      r: () => NC
    });
    var IC = zC(43690);
    const wC = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      cC = [-1, 1, 2, 3, 4, 5, 6, 8],
      gC = CC => {
        if (!CC || CC.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const FC = new IC.d(CC),
          zC = yC(FC),
          {
            frequencyIndex: wC,
            sampleRate: gC
          } = kC(FC),
          GC = FC.readBits(4);
        let vC = null;
        GC >= 1 && GC <= 7 && (vC = cC[GC]);
        let pC = zC,
          nC = !1,
          MC = gC;
        if (5 === zC || 29 === zC) nC = 29 === zC, MC = kC(FC).sampleRate, pC = yC(FC), 22 === pC && FC.skipBits(4);
        else
          for (; FC.getBitsLeft() > 15;) {
            const CC = FC.pos;
            if (695 === FC.readBits(11)) {
              5 === yC(FC) && FC.readBits(1) && (MC = kC(FC).sampleRate, FC.getBitsLeft() > 11 && 1352 === FC.readBits(11) && (nC = !!FC.readBits(1)));
              break
            }
            FC.pos = CC + 1
          }
        return null !== vC && vC > 1 && (nC = !1), {
          objectType: zC,
          coreObjectType: pC,
          frequencyIndex: wC,
          channelConfiguration: GC,
          outputSampleRate: MC,
          outputNumberOfChannels: nC && 1 === vC ? 2 : vC
        }
      },
      yC = CC => {
        const FC = CC.readBits(5);
        return 31 === FC ? 32 + CC.readBits(6) : FC
      },
      kC = CC => {
        const FC = CC.readBits(4);
        return 15 === FC ? {
          frequencyIndex: FC,
          sampleRate: CC.readBits(24)
        } : {
          frequencyIndex: FC,
          sampleRate: FC < wC.length ? wC[FC] : null
        }
      },
      GC = CC => {
        const FC = 5 === CC.objectType || 29 === CC.objectType,
          zC = 29 === CC.objectType,
          wC = FC ? CC.outputSampleRate / 2 : CC.outputSampleRate,
          gC = zC ? 1 : CC.outputNumberOfChannels,
          yC = cC.indexOf(gC);
        if (-1 === yC) throw new TypeError(`Unsupported number of channels: ${CC.outputNumberOfChannels}`);
        let kC = 16;
        CC.objectType >= 32 && (kC += 6), 15 === nC(wC) && (kC += 24), FC && (kC += 9, 15 === nC(CC.outputSampleRate) && (kC += 24));
        const GC = Math.ceil(kC / 8),
          MC = new Uint8Array(GC),
          NC = new IC.d(MC);
        return vC(NC, CC.objectType), pC(NC, wC), NC.writeBits(4, yC), FC && (pC(NC, CC.outputSampleRate), vC(NC, 2)), NC.writeBits(3, 0), MC
      },
      vC = (CC, FC) => {
        FC < 32 ? CC.writeBits(5, FC) : (CC.writeBits(5, 31), CC.writeBits(6, FC - 32))
      },
      pC = (CC, FC) => {
        const zC = nC(FC);
        CC.writeBits(4, zC), 15 === zC && CC.writeBits(24, FC)
      },
      nC = CC => {
        const FC = wC.indexOf(CC);
        return -1 === FC ? 15 : FC
      },
      MC = CC => {
        const FC = new Uint8Array(7),
          zC = new IC.d(FC),
          {
            coreObjectType: wC,
            frequencyIndex: cC,
            channelConfiguration: gC
          } = CC,
          yC = wC - 1;
        return zC.writeBits(12, 4095), zC.writeBits(1, 0), zC.writeBits(2, 0), zC.writeBits(1, 1), zC.writeBits(2, yC), zC.writeBits(4, cC), zC.writeBits(1, 0), zC.writeBits(3, gC), zC.writeBits(1, 0), zC.writeBits(1, 0), zC.writeBits(1, 0), zC.writeBits(1, 0), zC.skipBits(13), zC.writeBits(11, 2047), zC.writeBits(2, 0), {
          header: FC,
          bitstream: zC
        }
      },
      NC = (CC, FC) => {
        CC.pos = 30, CC.writeBits(13, FC)
      }
  },
  43690: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    class IC {
      constructor(CC) {
        this.bytes = CC, this.pos = 0
      }
      seekToByte(CC) {
        this.pos = 8 * CC
      }
      readBit() {
        const CC = Math.floor(this.pos / 8),
          FC = this.bytes[CC] ?? 0,
          zC = 7 - (7 & this.pos),
          IC = (FC & 1 << zC) >> zC;
        return this.pos++, IC
      }
      readBits(CC) {
        if (1 === CC) return this.readBit();
        let FC = 0;
        for (let zC = 0; zC < CC; zC++) FC <<= 1, FC |= this.readBit();
        return FC
      }
      writeBits(CC, FC) {
        const zC = this.pos + CC;
        for (let IC = this.pos; IC < zC; IC++) {
          const CC = Math.floor(IC / 8);
          let wC = this.bytes[CC];
          const cC = 7 - (7 & IC);
          wC &= ~(1 << cC), wC |= (FC & 1 << zC - IC - 1) >> zC - IC - 1 << cC, this.bytes[CC] = wC
        }
        this.pos = zC
      }
      copyBits(CC, FC) {
        let zC = 0;
        for (; zC < CC - 7; zC += 8) this.writeBits(8, FC.readBits(8));
        const IC = CC - zC;
        IC > 0 && this.writeBits(IC, FC.readBits(IC))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const CC = this.pos / 8,
          FC = this.bytes[CC] ?? 0;
        return this.pos += 8, FC
      }
      skipBits(CC) {
        this.pos += CC
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const CC = new IC(this.bytes);
        return CC.pos = this.pos, CC
      }
    }
  },
  43698: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => FF,
      c: () => kC,
      d: () => zF,
      h: () => AC,
      j: () => GC,
      m: () => eC,
      q: () => tF,
      s: () => fC,
      t: () => UC,
      u: () => oC,
      v: () => WC,
      z: () => TC,
      C: () => rC,
      H: () => lC,
      D: () => SC,
      K: () => xC,
      N: () => iC,
      P: () => OC,
      Q: () => mC,
      U: () => nC,
      X: () => MC,
      $: () => CF,
      ab: () => MF,
      cb: () => wF,
      db: () => YC,
      hb: () => sC,
      ib: () => KC,
      jb: () => PC,
      nb: () => hC
    });
    var IC = zC(43694),
      wC = zC(43661),
      cC = zC(43703);
    const gC = [48e3, 44100, 32e3],
      yC = [24e3, 22050, 16e3];
    var kC, GC, vC = zC(43690),
      pC = zC(43711);
    ! function(CC) {
      CC[CC.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", CC[CC.SLICE_DPA = 2] = "SLICE_DPA", CC[CC.SLICE_DPB = 3] = "SLICE_DPB", CC[CC.SLICE_DPC = 4] = "SLICE_DPC", CC[CC.IDR = 5] = "IDR", CC[CC.SEI = 6] = "SEI", CC[CC.SPS = 7] = "SPS", CC[CC.PPS = 8] = "PPS", CC[CC.AUD = 9] = "AUD", CC[CC.SPS_EXT = 13] = "SPS_EXT"
    }(kC || (kC = {})),
    function(CC) {
      CC[CC.RASL_N = 8] = "RASL_N", CC[CC.RASL_R = 9] = "RASL_R", CC[CC.BLA_W_LP = 16] = "BLA_W_LP", CC[CC.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", CC[CC.VPS_NUT = 32] = "VPS_NUT", CC[CC.SPS_NUT = 33] = "SPS_NUT", CC[CC.PPS_NUT = 34] = "PPS_NUT", CC[CC.AUD_NUT = 35] = "AUD_NUT", CC[CC.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", CC[CC.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(GC || (GC = {}));
    const nC = function*(CC) {
        let FC = 0,
          zC = -1;
        for (; FC < CC.length - 2;) {
          const IC = CC.indexOf(0, FC);
          if (-1 === IC || IC >= CC.length - 2) break;
          FC = IC;
          let wC = 0;
          FC + 3 < CC.length && 0 === CC[FC + 1] && 0 === CC[FC + 2] && 1 === CC[FC + 3] ? wC = 4 : 0 === CC[FC + 1] && 1 === CC[FC + 2] && (wC = 3), 0 !== wC ? (-1 !== zC && FC > zC && (yield {
            offset: zC,
            length: FC - zC
          }), zC = FC + wC, FC = zC) : FC++
        } - 1 !== zC && zC < CC.length && (yield {
          offset: zC,
          length: CC.length - zC
        })
      },
      MC = function*(CC, FC) {
        let zC = 0;
        const IC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
        for (; zC + FC <= CC.length;) {
          let CC;
          1 === FC ? CC = IC.getUint8(zC) : 2 === FC ? CC = IC.getUint16(zC, !1) : 3 === FC ? CC = (0, wC.rb)(IC, zC, !1) : ((0, wC.Q)(4 === FC), CC = IC.getUint32(zC, !1)), zC += FC, yield {
            offset: zC,
            length: CC
          }, zC += CC
        }
      },
      NC = (CC, FC) => {
        if (FC.description) {
          const zC = 3 & (0, wC.yd)(FC.description)[4];
          return MC(CC, zC + 1)
        }
        return nC(CC)
      },
      iC = CC => 31 & CC,
      tC = CC => {
        const FC = [],
          zC = CC.length;
        for (let IC = 0; IC < zC; IC++) IC + 2 < zC && 0 === CC[IC] && 0 === CC[IC + 1] && 3 === CC[IC + 2] ? (FC.push(0, 0), IC += 2) : FC.push(CC[IC]);
        return new Uint8Array(FC)
      },
      JC = new Uint8Array([0, 0, 0, 1]),
      fC = CC => {
        const FC = CC.reduce(((CC, FC) => CC + JC.byteLength + FC.byteLength), 0),
          zC = new Uint8Array(FC);
        let IC = 0;
        for (const wC of CC) zC.set(JC, IC), IC += JC.byteLength, zC.set(wC, IC), IC += wC.byteLength;
        return zC
      },
      UC = (CC, FC) => {
        const zC = CC.reduce(((CC, zC) => CC + FC + zC.byteLength), 0),
          IC = new Uint8Array(zC);
        let cC = 0;
        for (const gC of CC) {
          const CC = new DataView(IC.buffer, IC.byteOffset, IC.byteLength);
          switch (FC) {
            case 1:
              CC.setUint8(cC, gC.byteLength);
              break;
            case 2:
              CC.setUint16(cC, gC.byteLength, !1);
              break;
            case 3:
              (0, wC.hd)(CC, cC, gC.byteLength, !1);
              break;
            case 4:
              CC.setUint32(cC, gC.byteLength, !1)
          }
          cC += FC, IC.set(gC, cC), cC += gC.byteLength
        }
        return IC
      },
      SC = CC => {
        try {
          const FC = [],
            zC = [],
            IC = [];
          for (const wC of nC(CC)) {
            const cC = CC.subarray(wC.offset, wC.offset + wC.length),
              gC = iC(cC[0]);
            gC === kC.SPS ? FC.push(cC) : gC === kC.PPS ? zC.push(cC) : gC === kC.SPS_EXT && IC.push(cC)
          }
          if (0 === FC.length) return null;
          if (0 === zC.length) return null;
          const cC = FC[0],
            gC = aC(cC);
          (0, wC.Q)(null !== gC);
          const yC = 100 === gC.profileIdc || 110 === gC.profileIdc || 122 === gC.profileIdc || 144 === gC.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: gC.profileIdc,
            profileCompatibility: gC.constraintFlags,
            avcLevelIndication: gC.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: FC,
            pictureParameterSets: zC,
            chromaFormat: yC ? gC.chromaFormatIdc : null,
            bitDepthLumaMinus8: yC ? gC.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: yC ? gC.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: yC ? IC : null
          }
        } catch (FC) {
          return cC.e._error("Error building AVC Decoder Configuration Record:", FC), null
        }
      },
      PC = CC => {
        const FC = [];
        FC.push(CC.configurationVersion), FC.push(CC.avcProfileIndication), FC.push(CC.profileCompatibility), FC.push(CC.avcLevelIndication), FC.push(252 | 3 & CC.lengthSizeMinusOne), FC.push(224 | 31 & CC.sequenceParameterSets.length);
        for (const zC of CC.sequenceParameterSets) {
          const CC = zC.byteLength;
          FC.push(CC >> 8), FC.push(255 & CC);
          for (let IC = 0; IC < CC; IC++) FC.push(zC[IC])
        }
        FC.push(CC.pictureParameterSets.length);
        for (const zC of CC.pictureParameterSets) {
          const CC = zC.byteLength;
          FC.push(CC >> 8), FC.push(255 & CC);
          for (let IC = 0; IC < CC; IC++) FC.push(zC[IC])
        }
        if ((100 === CC.avcProfileIndication || 110 === CC.avcProfileIndication || 122 === CC.avcProfileIndication || 144 === CC.avcProfileIndication) && null !== CC.chromaFormat) {
          (0, wC.Q)(null !== CC.bitDepthLumaMinus8), (0, wC.Q)(null !== CC.bitDepthChromaMinus8), (0, wC.Q)(null !== CC.sequenceParameterSetExt), FC.push(252 | 3 & CC.chromaFormat), FC.push(248 | 7 & CC.bitDepthLumaMinus8), FC.push(248 | 7 & CC.bitDepthChromaMinus8), FC.push(CC.sequenceParameterSetExt.length);
          for (const zC of CC.sequenceParameterSetExt) {
            const CC = zC.byteLength;
            FC.push(CC >> 8), FC.push(255 & CC);
            for (let IC = 0; IC < CC; IC++) FC.push(zC[IC])
          }
        }
        return new Uint8Array(FC)
      },
      WC = CC => {
        try {
          const FC = (0, wC.wd)(CC);
          let zC = 0;
          const IC = FC.getUint8(zC++),
            cC = FC.getUint8(zC++),
            gC = FC.getUint8(zC++),
            yC = FC.getUint8(zC++),
            kC = 3 & FC.getUint8(zC++),
            GC = 31 & FC.getUint8(zC++),
            vC = [];
          for (let wC = 0; wC < GC; wC++) {
            const IC = FC.getUint16(zC, !1);
            zC += 2, vC.push(CC.subarray(zC, zC + IC)), zC += IC
          }
          const pC = FC.getUint8(zC++),
            nC = [];
          for (let wC = 0; wC < pC; wC++) {
            const IC = FC.getUint16(zC, !1);
            zC += 2, nC.push(CC.subarray(zC, zC + IC)), zC += IC
          }
          const MC = {
            configurationVersion: IC,
            avcProfileIndication: cC,
            profileCompatibility: gC,
            avcLevelIndication: yC,
            lengthSizeMinusOne: kC,
            sequenceParameterSets: vC,
            pictureParameterSets: nC,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === cC || 110 === cC || 122 === cC || 144 === cC) && zC + 4 <= CC.length) {
            const IC = 3 & FC.getUint8(zC++),
              wC = 7 & FC.getUint8(zC++),
              cC = 7 & FC.getUint8(zC++),
              gC = FC.getUint8(zC++);
            MC.chromaFormat = IC, MC.bitDepthLumaMinus8 = wC, MC.bitDepthChromaMinus8 = cC;
            const yC = [];
            for (let kC = 0; kC < gC; kC++) {
              const IC = FC.getUint16(zC, !1);
              zC += 2, yC.push(CC.subarray(zC, zC + IC)), zC += IC
            }
            MC.sequenceParameterSetExt = yC
          }
          return MC
        } catch (FC) {
          return cC.e._error("Error deserializing AVC Decoder Configuration Record:", FC), null
        }
      },
      VC = {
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
      aC = CC => {
        try {
          const FC = tC(CC),
            zC = new vC.d(FC);
          zC.skipBits(1), zC.skipBits(2);
          if (7 !== zC.readBits(5)) return null;
          const cC = zC.readAlignedByte(),
            gC = zC.readAlignedByte(),
            yC = zC.readAlignedByte();
          (0, wC.Nc)(zC);
          let kC = 1,
            GC = 0,
            pC = 0,
            nC = 0;
          if (100 === cC || 110 === cC || 122 === cC || 244 === cC || 44 === cC || 83 === cC || 86 === cC || 118 === cC || 128 === cC) {
            kC = (0, wC.Nc)(zC), 3 === kC && (nC = zC.readBits(1)), GC = (0, wC.Nc)(zC), pC = (0, wC.Nc)(zC), zC.skipBits(1);
            if (zC.readBits(1))
              for (let CC = 0; CC < (3 !== kC ? 8 : 12); CC++) {
                if (zC.readBits(1)) {
                  const FC = CC < 6 ? 16 : 64;
                  let IC = 8,
                    cC = 8;
                  for (let CC = 0; CC < FC; CC++) {
                    if (0 !== cC) {
                      cC = (IC + (0, wC.Rc)(zC) + 256) % 256
                    }
                    IC = 0 === cC ? IC : cC
                  }
                }
              }
          }(0, wC.Nc)(zC);
          const MC = (0, wC.Nc)(zC);
          if (0 === MC)(0, wC.Nc)(zC);
          else if (1 === MC) {
            zC.skipBits(1), (0, wC.Rc)(zC), (0, wC.Rc)(zC);
            const CC = (0, wC.Nc)(zC);
            for (let FC = 0; FC < CC; FC++)(0, wC.Rc)(zC)
          }(0, wC.Nc)(zC), zC.skipBits(1);
          const NC = (0, wC.Nc)(zC),
            iC = (0, wC.Nc)(zC),
            JC = 16 * (NC + 1),
            fC = 16 * (iC + 1);
          let UC = JC,
            SC = fC;
          const PC = zC.readBits(1);
          PC || zC.skipBits(1), zC.skipBits(1);
          if (zC.readBits(1)) {
            const CC = (0, wC.Nc)(zC),
              FC = (0, wC.Nc)(zC),
              IC = (0, wC.Nc)(zC),
              cC = (0, wC.Nc)(zC);
            let gC, yC;
            if (0 === (0 === nC ? kC : 0)) gC = 1, yC = 2 - PC;
            else {
              gC = 3 === kC ? 1 : 2, yC = (1 === kC ? 2 : 1) * (2 - PC)
            }
            UC -= gC * (CC + FC), SC -= yC * (IC + cC)
          }
          let WC = 2,
            aC = 2,
            RC = 2,
            OC = 0,
            bC = {
              num: 1,
              den: 1
            },
            xC = null,
            ZC = null,
            EC = null,
            QC = null;
          const DC = zC.pos;
          if (zC.readBits(1)) {
            if (zC.readBits(1)) {
              const CC = zC.readBits(8);
              if (255 === CC) bC = {
                num: zC.readBits(16),
                den: zC.readBits(16)
              };
              else {
                const FC = VC[CC];
                FC && (bC = FC)
              }
            }
            zC.readBits(1) && zC.skipBits(1);
            if (zC.readBits(1)) {
              zC.skipBits(3), OC = zC.readBits(1);
              zC.readBits(1) && (WC = zC.readBits(8), aC = zC.readBits(8), RC = zC.readBits(8))
            }
            zC.readBits(1) && ((0, wC.Nc)(zC), (0, wC.Nc)(zC));
            zC.readBits(1) && (zC.skipBits(32), zC.skipBits(32), zC.skipBits(1));
            const CC = zC.readBits(1);
            CC && HC(zC);
            const FC = zC.readBits(1);
            FC && HC(zC), (CC || FC) && zC.skipBits(1), zC.skipBits(1), EC = zC.pos, QC = zC.readBits(1), QC && (zC.skipBits(1), (0, wC.Nc)(zC), (0, wC.Nc)(zC), (0, wC.Nc)(zC), (0, wC.Nc)(zC), xC = (0, wC.Nc)(zC), ZC = (0, wC.Nc)(zC))
          }
          if (null === xC) {
            (0, wC.Q)(null === ZC);
            if (44 !== cC && 86 !== cC && 100 !== cC && 110 !== cC && 122 !== cC && 244 !== cC || !(16 & gC)) {
              const CC = NC + 1,
                FC = (2 - PC) * (iC + 1),
                zC = IC.g.find((CC => CC.level >= yC)) ?? (0, wC.pc)(IC.g),
                cC = Math.min(Math.floor(zC.maxDpbMbs / (CC * FC)), 16);
              xC = cC, ZC = cC
            } else xC = 0, ZC = 0
          }
          return (0, wC.Q)(null !== ZC), {
            emulationUnpreventedBytes: FC,
            profileIdc: cC,
            constraintFlags: gC,
            levelIdc: yC,
            frameMbsOnlyFlag: PC,
            chromaFormatIdc: kC,
            bitDepthLumaMinus8: GC,
            bitDepthChromaMinus8: pC,
            codedWidth: JC,
            codedHeight: fC,
            displayWidth: UC,
            displayHeight: SC,
            pixelAspectRatio: bC,
            colourPrimaries: WC,
            matrixCoefficients: RC,
            transferCharacteristics: aC,
            fullRangeFlag: OC,
            numReorderFrames: xC,
            maxDecFrameBuffering: ZC,
            vuiParametersFlagBitOffset: DC,
            bitstreamRestrictionFlagBitOffset: EC,
            bitstreamRestrictionFlag: QC
          }
        } catch (FC) {
          return cC.e._error("Error parsing AVC SPS:", FC), null
        }
      },
      HC = CC => {
        const FC = (0, wC.Nc)(CC);
        CC.skipBits(4), CC.skipBits(4);
        for (let zC = 0; zC <= FC; zC++)(0, wC.Nc)(CC), (0, wC.Nc)(CC), CC.skipBits(1);
        CC.skipBits(5), CC.skipBits(5), CC.skipBits(5), CC.skipBits(5)
      },
      RC = (CC, FC) => {
        if (FC.description) {
          const zC = 3 & (0, wC.yd)(FC.description)[21];
          return MC(CC, zC + 1)
        }
        return nC(CC)
      },
      OC = CC => CC >> 1 & 63,
      bC = CC => {
        try {
          const FC = new vC.d(tC(CC));
          FC.skipBits(16), FC.readBits(4);
          const zC = FC.readBits(3),
            IC = FC.readBits(1),
            {
              general_profile_space: cC,
              general_tier_flag: gC,
              general_profile_idc: yC,
              general_profile_compatibility_flags: kC,
              general_constraint_indicator_flags: GC,
              general_level_idc: pC
            } = ZC(FC, zC);
          (0, wC.Nc)(FC);
          const nC = (0, wC.Nc)(FC);
          let MC = 0;
          3 === nC && (MC = FC.readBits(1));
          const NC = (0, wC.Nc)(FC),
            iC = (0, wC.Nc)(FC);
          let JC = NC,
            fC = iC;
          if (FC.readBits(1)) {
            const CC = (0, wC.Nc)(FC),
              zC = (0, wC.Nc)(FC),
              IC = (0, wC.Nc)(FC),
              cC = (0, wC.Nc)(FC);
            let gC = 1,
              yC = 1;
            const kC = 0 === MC ? nC : 0;
            1 === kC ? (gC = 2, yC = 2) : 2 === kC && (gC = 2, yC = 1), JC -= (CC + zC) * gC, fC -= (IC + cC) * yC
          }
          const UC = (0, wC.Nc)(FC),
            SC = (0, wC.Nc)(FC);
          (0, wC.Nc)(FC);
          const PC = FC.readBits(1);
          let WC = 0;
          for (let CC = PC ? 0 : zC; CC <= zC; CC++)(0, wC.Nc)(FC), WC = (0, wC.Nc)(FC), (0, wC.Nc)(FC);
          (0, wC.Nc)(FC), (0, wC.Nc)(FC), (0, wC.Nc)(FC), (0, wC.Nc)(FC), (0, wC.Nc)(FC), (0, wC.Nc)(FC), FC.readBits(1) && FC.readBits(1) && EC(FC), FC.skipBits(1), FC.skipBits(1), FC.readBits(1) && (FC.skipBits(4), FC.skipBits(4), (0, wC.Nc)(FC), (0, wC.Nc)(FC), FC.skipBits(1));
          const VC = (0, wC.Nc)(FC);
          if (QC(FC, VC), FC.readBits(1)) {
            const CC = (0, wC.Nc)(FC);
            for (let zC = 0; zC < CC; zC++)(0, wC.Nc)(FC), FC.skipBits(1)
          }
          FC.skipBits(1), FC.skipBits(1);
          let aC = 2,
            HC = 2,
            RC = 2,
            OC = 0,
            bC = 0,
            xC = {
              num: 1,
              den: 1
            };
          if (FC.readBits(1)) {
            const CC = uC(FC, zC);
            xC = CC.pixelAspectRatio, aC = CC.colourPrimaries, HC = CC.transferCharacteristics, RC = CC.matrixCoefficients, OC = CC.fullRangeFlag, bC = CC.minSpatialSegmentationIdc
          }
          return {
            displayWidth: JC,
            displayHeight: fC,
            pixelAspectRatio: xC,
            colourPrimaries: aC,
            transferCharacteristics: HC,
            matrixCoefficients: RC,
            fullRangeFlag: OC,
            maxDecFrameBuffering: WC + 1,
            spsMaxSubLayersMinus1: zC,
            spsTemporalIdNestingFlag: IC,
            generalProfileSpace: cC,
            generalTierFlag: gC,
            generalProfileIdc: yC,
            generalProfileCompatibilityFlags: kC,
            generalConstraintIndicatorFlags: GC,
            generalLevelIdc: pC,
            chromaFormatIdc: nC,
            bitDepthLumaMinus8: UC,
            bitDepthChromaMinus8: SC,
            minSpatialSegmentationIdc: bC
          }
        } catch (FC) {
          return cC.e._error("Error parsing HEVC SPS:", FC), null
        }
      },
      xC = CC => {
        try {
          const FC = [],
            zC = [],
            IC = [],
            cC = [];
          for (const wC of nC(CC)) {
            const gC = CC.subarray(wC.offset, wC.offset + wC.length),
              yC = OC(gC[0]);
            yC === GC.VPS_NUT ? FC.push(gC) : yC === GC.SPS_NUT ? zC.push(gC) : yC === GC.PPS_NUT ? IC.push(gC) : yC !== GC.PREFIX_SEI_NUT && yC !== GC.SUFFIX_SEI_NUT || cC.push(gC)
          }
          if (0 === zC.length || 0 === IC.length) return null;
          const gC = bC(zC[0]);
          if (!gC) return null;
          let yC = 0;
          if (IC.length > 0) {
            const CC = IC[0],
              FC = new vC.d(tC(CC));
            FC.skipBits(16), (0, wC.Nc)(FC), (0, wC.Nc)(FC), FC.skipBits(1), FC.skipBits(1), FC.skipBits(3), FC.skipBits(1), FC.skipBits(1), (0, wC.Nc)(FC), (0, wC.Nc)(FC), (0, wC.Rc)(FC), FC.skipBits(1), FC.skipBits(1), FC.readBits(1) && (0, wC.Nc)(FC), (0, wC.Rc)(FC), (0, wC.Rc)(FC), FC.skipBits(1), FC.skipBits(1), FC.skipBits(1), FC.skipBits(1);
            const zC = FC.readBits(1),
              cC = FC.readBits(1);
            yC = zC || cC ? zC && !cC ? 2 : !zC && cC ? 3 : 0 : 0
          }
          const kC = [...FC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: GC.VPS_NUT,
            nalUnits: FC
          }] : [], ...zC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: GC.SPS_NUT,
            nalUnits: zC
          }] : [], ...IC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: GC.PPS_NUT,
            nalUnits: IC
          }] : [], ...cC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: OC(cC[0][0]),
            nalUnits: cC
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: gC.generalProfileSpace,
            generalTierFlag: gC.generalTierFlag,
            generalProfileIdc: gC.generalProfileIdc,
            generalProfileCompatibilityFlags: gC.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: gC.generalConstraintIndicatorFlags,
            generalLevelIdc: gC.generalLevelIdc,
            minSpatialSegmentationIdc: gC.minSpatialSegmentationIdc,
            parallelismType: yC,
            chromaFormatIdc: gC.chromaFormatIdc,
            bitDepthLumaMinus8: gC.bitDepthLumaMinus8,
            bitDepthChromaMinus8: gC.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: gC.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: gC.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: kC
          }
        } catch (FC) {
          return cC.e._error("Error building HEVC Decoder Configuration Record:", FC), null
        }
      },
      ZC = (CC, FC) => {
        const zC = CC.readBits(2),
          IC = CC.readBits(1),
          wC = CC.readBits(5);
        let cC = 0;
        for (let vC = 0; vC < 32; vC++) cC = cC << 1 | CC.readBits(1);
        const gC = new Uint8Array(6);
        for (let vC = 0; vC < 6; vC++) gC[vC] = CC.readBits(8);
        const yC = CC.readBits(8),
          kC = [],
          GC = [];
        for (let vC = 0; vC < FC; vC++) kC.push(CC.readBits(1)), GC.push(CC.readBits(1));
        if (FC > 0)
          for (let vC = FC; vC < 8; vC++) CC.skipBits(2);
        for (let vC = 0; vC < FC; vC++) kC[vC] && CC.skipBits(88), GC[vC] && CC.skipBits(8);
        return {
          general_profile_space: zC,
          general_tier_flag: IC,
          general_profile_idc: wC,
          general_profile_compatibility_flags: cC,
          general_constraint_indicator_flags: gC,
          general_level_idc: yC
        }
      },
      EC = CC => {
        for (let FC = 0; FC < 4; FC++)
          for (let zC = 0; zC < (3 === FC ? 2 : 6); zC++) {
            if (CC.readBits(1)) {
              const zC = Math.min(64, 1 << 4 + (FC << 1));
              FC > 1 && (0, wC.Rc)(CC);
              for (let FC = 0; FC < zC; FC++)(0, wC.Rc)(CC)
            } else(0, wC.Nc)(CC)
          }
      },
      QC = (CC, FC) => {
        const zC = [];
        for (let IC = 0; IC < FC; IC++) zC[IC] = DC(CC, IC, FC, zC)
      },
      DC = (CC, FC, zC, IC) => {
        let cC = 0,
          gC = 0,
          yC = 0;
        if (0 !== FC && (gC = CC.readBits(1)), gC) {
          if (FC === zC) {
            yC = FC - ((0, wC.Nc)(CC) + 1)
          } else yC = FC - 1;
          CC.readBits(1), (0, wC.Nc)(CC);
          const gC = IC[yC] ?? 0;
          for (let FC = 0; FC <= gC; FC++) {
            CC.readBits(1) || CC.readBits(1)
          }
          cC = IC[yC]
        } else {
          const FC = (0, wC.Nc)(CC),
            zC = (0, wC.Nc)(CC);
          for (let IC = 0; IC < FC; IC++)(0, wC.Nc)(CC), CC.readBits(1);
          for (let IC = 0; IC < zC; IC++)(0, wC.Nc)(CC), CC.readBits(1);
          cC = FC + zC
        }
        return cC
      },
      uC = (CC, FC) => {
        let zC = 2,
          IC = 2,
          cC = 2,
          gC = 0,
          yC = 0,
          kC = {
            num: 1,
            den: 1
          };
        if (CC.readBits(1)) {
          const FC = CC.readBits(8);
          if (255 === FC) kC = {
            num: CC.readBits(16),
            den: CC.readBits(16)
          };
          else {
            const CC = VC[FC];
            CC && (kC = CC)
          }
        }
        return CC.readBits(1) && CC.readBits(1), CC.readBits(1) && (CC.readBits(3), gC = CC.readBits(1), CC.readBits(1) && (zC = CC.readBits(8), IC = CC.readBits(8), cC = CC.readBits(8))), CC.readBits(1) && ((0, wC.Nc)(CC), (0, wC.Nc)(CC)), CC.readBits(1), CC.readBits(1), CC.readBits(1), CC.readBits(1) && ((0, wC.Nc)(CC), (0, wC.Nc)(CC), (0, wC.Nc)(CC), (0, wC.Nc)(CC)), CC.readBits(1) && (CC.readBits(32), CC.readBits(32), CC.readBits(1) && (0, wC.Nc)(CC), CC.readBits(1) && qC(CC, !0, FC)), CC.readBits(1) && (CC.readBits(1), CC.readBits(1), CC.readBits(1), yC = (0, wC.Nc)(CC), (0, wC.Nc)(CC), (0, wC.Nc)(CC), (0, wC.Nc)(CC), (0, wC.Nc)(CC)), {
          pixelAspectRatio: kC,
          colourPrimaries: zC,
          transferCharacteristics: IC,
          matrixCoefficients: cC,
          fullRangeFlag: gC,
          minSpatialSegmentationIdc: yC
        }
      },
      qC = (CC, FC, zC) => {
        let IC = !1,
          cC = !1,
          gC = !1;
        FC && (IC = 1 === CC.readBits(1), cC = 1 === CC.readBits(1), (IC || cC) && (gC = 1 === CC.readBits(1), gC && (CC.readBits(8), CC.readBits(5), CC.readBits(1), CC.readBits(5)), CC.readBits(4), CC.readBits(4), gC && CC.readBits(4), CC.readBits(5), CC.readBits(5), CC.readBits(5)));
        for (let yC = 0; yC <= zC; yC++) {
          let FC = !0;
          1 === CC.readBits(1) || (FC = 1 === CC.readBits(1));
          let zC = !1;
          FC ? (0, wC.Nc)(CC) : zC = 1 === CC.readBits(1);
          let yC = 1;
          if (!zC) {
            yC = (0, wC.Nc)(CC) + 1
          }
          IC && dC(CC, yC, gC), cC && dC(CC, yC, gC)
        }
      },
      dC = (CC, FC, zC) => {
        for (let IC = 0; IC < FC; IC++)(0, wC.Nc)(CC), (0, wC.Nc)(CC), zC && ((0, wC.Nc)(CC), (0, wC.Nc)(CC)), CC.readBits(1)
      },
      hC = CC => {
        const FC = [];
        FC.push(CC.configurationVersion), FC.push((3 & CC.generalProfileSpace) << 6 | (1 & CC.generalTierFlag) << 5 | 31 & CC.generalProfileIdc), FC.push(CC.generalProfileCompatibilityFlags >>> 24 & 255), FC.push(CC.generalProfileCompatibilityFlags >>> 16 & 255), FC.push(CC.generalProfileCompatibilityFlags >>> 8 & 255), FC.push(255 & CC.generalProfileCompatibilityFlags), FC.push(...CC.generalConstraintIndicatorFlags), FC.push(255 & CC.generalLevelIdc), FC.push(240 | CC.minSpatialSegmentationIdc >> 8 & 15), FC.push(255 & CC.minSpatialSegmentationIdc), FC.push(252 | 3 & CC.parallelismType), FC.push(252 | 3 & CC.chromaFormatIdc), FC.push(248 | 7 & CC.bitDepthLumaMinus8), FC.push(248 | 7 & CC.bitDepthChromaMinus8), FC.push(CC.avgFrameRate >> 8 & 255), FC.push(255 & CC.avgFrameRate), FC.push((3 & CC.constantFrameRate) << 6 | (7 & CC.numTemporalLayers) << 3 | (1 & CC.temporalIdNested) << 2 | 3 & CC.lengthSizeMinusOne), FC.push(255 & CC.arrays.length);
        for (const zC of CC.arrays) {
          FC.push((1 & zC.arrayCompleteness) << 7 | 63 & zC.nalUnitType), FC.push(zC.nalUnits.length >> 8 & 255), FC.push(255 & zC.nalUnits.length);
          for (const CC of zC.nalUnits) {
            FC.push(CC.length >> 8 & 255), FC.push(255 & CC.length);
            for (let zC = 0; zC < CC.length; zC++) FC.push(CC[zC])
          }
        }
        return new Uint8Array(FC)
      },
      TC = CC => {
        try {
          const FC = (0, wC.wd)(CC);
          let zC = 0;
          const IC = FC.getUint8(zC++),
            cC = FC.getUint8(zC++),
            gC = cC >> 6 & 3,
            yC = cC >> 5 & 1,
            kC = 31 & cC,
            GC = FC.getUint32(zC, !1);
          zC += 4;
          const vC = CC.subarray(zC, zC + 6);
          zC += 6;
          const pC = FC.getUint8(zC++),
            nC = (15 & FC.getUint8(zC++)) << 8 | FC.getUint8(zC++),
            MC = 3 & FC.getUint8(zC++),
            NC = 3 & FC.getUint8(zC++),
            iC = 7 & FC.getUint8(zC++),
            tC = 7 & FC.getUint8(zC++),
            JC = FC.getUint16(zC, !1);
          zC += 2;
          const fC = FC.getUint8(zC++),
            UC = fC >> 6 & 3,
            SC = fC >> 3 & 7,
            PC = fC >> 2 & 1,
            WC = 3 & fC,
            VC = FC.getUint8(zC++),
            aC = [];
          for (let wC = 0; wC < VC; wC++) {
            const IC = FC.getUint8(zC++),
              wC = IC >> 7 & 1,
              cC = 63 & IC,
              gC = FC.getUint16(zC, !1);
            zC += 2;
            const yC = [];
            for (let kC = 0; kC < gC; kC++) {
              const IC = FC.getUint16(zC, !1);
              zC += 2, yC.push(CC.subarray(zC, zC + IC)), zC += IC
            }
            aC.push({
              arrayCompleteness: wC,
              nalUnitType: cC,
              nalUnits: yC
            })
          }
          return {
            configurationVersion: IC,
            generalProfileSpace: gC,
            generalTierFlag: yC,
            generalProfileIdc: kC,
            generalProfileCompatibilityFlags: GC,
            generalConstraintIndicatorFlags: vC,
            generalLevelIdc: pC,
            minSpatialSegmentationIdc: nC,
            parallelismType: MC,
            chromaFormatIdc: NC,
            bitDepthLumaMinus8: iC,
            bitDepthChromaMinus8: tC,
            avgFrameRate: JC,
            constantFrameRate: UC,
            numTemporalLayers: SC,
            temporalIdNested: PC,
            lengthSizeMinusOne: WC,
            arrays: aC
          }
        } catch (FC) {
          return cC.e._error("Error deserializing HEVC Decoder Configuration Record:", FC), null
        }
      };
    var BC;
    ! function(CC) {
      CC[CC.audAllowed = 0] = "audAllowed", CC[CC.beforeFirstVcl = 1] = "beforeFirstVcl", CC[CC.afterFirstVcl = 2] = "afterFirstVcl", CC[CC.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", CC[CC.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(BC || (BC = {}));
    const XC = {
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
      mC = CC => {
        const FC = new vC.d(CC);
        if (2 !== FC.readBits(2)) return null;
        const zC = FC.readBits(1),
          cC = (FC.readBits(1) << 1) + zC;
        3 === cC && FC.skipBits(1);
        if (1 === FC.readBits(1)) return null;
        if (0 !== FC.readBits(1)) return null;
        FC.skipBits(2);
        if (4817730 !== FC.readBits(24)) return null;
        let gC = 8;
        if (cC >= 2) {
          gC = FC.readBits(1) ? 12 : 10
        }
        const yC = FC.readBits(3);
        let kC = 0,
          GC = 0;
        if (7 !== yC) {
          if (GC = FC.readBits(1), 1 === cC || 3 === cC) {
            const CC = FC.readBits(1),
              zC = FC.readBits(1);
            kC = CC || zC ? CC && !zC ? 2 : 1 : 3, FC.skipBits(1)
          } else kC = 1
        } else kC = 3, GC = 1;
        const pC = (FC.readBits(16) + 1) * (FC.readBits(16) + 1);
        let nC = (0, wC.pc)(IC.t).level;
        for (const wC of IC.t)
          if (pC <= wC.maxPictureSize) {
            nC = wC.level;
            break
          } const MC = XC[yC];
        return {
          profile: cC,
          level: nC,
          bitDepth: gC,
          chromaSubsampling: kC,
          videoFullRangeFlag: GC,
          colourPrimaries: MC?.colourPrimaries ?? 2,
          transferCharacteristics: MC?.transferCharacteristics ?? 2,
          matrixCoefficients: MC?.matrixCoefficients ?? 2
        }
      },
      LC = function*(CC) {
        const FC = new vC.d(CC),
          zC = () => {
            let CC = 0;
            for (let zC = 0; zC < 8; zC++) {
              const IC = FC.readAlignedByte();
              if (CC += (127 & IC) * 2 ** (7 * zC), !(128 & IC)) break;
              if (7 === zC && 128 & IC) return null
            }
            return CC > 2 ** 32 - 1 ? null : CC
          };
        for (; FC.getBitsLeft() >= 8;) {
          FC.skipBits(1);
          const IC = FC.readBits(4),
            cC = FC.readBits(1),
            gC = FC.readBits(1);
          let yC;
          if (FC.skipBits(1), cC && FC.skipBits(8), gC) {
            const CC = zC();
            if (null === CC) return;
            yC = CC
          } else yC = Math.floor(FC.getBitsLeft() / 8);
          (0, wC.Q)(FC.pos % 8 === 0), yield {
            type: IC,
            data: CC.subarray(FC.pos / 8, FC.pos / 8 + yC)
          }, FC.skipBits(8 * yC)
        }
      },
      lC = CC => {
        for (const {
            type: FC,
            data: zC
          }
          of LC(CC)) {
          if (1 !== FC) continue;
          const CC = new vC.d(zC),
            IC = CC.readBits(3),
            wC = (CC.readBits(1), CC.readBits(1));
          let cC = 0,
            gC = 0,
            yC = 0;
          if (wC) cC = CC.readBits(5);
          else {
            let FC = 0;
            if (CC.readBits(1)) {
              CC.skipBits(32), CC.skipBits(32);
              if (CC.readBits(1)) {
                let FC = 0;
                for (; FC < 32 && !CC.readBits(1);) FC++;
                FC < 32 && CC.skipBits(FC)
              }
              FC = CC.readBits(1), FC && (yC = CC.readBits(5), CC.skipBits(32), CC.skipBits(5), CC.skipBits(5))
            }
            const zC = CC.readBits(1),
              IC = CC.readBits(5);
            for (let wC = 0; wC <= IC; wC++) {
              CC.skipBits(12);
              const IC = CC.readBits(5);
              if (0 === wC && (cC = IC), IC > 7) {
                const FC = CC.readBits(1);
                0 === wC && (gC = FC)
              }
              if (FC) {
                if (CC.readBits(1)) {
                  const FC = yC + 1;
                  CC.skipBits(FC), CC.skipBits(FC), CC.skipBits(1)
                }
              }
              if (zC) {
                CC.readBits(1) && CC.skipBits(4)
              }
            }
          }
          const kC = CC.readBits(4),
            GC = CC.readBits(4),
            pC = kC + 1;
          CC.skipBits(pC);
          const nC = GC + 1;
          CC.skipBits(nC);
          let MC = 0;
          if (MC = wC ? 0 : CC.readBits(1), MC && (CC.skipBits(4), CC.skipBits(3)), CC.skipBits(1), CC.skipBits(1), CC.skipBits(1), !wC) {
            CC.skipBits(1), CC.skipBits(1), CC.skipBits(1), CC.skipBits(1);
            const FC = CC.readBits(1);
            FC && (CC.skipBits(1), CC.skipBits(1));
            let zC = 0;
            if (zC = CC.readBits(1) ? 2 : CC.readBits(1), zC > 0) {
              CC.readBits(1) || CC.skipBits(1)
            }
            FC && CC.skipBits(3)
          }
          CC.skipBits(1), CC.skipBits(1), CC.skipBits(1);
          const NC = CC.readBits(1);
          let iC = 8;
          if (2 === IC && NC) {
            iC = CC.readBits(1) ? 12 : 10
          } else IC <= 2 && (iC = NC ? 10 : 8);
          let tC = 0;
          1 !== IC && (tC = CC.readBits(1));
          let JC = 2,
            fC = 2,
            UC = 2;
          CC.readBits(1) && (JC = CC.readBits(8), fC = CC.readBits(8), UC = CC.readBits(8));
          let SC = 0,
            PC = 1,
            WC = 1,
            VC = 0;
          return tC ? SC = CC.readBits(1) : 1 === JC && 13 === fC && 0 === UC ? (SC = 1, PC = 0, WC = 0) : (SC = CC.readBits(1), 0 === IC ? (PC = 1, WC = 1) : 1 === IC ? (PC = 0, WC = 0) : 12 === iC ? (PC = CC.readBits(1), WC = PC ? CC.readBits(1) : 0) : (PC = 1, WC = 0), PC && WC && (VC = CC.readBits(2))), {
            profile: IC,
            level: cC,
            tier: gC,
            bitDepth: iC,
            monochrome: tC,
            chromaSubsamplingX: PC,
            chromaSubsamplingY: WC,
            chromaSamplePosition: VC,
            videoFullRangeFlag: SC,
            colourPrimaries: JC,
            transferCharacteristics: fC,
            matrixCoefficients: UC
          }
        }
        return null
      },
      eC = CC => 2 !== CC.colourPrimaries || 2 !== CC.transferCharacteristics || 2 !== CC.matrixCoefficients,
      sC = CC => {
        const FC = (0, wC.wd)(CC),
          zC = FC.getUint8(9),
          IC = FC.getUint16(10, !0),
          cC = FC.getUint32(12, !0),
          gC = FC.getInt16(16, !0),
          yC = FC.getUint8(18);
        let kC = null;
        return yC && (kC = CC.subarray(19, 21 + zC)), {
          outputChannelCount: zC,
          preSkip: IC,
          inputSampleRate: cC,
          outputGain: gC,
          channelMappingFamily: yC,
          channelMappingTable: kC
        }
      },
      jC = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      KC = CC => {
        const FC = CC[0] >> 3,
          zC = 3 & CC[0];
        let IC;
        return IC = 0 === zC ? 1 : 1 === zC || 2 === zC ? 2 : 63 & CC[1], {
          durationInSamples: jC[FC] * IC
        }
      },
      YC = CC => {
        if (CC.length < 7) throw new Error("Setup header is too short.");
        if (5 !== CC[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...CC.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const FC = CC.length,
          zC = new Uint8Array(FC);
        for (let vC = 0; vC < FC; vC++) zC[vC] = CC[FC - 1 - vC];
        const IC = new vC.d(zC);
        let wC = 0;
        for (; IC.getBitsLeft() > 97;)
          if (1 === IC.readBits(1)) {
            wC = IC.pos;
            break
          } if (0 === wC) throw new Error("Invalid Setup header: framing bit not found.");
        let cC = 0,
          gC = !1,
          yC = 0;
        for (; IC.getBitsLeft() >= 97;) {
          const CC = IC.pos,
            FC = IC.readBits(8),
            zC = IC.readBits(16),
            wC = IC.readBits(16);
          if (FC > 63 || 0 !== zC || 0 !== wC) {
            IC.pos = CC;
            break
          }
          if (IC.skipBits(1), cC++, cC > 64) break;
          IC.clone().readBits(6) + 1 === cC && (gC = !0, yC = cC)
        }
        if (!gC) throw new Error("Invalid Setup header: mode header not found.");
        if (yC > 63) throw new Error(`Unsupported mode count: ${yC}.`);
        const kC = yC;
        IC.pos = 0, IC.skipBits(wC);
        const GC = Array(kC).fill(0);
        for (let vC = kC - 1; vC >= 0; vC--) IC.skipBits(40), GC[vC] = IC.readBits(1);
        return {
          modeBlockflags: GC
        }
      },
      rC = (CC, FC, zC) => {
        switch (CC) {
          case "avc":
            for (const CC of NC(zC, FC)) {
              const FC = zC[CC.offset],
                IC = iC(FC);
              if (IC >= kC.NON_IDR_SLICE && IC <= kC.SLICE_DPC) return "delta";
              if (IC === kC.IDR) return "key";
              if (IC === kC.SEI && !(0, wC.Eb)()) {
                const FC = zC.subarray(CC.offset, CC.offset + CC.length),
                  IC = tC(FC);
                let cC = 1;
                do {
                  let CC = 0;
                  for (;;) {
                    const FC = IC[cC++];
                    if (void 0 === FC) break;
                    if (CC += FC, FC < 255) break
                  }
                  let FC = 0;
                  for (;;) {
                    const CC = IC[cC++];
                    if (void 0 === CC) break;
                    if (FC += CC, CC < 255) break
                  }
                  if (CC === 6) {
                    const CC = new vC.d(IC);
                    CC.pos = 8 * cC;
                    const FC = (0, wC.Nc)(CC),
                      zC = CC.readBits(1);
                    if (0 === FC && 1 === zC) return "key"
                  }
                  cC += FC
                } while (cC < IC.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const CC of RC(zC, FC)) {
              const FC = OC(zC[CC.offset]);
              if (FC < GC.BLA_W_LP) return "delta";
              if (FC <= GC.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & zC[0]) ? "key" : "delta";
          case "vp9": {
            const CC = new vC.d(zC);
            if (2 !== CC.readBits(2)) return null;
            const FC = CC.readBits(1);
            3 === (CC.readBits(1) << 1) + FC && CC.skipBits(1);
            if (CC.readBits(1)) return null;
            return 0 === CC.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let CC = !1;
            for (const {
                type: FC,
                data: IC
              }
              of LC(zC))
              if (1 === FC) {
                const FC = new vC.d(IC);
                FC.skipBits(4), CC = !!FC.readBits(1)
              } else if (3 === FC || 6 === FC || 7 === FC) {
              if (CC) return "key";
              const FC = new vC.d(IC);
              if (FC.readBits(1)) return null;
              return 0 === FC.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, wC.N)(CC), (0, wC.Q)(!1)
        }
      };
    var AC;
    ! function(CC) {
      CC[CC.STREAMINFO = 0] = "STREAMINFO", CC[CC.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", CC[CC.PICTURE = 6] = "PICTURE"
    }(AC || (AC = {}));
    const oC = (CC, FC, zC) => {
        const IC = [CC],
          cC = wC.pd.encode(pC.d);
        let gC = new Uint8Array(4 + cC.length),
          yC = new DataView(gC.buffer);
        yC.setUint32(0, cC.length, !0), gC.set(cC, 4), IC.push(gC);
        const kC = [],
          GC = (CC, FC) => {
            const zC = `${CC}=${FC}`,
              cC = wC.pd.encode(zC);
            gC = new Uint8Array(4 + cC.length), yC = new DataView(gC.buffer), yC.setUint32(0, cC.length, !0), gC.set(cC, 4), IC.push(gC), kC.push(CC)
          };
        for (const {
            key: pC,
            value: iC
          }
          of(0, wC.mc)(FC)) switch (pC) {
          case "title":
            GC("TITLE", iC);
            break;
          case "description":
            GC("DESCRIPTION", iC);
            break;
          case "artist":
            GC("ARTIST", iC);
            break;
          case "album":
            GC("ALBUM", iC);
            break;
          case "albumArtist":
            GC("ALBUMARTIST", iC);
            break;
          case "genre":
            GC("GENRE", iC);
            break;
          case "date":
            GC("DATE", iC.toISOString().slice(0, 10));
            break;
          case "comment":
            GC("COMMENT", iC);
            break;
          case "lyrics":
            GC("LYRICS", iC);
            break;
          case "trackNumber":
            GC("TRACKNUMBER", iC.toString());
            break;
          case "tracksTotal":
            GC("TRACKTOTAL", iC.toString());
            break;
          case "discNumber":
            GC("DISCNUMBER", iC.toString());
            break;
          case "discsTotal":
            GC("DISCTOTAL", iC.toString());
            break;
          case "beatsPerMinute":
            GC("BPM", iC.toString());
            break;
          case "images":
            if (!zC) break;
            for (const CC of iC) {
              const FC = "coverFront" === CC.kind ? 3 : "coverBack" === CC.kind ? 4 : 0,
                zC = new Uint8Array(CC.mimeType.length);
              for (let wC = 0; wC < CC.mimeType.length; wC++) zC[wC] = CC.mimeType.charCodeAt(wC);
              const IC = wC.pd.encode(CC.description ?? ""),
                cC = new Uint8Array(8 + zC.length + 4 + IC.length + 16 + 4 + CC.data.length),
                gC = (0, wC.wd)(cC);
              gC.setUint32(0, FC, !1), gC.setUint32(4, zC.length, !1), cC.set(zC, 8), gC.setUint32(8 + zC.length, IC.length, !1), cC.set(IC, 12 + zC.length), gC.setUint32(28 + zC.length + IC.length, CC.data.length, !1), cC.set(CC.data, 32 + zC.length + IC.length);
              GC("METADATA_BLOCK_PICTURE", (0, wC.S)(cC))
            }
            break;
          case "raw":
            break;
          default:
            (0, wC.N)(pC)
        }
        if (FC.raw)
          for (const wC in FC.raw) {
            const CC = FC.raw[wC] ?? FC.raw[wC.toLowerCase()];
            if ("vendor" !== wC && null != CC && !kC.includes(wC))
              if ("string" === typeof CC) GC(wC, CC);
              else if (Array.isArray(CC)) {
              if (CC.every((CC => "string" === typeof CC)))
                for (const FC of CC) GC(wC, FC)
            }
          }
        const vC = new Uint8Array(4);
        (0, wC.wd)(vC).setUint32(0, kC.length, !0), IC.splice(2, 0, vC);
        const nC = IC.reduce(((CC, FC) => CC + FC.length), 0),
          MC = new Uint8Array(nC);
        let NC = 0;
        for (const wC of IC) MC.set(wC, NC), NC += wC.length;
        return MC
      },
      CF = CC => {
        if (CC.length < 7) return null;
        if (11 !== CC[0] || 119 !== CC[1]) return null;
        const FC = new vC.d(CC);
        FC.skipBits(16), FC.skipBits(16);
        const zC = FC.readBits(2);
        if (3 === zC) return null;
        const IC = FC.readBits(6),
          wC = FC.readBits(5);
        if (wC > 8) return null;
        const cC = FC.readBits(3),
          gC = FC.readBits(3);
        0 !== (1 & gC) && 1 !== gC && FC.skipBits(2), 0 !== (4 & gC) && FC.skipBits(2), 2 === gC && FC.skipBits(2);
        return {
          fscod: zC,
          bsid: wC,
          bsmod: cC,
          acmod: gC,
          lfeon: FC.readBits(1),
          bitRateCode: Math.floor(IC / 2)
        }
      },
      FF = new Uint8Array([5, 4, 65, 67, 45, 51]),
      zF = new Uint8Array([5, 4, 69, 65, 67, 51]),
      IF = [1, 2, 3, 6],
      wF = CC => {
        if (CC.length < 6) return null;
        if (11 !== CC[0] || 119 !== CC[1]) return null;
        const FC = new vC.d(CC);
        FC.skipBits(16);
        const zC = FC.readBits(2);
        if (FC.skipBits(3), 0 !== zC && 2 !== zC) return null;
        const IC = FC.readBits(11),
          wC = FC.readBits(2);
        let cC, kC = 0;
        3 === wC ? (kC = FC.readBits(2), cC = 3) : cC = FC.readBits(2);
        const GC = FC.readBits(3),
          pC = FC.readBits(1),
          nC = FC.readBits(5);
        if (nC < 11 || nC > 16) return null;
        const MC = IF[cC];
        let NC;
        NC = wC < 3 ? gC[wC] / 1e3 : yC[kC] / 1e3;
        return {
          dataRate: Math.round((IC + 1) * NC / (16 * MC)),
          substreams: [{
            fscod: wC,
            fscod2: kC,
            bsid: nC,
            bsmod: 0,
            acmod: GC,
            lfeon: pC,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      cF = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      gF = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      yF = [16, 16, 20, 20, 0, 24, 24, 0],
      kF = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      GF = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      vF = [32e3, 44100, 48e3, 0],
      pF = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      nF = [512, 1024, 2048, 4096],
      MF = CC => {
        const FC = NF(CC),
          zC = (0, wC.wd)(CC);
        let IC = FC ? 4 * Math.ceil(FC.frameSize / 4) : 0,
          cC = null;
        for (; IC + 4 <= CC.length && 1683496997 === zC.getUint32(IC);) {
          const FC = iF(CC.subarray(IC));
          if (!FC) break;
          cC ??= FC, IC += FC.frameSize
        }
        if (FC) return {
          frameSize: cC ? IC : FC.frameSize,
          sampleRate: FC.sampleRate,
          numberOfChannels: FC.numberOfChannels,
          sampleCount: FC.sampleCount,
          channelLayout: FC.channelLayout,
          pcmResolution: FC.pcmResolution,
          bitRate: FC.bitRate,
          core: FC,
          hasExtensions: null !== cC
        };
        if (!cC?.asset) return null;
        const {
          asset: gC
        } = cC;
        return {
          frameSize: IC,
          sampleRate: gC.sampleRate,
          numberOfChannels: gC.numberOfChannels,
          sampleCount: gC.sampleCount,
          channelLayout: gC.channelLayout,
          pcmResolution: gC.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      NF = CC => {
        if (CC.length < 18) return null;
        if (127 !== CC[0] || 254 !== CC[1] || 128 !== CC[2] || 1 !== CC[3]) return null;
        const FC = new vC.d(CC);
        if (FC.skipBits(32), FC.skipBits(1), 31 !== FC.readBits(5)) return null;
        const zC = FC.readBits(1),
          IC = FC.readBits(7) + 1;
        if (IC % 8 !== 0) return null;
        const wC = FC.readBits(14) + 1;
        if (wC < 96) return null;
        const cC = FC.readBits(6);
        if (cC >= kF.length) return null;
        const gC = cF[FC.readBits(4)];
        if (0 === gC) return null;
        const yC = gF[FC.readBits(5)];
        if (0 !== FC.readBits(1)) return null;
        FC.skipBits(4), FC.skipBits(5);
        const kC = FC.readBits(2);
        if (3 === kC) return null;
        FC.skipBits(1), zC && FC.skipBits(16), FC.skipBits(7);
        const GC = yF[FC.readBits(3)];
        if (0 === GC) return null;
        const pC = 0 !== kC;
        return {
          frameSize: wC,
          sampleRate: gC,
          numberOfChannels: kF[cC] + (pC ? 1 : 0),
          sampleCount: 32 * IC,
          channelLayout: GF[cC] | (pC ? 8 : 0),
          amode: cC,
          lfePresent: pC,
          bitRate: yC,
          pcmResolution: GC
        }
      },
      iF = CC => {
        if (CC.length < 10) return null;
        if (100 !== CC[0] || 88 !== CC[1] || 32 !== CC[2] || 37 !== CC[3]) return null;
        const FC = new vC.d(CC);
        FC.skipBits(32), FC.skipBits(8);
        const zC = FC.readBits(2),
          IC = FC.readBits(1),
          cC = 8 + 4 * IC,
          gC = 16 + 4 * IC;
        FC.skipBits(cC);
        const yC = FC.readBits(gC) + 1,
          kC = {
            frameSize: yC,
            asset: null
          };
        if (!FC.readBits(1)) return kC;
        const GC = vF[FC.readBits(2)],
          pC = 512 * (FC.readBits(3) + 1);
        FC.readBits(1) && FC.skipBits(36);
        const nC = FC.readBits(3) + 1,
          MC = FC.readBits(3) + 1,
          NC = [];
        for (let wC = 0; wC < nC; wC++) NC.push(FC.readBits(zC + 1));
        for (const vC of NC) FC.skipBits(8 * (0, wC.Hc)(vC));
        if (FC.readBits(1)) {
          FC.skipBits(2);
          const CC = FC.readBits(2) + 1 << 2,
            zC = FC.readBits(2) + 1;
          FC.skipBits(zC * CC)
        }
        for (let wC = 0; wC < MC; wC++) FC.skipBits(gC);
        FC.skipBits(9), FC.skipBits(3), FC.readBits(1) && FC.skipBits(4), FC.readBits(1) && FC.skipBits(24), FC.readBits(1) && FC.skipBits(8 * (FC.readBits(10) + 1));
        const iC = FC.readBits(5) + 1,
          tC = pF[FC.readBits(4)],
          JC = FC.readBits(8) + 1;
        let fC = 0;
        if (FC.readBits(1) && (JC > 2 && FC.skipBits(1), JC > 6 && FC.skipBits(1), FC.readBits(1))) {
          const CC = FC.readBits(2) + 1 << 2;
          fC = FC.readBits(CC)
        }
        return 0 === GC || FC.getBitsLeft() < 0 ? kC : {
          frameSize: yC,
          asset: {
            sampleRate: tC,
            numberOfChannels: JC,
            sampleCount: Math.round(pC * tC / GC),
            channelLayout: fC,
            pcmResolution: iC
          }
        }
      },
      tF = CC => {
        const FC = new Uint8Array(20),
          zC = (0, wC.wd)(FC);
        zC.setUint32(0, CC.sampleRate), zC.setUint32(4, CC.bitRate), zC.setUint32(8, CC.bitRate), FC[12] = CC.pcmResolution;
        const IC = CC.core && !CC.hasExtensions ? 1 : 0,
          cC = new vC.d(FC);
        return cC.seekToByte(13), cC.writeBits(2, Math.max(nF.indexOf(CC.sampleCount), 0)), cC.writeBits(5, IC), cC.writeBits(1, CC.core?.lfePresent ? 1 : 0), cC.writeBits(6, CC.core?.amode ?? 0), cC.writeBits(14, CC.core ? CC.core.frameSize - 1 : 0), cC.writeBits(1, 0), cC.writeBits(3, 0), cC.writeBits(16, CC.channelLayout), cC.writeBits(1, 0), cC.writeBits(1, 0), cC.writeBits(1, 0), cC.writeBits(5, 0), FC
      }
  },
  43694: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => PC,
      F: () => SC,
      G: () => xC,
      J: () => bC,
      M: () => OC,
      P: () => RC,
      Q: () => hC,
      R: () => TC,
      V: () => qC,
      e: () => kC,
      g: () => vC,
      j: () => yC,
      k: () => aC,
      n: () => gC,
      o: () => GC,
      p: () => cC,
      t: () => nC,
      u: () => VC,
      v: () => UC,
      y: () => WC
    });
    var IC = zC(43698),
      wC = zC(43661);
    const cC = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      gC = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      yC = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      kC = [...yC, ...gC],
      GC = ["webvtt"],
      vC = [{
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
      pC = [{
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
      nC = [{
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
      MC = [{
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
      NC = ".01.01.01.01.00",
      iC = ".0.110.01.01.01.0",
      tC = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      JC = ["dtsc", "dtsh", "dtsl", "dtse"],
      fC = [{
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
      UC = (CC, FC, zC, IC, cC) => {
        if ("avc" === CC) {
          const CC = 100,
            cC = Math.ceil(FC / 16) * Math.ceil(zC / 16),
            gC = vC.find((CC => cC <= CC.maxMacroblocks && IC <= CC.maxBitrate)) ?? (0, wC.pc)(vC),
            yC = gC ? gC.level : 0;
          return `avc1.${CC.toString(16).padStart(2,"0")}${"00"}${yC.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === CC) {
          const CC = "",
            cC = 1,
            gC = "6",
            yC = FC * zC,
            kC = pC.find((CC => yC <= CC.maxPictureSize && IC <= CC.maxBitrate)) ?? (0, wC.pc)(pC),
            GC = "B0";
          return `hev1.${CC}${cC}.${gC}.${kC.tier}${kC.level}.${GC}`
        }
        if ("vp8" === CC) return "vp8";
        if ("vp9" === CC) {
          const CC = FC * zC,
            cC = "08";
          return `vp09.${"00"}.${(nC.find((FC=>CC<=FC.maxPictureSize&&IC<=FC.maxBitrate))??(0,wC.pc)(nC)).level.toString().padStart(2,"0")}.${cC}`
        }
        if ("av1" === CC) {
          const CC = 0,
            cC = FC * zC,
            gC = MC.find((CC => cC <= CC.maxPictureSize && IC <= CC.maxBitrate)) ?? (0, wC.pc)(MC),
            yC = "08";
          return `av01.${CC}.${gC.level.toString().padStart(2,"0")}${gC.tier}.${yC}`
        }
        if ("prores" === CC) {
          const CC = 2073600,
            wC = Math.pow(FC * zC / CC, .95),
            gC = fC.filter((CC => CC.alpha === cC));
          let yC = gC[0].fourCc,
            kC = 1 / 0;
          for (const {
              fourCc: FC,
              bitrate: zC
            }
            of gC) {
            const CC = Math.abs(zC * wC - IC);
            CC < kC && (kC = CC, yC = FC)
          }
          return yC
        }
        throw (0, wC.N)(CC), new TypeError(`Unhandled codec '${String(CC)}'.`)
      },
      SC = CC => {
        const FC = CC.split(".");
        return [1, 1, Number(FC[1]), 2, 1, Number(FC[2]), 3, 1, Number(FC[3]), 4, 1, FC[4] ? Number(FC[4]) : 1]
      },
      PC = CC => {
        const FC = CC.split("."),
          zC = Number(FC[1]),
          IC = FC[2],
          wC = (zC << 5) + Number(IC.slice(0, -1)),
          cC = "H" === IC.slice(-1) ? 1 : 0,
          gC = Number(FC[3]);
        return [129, wC, (cC << 7) + ((8 === gC ? 0 : 1) << 6) + ((12 === gC ? 1 : 0) << 5) + ((FC[4] ? Number(FC[4]) : 0) << 4) + ((FC[5] ? Number(FC[5][0]) : 1) << 3) + ((FC[5] ? Number(FC[5][1]) : 1) << 2) + (FC[5] ? Number(FC[5][2]) : 0), 0]
      },
      WC = CC => {
        const {
          codec: FC,
          codecDescription: zC,
          colorSpace: cC,
          avcCodecInfo: gC,
          hevcCodecInfo: yC,
          vp9CodecInfo: kC,
          av1CodecInfo: GC,
          proresFormat: vC
        } = CC;
        if ("avc" === FC) {
          if ((0, wC.Q)(null !== CC.avcType), gC) {
            const FC = new Uint8Array([gC.avcProfileIndication, gC.profileCompatibility, gC.avcLevelIndication]);
            return `avc${CC.avcType}.${(0,wC.U)(FC)}`
          }
          if (!zC || zC.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${CC.avcType}.${(0,wC.U)(zC.subarray(1,4))}`
        }
        if ("hevc" === FC) {
          let CC, FC, IC, cC, gC, kC;
          if (yC) CC = yC.generalProfileSpace, FC = yC.generalProfileIdc, IC = (0, wC.Tc)(yC.generalProfileCompatibilityFlags), cC = yC.generalTierFlag, gC = yC.generalLevelIdc, kC = [...yC.generalConstraintIndicatorFlags];
          else {
            if (!zC || zC.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const yC = (0, wC.wd)(zC),
              GC = yC.getUint8(1);
            CC = GC >> 6 & 3, FC = 31 & GC, IC = (0, wC.Tc)(yC.getUint32(2)), cC = GC >> 5 & 1, gC = yC.getUint8(12), kC = [];
            for (let CC = 0; CC < 6; CC++) kC.push(yC.getUint8(6 + CC))
          }
          let GC = "hev1.";
          for (GC += ["", "A", "B", "C"][CC] + FC, GC += ".", GC += IC.toString(16).toUpperCase(), GC += ".", GC += 0 === cC ? "L" : "H", GC += gC; kC.length > 0 && 0 === kC[kC.length - 1];) kC.pop();
          return kC.length > 0 && (GC += ".", GC += kC.map((CC => CC.toString(16).toUpperCase())).join(".")), GC
        }
        if ("vp8" === FC) return "vp8";
        if ("vp9" === FC) {
          if (!kC) {
            const FC = CC.width * CC.height;
            let zC = (0, wC.pc)(nC).level;
            for (const CC of nC)
              if (FC <= CC.maxPictureSize) {
                zC = CC.level;
                break
              } return `vp09.00.${zC.toString().padStart(2,"0")}.08`
          }
          let FC = `vp09.${kC.profile.toString().padStart(2,"0")}.${kC.level.toString().padStart(2,"0")}.${kC.bitDepth.toString().padStart(2,"0")}.${kC.chromaSubsampling.toString().padStart(2,"0")}`;
          return FC += `.${kC.colourPrimaries.toString().padStart(2,"0")}.${kC.transferCharacteristics.toString().padStart(2,"0")}.${kC.matrixCoefficients.toString().padStart(2,"0")}.${kC.videoFullRangeFlag.toString().padStart(2,"0")}`, FC.endsWith(NC) && (FC = FC.slice(0, -15)), FC
        }
        if ("av1" === FC) {
          if (!GC) {
            const FC = CC.width * CC.height;
            let zC = (0, wC.pc)(nC).level;
            for (const CC of nC)
              if (FC <= CC.maxPictureSize) {
                zC = CC.level;
                break
              } return `av01.0.${zC.toString().padStart(2,"0")}M.08`
          }
          const FC = GC.profile,
            zC = GC.level.toString().padStart(2, "0"),
            gC = GC.tier ? "H" : "M",
            yC = GC.bitDepth.toString().padStart(2, "0"),
            kC = GC.monochrome ? "1" : "0",
            vC = 100 * GC.chromaSubsamplingX + 10 * GC.chromaSubsamplingY + 1 * (GC.chromaSubsamplingX && GC.chromaSubsamplingY ? GC.chromaSamplePosition : 0);
          let pC, MC, NC, tC;
          (0, IC.m)(GC) ? (pC = GC.colourPrimaries, MC = GC.transferCharacteristics, NC = GC.matrixCoefficients, tC = GC.videoFullRangeFlag) : (pC = cC?.primaries ? wC.f[cC.primaries] : 1, MC = cC?.transfer ? wC.y[cC.transfer] : 1, NC = cC?.matrix ? wC.r[cC.matrix] : 1, tC = cC?.fullRange ? 1 : 0);
          let JC = `av01.${FC}.${zC}${gC}.${yC}`;
          return JC += `.${kC}.${vC.toString().padStart(3,"0")}`, JC += `.${pC.toString().padStart(2,"0")}`, JC += `.${MC.toString().padStart(2,"0")}`, JC += `.${NC.toString().padStart(2,"0")}`, JC += `.${tC}`, JC.endsWith(iC) && (JC = JC.slice(0, -17)), JC
        }
        if ("prores" === FC) return vC ?? "apch";
        throw null !== FC && (0, wC.N)(FC), new TypeError(`Unhandled codec '${FC}'.`)
      },
      VC = (CC, FC, zC) => {
        if ("aac" === CC) return FC >= 2 && zC <= 24e3 ? "mp4a.40.29" : zC <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === CC) return "mp3";
        if ("opus" === CC) return "opus";
        if ("vorbis" === CC) return "vorbis";
        if ("flac" === CC) return "flac";
        if ("ac3" === CC) return "ac-3";
        if ("eac3" === CC) return "ec-3";
        if ("dts" === CC) return "dtsc";
        if (gC.includes(CC)) return CC;
        throw new TypeError(`Unhandled codec '${CC}'.`)
      },
      aC = 48e3,
      HC = /^pcm-([usf])(\d+)(be)?$/,
      RC = CC => {
        if ((0, wC.Q)(gC.includes(CC)), "ulaw" === CC) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === CC) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const FC = HC.exec(CC);
        let zC;
        (0, wC.Q)(FC), zC = "u" === FC[1] ? "unsigned" : "s" === FC[1] ? "signed" : "float";
        return {
          dataType: zC,
          sampleSize: Number(FC[2]) / 8,
          littleEndian: "be" !== FC[3],
          silentValue: "pcm-u8" === CC ? 128 : 0
        }
      },
      OC = CC => CC.startsWith("avc1") || CC.startsWith("avc3") ? "avc" : CC.startsWith("hev1") || CC.startsWith("hvc1") ? "hevc" : "vp8" === CC ? "vp8" : CC.startsWith("vp09") ? "vp9" : CC.startsWith("av01") ? "av1" : tC.includes(CC) ? "prores" : "mp3" === CC || "mp4a.69" === CC || "mp4a.6B" === CC || "mp4a.6b" === CC || "mp4a.40.34" === CC ? "mp3" : CC.startsWith("mp4a.40.") || "mp4a.67" === CC ? "aac" : "opus" === CC || "Opus" === CC ? "opus" : "vorbis" === CC ? "vorbis" : "flac" === CC ? "flac" : "ac-3" === CC || "ac3" === CC ? "ac3" : "ec-3" === CC || "eac3" === CC ? "eac3" : JC.includes(CC) ? "dts" : "ulaw" === CC ? "ulaw" : "alaw" === CC ? "alaw" : HC.test(CC) ? CC : "webvtt" === CC ? "webvtt" : null,
      bC = CC => "avc" === CC ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === CC ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      xC = CC => "aac" === CC ? {
        aac: {
          format: "aac"
        }
      } : "opus" === CC ? {
        opus: {
          format: "opus"
        }
      } : {},
      ZC = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...tC],
      EC = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      QC = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      DC = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      uC = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      qC = (CC, FC) => {
        if (!CC) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof CC) throw new TypeError("Video chunk metadata must be an object.");
        if (!CC.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof CC.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof CC.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!ZC.some((FC => CC.decoderConfig.codec.startsWith(FC)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(CC.decoderConfig.codedWidth) || CC.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(CC.decoderConfig.codedHeight) || CC.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== CC.decoderConfig.displayAspectWidth && (!Number.isInteger(CC.decoderConfig.displayAspectWidth) || CC.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== CC.decoderConfig.displayAspectHeight && (!Number.isInteger(CC.decoderConfig.displayAspectHeight) || CC.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== CC.decoderConfig.displayAspectWidth !== (void 0 !== CC.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== CC.decoderConfig.description && !(0, wC.Bb)(CC.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== CC.decoderConfig.colorSpace) {
          const {
            colorSpace: FC
          } = CC.decoderConfig;
          if ("object" !== typeof FC) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const zC = Object.keys(wC.f);
          if (null != FC.primaries && !zC.includes(FC.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${zC.join(", ")}.`);
          const IC = Object.keys(wC.y);
          if (null != FC.transfer && !IC.includes(FC.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${IC.join(", ")}.`);
          const cC = Object.keys(wC.r);
          if (null != FC.matrix && !cC.includes(FC.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${cC.join(", ")}.`);
          if (null != FC.fullRange && "boolean" !== typeof FC.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (CC.decoderConfig.codec.startsWith("avc1") || CC.decoderConfig.codec.startsWith("avc3")) {
          if (!EC.test(CC.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (CC.decoderConfig.codec.startsWith("hev1") || CC.decoderConfig.codec.startsWith("hvc1")) {
          if (!QC.test(CC.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (CC.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== CC.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (CC.decoderConfig.codec.startsWith("vp09")) {
          if (!DC.test(CC.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (CC.decoderConfig.codec.startsWith("av01")) {
          if (!uC.test(CC.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (tC.some((FC => CC.decoderConfig.codec.startsWith(FC))) && !tC.some((FC => CC.decoderConfig.codec === FC))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${tC.join(", ")}.`);
        if (null !== FC && OC(CC.decoderConfig.codec) !== FC) throw new TypeError(`Video chunk metadata decoder configuration codec string '${CC.decoderConfig.codec}' does not fit to the track codec '${FC}'.`)
      },
      dC = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      hC = (CC, FC) => {
        if (!CC) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof CC) throw new TypeError("Audio chunk metadata must be an object.");
        if (!CC.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof CC.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof CC.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!dC.some((FC => CC.decoderConfig.codec.startsWith(FC)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(CC.decoderConfig.sampleRate) || CC.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(CC.decoderConfig.numberOfChannels) || CC.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== CC.decoderConfig.description && !(0, wC.Bb)(CC.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (CC.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== CC.decoderConfig.codec && "mp4a.6B" !== CC.decoderConfig.codec && "mp4a.6b" !== CC.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(CC.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (CC.decoderConfig.codec.startsWith("mp3") || CC.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== CC.decoderConfig.codec && "mp4a.69" !== CC.decoderConfig.codec && "mp4a.6B" !== CC.decoderConfig.codec && "mp4a.6b" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (CC.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (CC.decoderConfig.description && CC.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (CC.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!CC.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (CC.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const FC = 42;
          if (!CC.decoderConfig.description || CC.decoderConfig.description.byteLength < FC) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (CC.decoderConfig.codec.startsWith("ac-3") || CC.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (CC.decoderConfig.codec.startsWith("ec-3") || CC.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (CC.decoderConfig.codec.startsWith("dts")) {
          if (!JC.includes(CC.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${JC.join(", ")}.`)
        } else if ((CC.decoderConfig.codec.startsWith("pcm") || CC.decoderConfig.codec.startsWith("ulaw") || CC.decoderConfig.codec.startsWith("alaw")) && !gC.includes(CC.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${gC.join(", ")}).`);
        if (null !== FC && OC(CC.decoderConfig.codec) !== FC) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${CC.decoderConfig.codec}' does not fit to the track codec '${FC}'.`)
      },
      TC = CC => {
        if (!CC) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof CC) throw new TypeError("Subtitle metadata must be an object.");
        if (!CC.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof CC.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof CC.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43748: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      e: () => pC,
      g: () => JC,
      i: () => kC,
      j: () => fC,
      k: () => GC,
      n: () => gC
    });
    var IC = zC(43694),
      wC = zC(43661),
      cC = zC(43753);
    new Map, new Map;
    const gC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("Encoding config must be an object.");
        if (!IC.p.includes(CC.codec)) throw new TypeError(`Invalid video codec '${CC.codec}'. Must be one of: ${IC.p.join(", ")}.`);
        const FC = CC.bitrate;
        if (void 0 === CC.quality && void 0 === FC) throw new TypeError("config.quality must be provided.");
        if (void 0 !== CC.quality && void 0 !== FC) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== CC.quality && !(CC.quality instanceof nC)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== FC && !(FC instanceof nC) && (!Number.isInteger(FC) || FC <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== CC.keyFrameInterval && (!Number.isFinite(CC.keyFrameInterval) || CC.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== CC.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(CC.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== CC.transform) {
          if ("object" !== typeof CC.transform || !CC.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== CC.transform.width && (!Number.isInteger(CC.transform.width) || CC.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.height && (!Number.isInteger(CC.transform.height) || CC.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.fit && !["fill", "contain", "cover"].includes(CC.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== CC.transform.width && void 0 !== CC.transform.height && void 0 === CC.transform.fit && !["fill", "contain", "cover"].includes(CC.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== CC.transform.fit && ["fill", "contain", "cover"].includes(CC.sizeChangeBehavior) && CC.transform.fit !== CC.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== CC.transform.rotate && ![0, 90, 180, 270].includes(CC.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== CC.transform.flip && "boolean" !== typeof CC.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== CC.transform.crop && (0, cC.p)(CC.transform.crop, "config.transform."), void 0 !== CC.transform.process && "function" !== typeof CC.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== CC.transform.frameRate && (!Number.isFinite(CC.transform.frameRate) || CC.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== CC.transform.force && "boolean" !== typeof CC.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== CC.onEncodedPacket && "function" !== typeof CC.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== CC.onEncoderConfig && "function" !== typeof CC.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== CC.onEncodedSample && "function" !== typeof CC.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        yC(CC.codec, CC)
      },
      yC = (CC, FC) => {
        if (!FC || "object" !== typeof FC) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== FC.alpha && !["discard", "keep"].includes(FC.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const zC = FC.bitrateMode;
        if (void 0 !== zC && !["constant", "variable"].includes(zC)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== FC.latencyMode && !["quality", "realtime"].includes(FC.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== FC.fullCodecString && "string" !== typeof FC.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== FC.fullCodecString && (0, IC.M)(FC.fullCodecString) !== CC) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${CC}).`);
        if (void 0 !== FC.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(FC.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== FC.scalabilityMode && "string" !== typeof FC.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== FC.contentHint && "string" !== typeof FC.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      kC = CC => {
        const FC = CC.bitrateMode,
          zC = CC.quality._toVideoRateControl(CC.codec, CC.width, CC.height, FC),
          cC = (FC, zC, wC) => ({
            codec: CC.fullCodecString ?? (0, IC.v)(CC.codec, CC.width, CC.height, wC, "keep" === CC.alpha),
            width: CC.width,
            height: CC.height,
            displayWidth: CC.squarePixelWidth,
            displayHeight: CC.squarePixelHeight,
            bitrate: FC,
            bitrateMode: zC,
            alpha: CC.alpha ?? "discard",
            framerate: CC.framerate,
            latencyMode: CC.latencyMode,
            hardwareAcceleration: CC.hardwareAcceleration,
            scalabilityMode: CC.scalabilityMode,
            contentHint: CC.contentHint,
            ...(0, IC.J)(CC.codec)
          }),
          gC = [];
        return null !== zC.quantizer && gC.push({
          config: cC(void 0, "quantizer", zC.bitrate),
          quantizer: zC.quantizer
        }), "quantizer" !== zC.bitrateMode && gC.push({
          config: cC(zC.bitrate, zC.bitrateMode, zC.bitrate),
          quantizer: null
        }), (0, wC.Q)(gC.length > 0), gC
      },
      GC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("Encoding config must be an object.");
        if (!IC.e.includes(CC.codec)) throw new TypeError(`Invalid audio codec '${CC.codec}'. Must be one of: ${IC.e.join(", ")}.`);
        const FC = CC.bitrate;
        if (void 0 === CC.quality && void 0 === FC && !IC.n.includes(CC.codec) && "flac" !== CC.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== CC.quality && void 0 !== FC) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== CC.quality && !(CC.quality instanceof nC)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== FC && !(FC instanceof nC) && (!Number.isInteger(FC) || FC <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== CC.transform) {
          if ("object" !== typeof CC.transform || !CC.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== CC.transform.numberOfChannels && (!Number.isInteger(CC.transform.numberOfChannels) || CC.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.sampleRate && (!Number.isInteger(CC.transform.sampleRate) || CC.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(CC.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== CC.transform.process && "function" !== typeof CC.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== CC.onEncodedPacket && "function" !== typeof CC.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== CC.onEncoderConfig && "function" !== typeof CC.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== CC.onEncodedSample && "function" !== typeof CC.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        vC(CC.codec, CC)
      },
      vC = (CC, FC) => {
        if (!FC || "object" !== typeof FC) throw new TypeError("Encoding options must be an object.");
        const zC = FC.bitrateMode;
        if (void 0 !== zC && !["constant", "variable"].includes(zC)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== FC.fullCodecString && "string" !== typeof FC.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== FC.fullCodecString && (0, IC.M)(FC.fullCodecString) !== CC) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${CC}).`)
      },
      pC = CC => {
        const FC = CC.bitrateMode;
        return {
          codec: CC.fullCodecString ?? (0, IC.u)(CC.codec, CC.numberOfChannels, CC.sampleRate),
          numberOfChannels: CC.numberOfChannels,
          sampleRate: CC.sampleRate,
          bitrate: CC.quality?._toAudioBitrate(CC.codec),
          bitrateMode: CC.quality?._bitrateMode ?? FC,
          ...(0, IC.G)(CC.codec)
        }
      };
    class nC {
      constructor(CC) {
        if ("number" !== typeof CC && "string" !== typeof CC || (CC = {
            quality: CC
          }), !CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.bitrateMode && !["constant", "variable"].includes(CC.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in CC) {
          if ("string" === typeof CC.quality ? !(CC.quality in MC) : "number" !== typeof CC.quality || Number.isNaN(CC.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== CC.preferBitrate && "boolean" !== typeof CC.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in CC || "quantizer" in CC) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof CC.quality ? MC[CC.quality] : CC.quality, this._preferBitrate = CC.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== CC.bitrate && (!Number.isInteger(CC.bitrate) || CC.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== CC.quantizer && (!Number.isInteger(CC.quantizer) || CC.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === CC.bitrate && void 0 === CC.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in CC) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = CC.bitrate, this._quantizer = CC.quantizer
        }
        this._bitrateMode = CC.bitrateMode
      }
      _toVideoRateControl(CC, FC, zC, IC) {
        const cC = NC[CC];
        let gC, yC = null,
          kC = this._bitrateMode ?? IC ?? "variable";
        if (void 0 !== this._quantizer) {
          if (cC)
            if (this._quantizer < cC.min || this._quantizer > cC.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${CC}'; must be between ${cC.min} and ${cC.max}.`)
            } else yC = this._quantizer, void 0 === this._bitrate && (kC = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${CC}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && cC && !this._preferBitrate && ((0, wC.Q)(void 0 !== this._quality), yC = (0, wC.X)(Math.round((0, wC.qc)(cC.worst, cC.best, this._quality)), cC.min, cC.max));
        if (void 0 !== this._bitrate) gC = this._bitrate;
        else {
          let IC = this._quality;
          void 0 === IC && ((0, wC.Q)(null !== yC && cC), IC = (0, wC.X)((yC - cC.worst) / (cC.best - cC.worst), 0, 1)), gC = tC(CC, FC, zC, iC(IC))
        }
        return {
          quantizer: yC,
          bitrate: gC,
          bitrateMode: kC
        }
      }
      _toVideoBitrate(CC, FC, zC) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, wC.Q)(void 0 !== this._quality), tC(CC, FC, zC, iC(this._quality)))
      }
      _toAudioBitrate(CC) {
        if (IC.n.includes(CC) || "flac" === CC) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const FC = iC(this._quality),
          zC = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [CC];
        if (!zC) throw new Error(`Unhandled codec: ${CC}`);
        let wC = zC * FC;
        if ("aac" === CC) {
          wC = [96e3, 128e3, 16e4, 192e3].reduce(((CC, FC) => Math.abs(FC - wC) < Math.abs(CC - wC) ? FC : CC))
        } else if ("opus" === CC || "vorbis" === CC) wC = Math.max(6e3, wC);
        else if ("mp3" === CC) {
          wC = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((CC, FC) => Math.abs(FC - wC) < Math.abs(CC - wC) ? FC : CC))
        }
        return 1e3 * Math.round(wC / 1e3)
      }
    }
    const MC = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      NC = {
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
      iC = CC => .3 * Math.exp(2.5538 * CC),
      tC = (CC, FC, zC, IC) => {
        const wC = FC * zC,
          cC = 3e6,
          gC = cC * Math.pow(wC / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [CC] * IC;
        return 1e3 * Math.ceil(gC / 1e3)
      },
      JC = (CC, FC) => "avc" === CC ? {
        avc: {
          quantizer: FC
        }
      } : "hevc" === CC ? {
        hevc: {
          quantizer: FC
        }
      } : "vp9" === CC ? {
        vp9: {
          quantizer: FC
        }
      } : "av1" === CC ? {
        av1: {
          quantizer: FC
        }
      } : void(0, wC.Q)(!1),
      fC = (CC, FC) => void 0 !== CC ? CC : void 0 !== FC ? FC instanceof nC ? FC : new nC({
        bitrate: FC
      }) : void 0
  },
  43703: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC, wC = zC(43661);
    ! function(CC) {
      CC[CC.Silent = 0] = "Silent", CC[CC.Errors = 1] = "Errors", CC[CC.Warnings = 2] = "Warnings", CC[CC.Info = 3] = "Info"
    }(IC || (IC = {}));
    class cC {
      constructor() {}
      static get level() {
        return cC._level
      }
      static set level(CC) {
        if (CC !== IC.Silent && CC !== IC.Errors && CC !== IC.Warnings && CC !== IC.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        cC._level = CC
      }
      static get _emitter() {
        return cC._emitterInstance ??= new wC.k
      }
      static on(CC, FC, zC) {
        return cC._emitter.on(CC, FC, zC)
      }
      static _error() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        cC._emitter._emit("error", FC), cC._level >= IC.Errors && console.error(...FC)
      }
      static _warn() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        cC._emitter._emit("warn", FC), cC._level >= IC.Warnings && console.warn(...FC)
      }
      static _info() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        cC._emitter._emit("info", FC), cC._level >= IC.Info && console.info(...FC)
      }
    }
    cC._level = IC.Info, cC._emitterInstance = null
  },
  43761: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC,
      e: () => vC,
      i: () => kC,
      m: () => pC,
      n: () => gC
    });
    zC(43682);
    var IC = zC(43694);
    zC(43661), zC(43717);
    var wC = zC(43741);
    zC(43753), zC(43748);
    zC(43698), zC(43703), "function" === typeof SuppressedError && SuppressedError;
    class cC {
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
      async _flushAndClose(CC) {}
      close() {
        if (this._closingPromise) return;
        const CC = this._connectedTrack;
        if (!CC) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === CC.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== CC.output.state && "finalized" !== CC.output.state && CC.output._muxer.onTrackClose(CC)
        })()
      }
      async _flushOrWaitForOngoingClose(CC) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(CC), this._closed = !0
        })()
      }
    }
    class gC extends cC {
      constructor(CC) {
        if (super(), !IC.p.includes(CC)) throw new TypeError(`Invalid video codec '${CC}'. Must be one of: ${IC.p.join(", ")}.`);
        this._codec = CC
      }
    }
    const yC = (CC, FC) => {
      if (CC.metadata.hasOnlyKeyPackets && "key" !== FC.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class kC extends gC {
      constructor(CC) {
        super(CC)
      }
      add(CC, FC) {
        if (!(CC instanceof wC.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (CC.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== FC && (!FC || "object" !== typeof FC)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), yC(this._connectedTrack, CC), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, CC, FC)
      }
    }
    class GC extends cC {
      constructor(CC) {
        if (super(), !IC.e.includes(CC)) throw new TypeError(`Invalid audio codec '${CC}'. Must be one of: ${IC.e.join(", ")}.`);
        this._codec = CC
      }
    }
    class vC extends GC {
      constructor(CC) {
        super(CC)
      }
      add(CC, FC) {
        if (!(CC instanceof wC.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (CC.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== FC && (!FC || "object" !== typeof FC)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, CC, FC)
      }
    }
    class pC extends cC {
      constructor(CC) {
        if (super(), !IC.o.includes(CC)) throw new TypeError(`Invalid subtitle codec '${CC}'. Must be one of: ${IC.o.join(", ")}.`);
        this._codec = CC
      }
    }
  },
  43669: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => kC,
      i: () => wC,
      m: () => yC,
      q: () => gC,
      s: () => GC
    });
    var IC = zC(43661);
    class wC {
      constructor(CC, FC) {
        if (this.data = CC, this.mimeType = FC, !(CC instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof FC) throw new TypeError("mimeType must be a string.")
      }
    }
    class cC {
      constructor(CC, FC, zC, IC) {
        if (this.data = CC, this.mimeType = FC, this.name = zC, this.description = IC, !(CC instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== FC && "string" !== typeof FC) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== zC && "string" !== typeof zC) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== IC && "string" !== typeof IC) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const gC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("tags must be an object.");
        if (void 0 !== CC.title && "string" !== typeof CC.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== CC.description && "string" !== typeof CC.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== CC.artist && "string" !== typeof CC.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== CC.album && "string" !== typeof CC.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== CC.albumArtist && "string" !== typeof CC.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== CC.trackNumber && (!Number.isInteger(CC.trackNumber) || CC.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== CC.tracksTotal && (!Number.isInteger(CC.tracksTotal) || CC.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== CC.discNumber && (!Number.isInteger(CC.discNumber) || CC.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== CC.discsTotal && (!Number.isInteger(CC.discsTotal) || CC.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== CC.genre && "string" !== typeof CC.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== CC.date && (!(CC.date instanceof Date) || Number.isNaN(CC.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== CC.beatsPerMinute && (!Number.isInteger(CC.beatsPerMinute) || CC.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== CC.lyrics && "string" !== typeof CC.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== CC.images) {
          if (!Array.isArray(CC.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const FC of CC.images) {
            if (!FC || "object" !== typeof FC) throw new TypeError("Each image in tags.images must be an object.");
            if (!(FC.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof FC.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(FC.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== CC.comment && "string" !== typeof CC.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== CC.raw) {
          if (!CC.raw || "object" !== typeof CC.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const FC of Object.values(CC.raw))
            if (null !== FC && "string" !== typeof FC && (!Array.isArray(FC) || !FC.every((CC => "string" === typeof CC))) && !(FC instanceof Uint8Array) && !(FC instanceof wC) && !(FC instanceof cC) && !(0, IC.Wb)(FC)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      yC = CC => void 0 === CC.title && void 0 === CC.description && void 0 === CC.artist && void 0 === CC.album && void 0 === CC.albumArtist && void 0 === CC.trackNumber && void 0 === CC.tracksTotal && void 0 === CC.discNumber && void 0 === CC.discsTotal && void 0 === CC.genre && void 0 === CC.beatsPerMinute && void 0 === CC.date && void 0 === CC.lyrics && (!CC.images || 0 === CC.images.length) && void 0 === CC.comment && (void 0 === CC.raw || 0 === Object.keys(CC.raw).length),
      kC = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      GC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("disposition must be an object.");
        if (void 0 !== CC.default && "boolean" !== typeof CC.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== CC.primary && "boolean" !== typeof CC.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== CC.forced && "boolean" !== typeof CC.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== CC.original && "boolean" !== typeof CC.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== CC.commentary && "boolean" !== typeof CC.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== CC.hearingImpaired && "boolean" !== typeof CC.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== CC.visuallyImpaired && "boolean" !== typeof CC.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43661: (CC, FC, zC) => {
    function IC(CC) {
      if (!CC) throw new Error("Assertion failed.")
    }
    zC.d(FC, {
      $: () => hF,
      Ac: () => gC,
      Bb: () => DC,
      Bd: () => PF,
      C: () => HC,
      Dc: () => WF,
      Eb: () => nF,
      Ed: () => bF,
      G: () => YC,
      Gd: () => TF,
      H: () => RF,
      Hc: () => FF,
      Ib: () => NF,
      Id: () => PC,
      J: () => HF,
      Kc: () => TC,
      Mb: () => vF,
      N: () => XC,
      Nc: () => UC,
      Ob: () => IF,
      Q: () => IC,
      Qb: () => bC,
      R: () => hC,
      Rb: () => fC,
      Rc: () => SC,
      S: () => SF,
      Tc: () => dC,
      U: () => qC,
      Vb: () => VF,
      Vc: () => pC,
      W: () => kC,
      Wb: () => mF,
      X: () => sC,
      Xc: () => AC,
      Zb: () => tF,
      Zc: () => rC,
      _c: () => MC,
      bc: () => JC,
      bd: () => dF,
      cb: () => JF,
      dd: () => lC,
      e: () => uC,
      eb: () => QC,
      f: () => xC,
      fc: () => kF,
      g: () => gF,
      gd: () => eC,
      hb: () => iC,
      hd: () => LC,
      ib: () => cF,
      jb: () => GC,
      jc: () => aF,
      k: () => XF,
      lb: () => BC,
      ld: () => OF,
      mc: () => fF,
      md: () => RC,
      n: () => yC,
      pb: () => oC,
      pc: () => tC,
      pd: () => OC,
      qc: () => jC,
      r: () => EC,
      rb: () => mC,
      sc: () => MF,
      sd: () => BF,
      uc: () => KC,
      v: () => cC,
      vb: () => CF,
      wc: () => NC,
      wd: () => VC,
      x: () => wF,
      y: () => ZC,
      yb: () => UF,
      yd: () => WC
    });
    const wC = Math.PI / 180,
      cC = 180 / Math.PI,
      gC = CC => {
        const FC = (CC % 360 + 360) % 360;
        if (0 === FC || 90 === FC || 180 === FC || 270 === FC) return FC;
        throw new Error(`Invalid rotation ${CC}.`)
      },
      yC = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      kC = (CC, FC, zC) => {
        const [IC, wC, , cC, gC] = CC, yC = Math.abs(IC) * FC + Math.abs(cC) * zC, kC = Math.abs(wC) * FC + Math.abs(gC) * zC;
        return NC(NC(nC(-FC / 2, -zC / 2), CC), nC(yC / 2, kC / 2))
      },
      GC = CC => {
        const [FC, zC] = CC, IC = Math.atan2(zC, vC(CC) ? -FC : FC);
        return gC(rC(IC * cC, 90))
      },
      vC = CC => {
        const [FC, zC, , IC, wC] = CC;
        return FC * wC - zC * IC < 0
      },
      pC = CC => {
        const FC = CC * wC,
          zC = Math.round(Math.cos(FC)),
          IC = Math.round(Math.sin(FC));
        return [zC, IC, 0, -IC, zC, 0, 0, 0, 1]
      },
      nC = (CC, FC) => [1, 0, 0, 0, 1, 0, CC, FC, 1],
      MC = (CC, FC) => [CC, 0, 0, 0, FC, 0, 0, 0, 1],
      NC = (CC, FC) => {
        const zC = new Array(9);
        for (let IC = 0; IC < 3; IC++)
          for (let wC = 0; wC < 3; wC++) zC[3 * IC + wC] = CC[3 * IC] * FC[wC] + CC[3 * IC + 1] * FC[3 + wC] + CC[3 * IC + 2] * FC[6 + wC];
        return zC
      },
      iC = (CC, FC, zC, IC) => ({
        rotation: gC(CC + (FC ? -zC : zC)),
        flip: FC !== IC
      }),
      tC = CC => CC && CC[CC.length - 1],
      JC = CC => CC >= 0 && CC < 2 ** 32,
      fC = CC => CC >= -(2 ** 31) && CC < 2 ** 31,
      UC = CC => {
        let FC = 0;
        for (; 0 === CC.readBits(1) && FC < 32;) FC++;
        if (FC >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << FC) - 1 + CC.readBits(FC)
      },
      SC = CC => {
        const FC = UC(CC);
        return 0 === (1 & FC) ? -(FC >> 1) : FC + 1 >> 1
      },
      PC = (CC, FC, zC, IC) => {
        for (let wC = FC; wC < zC; wC++) {
          const FC = Math.floor(wC / 8);
          let cC = CC[FC];
          const gC = 7 - (7 & wC);
          cC &= ~(1 << gC), cC |= (IC & 1 << zC - wC - 1) >> zC - wC - 1 << gC, CC[FC] = cC
        }
      },
      WC = CC => CC.constructor === Uint8Array ? CC : ArrayBuffer.isView(CC) ? new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength) : new Uint8Array(CC),
      VC = CC => CC.constructor === DataView ? CC : ArrayBuffer.isView(CC) ? new DataView(CC.buffer, CC.byteOffset, CC.byteLength) : new DataView(CC),
      aC = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const FC = new Uint8Array(3 * CC.length);
          let zC = 0;
          for (let IC = 0; IC < CC.length; IC++) {
            let wC = CC.charCodeAt(IC);
            if (wC < 128) FC[zC++] = wC;
            else if (wC < 2048) FC[zC++] = 192 | wC >> 6, FC[zC++] = 128 | 63 & wC;
            else if (wC < 55296 || wC > 57343) FC[zC++] = 224 | wC >> 12, FC[zC++] = 128 | wC >> 6 & 63, FC[zC++] = 128 | 63 & wC;
            else {
              const cC = IC + 1 < CC.length ? CC.charCodeAt(IC + 1) : 0;
              wC < 56320 && cC >= 56320 && cC <= 57343 ? (wC = 65536 + (wC - 55296 << 10) + (cC - 56320), IC++, FC[zC++] = 240 | wC >> 18, FC[zC++] = 128 | wC >> 12 & 63, FC[zC++] = 128 | wC >> 6 & 63, FC[zC++] = 128 | 63 & wC) : (FC[zC++] = 239, FC[zC++] = 191, FC[zC++] = 189)
            }
          }
          return FC.slice(0, zC)
        }
      },
      HC = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const FC = CC.trim().toLowerCase();
          if ("utf-8" === FC || "utf8" === FC || "unicode-1-1-utf-8" === FC) this.encoding = "utf-8";
          else if ("utf-16le" === FC || "utf-16" === FC) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== FC) throw new RangeError(`The encoding label provided ('${CC}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(CC) {
          const FC = CC ? WC(CC) : new Uint8Array(0),
            zC = [];
          if ("utf-8" === this.encoding) {
            let CC = FC.length >= 3 && 239 === FC[0] && 187 === FC[1] && 191 === FC[2] ? 3 : 0;
            for (; CC < FC.length;) {
              const IC = FC[CC];
              if (IC < 128) {
                zC.push(IC), CC++;
                continue
              }
              let wC, cC;
              if (IC >= 194 && IC < 224) wC = 1, cC = 31 & IC;
              else if (IC >= 224 && IC < 240) wC = 2, cC = 15 & IC;
              else {
                if (!(IC >= 240 && IC < 245)) {
                  zC.push(65533), CC++;
                  continue
                }
                wC = 3, cC = 7 & IC
              }
              let gC = 224 === IC ? 160 : 240 === IC ? 144 : 128,
                yC = 237 === IC ? 159 : 244 === IC ? 143 : 191,
                kC = 1;
              for (; kC <= wC; kC++) {
                const zC = CC + kC < FC.length ? FC[CC + kC] : 0;
                if (zC < gC || zC > yC) break;
                cC = cC << 6 | 63 & zC, gC = 128, yC = 191
              }
              CC += kC, kC <= wC ? zC.push(65533) : cC >= 65536 ? (cC -= 65536, zC.push(55296 | cC >> 10, 56320 | 1023 & cC)) : zC.push(cC)
            }
          } else {
            const CC = "utf-16le" === this.encoding,
              IC = CC ? 255 : 254,
              wC = CC ? 254 : 255;
            let cC = FC.length >= 2 && FC[0] === IC && FC[1] === wC ? 2 : 0;
            for (; cC + 1 < FC.length;) {
              const IC = CC ? FC[cC] | FC[cC + 1] << 8 : FC[cC] << 8 | FC[cC + 1];
              if (cC += 2, IC >= 55296 && IC <= 56319) {
                const wC = cC + 1 < FC.length ? CC ? FC[cC] | FC[cC + 1] << 8 : FC[cC] << 8 | FC[cC + 1] : -1;
                wC >= 56320 && wC <= 57343 ? (zC.push(IC, wC), cC += 2) : zC.push(65533)
              } else IC >= 56320 && IC <= 57343 ? zC.push(65533) : zC.push(IC)
            }
            cC < FC.length && zC.push(65533)
          }
          let IC = "";
          for (let wC = 0; wC < zC.length; wC += 8192) IC += String.fromCharCode(...zC.slice(wC, wC + 8192));
          return IC
        }
      },
      RC = new HC,
      OC = new aC,
      bC = CC => {
        for (let FC = 0; FC < CC.length; FC++) {
          if (CC.charCodeAt(FC) > 255) return !1
        }
        return !0
      },
      xC = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      ZC = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      EC = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      QC = CC => !CC || null == CC.primaries && null == CC.transfer && null == CC.matrix && null == CC.fullRange,
      DC = CC => CC instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && CC instanceof SharedArrayBuffer || ArrayBuffer.isView(CC);
    class uC {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let CC;
        const FC = new Promise((FC => {
            let zC = !1;
            CC = () => {
              zC || (FC(), this.pending--, zC = !0)
            }
          })),
          zC = this.currentPromise;
        return this.currentPromise = FC, this.pending++, await zC, CC
      }
    }
    const qC = CC => [...CC].map((CC => CC.toString(16).padStart(2, "0"))).join(""),
      dC = CC => (CC = (CC = (CC = (CC = (CC = CC >> 1 & 1431655765 | (1431655765 & CC) << 1) >> 2 & 858993459 | (858993459 & CC) << 2) >> 4 & 252645135 | (252645135 & CC) << 4) >> 8 & 16711935 | (16711935 & CC) << 8) >> 16 & 65535 | (65535 & CC) << 16) >>> 0,
      hC = (CC, FC, zC) => {
        let IC = 0,
          wC = CC.length - 1,
          cC = -1;
        for (; IC <= wC;) {
          const gC = IC + (wC - IC + 1) / 2 | 0;
          zC(CC[gC]) <= FC ? (cC = gC, IC = gC + 1) : wC = gC - 1
        }
        return cC
      },
      TC = () => {
        let CC, FC;
        return {
          promise: new Promise(((zC, IC) => {
            CC = zC, FC = IC
          })),
          resolve: CC,
          reject: FC
        }
      },
      BC = (CC, FC) => {
        for (let zC = CC.length - 1; zC >= 0; zC--)
          if (FC(CC[zC])) return zC;
        return -1
      },
      XC = CC => {
        throw new Error(`Unexpected value: ${CC}`)
      },
      mC = (CC, FC, zC) => {
        const IC = CC.getUint8(FC),
          wC = CC.getUint8(FC + 1),
          cC = CC.getUint8(FC + 2);
        return zC ? IC | wC << 8 | cC << 16 : IC << 16 | wC << 8 | cC
      },
      LC = (CC, FC, zC, IC) => {
        zC >>>= 0, zC &= 16777215, IC ? (CC.setUint8(FC, 255 & zC), CC.setUint8(FC + 1, zC >>> 8 & 255), CC.setUint8(FC + 2, zC >>> 16 & 255)) : (CC.setUint8(FC, zC >>> 16 & 255), CC.setUint8(FC + 1, zC >>> 8 & 255), CC.setUint8(FC + 2, 255 & zC))
      },
      lC = (CC, FC, zC, IC) => {
        (zC = sC(zC, -8388608, 8388607)) < 0 && (zC = zC + 16777216 & 16777215), LC(CC, FC, zC, IC)
      },
      eC = (CC, FC, zC, IC) => {
        IC ? (CC.setUint32(FC + 0, zC, !0), CC.setInt32(FC + 4, Math.floor(zC / 2 ** 32), !0)) : (CC.setInt32(FC + 0, Math.floor(zC / 2 ** 32), !0), CC.setUint32(FC + 4, zC, !0))
      },
      sC = (CC, FC, zC) => Math.max(FC, Math.min(zC, CC)),
      jC = (CC, FC, zC) => CC + (FC - CC) * zC,
      KC = (CC, FC) => CC - Math.floor(CC / FC) * FC,
      YC = "und",
      rC = (CC, FC) => Math.round(CC / FC) * FC,
      AC = (CC, FC) => Math.round(CC * FC) / FC,
      oC = (CC, FC) => Math.floor(CC * FC) / FC,
      CF = CC => {
        let FC = 0;
        for (; CC;) FC++, CC >>= 1;
        return FC
      },
      FF = CC => {
        let FC = 0;
        for (; 0 !== CC;) CC &= CC - 1, FC++;
        return FC
      },
      zF = /^[a-z]{3}$/,
      IF = CC => zF.test(CC),
      wF = 1e6 * (1 + Number.EPSILON),
      cF = (CC, FC) => {
        const zC = CC < 0 ? -1 : 1;
        let IC = 0,
          wC = 1,
          cC = 1,
          gC = 0,
          yC = CC = Math.abs(CC);
        for (;;) {
          const CC = Math.floor(yC),
            kC = CC * cC + IC,
            GC = CC * gC + wC;
          if (GC > FC) return {
            num: zC * cC,
            den: gC
          };
          if (IC = cC, wC = gC, cC = kC, gC = GC, yC = 1 / (yC - CC), !isFinite(yC)) break
        }
        return {
          num: zC * cC,
          den: gC
        }
      };
    class gF {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(CC) {
        return this.currentPromise = this.currentPromise.then(CC)
      }
    }
    let yF = null;
    const kF = () => null !== yF ? yF : yF = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let GF = null;
    const vF = () => null !== GF ? GF : GF = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let pF = null;
    const nF = () => null !== pF ? pF : pF = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const MF = CC => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${CC} is not available in this environment.` : `${CC} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      NF = CC => CC instanceof DOMException && "QuotaExceededError" === CC.name && /reclaimed/i.test(CC.message),
      iF = (async () => {})().constructor,
      tF = CC => CC instanceof iF || CC instanceof Promise || "function" === typeof CC?.then,
      JF = (CC, FC) => -1 !== CC ? CC : FC,
      fF = function*(CC) {
        for (const FC in CC) {
          const zC = CC[FC];
          void 0 !== zC && (yield {
            key: FC,
            value: zC
          })
        }
      },
      UF = CC => {
        switch (CC.toLowerCase()) {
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
      SF = CC => {
        let FC = "";
        for (let zC = 0; zC < CC.length; zC++) FC += String.fromCharCode(CC[zC]);
        return btoa(FC)
      },
      PF = (CC, FC) => {
        if (CC.length !== FC.length) return !1;
        for (let zC = 0; zC < CC.length; zC++)
          if (CC[zC] !== FC[zC]) return !1;
        return !0
      },
      WF = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      VF = CC => "number" === typeof CC && !Number.isNaN(CC),
      aF = (CC, FC) => {
        if (FC.includes("://")) return FC;
        if (CC.includes("://")) {
          const FC = CC.indexOf("?"); - 1 !== FC && (CC = CC.slice(0, FC))
        }
        let zC;
        if (FC.startsWith("/")) {
          const IC = CC.indexOf("://");
          if (-1 === IC) zC = FC;
          else {
            const wC = CC.indexOf("/", IC + 3);
            zC = -1 === wC ? CC + FC : CC.slice(0, wC) + FC
          }
        } else {
          const IC = CC.lastIndexOf("/");
          zC = -1 === IC ? FC : CC.slice(0, IC + 1) + FC
        }
        let IC = "";
        const wC = zC.indexOf("://");
        if (-1 !== wC) {
          const CC = zC.indexOf("/", wC + 3); - 1 !== CC && (IC = zC.slice(0, CC), zC = zC.slice(CC))
        }
        const cC = zC.split("/"),
          gC = [];
        for (const yC of cC) ".." === yC ? gC.pop() : "." !== yC && gC.push(yC);
        return IC + gC.join("/")
      },
      HF = (CC, FC) => {
        let zC = -1,
          IC = 1 / 0;
        for (let wC = 0; wC < CC.length; wC++) {
          const cC = FC(CC[wC]);
          cC < IC && (IC = cC, zC = wC)
        }
        return zC
      },
      RF = (CC, FC) => {
        let zC = -1,
          IC = -1 / 0;
        for (let wC = 0; wC < CC.length; wC++) {
          const cC = FC(CC[wC]);
          cC > IC && (IC = cC, zC = wC)
        }
        return zC
      },
      OF = CC => {
        IC(Number.isInteger(CC.num)), IC(Number.isInteger(CC.den)), IC(0 !== CC.den);
        let FC = Math.abs(CC.num),
          zC = Math.abs(CC.den);
        for (; 0 !== zC;) {
          const CC = FC % zC;
          FC = zC, zC = CC
        }
        const wC = FC || 1;
        return {
          num: CC.num / wC,
          den: CC.den / wC
        }
      },
      bF = (CC, FC) => {
        if ("object" !== typeof CC || !CC) throw new TypeError(`${FC} must be an object.`);
        if (!Number.isInteger(CC.left) || CC.left < 0) throw new TypeError(`${FC}.left must be a non-negative integer.`);
        if (!Number.isInteger(CC.top) || CC.top < 0) throw new TypeError(`${FC}.top must be a non-negative integer.`);
        if (!Number.isInteger(CC.width) || CC.width < 0) throw new TypeError(`${FC}.width must be a non-negative integer.`);
        if (!Number.isInteger(CC.height) || CC.height < 0) throw new TypeError(`${FC}.height must be a non-negative integer.`)
      };
    let xF, ZF = 1;
    const EF = new Map,
      QF = new Map,
      DF = () => "undefined" === typeof window,
      uF = () => {
        const CC = new Map,
          FC = new Map;
        self.onmessage = zC => {
          const IC = zC.data;
          switch (IC.type) {
            case "set-timeout": {
              const FC = setTimeout((() => {
                CC.delete(IC.timerId), self.postMessage({
                  type: "fire",
                  timerId: IC.timerId
                })
              }), IC.delay);
              CC.set(IC.timerId, FC)
            }
            break;
            case "set-interval": {
              const CC = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: IC.timerId
                })
              }), IC.delay);
              FC.set(IC.timerId, CC)
            }
            break;
            case "clear-timeout": {
              const FC = CC.get(IC.timerId);
              void 0 !== FC && (clearTimeout(FC), CC.delete(IC.timerId))
            }
            break;
            case "clear-interval": {
              const CC = FC.get(IC.timerId);
              void 0 !== CC && (clearInterval(CC), FC.delete(IC.timerId))
            }
          }
        }
      },
      qF = () => {
        if (xF) return xF;
        const CC = `(${uF.toString()})();`,
          FC = URL.createObjectURL(new Blob([CC], {
            type: "text/javascript"
          }));
        return xF = new Worker(FC), URL.revokeObjectURL(FC), xF.onmessage = CC => {
          const FC = CC.data,
            zC = EF.get(FC.timerId);
          if (zC) return EF.delete(FC.timerId), void zC();
          const IC = QF.get(FC.timerId);
          IC && IC()
        }, xF
      },
      dF = (CC, FC) => {
        if (DF()) return {
          id: setInterval(CC, FC)
        };
        const zC = ZF++;
        return QF.set(zC, (() => {
          CC()
        })), qF().postMessage({
          type: "set-interval",
          timerId: zC,
          delay: FC
        }), {
          id: zC
        }
      },
      hF = CC => {
        DF() ? clearInterval(CC.id) : (IC("number" === typeof CC.id), QF.delete(CC.id), qF().postMessage({
          type: "clear-interval",
          timerId: CC.id
        }))
      },
      TF = CC => new Promise((FC => setTimeout(FC, CC))),
      BF = CC => Array.isArray(CC) ? CC : [CC];
    class XF {
      constructor() {
        this._listeners = new Map
      }
      on(CC, FC, zC) {
        this._listeners.has(CC) || this._listeners.set(CC, new Set);
        const IC = {
          fn: FC,
          once: zC?.once ?? !1
        };
        return this._listeners.get(CC).add(IC), () => {
          this._listeners.get(CC)?.delete(IC)
        }
      }
      _emit() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        const [IC, wC] = FC, cC = this._listeners.get(IC);
        if (cC)
          for (const yC of cC) {
            try {
              yC.fn(wC)
            } catch (gC) {
              console.error(gC)
            }
            yC.once && cC.delete(yC)
          }
      }
    }
    const mF = CC => null !== CC && "object" === typeof CC && Object.getPrototypeOf(CC) === Object.prototype && Object.values(CC).every((CC => "string" === typeof CC))
  },
  43678: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => Bz,
      i: () => Xz,
      m: () => Tz,
      p: () => dz,
      q: () => Lz
    });
    var IC = zC(43682),
      wC = zC(43694);
    var cC;
    ! function(CC) {
      CC[CC.FrameCount = 1] = "FrameCount", CC[CC.FileSize = 2] = "FileSize", CC[CC.Toc = 4] = "Toc"
    }(cC || (cC = {}));
    var gC = zC(43703),
      yC = zC(43661);
    class kC {
      constructor(CC, FC, zC, IC, wC) {
        this.bytes = CC, this.view = FC, this.offset = zC, this.start = IC, this.end = wC, this.bufferPos = IC - zC
      }
      static tempFromBytes(CC) {
        return new kC(CC, (0, yC.wd)(CC), 0, 0, CC.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(CC) {
        this.bufferPos = CC - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(CC) {
        this.bufferPos += CC
      }
      slice(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - CC;
        if (CC < this.start || CC + FC > this.end) throw new RangeError("Slicing outside of original slice.");
        return new kC(this.bytes, this.view, this.offset, CC, CC + FC)
      }
    }
    const GC = (CC, FC) => {
        if (CC.filePos < CC.start || CC.filePos + FC > CC.end) throw new RangeError(`Tried reading [${CC.filePos}, ${CC.filePos+FC}), but slice is [${CC.start}, ${CC.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      vC = (CC, FC) => {
        GC(CC, FC);
        const zC = CC.bytes.subarray(CC.bufferPos, CC.bufferPos + FC);
        return CC.bufferPos += FC, zC
      };
    var pC, nC;
    ! function(CC) {
      CC[CC.Unsynchronisation = 128] = "Unsynchronisation", CC[CC.ExtendedHeader = 64] = "ExtendedHeader", CC[CC.ExperimentalIndicator = 32] = "ExperimentalIndicator", CC[CC.Footer = 16] = "Footer"
    }(pC || (pC = {})),
    function(CC) {
      CC[CC.ISO_8859_1 = 0] = "ISO_8859_1", CC[CC.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", CC[CC.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", CC[CC.UTF_8 = 3] = "UTF_8"
    }(nC || (nC = {}));
    var MC = zC(43669);
    class NC {
      constructor(CC) {
        this.mutex = new yC.e, this.trackTimestampInfo = new WeakMap, this.output = CC
      }
      onTrackClose(CC) {}
      validateTimestamp(CC, FC, zC) {
        let IC = this.trackTimestampInfo.get(CC);
        if (IC) {
          if (zC && (IC.maxTimestampBeforeLastKeyPacket = IC.maxTimestamp), null !== IC.maxTimestampBeforeLastKeyPacket && FC < IC.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${FC}s, but largest timestamp is ${IC.maxTimestampBeforeLastKeyPacket}s.`);
          IC.maxTimestamp = Math.max(IC.maxTimestamp, FC)
        } else {
          if (!zC) throw new Error("First packet must be a key packet.");
          IC = {
            maxTimestamp: FC,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(CC, IC)
        }
      }
    }
    var iC = zC(43698),
      tC = zC(43690);
    var JC = zC(43717),
      fC = zC(43711);
    class UC {
      constructor(CC) {
        this.writer = CC, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(CC) {
        this.helperView.setUint32(0, CC, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(CC) {
        this.helperView.setUint32(0, Math.floor(CC / 2 ** 32), !1), this.helperView.setUint32(4, CC, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(CC) {
        for (let FC = 0; FC < CC.length; FC++) this.helperView.setUint8(FC % 8, CC.charCodeAt(FC)), FC % 8 === 7 && this.writer.write(this.helper);
        CC.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, CC.length % 8))
      }
      writeBox(CC) {
        if (this.offsets.set(CC, this.writer.getPos()), CC.contents && !CC.children) this.writeBoxHeader(CC, CC.size ?? CC.contents.byteLength + 8), this.writer.write(CC.contents);
        else {
          const FC = this.writer.getPos();
          if (this.writeBoxHeader(CC, 0), CC.contents && this.writer.write(CC.contents), CC.children)
            for (const wC of CC.children) wC && this.writeBox(wC);
          const zC = this.writer.getPos(),
            IC = CC.size ?? zC - FC;
          this.writer.seek(FC), this.writeBoxHeader(CC, IC), this.writer.seek(zC)
        }
      }
      writeBoxHeader(CC, FC) {
        this.writeU32(CC.largeSize ? 1 : FC), this.writeAscii(CC.type), CC.largeSize && this.writeU64(FC)
      }
      measureBoxHeader(CC) {
        return 8 + (CC.largeSize ? 8 : 0)
      }
      patchBox(CC) {
        const FC = this.offsets.get(CC);
        (0, yC.Q)(void 0 !== FC);
        const zC = this.writer.getPos();
        this.writer.seek(FC), this.writeBox(CC), this.writer.seek(zC)
      }
      measureBox(CC) {
        if (CC.contents && !CC.children) {
          return this.measureBoxHeader(CC) + CC.contents.byteLength
        } {
          let FC = this.measureBoxHeader(CC);
          if (CC.contents && (FC += CC.contents.byteLength), CC.children)
            for (const zC of CC.children) zC && (FC += this.measureBox(zC));
          return FC
        }
      }
    }
    const SC = new Uint8Array(8),
      PC = new DataView(SC.buffer),
      WC = CC => [(CC % 256 + 256) % 256],
      VC = CC => (PC.setUint16(0, CC, !1), [SC[0], SC[1]]),
      aC = CC => (PC.setInt16(0, CC, !1), [SC[0], SC[1]]),
      HC = CC => (PC.setUint32(0, CC, !1), [SC[1], SC[2], SC[3]]),
      RC = CC => (PC.setUint32(0, CC, !1), [SC[0], SC[1], SC[2], SC[3]]),
      OC = CC => (PC.setInt32(0, CC, !1), [SC[0], SC[1], SC[2], SC[3]]),
      bC = CC => (PC.setUint32(0, Math.floor(CC / 2 ** 32), !1), PC.setUint32(4, CC, !1), [SC[0], SC[1], SC[2], SC[3], SC[4], SC[5], SC[6], SC[7]]),
      xC = CC => (PC.setInt32(0, Math.floor(CC / 2 ** 32), !1), PC.setUint32(4, CC, !1), [SC[0], SC[1], SC[2], SC[3], SC[4], SC[5], SC[6], SC[7]]),
      ZC = CC => (PC.setInt16(0, 256 * CC, !1), [SC[0], SC[1]]),
      EC = CC => (PC.setInt32(0, 65536 * CC, !1), [SC[0], SC[1], SC[2], SC[3]]),
      QC = CC => (PC.setInt32(0, 2 ** 30 * CC, !1), [SC[0], SC[1], SC[2], SC[3]]),
      DC = (CC, FC) => {
        const zC = [];
        let IC = CC;
        do {
          let CC = 127 & IC;
          IC >>= 7, zC.length > 0 && (CC |= 128), zC.push(CC), void 0 !== FC && FC--
        } while (IC > 0 || FC);
        return zC.reverse()
      },
      uC = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const zC = Array(CC.length).fill(null).map(((FC, zC) => CC.charCodeAt(zC)));
        return FC && zC.push(0), zC
      },
      qC = CC => [EC(CC[0]), EC(CC[1]), QC(CC[2]), EC(CC[3]), EC(CC[4]), QC(CC[5]), EC(CC[6]), EC(CC[7]), QC(CC[8])],
      dC = (CC, FC, zC) => ({
        type: CC,
        contents: FC && new Uint8Array(FC.flat(10)),
        children: zC
      }),
      hC = (CC, FC, zC, IC, wC) => dC(CC, [WC(FC), HC(zC), IC ?? []], wC),
      TC = CC => {
        const FC = 512;
        return CC.isQuickTime ? dC("ftyp", [uC("qt  "), RC(FC), uC("qt  ")]) : CC.fragmented ? CC.cmaf ? dC("ftyp", [uC("iso5"), RC(FC), uC("iso5"), uC("iso6"), uC("mp41"), uC("cmfc"), uC("dash")]) : dC("ftyp", [uC("iso5"), RC(FC), uC("iso5"), uC("iso6"), uC("mp41")]) : dC("ftyp", [uC("isom"), RC(FC), uC("isom"), CC.holdsAvc ? uC("avc1") : [], uC("mp41")])
      },
      BC = () => dC("styp", [uC("iso5"), RC(0), uC("iso5"), uC("iso6"), uC("mp41"), uC("cmfc"), uC("dash")]),
      XC = (CC, FC) => {
        const zC = Math.max(0, CC.minWrittenTimestamp);
        let IC = Math.max(0, CC.maxWrittenEndTimestamp - zC);
        return Number.isFinite(IC) || (IC = 0), hC("sidx", 1, 0, [RC(1), RC(nz), bC(Nz(zC, nz)), bC(0), VC(0), VC(1), RC(2147483647 & FC), RC(Nz(IC, nz)), RC(0)])
      },
      mC = CC => ({
        type: "mdat",
        largeSize: CC
      }),
      LC = CC => dC("moov", void 0, [lC(CC.creationTime, CC.trackDatas), ...CC.trackDatas.map((FC => eC(FC, CC.creationTime))), CC.isFragmented ? EF(CC.trackDatas) : null, sF(CC)]),
      lC = (CC, FC) => {
        const zC = Math.max(0, ...FC.map((CC => Math.max(0, Nz(iz(CC), nz) + Nz(CC.startTimestampOffset ?? 0, nz))))),
          IC = Math.max(0, ...FC.map((CC => CC.track.id))) + 1,
          wC = !(0, yC.bc)(CC) || !(0, yC.bc)(zC),
          cC = wC ? bC : RC;
        return hC("mvhd", +wC, 0, [cC(CC), cC(CC), RC(nz), cC(zC), EC(1), ZC(1), Array(10).fill(0), qC(yC.n), Array(24).fill(0), RC(IC)])
      },
      eC = (CC, FC) => {
        const zC = Mz(CC),
          IC = null !== CC.startTimestampOffset && 0 !== CC.startTimestampOffset;
        return dC("trak", void 0, [sC(CC, FC), IC ? jC(CC) : null, KC(CC, FC), void 0 !== zC.name ? dC("udta", void 0, [dC("name", [...yC.pd.encode(zC.name)])]) : null])
      },
      sC = (CC, FC) => {
        const zC = Math.max(0, Nz(iz(CC), nz) + Nz(CC.startTimestampOffset ?? 0, nz)),
          IC = !(0, yC.bc)(FC) || !(0, yC.bc)(zC),
          wC = IC ? bC : RC;
        let cC;
        if ("video" === CC.type && CC.track.metadata.transformationMatrix) cC = CC.track.metadata.transformationMatrix;
        else if ("video" === CC.type) {
          const {
            rotation: FC,
            flip: zC
          } = CC.track.metadata, IC = (0, yC.wc)((0, yC.Vc)(FC ?? 0), (0, yC._c)(zC ? -1 : 1, 1));
          cC = (0, yC.W)(IC, CC.info.width, CC.info.height)
        } else cC = yC.n;
        let gC = 2;
        !1 !== CC.track.metadata.disposition?.default && (gC |= 1);
        const kC = "video" === CC.type ? 0 : "audio" === CC.type ? 1 : "subtitle" === CC.type ? 2 : (0, yC.N)(CC);
        return hC("tkhd", +IC, gC, [wC(FC), wC(FC), RC(CC.track.id), RC(0), wC(zC), Array(8).fill(0), VC(0), VC(kC), ZC("audio" === CC.type ? 1 : 0), VC(0), qC(cC), EC("video" === CC.type ? CC.info.width : 0), EC("video" === CC.type ? CC.info.height : 0)])
      },
      jC = CC => {
        const FC = CC.startTimestampOffset;
        if ((0, yC.Q)(null !== FC), FC > 0) {
          const zC = Nz(FC, nz),
            IC = Nz(iz(CC), nz),
            wC = !(0, yC.bc)(zC) || !(0, yC.bc)(IC),
            cC = wC ? bC : RC,
            gC = wC ? xC : OC;
          return dC("edts", void 0, [hC("elst", wC ? 1 : 0, 0, [RC(2), cC(zC), gC(-1), EC(1), cC(IC), gC(0), EC(1)])])
        } {
          const zC = Nz(-FC, CC.timescale),
            IC = Math.max(0, Nz(iz(CC), nz) + Nz(FC, nz)),
            wC = !(0, yC.Rb)(zC) || !(0, yC.bc)(IC),
            cC = wC ? bC : RC,
            gC = wC ? xC : OC;
          return dC("edts", void 0, [hC("elst", wC ? 1 : 0, 0, [RC(1), cC(IC), gC(zC), EC(1)])])
        }
      },
      KC = (CC, FC) => dC("mdia", void 0, [YC(CC, FC), oC(!0, rC[CC.type], AC[CC.type]), CF(CC)]),
      YC = (CC, FC) => {
        const zC = Nz(iz(CC), CC.timescale),
          IC = !(0, yC.bc)(FC) || !(0, yC.bc)(zC),
          wC = IC ? bC : RC;
        return hC("mdhd", +IC, 0, [wC(FC), wC(FC), RC(CC.timescale), wC(zC), VC(yz(CC.track.metadata.languageCode ?? yC.G)), VC(0)])
      },
      rC = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      AC = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      oC = function(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return hC("hdlr", 0, 0, [CC ? uC("mhlr") : RC(0), uC(FC), uC(IC), RC(0), RC(0), uC(zC, !0)])
      },
      CF = CC => dC("minf", void 0, [FF[CC.type](), zF(), cF(CC)]),
      FF = {
        video: () => hC("vmhd", 0, 1, [VC(0), VC(0), VC(0), VC(0)]),
        audio: () => hC("smhd", 0, 0, [VC(0), VC(0)]),
        subtitle: () => hC("nmhd", 0, 0)
      },
      zF = () => dC("dinf", void 0, [IF()]),
      IF = () => hC("dref", 0, 0, [RC(1)], [wF()]),
      wF = () => hC("url ", 0, 1),
      cF = CC => {
        const FC = CC.compositionTimeOffsetTable.length > 1 || CC.compositionTimeOffsetTable.some((CC => 0 !== CC.sampleCompositionTimeOffset));
        return dC("stbl", void 0, [gF(CC), aF(CC), FC ? xF(CC) : null, FC ? ZF(CC) : null, RF(CC), OF(CC), bF(CC), HF(CC)])
      },
      gF = CC => {
        let FC;
        if ("video" === CC.type) FC = yF(Fz(CC.track.source._codec, CC.info.decoderConfig.codec), CC);
        else if ("audio" === CC.type) {
          const zC = Iz(CC.track.source._codec, CC.info.decoderConfig.codec, CC.muxer.isQuickTime);
          (0, yC.Q)(zC), FC = nF(zC, CC)
        } else "subtitle" === CC.type && (FC = VF(cz[CC.track.source._codec], CC));
        return (0, yC.Q)(FC), hC("stsd", 0, 0, [RC(1)], [FC])
      },
      yF = (CC, FC) => dC(CC, [Array(6).fill(0), VC(1), VC(0), VC(0), Array(12).fill(0), VC(FC.info.width), VC(FC.info.height), RC(4718592), RC(4718592), RC(0), VC(1), WC(fC.d.length), uC(fC.d), Array(31 - fC.d.length).fill(0), VC(FC.info.hasAlphaChannel ? 32 : 24), aC(65535)], [zz[FC.track.source._codec]?.(FC) ?? null, GF(FC), (0, yC.eb)(FC.info.decoderConfig.colorSpace) ? null : vF(FC), kF(FC)]),
      kF = CC => 0 === CC.avgBitrate && 0 === CC.maxBitrate ? null : dC("btrt", [RC(0), RC(CC.maxBitrate), RC(CC.avgBitrate)]),
      GF = CC => CC.info.pixelAspectRatio.num === CC.info.pixelAspectRatio.den ? null : dC("pasp", [RC(CC.info.pixelAspectRatio.num), RC(CC.info.pixelAspectRatio.den)]),
      vF = CC => {
        const FC = CC.info.decoderConfig.colorSpace;
        return dC("colr", [uC(CC.muxer.isQuickTime ? "nclc" : "nclx"), VC(null != FC?.primaries ? yC.f[FC.primaries] : 2), VC(null != FC?.transfer ? yC.y[FC.transfer] : 2), VC(null != FC?.matrix ? yC.r[FC.matrix] : 2), CC.muxer.isQuickTime ? [] : WC((FC?.fullRange ? 1 : 0) << 7)])
      },
      pF = CC => {
        if (!CC.info.decoderConfig) return null;
        const FC = CC.info.decoderConfig,
          zC = FC.codec.split("."),
          IC = Number(zC[1]),
          wC = Number(zC[2]),
          cC = (Number(zC[3]) << 4) + ((zC[4] ? Number(zC[4]) : 1) << 1) + (zC[8] ? Number(zC[8]) : Number(FC.colorSpace?.fullRange ?? 0)),
          gC = zC[5] ? Number(zC[5]) : FC.colorSpace?.primaries ? yC.f[FC.colorSpace.primaries] : 1,
          kC = zC[6] ? Number(zC[6]) : FC.colorSpace?.transfer ? yC.y[FC.colorSpace.transfer] : 1,
          GC = zC[7] ? Number(zC[7]) : FC.colorSpace?.matrix ? yC.r[FC.colorSpace.matrix] : 1;
        return hC("vpcC", 1, 0, [WC(IC), WC(wC), WC(cC), WC(gC), WC(kC), WC(GC), VC(0)])
      },
      nF = (CC, FC) => {
        let zC, IC = 0,
          cC = 16;
        const gC = wC.n.includes(FC.track.source._codec);
        if (gC) {
          const CC = FC.track.source._codec,
            {
              sampleSize: zC
            } = (0, wC.P)(CC);
          cC = 8 * zC, cC > 16 && (IC = 1)
        }
        if (FC.muxer.isQuickTime && (IC = 1), 0 === IC) zC = [Array(6).fill(0), VC(1), VC(IC), VC(0), RC(0), VC(FC.info.numberOfChannels), VC(cC), VC(0), VC(0), VC(FC.info.sampleRate < 65536 ? FC.info.sampleRate : 0), VC(0)];
        else {
          const CC = gC ? 0 : -2;
          zC = [Array(6).fill(0), VC(1), VC(IC), VC(0), RC(0), VC(FC.info.numberOfChannels), VC(Math.min(cC, 16)), aC(CC), VC(0), VC(FC.info.sampleRate < 65536 ? FC.info.sampleRate : 0), VC(0), gC ? [RC(1), RC(cC / 8), RC(FC.info.numberOfChannels * cC / 8)] : [RC(0), RC(0), RC(0)], RC(2)]
        }
        return dC(CC, zC, [wz(FC.track.source._codec, FC.muxer.isQuickTime)?.(FC) ?? null, kF(FC)])
      },
      MF = CC => {
        let FC;
        switch (CC.track.source._codec) {
          case "aac":
            FC = 64;
            break;
          case "mp3":
            FC = 107;
            break;
          case "vorbis":
            FC = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${CC.track.source._codec}`)
        }
        let zC = [...WC(FC), ...WC(21), ...HC(0), ...RC(CC.maxBitrate), ...RC(CC.avgBitrate)];
        if (CC.info.decoderConfig.description) {
          const FC = (0, yC.yd)(CC.info.decoderConfig.description);
          zC = [...zC, ...WC(5), ...DC(FC.byteLength), ...FC]
        }
        return zC = [...VC(1), ...WC(0), ...WC(4), ...DC(zC.length), ...zC, ...WC(6), ...WC(1), ...WC(2)], zC = [...WC(3), ...DC(zC.length), ...zC], hC("esds", 0, 0, zC)
      },
      NF = CC => dC("wave", void 0, [iF(CC), tF(CC), dC("\0\0\0\0")]),
      iF = CC => dC("frma", [uC(Iz(CC.track.source._codec, CC.info.decoderConfig.codec, CC.muxer.isQuickTime))]),
      tF = CC => {
        const {
          littleEndian: FC
        } = (0, wC.P)(CC.track.source._codec);
        return dC("enda", [VC(+FC)])
      },
      JF = CC => {
        let FC = CC.info.numberOfChannels,
          zC = 3840,
          IC = CC.info.sampleRate,
          wC = 0,
          cC = 0,
          gC = new Uint8Array(0);
        const kC = CC.info.decoderConfig?.description;
        if (kC) {
          (0, yC.Q)(kC.byteLength >= 18);
          const CC = (0, yC.yd)(kC),
            GC = (0, iC.hb)(CC);
          FC = GC.outputChannelCount, zC = GC.preSkip, IC = GC.inputSampleRate, wC = GC.outputGain, cC = GC.channelMappingFamily, GC.channelMappingTable && (gC = GC.channelMappingTable)
        }
        return dC("dOps", [WC(0), WC(FC), VC(zC), RC(IC), aC(wC), WC(cC), ...gC])
      },
      fF = CC => {
        const FC = CC.info.decoderConfig?.description;
        (0, yC.Q)(FC);
        const zC = (0, yC.yd)(FC);
        return hC("dfLa", 0, 0, [...zC.subarray(4)])
      },
      UF = CC => {
        const {
          littleEndian: FC,
          sampleSize: zC
        } = (0, wC.P)(CC.track.source._codec);
        return hC("pcmC", 0, 0, [WC(+FC), WC(8 * zC)])
      },
      SF = CC => {
        (0, yC.Q)(CC.info.primingPacket);
        const FC = (0, iC.$)(CC.info.primingPacket.data);
        if (!FC) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const zC = new Uint8Array(3),
          IC = new tC.d(zC);
        return IC.writeBits(2, FC.fscod), IC.writeBits(5, FC.bsid), IC.writeBits(3, FC.bsmod), IC.writeBits(3, FC.acmod), IC.writeBits(1, FC.lfeon), IC.writeBits(5, FC.bitRateCode), IC.writeBits(5, 0), dC("dac3", [...zC])
      },
      PF = CC => {
        (0, yC.Q)(CC.info.primingPacket);
        const FC = (0, iC.cb)(CC.info.primingPacket.data);
        if (!FC) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let zC = 16;
        for (const gC of FC.substreams) zC += 23, gC.numDepSub > 0 ? zC += 9 : zC += 1;
        const IC = Math.ceil(zC / 8),
          wC = new Uint8Array(IC),
          cC = new tC.d(wC);
        cC.writeBits(13, FC.dataRate), cC.writeBits(3, FC.substreams.length - 1);
        for (const gC of FC.substreams) cC.writeBits(2, gC.fscod), cC.writeBits(5, gC.bsid), cC.writeBits(1, 0), cC.writeBits(1, 0), cC.writeBits(3, gC.bsmod), cC.writeBits(3, gC.acmod), cC.writeBits(1, gC.lfeon), cC.writeBits(3, 0), cC.writeBits(4, gC.numDepSub), gC.numDepSub > 0 ? cC.writeBits(9, gC.chanLoc) : cC.writeBits(1, 0);
        return dC("dec3", [...wC])
      },
      WF = CC => {
        (0, yC.Q)(CC.info.primingPacket);
        const FC = (0, iC.ab)(CC.info.primingPacket.data);
        if (!FC) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return dC("ddts", [...(0, iC.q)(FC)])
      },
      VF = (CC, FC) => dC(CC, [Array(6).fill(0), VC(1)], [gz[FC.track.source._codec](FC), kF(FC)]),
      aF = CC => hC("stts", 0, 0, [RC(CC.timeToSampleTable.length), CC.timeToSampleTable.map((CC => [RC(CC.sampleCount), RC(CC.sampleDelta)]))]),
      HF = CC => {
        if (CC.samples.every((CC => "key" === CC.type))) return null;
        const FC = [...CC.samples.entries()].filter((CC => {
          let [, FC] = CC;
          return "key" === FC.type
        }));
        return hC("stss", 0, 0, [RC(FC.length), FC.map((CC => {
          let [FC] = CC;
          return RC(FC + 1)
        }))])
      },
      RF = CC => hC("stsc", 0, 0, [RC(CC.compactlyCodedChunkTable.length), CC.compactlyCodedChunkTable.map((CC => [RC(CC.firstChunk), RC(CC.samplesPerChunk), RC(1)]))]),
      OF = CC => {
        if ("audio" === CC.type && CC.info.requiresPcmTransformation) {
          const {
            sampleSize: FC
          } = (0, wC.P)(CC.track.source._codec);
          return hC("stsz", 0, 0, [RC(FC * CC.info.numberOfChannels), RC(CC.samples.reduce(((FC, zC) => FC + Nz(zC.duration, CC.timescale)), 0))])
        }
        return hC("stsz", 0, 0, [RC(0), RC(CC.samples.length), CC.samples.map((CC => RC(CC.size)))])
      },
      bF = CC => CC.finalizedChunks.length > 0 && (0, yC.pc)(CC.finalizedChunks).offset >= 2 ** 32 ? hC("co64", 0, 0, [RC(CC.finalizedChunks.length), CC.finalizedChunks.map((CC => bC(CC.offset)))]) : hC("stco", 0, 0, [RC(CC.finalizedChunks.length), CC.finalizedChunks.map((CC => RC(CC.offset)))]),
      xF = CC => hC("ctts", 1, 0, [RC(CC.compositionTimeOffsetTable.length), CC.compositionTimeOffsetTable.map((CC => [RC(CC.sampleCount), OC(CC.sampleCompositionTimeOffset)]))]),
      ZF = CC => {
        let FC = 1 / 0,
          zC = -1 / 0,
          IC = 1 / 0,
          wC = -1 / 0;
        (0, yC.Q)(CC.compositionTimeOffsetTable.length > 0), (0, yC.Q)(CC.samples.length > 0);
        for (let gC = 0; gC < CC.compositionTimeOffsetTable.length; gC++) {
          const IC = CC.compositionTimeOffsetTable[gC];
          FC = Math.min(FC, IC.sampleCompositionTimeOffset), zC = Math.max(zC, IC.sampleCompositionTimeOffset)
        }
        for (let gC = 0; gC < CC.samples.length; gC++) {
          const FC = CC.samples[gC];
          IC = Math.min(IC, Nz(FC.timestamp, CC.timescale)), wC = Math.max(wC, Nz(FC.timestamp + FC.duration, CC.timescale))
        }
        const cC = Math.max(-FC, 0);
        return wC >= 2 ** 31 ? null : hC("cslg", 0, 0, [OC(cC), OC(FC), OC(zC), OC(IC), OC(wC)])
      },
      EF = CC => dC("mvex", void 0, CC.map(QF)),
      QF = CC => hC("trex", 0, 0, [RC(CC.track.id), RC(1), RC(0), RC(0), RC(0)]),
      DF = (CC, FC) => dC("moof", void 0, [uF(CC), ...FC.map(dF)]),
      uF = CC => hC("mfhd", 0, 0, [RC(CC)]),
      qF = CC => {
        let FC = 0,
          zC = 0;
        const IC = "delta" === CC.type;
        return zC |= +IC, FC |= IC ? 1 : 2, FC << 24 | zC << 16
      },
      dF = CC => dC("traf", void 0, [hF(CC), TF(CC), BF(CC)]),
      hF = CC => {
        (0, yC.Q)(CC.currentChunk);
        let FC = 0;
        FC |= 8, FC |= 16, FC |= 32, FC |= 131072;
        const zC = CC.currentChunk.samples[1] ?? CC.currentChunk.samples[0],
          IC = {
            duration: zC.timescaleUnitsToNextSample,
            size: zC.size,
            flags: qF(zC)
          };
        return hC("tfhd", 0, 131128, [RC(CC.track.id), RC(IC.duration), RC(IC.size), RC(IC.flags)])
      },
      TF = CC => ((0, yC.Q)(CC.currentChunk), hC("tfdt", 1, 0, [bC(Nz(CC.currentChunk.startTimestamp, CC.timescale))])),
      BF = CC => {
        (0, yC.Q)(CC.currentChunk);
        const FC = CC.currentChunk.samples.map((CC => CC.timescaleUnitsToNextSample)),
          zC = CC.currentChunk.samples.map((CC => CC.size)),
          IC = CC.currentChunk.samples.map(qF),
          wC = CC.currentChunk.samples.map((FC => Nz(FC.timestamp - FC.decodeTimestamp, CC.timescale))),
          cC = new Set(FC),
          gC = new Set(zC),
          kC = new Set(IC),
          GC = new Set(wC),
          vC = 2 === kC.size && IC[0] !== IC[1],
          pC = cC.size > 1,
          nC = gC.size > 1,
          MC = !vC && kC.size > 1,
          NC = GC.size > 1 || [...GC].some((CC => 0 !== CC));
        let iC = 0;
        return iC |= 1, iC |= 4 * +vC, iC |= 256 * +pC, iC |= 512 * +nC, iC |= 1024 * +MC, iC |= 2048 * +NC, hC("trun", 1, iC, [RC(CC.currentChunk.samples.length), RC(CC.currentChunk.offset - CC.currentChunk.moofOffset || 0), vC ? RC(IC[0]) : [], CC.currentChunk.samples.map(((CC, cC) => [pC ? RC(FC[cC]) : [], nC ? RC(zC[cC]) : [], MC ? RC(IC[cC]) : [], NC ? OC(wC[cC]) : []]))])
      },
      XF = CC => hC("tfra", 1, 0, [RC(CC.track.id), RC(63), RC(CC.finalizedChunks.length), CC.finalizedChunks.map((FC => [bC(Nz(FC.samples[0].timestamp, CC.timescale)), bC(FC.moofOffset), RC(FC.trafIndex + 1), RC(1), RC(1)]))]),
      mF = () => hC("mfro", 0, 0, [RC(0)]),
      LF = () => dC("vtte"),
      lF = (CC, FC, zC, IC, wC) => dC("vttc", void 0, [null !== wC ? dC("vsid", [OC(wC)]) : null, null !== zC ? dC("iden", [...yC.pd.encode(zC)]) : null, null !== FC ? dC("ctim", [...yC.pd.encode((0, JC.f)(FC))]) : null, null !== IC ? dC("sttg", [...yC.pd.encode(IC)]) : null, dC("payl", [...yC.pd.encode(CC)])]),
      eF = CC => dC("vtta", [...yC.pd.encode(CC)]),
      sF = CC => {
        const FC = [],
          zC = CC.format._options.metadataFormat ?? "auto",
          IC = CC.output._metadataTags;
        if ("mdir" === zC || "auto" === zC && !CC.isQuickTime) {
          const CC = AF(IC);
          CC && FC.push(CC)
        } else if ("mdta" === zC) {
          const CC = oF(IC);
          CC && FC.push(CC)
        } else("udta" === zC || "auto" === zC && CC.isQuickTime) && jF(FC, CC.output._metadataTags);
        return 0 === FC.length ? null : dC("udta", void 0, FC)
      },
      jF = (CC, FC) => {
        for (const {
            key: zC,
            value: IC
          }
          of(0, yC.mc)(FC)) switch (zC) {
          case "title":
            CC.push(KF("\xa9nam", IC));
            break;
          case "description":
            CC.push(KF("\xa9des", IC));
            break;
          case "artist":
            CC.push(KF("\xa9ART", IC));
            break;
          case "album":
            CC.push(KF("\xa9alb", IC));
            break;
          case "albumArtist":
            CC.push(KF("albr", IC));
            break;
          case "genre":
            CC.push(KF("\xa9gen", IC));
            break;
          case "date":
            CC.push(KF("\xa9day", IC.toISOString().slice(0, 10)));
            break;
          case "comment":
            CC.push(KF("\xa9cmt", IC));
            break;
          case "lyrics":
            CC.push(KF("\xa9lyr", IC));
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
            (0, yC.N)(zC)
        }
        if (FC.raw)
          for (const zC in FC.raw) {
            const IC = FC.raw[zC];
            null == IC || 4 !== zC.length || CC.some((CC => CC.type === zC)) || ("string" === typeof IC ? CC.push(KF(zC, IC)) : IC instanceof Uint8Array && CC.push(dC(zC, Array.from(IC))))
          }
      },
      KF = (CC, FC) => {
        const zC = yC.pd.encode(FC);
        return dC(CC, [VC(zC.length), VC(yz("und")), Array.from(zC)])
      },
      YF = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      rF = (CC, FC) => {
        const zC = [];
        for (const {
            key: IC,
            value: wC
          }
          of(0, yC.mc)(CC)) switch (IC) {
          case "title":
            zC.push({
              key: FC ? "title" : "\xa9nam",
              value: Cz(wC)
            });
            break;
          case "description":
            zC.push({
              key: FC ? "description" : "\xa9des",
              value: Cz(wC)
            });
            break;
          case "artist":
            zC.push({
              key: FC ? "artist" : "\xa9ART",
              value: Cz(wC)
            });
            break;
          case "album":
            zC.push({
              key: FC ? "album" : "\xa9alb",
              value: Cz(wC)
            });
            break;
          case "albumArtist":
            zC.push({
              key: FC ? "album_artist" : "aART",
              value: Cz(wC)
            });
            break;
          case "comment":
            zC.push({
              key: FC ? "comment" : "\xa9cmt",
              value: Cz(wC)
            });
            break;
          case "genre":
            zC.push({
              key: FC ? "genre" : "\xa9gen",
              value: Cz(wC)
            });
            break;
          case "beatsPerMinute":
            FC || zC.push({
              key: "tmpo",
              value: dC("data", [RC(21), RC(0), VC(wC)])
            });
            break;
          case "lyrics":
            zC.push({
              key: FC ? "lyrics" : "\xa9lyr",
              value: Cz(wC)
            });
            break;
          case "date":
            zC.push({
              key: FC ? "date" : "\xa9day",
              value: Cz(wC.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const CC of wC) "coverFront" === CC.kind && zC.push({
              key: "covr",
              value: dC("data", [RC(YF[CC.mimeType] ?? 0), RC(0), Array.from(CC.data)])
            });
            break;
          case "trackNumber":
            if (FC) {
              const FC = void 0 !== CC.tracksTotal ? `${wC}/${CC.tracksTotal}` : wC.toString();
              zC.push({
                key: "track",
                value: Cz(FC)
              })
            } else zC.push({
              key: "trkn",
              value: dC("data", [RC(0), RC(0), VC(0), VC(wC), VC(CC.tracksTotal ?? 0), VC(0)])
            });
            break;
          case "discNumber":
            FC || zC.push({
              key: "disc",
              value: dC("data", [RC(0), RC(0), VC(0), VC(wC), VC(CC.discsTotal ?? 0), VC(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, yC.N)(IC)
        }
        if (CC.raw)
          for (const IC in CC.raw) {
            const wC = CC.raw[IC];
            null == wC || !FC && 4 !== IC.length || zC.some((CC => CC.key === IC)) || ("string" === typeof wC ? zC.push({
              key: IC,
              value: Cz(wC)
            }) : wC instanceof Uint8Array ? zC.push({
              key: IC,
              value: dC("data", [RC(0), RC(0), Array.from(wC)])
            }) : wC instanceof MC.i && zC.push({
              key: IC,
              value: dC("data", [RC(YF[wC.mimeType] ?? 0), RC(0), Array.from(wC.data)])
            }))
          }
        return zC
      },
      AF = CC => {
        const FC = rF(CC, !1);
        return 0 === FC.length ? null : hC("meta", 0, 0, void 0, [oC(!1, "mdir", "", "appl"), dC("ilst", void 0, FC.map((CC => dC(CC.key, void 0, [CC.value]))))])
      },
      oF = CC => {
        const FC = rF(CC, !0);
        return 0 === FC.length ? null : dC("meta", void 0, [oC(!1, "mdta", ""), hC("keys", 0, 0, [RC(FC.length)], FC.map((CC => dC("mdta", [...yC.pd.encode(CC.key)])))), dC("ilst", void 0, FC.map(((CC, FC) => {
          const zC = String.fromCharCode(...RC(FC + 1));
          return dC(zC, void 0, [CC.value])
        })))])
      },
      Cz = CC => dC("data", [RC(1), RC(0), ...yC.pd.encode(CC)]),
      Fz = (CC, FC) => {
        switch (CC) {
          case "avc":
            return FC.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return FC
        }
      },
      zz = {
        avc: CC => CC.info.decoderConfig && dC("avcC", [...(0, yC.yd)(CC.info.decoderConfig.description)]),
        hevc: CC => CC.info.decoderConfig && dC("hvcC", [...(0, yC.yd)(CC.info.decoderConfig.description)]),
        vp8: pF,
        vp9: pF,
        av1: CC => dC("av1C", (0, wC.C)(CC.info.decoderConfig.codec)),
        prores: null
      },
      Iz = (CC, FC, zC) => {
        switch (CC) {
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
            return FC
        }
        if (zC) switch (CC) {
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
        } else switch (CC) {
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
      wz = (CC, FC) => {
        switch (CC) {
          case "aac":
          case "mp3":
          case "vorbis":
            return MF;
          case "opus":
            return JF;
          case "flac":
            return fF;
          case "ac3":
            return SF;
          case "eac3":
            return PF;
          case "dts":
            return WF
        }
        if (FC) switch (CC) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return NF
        } else switch (CC) {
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
            return UF
        }
        return null
      },
      cz = {
        webvtt: "wvtt"
      },
      gz = {
        webvtt: CC => dC("vttC", [...yC.pd.encode(CC.info.config.description)])
      },
      yz = CC => {
        (0, yC.Q)(3 === CC.length);
        let FC = 0;
        for (let zC = 0; zC < 3; zC++) FC <<= 5, FC += CC.charCodeAt(zC) - 96;
        return FC
      };
    var kz = zC(43720),
      Gz = zC(43723);
    const vz = CC => {
        const FC = CC.filePos,
          zC = vC(CC, 9),
          IC = new tC.d(zC);
        if (4095 !== IC.readBits(12)) return null;
        IC.skipBits(1);
        if (0 !== IC.readBits(2)) return null;
        const wC = IC.readBits(1),
          cC = IC.readBits(2) + 1,
          gC = IC.readBits(4);
        if (15 === gC) return null;
        IC.skipBits(1);
        const yC = IC.readBits(3);
        if (0 === yC) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        IC.skipBits(1), IC.skipBits(1), IC.skipBits(1), IC.skipBits(1);
        const kC = IC.readBits(13);
        IC.skipBits(11);
        const GC = IC.readBits(2) + 1;
        if (1 !== GC) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let pC = null;
        return 1 === wC ? CC.filePos -= 2 : pC = IC.readBits(16), {
          objectType: cC,
          samplingFrequencyIndex: gC,
          channelConfiguration: yC,
          frameLength: kC,
          numberOfAacFrames: GC,
          crcCheck: pC,
          startPos: FC
        }
      },
      pz = CC => {
        let FC = (CC.hasVideo ? "video/" : CC.hasAudio ? "audio/" : "application/") + (CC.isQuickTime ? "quicktime" : "mp4");
        if (CC.codecStrings.length > 0) {
          FC += `; codecs="${[...new Set(CC.codecStrings)].join(", ")}"`
        }
        return FC
      },
      nz = 57600,
      Mz = CC => {
        const FC = {},
          zC = CC.track;
        return void 0 !== zC.metadata.name && (FC.name = zC.metadata.name), FC
      },
      Nz = function(CC, FC) {
        const zC = CC * FC;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(zC) : zC
      },
      iz = CC => {
        if (0 === CC.samples.length) return 0;
        let FC = 1 / 0,
          zC = -1 / 0;
        for (let IC = 0; IC < CC.samples.length; IC++) {
          const wC = CC.samples[IC];
          wC.timestamp < FC && (FC = wC.timestamp), wC.timestamp + wC.duration > zC && (zC = wC.timestamp + wC.duration)
        }
        return FC === 1 / 0 ? 0 : zC - FC
      };
    class tz extends NC {
      constructor(CC, FC) {
        super(CC), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Gz.d, this.auxWriter = new kz.e(this.auxTarget, !1), this.auxBoxWriter = new UC(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, yC.Kc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = FC, this.formatOptions = {
          ...FC._options
        }, this.isQuickTime = FC instanceof Xz, this.isCmaf = FC instanceof Bz, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (FC instanceof Bz ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const CC = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((CC => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : CC instanceof Gz.d)), this.boxWriter = new UC(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Gz.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const CC = await this.output._getInitTarget(),
            FC = new kz.e(CC, !0);
          FC.start(), this.initWriter = FC, this.initBoxWriter = new UC(FC)
        }
        const FC = this.output.tracks.some((CC => CC.isVideoTrack() && "avc" === CC.source._codec));
        {
          const CC = this.initBoxWriter ?? this.boxWriter;
          if ((0, yC.Q)(CC), this.formatOptions.onFtyp && CC.writer.startTrackingWrites(), CC.writeBox(TC({
              isQuickTime: this.isQuickTime,
              holdsAvc: FC,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: FC,
              start: zC
            } = CC.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(FC, zC)
          }
          this.ftypSize = CC.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const zC of this.output.tracks)
            if (void 0 === zC.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, yC.Q)(this.writer), (0, yC.Q)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = mC(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const zC of this.output.tracks) zC.isVideoTrack() && zC.metadata.decoderConfig ? this.getVideoTrackData(zC, zC.metadata.primingPacket ?? null, {
          decoderConfig: zC.metadata.decoderConfig
        }) : zC.isAudioTrack() && zC.metadata.decoderConfig && this.getAudioTrackData(zC, zC.metadata.primingPacket ?? null, {
          decoderConfig: zC.metadata.decoderConfig
        });
        CC()
      }
      allTracksAreKnown() {
        for (const CC of this.output.tracks)
          if (!CC.source._closed && !this.trackDatas.some((FC => FC.track === CC))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const CC = this.trackDatas.map((CC => {
          if ("video" === CC.type) return CC.info.decoderConfig.codec;
          if ("audio" === CC.type) return CC.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [CC.track.source._codec]
        }));
        return pz({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((CC => "video" === CC.type)),
          hasAudio: this.trackDatas.some((CC => "audio" === CC.type)),
          codecStrings: CC
        })
      }
      getVideoTrackData(CC, FC, zC) {
        const IC = this.trackDatas.find((FC => FC.track === CC));
        if (IC) return IC;
        (0, wC.V)(zC, CC.source._codec), (0, yC.Q)(zC), (0, yC.Q)(zC.decoderConfig);
        const cC = {
          ...zC.decoderConfig
        };
        (0, yC.Q)(void 0 !== cC.codedWidth), (0, yC.Q)(void 0 !== cC.codedHeight);
        let gC = !1;
        if ("avc" !== CC.source._codec || cC.description) {
          if ("hevc" === CC.source._codec && !cC.description) {
            if (!FC) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const CC = (0, iC.K)(FC.data);
            if (!CC) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            cC.description = (0, iC.nb)(CC), gC = !0
          }
        } else {
          if (!FC) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const CC = (0, iC.D)(FC.data);
          if (!CC) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          cC.description = (0, iC.jb)(CC), gC = !0
        }
        const kC = (0, yC.ib)(1 / (CC.metadata.frameRate ?? nz), 1e6).den,
          GC = cC.displayAspectWidth,
          vC = cC.displayAspectHeight,
          pC = void 0 === GC || void 0 === vC ? {
            num: 1,
            den: 1
          } : (0, yC.ld)({
            num: GC * cC.codedHeight,
            den: vC * cC.codedWidth
          }),
          nC = "ap4h" === cC.codec || "ap4x" === cC.codec,
          MC = {
            muxer: this,
            track: CC,
            type: "video",
            info: {
              width: cC.codedWidth,
              height: cC.codedHeight,
              pixelAspectRatio: pC,
              decoderConfig: cC,
              requiresAnnexBTransformation: gC,
              hasAlphaChannel: nC
            },
            timescale: kC,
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
            avgBitrate: CC.source._nominalBitrate ?? CC.metadata.averageBitrate ?? 0,
            maxBitrate: CC.source._nominalBitrate ?? CC.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(MC), this.trackDatas.sort(((CC, FC) => CC.track.id - FC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), MC
      }
      getAudioTrackData(CC, FC, zC) {
        const cC = this.trackDatas.find((FC => FC.track === CC));
        if (cC) return cC;
        (0, wC.Q)(zC, CC.source._codec), (0, yC.Q)(zC), (0, yC.Q)(zC.decoderConfig);
        const gC = {
          ...zC.decoderConfig
        };
        let GC = !1;
        if ("aac" === CC.source._codec && !gC.description) {
          if (!FC) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const CC = vz(kC.tempFromBytes(FC.data));
          if (!CC) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const zC = IC.f[CC.samplingFrequencyIndex],
            wC = IC.c[CC.channelConfiguration];
          if (void 0 === zC || void 0 === wC) throw new Error("Invalid ADTS frame header.");
          gC.description = (0, IC.i)({
            objectType: CC.objectType,
            outputSampleRate: zC,
            outputNumberOfChannels: wC
          }), GC = !0
        }
        if (!FC) {
          if ("ac3" === CC.source._codec || "eac3" === CC.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === CC.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const vC = {
          muxer: this,
          track: CC,
          type: "audio",
          info: {
            numberOfChannels: zC.decoderConfig.numberOfChannels,
            sampleRate: zC.decoderConfig.sampleRate,
            decoderConfig: gC,
            requiresPcmTransformation: !this.isFragmented && wC.n.includes(CC.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: GC,
            primingPacket: FC
          },
          timescale: gC.sampleRate,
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
          avgBitrate: CC.source._nominalBitrate ?? CC.metadata.averageBitrate ?? 0,
          maxBitrate: CC.source._nominalBitrate ?? CC.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(vC), this.trackDatas.sort(((CC, FC) => CC.track.id - FC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), vC
      }
      getSubtitleTrackData(CC, FC) {
        const zC = this.trackDatas.find((FC => FC.track === CC));
        if (zC) return zC;
        (0, wC.R)(FC), (0, yC.Q)(FC), (0, yC.Q)(FC.config);
        const IC = {
          muxer: this,
          track: CC,
          type: "subtitle",
          info: {
            config: FC.config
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
          avgBitrate: CC.source._nominalBitrate ?? CC.metadata.averageBitrate ?? 0,
          maxBitrate: CC.source._nominalBitrate ?? CC.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(IC), this.trackDatas.sort(((CC, FC) => CC.track.id - FC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), IC
      }
      async addEncodedVideoPacket(CC, FC, zC) {
        const IC = await this.mutex.acquire();
        try {
          const IC = this.getVideoTrackData(CC, FC, zC);
          let wC = FC.data;
          if (IC.info.requiresAnnexBTransformation) {
            const CC = [...(0, iC.U)(wC)].map((CC => wC.subarray(CC.offset, CC.offset + CC.length)));
            if (0 === CC.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            wC = (0, iC.t)(CC, 4)
          }
          this.validateTimestamp(IC.track, FC.timestamp, "key" === FC.type);
          const cC = this.createSampleForTrack(IC, wC, FC.timestamp, FC.duration, FC.type);
          await this.registerSample(IC, cC)
        } finally {
          IC()
        }
      }
      async addEncodedAudioPacket(CC, FC, zC) {
        const IC = await this.mutex.acquire();
        try {
          const IC = this.getAudioTrackData(CC, FC, zC);
          let cC = FC.data;
          if (IC.info.requiresAdtsStripping) {
            const CC = vz(kC.tempFromBytes(cC));
            if (!CC) throw new Error("Expected ADTS frame, didn't get one.");
            const FC = null === CC.crcCheck ? 7 : 9;
            cC = cC.subarray(FC)
          }
          this.validateTimestamp(IC.track, FC.timestamp, "key" === FC.type);
          let gC = FC.timestamp,
            yC = FC.duration;
          if (IC.info.requiresPcmTransformation) {
            const CC = (0, wC.P)(IC.info.decoderConfig.codec).sampleSize * IC.info.numberOfChannels;
            if (yC = cC.byteLength / CC / IC.info.sampleRate, null !== IC.info.expectedNextPcmPacketTimestamp) {
              const CC = gC - IC.info.expectedNextPcmPacketTimestamp;
              if (CC < .01) gC = IC.info.expectedNextPcmPacketTimestamp;
              else {
                const FC = await this.padWithSilence(IC, IC.info.expectedNextPcmPacketTimestamp, CC);
                gC = IC.info.expectedNextPcmPacketTimestamp + FC
              }
            }
            IC.info.expectedNextPcmPacketTimestamp = gC + yC
          }
          const GC = this.createSampleForTrack(IC, cC, gC, yC, FC.type);
          await this.registerSample(IC, GC)
        } finally {
          IC()
        }
      }
      async padWithSilence(CC, FC, zC) {
        const IC = Nz(zC, CC.timescale);
        if (zC = IC / CC.timescale, IC > 0) {
          const {
            sampleSize: cC,
            silentValue: gC
          } = (0, wC.P)(CC.info.decoderConfig.codec), yC = IC * CC.info.numberOfChannels, kC = new Uint8Array(cC * yC).fill(gC), GC = this.createSampleForTrack(CC, new Uint8Array(kC.buffer), FC, zC, "key");
          await this.registerSample(CC, GC)
        }
        return zC
      }
      async addSubtitleCue(CC, FC, zC) {
        const IC = await this.mutex.acquire();
        try {
          const IC = this.getSubtitleTrackData(CC, zC);
          this.validateTimestamp(IC.track, FC.timestamp, !0), "webvtt" === CC.source._codec && (IC.cueQueue.push(FC), await this.processWebVTTCues(IC, FC.timestamp))
        } finally {
          IC()
        }
      }
      async processWebVTTCues(CC, FC) {
        for (; CC.cueQueue.length > 0;) {
          CC.lastCueEndTimestamp ??= Math.min(0, CC.cueQueue[0].timestamp);
          const zC = new Set([]);
          for (const GC of CC.cueQueue)(0, yC.Q)(GC.timestamp <= FC), (0, yC.Q)(CC.lastCueEndTimestamp <= GC.timestamp + GC.duration), zC.add(Math.max(GC.timestamp, CC.lastCueEndTimestamp)), zC.add(GC.timestamp + GC.duration);
          const IC = [...zC].sort(((CC, FC) => CC - FC)),
            wC = IC[0],
            cC = IC[1] ?? wC;
          if (FC < cC) break;
          if (CC.lastCueEndTimestamp < wC) {
            this.auxWriter.seek(0);
            const FC = LF();
            this.auxBoxWriter.writeBox(FC);
            const zC = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              IC = this.createSampleForTrack(CC, zC, CC.lastCueEndTimestamp, wC - CC.lastCueEndTimestamp, "key");
            await this.registerSample(CC, IC), CC.lastCueEndTimestamp = wC
          }
          this.auxWriter.seek(0);
          for (let FC = 0; FC < CC.cueQueue.length; FC++) {
            const zC = CC.cueQueue[FC];
            if (zC.timestamp >= cC) break;
            JC.i.lastIndex = 0;
            const IC = JC.i.test(zC.text),
              gC = zC.timestamp + zC.duration;
            let yC = CC.cueToSourceId.get(zC);
            if (void 0 === yC && cC < gC && (yC = CC.nextSourceId++, CC.cueToSourceId.set(zC, yC)), zC.notes) {
              const CC = eF(zC.notes);
              this.auxBoxWriter.writeBox(CC)
            }
            const kC = lF(zC.text, IC ? wC : null, zC.identifier ?? null, zC.settings ?? null, yC ?? null);
            this.auxBoxWriter.writeBox(kC), gC === cC && CC.cueQueue.splice(FC--, 1)
          }
          const gC = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            kC = this.createSampleForTrack(CC, gC, wC, cC - wC, "key");
          await this.registerSample(CC, kC), CC.lastCueEndTimestamp = cC
        }
      }
      createSampleForTrack(CC, FC, zC, IC, wC) {
        return {
          timestamp: zC,
          decodeTimestamp: zC,
          duration: IC,
          data: FC,
          size: FC.byteLength,
          type: wC,
          timescaleUnitsToNextSample: Nz(IC, CC.timescale)
        }
      }
      processTimestamps(CC, FC) {
        if (0 === CC.timestampProcessingQueue.length) return;
        if ("audio" === CC.type && CC.info.requiresPcmTransformation) {
          (0, yC.Q)(!this.isFragmented), CC.startTimestampOffset ??= CC.timestampProcessingQueue[0].timestamp;
          let FC = 0;
          for (let zC = 0; zC < CC.timestampProcessingQueue.length; zC++) {
            const IC = CC.timestampProcessingQueue[zC];
            FC += Nz(IC.duration, CC.timescale)
          }
          if (0 === CC.timeToSampleTable.length) CC.timeToSampleTable.push({
            sampleCount: FC,
            sampleDelta: 1
          });
          else {
            (0, yC.pc)(CC.timeToSampleTable).sampleCount += FC
          }
          return void(CC.timestampProcessingQueue.length = 0)
        }
        const zC = CC.timestampProcessingQueue.map((CC => CC.timestamp)).sort(((CC, FC) => CC - FC));
        this.isFragmented ? CC.startTimestampOffset ??= Math.min(zC[0], 0) : CC.startTimestampOffset ??= zC[0];
        for (let IC = 0; IC < CC.timestampProcessingQueue.length; IC++) {
          const FC = CC.timestampProcessingQueue[IC];
          FC.decodeTimestamp = zC[IC];
          const wC = Nz(FC.timestamp - FC.decodeTimestamp, CC.timescale),
            cC = Nz(FC.duration, CC.timescale);
          if (null !== CC.lastTimescaleUnits) {
            (0, yC.Q)(CC.lastSample);
            const zC = Nz(FC.decodeTimestamp, CC.timescale, !1),
              IC = Math.round(zC - CC.lastTimescaleUnits);
            if ((0, yC.Q)(IC >= 0), CC.lastTimescaleUnits += IC, CC.lastSample.timescaleUnitsToNextSample = IC, !this.isFragmented) {
              let FC = (0, yC.pc)(CC.timeToSampleTable);
              if ((0, yC.Q)(FC), 1 === FC.sampleCount) {
                FC.sampleDelta = IC;
                const zC = CC.timeToSampleTable[CC.timeToSampleTable.length - 2];
                zC && zC.sampleDelta === IC && (zC.sampleCount++, CC.timeToSampleTable.pop(), FC = zC)
              } else FC.sampleDelta !== IC && (FC.sampleCount--, CC.timeToSampleTable.push(FC = {
                sampleCount: 1,
                sampleDelta: IC
              }));
              FC.sampleDelta === cC ? FC.sampleCount++ : CC.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: cC
              });
              const zC = (0, yC.pc)(CC.compositionTimeOffsetTable);
              (0, yC.Q)(zC), zC.sampleCompositionTimeOffset === wC ? zC.sampleCount++ : CC.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: wC
              })
            }
          } else CC.lastTimescaleUnits = Nz(FC.decodeTimestamp, CC.timescale, !1), this.isFragmented || (CC.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: cC
          }), CC.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: wC
          }));
          CC.lastSample = FC
        }
        if (CC.timestampProcessingQueue.length = 0, (0, yC.Q)(CC.lastSample), (0, yC.Q)(null !== CC.lastTimescaleUnits), void 0 !== FC && 0 === CC.lastSample.timescaleUnitsToNextSample) {
          (0, yC.Q)("key" === FC.type);
          const zC = Nz(FC.timestamp, CC.timescale, !1),
            IC = Math.round(zC - CC.lastTimescaleUnits);
          CC.lastSample.timescaleUnitsToNextSample = IC
        }
      }
      async registerSample(CC, FC) {
        "key" === FC.type && this.processTimestamps(CC, FC), CC.timestampProcessingQueue.push(FC), this.isFragmented ? (CC.sampleQueue.push(FC), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(CC, FC) : await this.addSampleToTrack(CC, FC)
      }
      async addSampleToTrack(CC, FC) {
        if (!this.isFragmented && (CC.samples.push(FC), "reserve" === this.fastStart)) {
          const FC = CC.track.metadata.maximumPacketCount;
          if ((0, yC.Q)(void 0 !== FC), CC.samples.length > FC) throw new Error(`Track #${CC.track.id} has already reached the maximum packet count (${FC}). Either add less packets or increase the maximum packet count.`)
        }
        let zC = !1;
        if (CC.currentChunk) {
          CC.currentChunk.startTimestamp = Math.min(CC.currentChunk.startTimestamp, FC.timestamp);
          const IC = FC.timestamp - CC.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const wC = this.trackDatas.every((zC => {
              if (CC === zC) return "key" === FC.type;
              const IC = zC.sampleQueue[0];
              return IC ? "key" === IC.type : zC.closed
            }));
            IC >= this.minimumFragmentDuration && wC && FC.timestamp > this.maxWrittenTimestamp && (zC = !0, await this.finalizeFragment())
          } else zC = IC >= .5
        } else zC = !0;
        zC && (CC.currentChunk && await this.finalizeCurrentChunk(CC), CC.currentChunk = {
          startTimestamp: FC.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, yC.Q)(CC.currentChunk), CC.currentChunk.samples.push(FC), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, FC.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, FC.timestamp + FC.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, FC.timestamp))
      }
      async finalizeCurrentChunk(CC) {
        if ((0, yC.Q)(!this.isFragmented), (0, yC.Q)(this.writer), !CC.currentChunk) return;
        CC.finalizedChunks.push(CC.currentChunk), this.finalizedChunks.push(CC.currentChunk);
        let FC = CC.currentChunk.samples.length;
        if ("audio" === CC.type && CC.info.requiresPcmTransformation && (FC = CC.currentChunk.samples.reduce(((FC, zC) => FC + Nz(zC.duration, CC.timescale)), 0)), 0 !== CC.compactlyCodedChunkTable.length && (0, yC.pc)(CC.compactlyCodedChunkTable).samplesPerChunk === FC || CC.compactlyCodedChunkTable.push({
            firstChunk: CC.finalizedChunks.length,
            samplesPerChunk: FC
          }), "in-memory" !== this.fastStart) {
          CC.currentChunk.offset = this.writer.getPos();
          for (const FC of CC.currentChunk.samples)(0, yC.Q)(FC.data), this.writer.write(FC.data), FC.data = null;
          await this.writer.flush()
        } else CC.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, yC.Q)(this.isFragmented), CC || this.allTracksAreKnown()) CC: for (;;) {
          let FC = null,
            zC = 1 / 0;
          for (const wC of this.trackDatas) {
            if (!CC && 0 === wC.sampleQueue.length && !wC.closed) break CC;
            wC.sampleQueue.length > 0 && wC.sampleQueue[0].timestamp < zC && (FC = wC, zC = wC.sampleQueue[0].timestamp)
          }
          if (!FC) break;
          const IC = FC.sampleQueue.shift();
          await this.addSampleToTrack(FC, IC)
        }
      }
      async finalizeFragment() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, yC.Q)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const CC = this.initBoxWriter ?? this.boxWriter;
          (0, yC.Q)(CC), this.formatOptions.onMoov && CC.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const FC = LC(this);
          if (CC.writeBox(FC), this.formatOptions.onMoov) {
            const {
              data: FC,
              start: zC
            } = CC.writer.stopTrackingWrites();
            this.formatOptions.onMoov(FC, zC)
          }
          if (this.isCmaf) {
            (0, yC.Q)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new UC(this.writer);
            const CC = this.boxWriter.measureBox(BC()),
              FC = this.boxWriter.measureBox(XC(this, 0));
            this.segmentHeaderSize = CC + FC, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, yC.Q)(this.writer), (0, yC.Q)(this.boxWriter);
        const FC = this.trackDatas.filter((CC => CC.currentChunk));
        if (0 === FC.length) return void(CC && await this.writer.flush());
        const zC = this.nextFragmentNumber++,
          IC = DF(zC, FC),
          wC = this.writer.getPos(),
          cC = wC + this.boxWriter.measureBox(IC);
        let gC = cC + 8,
          kC = 1 / 0;
        for (let MC = 0; MC < FC.length; MC++) {
          const CC = FC[MC];
          (0, yC.Q)(CC.currentChunk), (0, yC.Q)(null !== CC.startTimestampOffset), CC.currentChunk.offset = gC, CC.currentChunk.moofOffset = wC, CC.currentChunk.trafIndex = MC, CC.currentChunk.startTimestamp -= CC.startTimestampOffset;
          for (const FC of CC.currentChunk.samples) gC += FC.size, FC.timestamp -= CC.startTimestampOffset, FC.decodeTimestamp -= CC.startTimestampOffset;
          kC = Math.min(kC, CC.currentChunk.startTimestamp)
        }
        const GC = gC - cC,
          vC = GC >= 2 ** 32;
        if (vC)
          for (const yC of FC) yC.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const pC = DF(zC, FC);
        if (this.boxWriter.writeBox(pC), this.formatOptions.onMoof) {
          const {
            data: CC,
            start: FC
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(CC, FC, kC)
        }(0, yC.Q)(this.writer.getPos() === cC), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const nC = mC(vC);
        nC.size = GC, this.boxWriter.writeBox(nC), this.writer.seek(cC + (vC ? 16 : 8));
        for (const yC of FC)
          for (const CC of yC.currentChunk.samples) this.writer.write(CC.data), CC.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: CC,
            start: FC
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(CC, FC)
        }
        for (const yC of FC) yC.finalizedChunks.push(yC.currentChunk), this.finalizedChunks.push(yC.currentChunk), yC.currentChunk = null;
        CC && await this.writer.flush()
      }
      async registerSampleFastStartReserve(CC, FC) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(CC, FC)) : CC.sampleQueue.push(FC)
      }
      async createFastStartReserveMdat() {
        (0, yC.Q)(this.writer), (0, yC.Q)(this.boxWriter), this.ensureOneEnabledTrack();
        const CC = LC(this),
          FC = this.boxWriter.measureBox(CC) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, yC.Q)(null !== this.ftypSize), this.writer.seek(this.ftypSize + FC), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = mC(!0), this.boxWriter.writeBox(this.mdat);
        for (const zC of this.trackDatas) {
          for (const CC of zC.sampleQueue) await this.addSampleToTrack(zC, CC);
          zC.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, yC.Q)("reserve" === this.fastStart);
        let CC = 0;
        for (const FC of this.trackDatas) {
          const zC = FC.track.metadata.maximumPacketCount;
          (0, yC.Q)(void 0 !== zC), CC += 8 * Math.ceil(2 / 3 * zC), CC += 4 * zC, CC += 8 * Math.ceil(2 / 3 * zC), CC += 12 * Math.ceil(2 / 3 * zC), CC += 4 * zC, CC += 8 * zC
        }
        return CC
      }
      async onTrackClose(CC) {
        const FC = await this.mutex.acquire(),
          zC = this.trackDatas.find((FC => FC.track === CC));
        zC && (zC.closed = !0, "subtitle" === zC.type && "webvtt" === CC.source._codec && await this.processWebVTTCues(zC, 1 / 0), this.processTimestamps(zC)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), FC()
      }
      ensureOneEnabledTrack() {
        for (const CC of ["video", "audio", "subtitle"]) {
          const FC = this.trackDatas.filter((FC => FC.type === CC));
          if (0 === FC.length) continue;
          if (!FC.some((CC => !1 !== CC.track.metadata.disposition?.default))) {
            const CC = FC[0];
            CC.track.metadata.disposition = {
              ...CC.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, yC.Q)(this.isFragmented);
        const CC = await this.mutex.acquire();
        try {
          for (const CC of this.trackDatas) "subtitle" === CC.type && "webvtt" === CC.track.source._codec && await this.processWebVTTCues(CC, 1 / 0), this.processTimestamps(CC);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          CC()
        }
      }
      async finalize() {
        const CC = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const zC of this.trackDatas) zC.closed = !0, "subtitle" === zC.type && "webvtt" === zC.track.source._codec && await this.processWebVTTCues(zC, 1 / 0), this.processTimestamps(zC);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const zC of this.trackDatas) {
            await this.finalizeCurrentChunk(zC);
            const CC = iz(zC);
            if (CC > 0) {
              let FC = 0;
              for (const CC of zC.samples) FC += CC.size;
              zC.avgBitrate = Math.round(8 * FC / CC)
            } else zC.avgBitrate = 0;
            let FC = 0,
              IC = 0,
              wC = 0;
            for (let cC = 0; cC < zC.samples.length; cC++) {
              const CC = zC.samples[cC];
              for (IC += CC.size; CC.decodeTimestamp - zC.samples[FC].decodeTimestamp >= 1;) IC -= zC.samples[FC].size, FC++;
              wC = Math.max(wC, IC)
            }
            if (zC.maxBitrate = 8 * wC, null !== zC.startTimestampOffset)
              for (let cC = 0; cC < zC.samples.length; cC++) {
                const CC = zC.samples[cC];
                CC.timestamp -= zC.startTimestampOffset, CC.decodeTimestamp -= zC.startTimestampOffset
              }
          }
        if ((0, yC.Q)(this.writer), (0, yC.Q)(this.boxWriter), "in-memory" === this.fastStart) {
          let CC;
          this.mdat = mC(!1);
          for (let zC = 0; zC < 2; zC++) {
            const FC = LC(this),
              zC = this.boxWriter.measureBox(FC);
            CC = this.boxWriter.measureBox(this.mdat);
            let IC = this.writer.getPos() + zC + CC;
            for (const wC of this.finalizedChunks) {
              wC.offset = IC;
              for (const {
                  data: FC
                }
                of wC.samples)(0, yC.Q)(FC), IC += FC.byteLength, CC += FC.byteLength
            }
            if (IC < 2 ** 32) break;
            CC >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const FC = LC(this);
          if (this.boxWriter.writeBox(FC), this.formatOptions.onMoov) {
            const {
              data: CC,
              start: FC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(CC, FC)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = CC, this.boxWriter.writeBox(this.mdat);
          for (const zC of this.finalizedChunks)
            for (const CC of zC.samples)(0, yC.Q)(CC.data), this.writer.write(CC.data), CC.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: CC,
              start: FC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(CC, FC)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const CC = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(BC()), this.boxWriter.writeBox(XC(this, CC))
          } else {
            const CC = this.writer.getPos(),
              zC = (FC = this.trackDatas, dC("mfra", void 0, [...FC.map(XF), mF()]));
            this.boxWriter.writeBox(zC);
            const IC = this.writer.getPos() - CC;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(IC)
          }
        else {
          (0, yC.Q)(this.mdat);
          const CC = this.boxWriter.offsets.get(this.mdat);
          (0, yC.Q)(void 0 !== CC);
          const FC = this.writer.getPos() - CC;
          if (this.mdat.size = FC, this.mdat.largeSize = FC >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: CC,
              start: FC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(CC, FC)
          }
          const zC = LC(this);
          if ("reserve" === this.fastStart) {
            (0, yC.Q)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(zC);
            const CC = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: CC
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(zC);
          if (this.formatOptions.onMoov) {
            const {
              data: CC,
              start: FC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(CC, FC)
          }
        }
        var FC;
        CC()
      }
    }
    class Jz {
      constructor(CC) {
        this.value = CC
      }
    }
    class fz {
      constructor(CC) {
        this.value = CC
      }
    }
    class Uz {
      constructor(CC) {
        this.value = CC
      }
    }
    class Sz {
      constructor(CC) {
        this.value = CC
      }
    }
    var Pz;
    ! function(CC) {
      CC[CC.EBML = 440786851] = "EBML", CC[CC.EBMLVersion = 17030] = "EBMLVersion", CC[CC.EBMLReadVersion = 17143] = "EBMLReadVersion", CC[CC.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", CC[CC.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", CC[CC.DocType = 17026] = "DocType", CC[CC.DocTypeVersion = 17031] = "DocTypeVersion", CC[CC.DocTypeReadVersion = 17029] = "DocTypeReadVersion", CC[CC.Void = 236] = "Void", CC[CC.Segment = 408125543] = "Segment", CC[CC.SeekHead = 290298740] = "SeekHead", CC[CC.Seek = 19899] = "Seek", CC[CC.SeekID = 21419] = "SeekID", CC[CC.SeekPosition = 21420] = "SeekPosition", CC[CC.Duration = 17545] = "Duration", CC[CC.Info = 357149030] = "Info", CC[CC.TimestampScale = 2807729] = "TimestampScale", CC[CC.MuxingApp = 19840] = "MuxingApp", CC[CC.WritingApp = 22337] = "WritingApp", CC[CC.Tracks = 374648427] = "Tracks", CC[CC.TrackEntry = 174] = "TrackEntry", CC[CC.TrackNumber = 215] = "TrackNumber", CC[CC.TrackUID = 29637] = "TrackUID", CC[CC.TrackType = 131] = "TrackType", CC[CC.FlagEnabled = 185] = "FlagEnabled", CC[CC.FlagDefault = 136] = "FlagDefault", CC[CC.FlagForced = 21930] = "FlagForced", CC[CC.FlagOriginal = 21934] = "FlagOriginal", CC[CC.FlagHearingImpaired = 21931] = "FlagHearingImpaired", CC[CC.FlagVisualImpaired = 21932] = "FlagVisualImpaired", CC[CC.FlagCommentary = 21935] = "FlagCommentary", CC[CC.FlagLacing = 156] = "FlagLacing", CC[CC.Name = 21358] = "Name", CC[CC.Language = 2274716] = "Language", CC[CC.LanguageBCP47 = 2274717] = "LanguageBCP47", CC[CC.CodecID = 134] = "CodecID", CC[CC.CodecPrivate = 25506] = "CodecPrivate", CC[CC.CodecDelay = 22186] = "CodecDelay", CC[CC.SeekPreRoll = 22203] = "SeekPreRoll", CC[CC.DefaultDuration = 2352003] = "DefaultDuration", CC[CC.Video = 224] = "Video", CC[CC.PixelWidth = 176] = "PixelWidth", CC[CC.PixelHeight = 186] = "PixelHeight", CC[CC.DisplayWidth = 21680] = "DisplayWidth", CC[CC.DisplayHeight = 21690] = "DisplayHeight", CC[CC.DisplayUnit = 21682] = "DisplayUnit", CC[CC.AlphaMode = 21440] = "AlphaMode", CC[CC.Audio = 225] = "Audio", CC[CC.SamplingFrequency = 181] = "SamplingFrequency", CC[CC.Channels = 159] = "Channels", CC[CC.BitDepth = 25188] = "BitDepth", CC[CC.SimpleBlock = 163] = "SimpleBlock", CC[CC.BlockGroup = 160] = "BlockGroup", CC[CC.Block = 161] = "Block", CC[CC.BlockAdditions = 30113] = "BlockAdditions", CC[CC.BlockMore = 166] = "BlockMore", CC[CC.BlockAdditional = 165] = "BlockAdditional", CC[CC.BlockAddID = 238] = "BlockAddID", CC[CC.BlockDuration = 155] = "BlockDuration", CC[CC.ReferenceBlock = 251] = "ReferenceBlock", CC[CC.Cluster = 524531317] = "Cluster", CC[CC.Timestamp = 231] = "Timestamp", CC[CC.Cues = 475249515] = "Cues", CC[CC.CuePoint = 187] = "CuePoint", CC[CC.CueTime = 179] = "CueTime", CC[CC.CueTrackPositions = 183] = "CueTrackPositions", CC[CC.CueTrack = 247] = "CueTrack", CC[CC.CueClusterPosition = 241] = "CueClusterPosition", CC[CC.Colour = 21936] = "Colour", CC[CC.MatrixCoefficients = 21937] = "MatrixCoefficients", CC[CC.TransferCharacteristics = 21946] = "TransferCharacteristics", CC[CC.Primaries = 21947] = "Primaries", CC[CC.Range = 21945] = "Range", CC[CC.Projection = 30320] = "Projection", CC[CC.ProjectionType = 30321] = "ProjectionType", CC[CC.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", CC[CC.ProjectionPosePitch = 30324] = "ProjectionPosePitch", CC[CC.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", CC[CC.Attachments = 423732329] = "Attachments", CC[CC.AttachedFile = 24999] = "AttachedFile", CC[CC.FileDescription = 18046] = "FileDescription", CC[CC.FileName = 18030] = "FileName", CC[CC.FileMediaType = 18016] = "FileMediaType", CC[CC.FileData = 18012] = "FileData", CC[CC.FileUID = 18094] = "FileUID", CC[CC.Chapters = 272869232] = "Chapters", CC[CC.Tags = 307544935] = "Tags", CC[CC.Tag = 29555] = "Tag", CC[CC.Targets = 25536] = "Targets", CC[CC.TargetTypeValue = 26826] = "TargetTypeValue", CC[CC.TargetType = 25546] = "TargetType", CC[CC.TagTrackUID = 25541] = "TagTrackUID", CC[CC.TagEditionUID = 25545] = "TagEditionUID", CC[CC.TagChapterUID = 25540] = "TagChapterUID", CC[CC.TagAttachmentUID = 25542] = "TagAttachmentUID", CC[CC.SimpleTag = 26568] = "SimpleTag", CC[CC.TagName = 17827] = "TagName", CC[CC.TagLanguage = 17530] = "TagLanguage", CC[CC.TagString = 17543] = "TagString", CC[CC.TagBinary = 17541] = "TagBinary", CC[CC.ContentEncodings = 28032] = "ContentEncodings", CC[CC.ContentEncoding = 25152] = "ContentEncoding", CC[CC.ContentEncodingOrder = 20529] = "ContentEncodingOrder", CC[CC.ContentEncodingScope = 20530] = "ContentEncodingScope", CC[CC.ContentCompression = 20532] = "ContentCompression", CC[CC.ContentCompAlgo = 16980] = "ContentCompAlgo", CC[CC.ContentCompSettings = 16981] = "ContentCompSettings", CC[CC.ContentEncryption = 20533] = "ContentEncryption"
    }(Pz || (Pz = {}));
    Pz.EBML, Pz.Segment, Pz.SeekHead, Pz.Info, Pz.Cluster, Pz.Tracks, Pz.Cues, Pz.Attachments, Pz.Chapters, Pz.Tags;
    const Wz = CC => CC < 256 ? 1 : CC < 65536 ? 2 : CC < 1 << 24 ? 3 : CC < 2 ** 32 ? 4 : CC < 2 ** 40 ? 5 : 6,
      Vz = CC => CC < 256n ? 1 : CC < 65536n ? 2 : CC < 1n << 24n ? 3 : CC < 1n << 32n ? 4 : CC < 1n << 40n ? 5 : CC < 1n << 48n ? 6 : CC < 1n << 56n ? 7 : 8,
      az = CC => CC >= -64 && CC < 64 ? 1 : CC >= -8192 && CC < 8192 ? 2 : CC >= -1048576 && CC < 1 << 20 ? 3 : CC >= -(1 << 27) && CC < 1 << 27 ? 4 : CC >= -(2 ** 34) && CC < 2 ** 34 ? 5 : 6,
      Hz = CC => {
        if (CC < 127) return 1;
        if (CC < 16383) return 2;
        if (CC < 2097151) return 3;
        if (CC < 268435455) return 4;
        if (CC < 2 ** 35 - 1) return 5;
        if (CC < 2 ** 42 - 1) return 6;
        throw new Error("EBML varint size not supported " + CC)
      };
    class Rz {
      constructor(CC) {
        this.writer = CC, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(CC) {
        this.helperView.setUint8(0, CC), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(CC) {
        this.helperView.setFloat32(0, CC, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(CC) {
        this.helperView.setFloat64(0, CC, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wz(CC),
          zC = 0;
        switch (FC) {
          case 6:
            this.helperView.setUint8(zC++, CC / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(zC++, CC / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(zC++, CC >> 24);
          case 3:
            this.helperView.setUint8(zC++, CC >> 16);
          case 2:
            this.helperView.setUint8(zC++, CC >> 8);
          case 1:
            this.helperView.setUint8(zC++, CC);
            break;
          default:
            throw new Error("Bad unsigned int size " + FC)
        }
        this.writer.write(this.helper.subarray(0, zC))
      }
      writeUnsignedBigInt(CC) {
        let FC = 0;
        for (let zC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vz(CC)) - 1; zC >= 0; zC--) this.helperView.setUint8(FC++, Number(CC >> BigInt(8 * zC) & 0xffn));
        this.writer.write(this.helper.subarray(0, FC))
      }
      writeSignedInt(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : az(CC);
        CC < 0 && (CC += 2 ** (8 * FC)), this.writeUnsignedInt(CC, FC)
      }
      writeVarInt(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hz(CC),
          zC = 0;
        switch (FC) {
          case 1:
            this.helperView.setUint8(zC++, 128 | CC);
            break;
          case 2:
            this.helperView.setUint8(zC++, 64 | CC >> 8), this.helperView.setUint8(zC++, CC);
            break;
          case 3:
            this.helperView.setUint8(zC++, 32 | CC >> 16), this.helperView.setUint8(zC++, CC >> 8), this.helperView.setUint8(zC++, CC);
            break;
          case 4:
            this.helperView.setUint8(zC++, 16 | CC >> 24), this.helperView.setUint8(zC++, CC >> 16), this.helperView.setUint8(zC++, CC >> 8), this.helperView.setUint8(zC++, CC);
            break;
          case 5:
            this.helperView.setUint8(zC++, 8 | CC / 2 ** 32 & 7), this.helperView.setUint8(zC++, CC >> 24), this.helperView.setUint8(zC++, CC >> 16), this.helperView.setUint8(zC++, CC >> 8), this.helperView.setUint8(zC++, CC);
            break;
          case 6:
            this.helperView.setUint8(zC++, 4 | CC / 2 ** 40 & 3), this.helperView.setUint8(zC++, CC / 2 ** 32 | 0), this.helperView.setUint8(zC++, CC >> 24), this.helperView.setUint8(zC++, CC >> 16), this.helperView.setUint8(zC++, CC >> 8), this.helperView.setUint8(zC++, CC);
            break;
          default:
            throw new Error("Bad EBML varint size " + FC)
        }
        this.writer.write(this.helper.subarray(0, zC))
      }
      writeAsciiString(CC) {
        this.writer.write(new Uint8Array(CC.split("").map((CC => CC.charCodeAt(0)))))
      }
      writeEBML(CC) {
        if (null !== CC)
          if (CC instanceof Uint8Array) this.writer.write(CC);
          else if (Array.isArray(CC))
          for (const FC of CC) this.writeEBML(FC);
        else if (this.offsets.set(CC, this.writer.getPos()), this.writeUnsignedInt(CC.id), Array.isArray(CC.data)) {
          const FC = this.writer.getPos(),
            zC = -1 === CC.size ? 1 : CC.size ?? 4; - 1 === CC.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + zC);
          const IC = this.writer.getPos();
          if (this.dataOffsets.set(CC, IC), this.writeEBML(CC.data), -1 !== CC.size) {
            const CC = this.writer.getPos() - IC,
              wC = this.writer.getPos();
            this.writer.seek(FC), this.writeVarInt(CC, zC), this.writer.seek(wC)
          }
        } else if ("number" === typeof CC.data) {
          const FC = CC.size ?? Wz(CC.data);
          this.writeVarInt(FC), this.writeUnsignedInt(CC.data, FC)
        } else if ("bigint" === typeof CC.data) {
          const FC = CC.size ?? Vz(CC.data);
          this.writeVarInt(FC), this.writeUnsignedBigInt(CC.data, FC)
        } else if ("string" === typeof CC.data) this.writeVarInt(CC.data.length), this.writeAsciiString(CC.data);
        else if (CC.data instanceof Uint8Array) this.writeVarInt(CC.data.byteLength, CC.size), this.writer.write(CC.data);
        else if (CC.data instanceof Jz) this.writeVarInt(4), this.writeFloat32(CC.data.value);
        else if (CC.data instanceof fz) this.writeVarInt(8), this.writeFloat64(CC.data.value);
        else if (CC.data instanceof Uz) {
          const FC = CC.size ?? az(CC.data.value);
          this.writeVarInt(FC), this.writeSignedInt(CC.data.value, FC)
        } else if (CC.data instanceof Sz) {
          const FC = yC.pd.encode(CC.data.value);
          this.writeVarInt(FC.length), this.writer.write(FC)
        } else(0, yC.N)(CC.data)
      }
    }
    const Oz = {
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
    const bz = CC => {
        let FC = (CC.hasVideo ? "video/" : CC.hasAudio ? "audio/" : "application/") + (CC.isWebM ? "webm" : "x-matroska");
        if (CC.codecStrings.length > 0) {
          FC += `; codecs="${[...new Set(CC.codecStrings.filter(Boolean))].join(", ")}"`
        }
        return FC
      },
      xz = {
        video: 1,
        audio: 2,
        subtitle: 17
      };
    class Zz extends NC {
      constructor(CC, FC) {
        super(CC), this.trackDatas = [], this.allTracksKnown = (0, yC.Kc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = FC
      }
      async start() {
        const CC = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new Rz(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const FC of this.output.tracks) FC.isVideoTrack() && FC.metadata.decoderConfig ? this.getVideoTrackData(FC, FC.metadata.primingPacket ?? null, {
          decoderConfig: FC.metadata.decoderConfig
        }) : FC.isAudioTrack() && FC.metadata.decoderConfig && this.getAudioTrackData(FC, FC.metadata.primingPacket ?? null, {
          decoderConfig: FC.metadata.decoderConfig
        });
        CC()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const CC = {
          id: Pz.EBML,
          data: [{
            id: Pz.EBMLVersion,
            data: 1
          }, {
            id: Pz.EBMLReadVersion,
            data: 1
          }, {
            id: Pz.EBMLMaxIDLength,
            data: 4
          }, {
            id: Pz.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Pz.DocType,
            data: this.format instanceof Lz ? "webm" : "matroska"
          }, {
            id: Pz.DocTypeVersion,
            data: 4
          }, {
            id: Pz.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(CC), this.format._options.onEbmlHeader) {
          const {
            data: CC,
            start: FC
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(CC, FC)
        }
      }
      maybeCreateSeekHead(CC) {
        if (this.format._options.appendOnly) return;
        const FC = new Uint8Array([28, 83, 187, 107]),
          zC = new Uint8Array([21, 73, 169, 102]),
          IC = new Uint8Array([22, 84, 174, 107]),
          wC = new Uint8Array([25, 65, 164, 105]),
          cC = new Uint8Array([18, 84, 195, 103]),
          gC = {
            id: Pz.SeekHead,
            data: [{
              id: Pz.Seek,
              data: [{
                id: Pz.SeekID,
                data: zC
              }, {
                id: Pz.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Pz.Seek,
              data: [{
                id: Pz.SeekID,
                data: IC
              }, {
                id: Pz.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Pz.Seek,
              data: [{
                id: Pz.SeekID,
                data: wC
              }, {
                id: Pz.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Pz.Seek,
              data: [{
                id: Pz.SeekID,
                data: cC
              }, {
                id: Pz.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Pz.Seek,
              data: [{
                id: Pz.SeekID,
                data: FC
              }, {
                id: Pz.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = gC
      }
      createSegmentInfo() {
        const CC = {
          id: Pz.Duration,
          data: new fz(0)
        };
        this.segmentDuration = CC;
        const FC = {
          id: Pz.Info,
          data: [{
            id: Pz.TimestampScale,
            data: 1e6
          }, {
            id: Pz.MuxingApp,
            data: fC.d
          }, {
            id: Pz.WritingApp,
            data: fC.d
          }, this.format._options.appendOnly ? null : CC]
        };
        this.segmentInfo = FC
      }
      createTracks() {
        const CC = {
          id: Pz.Tracks,
          data: []
        };
        this.tracksElement = CC;
        for (const FC of this.trackDatas) {
          let zC = Oz[FC.track.source._codec];
          (0, yC.Q)(zC), "audio" === FC.type && "dts" === FC.track.source._codec && ("dtse" === FC.info.decoderConfig.codec ? zC = "A_DTS/EXPRESS" : "dtsl" === FC.info.decoderConfig.codec && (zC = "A_DTS/LOSSLESS"));
          let IC = 0;
          if ("audio" === FC.type && "opus" === FC.track.source._codec) {
            IC = 8e7;
            const CC = FC.info.decoderConfig.description;
            if (CC) {
              const FC = (0, yC.yd)(CC),
                zC = (0, iC.hb)(FC);
              IC = Math.round(zC.preSkip / wC.k * 1e9)
            }
          }
          CC.data.push({
            id: Pz.TrackEntry,
            data: [{
              id: Pz.TrackNumber,
              data: FC.track.id
            }, {
              id: Pz.TrackUID,
              data: FC.track.id
            }, {
              id: Pz.TrackType,
              data: xz[FC.type]
            }, !1 === FC.track.metadata.disposition?.default ? {
              id: Pz.FlagDefault,
              data: 0
            } : null, FC.track.metadata.disposition?.forced ? {
              id: Pz.FlagForced,
              data: 1
            } : null, FC.track.metadata.disposition?.hearingImpaired ? {
              id: Pz.FlagHearingImpaired,
              data: 1
            } : null, FC.track.metadata.disposition?.visuallyImpaired ? {
              id: Pz.FlagVisualImpaired,
              data: 1
            } : null, FC.track.metadata.disposition?.original ? {
              id: Pz.FlagOriginal,
              data: 1
            } : null, FC.track.metadata.disposition?.commentary ? {
              id: Pz.FlagCommentary,
              data: 1
            } : null, {
              id: Pz.FlagLacing,
              data: 0
            }, {
              id: Pz.Language,
              data: FC.track.metadata.languageCode ?? yC.G
            }, {
              id: Pz.CodecID,
              data: zC
            }, FC.codecPrivate ? {
              id: Pz.CodecPrivate,
              data: (0, yC.yd)(FC.codecPrivate)
            } : null, IC > 0 ? {
              id: Pz.SeekPreRoll,
              data: IC
            } : null, void 0 !== FC.track.metadata.name ? {
              id: Pz.Name,
              data: new Sz(FC.track.metadata.name)
            } : null, "video" === FC.type ? this.videoSpecificTrackInfo(FC) : null, "audio" === FC.type ? this.audioSpecificTrackInfo(FC) : null, "subtitle" === FC.type ? this.subtitleSpecificTrackInfo(FC) : null]
          })
        }
      }
      videoSpecificTrackInfo(CC) {
        const {
          frameRate: FC,
          transformationMatrix: zC
        } = CC.track.metadata, IC = [FC ? {
          id: Pz.DefaultDuration,
          data: 1e9 / FC
        } : null];
        let wC, cC, gC;
        if (zC) {
          wC = (0, yC.jb)(zC);
          const CC = (0, yC.wc)((0, yC.Vc)(-wC), zC);
          cC = Math.sign(CC[0]), gC = Math.sign(CC[4]), -1 === gC && (gC = 1, cC = -cC, wC = (0, yC.Ac)(wC + 180))
        } else wC = CC.track.metadata.rotation ?? 0, cC = CC.track.metadata.flip ? -1 : 1, gC = 1;
        const kC = wC ? (0, yC.Ac)(-1 === cC ? wC : -wC) : 0,
          GC = Math.round(Math.acos(cC) * yC.v),
          vC = Math.round(Math.acos(gC) * yC.v),
          pC = !!CC.info.aspectRatio && CC.info.aspectRatio.num * CC.info.height !== CC.info.aspectRatio.den * CC.info.width,
          nC = CC.info.decoderConfig.colorSpace,
          MC = {
            id: Pz.Video,
            data: [{
              id: Pz.PixelWidth,
              data: CC.info.width
            }, {
              id: Pz.PixelHeight,
              data: CC.info.height
            }, pC ? {
              id: Pz.DisplayWidth,
              data: CC.info.aspectRatio.num
            } : null, pC ? {
              id: Pz.DisplayHeight,
              data: CC.info.aspectRatio.den
            } : null, pC ? {
              id: Pz.DisplayUnit,
              data: 3
            } : null, CC.info.alphaMode ? {
              id: Pz.AlphaMode,
              data: 1
            } : null, (0, yC.eb)(nC) ? null : {
              id: Pz.Colour,
              data: [{
                id: Pz.MatrixCoefficients,
                data: null != nC?.matrix ? yC.r[nC.matrix] : 2
              }, {
                id: Pz.TransferCharacteristics,
                data: null != nC?.transfer ? yC.y[nC.transfer] : 2
              }, {
                id: Pz.Primaries,
                data: null != nC?.primaries ? yC.f[nC.primaries] : 2
              }, {
                id: Pz.Range,
                data: null != nC?.fullRange ? nC.fullRange ? 2 : 1 : 0
              }]
            }, kC || GC || vC ? {
              id: Pz.Projection,
              data: [{
                id: Pz.ProjectionType,
                data: 0
              }, GC ? {
                id: Pz.ProjectionPoseYaw,
                data: new Jz(GC)
              } : null, vC ? {
                id: Pz.ProjectionPosePitch,
                data: new Jz(vC)
              } : null, kC ? {
                id: Pz.ProjectionPoseRoll,
                data: new Jz((kC + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return IC.push(MC), IC
      }
      audioSpecificTrackInfo(CC) {
        const FC = wC.n.includes(CC.track.source._codec) ? (0, wC.P)(CC.track.source._codec) : null;
        return [{
          id: Pz.Audio,
          data: [{
            id: Pz.SamplingFrequency,
            data: new Jz(CC.info.sampleRate)
          }, {
            id: Pz.Channels,
            data: CC.info.numberOfChannels
          }, FC ? {
            id: Pz.BitDepth,
            data: 8 * FC.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(CC) {
        return []
      }
      maybeCreateTags() {
        const CC = [],
          FC = (FC, zC) => {
            CC.push({
              id: Pz.SimpleTag,
              data: [{
                id: Pz.TagName,
                data: new Sz(FC)
              }, "string" === typeof zC ? {
                id: Pz.TagString,
                data: new Sz(zC)
              } : {
                id: Pz.TagBinary,
                data: zC
              }]
            })
          },
          zC = this.output._metadataTags,
          IC = new Set;
        for (const {
            key: wC,
            value: cC
          }
          of(0, yC.mc)(zC)) switch (wC) {
          case "title":
            FC("TITLE", cC), IC.add("TITLE");
            break;
          case "description":
            FC("DESCRIPTION", cC), IC.add("DESCRIPTION");
            break;
          case "artist":
            FC("ARTIST", cC), IC.add("ARTIST");
            break;
          case "album":
            FC("ALBUM", cC), IC.add("ALBUM");
            break;
          case "albumArtist":
            FC("ALBUM_ARTIST", cC), IC.add("ALBUM_ARTIST");
            break;
          case "genre":
            FC("GENRE", cC), IC.add("GENRE");
            break;
          case "beatsPerMinute":
            FC("BPM", cC.toString()), IC.add("BPM");
            break;
          case "comment":
            FC("COMMENT", cC), IC.add("COMMENT");
            break;
          case "lyrics":
            FC("LYRICS", cC), IC.add("LYRICS");
            break;
          case "date":
            FC("DATE", cC.toISOString().slice(0, 10)), IC.add("DATE");
            break;
          case "trackNumber":
            FC("PART_NUMBER", void 0 !== zC.tracksTotal ? `${cC}/${zC.tracksTotal}` : cC.toString()), IC.add("PART_NUMBER");
            break;
          case "discNumber":
            FC("DISC", void 0 !== zC.discsTotal ? `${cC}/${zC.discsTotal}` : cC.toString()), IC.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, yC.N)(wC)
        }
        if (zC.raw)
          for (const wC in zC.raw) {
            const CC = zC.raw[wC];
            null == CC || IC.has(wC) || ("string" === typeof CC || CC instanceof Uint8Array) && FC(wC, CC)
          }
        0 !== CC.length && (this.tagsElement = {
          id: Pz.Tags,
          data: [{
            id: Pz.Tag,
            data: [{
              id: Pz.Targets,
              data: [{
                id: Pz.TargetTypeValue,
                data: 50
              }, {
                id: Pz.TargetType,
                data: "MOVIE"
              }]
            }, ...CC]
          }]
        })
      }
      maybeCreateAttachments() {
        const CC = this.output._metadataTags,
          FC = [],
          zC = new Set,
          IC = CC.images ?? [];
        for (const wC of IC) {
          let CC, IC = wC.name;
          if (void 0 === IC) {
            IC = ("coverFront" === wC.kind ? "cover" : "coverBack" === wC.kind ? "back" : "image") + ((0, yC.yb)(wC.mimeType) ?? "")
          }
          for (;;) {
            CC = 0n;
            for (let FC = 0; FC < 8; FC++) CC <<= 8n, CC |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== CC && !zC.has(CC)) break
          }
          zC.add(CC), FC.push({
            id: Pz.AttachedFile,
            data: [void 0 !== wC.description ? {
              id: Pz.FileDescription,
              data: new Sz(wC.description)
            } : null, {
              id: Pz.FileName,
              data: new Sz(IC)
            }, {
              id: Pz.FileMediaType,
              data: wC.mimeType
            }, {
              id: Pz.FileData,
              data: wC.data
            }, {
              id: Pz.FileUID,
              data: CC
            }]
          })
        }
        for (const [wC, cC] of Object.entries(CC.raw ?? {})) {
          if (!(cC instanceof MC.e)) continue;
          /^\d+$/.test(wC) && (IC.find((CC => CC.mimeType === cC.mimeType && (0, yC.Bd)(CC.data, cC.data))) || FC.push({
            id: Pz.AttachedFile,
            data: [void 0 !== cC.description ? {
              id: Pz.FileDescription,
              data: new Sz(cC.description)
            } : null, {
              id: Pz.FileName,
              data: new Sz(cC.name ?? "")
            }, {
              id: Pz.FileMediaType,
              data: cC.mimeType ?? ""
            }, {
              id: Pz.FileData,
              data: cC.data
            }, {
              id: Pz.FileUID,
              data: BigInt(wC)
            }]
          }))
        }
        0 !== FC.length && (this.attachmentsElement = {
          id: Pz.Attachments,
          data: FC
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const CC = {
          id: Pz.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = CC, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(CC), this.format._options.onSegmentHeader) {
          const {
            data: CC,
            start: FC
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(CC, FC)
        }
      }
      createCues() {
        this.cues = {
          id: Pz.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, yC.Q)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const CC of this.output.tracks)
          if (!CC.source._closed && !this.trackDatas.some((FC => FC.track === CC))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const CC = this.trackDatas.map((CC => {
          if ("video" === CC.type) return CC.info.decoderConfig.codec;
          if ("audio" === CC.type) return CC.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [CC.track.source._codec]
        }));
        return bz({
          isWebM: this.format instanceof Lz,
          hasVideo: this.trackDatas.some((CC => "video" === CC.type)),
          hasAudio: this.trackDatas.some((CC => "audio" === CC.type)),
          codecStrings: CC
        })
      }
      getVideoTrackData(CC, FC, zC) {
        const IC = this.trackDatas.find((FC => FC.track === CC));
        if (IC) return IC;
        (0, wC.V)(zC, CC.source._codec), (0, yC.Q)(zC), (0, yC.Q)(zC.decoderConfig), (0, yC.Q)(void 0 !== zC.decoderConfig.codedWidth), (0, yC.Q)(void 0 !== zC.decoderConfig.codedHeight);
        const cC = zC.decoderConfig.displayAspectWidth,
          gC = zC.decoderConfig.displayAspectHeight,
          kC = void 0 === cC || void 0 === gC ? null : (0, yC.ld)({
            num: cC,
            den: gC
          }),
          GC = {
            track: CC,
            type: "video",
            info: {
              width: zC.decoderConfig.codedWidth,
              height: zC.decoderConfig.codedHeight,
              aspectRatio: kC,
              decoderConfig: zC.decoderConfig,
              alphaMode: CC.metadata.canBeTransparent || (FC ? !!FC.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: zC.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === CC.source._codec ? GC.codecPrivate = new Uint8Array((0, wC.F)(GC.info.decoderConfig.codec)) : "av1" === CC.source._codec ? GC.codecPrivate = new Uint8Array((0, wC.C)(GC.info.decoderConfig.codec)) : "prores" === CC.source._codec && (GC.codecPrivate = yC.pd.encode(zC.decoderConfig.codec)), this.trackDatas.push(GC), this.trackDatas.sort(((CC, FC) => CC.track.id - FC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), GC
      }
      getAudioTrackData(CC, FC, zC) {
        const cC = this.trackDatas.find((FC => FC.track === CC));
        if (cC) return cC;
        (0, wC.Q)(zC, CC.source._codec), (0, yC.Q)(zC), (0, yC.Q)(zC.decoderConfig);
        const gC = {
          ...zC.decoderConfig
        };
        let GC = !1;
        if ("aac" === CC.source._codec && !gC.description) {
          if (!FC) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const CC = vz(kC.tempFromBytes(FC.data));
          if (!CC) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const zC = IC.f[CC.samplingFrequencyIndex],
            wC = IC.c[CC.channelConfiguration];
          if (void 0 === zC || void 0 === wC) throw new Error("Invalid ADTS frame header.");
          gC.description = (0, IC.i)({
            objectType: CC.objectType,
            outputSampleRate: zC,
            outputNumberOfChannels: wC
          }), GC = !0
        }
        const vC = {
          track: CC,
          type: "audio",
          info: {
            numberOfChannels: zC.decoderConfig.numberOfChannels,
            sampleRate: zC.decoderConfig.sampleRate,
            decoderConfig: gC,
            requiresAdtsStripping: GC
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: gC.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(vC), this.trackDatas.sort(((CC, FC) => CC.track.id - FC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), vC
      }
      getSubtitleTrackData(CC, FC) {
        const zC = this.trackDatas.find((FC => FC.track === CC));
        if (zC) return zC;
        (0, wC.R)(FC), (0, yC.Q)(FC), (0, yC.Q)(FC.config);
        const IC = {
          track: CC,
          type: "subtitle",
          info: {
            config: FC.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: yC.pd.encode(FC.config.description),
          closed: !1
        };
        return this.trackDatas.push(IC), this.trackDatas.sort(((CC, FC) => CC.track.id - FC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), IC
      }
      async addEncodedVideoPacket(CC, FC, zC) {
        const IC = await this.mutex.acquire();
        try {
          const IC = this.getVideoTrackData(CC, FC, zC);
          IC.info.alphaMode ??= !!FC.sideData.alpha;
          let wC = FC.data;
          if ("prores" === CC.source._codec) {
            if (wC.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            wC = wC.subarray(8)
          }
          const cC = "key" === FC.type;
          this.validateTimestamp(IC.track, FC.timestamp, cC);
          let gC = FC.timestamp,
            kC = FC.duration;
          void 0 !== CC.metadata.frameRate && (gC = (0, yC.Xc)(gC, CC.metadata.frameRate), kC = (0, yC.Xc)(kC, CC.metadata.frameRate));
          const GC = IC.info.alphaMode ? FC.sideData.alpha ?? null : null,
            vC = this.createInternalChunk(wC, gC, kC, FC.type, GC);
          "vp9" === CC.source._codec && this.fixVP9ColorSpace(IC, vC), IC.chunkQueue.push(vC), await this.interleaveChunks()
        } finally {
          IC()
        }
      }
      async addEncodedAudioPacket(CC, FC, zC) {
        const IC = await this.mutex.acquire();
        try {
          const IC = this.getAudioTrackData(CC, FC, zC);
          let wC = FC.data;
          if (IC.info.requiresAdtsStripping) {
            const CC = vz(kC.tempFromBytes(wC));
            if (!CC) throw new Error("Expected ADTS frame, didn't get one.");
            const FC = null === CC.crcCheck ? 7 : 9;
            wC = wC.subarray(FC)
          }
          const cC = "key" === FC.type;
          this.validateTimestamp(IC.track, FC.timestamp, cC);
          const gC = this.createInternalChunk(wC, FC.timestamp, FC.duration, FC.type);
          IC.chunkQueue.push(gC), await this.interleaveChunks()
        } finally {
          IC()
        }
      }
      async addSubtitleCue(CC, FC, zC) {
        const IC = await this.mutex.acquire();
        try {
          const IC = this.getSubtitleTrackData(CC, zC);
          this.validateTimestamp(IC.track, FC.timestamp, !0);
          let wC = FC.text;
          const cC = Math.round(1e3 * FC.timestamp);
          JC.i.lastIndex = 0, wC = wC.replace(JC.i, (CC => {
            const FC = (0, JC.l)(CC.slice(1, -1)) - cC;
            return `<${(0,JC.f)(FC)}>`
          }));
          const gC = yC.pd.encode(wC),
            kC = `${FC.settings??""}\n${FC.identifier??""}\n${FC.notes??""}`,
            GC = this.createInternalChunk(gC, FC.timestamp, FC.duration, "key", kC.trim() ? yC.pd.encode(kC) : null);
          IC.chunkQueue.push(GC), await this.interleaveChunks()
        } finally {
          IC()
        }
      }
      async interleaveChunks() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (CC || this.allTracksAreKnown()) {
          CC: for (;;) {
            let FC = null,
              zC = 1 / 0;
            for (const wC of this.trackDatas) {
              if (!CC && 0 === wC.chunkQueue.length && !wC.closed) break CC;
              wC.chunkQueue.length > 0 && wC.chunkQueue[0].timestamp < zC && (FC = wC, zC = wC.chunkQueue[0].timestamp)
            }
            if (!FC) break;
            const IC = FC.chunkQueue.shift();
            this.writeBlock(FC, IC)
          }
          CC || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(CC, FC) {
        if ("key" !== FC.type) return;
        if (!CC.info.decoderConfig.colorSpace || !CC.info.decoderConfig.colorSpace.matrix) return;
        const zC = new tC.d(FC.data);
        zC.skipBits(2);
        const IC = zC.readBits(1),
          wC = (zC.readBits(1) << 1) + IC;
        3 === wC && zC.skipBits(1);
        if (zC.readBits(1)) return;
        if (0 !== zC.readBits(1)) return;
        zC.skipBits(2);
        if (4817730 !== zC.readBits(24)) return;
        wC >= 2 && zC.skipBits(1);
        const cC = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [CC.info.decoderConfig.colorSpace.matrix];
        (0, yC.Id)(FC.data, zC.pos, zC.pos + 3, cC)
      }
      createInternalChunk(CC, FC, zC, IC) {
        return {
          data: CC,
          type: IC,
          timestamp: FC,
          duration: zC,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(CC, FC) {
        this.segment || this.createSegment();
        const zC = Math.round(1e3 * FC.timestamp),
          IC = this.trackDatas.every((zC => {
            if (CC === zC) return "key" === FC.type;
            const IC = zC.chunkQueue[0];
            return IC ? "key" === IC.type : zC.closed
          }));
        let wC = !1;
        if (this.currentCluster) {
          (0, yC.Q)(null !== this.currentClusterStartMsTimestamp), (0, yC.Q)(null !== this.currentClusterMaxMsTimestamp);
          const CC = zC - this.currentClusterStartMsTimestamp;
          wC = IC && zC > this.currentClusterMaxMsTimestamp && CC >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || CC > 32767
        } else wC = !0;
        wC && this.createNewCluster(zC);
        const cC = zC - this.currentClusterStartMsTimestamp;
        if (cC < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const CC = this.format instanceof Lz ? "WebM" : "Matroska";
            gC.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${CC}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const kC = new Uint8Array(4),
          GC = new DataView(kC.buffer);
        GC.setUint8(0, 128 | CC.track.id), GC.setInt16(1, cC, !1);
        const vC = Math.round(1e3 * FC.duration);
        if (!!FC.additions || "subtitle" === CC.type) {
          const IC = {
            id: Pz.BlockGroup,
            data: [{
              id: Pz.Block,
              data: [kC, FC.data]
            }, "delta" === FC.type ? {
              id: Pz.ReferenceBlock,
              data: new Uz(CC.lastWrittenMsTimestamp - zC)
            } : null, FC.additions ? {
              id: Pz.BlockAdditions,
              data: [{
                id: Pz.BlockMore,
                data: [{
                  id: Pz.BlockAddID,
                  data: 1
                }, {
                  id: Pz.BlockAdditional,
                  data: FC.additions
                }]
              }]
            } : null, vC > 0 ? {
              id: Pz.BlockDuration,
              data: vC
            } : null]
          };
          this.ebmlWriter.writeEBML(IC)
        } else {
          GC.setUint8(3, Number("key" === FC.type) << 7);
          const CC = {
            id: Pz.SimpleBlock,
            data: [kC, FC.data]
          };
          this.ebmlWriter.writeEBML(CC)
        }
        this.startTimestamp = Math.min(this.startTimestamp, zC), this.endTimestamp = Math.max(this.endTimestamp, zC + vC), CC.lastWrittenMsTimestamp = zC, this.trackDatasInCurrentCluster.has(CC) || this.trackDatasInCurrentCluster.set(CC, {
          firstMsTimestamp: zC
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, zC)
      }
      createNewCluster(CC) {
        CC = Math.max(0, CC), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Pz.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Pz.Timestamp,
            data: CC
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = CC, this.currentClusterMaxMsTimestamp = CC, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, yC.Q)(this.currentCluster), !this.format._options.appendOnly) {
          const CC = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            FC = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(CC, 5), this.writer.seek(FC)
        }
        if (this.format._options.onCluster) {
          (0, yC.Q)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: CC,
            start: FC
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(CC, FC, this.currentClusterStartMsTimestamp / 1e3)
        }
        const CC = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          FC = new Map;
        for (const [IC, {
            firstMsTimestamp: wC
          }] of this.trackDatasInCurrentCluster) FC.has(wC) || FC.set(wC, []), FC.get(wC).push(IC);
        const zC = [...FC.entries()].sort(((CC, FC) => CC[0] - FC[0]));
        for (const [IC, wC] of zC)(0, yC.Q)(this.cues), this.cues.data.push({
          id: Pz.CuePoint,
          data: [{
            id: Pz.CueTime,
            data: Math.max(0, IC)
          }, ...wC.map((FC => ({
            id: Pz.CueTrackPositions,
            data: [{
              id: Pz.CueTrack,
              data: FC.track.id
            }, {
              id: Pz.CueClusterPosition,
              data: CC
            }]
          })))]
        })
      }
      async onTrackClose(CC) {
        const FC = await this.mutex.acquire(),
          zC = this.trackDatas.find((FC => FC.track === CC));
        zC && (zC.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), FC()
      }
      async finalize() {
        const CC = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const FC of this.trackDatas) FC.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, yC.Q)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const CC = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(CC, 6);
          const FC = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new fz(FC), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, yC.Q)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        CC()
      }
    }
    const Ez = new Uint32Array(256);
    for (let lz = 0; lz < 256; lz++) {
      let CC = lz << 24;
      for (let FC = 0; FC < 8; FC++) CC = 2147483648 & CC ? CC << 1 ^ 79764919 : CC << 1;
      Ez[lz] = CC >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const Qz = new Uint32Array(256);
    for (let lz = 0; lz < 256; lz++) {
      let CC = lz << 24;
      for (let FC = 0; FC < 8; FC++) CC = 2147483648 & CC ? CC << 1 ^ 79764919 : CC << 1;
      Qz[lz] = CC >>> 0 & 4294967295
    }
    const Dz = CC => {
        let FC = 4294967295;
        for (let zC = 0; zC < CC.length; zC++) {
          const IC = CC[zC];
          FC = (FC << 8 ^ Qz[FC >>> 24 ^ IC]) >>> 0
        }
        return FC
      },
      uz = new Uint8Array(16);
    {
      const CC = (0, yC.wd)(uz);
      uz[0] = 0, CC.setUint16(1, 45069, !1), CC.setUint16(3, 1, !1), uz[5] = 193, uz[6] = 0, uz[7] = 0, CC.setUint16(8, 1, !1), CC.setUint16(10, 61440, !1), CC.setUint32(12, Dz(uz.subarray(0, 12)), !1)
    }
    var qz;
    zC(43741);
    ! function(CC) {
      CC[CC.PCM = 1] = "PCM", CC[CC.IEEE_FLOAT = 3] = "IEEE_FLOAT", CC[CC.ALAW = 6] = "ALAW", CC[CC.MULAW = 7] = "MULAW", CC[CC.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(qz || (qz = {}));
    zC(43748), zC(43761), zC(43656);
    class dz {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((CC => wC.p.includes(CC)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((CC => wC.e.includes(CC)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((CC => wC.o.includes(CC)))
      }
      _codecUnsupportedHint(CC) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class hz extends dz {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(CC.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== CC.minimumFragmentDuration && (!(0, yC.Vb)(CC.minimumFragmentDuration) || CC.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== CC.onFtyp && "function" !== typeof CC.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== CC.onMoov && "function" !== typeof CC.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== CC.onMdat && "function" !== typeof CC.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== CC.onMoof && "function" !== typeof CC.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== CC.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(CC.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = CC
      }
      getSupportedTrackCounts() {
        const CC = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: CC
          },
          audio: {
            min: 0,
            max: CC
          },
          subtitle: {
            min: 0,
            max: CC
          },
          total: {
            min: 0,
            max: CC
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
      _createMuxer(CC) {
        return new tz(CC, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Tz extends hz {
      constructor(CC) {
        super(CC)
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
        return [...wC.p, ...wC.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...wC.o]
      }
      _codecUnsupportedHint(CC) {
        return (new Xz).getSupportedCodecs().includes(CC) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class Bz extends hz {
      constructor(CC) {
        super(CC)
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
        return [...wC.p, ...wC.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...wC.o]
      }
    }
    class Xz extends hz {
      constructor(CC) {
        super(CC)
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
        return [...wC.p, ...wC.e]
      }
      _codecUnsupportedHint(CC) {
        return (new Tz).getSupportedCodecs().includes(CC) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class mz extends dz {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.appendOnly && "boolean" !== typeof CC.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== CC.minimumClusterDuration && (!(0, yC.Vb)(CC.minimumClusterDuration) || CC.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== CC.onEbmlHeader && "function" !== typeof CC.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== CC.onSegmentHeader && "function" !== typeof CC.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== CC.onCluster && "function" !== typeof CC.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = CC
      }
      _createMuxer(CC) {
        return new Zz(CC, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const CC = 127;
        return {
          video: {
            min: 0,
            max: CC
          },
          audio: {
            min: 0,
            max: CC
          },
          subtitle: {
            min: 0,
            max: CC
          },
          total: {
            min: 0,
            max: CC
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
        return [...wC.p, ...wC.j, ...wC.n.filter((CC => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(CC))), ...wC.o]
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
    class Lz extends mz {
      constructor(CC) {
        super(CC)
      }
      getSupportedCodecs() {
        return [...wC.p.filter((CC => ["vp8", "vp9", "av1"].includes(CC))), ...wC.e.filter((CC => ["opus", "vorbis"].includes(CC))), ...wC.o]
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
      _codecUnsupportedHint(CC) {
        return (new mz).getSupportedCodecs().includes(CC) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43656: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => UC
    });
    var IC = zC(43661),
      wC = zC(43669),
      cC = zC(43678),
      gC = zC(43761),
      yC = zC(43723),
      kC = zC(43720),
      GC = zC(43703),
      vC = zC(43741),
      pC = zC(43694);
    const nC = ["video", "audio", "subtitle"];
    class MC {
      constructor(CC, FC, zC, IC, wC) {
        this.id = CC, this.output = FC, this.type = zC, this.source = IC, this.metadata = wC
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
      canBePairedWith(CC) {
        if (!(CC instanceof MC)) throw new TypeError("other must be an OutputTrack.");
        if (this === CC) return !1;
        const FC = (0, IC.sd)(this.metadata.group),
          zC = (0, IC.sd)(CC.metadata.group);
        for (const IC of FC) {
          if (this.type !== CC.type && zC.some((CC => IC === CC))) return !0;
          if (zC.some((CC => IC._pairedGroups.has(CC)))) return !0
        }
        return !1
      }
    }
    class NC extends MC {
      constructor(CC, FC, zC, IC) {
        super(CC, FC, "video", zC, IC)
      }
    }
    class iC extends MC {
      constructor(CC, FC, zC, IC) {
        super(CC, FC, "audio", zC, IC)
      }
    }
    class tC extends MC {
      constructor(CC, FC, zC, IC) {
        super(CC, FC, "subtitle", zC, IC)
      }
    }
    class JC {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(CC) {
        if (!(CC instanceof JC)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === CC) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(CC), CC._pairedGroups.add(this)
      }
    }
    const fC = CC => {
      if (!CC || "object" !== typeof CC) throw new TypeError("metadata must be an object.");
      if (void 0 !== CC.languageCode && !(0, IC.Ob)(CC.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== CC.name && "string" !== typeof CC.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== CC.disposition && (0, wC.s)(CC.disposition), void 0 !== CC.maximumPacketCount && (!Number.isInteger(CC.maximumPacketCount) || CC.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== CC.bitrate && (!Number.isFinite(CC.bitrate) || CC.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== CC.averageBitrate && (!Number.isFinite(CC.averageBitrate) || CC.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== CC.group && !(CC.group instanceof JC) && (!Array.isArray(CC.group) || CC.group.some((CC => !(CC instanceof JC))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class UC extends IC.k {
      get target() {
        const CC = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(CC);
        const FC = this._getRootTarget();
        if ((0, IC.Zb)(FC)) throw new TypeError(CC);
        return FC
      }
      constructor(CC) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new JC, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new IC.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (!(CC.format instanceof cC.p)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(CC.target instanceof yC.k || CC.target instanceof yC.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (CC.target instanceof yC.k && this._rememberTarget(CC.target), void 0 !== CC.initTarget && !(CC.initTarget instanceof yC.k) && "function" !== typeof CC.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== CC.onFinalize && "function" !== typeof CC.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = CC.format, this._target = CC.target, this._onFinalize = CC.onFinalize ?? null, this._initTarget = CC.initTarget ?? null, this._initTarget instanceof yC.k && this._rememberTarget(this._initTarget), this._muxer = CC.format._createMuxer(this)
      }
      _getTargetValidated(CC) {
        (0, IC.Q)(this._target instanceof yC.j);
        const FC = this._target.getTarget(CC),
          zC = CC => {
            if (!(CC instanceof yC.k)) throw new TypeError("getTarget must return a Target.");
            return CC
          };
        return (0, IC.Zb)(FC) ? FC.then(zC) : zC(FC)
      }
      async _getTarget(CC) {
        (0, IC.Q)(this._target instanceof yC.j);
        const FC = await this._getTargetValidated(CC);
        return this._emit("target", {
          target: FC,
          request: CC,
          isRoot: CC.isRoot
        }), "canceled" === this.state ? await FC._close() : this._rememberTarget(FC), FC
      }
      _rememberTarget(CC) {
        this._unfinalizedTargets.add(CC), CC.on("finalized", (() => this._unfinalizedTargets.delete(CC)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, IC.Q)(null !== this._initTarget), this._initTarget instanceof yC.k) return this._initTarget;
        const CC = await this._initTarget();
        return "canceled" === this.state ? await CC._close() : this._rememberTarget(CC), CC
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof yC.k) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const CC = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          FC = this._getTargetValidated(CC),
          zC = FC => ("canceled" === this.state ? FC._close() : this._rememberTarget(FC), this._emit("target", {
            target: FC,
            request: CC,
            isRoot: !0
          }), this._rootTarget = FC, FC);
        return (0, IC.Zb)(FC) ? this._rootTargetPromise = FC.then(zC) : zC(FC)
      }
      _getRootWriter(CC) {
        return this._rootWriterPromise ??= (async () => {
          const FC = await this._getRootTarget(),
            zC = new kC.e(FC, "boolean" === typeof CC ? CC : CC(FC));
          return zC.start(), zC
        })()
      }
      addVideoTrack(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(CC instanceof gC.n)) throw new TypeError("source must be a VideoSource.");
        if (fC(FC), void 0 !== FC.rotation && ![0, 90, 180, 270].includes(FC.rotation)) throw new TypeError(`Invalid video rotation: ${FC.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== FC.flip && "boolean" !== typeof FC.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== FC.transformationMatrix && (!Array.isArray(FC.transformationMatrix) || 9 !== FC.transformationMatrix.length || !FC.transformationMatrix.every((CC => Number.isFinite(CC))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== FC.frameRate && (!Number.isFinite(FC.frameRate) || FC.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${FC.frameRate}. Must be a positive number.`);
        if (void 0 !== FC.hasOnlyKeyPackets && "boolean" !== typeof FC.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== FC.canBeTransparent && "boolean" !== typeof FC.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== FC.decoderConfig && (0, pC.V)({
            decoderConfig: FC.decoderConfig
          }, CC._codec), void 0 !== FC.primingPacket) {
          if (!(FC.primingPacket instanceof vC.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === FC.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const zC = {
          ...FC
        };
        return zC.group ??= this.defaultTrackGroup, this._addTrack(new NC(this.tracks.length + 1, this, CC, zC))
      }
      addAudioTrack(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(CC instanceof gC.d)) throw new TypeError("source must be an AudioSource.");
        if (fC(FC), void 0 !== FC.decoderConfig && (0, pC.Q)({
            decoderConfig: FC.decoderConfig
          }, CC._codec), void 0 !== FC.primingPacket) {
          if (!(FC.primingPacket instanceof vC.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === FC.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const zC = {
          ...FC
        };
        return zC.group ??= this.defaultTrackGroup, this._addTrack(new iC(this.tracks.length + 1, this, CC, zC))
      }
      addSubtitleTrack(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(CC instanceof gC.m)) throw new TypeError("source must be a SubtitleSource.");
        fC(FC);
        const zC = {
          ...FC
        };
        return zC.group ??= this.defaultTrackGroup, this._addTrack(new tC(this.tracks.length + 1, this, CC, zC))
      }
      setMetadataTags(CC) {
        if ((0, wC.q)(CC), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = CC
      }
      _addTrack(CC) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (CC.source._connectedTrack) throw new Error("Source is already used for a track.");
        const FC = this.format.getSupportedTrackCounts(),
          zC = this.tracks.reduce(((FC, zC) => FC + (zC.type === CC.type ? 1 : 0)), 0),
          IC = FC[CC.type].max;
        if (zC === IC) throw new Error(0 === IC ? `${this.format._name} does not support ${CC.type} tracks.` : `${this.format._name} does not support more than ${IC} ${CC.type} track` + (1 === IC ? "" : "s") + ".");
        const wC = FC.total.max;
        if (this.tracks.length === wC) throw new Error(`${this.format._name} does not support more than ${wC} tracks` + (1 === wC ? "" : "s") + " in total.");
        if (CC.isVideoTrack()) {
          const FC = this.format.getSupportedVideoCodecs();
          if (0 === FC.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(CC.source._codec));
          if (!FC.includes(CC.source._codec)) throw new Error(`Codec '${CC.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${FC.map((CC=>`'${CC}'`)).join(", ")}.` + this.format._codecUnsupportedHint(CC.source._codec))
        } else if (CC.isAudioTrack()) {
          const FC = this.format.getSupportedAudioCodecs();
          if (0 === FC.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(CC.source._codec));
          if (!FC.includes(CC.source._codec)) throw new Error(`Codec '${CC.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${FC.map((CC=>`'${CC}'`)).join(", ")}.` + this.format._codecUnsupportedHint(CC.source._codec))
        } else if (CC.isSubtitleTrack()) {
          const FC = this.format.getSupportedSubtitleCodecs();
          if (0 === FC.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(CC.source._codec));
          if (!FC.includes(CC.source._codec)) throw new Error(`Codec '${CC.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${FC.map((CC=>`'${CC}'`)).join(", ")}.` + this.format._codecUnsupportedHint(CC.source._codec))
        }
        return this.tracks.push(CC), CC.source._connectedTrack = CC, CC
      }
      hasEnoughTracks() {
        const CC = this.format.getSupportedTrackCounts();
        for (const zC of nC) {
          if (this.tracks.reduce(((CC, FC) => CC + (FC.type === zC ? 1 : 0)), 0) < CC[zC].min) return !1
        }
        const FC = CC.total.min;
        return !(this.tracks.length < FC)
      }
      async start() {
        const CC = this.format.getSupportedTrackCounts();
        for (const zC of nC) {
          const FC = this.tracks.reduce(((CC, FC) => CC + (FC.type === zC ? 1 : 0)), 0),
            IC = CC[zC].min;
          if (FC < IC) throw new Error(IC === CC[zC].max ? `${this.format._name} requires exactly ${IC} ${zC} track${1===IC?"":"s"}.` : `${this.format._name} requires at least ${IC} ${zC} track${1===IC?"":"s"}.`)
        }
        const FC = CC.total.min;
        if (this.tracks.length < FC) throw new Error(FC === CC.total.max ? `${this.format._name} requires exactly ${FC} track` + (1 === FC ? "" : "s") + "." : `${this.format._name} requires at least ${FC} track` + (1 === FC ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (GC.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const CC = this._mutex.acquire();
          try {
            await this._muxer.start();
            const CC = this.tracks.map((CC => CC.source._start()));
            await Promise.all(CC)
          } finally {
            (await CC)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const CC = await this._mutex.acquire();
          try {
            const CC = this.tracks.map((CC => CC.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(CC), await Promise.all([...this._unfinalizedTargets].map((CC => CC._close()))), this._unfinalizedTargets.clear()
          } finally {
            CC()
          }
        })() : void("finalized" === this.state && GC.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (GC.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const CC = await this._mutex.acquire();
          try {
            const CC = this.tracks.map((CC => CC.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(CC), await this._muxer.finalize(), this._rootWriterPromise) {
              const CC = await this._rootWriterPromise;
              CC.finalized || (await CC.flush(), await CC.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (FC) {
            throw this.state = "canceled", FC
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((CC => CC._close().catch((() => {}))))), this._unfinalizedTargets.clear(), CC()
          }
        })()
      }
    }
  },
  43741: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    var IC = zC(43661);
    const wC = new Uint8Array(0);
    class cC {
      constructor(CC, FC, zC, IC) {
        let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          gC = arguments.length > 5 ? arguments[5] : void 0,
          yC = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = CC, this.type = FC, this.timestamp = zC, this.duration = IC, this.sequenceNumber = cC, CC === wC && void 0 === gC) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === gC && (gC = CC.byteLength), !(CC instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== FC && "delta" !== FC) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(zC)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(IC) || IC < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(cC)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(gC) || gC < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== yC && ("object" !== typeof yC || !yC)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== yC?.alpha && !(yC.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== yC?.alphaByteLength && (!Number.isInteger(yC.alphaByteLength) || yC.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = gC, this.sideData = yC ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === wC
      }
      get microsecondTimestamp() {
        return Math.trunc(IC.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(IC.x * this.duration)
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
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: CC,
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
      static fromEncodedChunk(CC, FC) {
        if (!(CC instanceof EncodedVideoChunk || CC instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const zC = new Uint8Array(CC.byteLength);
        return CC.copyTo(zC), new cC(zC, CC.type, CC.timestamp / 1e6, (CC.duration ?? 0) / 1e6, void 0, void 0, FC)
      }
      clone(CC) {
        if (void 0 !== CC && ("object" !== typeof CC || null === CC)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== CC?.data && !(CC.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== CC?.type && "key" !== CC.type && "delta" !== CC.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== CC?.timestamp && !Number.isFinite(CC.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== CC?.duration && !Number.isFinite(CC.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== CC?.sequenceNumber && !Number.isFinite(CC.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== CC?.sideData && ("object" !== typeof CC.sideData || null === CC.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new cC(CC?.data ?? this.data, CC?.type ?? this.type, CC?.timestamp ?? this.timestamp, CC?.duration ?? this.duration, CC?.sequenceNumber ?? this.sequenceNumber, this.byteLength, CC?.sideData ?? this.sideData)
      }
    }
  },
  43753: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => EC,
      i: () => MC,
      k: () => BC,
      l: () => hC,
      p: () => PC
    });
    var IC = zC(43661),
      wC = zC(43703),
      cC = function(CC, FC, zC) {
        if (null !== FC && void 0 !== FC) {
          if ("object" !== typeof FC && "function" !== typeof FC) throw new TypeError("Object expected.");
          var IC, wC;
          if (zC) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            IC = FC[Symbol.asyncDispose]
          }
          if (void 0 === IC) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            IC = FC[Symbol.dispose], zC && (wC = IC)
          }
          if ("function" !== typeof IC) throw new TypeError("Object not disposable.");
          wC && (IC = function() {
            try {
              wC.call(this)
            } catch (CC) {
              return Promise.reject(CC)
            }
          }), CC.stack.push({
            value: FC,
            dispose: IC,
            async: zC
          })
        } else zC && CC.stack.push({
          async: !0
        });
        return FC
      },
      gC = function(CC) {
        return function(FC) {
          function zC(zC) {
            FC.error = FC.hasError ? new CC(zC, FC.error, "An error was suppressed during disposal.") : zC, FC.hasError = !0
          }
          var IC, wC = 0;
          return function CC() {
            for (; IC = FC.stack.pop();) try {
              if (!IC.async && 1 === wC) return wC = 0, FC.stack.push(IC), Promise.resolve().then(CC);
              if (IC.dispose) {
                var cC = IC.dispose.call(IC.value);
                if (IC.async) return wC |= 2, Promise.resolve(cC).then(CC, (function(FC) {
                  return zC(FC), CC()
                }))
              } else wC |= 1
            } catch (gC) {
              zC(gC)
            }
            if (1 === wC) return FC.hasError ? Promise.reject(FC.error) : Promise.resolve();
            if (FC.hasError) throw FC.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(CC, FC, zC) {
        var IC = new Error(zC);
        return IC.name = "SuppressedError", IC.error = CC, IC.suppressed = FC, IC
      });
    (0, IC.Dc)();
    let yC = -1 / 0,
      kC = -1 / 0,
      GC = null;
    "undefined" !== typeof FinalizationRegistry && (GC = new FinalizationRegistry((CC => {
      const FC = performance.now();
      "video" === CC.type ? (FC - yC >= 1e3 && (wC.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), yC = FC), "undefined" !== typeof VideoFrame && CC.data instanceof VideoFrame && CC.data.close()) : (FC - kC >= 1e3 && (wC.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), kC = FC), "undefined" !== typeof AudioData && CC.data instanceof AudioData && CC.data.close())
    })));
    class vC {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const pC = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      nC = new Set(pC);
    class MC {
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
        return Math.trunc(IC.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(IC.x * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(CC, FC) {
        if (this._closed = !1, CC instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && CC instanceof SharedArrayBuffer || ArrayBuffer.isView(CC)) {
          if (!FC || "object" !== typeof FC) throw new TypeError("init must be an object.");
          if (void 0 === FC.format || !nC.has(FC.format)) throw new TypeError("init.format must be one of: " + pC.join(", "));
          if (!Number.isInteger(FC.codedWidth) || FC.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(FC.codedHeight) || FC.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== FC.rotation && ![0, 90, 180, 270].includes(FC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== FC.flip && "boolean" !== typeof FC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(FC.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== FC.duration && (!Number.isFinite(FC.duration) || FC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== FC.layout) {
            if (!Array.isArray(FC.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const CC of FC.layout) {
              if (!CC || "object" !== typeof CC || Array.isArray(CC)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(CC.offset) || CC.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(CC.stride) || CC.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== FC.visibleRect && (0, IC.Ed)(FC.visibleRect, "init.visibleRect"), void 0 !== FC.displayWidth && (!Number.isInteger(FC.displayWidth) || FC.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== FC.displayHeight && (!Number.isInteger(FC.displayHeight) || FC.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== FC.displayWidth !== (void 0 !== FC.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = FC.format, this.rotation = FC.rotation ?? 0, this.flip = FC.flip ?? !1, this.timestamp = FC.timestamp, this.duration = FC.duration ?? 0;
          const zC = FC.layout ?? VC(FC.format, FC.codedWidth, FC.codedHeight);
          let wC = FC.colorSpace ?? null;
          null === wC && (wC = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: FC.visibleRect?.left ?? 0,
            top: FC.visibleRect?.top ?? 0,
            width: FC.visibleRect?.width ?? FC.codedWidth,
            height: FC.visibleRect?.height ?? FC.codedHeight
          }, void 0 !== FC.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? FC.displayWidth : FC.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? FC.displayHeight : FC.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = FC._doNotCopy ? (0, IC.yd)(CC) : (0, IC.yd)(CC).slice(), this._layout = zC, this.colorSpace = new fC(wC)
        } else if ("undefined" !== typeof VideoFrame && CC instanceof VideoFrame) {
          if (void 0 !== FC?.rotation && ![0, 90, 180, 270].includes(FC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== FC?.flip && "boolean" !== typeof FC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== FC?.timestamp && !Number.isFinite(FC?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== FC?.duration && (!Number.isFinite(FC.duration) || FC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== FC?.visibleRect && (0, IC.Ed)(FC.visibleRect, "init.visibleRect"), this._data = CC, this._layout = null, this.format = CC.format, this.visibleRect = {
            left: CC.visibleRect?.x ?? 0,
            top: CC.visibleRect?.y ?? 0,
            width: CC.visibleRect?.width ?? CC.codedWidth,
            height: CC.visibleRect?.height ?? CC.codedHeight
          }, this.rotation = FC?.rotation ?? 0, this.flip = FC?.flip ?? !1, this.squarePixelWidth = CC.displayWidth, this.squarePixelHeight = CC.displayHeight, this.timestamp = FC?.timestamp ?? CC.timestamp / 1e6, this.duration = FC?.duration ?? (CC.duration ?? 0) / 1e6, this.colorSpace = new fC(CC.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && CC instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && CC instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && CC instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && CC instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && CC instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && CC instanceof OffscreenCanvas) {
          if (!FC || "object" !== typeof FC) throw new TypeError("init must be an object.");
          if (void 0 !== FC.rotation && ![0, 90, 180, 270].includes(FC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== FC.flip && "boolean" !== typeof FC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(FC.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== FC.duration && (!Number.isFinite(FC.duration) || FC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== FC.visibleRect && (0, IC.Ed)(FC.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new MC(new VideoFrame(CC, {
            timestamp: Math.trunc(FC.timestamp * IC.x),
            duration: Math.trunc((FC.duration ?? 0) * IC.x) || void 0,
            visibleRect: FC.visibleRect && {
              x: FC.visibleRect.left,
              y: FC.visibleRect.top,
              width: FC.visibleRect.width,
              height: FC.visibleRect.height
            }
          }), FC);
          let zC = 0,
            wC = 0;
          if ("naturalWidth" in CC ? (zC = CC.naturalWidth, wC = CC.naturalHeight) : "videoWidth" in CC ? (zC = CC.videoWidth, wC = CC.videoHeight) : "width" in CC && (zC = Number(CC.width), wC = Number(CC.height)), !zC || !wC) throw new TypeError("Could not determine dimensions.");
          const cC = FC.visibleRect ?? {
              left: 0,
              top: 0,
              width: zC,
              height: wC
            },
            gC = new OffscreenCanvas(cC.width, cC.height),
            yC = gC.getContext("2d", {
              alpha: (0, IC.Mb)(),
              willReadFrequently: !0
            });
          if (!yC) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          yC.drawImage(CC, -cC.left, -cC.top), this._data = gC, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: cC.width,
            height: cC.height
          }, this.squarePixelWidth = cC.width, this.squarePixelHeight = cC.height, this.rotation = FC.rotation ?? 0, this.flip = FC.flip ?? !1, this.timestamp = FC.timestamp, this.duration = FC.duration ?? 0, this.colorSpace = new fC({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(CC instanceof vC)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!FC || "object" !== typeof FC) throw new TypeError("init must be an object.");
          if (void 0 !== FC.rotation && ![0, 90, 180, 270].includes(FC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== FC.flip && "boolean" !== typeof FC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(FC.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== FC.duration && (!Number.isFinite(FC.duration) || FC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = CC, CC._referenceCount++, this.format = CC.getFormat(), null !== this.format && !pC.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: CC.getCodedWidth(),
              height: CC.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = CC.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = CC.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = FC.rotation ?? 0, this.flip = FC.flip ?? !1, this.timestamp = FC.timestamp, this.duration = FC.duration ?? 0, this.colorSpace = CC.getColorSpace()
        }
        this.encodeOptions = FC?.encodeOptions ?? {}, this.pixelAspectRatio = (0, IC.ld)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), GC?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, IC.Q)(null !== this._data), this._data instanceof vC ? new MC(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : UC(this._data) ? new MC(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, IC.Q)(this._layout), new MC(this._data, {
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
        })) : new MC(this._data, {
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
        this._closed || (GC?.unregister(this), this._data instanceof vC ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : UC(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (WC(CC), this._closed) throw new Error("VideoSample is closed.");
        if (null == (CC.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (UC(this._data)) return this._data.allocationSize(CC);
        return HC(this, CC).allocationSize
      }
      async copyTo(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, IC.Bb)(CC)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (WC(FC), this._closed) throw new Error("VideoSample is closed.");
        if (null == (FC.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, IC.Q)(null !== this._data), UC(this._data)) return this._data.copyTo(CC, FC);
        if (FC.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(FC.format)) {
          if (!(this._data instanceof vC)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const zC = this.toVideoFrame(),
              IC = await zC.copyTo(CC, FC);
            return zC.close(), IC
          } {
            const zC = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const IC = cC(zC, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, FC.colorSpace ?? "srgb"), !1);
              if (!(IC instanceof MC)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(IC.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${IC.format}' instead.`);
              return await IC.copyTo(CC, FC)
            } catch (nC) {
              zC.error = nC, zC.hasError = !0
            } finally {
              gC(zC)
            }
          }
        }
        const zC = HC(this, FC);
        (0, IC.Q)(this.format);
        const wC = (0, IC.yd)(CC);
        if (wC.byteLength < zC.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${zC.allocationSize}, Available: ${wC.byteLength}`);
        const yC = aC(this.format);
        let kC;
        if (this._data instanceof vC) {
          let CC = this._data.getDataPlanes();
          if ((0, IC.Zb)(CC) && (CC = await CC), !Array.isArray(CC) || CC.some((CC => !(CC.data instanceof Uint8Array) || !Number.isInteger(CC.stride) || CC.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          kC = CC
        } else if (this._data instanceof Uint8Array)(0, IC.Q)(this._layout), (0, IC.Q)(this._layout.length === yC.length), kC = this._layout.map(((CC, FC) => {
          const zC = Math.ceil(this.codedHeight / yC[FC].heightDivisor);
          return {
            data: this._data.subarray(CC.offset, CC.offset + CC.stride * zC),
            stride: CC.stride
          }
        }));
        else {
          const CC = this._data.getContext("2d");
          (0, IC.Q)(CC);
          const FC = CC.getImageData(0, 0, this.codedWidth, this.codedHeight);
          kC = [{
            data: (0, IC.yd)(FC.data),
            stride: 4 * this.codedWidth
          }]
        }
        const GC = [],
          pC = yC.length;
        for (let IC = 0; IC < pC; IC++) {
          const CC = zC.computedLayouts[IC],
            FC = kC[IC].stride,
            cC = kC[IC].data;
          let gC = CC.sourceTop * FC;
          gC += CC.sourceLeftBytes;
          let yC = CC.destinationOffset;
          const vC = CC.sourceWidthBytes,
            pC = {
              offset: yC,
              stride: CC.destinationStride
            };
          for (let zC = 0; zC < CC.sourceHeight; zC++) {
            if (gC + vC > cC.byteLength) throw new Error("Source buffer OOB read.");
            if (yC + vC > wC.byteLength) throw new Error("Destination buffer OOB write.");
            const zC = cC.subarray(gC, gC + vC);
            wC.set(zC, yC), gC += FC, yC += CC.destinationStride
          }
          GC.push(pC)
        }
        if (void 0 !== FC.format) {
          const CC = this.format.startsWith("RGB") !== FC.format.startsWith("RGB"),
            IC = this.format.includes("X") && FC.format.includes("A");
          if (CC || IC)
            for (let FC = 0; FC < zC.allocationSize; FC += 4) {
              if (CC) {
                const CC = wC[FC],
                  zC = wC[FC + 2];
                wC[FC] = zC, wC[FC + 2] = CC
              }
              IC && (wC[FC + 3] = 255)
            }
        }
        return GC
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, IC.Q)(null !== this._data), this._data instanceof vC) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const CC = this._data.getDataPlanes();
          if ((0, IC.Zb)(CC)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const FC = CC.reduce(((CC, FC) => CC + FC.data.byteLength), 0),
            zC = new Uint8Array(FC);
          let wC = 0;
          const cC = [];
          for (const IC of CC) zC.set(IC.data, wC), cC.push(wC), wC += IC.data.byteLength;
          return new VideoFrame(zC, {
            format: this.format,
            layout: CC.map(((CC, FC) => ({
              offset: cC[FC],
              stride: CC.stride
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
        return UC(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, IC.Q)(this._layout), new VideoFrame(this._data, {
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
      draw(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        let GC = 0,
          vC = 0,
          pC = this.displayWidth,
          nC = this.displayHeight,
          MC = 0,
          NC = 0,
          iC = this.displayWidth,
          tC = this.displayHeight;
        if (void 0 !== cC ? (GC = FC, vC = zC, pC = IC, nC = wC, MC = cC, NC = gC, void 0 !== yC ? (iC = yC, tC = kC) : (iC = pC, tC = nC)) : (MC = FC, NC = zC, void 0 !== IC && (iC = IC, tC = wC)), !("undefined" !== typeof CanvasRenderingContext2D && CC instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && CC instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(GC)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(vC)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(pC) || pC < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(nC) || nC < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(MC)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(NC)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(iC) || iC < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(tC) || tC < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: GC,
          sy: vC,
          sWidth: pC,
          sHeight: nC
        } = this._unmapSourceRegion(GC, vC, pC, nC, this.rotation, this.flip));
        const JC = this.toCanvasImageSource();
        CC.save();
        const fC = MC + iC / 2,
          UC = NC + tC / 2;
        CC.translate(fC, UC), this.flip && CC.scale(-1, 1), CC.rotate(this.rotation * Math.PI / 180);
        const SC = this.rotation % 180 === 0 ? 1 : iC / tC;
        CC.scale(1 / SC, SC), CC.drawImage(JC, GC, vC, pC, nC, -iC / 2, -tC / 2, iC, tC), CC.restore()
      }
      drawWithFit(CC, FC) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && CC instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && CC instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!FC || "object" !== typeof FC) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(FC.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== FC.rotation && ![0, 90, 180, 270].includes(FC.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== FC.flip && "boolean" !== typeof FC.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== FC.crop && PC(FC.crop, "options.");
        const zC = CC.canvas.width,
          IC = CC.canvas.height,
          wC = FC.rotation ?? this.rotation,
          cC = FC.flip ?? this.flip,
          [gC, yC] = wC % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let kC, GC, vC, pC, nC = FC.crop;
        nC && (nC = SC(nC, gC, yC));
        const {
          sx: MC,
          sy: NC,
          sWidth: iC,
          sHeight: tC
        } = this._unmapSourceRegion(FC.crop?.left ?? 0, FC.crop?.top ?? 0, FC.crop?.width ?? gC, FC.crop?.height ?? yC, wC, cC);
        if ("fill" === FC.fit) kC = 0, GC = 0, vC = zC, pC = IC;
        else {
          const [CC, wC] = FC.crop ? [FC.crop.width, FC.crop.height] : [gC, yC], cC = "contain" === FC.fit ? Math.min(zC / CC, IC / wC) : Math.max(zC / CC, IC / wC);
          vC = CC * cC, pC = wC * cC, kC = (zC - vC) / 2, GC = (IC - pC) / 2
        }
        CC.save();
        const JC = wC % 180 === 0 ? 1 : vC / pC;
        CC.translate(zC / 2, IC / 2), cC && CC.scale(-1, 1), CC.rotate(wC * Math.PI / 180), CC.scale(1 / JC, JC), CC.translate(-zC / 2, -IC / 2), CC.drawImage(this.toCanvasImageSource(), MC, NC, iC, tC, kC, GC, vC, pC), CC.restore()
      }
      _unmapSourceRegion(CC, FC, zC, IC, wC, cC) {
        if (cC) {
          CC = (wC % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - CC - zC
        }
        return 90 === wC ? [CC, FC, zC, IC] = [FC, this.squarePixelHeight - CC - zC, IC, zC] : 180 === wC ? [CC, FC] = [this.squarePixelWidth - CC - zC, this.squarePixelHeight - FC - IC] : 270 === wC && ([CC, FC, zC, IC] = [this.squarePixelWidth - FC - IC, CC, IC, zC]), {
          sx: CC,
          sy: FC,
          sWidth: zC,
          sHeight: IC
        }
      }
      _drawWithFitAndMipmapping(CC, FC, zC) {
        const IC = CC.width,
          wC = CC.height,
          [cC, gC] = zC.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          yC = zC.crop ? zC.crop.width : cC,
          kC = zC.crop ? zC.crop.height : gC;
        let GC = 0;
        2 * IC < yC && 2 * wC < kC && (GC = Math.floor(Math.log2(Math.min(yC / IC, kC / wC))));
        const vC = IC * 2 ** GC,
          pC = wC * 2 ** GC,
          {
            canvas: nC,
            context: MC,
            isNew: NC
          } = GC > 0 ? JC(vC, pC) : {
            canvas: CC,
            context: FC,
            isNew: zC.targetIsFresh
          };
        MC.imageSmoothingQuality = "high", zC.fillBlack ? (MC.fillStyle = "black", MC.fillRect(0, 0, vC, pC)) : NC || MC.clearRect(0, 0, vC, pC), this.drawWithFit(MC, {
          fit: zC.fit,
          rotation: zC.rotation,
          flip: zC.flip,
          crop: zC.crop
        }), MC.globalCompositeOperation = "copy";
        for (let iC = GC; iC > 1; iC--) {
          const CC = IC * 2 ** iC,
            FC = wC * 2 ** iC;
          MC.drawImage(nC, 0, 0, CC, FC, 0, 0, CC / 2, FC / 2)
        }
        MC.globalCompositeOperation = "source-over", GC > 0 && (FC.imageSmoothingQuality = "high", FC.globalCompositeOperation = "copy", FC.drawImage(nC, 0, 0, 2 * IC, 2 * wC, 0, 0, IC, wC), FC.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, IC.Q)(null !== this._data), this._data instanceof vC || this._data instanceof Uint8Array) {
          const CC = this.toVideoFrame();
          return queueMicrotask((() => CC.close())), CC
        }
        return this._data
      }
      async transform(CC) {
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.width && (!Number.isInteger(CC.width) || CC.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== CC.height && (!Number.isInteger(CC.height) || CC.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== CC.roundDimensionsTo && (!Number.isInteger(CC.roundDimensionsTo) || CC.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== CC.fit && !["fill", "contain", "cover"].includes(CC.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== CC.width && void 0 !== CC.height && void 0 === CC.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== CC.rotate && ![0, 90, 180, 270].includes(CC.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== CC.flip && "boolean" !== typeof CC.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== CC.crop && PC(CC.crop, "options."), void 0 !== CC.alpha && !["keep", "discard"].includes(CC.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: FC,
          flip: zC
        } = (0, IC.hb)(this.rotation, this.flip, CC.rotate ?? 0, CC.flip ?? !1), [wC, cC] = FC % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let gC = CC.crop;
        gC && (gC = SC(gC, wC, cC));
        const yC = gC ? gC.width : wC,
          kC = gC ? gC.height : cC,
          GC = yC / kC;
        let vC, pC;
        void 0 !== CC.width && void 0 === CC.height ? (vC = CC.width, pC = vC / GC) : void 0 === CC.width && void 0 !== CC.height ? (pC = CC.height, vC = pC * GC) : void 0 !== CC.width && void 0 !== CC.height ? (vC = CC.width, pC = CC.height) : (vC = yC, pC = kC), vC = (0, IC.Zc)(vC, CC.roundDimensionsTo ?? 1), pC = (0, IC.Zc)(pC, CC.roundDimensionsTo ?? 1);
        const nC = {
          width: vC,
          height: pC,
          fit: CC.fit ?? "fill",
          rotation: FC,
          flip: zC,
          crop: gC ?? {
            left: 0,
            top: 0,
            width: wC,
            height: cC
          },
          alpha: CC.alpha ?? "keep"
        };
        for (const MC of NC) {
          let CC = MC(this, nC);
          if ((0, IC.Zb)(CC) && (CC = await CC), null !== CC) return CC
        }
        const {
          canvas: iC,
          context: tC,
          isNew: fC
        } = JC(nC.width, nC.height);
        return this._drawWithFitAndMipmapping(iC, tC, {
          fit: nC.fit,
          rotation: nC.rotation,
          flip: nC.flip,
          crop: nC.crop,
          targetIsFresh: fC,
          fillBlack: "discard" === nC.alpha
        }), new MC(iC, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(CC) {
        if (![0, 90, 180, 270].includes(CC)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = CC
      }
      setFlip(CC) {
        if ("boolean" !== typeof CC) throw new TypeError("newFlip must be a boolean.");
        this.flip = CC
      }
      setTimestamp(CC) {
        if (!Number.isFinite(CC)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = CC
      }
      setDuration(CC) {
        if (!Number.isFinite(CC) || CC < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = CC
      }
      setEncodeOptions(CC) {
        if (!CC || "object" !== typeof CC) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = CC
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const NC = [],
      iC = [];
    let tC = 0;
    const JC = (CC, FC) => {
      for (const IC of iC)
        if (IC.canvas.width === CC && IC.canvas.height === FC) return IC.age = tC++, {
          canvas: IC.canvas,
          context: IC.context,
          isNew: !1
        };
      let zC;
      if ("undefined" !== typeof OffscreenCanvas) zC = new OffscreenCanvas(CC, FC);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        zC = document.createElement("canvas"), zC.width = CC, zC.height = FC
      }
      const wC = zC.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!wC) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return iC.length >= 3 && iC.splice((0, IC.J)(iC, (CC => CC.age)), 1), iC.push({
        canvas: zC,
        context: wC,
        age: tC++
      }), {
        canvas: zC,
        context: wC,
        isNew: !0
      }
    };
    class fC {
      constructor(CC) {
        if (void 0 !== CC) {
          if (!CC || "object" !== typeof CC) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const FC = Object.keys(IC.f);
          if (null != CC.primaries && !FC.includes(CC.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${FC.join(", ")}.`);
          const zC = Object.keys(IC.y);
          if (null != CC.transfer && !zC.includes(CC.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${zC.join(", ")}.`);
          const wC = Object.keys(IC.r);
          if (null != CC.matrix && !wC.includes(CC.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${wC.join(", ")}.`);
          if (null != CC.fullRange && "boolean" !== typeof CC.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = CC?.primaries ?? null, this.transfer = CC?.transfer ?? null, this.matrix = CC?.matrix ?? null, this.fullRange = CC?.fullRange ?? null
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
    const UC = CC => "undefined" !== typeof VideoFrame && CC instanceof VideoFrame,
      SC = (CC, FC, zC) => {
        const wC = Math.min(CC.left, FC),
          cC = Math.min(CC.top, zC),
          gC = Math.min(CC.width, FC - wC),
          yC = Math.min(CC.height, zC - cC);
        return (0, IC.Q)(gC >= 0), (0, IC.Q)(yC >= 0), {
          left: wC,
          top: cC,
          width: gC,
          height: yC
        }
      },
      PC = (CC, FC) => {
        if (!CC || "object" !== typeof CC) throw new TypeError(FC + "crop, when provided, must be an object.");
        if (!Number.isInteger(CC.left) || CC.left < 0) throw new TypeError(FC + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(CC.top) || CC.top < 0) throw new TypeError(FC + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(CC.width) || CC.width < 0) throw new TypeError(FC + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(CC.height) || CC.height < 0) throw new TypeError(FC + "crop.height must be a non-negative integer.")
      },
      WC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.colorSpace && !["display-p3", "srgb"].includes(CC.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== CC.format && "string" !== typeof CC.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== CC.layout) {
          if (!Array.isArray(CC.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const FC of CC.layout) {
            if (!FC || "object" !== typeof FC) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(FC.offset) || FC.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(FC.stride) || FC.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== CC.rect) {
          if (!CC.rect || "object" !== typeof CC.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== CC.rect.x && (!Number.isInteger(CC.rect.x) || CC.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== CC.rect.y && (!Number.isInteger(CC.rect.y) || CC.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== CC.rect.width && (!Number.isInteger(CC.rect.width) || CC.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== CC.rect.height && (!Number.isInteger(CC.rect.height) || CC.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      VC = (CC, FC, zC) => {
        const IC = aC(CC),
          wC = [];
        let cC = 0;
        for (const gC of IC) {
          const CC = Math.ceil(FC / gC.widthDivisor),
            IC = Math.ceil(zC / gC.heightDivisor),
            yC = CC * gC.sampleBytes,
            kC = yC * IC;
          wC.push({
            offset: cC,
            stride: yC
          }), cC += kC
        }
        return wC
      },
      aC = CC => {
        const FC = (CC, FC, zC, IC, wC) => {
          const cC = [{
            sampleBytes: CC,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: FC,
            widthDivisor: zC,
            heightDivisor: IC
          }, {
            sampleBytes: FC,
            widthDivisor: zC,
            heightDivisor: IC
          }];
          return wC && cC.push({
            sampleBytes: CC,
            widthDivisor: 1,
            heightDivisor: 1
          }), cC
        };
        switch (CC) {
          case "I420":
            return FC(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return FC(2, 2, 2, 2, !1);
          case "I420A":
            return FC(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return FC(2, 2, 2, 2, !0);
          case "I422":
            return FC(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return FC(2, 2, 2, 1, !1);
          case "I422A":
            return FC(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return FC(2, 2, 2, 1, !0);
          case "I444":
            return FC(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return FC(2, 2, 1, 1, !1);
          case "I444A":
            return FC(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return FC(2, 2, 1, 1, !0);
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
            (0, IC.N)(CC), (0, IC.Q)(!1)
        }
      },
      HC = (CC, FC) => {
        const zC = {
            left: 0,
            top: 0,
            width: CC.codedWidth,
            height: CC.codedHeight
          },
          IC = FC.rect,
          wC = RC(zC, IC, CC.codedWidth, CC.codedHeight, CC.format),
          cC = FC.layout;
        let gC;
        if (FC.format && FC.format !== CC.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(FC.format)) throw new Error("NotSupportedError: Invalid destination format.");
          gC = FC.format
        } else gC = CC.format;
        return bC(wC, gC, cC)
      },
      RC = (CC, FC, zC, IC, wC) => {
        const cC = {
          ...CC
        };
        if (void 0 !== FC) {
          if (0 === FC.width || 0 === FC.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((FC.x || 0) + (FC.width || 0) > zC) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((FC.y || 0) + (FC.height || 0) > IC) throw new TypeError("visibleRect exceeds codedHeight.");
          cC.x = FC.x || 0, cC.y = FC.y || 0, cC.width = FC.width || 0, cC.height = FC.height || 0
        }
        if (!OC(wC, cC)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return cC
      },
      OC = (CC, FC) => {
        if (null === CC) return !0;
        const zC = aC(CC);
        for (let IC = 0; IC < zC.length; IC++) {
          const CC = zC[IC],
            wC = CC.widthDivisor,
            cC = CC.heightDivisor;
          if ((FC.x || 0) % wC !== 0) return !1;
          if ((FC.y || 0) % cC !== 0) return !1
        }
        return !0
      },
      bC = (CC, FC, zC) => {
        const IC = aC(FC),
          wC = IC.length;
        if (void 0 !== zC && zC.length !== wC) throw new TypeError(`Layout must have ${wC} planes.`);
        let cC = 0;
        const gC = [],
          yC = [];
        for (let kC = 0; kC < wC; kC++) {
          const FC = IC[kC],
            wC = FC.sampleBytes,
            GC = FC.widthDivisor,
            vC = FC.heightDivisor,
            pC = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (pC.sourceTop = Math.ceil(Math.trunc(CC.y || 0) / vC), pC.sourceHeight = Math.ceil(Math.trunc(CC.height || 0) / vC), pC.sourceLeftBytes = Math.floor(Math.trunc(CC.x || 0) / GC) * wC, pC.sourceWidthBytes = Math.floor(Math.trunc(CC.width || 0) / GC) * wC, void 0 !== zC) {
            const CC = zC[kC];
            if (CC.stride < pC.sourceWidthBytes) throw new TypeError(`Stride for plane ${kC} is too small.`);
            pC.destinationOffset = CC.offset, pC.destinationStride = CC.stride
          } else pC.destinationOffset = cC, pC.destinationStride = pC.sourceWidthBytes;
          const nC = pC.destinationStride * pC.sourceHeight + pC.destinationOffset;
          if (nC > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          yC.push(nC), cC = Math.max(cC, nC);
          for (let CC = 0; CC < kC; CC++) {
            const FC = gC[CC];
            if (!(yC[kC] <= FC.destinationOffset || yC[CC] <= pC.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          gC.push(pC)
        }
        return {
          allocationSize: cC,
          computedLayouts: gC
        }
      },
      xC = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class ZC {
      constructor() {
        this._referenceCount = 0
      }
    }
    class EC {
      get microsecondTimestamp() {
        return Math.trunc(IC.x * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(IC.x * this.duration)
      }
      constructor(CC) {
        if (this._closed = !1, dC(CC)) {
          if (null === CC.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = CC, this.format = CC.format, this.sampleRate = CC.sampleRate, this.numberOfFrames = CC.numberOfFrames, this.numberOfChannels = CC.numberOfChannels, this.timestamp = CC.timestamp / 1e6, this.duration = CC.numberOfFrames / CC.sampleRate
        } else if (CC instanceof ZC) {
          if (this._data = CC, CC._referenceCount++, this.format = CC.getFormat(), !xC.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = CC.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = CC.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = CC.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = CC.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!CC || "object" !== typeof CC) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!xC.has(CC.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(CC.sampleRate) || CC.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(CC.numberOfChannels) || 0 === CC.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(CC?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const FC = CC.data.byteLength / (QC(CC.format) * CC.numberOfChannels);
          if (!Number.isInteger(FC)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let zC;
          if (this.format = CC.format, this.sampleRate = CC.sampleRate, this.numberOfFrames = FC, this.numberOfChannels = CC.numberOfChannels, this.timestamp = CC.timestamp, this.duration = FC / CC.sampleRate, CC.data instanceof ArrayBuffer) zC = new Uint8Array(CC.data);
          else {
            if (!ArrayBuffer.isView(CC.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            zC = new Uint8Array(CC.data.buffer, CC.data.byteOffset, CC.data.byteLength)
          }
          const IC = this.numberOfFrames * this.numberOfChannels * QC(this.format);
          if (zC.byteLength < IC) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = zC
        }
        GC?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(CC) {
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (!Number.isInteger(CC.planeIndex) || CC.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== CC.format && !xC.has(CC.format)) throw new TypeError("Invalid format.");
        if (void 0 !== CC.frameOffset && (!Number.isInteger(CC.frameOffset) || CC.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== CC.frameCount && (!Number.isInteger(CC.frameCount) || CC.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const FC = CC.format ?? this.format,
          zC = CC.frameOffset ?? 0;
        if (zC >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const IC = void 0 !== CC.frameCount ? CC.frameCount : this.numberOfFrames - zC;
        if (IC > this.numberOfFrames - zC) throw new RangeError("frameCount out of range");
        const wC = QC(FC),
          cC = DC(FC);
        if (cC && CC.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!cC && 0 !== CC.planeIndex) throw new RangeError("planeIndex out of range");
        return (cC ? IC : IC * this.numberOfChannels) * wC
      }
      copyTo(CC, FC) {
        if (!(0, IC.Bb)(CC)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!FC || "object" !== typeof FC) throw new TypeError("options must be an object.");
        if (!Number.isInteger(FC.planeIndex) || FC.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== FC.format && !xC.has(FC.format)) throw new TypeError("Invalid format.");
        if (void 0 !== FC.frameOffset && (!Number.isInteger(FC.frameOffset) || FC.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== FC.frameCount && (!Number.isInteger(FC.frameCount) || FC.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: zC,
          frameCount: wC,
          frameOffset: cC
        } = FC;
        let {
          planeIndex: gC
        } = FC, yC = this.format;
        const kC = zC ?? this.format;
        if (!kC) throw new Error("Destination format not determined");
        const GC = this.numberOfFrames,
          vC = this.numberOfChannels,
          pC = cC ?? 0;
        if (pC >= GC) throw new RangeError("frameOffset out of range");
        const nC = void 0 !== wC ? wC : GC - pC;
        if (nC > GC - pC) throw new RangeError("frameCount out of range");
        const MC = QC(kC),
          NC = DC(kC);
        if (NC && gC >= vC) throw new RangeError("planeIndex out of range");
        if (!NC && 0 !== gC) throw new RangeError("planeIndex out of range");
        const iC = (NC ? nC : nC * vC) * MC;
        if (CC.byteLength < iC) throw new RangeError("Destination buffer is too small");
        const tC = (0, IC.wd)(CC),
          JC = qC(kC);
        if (dC(this._data)) {
          if ((0, IC.fc)() && vC > 2 && kC !== yC) return void TC(this._data, tC, yC, kC, vC, gC, pC, nC);
          try {
            return void this._data.copyTo(CC, {
              planeIndex: gC,
              frameOffset: pC,
              frameCount: nC,
              format: kC
            })
          } catch (VC) {
            if ("f32-planar" === kC) throw VC;
            yC = "f32-planar"
          }
        }
        const fC = uC(yC),
          UC = QC(yC),
          SC = DC(yC);
        let PC;
        if (this._data instanceof ZC) {
          const CC = CC => {
            const FC = this._data.getDataPlane(CC);
            if (!(FC instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const zC = GC * UC * (SC ? 1 : vC);
            if (FC.byteLength !== zC) throw new TypeError(`Data plane ${CC} has invalid size. Expected exactly ${zC} bytes, got ${FC.byteLength} bytes.`);
            return FC
          };
          if (SC)
            if (NC) PC = CC(gC), gC = 0;
            else {
              PC = new Uint8Array(GC * UC * vC);
              for (let FC = 0; FC < vC; FC++) {
                const zC = CC(FC);
                PC.set(zC, FC * GC * UC)
              }
            }
          else PC = CC(0)
        } else if (this._data instanceof Uint8Array) PC = this._data;
        else if ((0, IC.Q)("f32-planar" === yC), NC) PC = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: gC
        })), this._data.copyTo(PC, {
          format: "f32-planar",
          planeIndex: gC
        }), gC = 0;
        else {
          PC = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * vC);
          for (let CC = 0; CC < vC; CC++) this._data.copyTo(PC.subarray(CC * GC * UC, (CC + 1) * GC * UC), {
            format: "f32-planar",
            planeIndex: CC
          })
        }
        const WC = (0, IC.wd)(PC);
        for (let IC = 0; IC < nC; IC++)
          if (NC) {
            let CC;
            CC = SC ? (gC * GC + (IC + pC)) * UC : ((IC + pC) * vC + gC) * UC;
            JC(tC, IC * MC, fC(WC, CC))
          } else
            for (let CC = 0; CC < vC; CC++) {
              let FC;
              FC = SC ? (CC * GC + (IC + pC)) * UC : ((IC + pC) * vC + CC) * UC;
              JC(tC, (IC * vC + CC) * MC, fC(WC, FC))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof ZC) {
          const CC = new EC(this._data);
          return CC.setTimestamp(this.timestamp), CC
        }
        if (dC(this._data)) {
          const CC = new EC(this._data.clone());
          return CC.setTimestamp(this.timestamp), CC
        }
        return new EC({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(CC) || CC < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(FC) || FC < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (CC > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (FC > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (FC < CC) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const zC = FC - CC,
          IC = QC(this.format);
        let wC;
        if (DC(this.format)) {
          const FC = zC * IC;
          if (wC = new Uint8Array(FC * this.numberOfChannels), zC > 0)
            for (let IC = 0; IC < this.numberOfChannels; IC++) this.copyTo(wC.subarray(IC * FC, (IC + 1) * FC), {
              planeIndex: IC,
              format: this.format,
              frameOffset: CC,
              frameCount: zC
            })
        } else wC = new Uint8Array(zC * this.numberOfChannels * IC), zC > 0 && this.copyTo(wC, {
          planeIndex: 0,
          format: this.format,
          frameOffset: CC,
          frameCount: zC
        });
        return new EC({
          data: wC,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + CC / this.sampleRate
        })
      }
      close() {
        this._closed || (GC?.unregister(this), this._data instanceof ZC ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : dC(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof ZC ? this._createAudioDataFromData() : dC(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (DC(this.format)) {
          const CC = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            FC = new ArrayBuffer(CC * this.numberOfChannels);
          for (let zC = 0; zC < this.numberOfChannels; zC++) this.copyTo(new Uint8Array(FC, zC * CC, CC), {
            planeIndex: zC,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: FC
          })
        } {
          const CC = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(CC, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: CC
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const CC = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          FC = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let zC = 0; zC < this.numberOfChannels; zC++) this.copyTo(FC, {
          planeIndex: zC,
          format: "f32-planar"
        }), CC.copyToChannel(FC, zC);
        return CC
      }
      setTimestamp(CC) {
        if (!Number.isFinite(CC)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = CC
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(CC, FC) {
        if (!(CC instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const zC = CC.numberOfChannels,
          IC = CC.sampleRate,
          wC = CC.length,
          cC = Math.floor(24e4 / zC);
        let gC = 0,
          yC = wC;
        for (; yC > 0;) {
          const wC = Math.min(cC, yC),
            kC = new Float32Array(zC * wC);
          for (let FC = 0; FC < zC; FC++) CC.copyFromChannel(kC.subarray(FC * wC, (FC + 1) * wC), FC, gC);
          yield new EC({
            format: "f32-planar",
            sampleRate: IC,
            numberOfFrames: wC,
            numberOfChannels: zC,
            timestamp: FC + gC / IC,
            data: kC
          }), gC += wC, yC -= wC
        }
      }
      static fromAudioBuffer(CC, FC) {
        if (!(CC instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const zC = CC.numberOfChannels,
          IC = CC.sampleRate,
          wC = CC.length,
          cC = Math.floor(24e4 / zC);
        let gC = 0,
          yC = wC;
        const kC = [];
        for (; yC > 0;) {
          const wC = Math.min(cC, yC),
            GC = new Float32Array(zC * wC);
          for (let FC = 0; FC < zC; FC++) CC.copyFromChannel(GC.subarray(FC * wC, (FC + 1) * wC), FC, gC);
          const vC = new EC({
            format: "f32-planar",
            sampleRate: IC,
            numberOfFrames: wC,
            numberOfChannels: zC,
            timestamp: FC + gC / IC,
            data: GC
          });
          kC.push(vC), gC += wC, yC -= wC
        }
        return kC
      }
    }
    const QC = CC => {
        switch (CC) {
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
      DC = CC => {
        switch (CC) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      uC = CC => {
        switch (CC) {
          case "u8":
          case "u8-planar":
            return (CC, FC) => (CC.getUint8(FC) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (CC, FC) => CC.getInt16(FC, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (CC, FC) => CC.getInt32(FC, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (CC, FC) => CC.getFloat32(FC, !0)
        }
      },
      qC = CC => {
        switch (CC) {
          case "u8":
          case "u8-planar":
            return (CC, FC, zC) => CC.setUint8(FC, (0, IC.X)(Math.round(128 * zC) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (CC, FC, zC) => CC.setInt16(FC, (0, IC.X)(Math.round(32768 * zC), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (CC, FC, zC) => CC.setInt32(FC, (0, IC.X)(Math.round(2147483648 * zC), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (CC, FC, zC) => CC.setFloat32(FC, zC, !0)
        }
      },
      dC = CC => "undefined" !== typeof AudioData && CC instanceof AudioData,
      hC = CC => {
        switch (CC) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return CC
        }
      },
      TC = (CC, FC, zC, wC, cC, gC, yC, kC) => {
        const GC = uC(zC),
          vC = qC(wC),
          pC = QC(zC),
          nC = QC(wC),
          MC = DC(zC);
        if (DC(wC))
          if (MC) {
            const wC = new ArrayBuffer(kC * pC),
              cC = (0, IC.wd)(wC);
            CC.copyTo(wC, {
              planeIndex: gC,
              frameOffset: yC,
              frameCount: kC,
              format: zC
            });
            for (let CC = 0; CC < kC; CC++) {
              vC(FC, CC * nC, GC(cC, CC * pC))
            }
          } else {
            const wC = new ArrayBuffer(kC * cC * pC),
              MC = (0, IC.wd)(wC);
            CC.copyTo(wC, {
              planeIndex: 0,
              frameOffset: yC,
              frameCount: kC,
              format: zC
            });
            for (let CC = 0; CC < kC; CC++) {
              vC(FC, CC * nC, GC(MC, (CC * cC + gC) * pC))
            }
          }
        else if (MC) {
          const wC = new ArrayBuffer(kC * pC),
            gC = (0, IC.wd)(wC);
          for (let IC = 0; IC < cC; IC++) {
            CC.copyTo(wC, {
              planeIndex: IC,
              frameOffset: yC,
              frameCount: kC,
              format: zC
            });
            for (let CC = 0; CC < kC; CC++) {
              vC(FC, (CC * cC + IC) * nC, GC(gC, CC * pC))
            }
          }
        } else {
          const wC = new ArrayBuffer(kC * cC * pC),
            gC = (0, IC.wd)(wC);
          CC.copyTo(wC, {
            planeIndex: 0,
            frameOffset: yC,
            frameCount: kC,
            format: zC
          });
          for (let CC = 0; CC < kC; CC++)
            for (let zC = 0; zC < cC; zC++) {
              const IC = CC * cC + zC;
              vC(FC, IC * nC, GC(gC, IC * pC))
            }
        }
      },
      BC = (CC, FC) => {
        const zC = CC.allocationSize({
            format: FC,
            planeIndex: 0
          }),
          IC = new ArrayBuffer(zC);
        return CC.copyTo(IC, {
          format: FC,
          planeIndex: 0
        }), new EC({
          data: IC,
          format: FC,
          numberOfChannels: CC.numberOfChannels,
          sampleRate: CC.sampleRate,
          timestamp: CC.timestamp,
          duration: CC.duration
        })
      }
  },
  43717: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => GC,
      i: () => cC,
      l: () => kC
    });
    const IC = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      wC = /^WEBVTT(.|\n)*?\n{2}/,
      cC = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class gC {
      constructor(CC) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = CC
      }
      parse(CC) {
        let FC;
        if (CC = CC.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), IC.lastIndex = 0, !this.preambleText) {
          if (!wC.test(CC)) throw new Error("WebVTT preamble incorrect.");
          FC = IC.exec(CC);
          const zC = CC.slice(0, FC?.index ?? CC.length).trimEnd();
          if (!zC) throw new Error("No WebVTT preamble provided.");
          this.preambleText = zC, FC && (CC = CC.slice(FC.index), IC.lastIndex = 0)
        }
        for (; FC = IC.exec(CC);) {
          const zC = CC.slice(0, FC.index),
            wC = FC[1],
            cC = FC.index + FC[0].length,
            gC = CC.indexOf("\n", cC) + 1,
            yC = CC.slice(cC, gC).trim();
          let GC = CC.indexOf("\n\n", cC); - 1 === GC && (GC = CC.length);
          const vC = kC(FC[2]),
            pC = kC(FC[3]) - vC,
            nC = CC.slice(gC, GC).trim();
          CC = CC.slice(GC).trimStart(), IC.lastIndex = 0;
          const MC = {
              timestamp: vC / 1e3,
              duration: pC / 1e3,
              text: nC,
              identifier: wC,
              settings: yC,
              notes: zC
            },
            NC = {};
          this.preambleEmitted || (NC.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(MC, NC)
        }
      }
    }
    const yC = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      kC = CC => {
        const FC = yC.exec(CC);
        if (!FC) throw new Error("Expected match.");
        return 36e5 * Number(FC[1] || "0") + 6e4 * Number(FC[2]) + 1e3 * Number(FC[3]) + Number(FC[4])
      },
      GC = CC => {
        const FC = Math.floor(CC / 36e5),
          zC = Math.floor(CC % 36e5 / 6e4),
          IC = Math.floor(CC % 6e4 / 1e3),
          wC = CC % 1e3;
        return FC.toString().padStart(2, "0") + ":" + zC.toString().padStart(2, "0") + ":" + IC.toString().padStart(2, "0") + "." + wC.toString().padStart(3, "0")
      }
  },
  43723: (CC, FC, zC) => {
    var IC;
    zC.d(FC, {
      d: () => GC,
      f: () => vC,
      j: () => nC,
      k: () => gC
    });
    var wC = zC(43732),
      cC = zC(43661);
    "undefined" !== typeof(IC || (IC = zC.t(wC, 2))) && (IC || (IC = zC.t(wC, 2)));
    class gC extends cC.k {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(CC) {
        !1 !== this._monotonicity && (this._monotonicity = CC)
      }
      _dispatchWrite(CC, FC) {
        this.onwrite?.(CC, FC), this._emit("write", {
          start: CC,
          end: FC
        })
      }
      slice(CC) {
        if (!Number.isInteger(CC) || CC < 0) throw new TypeError("offset must be a non-negative integer.");
        return new pC(this, CC)
      }
    }
    const yC = 65536,
      kC = 2 ** 32;
    class GC extends gC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !CC || "object" !== typeof CC) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== CC.onFinalize && "function" !== typeof CC.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = CC, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(yC, {
            maxByteLength: kC
          })
        } catch {
          this._buffer = new ArrayBuffer(yC), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(yC);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(CC) {
        let FC = this._buffer.byteLength;
        for (; FC < CC;) FC *= 2;
        if (FC !== this._buffer.byteLength) {
          if (FC > kC) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(FC);
          else {
            const CC = new ArrayBuffer(FC),
              zC = new Uint8Array(CC);
            zC.set(this._bytes, 0), this._buffer = CC, this._bytes = zC
          }
        }
      }
      _start() {}
      _write(CC, FC) {
        this._ensureSize(FC + CC.byteLength), this._bytes.set(CC, FC), this._maxPos = Math.max(this._maxPos, FC + CC.byteLength), this._dispatchWrite(FC, FC + CC.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(CC, FC) {
        return this._bytes.slice(CC, FC)
      }
    }
    class vC extends gC {
      _start() {}
      _write(CC, FC) {
        this._dispatchWrite(FC, FC + CC.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class pC extends gC {
      constructor(CC, FC) {
        super(), this._baseTarget = CC, this._offset = FC
      }
      _start() {}
      _write(CC, FC) {
        this._baseTarget._write(CC, this._offset + FC), this._dispatchWrite(FC, FC + CC.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(CC) {
        super._setMonotonicity(CC), this._baseTarget._setMonotonicity(CC)
      }
    }
    class nC {
      constructor(CC, FC) {
        if (this.rootPath = CC, this.getTarget = FC, "string" !== typeof CC) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof FC) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43711: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    const IC = "Mediabunny v1.61.3"
  },
  43720: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    var IC = zC(43661);
    class wC {
      constructor(CC, FC) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, CC._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = CC, CC._setMonotonicity(FC), CC._writerAcquired = !0
      }
      start() {
        (0, IC.Q)(!this.started), this.target._start(), this.started = !0
      }
      write(CC) {
        (0, IC.Q)(this.started && !this.finalized), this.maybeTrackWrites(CC), this.target._write(CC, this.pos), this.pos += CC.byteLength
      }
      seek(CC) {
        this.pos = CC
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, IC.Q)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, IC.Q)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(CC) {
        if (!this.trackedWrites) return;
        let FC = this.getPos();
        if (FC < this.trackedStart) {
          if (FC + CC.byteLength <= this.trackedStart) return;
          CC = CC.subarray(this.trackedStart - FC), FC = 0
        }
        const zC = FC + CC.byteLength - this.trackedStart;
        let IC = this.trackedWrites.byteLength;
        for (; IC < zC;) IC *= 2;
        if (IC !== this.trackedWrites.byteLength) {
          const CC = new Uint8Array(IC);
          CC.set(this.trackedWrites, 0), this.trackedWrites = CC
        }
        this.trackedWrites.set(CC, FC - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, FC + CC.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const CC = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, CC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);