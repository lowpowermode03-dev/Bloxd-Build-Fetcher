/*! For license information please see vulf6.300.f75eb1aa.chunk.js.LICENSE.txt */
export const id = 300;
export const ids = [300];
export const modules = {
  43296: (ZZ, fZ, QZ) => {
    function aZ() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sZ(ZZ) {
      return ZZ instanceof Uint8Array && (!aZ() || !Buffer.isBuffer(ZZ))
    }

    function GZ(ZZ) {
      return ZZ instanceof ArrayBuffer
    }

    function pZ(ZZ) {
      return !!aZ() && Buffer.isBuffer(ZZ)
    }
    var yZ = QZ(43301).d,
      rZ = QZ(43303).c,
      NZ = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    fZ.c = function(ZZ) {
      if (!sZ(ZZ) && !GZ(ZZ) && !pZ(ZZ)) throw new TypeError(NZ);
      var fZ = !1,
        QZ = !1;
      sZ(ZZ) ? fZ = !0 : GZ(ZZ) && (QZ = !0, ZZ = new Uint8Array(ZZ));
      var aZ, yZ, gZ, IZ = new rZ(ZZ),
        CZ = IZ.maxCompressedLength();
      if (fZ ? (aZ = new Uint8Array(CZ), gZ = IZ.compressToBuffer(aZ)) : QZ ? (aZ = new ArrayBuffer(CZ), yZ = new Uint8Array(aZ), gZ = IZ.compressToBuffer(yZ)) : (aZ = Buffer.alloc(CZ), gZ = IZ.compressToBuffer(aZ)), !aZ.slice) {
        var KZ = new Uint8Array(Array.prototype.slice.call(aZ, 0, gZ));
        if (fZ) return KZ;
        if (QZ) return KZ.buffer;
        throw new Error("Not implemented")
      }
      return aZ.slice(0, gZ)
    }
  },
  43303: (ZZ, fZ) => {
    var QZ = new Array(15);

    function aZ(ZZ, fZ) {
      return 506832829 * ZZ >>> fZ
    }

    function sZ(ZZ, fZ) {
      return ZZ[fZ] + (ZZ[fZ + 1] << 8) + (ZZ[fZ + 2] << 16) + (ZZ[fZ + 3] << 24)
    }

    function GZ(ZZ, fZ, QZ) {
      return ZZ[fZ] === ZZ[QZ] && ZZ[fZ + 1] === ZZ[QZ + 1] && ZZ[fZ + 2] === ZZ[QZ + 2] && ZZ[fZ + 3] === ZZ[QZ + 3]
    }

    function pZ(ZZ, fZ, QZ, aZ, sZ) {
      return QZ <= 60 ? (aZ[sZ] = QZ - 1 << 2, sZ += 1) : QZ < 256 ? (aZ[sZ] = 240, aZ[sZ + 1] = QZ - 1, sZ += 2) : (aZ[sZ] = 244, aZ[sZ + 1] = QZ - 1 & 255, aZ[sZ + 2] = QZ - 1 >>> 8, sZ += 3),
        function(ZZ, fZ, QZ, aZ, sZ) {
          var GZ;
          for (GZ = 0; GZ < sZ; GZ++) QZ[aZ + GZ] = ZZ[fZ + GZ]
        }(ZZ, fZ, aZ, sZ, QZ), sZ + QZ
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      return aZ < 12 && QZ < 2048 ? (ZZ[fZ] = 1 + (aZ - 4 << 2) + (QZ >>> 8 << 5), ZZ[fZ + 1] = 255 & QZ, fZ + 2) : (ZZ[fZ] = 2 + (aZ - 1 << 2), ZZ[fZ + 1] = 255 & QZ, ZZ[fZ + 2] = QZ >>> 8, fZ + 3)
    }

    function rZ(ZZ, fZ, QZ, aZ) {
      for (; aZ >= 68;) fZ = yZ(ZZ, fZ, QZ, 64), aZ -= 64;
      return aZ > 64 && (fZ = yZ(ZZ, fZ, QZ, 60), aZ -= 60), yZ(ZZ, fZ, QZ, aZ)
    }

    function NZ(ZZ, fZ, yZ, NZ, gZ) {
      for (var IZ = 1; 1 << IZ <= yZ && IZ <= 14;) IZ += 1;
      var CZ = 32 - (IZ -= 1);
      "undefined" === typeof QZ[IZ] && (QZ[IZ] = new Uint16Array(1 << IZ));
      var KZ, vZ = QZ[IZ];
      for (KZ = 0; KZ < vZ.length; KZ++) vZ[KZ] = 0;
      var uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ = fZ + yZ,
        SZ = fZ,
        LZ = fZ,
        eZ = !0;
      if (yZ >= 15)
        for (uZ = WZ - 15, zZ = aZ(sZ(ZZ, fZ += 1), CZ); eZ;) {
          nZ = 32, hZ = fZ;
          do {
            if (qZ = zZ, JZ = nZ >>> 5, nZ += 1, hZ = (fZ = hZ) + JZ, fZ > uZ) {
              eZ = !1;
              break
            }
            zZ = aZ(sZ(ZZ, hZ), CZ), oZ = SZ + vZ[qZ], vZ[qZ] = fZ - SZ
          } while (!GZ(ZZ, fZ, oZ));
          if (!eZ) break;
          gZ = pZ(ZZ, LZ, fZ - LZ, NZ, gZ);
          do {
            for (cZ = fZ, bZ = 4; fZ + bZ < WZ && ZZ[fZ + bZ] === ZZ[oZ + bZ];) bZ += 1;
            if (fZ += bZ, gZ = rZ(NZ, gZ, cZ - oZ, bZ), LZ = fZ, fZ >= uZ) {
              eZ = !1;
              break
            }
            vZ[aZ(sZ(ZZ, fZ - 1), CZ)] = fZ - 1 - SZ, oZ = SZ + vZ[AZ = aZ(sZ(ZZ, fZ), CZ)], vZ[AZ] = fZ - SZ
          } while (GZ(ZZ, fZ, oZ));
          if (!eZ) break;
          zZ = aZ(sZ(ZZ, fZ += 1), CZ)
        }
      return LZ < WZ && (gZ = pZ(ZZ, LZ, WZ - LZ, NZ, gZ)), gZ
    }

    function gZ(ZZ) {
      this.array = ZZ
    }
    gZ.prototype.maxCompressedLength = function() {
      var ZZ = this.array.length;
      return 32 + ZZ + Math.floor(ZZ / 6)
    }, gZ.prototype.compressToBuffer = function(ZZ) {
      var fZ, QZ = this.array,
        aZ = QZ.length,
        sZ = 0,
        GZ = 0;
      for (GZ = function(ZZ, fZ, QZ) {
          do {
            fZ[QZ] = 127 & ZZ, (ZZ >>>= 7) > 0 && (fZ[QZ] += 128), QZ += 1
          } while (ZZ > 0);
          return QZ
        }(aZ, ZZ, GZ); sZ < aZ;) GZ = NZ(QZ, sZ, fZ = Math.min(aZ - sZ, 65536), ZZ, GZ), sZ += fZ;
      return GZ
    }, fZ.c = gZ
  },
  43301: (ZZ, fZ) => {
    var QZ = [0, 255, 65535, 16777215, 4294967295];

    function aZ(ZZ, fZ, QZ, aZ, sZ) {
      var GZ;
      for (GZ = 0; GZ < sZ; GZ++) QZ[aZ + GZ] = ZZ[fZ + GZ]
    }

    function sZ(ZZ, fZ, QZ, aZ) {
      var sZ;
      for (sZ = 0; sZ < aZ; sZ++) ZZ[fZ + sZ] = ZZ[fZ - QZ + sZ]
    }

    function GZ(ZZ) {
      this.array = ZZ, this.pos = 0
    }
    GZ.prototype.readUncompressedLength = function() {
      for (var ZZ, fZ, QZ = 0, aZ = 0; aZ < 32 && this.pos < this.array.length;) {
        if (ZZ = this.array[this.pos], this.pos += 1, (fZ = 127 & ZZ) << aZ >>> aZ !== fZ) return -1;
        if (QZ |= fZ << aZ, ZZ < 128) return QZ;
        aZ += 7
      }
      return -1
    }, GZ.prototype.uncompressToBuffer = function(ZZ) {
      for (var fZ, GZ, pZ, yZ, rZ = this.array, NZ = rZ.length, gZ = this.pos, IZ = 0; gZ < rZ.length;)
        if (fZ = rZ[gZ], gZ += 1, 0 === (3 & fZ)) {
          if ((GZ = 1 + (fZ >>> 2)) > 60) {
            if (gZ + 3 >= NZ) return !1;
            pZ = GZ - 60, GZ = 1 + ((GZ = rZ[gZ] + (rZ[gZ + 1] << 8) + (rZ[gZ + 2] << 16) + (rZ[gZ + 3] << 24)) & QZ[pZ]), gZ += pZ
          }
          if (gZ + GZ > NZ) return !1;
          aZ(rZ, gZ, ZZ, IZ, GZ), gZ += GZ, IZ += GZ
        } else {
          switch (3 & fZ) {
            case 1:
              GZ = 4 + (fZ >>> 2 & 7), yZ = rZ[gZ] + (fZ >>> 5 << 8), gZ += 1;
              break;
            case 2:
              if (gZ + 1 >= NZ) return !1;
              GZ = 1 + (fZ >>> 2), yZ = rZ[gZ] + (rZ[gZ + 1] << 8), gZ += 2;
              break;
            case 3:
              if (gZ + 3 >= NZ) return !1;
              GZ = 1 + (fZ >>> 2), yZ = rZ[gZ] + (rZ[gZ + 1] << 8) + (rZ[gZ + 2] << 16) + (rZ[gZ + 3] << 24), gZ += 4
          }
          if (0 === yZ || yZ > IZ) return !1;
          sZ(ZZ, IZ, yZ, GZ), IZ += GZ
        } return !0
    }, fZ.d = GZ
  },
  42033: ZZ => {
    ZZ.exports = function(ZZ, fZ, QZ, aZ) {
      var sZ = self || window;
      try {
        try {
          var GZ;
          try {
            GZ = new sZ.Blob([ZZ])
          } catch (NZ) {
            (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
          }
          var pZ = sZ.URL || sZ.webkitURL,
            yZ = pZ.createObjectURL(GZ),
            rZ = new sZ[fZ](yZ, QZ);
          return pZ.revokeObjectURL(yZ), rZ
        } catch (NZ) {
          return new sZ[fZ]("data:application/javascript,".concat(encodeURIComponent(ZZ)), QZ)
        }
      } catch (NZ) {
        if (!aZ) throw Error("Inline worker is not supported");
        return new sZ[fZ](aZ, QZ)
      }
    }
  },
  43439: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => sZ,
      j: () => NZ,
      k: () => KZ,
      m: () => pZ,
      p: () => vZ
    });
    var aZ = QZ(43445);
    const sZ = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      GZ = [-1, 1, 2, 3, 4, 5, 6, 8],
      pZ = ZZ => {
        if (!ZZ || ZZ.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const fZ = new aZ.e(ZZ),
          QZ = yZ(fZ),
          {
            frequencyIndex: sZ,
            sampleRate: pZ
          } = rZ(fZ),
          NZ = fZ.readBits(4);
        let gZ = null;
        NZ >= 1 && NZ <= 7 && (gZ = GZ[NZ]);
        let IZ = QZ,
          CZ = !1,
          KZ = pZ;
        if (5 === QZ || 29 === QZ) CZ = 29 === QZ, KZ = rZ(fZ).sampleRate, IZ = yZ(fZ), 22 === IZ && fZ.skipBits(4);
        else
          for (; fZ.getBitsLeft() > 15;) {
            const ZZ = fZ.pos;
            if (695 === fZ.readBits(11)) {
              5 === yZ(fZ) && fZ.readBits(1) && (KZ = rZ(fZ).sampleRate, fZ.getBitsLeft() > 11 && 1352 === fZ.readBits(11) && (CZ = !!fZ.readBits(1)));
              break
            }
            fZ.pos = ZZ + 1
          }
        return null !== gZ && gZ > 1 && (CZ = !1), {
          objectType: QZ,
          coreObjectType: IZ,
          frequencyIndex: sZ,
          channelConfiguration: NZ,
          outputSampleRate: KZ,
          outputNumberOfChannels: CZ && 1 === gZ ? 2 : gZ
        }
      },
      yZ = ZZ => {
        const fZ = ZZ.readBits(5);
        return 31 === fZ ? 32 + ZZ.readBits(6) : fZ
      },
      rZ = ZZ => {
        const fZ = ZZ.readBits(4);
        return 15 === fZ ? {
          frequencyIndex: fZ,
          sampleRate: ZZ.readBits(24)
        } : {
          frequencyIndex: fZ,
          sampleRate: fZ < sZ.length ? sZ[fZ] : null
        }
      },
      NZ = ZZ => {
        const fZ = 5 === ZZ.objectType || 29 === ZZ.objectType,
          QZ = 29 === ZZ.objectType,
          sZ = fZ ? ZZ.outputSampleRate / 2 : ZZ.outputSampleRate,
          pZ = QZ ? 1 : ZZ.outputNumberOfChannels,
          yZ = GZ.indexOf(pZ);
        if (-1 === yZ) throw new TypeError(`Unsupported number of channels: ${ZZ.outputNumberOfChannels}`);
        let rZ = 16;
        ZZ.objectType >= 32 && (rZ += 6), 15 === CZ(sZ) && (rZ += 24), fZ && (rZ += 9, 15 === CZ(ZZ.outputSampleRate) && (rZ += 24));
        const NZ = Math.ceil(rZ / 8),
          KZ = new Uint8Array(NZ),
          vZ = new aZ.e(KZ);
        return gZ(vZ, ZZ.objectType), IZ(vZ, sZ), vZ.writeBits(4, yZ), fZ && (IZ(vZ, ZZ.outputSampleRate), gZ(vZ, 2)), vZ.writeBits(3, 0), KZ
      },
      gZ = (ZZ, fZ) => {
        fZ < 32 ? ZZ.writeBits(5, fZ) : (ZZ.writeBits(5, 31), ZZ.writeBits(6, fZ - 32))
      },
      IZ = (ZZ, fZ) => {
        const QZ = CZ(fZ);
        ZZ.writeBits(4, QZ), 15 === QZ && ZZ.writeBits(24, fZ)
      },
      CZ = ZZ => {
        const fZ = sZ.indexOf(ZZ);
        return -1 === fZ ? 15 : fZ
      },
      KZ = ZZ => {
        const fZ = new Uint8Array(7),
          QZ = new aZ.e(fZ),
          {
            coreObjectType: sZ,
            frequencyIndex: GZ,
            channelConfiguration: pZ
          } = ZZ,
          yZ = sZ - 1;
        return QZ.writeBits(12, 4095), QZ.writeBits(1, 0), QZ.writeBits(2, 0), QZ.writeBits(1, 1), QZ.writeBits(2, yZ), QZ.writeBits(4, GZ), QZ.writeBits(1, 0), QZ.writeBits(3, pZ), QZ.writeBits(1, 0), QZ.writeBits(1, 0), QZ.writeBits(1, 0), QZ.writeBits(1, 0), QZ.skipBits(13), QZ.writeBits(11, 2047), QZ.writeBits(2, 0), {
          header: fZ,
          bitstream: QZ
        }
      },
      vZ = (ZZ, fZ) => {
        ZZ.pos = 30, ZZ.writeBits(13, fZ)
      }
  },
  43445: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ
    });
    class aZ {
      constructor(ZZ) {
        this.bytes = ZZ, this.pos = 0
      }
      seekToByte(ZZ) {
        this.pos = 8 * ZZ
      }
      readBit() {
        const ZZ = Math.floor(this.pos / 8),
          fZ = this.bytes[ZZ] ?? 0,
          QZ = 7 - (7 & this.pos),
          aZ = (fZ & 1 << QZ) >> QZ;
        return this.pos++, aZ
      }
      readBits(ZZ) {
        if (1 === ZZ) return this.readBit();
        let fZ = 0;
        for (let QZ = 0; QZ < ZZ; QZ++) fZ <<= 1, fZ |= this.readBit();
        return fZ
      }
      writeBits(ZZ, fZ) {
        const QZ = this.pos + ZZ;
        for (let aZ = this.pos; aZ < QZ; aZ++) {
          const ZZ = Math.floor(aZ / 8);
          let sZ = this.bytes[ZZ];
          const GZ = 7 - (7 & aZ);
          sZ &= ~(1 << GZ), sZ |= (fZ & 1 << QZ - aZ - 1) >> QZ - aZ - 1 << GZ, this.bytes[ZZ] = sZ
        }
        this.pos = QZ
      }
      copyBits(ZZ, fZ) {
        let QZ = 0;
        for (; QZ < ZZ - 7; QZ += 8) this.writeBits(8, fZ.readBits(8));
        const aZ = ZZ - QZ;
        aZ > 0 && this.writeBits(aZ, fZ.readBits(aZ))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ZZ = this.pos / 8,
          fZ = this.bytes[ZZ] ?? 0;
        return this.pos += 8, fZ
      }
      skipBits(ZZ) {
        this.pos += ZZ
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ZZ = new aZ(this.bytes);
        return ZZ.pos = this.pos, ZZ
      }
    }
  },
  43460: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => BZ,
      h: () => rZ,
      j: () => Zf,
      m: () => xZ,
      q: () => NZ,
      u: () => OZ,
      x: () => vf,
      A: () => zZ,
      E: () => hZ,
      I: () => wZ,
      M: () => JZ,
      Q: () => PZ,
      R: () => lZ,
      U: () => YZ,
      T: () => oZ,
      V: () => LZ,
      X: () => vZ,
      Y: () => SZ,
      _: () => VZ,
      ab: () => CZ,
      eb: () => KZ,
      gb: () => jZ,
      jb: () => If,
      kb: () => Qf,
      mb: () => mZ,
      ob: () => FZ,
      rb: () => RZ,
      vb: () => nZ,
      yb: () => HZ
    });
    var aZ = QZ(43452),
      sZ = QZ(43415),
      GZ = QZ(43464);
    const pZ = [48e3, 44100, 32e3],
      yZ = [24e3, 22050, 16e3];
    var rZ, NZ, gZ = QZ(43445),
      IZ = QZ(43469);
    ! function(ZZ) {
      ZZ[ZZ.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ZZ[ZZ.SLICE_DPA = 2] = "SLICE_DPA", ZZ[ZZ.SLICE_DPB = 3] = "SLICE_DPB", ZZ[ZZ.SLICE_DPC = 4] = "SLICE_DPC", ZZ[ZZ.IDR = 5] = "IDR", ZZ[ZZ.SEI = 6] = "SEI", ZZ[ZZ.SPS = 7] = "SPS", ZZ[ZZ.PPS = 8] = "PPS", ZZ[ZZ.AUD = 9] = "AUD", ZZ[ZZ.SPS_EXT = 13] = "SPS_EXT"
    }(rZ || (rZ = {})),
    function(ZZ) {
      ZZ[ZZ.RASL_N = 8] = "RASL_N", ZZ[ZZ.RASL_R = 9] = "RASL_R", ZZ[ZZ.BLA_W_LP = 16] = "BLA_W_LP", ZZ[ZZ.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ZZ[ZZ.VPS_NUT = 32] = "VPS_NUT", ZZ[ZZ.SPS_NUT = 33] = "SPS_NUT", ZZ[ZZ.PPS_NUT = 34] = "PPS_NUT", ZZ[ZZ.AUD_NUT = 35] = "AUD_NUT", ZZ[ZZ.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ZZ[ZZ.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(NZ || (NZ = {}));
    const CZ = function*(ZZ) {
        let fZ = 0,
          QZ = -1;
        for (; fZ < ZZ.length - 2;) {
          const aZ = ZZ.indexOf(0, fZ);
          if (-1 === aZ || aZ >= ZZ.length - 2) break;
          fZ = aZ;
          let sZ = 0;
          fZ + 3 < ZZ.length && 0 === ZZ[fZ + 1] && 0 === ZZ[fZ + 2] && 1 === ZZ[fZ + 3] ? sZ = 4 : 0 === ZZ[fZ + 1] && 1 === ZZ[fZ + 2] && (sZ = 3), 0 !== sZ ? (-1 !== QZ && fZ > QZ && (yield {
            offset: QZ,
            length: fZ - QZ
          }), QZ = fZ + sZ, fZ = QZ) : fZ++
        } - 1 !== QZ && QZ < ZZ.length && (yield {
          offset: QZ,
          length: ZZ.length - QZ
        })
      },
      KZ = function*(ZZ, fZ) {
        let QZ = 0;
        const aZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
        for (; QZ + fZ <= ZZ.length;) {
          let ZZ;
          1 === fZ ? ZZ = aZ.getUint8(QZ) : 2 === fZ ? ZZ = aZ.getUint16(QZ, !1) : 3 === fZ ? ZZ = (0, sZ.Eb)(aZ, QZ, !1) : ((0, sZ.V)(4 === fZ), ZZ = aZ.getUint32(QZ, !1)), QZ += fZ, yield {
            offset: QZ,
            length: ZZ
          }, QZ += ZZ
        }
      },
      vZ = ZZ => 31 & ZZ,
      uZ = ZZ => {
        const fZ = [],
          QZ = ZZ.length;
        for (let aZ = 0; aZ < QZ; aZ++) aZ + 2 < QZ && 0 === ZZ[aZ] && 0 === ZZ[aZ + 1] && 3 === ZZ[aZ + 2] ? (fZ.push(0, 0), aZ += 2) : fZ.push(ZZ[aZ]);
        return new Uint8Array(fZ)
      },
      qZ = new Uint8Array([0, 0, 0, 1]),
      zZ = ZZ => {
        const fZ = ZZ.reduce(((ZZ, fZ) => ZZ + qZ.byteLength + fZ.byteLength), 0),
          QZ = new Uint8Array(fZ);
        let aZ = 0;
        for (const sZ of ZZ) QZ.set(qZ, aZ), aZ += qZ.byteLength, QZ.set(sZ, aZ), aZ += sZ.byteLength;
        return QZ
      },
      hZ = (ZZ, fZ) => {
        const QZ = ZZ.reduce(((ZZ, QZ) => ZZ + fZ + QZ.byteLength), 0),
          aZ = new Uint8Array(QZ);
        let GZ = 0;
        for (const pZ of ZZ) {
          const ZZ = new DataView(aZ.buffer, aZ.byteOffset, aZ.byteLength);
          switch (fZ) {
            case 1:
              ZZ.setUint8(GZ, pZ.byteLength);
              break;
            case 2:
              ZZ.setUint16(GZ, pZ.byteLength, !1);
              break;
            case 3:
              (0, sZ.md)(ZZ, GZ, pZ.byteLength, !1);
              break;
            case 4:
              ZZ.setUint32(GZ, pZ.byteLength, !1)
          }
          GZ += fZ, aZ.set(pZ, GZ), GZ += pZ.byteLength
        }
        return aZ
      },
      oZ = ZZ => {
        try {
          const fZ = [],
            QZ = [],
            aZ = [];
          for (const sZ of CZ(ZZ)) {
            const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
              pZ = vZ(GZ[0]);
            pZ === rZ.SPS ? fZ.push(GZ) : pZ === rZ.PPS ? QZ.push(GZ) : pZ === rZ.SPS_EXT && aZ.push(GZ)
          }
          if (0 === fZ.length) return null;
          if (0 === QZ.length) return null;
          const GZ = fZ[0],
            pZ = bZ(GZ);
          (0, sZ.V)(null !== pZ);
          const yZ = 100 === pZ.profileIdc || 110 === pZ.profileIdc || 122 === pZ.profileIdc || 144 === pZ.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: pZ.profileIdc,
            profileCompatibility: pZ.constraintFlags,
            avcLevelIndication: pZ.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: fZ,
            pictureParameterSets: QZ,
            chromaFormat: yZ ? pZ.chromaFormatIdc : null,
            bitDepthLumaMinus8: yZ ? pZ.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: yZ ? pZ.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: yZ ? aZ : null
          }
        } catch (fZ) {
          return GZ.b._error("Error building AVC Decoder Configuration Record:", fZ), null
        }
      },
      nZ = ZZ => {
        const fZ = [];
        fZ.push(ZZ.configurationVersion), fZ.push(ZZ.avcProfileIndication), fZ.push(ZZ.profileCompatibility), fZ.push(ZZ.avcLevelIndication), fZ.push(252 | 3 & ZZ.lengthSizeMinusOne), fZ.push(224 | 31 & ZZ.sequenceParameterSets.length);
        for (const QZ of ZZ.sequenceParameterSets) {
          const ZZ = QZ.byteLength;
          fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
          for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
        }
        fZ.push(ZZ.pictureParameterSets.length);
        for (const QZ of ZZ.pictureParameterSets) {
          const ZZ = QZ.byteLength;
          fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
          for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
        }
        if ((100 === ZZ.avcProfileIndication || 110 === ZZ.avcProfileIndication || 122 === ZZ.avcProfileIndication || 144 === ZZ.avcProfileIndication) && null !== ZZ.chromaFormat) {
          (0, sZ.V)(null !== ZZ.bitDepthLumaMinus8), (0, sZ.V)(null !== ZZ.bitDepthChromaMinus8), (0, sZ.V)(null !== ZZ.sequenceParameterSetExt), fZ.push(252 | 3 & ZZ.chromaFormat), fZ.push(248 | 7 & ZZ.bitDepthLumaMinus8), fZ.push(248 | 7 & ZZ.bitDepthChromaMinus8), fZ.push(ZZ.sequenceParameterSetExt.length);
          for (const QZ of ZZ.sequenceParameterSetExt) {
            const ZZ = QZ.byteLength;
            fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
            for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
          }
        }
        return new Uint8Array(fZ)
      },
      JZ = ZZ => {
        try {
          const fZ = (0, sZ.xd)(ZZ);
          let QZ = 0;
          const aZ = fZ.getUint8(QZ++),
            GZ = fZ.getUint8(QZ++),
            pZ = fZ.getUint8(QZ++),
            yZ = fZ.getUint8(QZ++),
            rZ = 3 & fZ.getUint8(QZ++),
            NZ = 31 & fZ.getUint8(QZ++),
            gZ = [];
          for (let sZ = 0; sZ < NZ; sZ++) {
            const aZ = fZ.getUint16(QZ, !1);
            QZ += 2, gZ.push(ZZ.subarray(QZ, QZ + aZ)), QZ += aZ
          }
          const IZ = fZ.getUint8(QZ++),
            CZ = [];
          for (let sZ = 0; sZ < IZ; sZ++) {
            const aZ = fZ.getUint16(QZ, !1);
            QZ += 2, CZ.push(ZZ.subarray(QZ, QZ + aZ)), QZ += aZ
          }
          const KZ = {
            configurationVersion: aZ,
            avcProfileIndication: GZ,
            profileCompatibility: pZ,
            avcLevelIndication: yZ,
            lengthSizeMinusOne: rZ,
            sequenceParameterSets: gZ,
            pictureParameterSets: CZ,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === GZ || 110 === GZ || 122 === GZ || 144 === GZ) && QZ + 4 <= ZZ.length) {
            const aZ = 3 & fZ.getUint8(QZ++),
              sZ = 7 & fZ.getUint8(QZ++),
              GZ = 7 & fZ.getUint8(QZ++),
              pZ = fZ.getUint8(QZ++);
            KZ.chromaFormat = aZ, KZ.bitDepthLumaMinus8 = sZ, KZ.bitDepthChromaMinus8 = GZ;
            const yZ = [];
            for (let rZ = 0; rZ < pZ; rZ++) {
              const aZ = fZ.getUint16(QZ, !1);
              QZ += 2, yZ.push(ZZ.subarray(QZ, QZ + aZ)), QZ += aZ
            }
            KZ.sequenceParameterSetExt = yZ
          }
          return KZ
        } catch (fZ) {
          return GZ.b._error("Error deserializing AVC Decoder Configuration Record:", fZ), null
        }
      },
      cZ = {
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
      bZ = ZZ => {
        try {
          const fZ = uZ(ZZ),
            QZ = new gZ.e(fZ);
          QZ.skipBits(1), QZ.skipBits(2);
          if (7 !== QZ.readBits(5)) return null;
          const GZ = QZ.readAlignedByte(),
            pZ = QZ.readAlignedByte(),
            yZ = QZ.readAlignedByte();
          (0, sZ.Pc)(QZ);
          let rZ = 1,
            NZ = 0,
            IZ = 0,
            CZ = 0;
          if (100 === GZ || 110 === GZ || 122 === GZ || 244 === GZ || 44 === GZ || 83 === GZ || 86 === GZ || 118 === GZ || 128 === GZ) {
            rZ = (0, sZ.Pc)(QZ), 3 === rZ && (CZ = QZ.readBits(1)), NZ = (0, sZ.Pc)(QZ), IZ = (0, sZ.Pc)(QZ), QZ.skipBits(1);
            if (QZ.readBits(1))
              for (let ZZ = 0; ZZ < (3 !== rZ ? 8 : 12); ZZ++) {
                if (QZ.readBits(1)) {
                  const fZ = ZZ < 6 ? 16 : 64;
                  let aZ = 8,
                    GZ = 8;
                  for (let ZZ = 0; ZZ < fZ; ZZ++) {
                    if (0 !== GZ) {
                      GZ = (aZ + (0, sZ.Rc)(QZ) + 256) % 256
                    }
                    aZ = 0 === GZ ? aZ : GZ
                  }
                }
              }
          }(0, sZ.Pc)(QZ);
          const KZ = (0, sZ.Pc)(QZ);
          if (0 === KZ)(0, sZ.Pc)(QZ);
          else if (1 === KZ) {
            QZ.skipBits(1), (0, sZ.Rc)(QZ), (0, sZ.Rc)(QZ);
            const ZZ = (0, sZ.Pc)(QZ);
            for (let fZ = 0; fZ < ZZ; fZ++)(0, sZ.Rc)(QZ)
          }(0, sZ.Pc)(QZ), QZ.skipBits(1);
          const vZ = (0, sZ.Pc)(QZ),
            qZ = (0, sZ.Pc)(QZ),
            zZ = 16 * (vZ + 1),
            hZ = 16 * (qZ + 1);
          let oZ = zZ,
            nZ = hZ;
          const JZ = QZ.readBits(1);
          JZ || QZ.skipBits(1), QZ.skipBits(1);
          if (QZ.readBits(1)) {
            const ZZ = (0, sZ.Pc)(QZ),
              fZ = (0, sZ.Pc)(QZ),
              aZ = (0, sZ.Pc)(QZ),
              GZ = (0, sZ.Pc)(QZ);
            let pZ, yZ;
            if (0 === (0 === CZ ? rZ : 0)) pZ = 1, yZ = 2 - JZ;
            else {
              pZ = 3 === rZ ? 1 : 2, yZ = (1 === rZ ? 2 : 1) * (2 - JZ)
            }
            oZ -= pZ * (ZZ + fZ), nZ -= yZ * (aZ + GZ)
          }
          let bZ = 2,
            WZ = 2,
            SZ = 2,
            LZ = 0,
            eZ = {
              num: 1,
              den: 1
            },
            MZ = null,
            XZ = null,
            dZ = null,
            EZ = null;
          const tZ = QZ.pos;
          if (QZ.readBits(1)) {
            if (QZ.readBits(1)) {
              const ZZ = QZ.readBits(8);
              if (255 === ZZ) eZ = {
                num: QZ.readBits(16),
                den: QZ.readBits(16)
              };
              else {
                const fZ = cZ[ZZ];
                fZ && (eZ = fZ)
              }
            }
            QZ.readBits(1) && QZ.skipBits(1);
            if (QZ.readBits(1)) {
              QZ.skipBits(3), LZ = QZ.readBits(1);
              QZ.readBits(1) && (bZ = QZ.readBits(8), WZ = QZ.readBits(8), SZ = QZ.readBits(8))
            }
            QZ.readBits(1) && ((0, sZ.Pc)(QZ), (0, sZ.Pc)(QZ));
            QZ.readBits(1) && (QZ.skipBits(32), QZ.skipBits(32), QZ.skipBits(1));
            const ZZ = QZ.readBits(1);
            ZZ && AZ(QZ);
            const fZ = QZ.readBits(1);
            fZ && AZ(QZ), (ZZ || fZ) && QZ.skipBits(1), QZ.skipBits(1), dZ = QZ.pos, EZ = QZ.readBits(1), EZ && (QZ.skipBits(1), (0, sZ.Pc)(QZ), (0, sZ.Pc)(QZ), (0, sZ.Pc)(QZ), (0, sZ.Pc)(QZ), MZ = (0, sZ.Pc)(QZ), XZ = (0, sZ.Pc)(QZ))
          }
          if (null === MZ) {
            (0, sZ.V)(null === XZ);
            if (44 !== GZ && 86 !== GZ && 100 !== GZ && 110 !== GZ && 122 !== GZ && 244 !== GZ || !(16 & pZ)) {
              const ZZ = vZ + 1,
                fZ = (2 - JZ) * (qZ + 1),
                QZ = aZ.h.find((ZZ => ZZ.level >= yZ)) ?? (0, sZ.uc)(aZ.h),
                GZ = Math.min(Math.floor(QZ.maxDpbMbs / (ZZ * fZ)), 16);
              MZ = GZ, XZ = GZ
            } else MZ = 0, XZ = 0
          }
          return (0, sZ.V)(null !== XZ), {
            emulationUnpreventedBytes: fZ,
            profileIdc: GZ,
            constraintFlags: pZ,
            levelIdc: yZ,
            frameMbsOnlyFlag: JZ,
            chromaFormatIdc: rZ,
            bitDepthLumaMinus8: NZ,
            bitDepthChromaMinus8: IZ,
            codedWidth: zZ,
            codedHeight: hZ,
            displayWidth: oZ,
            displayHeight: nZ,
            pixelAspectRatio: eZ,
            colourPrimaries: bZ,
            matrixCoefficients: SZ,
            transferCharacteristics: WZ,
            fullRangeFlag: LZ,
            numReorderFrames: MZ,
            maxDecFrameBuffering: XZ,
            vuiParametersFlagBitOffset: tZ,
            bitstreamRestrictionFlagBitOffset: dZ,
            bitstreamRestrictionFlag: EZ
          }
        } catch (fZ) {
          return GZ.b._error("Error parsing AVC SPS:", fZ), null
        }
      },
      AZ = ZZ => {
        const fZ = (0, sZ.Pc)(ZZ);
        ZZ.skipBits(4), ZZ.skipBits(4);
        for (let QZ = 0; QZ <= fZ; QZ++)(0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), ZZ.skipBits(1);
        ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5)
      },
      WZ = (ZZ, fZ) => {
        if (fZ.description) {
          const QZ = 3 & (0, sZ.yd)(fZ.description)[21];
          return KZ(ZZ, QZ + 1)
        }
        return CZ(ZZ)
      },
      SZ = ZZ => ZZ >> 1 & 63,
      LZ = ZZ => {
        try {
          const fZ = [],
            QZ = [],
            aZ = [],
            pZ = [];
          for (const sZ of CZ(ZZ)) {
            const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
              yZ = SZ(GZ[0]);
            yZ === NZ.VPS_NUT ? fZ.push(GZ) : yZ === NZ.SPS_NUT ? QZ.push(GZ) : yZ === NZ.PPS_NUT ? aZ.push(GZ) : yZ !== NZ.PREFIX_SEI_NUT && yZ !== NZ.SUFFIX_SEI_NUT || pZ.push(GZ)
          }
          if (0 === QZ.length || 0 === aZ.length) return null;
          const yZ = (ZZ => {
            try {
              const fZ = new gZ.e(uZ(ZZ));
              fZ.skipBits(16), fZ.readBits(4);
              const QZ = fZ.readBits(3),
                aZ = fZ.readBits(1),
                {
                  general_profile_space: GZ,
                  general_tier_flag: pZ,
                  general_profile_idc: yZ,
                  general_profile_compatibility_flags: rZ,
                  general_constraint_indicator_flags: NZ,
                  general_level_idc: IZ
                } = eZ(fZ, QZ);
              (0, sZ.Pc)(fZ);
              const CZ = (0, sZ.Pc)(fZ);
              let KZ = 0;
              3 === CZ && (KZ = fZ.readBits(1));
              const vZ = (0, sZ.Pc)(fZ),
                qZ = (0, sZ.Pc)(fZ);
              let zZ = vZ,
                hZ = qZ;
              if (fZ.readBits(1)) {
                const ZZ = (0, sZ.Pc)(fZ),
                  QZ = (0, sZ.Pc)(fZ),
                  aZ = (0, sZ.Pc)(fZ),
                  GZ = (0, sZ.Pc)(fZ);
                let pZ = 1,
                  yZ = 1;
                const rZ = 0 === KZ ? CZ : 0;
                1 === rZ ? (pZ = 2, yZ = 2) : 2 === rZ && (pZ = 2, yZ = 1), zZ -= (ZZ + QZ) * pZ, hZ -= (aZ + GZ) * yZ
              }
              const oZ = (0, sZ.Pc)(fZ),
                nZ = (0, sZ.Pc)(fZ);
              (0, sZ.Pc)(fZ);
              const JZ = fZ.readBits(1);
              let cZ = 0;
              for (let ZZ = JZ ? 0 : QZ; ZZ <= QZ; ZZ++)(0, sZ.Pc)(fZ), cZ = (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ);
              (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), fZ.readBits(1) && fZ.readBits(1) && MZ(fZ), fZ.skipBits(1), fZ.skipBits(1), fZ.readBits(1) && (fZ.skipBits(4), fZ.skipBits(4), (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), fZ.skipBits(1));
              const bZ = (0, sZ.Pc)(fZ);
              if (XZ(fZ, bZ), fZ.readBits(1)) {
                const ZZ = (0, sZ.Pc)(fZ);
                for (let QZ = 0; QZ < ZZ; QZ++)(0, sZ.Pc)(fZ), fZ.skipBits(1)
              }
              fZ.skipBits(1), fZ.skipBits(1);
              let AZ = 2,
                WZ = 2,
                SZ = 2,
                LZ = 0,
                dZ = 0,
                tZ = {
                  num: 1,
                  den: 1
                };
              if (fZ.readBits(1)) {
                const ZZ = EZ(fZ, QZ);
                tZ = ZZ.pixelAspectRatio, AZ = ZZ.colourPrimaries, WZ = ZZ.transferCharacteristics, SZ = ZZ.matrixCoefficients, LZ = ZZ.fullRangeFlag, dZ = ZZ.minSpatialSegmentationIdc
              }
              return {
                displayWidth: zZ,
                displayHeight: hZ,
                pixelAspectRatio: tZ,
                colourPrimaries: AZ,
                transferCharacteristics: WZ,
                matrixCoefficients: SZ,
                fullRangeFlag: LZ,
                maxDecFrameBuffering: cZ + 1,
                spsMaxSubLayersMinus1: QZ,
                spsTemporalIdNestingFlag: aZ,
                generalProfileSpace: GZ,
                generalTierFlag: pZ,
                generalProfileIdc: yZ,
                generalProfileCompatibilityFlags: rZ,
                generalConstraintIndicatorFlags: NZ,
                generalLevelIdc: IZ,
                chromaFormatIdc: CZ,
                bitDepthLumaMinus8: oZ,
                bitDepthChromaMinus8: nZ,
                minSpatialSegmentationIdc: dZ
              }
            } catch (fZ) {
              return GZ.b._error("Error parsing HEVC SPS:", fZ), null
            }
          })(QZ[0]);
          if (!yZ) return null;
          let rZ = 0;
          if (aZ.length > 0) {
            const ZZ = aZ[0],
              fZ = new gZ.e(uZ(ZZ));
            fZ.skipBits(16), (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), fZ.skipBits(1), fZ.skipBits(1), fZ.skipBits(3), fZ.skipBits(1), fZ.skipBits(1), (0, sZ.Pc)(fZ), (0, sZ.Pc)(fZ), (0, sZ.Rc)(fZ), fZ.skipBits(1), fZ.skipBits(1), fZ.readBits(1) && (0, sZ.Pc)(fZ), (0, sZ.Rc)(fZ), (0, sZ.Rc)(fZ), fZ.skipBits(1), fZ.skipBits(1), fZ.skipBits(1), fZ.skipBits(1);
            const QZ = fZ.readBits(1),
              GZ = fZ.readBits(1);
            rZ = QZ || GZ ? QZ && !GZ ? 2 : !QZ && GZ ? 3 : 0 : 0
          }
          const IZ = [...fZ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: NZ.VPS_NUT,
            nalUnits: fZ
          }] : [], ...QZ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: NZ.SPS_NUT,
            nalUnits: QZ
          }] : [], ...aZ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: NZ.PPS_NUT,
            nalUnits: aZ
          }] : [], ...pZ.length ? [{
            arrayCompleteness: 1,
            nalUnitType: SZ(pZ[0][0]),
            nalUnits: pZ
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: yZ.generalProfileSpace,
            generalTierFlag: yZ.generalTierFlag,
            generalProfileIdc: yZ.generalProfileIdc,
            generalProfileCompatibilityFlags: yZ.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: yZ.generalConstraintIndicatorFlags,
            generalLevelIdc: yZ.generalLevelIdc,
            minSpatialSegmentationIdc: yZ.minSpatialSegmentationIdc,
            parallelismType: rZ,
            chromaFormatIdc: yZ.chromaFormatIdc,
            bitDepthLumaMinus8: yZ.bitDepthLumaMinus8,
            bitDepthChromaMinus8: yZ.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: yZ.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: yZ.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: IZ
          }
        } catch (fZ) {
          return GZ.b._error("Error building HEVC Decoder Configuration Record:", fZ), null
        }
      },
      eZ = (ZZ, fZ) => {
        const QZ = ZZ.readBits(2),
          aZ = ZZ.readBits(1),
          sZ = ZZ.readBits(5);
        let GZ = 0;
        for (let gZ = 0; gZ < 32; gZ++) GZ = GZ << 1 | ZZ.readBits(1);
        const pZ = new Uint8Array(6);
        for (let gZ = 0; gZ < 6; gZ++) pZ[gZ] = ZZ.readBits(8);
        const yZ = ZZ.readBits(8),
          rZ = [],
          NZ = [];
        for (let gZ = 0; gZ < fZ; gZ++) rZ.push(ZZ.readBits(1)), NZ.push(ZZ.readBits(1));
        if (fZ > 0)
          for (let gZ = fZ; gZ < 8; gZ++) ZZ.skipBits(2);
        for (let gZ = 0; gZ < fZ; gZ++) rZ[gZ] && ZZ.skipBits(88), NZ[gZ] && ZZ.skipBits(8);
        return {
          general_profile_space: QZ,
          general_tier_flag: aZ,
          general_profile_idc: sZ,
          general_profile_compatibility_flags: GZ,
          general_constraint_indicator_flags: pZ,
          general_level_idc: yZ
        }
      },
      MZ = ZZ => {
        for (let fZ = 0; fZ < 4; fZ++)
          for (let QZ = 0; QZ < (3 === fZ ? 2 : 6); QZ++) {
            if (ZZ.readBits(1)) {
              const QZ = Math.min(64, 1 << 4 + (fZ << 1));
              fZ > 1 && (0, sZ.Rc)(ZZ);
              for (let fZ = 0; fZ < QZ; fZ++)(0, sZ.Rc)(ZZ)
            } else(0, sZ.Pc)(ZZ)
          }
      },
      XZ = (ZZ, fZ) => {
        const QZ = [];
        for (let aZ = 0; aZ < fZ; aZ++) QZ[aZ] = dZ(ZZ, aZ, fZ, QZ)
      },
      dZ = (ZZ, fZ, QZ, aZ) => {
        let GZ = 0,
          pZ = 0,
          yZ = 0;
        if (0 !== fZ && (pZ = ZZ.readBits(1)), pZ) {
          if (fZ === QZ) {
            yZ = fZ - ((0, sZ.Pc)(ZZ) + 1)
          } else yZ = fZ - 1;
          ZZ.readBits(1), (0, sZ.Pc)(ZZ);
          const pZ = aZ[yZ] ?? 0;
          for (let fZ = 0; fZ <= pZ; fZ++) {
            ZZ.readBits(1) || ZZ.readBits(1)
          }
          GZ = aZ[yZ]
        } else {
          const fZ = (0, sZ.Pc)(ZZ),
            QZ = (0, sZ.Pc)(ZZ);
          for (let aZ = 0; aZ < fZ; aZ++)(0, sZ.Pc)(ZZ), ZZ.readBits(1);
          for (let aZ = 0; aZ < QZ; aZ++)(0, sZ.Pc)(ZZ), ZZ.readBits(1);
          GZ = fZ + QZ
        }
        return GZ
      },
      EZ = (ZZ, fZ) => {
        let QZ = 2,
          aZ = 2,
          GZ = 2,
          pZ = 0,
          yZ = 0,
          rZ = {
            num: 1,
            den: 1
          };
        if (ZZ.readBits(1)) {
          const fZ = ZZ.readBits(8);
          if (255 === fZ) rZ = {
            num: ZZ.readBits(16),
            den: ZZ.readBits(16)
          };
          else {
            const ZZ = cZ[fZ];
            ZZ && (rZ = ZZ)
          }
        }
        return ZZ.readBits(1) && ZZ.readBits(1), ZZ.readBits(1) && (ZZ.readBits(3), pZ = ZZ.readBits(1), ZZ.readBits(1) && (QZ = ZZ.readBits(8), aZ = ZZ.readBits(8), GZ = ZZ.readBits(8))), ZZ.readBits(1) && ((0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ)), ZZ.readBits(1), ZZ.readBits(1), ZZ.readBits(1), ZZ.readBits(1) && ((0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ)), ZZ.readBits(1) && (ZZ.readBits(32), ZZ.readBits(32), ZZ.readBits(1) && (0, sZ.Pc)(ZZ), ZZ.readBits(1) && tZ(ZZ, !0, fZ)), ZZ.readBits(1) && (ZZ.readBits(1), ZZ.readBits(1), ZZ.readBits(1), yZ = (0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ)), {
          pixelAspectRatio: rZ,
          colourPrimaries: QZ,
          transferCharacteristics: aZ,
          matrixCoefficients: GZ,
          fullRangeFlag: pZ,
          minSpatialSegmentationIdc: yZ
        }
      },
      tZ = (ZZ, fZ, QZ) => {
        let aZ = !1,
          GZ = !1,
          pZ = !1;
        fZ && (aZ = 1 === ZZ.readBits(1), GZ = 1 === ZZ.readBits(1), (aZ || GZ) && (pZ = 1 === ZZ.readBits(1), pZ && (ZZ.readBits(8), ZZ.readBits(5), ZZ.readBits(1), ZZ.readBits(5)), ZZ.readBits(4), ZZ.readBits(4), pZ && ZZ.readBits(4), ZZ.readBits(5), ZZ.readBits(5), ZZ.readBits(5)));
        for (let yZ = 0; yZ <= QZ; yZ++) {
          let fZ = !0;
          1 === ZZ.readBits(1) || (fZ = 1 === ZZ.readBits(1));
          let QZ = !1;
          fZ ? (0, sZ.Pc)(ZZ) : QZ = 1 === ZZ.readBits(1);
          let yZ = 1;
          if (!QZ) {
            yZ = (0, sZ.Pc)(ZZ) + 1
          }
          aZ && iZ(ZZ, yZ, pZ), GZ && iZ(ZZ, yZ, pZ)
        }
      },
      iZ = (ZZ, fZ, QZ) => {
        for (let aZ = 0; aZ < fZ; aZ++)(0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), QZ && ((0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ)), ZZ.readBits(1)
      },
      HZ = ZZ => {
        const fZ = [];
        fZ.push(ZZ.configurationVersion), fZ.push((3 & ZZ.generalProfileSpace) << 6 | (1 & ZZ.generalTierFlag) << 5 | 31 & ZZ.generalProfileIdc), fZ.push(ZZ.generalProfileCompatibilityFlags >>> 24 & 255), fZ.push(ZZ.generalProfileCompatibilityFlags >>> 16 & 255), fZ.push(ZZ.generalProfileCompatibilityFlags >>> 8 & 255), fZ.push(255 & ZZ.generalProfileCompatibilityFlags), fZ.push(...ZZ.generalConstraintIndicatorFlags), fZ.push(255 & ZZ.generalLevelIdc), fZ.push(240 | ZZ.minSpatialSegmentationIdc >> 8 & 15), fZ.push(255 & ZZ.minSpatialSegmentationIdc), fZ.push(252 | 3 & ZZ.parallelismType), fZ.push(252 | 3 & ZZ.chromaFormatIdc), fZ.push(248 | 7 & ZZ.bitDepthLumaMinus8), fZ.push(248 | 7 & ZZ.bitDepthChromaMinus8), fZ.push(ZZ.avgFrameRate >> 8 & 255), fZ.push(255 & ZZ.avgFrameRate), fZ.push((3 & ZZ.constantFrameRate) << 6 | (7 & ZZ.numTemporalLayers) << 3 | (1 & ZZ.temporalIdNested) << 2 | 3 & ZZ.lengthSizeMinusOne), fZ.push(255 & ZZ.arrays.length);
        for (const QZ of ZZ.arrays) {
          fZ.push((1 & QZ.arrayCompleteness) << 7 | 63 & QZ.nalUnitType), fZ.push(QZ.nalUnits.length >> 8 & 255), fZ.push(255 & QZ.nalUnits.length);
          for (const ZZ of QZ.nalUnits) {
            fZ.push(ZZ.length >> 8 & 255), fZ.push(255 & ZZ.length);
            for (let QZ = 0; QZ < ZZ.length; QZ++) fZ.push(ZZ[QZ])
          }
        }
        return new Uint8Array(fZ)
      },
      PZ = ZZ => {
        try {
          const fZ = (0, sZ.xd)(ZZ);
          let QZ = 0;
          const aZ = fZ.getUint8(QZ++),
            GZ = fZ.getUint8(QZ++),
            pZ = GZ >> 6 & 3,
            yZ = GZ >> 5 & 1,
            rZ = 31 & GZ,
            NZ = fZ.getUint32(QZ, !1);
          QZ += 4;
          const gZ = ZZ.subarray(QZ, QZ + 6);
          QZ += 6;
          const IZ = fZ.getUint8(QZ++),
            CZ = (15 & fZ.getUint8(QZ++)) << 8 | fZ.getUint8(QZ++),
            KZ = 3 & fZ.getUint8(QZ++),
            vZ = 3 & fZ.getUint8(QZ++),
            uZ = 7 & fZ.getUint8(QZ++),
            qZ = 7 & fZ.getUint8(QZ++),
            zZ = fZ.getUint16(QZ, !1);
          QZ += 2;
          const hZ = fZ.getUint8(QZ++),
            oZ = hZ >> 6 & 3,
            nZ = hZ >> 3 & 7,
            JZ = hZ >> 2 & 1,
            cZ = 3 & hZ,
            bZ = fZ.getUint8(QZ++),
            AZ = [];
          for (let sZ = 0; sZ < bZ; sZ++) {
            const aZ = fZ.getUint8(QZ++),
              sZ = aZ >> 7 & 1,
              GZ = 63 & aZ,
              pZ = fZ.getUint16(QZ, !1);
            QZ += 2;
            const yZ = [];
            for (let rZ = 0; rZ < pZ; rZ++) {
              const aZ = fZ.getUint16(QZ, !1);
              QZ += 2, yZ.push(ZZ.subarray(QZ, QZ + aZ)), QZ += aZ
            }
            AZ.push({
              arrayCompleteness: sZ,
              nalUnitType: GZ,
              nalUnits: yZ
            })
          }
          return {
            configurationVersion: aZ,
            generalProfileSpace: pZ,
            generalTierFlag: yZ,
            generalProfileIdc: rZ,
            generalProfileCompatibilityFlags: NZ,
            generalConstraintIndicatorFlags: gZ,
            generalLevelIdc: IZ,
            minSpatialSegmentationIdc: CZ,
            parallelismType: KZ,
            chromaFormatIdc: vZ,
            bitDepthLumaMinus8: uZ,
            bitDepthChromaMinus8: qZ,
            avgFrameRate: zZ,
            constantFrameRate: oZ,
            numTemporalLayers: nZ,
            temporalIdNested: JZ,
            lengthSizeMinusOne: cZ,
            arrays: AZ
          }
        } catch (fZ) {
          return GZ.b._error("Error deserializing HEVC Decoder Configuration Record:", fZ), null
        }
      };
    var UZ;
    ! function(ZZ) {
      ZZ[ZZ.audAllowed = 0] = "audAllowed", ZZ[ZZ.beforeFirstVcl = 1] = "beforeFirstVcl", ZZ[ZZ.afterFirstVcl = 2] = "afterFirstVcl", ZZ[ZZ.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ZZ[ZZ.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(UZ || (UZ = {}));
    const kZ = {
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
      VZ = ZZ => {
        const fZ = new gZ.e(ZZ);
        if (2 !== fZ.readBits(2)) return null;
        const QZ = fZ.readBits(1),
          GZ = (fZ.readBits(1) << 1) + QZ;
        3 === GZ && fZ.skipBits(1);
        if (1 === fZ.readBits(1)) return null;
        if (0 !== fZ.readBits(1)) return null;
        fZ.skipBits(2);
        if (4817730 !== fZ.readBits(24)) return null;
        let pZ = 8;
        if (GZ >= 2) {
          pZ = fZ.readBits(1) ? 12 : 10
        }
        const yZ = fZ.readBits(3);
        let rZ = 0,
          NZ = 0;
        if (7 !== yZ) {
          if (NZ = fZ.readBits(1), 1 === GZ || 3 === GZ) {
            const ZZ = fZ.readBits(1),
              QZ = fZ.readBits(1);
            rZ = ZZ || QZ ? ZZ && !QZ ? 2 : 1 : 3, fZ.skipBits(1)
          } else rZ = 1
        } else rZ = 3, NZ = 1;
        const IZ = (fZ.readBits(16) + 1) * (fZ.readBits(16) + 1);
        let CZ = (0, sZ.uc)(aZ.w).level;
        for (const sZ of aZ.w)
          if (IZ <= sZ.maxPictureSize) {
            CZ = sZ.level;
            break
          } const KZ = kZ[yZ];
        return {
          profile: GZ,
          level: CZ,
          bitDepth: pZ,
          chromaSubsampling: rZ,
          videoFullRangeFlag: NZ,
          colourPrimaries: KZ?.colourPrimaries ?? 2,
          transferCharacteristics: KZ?.transferCharacteristics ?? 2,
          matrixCoefficients: KZ?.matrixCoefficients ?? 2
        }
      },
      DZ = function*(ZZ) {
        const fZ = new gZ.e(ZZ),
          QZ = () => {
            let ZZ = 0;
            for (let QZ = 0; QZ < 8; QZ++) {
              const aZ = fZ.readAlignedByte();
              if (ZZ += (127 & aZ) * 2 ** (7 * QZ), !(128 & aZ)) break;
              if (7 === QZ && 128 & aZ) return null
            }
            return ZZ > 2 ** 32 - 1 ? null : ZZ
          };
        for (; fZ.getBitsLeft() >= 8;) {
          fZ.skipBits(1);
          const aZ = fZ.readBits(4),
            GZ = fZ.readBits(1),
            pZ = fZ.readBits(1);
          let yZ;
          if (fZ.skipBits(1), GZ && fZ.skipBits(8), pZ) {
            const ZZ = QZ();
            if (null === ZZ) return;
            yZ = ZZ
          } else yZ = Math.floor(fZ.getBitsLeft() / 8);
          (0, sZ.V)(fZ.pos % 8 === 0), yield {
            type: aZ,
            data: ZZ.subarray(fZ.pos / 8, fZ.pos / 8 + yZ)
          }, fZ.skipBits(8 * yZ)
        }
      },
      YZ = ZZ => {
        for (const {
            type: fZ,
            data: QZ
          }
          of DZ(ZZ)) {
          if (1 !== fZ) continue;
          const ZZ = new gZ.e(QZ),
            aZ = ZZ.readBits(3),
            sZ = (ZZ.readBits(1), ZZ.readBits(1));
          let GZ = 0,
            pZ = 0,
            yZ = 0;
          if (sZ) GZ = ZZ.readBits(5);
          else {
            let fZ = 0;
            if (ZZ.readBits(1)) {
              ZZ.skipBits(32), ZZ.skipBits(32);
              if (ZZ.readBits(1)) {
                let fZ = 0;
                for (; fZ < 32 && !ZZ.readBits(1);) fZ++;
                fZ < 32 && ZZ.skipBits(fZ)
              }
              fZ = ZZ.readBits(1), fZ && (yZ = ZZ.readBits(5), ZZ.skipBits(32), ZZ.skipBits(5), ZZ.skipBits(5))
            }
            const QZ = ZZ.readBits(1),
              aZ = ZZ.readBits(5);
            for (let sZ = 0; sZ <= aZ; sZ++) {
              ZZ.skipBits(12);
              const aZ = ZZ.readBits(5);
              if (0 === sZ && (GZ = aZ), aZ > 7) {
                const fZ = ZZ.readBits(1);
                0 === sZ && (pZ = fZ)
              }
              if (fZ) {
                if (ZZ.readBits(1)) {
                  const fZ = yZ + 1;
                  ZZ.skipBits(fZ), ZZ.skipBits(fZ), ZZ.skipBits(1)
                }
              }
              if (QZ) {
                ZZ.readBits(1) && ZZ.skipBits(4)
              }
            }
          }
          const rZ = ZZ.readBits(4),
            NZ = ZZ.readBits(4),
            IZ = rZ + 1;
          ZZ.skipBits(IZ);
          const CZ = NZ + 1;
          ZZ.skipBits(CZ);
          let KZ = 0;
          if (KZ = sZ ? 0 : ZZ.readBits(1), KZ && (ZZ.skipBits(4), ZZ.skipBits(3)), ZZ.skipBits(1), ZZ.skipBits(1), ZZ.skipBits(1), !sZ) {
            ZZ.skipBits(1), ZZ.skipBits(1), ZZ.skipBits(1), ZZ.skipBits(1);
            const fZ = ZZ.readBits(1);
            fZ && (ZZ.skipBits(1), ZZ.skipBits(1));
            let QZ = 0;
            if (QZ = ZZ.readBits(1) ? 2 : ZZ.readBits(1), QZ > 0) {
              ZZ.readBits(1) || ZZ.skipBits(1)
            }
            fZ && ZZ.skipBits(3)
          }
          ZZ.skipBits(1), ZZ.skipBits(1), ZZ.skipBits(1);
          const vZ = ZZ.readBits(1);
          let uZ = 8;
          if (2 === aZ && vZ) {
            uZ = ZZ.readBits(1) ? 12 : 10
          } else aZ <= 2 && (uZ = vZ ? 10 : 8);
          let qZ = 0;
          1 !== aZ && (qZ = ZZ.readBits(1));
          let zZ = 2,
            hZ = 2,
            oZ = 2;
          ZZ.readBits(1) && (zZ = ZZ.readBits(8), hZ = ZZ.readBits(8), oZ = ZZ.readBits(8));
          let nZ = 0,
            JZ = 1,
            cZ = 1,
            bZ = 0;
          return qZ ? nZ = ZZ.readBits(1) : 1 === zZ && 13 === hZ && 0 === oZ ? (nZ = 1, JZ = 0, cZ = 0) : (nZ = ZZ.readBits(1), 0 === aZ ? (JZ = 1, cZ = 1) : 1 === aZ ? (JZ = 0, cZ = 0) : 12 === uZ ? (JZ = ZZ.readBits(1), cZ = JZ ? ZZ.readBits(1) : 0) : (JZ = 1, cZ = 0), JZ && cZ && (bZ = ZZ.readBits(2))), {
            profile: aZ,
            level: GZ,
            tier: pZ,
            bitDepth: uZ,
            monochrome: qZ,
            chromaSubsamplingX: JZ,
            chromaSubsamplingY: cZ,
            chromaSamplePosition: bZ,
            videoFullRangeFlag: nZ,
            colourPrimaries: zZ,
            transferCharacteristics: hZ,
            matrixCoefficients: oZ
          }
        }
        return null
      },
      OZ = ZZ => 2 !== ZZ.colourPrimaries || 2 !== ZZ.transferCharacteristics || 2 !== ZZ.matrixCoefficients,
      FZ = ZZ => {
        const fZ = (0, sZ.xd)(ZZ),
          QZ = fZ.getUint8(9),
          aZ = fZ.getUint16(10, !0),
          GZ = fZ.getUint32(12, !0),
          pZ = fZ.getInt16(16, !0),
          yZ = fZ.getUint8(18);
        let rZ = null;
        return yZ && (rZ = ZZ.subarray(19, 21 + QZ)), {
          outputChannelCount: QZ,
          preSkip: aZ,
          inputSampleRate: GZ,
          outputGain: pZ,
          channelMappingFamily: yZ,
          channelMappingTable: rZ
        }
      },
      TZ = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      RZ = ZZ => {
        const fZ = ZZ[0] >> 3,
          QZ = 3 & ZZ[0];
        let aZ;
        return aZ = 0 === QZ ? 1 : 1 === QZ || 2 === QZ ? 2 : 63 & ZZ[1], {
          durationInSamples: TZ[fZ] * aZ
        }
      },
      mZ = ZZ => {
        if (ZZ.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ZZ[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ZZ.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const fZ = ZZ.length,
          QZ = new Uint8Array(fZ);
        for (let gZ = 0; gZ < fZ; gZ++) QZ[gZ] = ZZ[fZ - 1 - gZ];
        const aZ = new gZ.e(QZ);
        let sZ = 0;
        for (; aZ.getBitsLeft() > 97;)
          if (1 === aZ.readBits(1)) {
            sZ = aZ.pos;
            break
          } if (0 === sZ) throw new Error("Invalid Setup header: framing bit not found.");
        let GZ = 0,
          pZ = !1,
          yZ = 0;
        for (; aZ.getBitsLeft() >= 97;) {
          const ZZ = aZ.pos,
            fZ = aZ.readBits(8),
            QZ = aZ.readBits(16),
            sZ = aZ.readBits(16);
          if (fZ > 63 || 0 !== QZ || 0 !== sZ) {
            aZ.pos = ZZ;
            break
          }
          if (aZ.skipBits(1), GZ++, GZ > 64) break;
          aZ.clone().readBits(6) + 1 === GZ && (pZ = !0, yZ = GZ)
        }
        if (!pZ) throw new Error("Invalid Setup header: mode header not found.");
        if (yZ > 63) throw new Error(`Unsupported mode count: ${yZ}.`);
        const rZ = yZ;
        aZ.pos = 0, aZ.skipBits(sZ);
        const NZ = Array(rZ).fill(0);
        for (let gZ = rZ - 1; gZ >= 0; gZ--) aZ.skipBits(40), NZ[gZ] = aZ.readBits(1);
        return {
          modeBlockflags: NZ
        }
      },
      lZ = (ZZ, fZ, QZ) => {
        switch (ZZ) {
          case "avc":
            for (const ZZ of ((ZZ, fZ) => {
                if (fZ.description) {
                  const QZ = 3 & (0, sZ.yd)(fZ.description)[4];
                  return KZ(ZZ, QZ + 1)
                }
                return CZ(ZZ)
              })(QZ, fZ)) {
              const fZ = QZ[ZZ.offset],
                aZ = vZ(fZ);
              if (aZ >= rZ.NON_IDR_SLICE && aZ <= rZ.SLICE_DPC) return "delta";
              if (aZ === rZ.IDR) return "key";
              if (aZ === rZ.SEI && !(0, sZ.Rb)()) {
                const fZ = QZ.subarray(ZZ.offset, ZZ.offset + ZZ.length),
                  aZ = uZ(fZ);
                let GZ = 1;
                do {
                  let ZZ = 0;
                  for (;;) {
                    const fZ = aZ[GZ++];
                    if (void 0 === fZ) break;
                    if (ZZ += fZ, fZ < 255) break
                  }
                  let fZ = 0;
                  for (;;) {
                    const ZZ = aZ[GZ++];
                    if (void 0 === ZZ) break;
                    if (fZ += ZZ, ZZ < 255) break
                  }
                  if (ZZ === 6) {
                    const ZZ = new gZ.e(aZ);
                    ZZ.pos = 8 * GZ;
                    const fZ = (0, sZ.Pc)(ZZ),
                      QZ = ZZ.readBits(1);
                    if (0 === fZ && 1 === QZ) return "key"
                  }
                  GZ += fZ
                } while (GZ < aZ.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ZZ of WZ(QZ, fZ)) {
              const fZ = SZ(QZ[ZZ.offset]);
              if (fZ < NZ.BLA_W_LP) return "delta";
              if (fZ <= NZ.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & QZ[0]) ? "key" : "delta";
          case "vp9": {
            const ZZ = new gZ.e(QZ);
            if (2 !== ZZ.readBits(2)) return null;
            const fZ = ZZ.readBits(1);
            3 === (ZZ.readBits(1) << 1) + fZ && ZZ.skipBits(1);
            if (ZZ.readBits(1)) return null;
            return 0 === ZZ.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ZZ = !1;
            for (const {
                type: fZ,
                data: aZ
              }
              of DZ(QZ))
              if (1 === fZ) {
                const fZ = new gZ.e(aZ);
                fZ.skipBits(4), ZZ = !!fZ.readBits(1)
              } else if (3 === fZ || 6 === fZ || 7 === fZ) {
              if (ZZ) return "key";
              const fZ = new gZ.e(aZ);
              if (fZ.readBits(1)) return null;
              return 0 === fZ.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, sZ.U)(ZZ), (0, sZ.V)(!1)
        }
      };
    var xZ;
    ! function(ZZ) {
      ZZ[ZZ.STREAMINFO = 0] = "STREAMINFO", ZZ[ZZ.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ZZ[ZZ.PICTURE = 6] = "PICTURE"
    }(xZ || (xZ = {}));
    const wZ = (ZZ, fZ, QZ) => {
        const aZ = [ZZ],
          GZ = sZ.td.encode(IZ.c);
        let pZ = new Uint8Array(4 + GZ.length),
          yZ = new DataView(pZ.buffer);
        yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ);
        const rZ = [],
          NZ = (ZZ, fZ) => {
            const QZ = `${ZZ}=${fZ}`,
              GZ = sZ.td.encode(QZ);
            pZ = new Uint8Array(4 + GZ.length), yZ = new DataView(pZ.buffer), yZ.setUint32(0, GZ.length, !0), pZ.set(GZ, 4), aZ.push(pZ), rZ.push(ZZ)
          };
        for (const {
            key: IZ,
            value: uZ
          }
          of(0, sZ.tc)(fZ)) switch (IZ) {
          case "title":
            NZ("TITLE", uZ);
            break;
          case "description":
            NZ("DESCRIPTION", uZ);
            break;
          case "artist":
            NZ("ARTIST", uZ);
            break;
          case "album":
            NZ("ALBUM", uZ);
            break;
          case "albumArtist":
            NZ("ALBUMARTIST", uZ);
            break;
          case "genre":
            NZ("GENRE", uZ);
            break;
          case "date":
            NZ("DATE", uZ.toISOString().slice(0, 10));
            break;
          case "comment":
            NZ("COMMENT", uZ);
            break;
          case "lyrics":
            NZ("LYRICS", uZ);
            break;
          case "trackNumber":
            NZ("TRACKNUMBER", uZ.toString());
            break;
          case "tracksTotal":
            NZ("TRACKTOTAL", uZ.toString());
            break;
          case "discNumber":
            NZ("DISCNUMBER", uZ.toString());
            break;
          case "discsTotal":
            NZ("DISCTOTAL", uZ.toString());
            break;
          case "beatsPerMinute":
            NZ("BPM", uZ.toString());
            break;
          case "images":
            if (!QZ) break;
            for (const ZZ of uZ) {
              const fZ = "coverFront" === ZZ.kind ? 3 : "coverBack" === ZZ.kind ? 4 : 0,
                QZ = new Uint8Array(ZZ.mimeType.length);
              for (let sZ = 0; sZ < ZZ.mimeType.length; sZ++) QZ[sZ] = ZZ.mimeType.charCodeAt(sZ);
              const aZ = sZ.td.encode(ZZ.description ?? ""),
                GZ = new Uint8Array(8 + QZ.length + 4 + aZ.length + 16 + 4 + ZZ.data.length),
                pZ = (0, sZ.xd)(GZ);
              pZ.setUint32(0, fZ, !1), pZ.setUint32(4, QZ.length, !1), GZ.set(QZ, 8), pZ.setUint32(8 + QZ.length, aZ.length, !1), GZ.set(aZ, 12 + QZ.length), pZ.setUint32(28 + QZ.length + aZ.length, ZZ.data.length, !1), GZ.set(ZZ.data, 32 + QZ.length + aZ.length);
              NZ("METADATA_BLOCK_PICTURE", (0, sZ._)(GZ))
            }
            break;
          case "raw":
            break;
          default:
            (0, sZ.U)(IZ)
        }
        if (fZ.raw)
          for (const sZ in fZ.raw) {
            const ZZ = fZ.raw[sZ] ?? fZ.raw[sZ.toLowerCase()];
            if ("vendor" !== sZ && null != ZZ && !rZ.includes(sZ))
              if ("string" === typeof ZZ) NZ(sZ, ZZ);
              else if (Array.isArray(ZZ)) {
              if (ZZ.every((ZZ => "string" === typeof ZZ)))
                for (const fZ of ZZ) NZ(sZ, fZ)
            }
          }
        const gZ = new Uint8Array(4);
        (0, sZ.xd)(gZ).setUint32(0, rZ.length, !0), aZ.splice(2, 0, gZ);
        const CZ = aZ.reduce(((ZZ, fZ) => ZZ + fZ.length), 0),
          KZ = new Uint8Array(CZ);
        let vZ = 0;
        for (const sZ of aZ) KZ.set(sZ, vZ), vZ += sZ.length;
        return KZ
      },
      jZ = ZZ => {
        if (ZZ.length < 7) return null;
        if (11 !== ZZ[0] || 119 !== ZZ[1]) return null;
        const fZ = new gZ.e(ZZ);
        fZ.skipBits(16), fZ.skipBits(16);
        const QZ = fZ.readBits(2);
        if (3 === QZ) return null;
        const aZ = fZ.readBits(6),
          sZ = fZ.readBits(5);
        if (sZ > 8) return null;
        const GZ = fZ.readBits(3),
          pZ = fZ.readBits(3);
        0 !== (1 & pZ) && 1 !== pZ && fZ.skipBits(2), 0 !== (4 & pZ) && fZ.skipBits(2), 2 === pZ && fZ.skipBits(2);
        return {
          fscod: QZ,
          bsid: sZ,
          bsmod: GZ,
          acmod: pZ,
          lfeon: fZ.readBits(1),
          bitRateCode: Math.floor(aZ / 2)
        }
      },
      BZ = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Zf = new Uint8Array([5, 4, 69, 65, 67, 51]),
      ff = [1, 2, 3, 6],
      Qf = ZZ => {
        if (ZZ.length < 6) return null;
        if (11 !== ZZ[0] || 119 !== ZZ[1]) return null;
        const fZ = new gZ.e(ZZ);
        fZ.skipBits(16);
        const QZ = fZ.readBits(2);
        if (fZ.skipBits(3), 0 !== QZ && 2 !== QZ) return null;
        const aZ = fZ.readBits(11),
          sZ = fZ.readBits(2);
        let GZ, rZ = 0;
        3 === sZ ? (rZ = fZ.readBits(2), GZ = 3) : GZ = fZ.readBits(2);
        const NZ = fZ.readBits(3),
          IZ = fZ.readBits(1),
          CZ = fZ.readBits(5);
        if (CZ < 11 || CZ > 16) return null;
        const KZ = ff[GZ];
        let vZ;
        vZ = sZ < 3 ? pZ[sZ] / 1e3 : yZ[rZ] / 1e3;
        return {
          dataRate: Math.round((aZ + 1) * vZ / (16 * KZ)),
          substreams: [{
            fscod: sZ,
            fscod2: rZ,
            bsid: CZ,
            bsmod: 0,
            acmod: NZ,
            lfeon: IZ,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      af = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      sf = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      Gf = [16, 16, 20, 20, 0, 24, 24, 0],
      pf = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      yf = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      rf = [32e3, 44100, 48e3, 0],
      Nf = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      gf = [512, 1024, 2048, 4096],
      If = ZZ => {
        const fZ = Cf(ZZ),
          QZ = (0, sZ.xd)(ZZ);
        let aZ = fZ ? 4 * Math.ceil(fZ.frameSize / 4) : 0,
          GZ = null;
        for (; aZ + 4 <= ZZ.length && 1683496997 === QZ.getUint32(aZ);) {
          const fZ = Kf(ZZ.subarray(aZ));
          if (!fZ) break;
          GZ ??= fZ, aZ += fZ.frameSize
        }
        if (fZ) return {
          frameSize: GZ ? aZ : fZ.frameSize,
          sampleRate: fZ.sampleRate,
          numberOfChannels: fZ.numberOfChannels,
          sampleCount: fZ.sampleCount,
          channelLayout: fZ.channelLayout,
          pcmResolution: fZ.pcmResolution,
          bitRate: fZ.bitRate,
          core: fZ,
          hasExtensions: null !== GZ
        };
        if (!GZ?.asset) return null;
        const {
          asset: pZ
        } = GZ;
        return {
          frameSize: aZ,
          sampleRate: pZ.sampleRate,
          numberOfChannels: pZ.numberOfChannels,
          sampleCount: pZ.sampleCount,
          channelLayout: pZ.channelLayout,
          pcmResolution: pZ.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Cf = ZZ => {
        if (ZZ.length < 18) return null;
        if (127 !== ZZ[0] || 254 !== ZZ[1] || 128 !== ZZ[2] || 1 !== ZZ[3]) return null;
        const fZ = new gZ.e(ZZ);
        if (fZ.skipBits(32), fZ.skipBits(1), 31 !== fZ.readBits(5)) return null;
        const QZ = fZ.readBits(1),
          aZ = fZ.readBits(7) + 1;
        if (aZ % 8 !== 0) return null;
        const sZ = fZ.readBits(14) + 1;
        if (sZ < 96) return null;
        const GZ = fZ.readBits(6);
        if (GZ >= pf.length) return null;
        const pZ = af[fZ.readBits(4)];
        if (0 === pZ) return null;
        const yZ = sf[fZ.readBits(5)];
        if (0 !== fZ.readBits(1)) return null;
        fZ.skipBits(4), fZ.skipBits(5);
        const rZ = fZ.readBits(2);
        if (3 === rZ) return null;
        fZ.skipBits(1), QZ && fZ.skipBits(16), fZ.skipBits(7);
        const NZ = Gf[fZ.readBits(3)];
        if (0 === NZ) return null;
        const IZ = 0 !== rZ;
        return {
          frameSize: sZ,
          sampleRate: pZ,
          numberOfChannels: pf[GZ] + (IZ ? 1 : 0),
          sampleCount: 32 * aZ,
          channelLayout: yf[GZ] | (IZ ? 8 : 0),
          amode: GZ,
          lfePresent: IZ,
          bitRate: yZ,
          pcmResolution: NZ
        }
      },
      Kf = ZZ => {
        if (ZZ.length < 10) return null;
        if (100 !== ZZ[0] || 88 !== ZZ[1] || 32 !== ZZ[2] || 37 !== ZZ[3]) return null;
        const fZ = new gZ.e(ZZ);
        fZ.skipBits(32), fZ.skipBits(8);
        const QZ = fZ.readBits(2),
          aZ = fZ.readBits(1),
          GZ = 8 + 4 * aZ,
          pZ = 16 + 4 * aZ;
        fZ.skipBits(GZ);
        const yZ = fZ.readBits(pZ) + 1,
          rZ = {
            frameSize: yZ,
            asset: null
          };
        if (!fZ.readBits(1)) return rZ;
        const NZ = rf[fZ.readBits(2)],
          IZ = 512 * (fZ.readBits(3) + 1);
        fZ.readBits(1) && fZ.skipBits(36);
        const CZ = fZ.readBits(3) + 1,
          KZ = fZ.readBits(3) + 1,
          vZ = [];
        for (let sZ = 0; sZ < CZ; sZ++) vZ.push(fZ.readBits(QZ + 1));
        for (const gZ of vZ) fZ.skipBits(8 * (0, sZ.Lc)(gZ));
        if (fZ.readBits(1)) {
          fZ.skipBits(2);
          const ZZ = fZ.readBits(2) + 1 << 2,
            QZ = fZ.readBits(2) + 1;
          fZ.skipBits(QZ * ZZ)
        }
        for (let sZ = 0; sZ < KZ; sZ++) fZ.skipBits(pZ);
        fZ.skipBits(9), fZ.skipBits(3), fZ.readBits(1) && fZ.skipBits(4), fZ.readBits(1) && fZ.skipBits(24), fZ.readBits(1) && fZ.skipBits(8 * (fZ.readBits(10) + 1));
        const uZ = fZ.readBits(5) + 1,
          qZ = Nf[fZ.readBits(4)],
          zZ = fZ.readBits(8) + 1;
        let hZ = 0;
        if (fZ.readBits(1) && (zZ > 2 && fZ.skipBits(1), zZ > 6 && fZ.skipBits(1), fZ.readBits(1))) {
          const ZZ = fZ.readBits(2) + 1 << 2;
          hZ = fZ.readBits(ZZ)
        }
        return 0 === NZ || fZ.getBitsLeft() < 0 ? rZ : {
          frameSize: yZ,
          asset: {
            sampleRate: qZ,
            numberOfChannels: zZ,
            sampleCount: Math.round(IZ * qZ / NZ),
            channelLayout: hZ,
            pcmResolution: uZ
          }
        }
      },
      vf = ZZ => {
        const fZ = new Uint8Array(20),
          QZ = (0, sZ.xd)(fZ);
        QZ.setUint32(0, ZZ.sampleRate), QZ.setUint32(4, ZZ.bitRate), QZ.setUint32(8, ZZ.bitRate), fZ[12] = ZZ.pcmResolution;
        const aZ = ZZ.core && !ZZ.hasExtensions ? 1 : 0,
          GZ = new gZ.e(fZ);
        return GZ.seekToByte(13), GZ.writeBits(2, Math.max(gf.indexOf(ZZ.sampleCount), 0)), GZ.writeBits(5, aZ), GZ.writeBits(1, ZZ.core?.lfePresent ? 1 : 0), GZ.writeBits(6, ZZ.core?.amode ?? 0), GZ.writeBits(14, ZZ.core ? ZZ.core.frameSize - 1 : 0), GZ.writeBits(1, 0), GZ.writeBits(3, 0), GZ.writeBits(16, ZZ.channelLayout), GZ.writeBits(1, 0), GZ.writeBits(1, 0), GZ.writeBits(1, 0), GZ.writeBits(5, 0), fZ
      }
  },
  43452: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      D: () => cZ,
      F: () => JZ,
      J: () => nZ,
      K: () => MZ,
      M: () => eZ,
      N: () => LZ,
      O: () => SZ,
      S: () => UZ,
      T: () => kZ,
      U: () => HZ,
      e: () => rZ,
      h: () => gZ,
      i: () => yZ,
      j: () => AZ,
      n: () => pZ,
      r: () => NZ,
      v: () => GZ,
      w: () => CZ,
      y: () => bZ,
      z: () => oZ
    });
    var aZ = QZ(43460),
      sZ = QZ(43415);
    const GZ = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      pZ = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      yZ = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      rZ = [...yZ, ...pZ],
      NZ = ["webvtt"],
      gZ = [{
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
      IZ = [{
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
      CZ = [{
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
      KZ = [{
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
      vZ = ".01.01.01.01.00",
      uZ = ".0.110.01.01.01.0",
      qZ = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      zZ = ["dtsc", "dtsh", "dtsl", "dtse"],
      hZ = [{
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
      oZ = (ZZ, fZ, QZ, aZ, GZ) => {
        if ("avc" === ZZ) {
          const ZZ = 100,
            GZ = Math.ceil(fZ / 16) * Math.ceil(QZ / 16),
            pZ = gZ.find((ZZ => GZ <= ZZ.maxMacroblocks && aZ <= ZZ.maxBitrate)) ?? (0, sZ.uc)(gZ),
            yZ = pZ ? pZ.level : 0;
          return `avc1.${ZZ.toString(16).padStart(2,"0")}${"00"}${yZ.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ZZ) {
          const ZZ = "",
            GZ = 1,
            pZ = "6",
            yZ = fZ * QZ,
            rZ = IZ.find((ZZ => yZ <= ZZ.maxPictureSize && aZ <= ZZ.maxBitrate)) ?? (0, sZ.uc)(IZ),
            NZ = "B0";
          return `hev1.${ZZ}${GZ}.${pZ}.${rZ.tier}${rZ.level}.${NZ}`
        }
        if ("vp8" === ZZ) return "vp8";
        if ("vp9" === ZZ) {
          const ZZ = fZ * QZ,
            GZ = "08";
          return `vp09.${"00"}.${(CZ.find((fZ=>ZZ<=fZ.maxPictureSize&&aZ<=fZ.maxBitrate))??(0,sZ.uc)(CZ)).level.toString().padStart(2,"0")}.${GZ}`
        }
        if ("av1" === ZZ) {
          const ZZ = 0,
            GZ = fZ * QZ,
            pZ = KZ.find((ZZ => GZ <= ZZ.maxPictureSize && aZ <= ZZ.maxBitrate)) ?? (0, sZ.uc)(KZ),
            yZ = "08";
          return `av01.${ZZ}.${pZ.level.toString().padStart(2,"0")}${pZ.tier}.${yZ}`
        }
        if ("prores" === ZZ) {
          const ZZ = 2073600,
            sZ = Math.pow(fZ * QZ / ZZ, .95),
            pZ = hZ.filter((ZZ => ZZ.alpha === GZ));
          let yZ = pZ[0].fourCc,
            rZ = 1 / 0;
          for (const {
              fourCc: fZ,
              bitrate: QZ
            }
            of pZ) {
            const ZZ = Math.abs(QZ * sZ - aZ);
            ZZ < rZ && (rZ = ZZ, yZ = fZ)
          }
          return yZ
        }
        throw (0, sZ.U)(ZZ), new TypeError(`Unhandled codec '${String(ZZ)}'.`)
      },
      nZ = ZZ => {
        const fZ = ZZ.split(".");
        return [1, 1, Number(fZ[1]), 2, 1, Number(fZ[2]), 3, 1, Number(fZ[3]), 4, 1, fZ[4] ? Number(fZ[4]) : 1]
      },
      JZ = ZZ => {
        const fZ = ZZ.split("."),
          QZ = Number(fZ[1]),
          aZ = fZ[2],
          sZ = (QZ << 5) + Number(aZ.slice(0, -1)),
          GZ = "H" === aZ.slice(-1) ? 1 : 0,
          pZ = Number(fZ[3]);
        return [129, sZ, (GZ << 7) + ((8 === pZ ? 0 : 1) << 6) + ((12 === pZ ? 1 : 0) << 5) + ((fZ[4] ? Number(fZ[4]) : 0) << 4) + ((fZ[5] ? Number(fZ[5][0]) : 1) << 3) + ((fZ[5] ? Number(fZ[5][1]) : 1) << 2) + (fZ[5] ? Number(fZ[5][2]) : 0), 0]
      },
      cZ = ZZ => {
        const {
          codec: fZ,
          codecDescription: QZ,
          colorSpace: GZ,
          avcCodecInfo: pZ,
          hevcCodecInfo: yZ,
          vp9CodecInfo: rZ,
          av1CodecInfo: NZ,
          proresFormat: gZ
        } = ZZ;
        if ("avc" === fZ) {
          if ((0, sZ.V)(null !== ZZ.avcType), pZ) {
            const fZ = new Uint8Array([pZ.avcProfileIndication, pZ.profileCompatibility, pZ.avcLevelIndication]);
            return `avc${ZZ.avcType}.${(0,sZ.cb)(fZ)}`
          }
          if (!QZ || QZ.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ZZ.avcType}.${(0,sZ.cb)(QZ.subarray(1,4))}`
        }
        if ("hevc" === fZ) {
          let ZZ, fZ, aZ, GZ, pZ, rZ;
          if (yZ) ZZ = yZ.generalProfileSpace, fZ = yZ.generalProfileIdc, aZ = (0, sZ.Uc)(yZ.generalProfileCompatibilityFlags), GZ = yZ.generalTierFlag, pZ = yZ.generalLevelIdc, rZ = [...yZ.generalConstraintIndicatorFlags];
          else {
            if (!QZ || QZ.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const yZ = (0, sZ.xd)(QZ),
              NZ = yZ.getUint8(1);
            ZZ = NZ >> 6 & 3, fZ = 31 & NZ, aZ = (0, sZ.Uc)(yZ.getUint32(2)), GZ = NZ >> 5 & 1, pZ = yZ.getUint8(12), rZ = [];
            for (let ZZ = 0; ZZ < 6; ZZ++) rZ.push(yZ.getUint8(6 + ZZ))
          }
          let NZ = "hev1.";
          for (NZ += ["", "A", "B", "C"][ZZ] + fZ, NZ += ".", NZ += aZ.toString(16).toUpperCase(), NZ += ".", NZ += 0 === GZ ? "L" : "H", NZ += pZ; rZ.length > 0 && 0 === rZ[rZ.length - 1];) rZ.pop();
          return rZ.length > 0 && (NZ += ".", NZ += rZ.map((ZZ => ZZ.toString(16).toUpperCase())).join(".")), NZ
        }
        if ("vp8" === fZ) return "vp8";
        if ("vp9" === fZ) {
          if (!rZ) {
            const fZ = ZZ.width * ZZ.height;
            let QZ = (0, sZ.uc)(CZ).level;
            for (const ZZ of CZ)
              if (fZ <= ZZ.maxPictureSize) {
                QZ = ZZ.level;
                break
              } return `vp09.00.${QZ.toString().padStart(2,"0")}.08`
          }
          let fZ = `vp09.${rZ.profile.toString().padStart(2,"0")}.${rZ.level.toString().padStart(2,"0")}.${rZ.bitDepth.toString().padStart(2,"0")}.${rZ.chromaSubsampling.toString().padStart(2,"0")}`;
          return fZ += `.${rZ.colourPrimaries.toString().padStart(2,"0")}.${rZ.transferCharacteristics.toString().padStart(2,"0")}.${rZ.matrixCoefficients.toString().padStart(2,"0")}.${rZ.videoFullRangeFlag.toString().padStart(2,"0")}`, fZ.endsWith(vZ) && (fZ = fZ.slice(0, -15)), fZ
        }
        if ("av1" === fZ) {
          if (!NZ) {
            const fZ = ZZ.width * ZZ.height;
            let QZ = (0, sZ.uc)(CZ).level;
            for (const ZZ of CZ)
              if (fZ <= ZZ.maxPictureSize) {
                QZ = ZZ.level;
                break
              } return `av01.0.${QZ.toString().padStart(2,"0")}M.08`
          }
          const fZ = NZ.profile,
            QZ = NZ.level.toString().padStart(2, "0"),
            pZ = NZ.tier ? "H" : "M",
            yZ = NZ.bitDepth.toString().padStart(2, "0"),
            rZ = NZ.monochrome ? "1" : "0",
            gZ = 100 * NZ.chromaSubsamplingX + 10 * NZ.chromaSubsamplingY + 1 * (NZ.chromaSubsamplingX && NZ.chromaSubsamplingY ? NZ.chromaSamplePosition : 0);
          let IZ, KZ, vZ, qZ;
          (0, aZ.u)(NZ) ? (IZ = NZ.colourPrimaries, KZ = NZ.transferCharacteristics, vZ = NZ.matrixCoefficients, qZ = NZ.videoFullRangeFlag) : (IZ = GZ?.primaries ? sZ.g[GZ.primaries] : 1, KZ = GZ?.transfer ? sZ.C[GZ.transfer] : 1, vZ = GZ?.matrix ? sZ.u[GZ.matrix] : 1, qZ = GZ?.fullRange ? 1 : 0);
          let zZ = `av01.${fZ}.${QZ}${pZ}.${yZ}`;
          return zZ += `.${rZ}.${gZ.toString().padStart(3,"0")}`, zZ += `.${IZ.toString().padStart(2,"0")}`, zZ += `.${KZ.toString().padStart(2,"0")}`, zZ += `.${vZ.toString().padStart(2,"0")}`, zZ += `.${qZ}`, zZ.endsWith(uZ) && (zZ = zZ.slice(0, -17)), zZ
        }
        if ("prores" === fZ) return gZ ?? "apch";
        throw null !== fZ && (0, sZ.U)(fZ), new TypeError(`Unhandled codec '${fZ}'.`)
      },
      bZ = (ZZ, fZ, QZ) => {
        if ("aac" === ZZ) return fZ >= 2 && QZ <= 24e3 ? "mp4a.40.29" : QZ <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ZZ) return "mp3";
        if ("opus" === ZZ) return "opus";
        if ("vorbis" === ZZ) return "vorbis";
        if ("flac" === ZZ) return "flac";
        if ("ac3" === ZZ) return "ac-3";
        if ("eac3" === ZZ) return "ec-3";
        if ("dts" === ZZ) return "dtsc";
        if (pZ.includes(ZZ)) return ZZ;
        throw new TypeError(`Unhandled codec '${ZZ}'.`)
      },
      AZ = 48e3,
      WZ = /^pcm-([usf])(\d+)(be)?$/,
      SZ = ZZ => {
        if ((0, sZ.V)(pZ.includes(ZZ)), "ulaw" === ZZ) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ZZ) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const fZ = WZ.exec(ZZ);
        let QZ;
        (0, sZ.V)(fZ), QZ = "u" === fZ[1] ? "unsigned" : "s" === fZ[1] ? "signed" : "float";
        return {
          dataType: QZ,
          sampleSize: Number(fZ[2]) / 8,
          littleEndian: "be" !== fZ[3],
          silentValue: "pcm-u8" === ZZ ? 128 : 0
        }
      },
      LZ = ZZ => ZZ.startsWith("avc1") || ZZ.startsWith("avc3") ? "avc" : ZZ.startsWith("hev1") || ZZ.startsWith("hvc1") ? "hevc" : "vp8" === ZZ ? "vp8" : ZZ.startsWith("vp09") ? "vp9" : ZZ.startsWith("av01") ? "av1" : qZ.includes(ZZ) ? "prores" : "mp3" === ZZ || "mp4a.69" === ZZ || "mp4a.6B" === ZZ || "mp4a.6b" === ZZ || "mp4a.40.34" === ZZ ? "mp3" : ZZ.startsWith("mp4a.40.") || "mp4a.67" === ZZ ? "aac" : "opus" === ZZ || "Opus" === ZZ ? "opus" : "vorbis" === ZZ ? "vorbis" : "flac" === ZZ ? "flac" : "ac-3" === ZZ || "ac3" === ZZ ? "ac3" : "ec-3" === ZZ || "eac3" === ZZ ? "eac3" : zZ.includes(ZZ) ? "dts" : "ulaw" === ZZ ? "ulaw" : "alaw" === ZZ ? "alaw" : WZ.test(ZZ) ? ZZ : "webvtt" === ZZ ? "webvtt" : null,
      eZ = ZZ => "avc" === ZZ ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ZZ ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      MZ = ZZ => "aac" === ZZ ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ZZ ? {
        opus: {
          format: "opus"
        }
      } : {},
      XZ = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...qZ],
      dZ = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      EZ = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      tZ = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      iZ = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      HZ = (ZZ, fZ) => {
        if (!ZZ) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ZZ) throw new TypeError("Video chunk metadata must be an object.");
        if (!ZZ.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ZZ.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ZZ.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!XZ.some((fZ => ZZ.decoderConfig.codec.startsWith(fZ)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ZZ.decoderConfig.codedWidth) || ZZ.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ZZ.decoderConfig.codedHeight) || ZZ.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ZZ.decoderConfig.displayAspectWidth && (!Number.isInteger(ZZ.decoderConfig.displayAspectWidth) || ZZ.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ZZ.decoderConfig.displayAspectHeight && (!Number.isInteger(ZZ.decoderConfig.displayAspectHeight) || ZZ.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ZZ.decoderConfig.displayAspectWidth !== (void 0 !== ZZ.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ZZ.decoderConfig.description && !(0, sZ.Nb)(ZZ.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ZZ.decoderConfig.colorSpace) {
          const {
            colorSpace: fZ
          } = ZZ.decoderConfig;
          if ("object" !== typeof fZ) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const QZ = Object.keys(sZ.g);
          if (null != fZ.primaries && !QZ.includes(fZ.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${QZ.join(", ")}.`);
          const aZ = Object.keys(sZ.C);
          if (null != fZ.transfer && !aZ.includes(fZ.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${aZ.join(", ")}.`);
          const GZ = Object.keys(sZ.u);
          if (null != fZ.matrix && !GZ.includes(fZ.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${GZ.join(", ")}.`);
          if (null != fZ.fullRange && "boolean" !== typeof fZ.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ZZ.decoderConfig.codec.startsWith("avc1") || ZZ.decoderConfig.codec.startsWith("avc3")) {
          if (!dZ.test(ZZ.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ZZ.decoderConfig.codec.startsWith("hev1") || ZZ.decoderConfig.codec.startsWith("hvc1")) {
          if (!EZ.test(ZZ.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ZZ.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ZZ.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ZZ.decoderConfig.codec.startsWith("vp09")) {
          if (!tZ.test(ZZ.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ZZ.decoderConfig.codec.startsWith("av01")) {
          if (!iZ.test(ZZ.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (qZ.some((fZ => ZZ.decoderConfig.codec.startsWith(fZ))) && !qZ.some((fZ => ZZ.decoderConfig.codec === fZ))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${qZ.join(", ")}.`);
        if (null !== fZ && LZ(ZZ.decoderConfig.codec) !== fZ) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ZZ.decoderConfig.codec}' does not fit to the track codec '${fZ}'.`)
      },
      PZ = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      UZ = (ZZ, fZ) => {
        if (!ZZ) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ZZ) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ZZ.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ZZ.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ZZ.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!PZ.some((fZ => ZZ.decoderConfig.codec.startsWith(fZ)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ZZ.decoderConfig.sampleRate) || ZZ.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ZZ.decoderConfig.numberOfChannels) || ZZ.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ZZ.decoderConfig.description && !(0, sZ.Nb)(ZZ.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ZZ.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ZZ.decoderConfig.codec && "mp4a.6B" !== ZZ.decoderConfig.codec && "mp4a.6b" !== ZZ.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ZZ.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ZZ.decoderConfig.codec.startsWith("mp3") || ZZ.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ZZ.decoderConfig.codec && "mp4a.69" !== ZZ.decoderConfig.codec && "mp4a.6B" !== ZZ.decoderConfig.codec && "mp4a.6b" !== ZZ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ZZ.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ZZ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ZZ.decoderConfig.description && ZZ.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ZZ.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ZZ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ZZ.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ZZ.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ZZ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const fZ = 42;
          if (!ZZ.decoderConfig.description || ZZ.decoderConfig.description.byteLength < fZ) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ZZ.decoderConfig.codec.startsWith("ac-3") || ZZ.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ZZ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ZZ.decoderConfig.codec.startsWith("ec-3") || ZZ.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ZZ.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ZZ.decoderConfig.codec.startsWith("dts")) {
          if (!zZ.includes(ZZ.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${zZ.join(", ")}.`)
        } else if ((ZZ.decoderConfig.codec.startsWith("pcm") || ZZ.decoderConfig.codec.startsWith("ulaw") || ZZ.decoderConfig.codec.startsWith("alaw")) && !pZ.includes(ZZ.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${pZ.join(", ")}).`);
        if (null !== fZ && LZ(ZZ.decoderConfig.codec) !== fZ) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ZZ.decoderConfig.codec}' does not fit to the track codec '${fZ}'.`)
      },
      kZ = ZZ => {
        if (!ZZ) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ZZ) throw new TypeError("Subtitle metadata must be an object.");
        if (!ZZ.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ZZ.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ZZ.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43502: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ,
      d: () => IZ,
      g: () => zZ,
      k: () => rZ,
      m: () => hZ,
      n: () => NZ,
      q: () => pZ
    });
    var aZ = QZ(43452),
      sZ = QZ(43415),
      GZ = QZ(43509);
    new Map, new Map;
    const pZ = ZZ => {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("Encoding config must be an object.");
        if (!aZ.v.includes(ZZ.codec)) throw new TypeError(`Invalid video codec '${ZZ.codec}'. Must be one of: ${aZ.v.join(", ")}.`);
        const fZ = ZZ.bitrate;
        if (void 0 === ZZ.quality && void 0 === fZ) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ZZ.quality && void 0 !== fZ) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ZZ.quality && !(ZZ.quality instanceof CZ)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== fZ && !(fZ instanceof CZ) && (!Number.isInteger(fZ) || fZ <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ZZ.keyFrameInterval && (!Number.isFinite(ZZ.keyFrameInterval) || ZZ.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ZZ.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ZZ.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ZZ.transform) {
          if ("object" !== typeof ZZ.transform || !ZZ.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ZZ.transform.width && (!Number.isInteger(ZZ.transform.width) || ZZ.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ZZ.transform.height && (!Number.isInteger(ZZ.transform.height) || ZZ.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ZZ.transform.fit && !["fill", "contain", "cover"].includes(ZZ.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ZZ.transform.width && void 0 !== ZZ.transform.height && void 0 === ZZ.transform.fit && !["fill", "contain", "cover"].includes(ZZ.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ZZ.transform.fit && ["fill", "contain", "cover"].includes(ZZ.sizeChangeBehavior) && ZZ.transform.fit !== ZZ.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ZZ.transform.rotate && ![0, 90, 180, 270].includes(ZZ.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ZZ.transform.flip && "boolean" !== typeof ZZ.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ZZ.transform.crop && (0, GZ.o)(ZZ.transform.crop, "config.transform."), void 0 !== ZZ.transform.process && "function" !== typeof ZZ.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ZZ.transform.frameRate && (!Number.isFinite(ZZ.transform.frameRate) || ZZ.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ZZ.transform.force && "boolean" !== typeof ZZ.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ZZ.onEncodedPacket && "function" !== typeof ZZ.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ZZ.onEncoderConfig && "function" !== typeof ZZ.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ZZ.onEncodedSample && "function" !== typeof ZZ.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        yZ(ZZ.codec, ZZ)
      },
      yZ = (ZZ, fZ) => {
        if (!fZ || "object" !== typeof fZ) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== fZ.alpha && !["discard", "keep"].includes(fZ.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const QZ = fZ.bitrateMode;
        if (void 0 !== QZ && !["constant", "variable"].includes(QZ)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== fZ.latencyMode && !["quality", "realtime"].includes(fZ.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== fZ.fullCodecString && "string" !== typeof fZ.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== fZ.fullCodecString && (0, aZ.N)(fZ.fullCodecString) !== ZZ) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ZZ}).`);
        if (void 0 !== fZ.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(fZ.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== fZ.scalabilityMode && "string" !== typeof fZ.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== fZ.contentHint && "string" !== typeof fZ.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      rZ = ZZ => {
        const fZ = ZZ.bitrateMode,
          QZ = ZZ.quality._toVideoRateControl(ZZ.codec, ZZ.width, ZZ.height, fZ),
          GZ = (fZ, QZ, sZ) => ({
            codec: ZZ.fullCodecString ?? (0, aZ.z)(ZZ.codec, ZZ.width, ZZ.height, sZ, "keep" === ZZ.alpha),
            width: ZZ.width,
            height: ZZ.height,
            displayWidth: ZZ.squarePixelWidth,
            displayHeight: ZZ.squarePixelHeight,
            bitrate: fZ,
            bitrateMode: QZ,
            alpha: ZZ.alpha ?? "discard",
            framerate: ZZ.framerate,
            latencyMode: ZZ.latencyMode,
            hardwareAcceleration: ZZ.hardwareAcceleration,
            scalabilityMode: ZZ.scalabilityMode,
            contentHint: ZZ.contentHint,
            ...(0, aZ.M)(ZZ.codec)
          }),
          pZ = [];
        return null !== QZ.quantizer && pZ.push({
          config: GZ(void 0, "quantizer", QZ.bitrate),
          quantizer: QZ.quantizer
        }), "quantizer" !== QZ.bitrateMode && pZ.push({
          config: GZ(QZ.bitrate, QZ.bitrateMode, QZ.bitrate),
          quantizer: null
        }), (0, sZ.V)(pZ.length > 0), pZ
      },
      NZ = ZZ => {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("Encoding config must be an object.");
        if (!aZ.e.includes(ZZ.codec)) throw new TypeError(`Invalid audio codec '${ZZ.codec}'. Must be one of: ${aZ.e.join(", ")}.`);
        const fZ = ZZ.bitrate;
        if (void 0 === ZZ.quality && void 0 === fZ && !aZ.n.includes(ZZ.codec) && "flac" !== ZZ.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ZZ.quality && void 0 !== fZ) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ZZ.quality && !(ZZ.quality instanceof CZ)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== fZ && !(fZ instanceof CZ) && (!Number.isInteger(fZ) || fZ <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ZZ.transform) {
          if ("object" !== typeof ZZ.transform || !ZZ.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ZZ.transform.numberOfChannels && (!Number.isInteger(ZZ.transform.numberOfChannels) || ZZ.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ZZ.transform.sampleRate && (!Number.isInteger(ZZ.transform.sampleRate) || ZZ.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ZZ.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ZZ.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ZZ.transform.process && "function" !== typeof ZZ.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ZZ.onEncodedPacket && "function" !== typeof ZZ.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ZZ.onEncoderConfig && "function" !== typeof ZZ.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ZZ.onEncodedSample && "function" !== typeof ZZ.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        gZ(ZZ.codec, ZZ)
      },
      gZ = (ZZ, fZ) => {
        if (!fZ || "object" !== typeof fZ) throw new TypeError("Encoding options must be an object.");
        const QZ = fZ.bitrateMode;
        if (void 0 !== QZ && !["constant", "variable"].includes(QZ)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== fZ.fullCodecString && "string" !== typeof fZ.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== fZ.fullCodecString && (0, aZ.N)(fZ.fullCodecString) !== ZZ) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ZZ}).`)
      },
      IZ = ZZ => {
        const fZ = ZZ.bitrateMode;
        return {
          codec: ZZ.fullCodecString ?? (0, aZ.y)(ZZ.codec, ZZ.numberOfChannels, ZZ.sampleRate),
          numberOfChannels: ZZ.numberOfChannels,
          sampleRate: ZZ.sampleRate,
          bitrate: ZZ.quality?._toAudioBitrate(ZZ.codec),
          bitrateMode: ZZ.quality?._bitrateMode ?? fZ,
          ...(0, aZ.K)(ZZ.codec)
        }
      };
    class CZ {
      constructor(ZZ) {
        if ("number" !== typeof ZZ && "string" !== typeof ZZ || (ZZ = {
            quality: ZZ
          }), !ZZ || "object" !== typeof ZZ) throw new TypeError("options must be an object.");
        if (void 0 !== ZZ.bitrateMode && !["constant", "variable"].includes(ZZ.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ZZ) {
          if ("string" === typeof ZZ.quality ? !(ZZ.quality in KZ) : "number" !== typeof ZZ.quality || Number.isNaN(ZZ.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ZZ.preferBitrate && "boolean" !== typeof ZZ.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ZZ || "quantizer" in ZZ) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ZZ.quality ? KZ[ZZ.quality] : ZZ.quality, this._preferBitrate = ZZ.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ZZ.bitrate && (!Number.isInteger(ZZ.bitrate) || ZZ.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ZZ.quantizer && (!Number.isInteger(ZZ.quantizer) || ZZ.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ZZ.bitrate && void 0 === ZZ.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ZZ) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ZZ.bitrate, this._quantizer = ZZ.quantizer
        }
        this._bitrateMode = ZZ.bitrateMode
      }
      _toVideoRateControl(ZZ, fZ, QZ, aZ) {
        const GZ = vZ[ZZ];
        let pZ, yZ = null,
          rZ = this._bitrateMode ?? aZ ?? "variable";
        if (void 0 !== this._quantizer) {
          if (GZ)
            if (this._quantizer < GZ.min || this._quantizer > GZ.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ZZ}'; must be between ${GZ.min} and ${GZ.max}.`)
            } else yZ = this._quantizer, void 0 === this._bitrate && (rZ = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ZZ}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && GZ && !this._preferBitrate && ((0, sZ.V)(void 0 !== this._quality), yZ = (0, sZ.hb)(Math.round((0, sZ.vc)(GZ.worst, GZ.best, this._quality)), GZ.min, GZ.max));
        if (void 0 !== this._bitrate) pZ = this._bitrate;
        else {
          let aZ = this._quality;
          void 0 === aZ && ((0, sZ.V)(null !== yZ && GZ), aZ = (0, sZ.hb)((yZ - GZ.worst) / (GZ.best - GZ.worst), 0, 1)), pZ = qZ(ZZ, fZ, QZ, uZ(aZ))
        }
        return {
          quantizer: yZ,
          bitrate: pZ,
          bitrateMode: rZ
        }
      }
      _toVideoBitrate(ZZ, fZ, QZ) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, sZ.V)(void 0 !== this._quality), qZ(ZZ, fZ, QZ, uZ(this._quality)))
      }
      _toAudioBitrate(ZZ) {
        if (aZ.n.includes(ZZ) || "flac" === ZZ) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const fZ = uZ(this._quality),
          QZ = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ZZ];
        if (!QZ) throw new Error(`Unhandled codec: ${ZZ}`);
        let sZ = QZ * fZ;
        if ("aac" === ZZ) {
          sZ = [96e3, 128e3, 16e4, 192e3].reduce(((ZZ, fZ) => Math.abs(fZ - sZ) < Math.abs(ZZ - sZ) ? fZ : ZZ))
        } else if ("opus" === ZZ || "vorbis" === ZZ) sZ = Math.max(6e3, sZ);
        else if ("mp3" === ZZ) {
          sZ = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ZZ, fZ) => Math.abs(fZ - sZ) < Math.abs(ZZ - sZ) ? fZ : ZZ))
        }
        return 1e3 * Math.round(sZ / 1e3)
      }
    }
    const KZ = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      vZ = {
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
      uZ = ZZ => .3 * Math.exp(2.5538 * ZZ),
      qZ = (ZZ, fZ, QZ, aZ) => {
        const sZ = fZ * QZ,
          GZ = 3e6,
          pZ = GZ * Math.pow(sZ / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ZZ] * aZ;
        return 1e3 * Math.ceil(pZ / 1e3)
      },
      zZ = (ZZ, fZ) => "avc" === ZZ ? {
        avc: {
          quantizer: fZ
        }
      } : "hevc" === ZZ ? {
        hevc: {
          quantizer: fZ
        }
      } : "vp9" === ZZ ? {
        vp9: {
          quantizer: fZ
        }
      } : "av1" === ZZ ? {
        av1: {
          quantizer: fZ
        }
      } : void(0, sZ.V)(!1),
      hZ = (ZZ, fZ) => void 0 !== ZZ ? ZZ : void 0 !== fZ ? fZ instanceof CZ ? fZ : new CZ({
        bitrate: fZ
      }) : void 0
  },
  43464: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ, sZ = QZ(43415);
    ! function(ZZ) {
      ZZ[ZZ.Silent = 0] = "Silent", ZZ[ZZ.Errors = 1] = "Errors", ZZ[ZZ.Warnings = 2] = "Warnings", ZZ[ZZ.Info = 3] = "Info"
    }(aZ || (aZ = {}));
    class GZ {
      constructor() {}
      static get level() {
        return GZ._level
      }
      static set level(ZZ) {
        if (ZZ !== aZ.Silent && ZZ !== aZ.Errors && ZZ !== aZ.Warnings && ZZ !== aZ.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        GZ._level = ZZ
      }
      static get _emitter() {
        return GZ._emitterInstance ??= new sZ.n
      }
      static on(ZZ, fZ, QZ) {
        return GZ._emitter.on(ZZ, fZ, QZ)
      }
      static _error() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        GZ._emitter._emit("error", fZ), GZ._level >= aZ.Errors && console.error(...fZ)
      }
      static _warn() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        GZ._emitter._emit("warn", fZ), GZ._level >= aZ.Warnings && console.warn(...fZ)
      }
      static _info() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        GZ._emitter._emit("info", fZ), GZ._level >= aZ.Info && console.info(...fZ)
      }
    }
    GZ._level = aZ.Info, GZ._emitterInstance = null
  },
  43513: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      g: () => gZ,
      k: () => rZ,
      m: () => IZ,
      p: () => pZ
    });
    QZ(43439);
    var aZ = QZ(43452);
    QZ(43415), QZ(43472);
    var sZ = QZ(43494);
    QZ(43509), QZ(43502);
    QZ(43460), QZ(43464), "function" === typeof SuppressedError && SuppressedError;
    class GZ {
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
      async _flushAndClose(ZZ) {}
      close() {
        if (this._closingPromise) return;
        const ZZ = this._connectedTrack;
        if (!ZZ) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ZZ.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ZZ.output.state && "finalized" !== ZZ.output.state && ZZ.output._muxer.onTrackClose(ZZ)
        })()
      }
      async _flushOrWaitForOngoingClose(ZZ) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ZZ), this._closed = !0
        })()
      }
    }
    class pZ extends GZ {
      constructor(ZZ) {
        if (super(), !aZ.v.includes(ZZ)) throw new TypeError(`Invalid video codec '${ZZ}'. Must be one of: ${aZ.v.join(", ")}.`);
        this._codec = ZZ
      }
    }
    const yZ = (ZZ, fZ) => {
      if (ZZ.metadata.hasOnlyKeyPackets && "key" !== fZ.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class rZ extends pZ {
      constructor(ZZ) {
        super(ZZ)
      }
      add(ZZ, fZ) {
        if (!(ZZ instanceof sZ.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (ZZ.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== fZ && (!fZ || "object" !== typeof fZ)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), yZ(this._connectedTrack, ZZ), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ZZ, fZ)
      }
    }
    class NZ extends GZ {
      constructor(ZZ) {
        if (super(), !aZ.e.includes(ZZ)) throw new TypeError(`Invalid audio codec '${ZZ}'. Must be one of: ${aZ.e.join(", ")}.`);
        this._codec = ZZ
      }
    }
    class gZ extends NZ {
      constructor(ZZ) {
        super(ZZ)
      }
      add(ZZ, fZ) {
        if (!(ZZ instanceof sZ.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (ZZ.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== fZ && (!fZ || "object" !== typeof fZ)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ZZ, fZ)
      }
    }
    class IZ extends GZ {
      constructor(ZZ) {
        if (super(), !aZ.r.includes(ZZ)) throw new TypeError(`Invalid subtitle codec '${ZZ}'. Must be one of: ${aZ.r.join(", ")}.`);
        this._codec = ZZ
      }
    }
  },
  43423: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      d: () => rZ,
      e: () => sZ,
      h: () => yZ,
      i: () => pZ,
      l: () => NZ
    });
    var aZ = QZ(43415);
    class sZ {
      constructor(ZZ, fZ) {
        if (this.data = ZZ, this.mimeType = fZ, !(ZZ instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof fZ) throw new TypeError("mimeType must be a string.")
      }
    }
    class GZ {
      constructor(ZZ, fZ, QZ, aZ) {
        if (this.data = ZZ, this.mimeType = fZ, this.name = QZ, this.description = aZ, !(ZZ instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== fZ && "string" !== typeof fZ) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== QZ && "string" !== typeof QZ) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== aZ && "string" !== typeof aZ) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const pZ = ZZ => {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("tags must be an object.");
        if (void 0 !== ZZ.title && "string" !== typeof ZZ.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ZZ.description && "string" !== typeof ZZ.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ZZ.artist && "string" !== typeof ZZ.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ZZ.album && "string" !== typeof ZZ.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ZZ.albumArtist && "string" !== typeof ZZ.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ZZ.trackNumber && (!Number.isInteger(ZZ.trackNumber) || ZZ.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ZZ.tracksTotal && (!Number.isInteger(ZZ.tracksTotal) || ZZ.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ZZ.discNumber && (!Number.isInteger(ZZ.discNumber) || ZZ.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ZZ.discsTotal && (!Number.isInteger(ZZ.discsTotal) || ZZ.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ZZ.genre && "string" !== typeof ZZ.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ZZ.date && (!(ZZ.date instanceof Date) || Number.isNaN(ZZ.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ZZ.beatsPerMinute && (!Number.isInteger(ZZ.beatsPerMinute) || ZZ.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ZZ.lyrics && "string" !== typeof ZZ.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ZZ.images) {
          if (!Array.isArray(ZZ.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const fZ of ZZ.images) {
            if (!fZ || "object" !== typeof fZ) throw new TypeError("Each image in tags.images must be an object.");
            if (!(fZ.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof fZ.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(fZ.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ZZ.comment && "string" !== typeof ZZ.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ZZ.raw) {
          if (!ZZ.raw || "object" !== typeof ZZ.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const fZ of Object.values(ZZ.raw))
            if (null !== fZ && "string" !== typeof fZ && (!Array.isArray(fZ) || !fZ.every((ZZ => "string" === typeof ZZ))) && !(fZ instanceof Uint8Array) && !(fZ instanceof sZ) && !(fZ instanceof GZ) && !(0, aZ.kc)(fZ)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      yZ = ZZ => void 0 === ZZ.title && void 0 === ZZ.description && void 0 === ZZ.artist && void 0 === ZZ.album && void 0 === ZZ.albumArtist && void 0 === ZZ.trackNumber && void 0 === ZZ.tracksTotal && void 0 === ZZ.discNumber && void 0 === ZZ.discsTotal && void 0 === ZZ.genre && void 0 === ZZ.beatsPerMinute && void 0 === ZZ.date && void 0 === ZZ.lyrics && (!ZZ.images || 0 === ZZ.images.length) && void 0 === ZZ.comment && (void 0 === ZZ.raw || 0 === Object.keys(ZZ.raw).length),
      rZ = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      NZ = ZZ => {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("disposition must be an object.");
        if (void 0 !== ZZ.default && "boolean" !== typeof ZZ.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ZZ.primary && "boolean" !== typeof ZZ.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ZZ.forced && "boolean" !== typeof ZZ.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ZZ.original && "boolean" !== typeof ZZ.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ZZ.commentary && "boolean" !== typeof ZZ.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ZZ.hearingImpaired && "boolean" !== typeof ZZ.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ZZ.visuallyImpaired && "boolean" !== typeof ZZ.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43415: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      if (!ZZ) throw new Error("Assertion failed.")
    }
    QZ.d(fZ, {
      $c: () => jZ,
      Bb: () => BZ,
      Bc: () => vZ,
      Bd: () => Jf,
      C: () => XZ,
      Eb: () => YZ,
      Ed: () => Mf,
      Fc: () => pZ,
      G: () => WZ,
      Gd: () => Df,
      Hb: () => Zf,
      Hd: () => JZ,
      Ic: () => bf,
      K: () => xZ,
      Kb: () => of,
      Lc: () => ff,
      Nb: () => tZ,
      O: () => Lf,
      Oc: () => kZ,
      Pc: () => oZ,
      Rb: () => Cf,
      Rc: () => nZ,
      S: () => Sf,
      U: () => DZ,
      Ub: () => vf,
      Uc: () => PZ,
      V: () => aZ,
      W: () => UZ,
      Wb: () => gf,
      Xc: () => IZ,
      _: () => nf,
      _b: () => af,
      ac: () => eZ,
      c: () => iZ,
      cb: () => HZ,
      cc: () => hZ,
      cd: () => wZ,
      db: () => rZ,
      ed: () => KZ,
      g: () => MZ,
      gc: () => Af,
      hb: () => RZ,
      hd: () => kf,
      j: () => pf,
      jd: () => FZ,
      kb: () => Vf,
      kc: () => Ff,
      ld: () => TZ,
      mc: () => qf,
      md: () => OZ,
      n: () => Of,
      nb: () => zf,
      oc: () => zZ,
      pc: () => rf,
      pd: () => ef,
      q: () => yZ,
      qb: () => EZ,
      qc: () => Wf,
      rd: () => SZ,
      tb: () => uZ,
      tc: () => hf,
      td: () => LZ,
      u: () => dZ,
      uc: () => qZ,
      ud: () => Yf,
      vc: () => mZ,
      wc: () => Kf,
      x: () => GZ,
      xb: () => Gf,
      xc: () => lZ,
      xd: () => bZ,
      y: () => sf,
      yb: () => NZ,
      yd: () => cZ,
      zb: () => VZ
    });
    const sZ = Math.PI / 180,
      GZ = 180 / Math.PI,
      pZ = ZZ => {
        const fZ = (ZZ % 360 + 360) % 360;
        if (0 === fZ || 90 === fZ || 180 === fZ || 270 === fZ) return fZ;
        throw new Error(`Invalid rotation ${ZZ}.`)
      },
      yZ = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      rZ = (ZZ, fZ, QZ) => {
        const [aZ, sZ, , GZ, pZ] = ZZ, yZ = Math.abs(aZ) * fZ + Math.abs(GZ) * QZ, rZ = Math.abs(sZ) * fZ + Math.abs(pZ) * QZ;
        return vZ(vZ(CZ(-fZ / 2, -QZ / 2), ZZ), CZ(yZ / 2, rZ / 2))
      },
      NZ = ZZ => {
        const [fZ, QZ] = ZZ, aZ = Math.atan2(QZ, gZ(ZZ) ? -fZ : fZ);
        return pZ(wZ(aZ * GZ, 90))
      },
      gZ = ZZ => {
        const [fZ, QZ, , aZ, sZ] = ZZ;
        return fZ * sZ - QZ * aZ < 0
      },
      IZ = ZZ => {
        const fZ = ZZ * sZ,
          QZ = Math.round(Math.cos(fZ)),
          aZ = Math.round(Math.sin(fZ));
        return [QZ, aZ, 0, -aZ, QZ, 0, 0, 0, 1]
      },
      CZ = (ZZ, fZ) => [1, 0, 0, 0, 1, 0, ZZ, fZ, 1],
      KZ = (ZZ, fZ) => [ZZ, 0, 0, 0, fZ, 0, 0, 0, 1],
      vZ = (ZZ, fZ) => {
        const QZ = new Array(9);
        for (let aZ = 0; aZ < 3; aZ++)
          for (let sZ = 0; sZ < 3; sZ++) QZ[3 * aZ + sZ] = ZZ[3 * aZ] * fZ[sZ] + ZZ[3 * aZ + 1] * fZ[3 + sZ] + ZZ[3 * aZ + 2] * fZ[6 + sZ];
        return QZ
      },
      uZ = (ZZ, fZ, QZ, aZ) => ({
        rotation: pZ(ZZ + (fZ ? -QZ : QZ)),
        flip: fZ !== aZ
      }),
      qZ = ZZ => ZZ && ZZ[ZZ.length - 1],
      zZ = ZZ => ZZ >= 0 && ZZ < 2 ** 32,
      hZ = ZZ => ZZ >= -(2 ** 31) && ZZ < 2 ** 31,
      oZ = ZZ => {
        let fZ = 0;
        for (; 0 === ZZ.readBits(1) && fZ < 32;) fZ++;
        if (fZ >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << fZ) - 1 + ZZ.readBits(fZ)
      },
      nZ = ZZ => {
        const fZ = oZ(ZZ);
        return 0 === (1 & fZ) ? -(fZ >> 1) : fZ + 1 >> 1
      },
      JZ = (ZZ, fZ, QZ, aZ) => {
        for (let sZ = fZ; sZ < QZ; sZ++) {
          const fZ = Math.floor(sZ / 8);
          let GZ = ZZ[fZ];
          const pZ = 7 - (7 & sZ);
          GZ &= ~(1 << pZ), GZ |= (aZ & 1 << QZ - sZ - 1) >> QZ - sZ - 1 << pZ, ZZ[fZ] = GZ
        }
      },
      cZ = ZZ => ZZ.constructor === Uint8Array ? ZZ : ArrayBuffer.isView(ZZ) ? new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength) : new Uint8Array(ZZ),
      bZ = ZZ => ZZ.constructor === DataView ? ZZ : ArrayBuffer.isView(ZZ) ? new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength) : new DataView(ZZ),
      AZ = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const fZ = new Uint8Array(3 * ZZ.length);
          let QZ = 0;
          for (let aZ = 0; aZ < ZZ.length; aZ++) {
            let sZ = ZZ.charCodeAt(aZ);
            if (sZ < 128) fZ[QZ++] = sZ;
            else if (sZ < 2048) fZ[QZ++] = 192 | sZ >> 6, fZ[QZ++] = 128 | 63 & sZ;
            else if (sZ < 55296 || sZ > 57343) fZ[QZ++] = 224 | sZ >> 12, fZ[QZ++] = 128 | sZ >> 6 & 63, fZ[QZ++] = 128 | 63 & sZ;
            else {
              const GZ = aZ + 1 < ZZ.length ? ZZ.charCodeAt(aZ + 1) : 0;
              sZ < 56320 && GZ >= 56320 && GZ <= 57343 ? (sZ = 65536 + (sZ - 55296 << 10) + (GZ - 56320), aZ++, fZ[QZ++] = 240 | sZ >> 18, fZ[QZ++] = 128 | sZ >> 12 & 63, fZ[QZ++] = 128 | sZ >> 6 & 63, fZ[QZ++] = 128 | 63 & sZ) : (fZ[QZ++] = 239, fZ[QZ++] = 191, fZ[QZ++] = 189)
            }
          }
          return fZ.slice(0, QZ)
        }
      },
      WZ = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const fZ = ZZ.trim().toLowerCase();
          if ("utf-8" === fZ || "utf8" === fZ || "unicode-1-1-utf-8" === fZ) this.encoding = "utf-8";
          else if ("utf-16le" === fZ || "utf-16" === fZ) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== fZ) throw new RangeError(`The encoding label provided ('${ZZ}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ZZ) {
          const fZ = ZZ ? cZ(ZZ) : new Uint8Array(0),
            QZ = [];
          if ("utf-8" === this.encoding) {
            let ZZ = fZ.length >= 3 && 239 === fZ[0] && 187 === fZ[1] && 191 === fZ[2] ? 3 : 0;
            for (; ZZ < fZ.length;) {
              const aZ = fZ[ZZ];
              if (aZ < 128) {
                QZ.push(aZ), ZZ++;
                continue
              }
              let sZ, GZ;
              if (aZ >= 194 && aZ < 224) sZ = 1, GZ = 31 & aZ;
              else if (aZ >= 224 && aZ < 240) sZ = 2, GZ = 15 & aZ;
              else {
                if (!(aZ >= 240 && aZ < 245)) {
                  QZ.push(65533), ZZ++;
                  continue
                }
                sZ = 3, GZ = 7 & aZ
              }
              let pZ = 224 === aZ ? 160 : 240 === aZ ? 144 : 128,
                yZ = 237 === aZ ? 159 : 244 === aZ ? 143 : 191,
                rZ = 1;
              for (; rZ <= sZ; rZ++) {
                const QZ = ZZ + rZ < fZ.length ? fZ[ZZ + rZ] : 0;
                if (QZ < pZ || QZ > yZ) break;
                GZ = GZ << 6 | 63 & QZ, pZ = 128, yZ = 191
              }
              ZZ += rZ, rZ <= sZ ? QZ.push(65533) : GZ >= 65536 ? (GZ -= 65536, QZ.push(55296 | GZ >> 10, 56320 | 1023 & GZ)) : QZ.push(GZ)
            }
          } else {
            const ZZ = "utf-16le" === this.encoding,
              aZ = ZZ ? 255 : 254,
              sZ = ZZ ? 254 : 255;
            let GZ = fZ.length >= 2 && fZ[0] === aZ && fZ[1] === sZ ? 2 : 0;
            for (; GZ + 1 < fZ.length;) {
              const aZ = ZZ ? fZ[GZ] | fZ[GZ + 1] << 8 : fZ[GZ] << 8 | fZ[GZ + 1];
              if (GZ += 2, aZ >= 55296 && aZ <= 56319) {
                const sZ = GZ + 1 < fZ.length ? ZZ ? fZ[GZ] | fZ[GZ + 1] << 8 : fZ[GZ] << 8 | fZ[GZ + 1] : -1;
                sZ >= 56320 && sZ <= 57343 ? (QZ.push(aZ, sZ), GZ += 2) : QZ.push(65533)
              } else aZ >= 56320 && aZ <= 57343 ? QZ.push(65533) : QZ.push(aZ)
            }
            GZ < fZ.length && QZ.push(65533)
          }
          let aZ = "";
          for (let sZ = 0; sZ < QZ.length; sZ += 8192) aZ += String.fromCharCode(...QZ.slice(sZ, sZ + 8192));
          return aZ
        }
      },
      SZ = new WZ,
      LZ = new AZ,
      eZ = ZZ => {
        for (let fZ = 0; fZ < ZZ.length; fZ++) {
          if (ZZ.charCodeAt(fZ) > 255) return !1
        }
        return !0
      },
      MZ = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      XZ = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      dZ = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      EZ = ZZ => !ZZ || null == ZZ.primaries && null == ZZ.transfer && null == ZZ.matrix && null == ZZ.fullRange,
      tZ = ZZ => ZZ instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ZZ instanceof SharedArrayBuffer || ArrayBuffer.isView(ZZ);
    class iZ {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ZZ;
        const fZ = new Promise((fZ => {
            let QZ = !1;
            ZZ = () => {
              QZ || (fZ(), this.pending--, QZ = !0)
            }
          })),
          QZ = this.currentPromise;
        return this.currentPromise = fZ, this.pending++, await QZ, ZZ
      }
    }
    const HZ = ZZ => [...ZZ].map((ZZ => ZZ.toString(16).padStart(2, "0"))).join(""),
      PZ = ZZ => (ZZ = (ZZ = (ZZ = (ZZ = (ZZ = ZZ >> 1 & 1431655765 | (1431655765 & ZZ) << 1) >> 2 & 858993459 | (858993459 & ZZ) << 2) >> 4 & 252645135 | (252645135 & ZZ) << 4) >> 8 & 16711935 | (16711935 & ZZ) << 8) >> 16 & 65535 | (65535 & ZZ) << 16) >>> 0,
      UZ = (ZZ, fZ, QZ) => {
        let aZ = 0,
          sZ = ZZ.length - 1,
          GZ = -1;
        for (; aZ <= sZ;) {
          const pZ = aZ + (sZ - aZ + 1) / 2 | 0;
          QZ(ZZ[pZ]) <= fZ ? (GZ = pZ, aZ = pZ + 1) : sZ = pZ - 1
        }
        return GZ
      },
      kZ = () => {
        let ZZ, fZ;
        return {
          promise: new Promise(((QZ, aZ) => {
            ZZ = QZ, fZ = aZ
          })),
          resolve: ZZ,
          reject: fZ
        }
      },
      VZ = (ZZ, fZ) => {
        for (let QZ = ZZ.length - 1; QZ >= 0; QZ--)
          if (fZ(ZZ[QZ])) return QZ;
        return -1
      },
      DZ = ZZ => {
        throw new Error(`Unexpected value: ${ZZ}`)
      },
      YZ = (ZZ, fZ, QZ) => {
        const aZ = ZZ.getUint8(fZ),
          sZ = ZZ.getUint8(fZ + 1),
          GZ = ZZ.getUint8(fZ + 2);
        return QZ ? aZ | sZ << 8 | GZ << 16 : aZ << 16 | sZ << 8 | GZ
      },
      OZ = (ZZ, fZ, QZ, aZ) => {
        QZ >>>= 0, QZ &= 16777215, aZ ? (ZZ.setUint8(fZ, 255 & QZ), ZZ.setUint8(fZ + 1, QZ >>> 8 & 255), ZZ.setUint8(fZ + 2, QZ >>> 16 & 255)) : (ZZ.setUint8(fZ, QZ >>> 16 & 255), ZZ.setUint8(fZ + 1, QZ >>> 8 & 255), ZZ.setUint8(fZ + 2, 255 & QZ))
      },
      FZ = (ZZ, fZ, QZ, aZ) => {
        (QZ = RZ(QZ, -8388608, 8388607)) < 0 && (QZ = QZ + 16777216 & 16777215), OZ(ZZ, fZ, QZ, aZ)
      },
      TZ = (ZZ, fZ, QZ, aZ) => {
        aZ ? (ZZ.setUint32(fZ + 0, QZ, !0), ZZ.setInt32(fZ + 4, Math.floor(QZ / 2 ** 32), !0)) : (ZZ.setInt32(fZ + 0, Math.floor(QZ / 2 ** 32), !0), ZZ.setUint32(fZ + 4, QZ, !0))
      },
      RZ = (ZZ, fZ, QZ) => Math.max(fZ, Math.min(QZ, ZZ)),
      mZ = (ZZ, fZ, QZ) => ZZ + (fZ - ZZ) * QZ,
      lZ = (ZZ, fZ) => ZZ - Math.floor(ZZ / fZ) * fZ,
      xZ = "und",
      wZ = (ZZ, fZ) => Math.round(ZZ / fZ) * fZ,
      jZ = (ZZ, fZ) => Math.round(ZZ * fZ) / fZ,
      BZ = (ZZ, fZ) => Math.floor(ZZ * fZ) / fZ,
      Zf = ZZ => {
        let fZ = 0;
        for (; ZZ;) fZ++, ZZ >>= 1;
        return fZ
      },
      ff = ZZ => {
        let fZ = 0;
        for (; 0 !== ZZ;) ZZ &= ZZ - 1, fZ++;
        return fZ
      },
      Qf = /^[a-z]{3}$/,
      af = ZZ => Qf.test(ZZ),
      sf = 1e6 * (1 + Number.EPSILON),
      Gf = (ZZ, fZ) => {
        const QZ = ZZ < 0 ? -1 : 1;
        let aZ = 0,
          sZ = 1,
          GZ = 1,
          pZ = 0,
          yZ = ZZ = Math.abs(ZZ);
        for (;;) {
          const ZZ = Math.floor(yZ),
            rZ = ZZ * GZ + aZ,
            NZ = ZZ * pZ + sZ;
          if (NZ > fZ) return {
            num: QZ * GZ,
            den: pZ
          };
          if (aZ = GZ, sZ = pZ, GZ = rZ, pZ = NZ, yZ = 1 / (yZ - ZZ), !isFinite(yZ)) break
        }
        return {
          num: QZ * GZ,
          den: pZ
        }
      };
    class pf {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ZZ) {
        return this.currentPromise = this.currentPromise.then(ZZ)
      }
    }
    let yf = null;
    const rf = () => null !== yf ? yf : yf = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Nf = null;
    const gf = () => null !== Nf ? Nf : Nf = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let If = null;
    const Cf = () => null !== If ? If : If = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Kf = ZZ => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ZZ} is not available in this environment.` : `${ZZ} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      vf = ZZ => ZZ instanceof DOMException && "QuotaExceededError" === ZZ.name && /reclaimed/i.test(ZZ.message),
      uf = (async () => {})().constructor,
      qf = ZZ => ZZ instanceof uf || ZZ instanceof Promise || "function" === typeof ZZ?.then,
      zf = (ZZ, fZ) => -1 !== ZZ ? ZZ : fZ,
      hf = function*(ZZ) {
        for (const fZ in ZZ) {
          const QZ = ZZ[fZ];
          void 0 !== QZ && (yield {
            key: fZ,
            value: QZ
          })
        }
      },
      of = ZZ => {
        switch (ZZ.toLowerCase()) {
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
      nf = ZZ => {
        let fZ = "";
        for (let QZ = 0; QZ < ZZ.length; QZ++) fZ += String.fromCharCode(ZZ[QZ]);
        return btoa(fZ)
      },
      Jf = (ZZ, fZ) => {
        if (ZZ.length !== fZ.length) return !1;
        for (let QZ = 0; QZ < ZZ.length; QZ++)
          if (ZZ[QZ] !== fZ[QZ]) return !1;
        return !0
      },
      bf = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Af = ZZ => "number" === typeof ZZ && !Number.isNaN(ZZ),
      Wf = (ZZ, fZ) => {
        if (fZ.includes("://")) return fZ;
        if (ZZ.includes("://")) {
          const fZ = ZZ.indexOf("?"); - 1 !== fZ && (ZZ = ZZ.slice(0, fZ))
        }
        let QZ;
        if (fZ.startsWith("/")) {
          const aZ = ZZ.indexOf("://");
          if (-1 === aZ) QZ = fZ;
          else {
            const sZ = ZZ.indexOf("/", aZ + 3);
            QZ = -1 === sZ ? ZZ + fZ : ZZ.slice(0, sZ) + fZ
          }
        } else {
          const aZ = ZZ.lastIndexOf("/");
          QZ = -1 === aZ ? fZ : ZZ.slice(0, aZ + 1) + fZ
        }
        let aZ = "";
        const sZ = QZ.indexOf("://");
        if (-1 !== sZ) {
          const ZZ = QZ.indexOf("/", sZ + 3); - 1 !== ZZ && (aZ = QZ.slice(0, ZZ), QZ = QZ.slice(ZZ))
        }
        const GZ = QZ.split("/"),
          pZ = [];
        for (const yZ of GZ) ".." === yZ ? pZ.pop() : "." !== yZ && pZ.push(yZ);
        return aZ + pZ.join("/")
      },
      Sf = (ZZ, fZ) => {
        let QZ = -1,
          aZ = 1 / 0;
        for (let sZ = 0; sZ < ZZ.length; sZ++) {
          const GZ = fZ(ZZ[sZ]);
          GZ < aZ && (aZ = GZ, QZ = sZ)
        }
        return QZ
      },
      Lf = (ZZ, fZ) => {
        let QZ = -1,
          aZ = -1 / 0;
        for (let sZ = 0; sZ < ZZ.length; sZ++) {
          const GZ = fZ(ZZ[sZ]);
          GZ > aZ && (aZ = GZ, QZ = sZ)
        }
        return QZ
      },
      ef = ZZ => {
        aZ(Number.isInteger(ZZ.num)), aZ(Number.isInteger(ZZ.den)), aZ(0 !== ZZ.den);
        let fZ = Math.abs(ZZ.num),
          QZ = Math.abs(ZZ.den);
        for (; 0 !== QZ;) {
          const ZZ = fZ % QZ;
          fZ = QZ, QZ = ZZ
        }
        const sZ = fZ || 1;
        return {
          num: ZZ.num / sZ,
          den: ZZ.den / sZ
        }
      },
      Mf = (ZZ, fZ) => {
        if ("object" !== typeof ZZ || !ZZ) throw new TypeError(`${fZ} must be an object.`);
        if (!Number.isInteger(ZZ.left) || ZZ.left < 0) throw new TypeError(`${fZ}.left must be a non-negative integer.`);
        if (!Number.isInteger(ZZ.top) || ZZ.top < 0) throw new TypeError(`${fZ}.top must be a non-negative integer.`);
        if (!Number.isInteger(ZZ.width) || ZZ.width < 0) throw new TypeError(`${fZ}.width must be a non-negative integer.`);
        if (!Number.isInteger(ZZ.height) || ZZ.height < 0) throw new TypeError(`${fZ}.height must be a non-negative integer.`)
      };
    let Xf, df = 1;
    const Ef = new Map,
      tf = new Map,
      Hf = () => "undefined" === typeof window,
      Pf = () => {
        const ZZ = new Map,
          fZ = new Map;
        self.onmessage = QZ => {
          const aZ = QZ.data;
          switch (aZ.type) {
            case "set-timeout": {
              const fZ = setTimeout((() => {
                ZZ.delete(aZ.timerId), self.postMessage({
                  type: "fire",
                  timerId: aZ.timerId
                })
              }), aZ.delay);
              ZZ.set(aZ.timerId, fZ)
            }
            break;
            case "set-interval": {
              const ZZ = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: aZ.timerId
                })
              }), aZ.delay);
              fZ.set(aZ.timerId, ZZ)
            }
            break;
            case "clear-timeout": {
              const fZ = ZZ.get(aZ.timerId);
              void 0 !== fZ && (clearTimeout(fZ), ZZ.delete(aZ.timerId))
            }
            break;
            case "clear-interval": {
              const ZZ = fZ.get(aZ.timerId);
              void 0 !== ZZ && (clearInterval(ZZ), fZ.delete(aZ.timerId))
            }
          }
        }
      },
      Uf = () => {
        if (Xf) return Xf;
        const ZZ = `(${Pf.toString()})();`,
          fZ = URL.createObjectURL(new Blob([ZZ], {
            type: "text/javascript"
          }));
        return Xf = new Worker(fZ), URL.revokeObjectURL(fZ), Xf.onmessage = ZZ => {
          const fZ = ZZ.data,
            QZ = Ef.get(fZ.timerId);
          if (QZ) return Ef.delete(fZ.timerId), void QZ();
          const aZ = tf.get(fZ.timerId);
          aZ && aZ()
        }, Xf
      },
      kf = (ZZ, fZ) => {
        if (Hf()) return {
          id: setInterval(ZZ, fZ)
        };
        const QZ = df++;
        return tf.set(QZ, (() => {
          ZZ()
        })), Uf().postMessage({
          type: "set-interval",
          timerId: QZ,
          delay: fZ
        }), {
          id: QZ
        }
      },
      Vf = ZZ => {
        Hf() ? clearInterval(ZZ.id) : (aZ("number" === typeof ZZ.id), tf.delete(ZZ.id), Uf().postMessage({
          type: "clear-interval",
          timerId: ZZ.id
        }))
      },
      Df = ZZ => new Promise((fZ => setTimeout(fZ, ZZ))),
      Yf = ZZ => Array.isArray(ZZ) ? ZZ : [ZZ];
    class Of {
      constructor() {
        this._listeners = new Map
      }
      on(ZZ, fZ, QZ) {
        this._listeners.has(ZZ) || this._listeners.set(ZZ, new Set);
        const aZ = {
          fn: fZ,
          once: QZ?.once ?? !1
        };
        return this._listeners.get(ZZ).add(aZ), () => {
          this._listeners.get(ZZ)?.delete(aZ)
        }
      }
      _emit() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        const [aZ, sZ] = fZ, GZ = this._listeners.get(aZ);
        if (GZ)
          for (const yZ of GZ) {
            try {
              yZ.fn(sZ)
            } catch (pZ) {
              console.error(pZ)
            }
            yZ.once && GZ.delete(yZ)
          }
      }
    }
    const Ff = ZZ => null !== ZZ && "object" === typeof ZZ && Object.getPrototypeOf(ZZ) === Object.prototype && Object.values(ZZ).every((ZZ => "string" === typeof ZZ))
  },
  43432: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => UQ,
      g: () => kQ,
      h: () => PQ,
      l: () => iQ,
      p: () => DQ
    });
    var aZ = QZ(43439),
      sZ = QZ(43452);
    var GZ;
    ! function(ZZ) {
      ZZ[ZZ.FrameCount = 1] = "FrameCount", ZZ[ZZ.FileSize = 2] = "FileSize", ZZ[ZZ.Toc = 4] = "Toc"
    }(GZ || (GZ = {}));
    var pZ = QZ(43464),
      yZ = QZ(43415);
    class rZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.bytes = ZZ, this.view = fZ, this.offset = QZ, this.start = aZ, this.end = sZ, this.bufferPos = aZ - QZ
      }
      static tempFromBytes(ZZ) {
        return new rZ(ZZ, (0, yZ.xd)(ZZ), 0, 0, ZZ.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ZZ) {
        this.bufferPos = ZZ - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ZZ) {
        this.bufferPos += ZZ
      }
      slice(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ZZ;
        if (ZZ < this.start || ZZ + fZ > this.end) throw new RangeError("Slicing outside of original slice.");
        return new rZ(this.bytes, this.view, this.offset, ZZ, ZZ + fZ)
      }
    }
    const NZ = (ZZ, fZ) => {
        if (ZZ.filePos < ZZ.start || ZZ.filePos + fZ > ZZ.end) throw new RangeError(`Tried reading [${ZZ.filePos}, ${ZZ.filePos+fZ}), but slice is [${ZZ.start}, ${ZZ.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      gZ = (ZZ, fZ) => {
        NZ(ZZ, fZ);
        const QZ = ZZ.bytes.subarray(ZZ.bufferPos, ZZ.bufferPos + fZ);
        return ZZ.bufferPos += fZ, QZ
      };
    var IZ, CZ;
    ! function(ZZ) {
      ZZ[ZZ.Unsynchronisation = 128] = "Unsynchronisation", ZZ[ZZ.ExtendedHeader = 64] = "ExtendedHeader", ZZ[ZZ.ExperimentalIndicator = 32] = "ExperimentalIndicator", ZZ[ZZ.Footer = 16] = "Footer"
    }(IZ || (IZ = {})),
    function(ZZ) {
      ZZ[ZZ.ISO_8859_1 = 0] = "ISO_8859_1", ZZ[ZZ.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ZZ[ZZ.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ZZ[ZZ.UTF_8 = 3] = "UTF_8"
    }(CZ || (CZ = {}));
    var KZ = QZ(43423);
    class vZ {
      constructor(ZZ) {
        this.mutex = new yZ.c, this.trackTimestampInfo = new WeakMap, this.output = ZZ
      }
      onTrackClose(ZZ) {}
      validateTimestamp(ZZ, fZ, QZ) {
        let aZ = this.trackTimestampInfo.get(ZZ);
        if (aZ) {
          if (QZ && (aZ.maxTimestampBeforeLastKeyPacket = aZ.maxTimestamp), null !== aZ.maxTimestampBeforeLastKeyPacket && fZ < aZ.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${fZ}s, but largest timestamp is ${aZ.maxTimestampBeforeLastKeyPacket}s.`);
          aZ.maxTimestamp = Math.max(aZ.maxTimestamp, fZ)
        } else {
          if (!QZ) throw new Error("First packet must be a key packet.");
          aZ = {
            maxTimestamp: fZ,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ZZ, aZ)
        }
      }
    }
    var uZ = QZ(43460),
      qZ = QZ(43445);
    var zZ = QZ(43472),
      hZ = QZ(43469);
    class oZ {
      constructor(ZZ) {
        this.writer = ZZ, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ZZ) {
        this.helperView.setUint32(0, ZZ, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ZZ) {
        this.helperView.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), this.helperView.setUint32(4, ZZ, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ZZ) {
        for (let fZ = 0; fZ < ZZ.length; fZ++) this.helperView.setUint8(fZ % 8, ZZ.charCodeAt(fZ)), fZ % 8 === 7 && this.writer.write(this.helper);
        ZZ.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ZZ.length % 8))
      }
      writeBox(ZZ) {
        if (this.offsets.set(ZZ, this.writer.getPos()), ZZ.contents && !ZZ.children) this.writeBoxHeader(ZZ, ZZ.size ?? ZZ.contents.byteLength + 8), this.writer.write(ZZ.contents);
        else {
          const fZ = this.writer.getPos();
          if (this.writeBoxHeader(ZZ, 0), ZZ.contents && this.writer.write(ZZ.contents), ZZ.children)
            for (const sZ of ZZ.children) sZ && this.writeBox(sZ);
          const QZ = this.writer.getPos(),
            aZ = ZZ.size ?? QZ - fZ;
          this.writer.seek(fZ), this.writeBoxHeader(ZZ, aZ), this.writer.seek(QZ)
        }
      }
      writeBoxHeader(ZZ, fZ) {
        this.writeU32(ZZ.largeSize ? 1 : fZ), this.writeAscii(ZZ.type), ZZ.largeSize && this.writeU64(fZ)
      }
      measureBoxHeader(ZZ) {
        return 8 + (ZZ.largeSize ? 8 : 0)
      }
      patchBox(ZZ) {
        const fZ = this.offsets.get(ZZ);
        (0, yZ.V)(void 0 !== fZ);
        const QZ = this.writer.getPos();
        this.writer.seek(fZ), this.writeBox(ZZ), this.writer.seek(QZ)
      }
      measureBox(ZZ) {
        if (ZZ.contents && !ZZ.children) {
          return this.measureBoxHeader(ZZ) + ZZ.contents.byteLength
        } {
          let fZ = this.measureBoxHeader(ZZ);
          if (ZZ.contents && (fZ += ZZ.contents.byteLength), ZZ.children)
            for (const QZ of ZZ.children) QZ && (fZ += this.measureBox(QZ));
          return fZ
        }
      }
    }
    const nZ = new Uint8Array(8),
      JZ = new DataView(nZ.buffer),
      cZ = ZZ => [(ZZ % 256 + 256) % 256],
      bZ = ZZ => (JZ.setUint16(0, ZZ, !1), [nZ[0], nZ[1]]),
      AZ = ZZ => (JZ.setInt16(0, ZZ, !1), [nZ[0], nZ[1]]),
      WZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[1], nZ[2], nZ[3]]),
      SZ = ZZ => (JZ.setUint32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
      LZ = ZZ => (JZ.setInt32(0, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
      eZ = ZZ => (JZ.setUint32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
      MZ = ZZ => (JZ.setInt32(0, Math.floor(ZZ / 2 ** 32), !1), JZ.setUint32(4, ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3], nZ[4], nZ[5], nZ[6], nZ[7]]),
      XZ = ZZ => (JZ.setInt16(0, 256 * ZZ, !1), [nZ[0], nZ[1]]),
      dZ = ZZ => (JZ.setInt32(0, 65536 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
      EZ = ZZ => (JZ.setInt32(0, 2 ** 30 * ZZ, !1), [nZ[0], nZ[1], nZ[2], nZ[3]]),
      tZ = (ZZ, fZ) => {
        const QZ = [];
        let aZ = ZZ;
        do {
          let ZZ = 127 & aZ;
          aZ >>= 7, QZ.length > 0 && (ZZ |= 128), QZ.push(ZZ), void 0 !== fZ && fZ--
        } while (aZ > 0 || fZ);
        return QZ.reverse()
      },
      iZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const QZ = Array(ZZ.length).fill(null).map(((fZ, QZ) => ZZ.charCodeAt(QZ)));
        return fZ && QZ.push(0), QZ
      },
      HZ = ZZ => [dZ(ZZ[0]), dZ(ZZ[1]), EZ(ZZ[2]), dZ(ZZ[3]), dZ(ZZ[4]), EZ(ZZ[5]), dZ(ZZ[6]), dZ(ZZ[7]), EZ(ZZ[8])],
      PZ = (ZZ, fZ, QZ) => ({
        type: ZZ,
        contents: fZ && new Uint8Array(fZ.flat(10)),
        children: QZ
      }),
      UZ = (ZZ, fZ, QZ, aZ, sZ) => PZ(ZZ, [cZ(fZ), WZ(QZ), aZ ?? []], sZ),
      kZ = () => PZ("styp", [iZ("iso5"), SZ(0), iZ("iso5"), iZ("iso6"), iZ("mp41"), iZ("cmfc"), iZ("dash")]),
      VZ = (ZZ, fZ) => {
        const QZ = Math.max(0, ZZ.minWrittenTimestamp);
        let aZ = Math.max(0, ZZ.maxWrittenEndTimestamp - QZ);
        return Number.isFinite(aZ) || (aZ = 0), UZ("sidx", 1, 0, [SZ(1), SZ(CQ), eZ(vQ(QZ, CQ)), eZ(0), bZ(0), bZ(1), SZ(2147483647 & fZ), SZ(vQ(aZ, CQ)), SZ(0)])
      },
      DZ = ZZ => ({
        type: "mdat",
        largeSize: ZZ
      }),
      YZ = ZZ => PZ("moov", void 0, [OZ(ZZ.creationTime, ZZ.trackDatas), ...ZZ.trackDatas.map((fZ => FZ(fZ, ZZ.creationTime))), ZZ.isFragmented ? df(ZZ.trackDatas) : null, mf(ZZ)]),
      OZ = (ZZ, fZ) => {
        const QZ = Math.max(0, ...fZ.map((ZZ => Math.max(0, vQ(uQ(ZZ), CQ) + vQ(ZZ.startTimestampOffset ?? 0, CQ))))),
          aZ = Math.max(0, ...fZ.map((ZZ => ZZ.track.id))) + 1,
          sZ = !(0, yZ.oc)(ZZ) || !(0, yZ.oc)(QZ),
          GZ = sZ ? eZ : SZ;
        return UZ("mvhd", +sZ, 0, [GZ(ZZ), GZ(ZZ), SZ(CQ), GZ(QZ), dZ(1), XZ(1), Array(10).fill(0), HZ(yZ.q), Array(24).fill(0), SZ(aZ)])
      },
      FZ = (ZZ, fZ) => {
        const QZ = KQ(ZZ),
          aZ = null !== ZZ.startTimestampOffset && 0 !== ZZ.startTimestampOffset;
        return PZ("trak", void 0, [TZ(ZZ, fZ), aZ ? RZ(ZZ) : null, mZ(ZZ, fZ), void 0 !== QZ.name ? PZ("udta", void 0, [PZ("name", [...yZ.td.encode(QZ.name)])]) : null])
      },
      TZ = (ZZ, fZ) => {
        const QZ = Math.max(0, vQ(uQ(ZZ), CQ) + vQ(ZZ.startTimestampOffset ?? 0, CQ)),
          aZ = !(0, yZ.oc)(fZ) || !(0, yZ.oc)(QZ),
          sZ = aZ ? eZ : SZ;
        let GZ;
        if ("video" === ZZ.type && ZZ.track.metadata.transformationMatrix) GZ = ZZ.track.metadata.transformationMatrix;
        else if ("video" === ZZ.type) {
          const {
            rotation: fZ,
            flip: QZ
          } = ZZ.track.metadata, aZ = (0, yZ.Bc)((0, yZ.Xc)(fZ ?? 0), (0, yZ.ed)(QZ ? -1 : 1, 1));
          GZ = (0, yZ.db)(aZ, ZZ.info.width, ZZ.info.height)
        } else GZ = yZ.q;
        let pZ = 2;
        !1 !== ZZ.track.metadata.disposition?.default && (pZ |= 1);
        const rZ = "video" === ZZ.type ? 0 : "audio" === ZZ.type ? 1 : "subtitle" === ZZ.type ? 2 : (0, yZ.U)(ZZ);
        return UZ("tkhd", +aZ, pZ, [sZ(fZ), sZ(fZ), SZ(ZZ.track.id), SZ(0), sZ(QZ), Array(8).fill(0), bZ(0), bZ(rZ), XZ("audio" === ZZ.type ? 1 : 0), bZ(0), HZ(GZ), dZ("video" === ZZ.type ? ZZ.info.width : 0), dZ("video" === ZZ.type ? ZZ.info.height : 0)])
      },
      RZ = ZZ => {
        const fZ = ZZ.startTimestampOffset;
        if ((0, yZ.V)(null !== fZ), fZ > 0) {
          const QZ = vQ(fZ, CQ),
            aZ = vQ(uQ(ZZ), CQ),
            sZ = !(0, yZ.oc)(QZ) || !(0, yZ.oc)(aZ),
            GZ = sZ ? eZ : SZ,
            pZ = sZ ? MZ : LZ;
          return PZ("edts", void 0, [UZ("elst", sZ ? 1 : 0, 0, [SZ(2), GZ(QZ), pZ(-1), dZ(1), GZ(aZ), pZ(0), dZ(1)])])
        } {
          const QZ = vQ(-fZ, ZZ.timescale),
            aZ = Math.max(0, vQ(uQ(ZZ), CQ) + vQ(fZ, CQ)),
            sZ = !(0, yZ.cc)(QZ) || !(0, yZ.oc)(aZ),
            GZ = sZ ? eZ : SZ,
            pZ = sZ ? MZ : LZ;
          return PZ("edts", void 0, [UZ("elst", sZ ? 1 : 0, 0, [SZ(1), GZ(aZ), pZ(QZ), dZ(1)])])
        }
      },
      mZ = (ZZ, fZ) => PZ("mdia", void 0, [lZ(ZZ, fZ), jZ(!0, xZ[ZZ.type], wZ[ZZ.type]), BZ(ZZ)]),
      lZ = (ZZ, fZ) => {
        const QZ = vQ(uQ(ZZ), ZZ.timescale),
          aZ = !(0, yZ.oc)(fZ) || !(0, yZ.oc)(QZ),
          sZ = aZ ? eZ : SZ;
        return UZ("mdhd", +aZ, 0, [sZ(fZ), sZ(fZ), SZ(ZZ.timescale), sZ(QZ), bZ(rQ(ZZ.track.metadata.languageCode ?? yZ.K)), bZ(0)])
      },
      xZ = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      wZ = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      jZ = function(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return UZ("hdlr", 0, 0, [ZZ ? iZ("mhlr") : SZ(0), iZ(fZ), iZ(aZ), SZ(0), SZ(0), iZ(QZ, !0)])
      },
      BZ = ZZ => PZ("minf", void 0, [Zf[ZZ.type](), ff(), sf(ZZ)]),
      Zf = {
        video: () => UZ("vmhd", 0, 1, [bZ(0), bZ(0), bZ(0), bZ(0)]),
        audio: () => UZ("smhd", 0, 0, [bZ(0), bZ(0)]),
        subtitle: () => UZ("nmhd", 0, 0)
      },
      ff = () => PZ("dinf", void 0, [Qf()]),
      Qf = () => UZ("dref", 0, 0, [SZ(1)], [af()]),
      af = () => UZ("url ", 0, 1),
      sf = ZZ => {
        const fZ = ZZ.compositionTimeOffsetTable.length > 1 || ZZ.compositionTimeOffsetTable.some((ZZ => 0 !== ZZ.sampleCompositionTimeOffset));
        return PZ("stbl", void 0, [Gf(ZZ), Af(ZZ), fZ ? Mf(ZZ) : null, fZ ? Xf(ZZ) : null, Sf(ZZ), Lf(ZZ), ef(ZZ), Wf(ZZ)])
      },
      Gf = ZZ => {
        let fZ;
        if ("video" === ZZ.type) fZ = pf(QQ(ZZ.track.source._codec, ZZ.info.decoderConfig.codec), ZZ);
        else if ("audio" === ZZ.type) {
          const QZ = sQ(ZZ.track.source._codec, ZZ.info.decoderConfig.codec, ZZ.muxer.isQuickTime);
          (0, yZ.V)(QZ), fZ = If(QZ, ZZ)
        } else "subtitle" === ZZ.type && (fZ = bf(pQ[ZZ.track.source._codec], ZZ));
        return (0, yZ.V)(fZ), UZ("stsd", 0, 0, [SZ(1)], [fZ])
      },
      pf = (ZZ, fZ) => PZ(ZZ, [Array(6).fill(0), bZ(1), bZ(0), bZ(0), Array(12).fill(0), bZ(fZ.info.width), bZ(fZ.info.height), SZ(4718592), SZ(4718592), SZ(0), bZ(1), cZ(hZ.c.length), iZ(hZ.c), Array(31 - hZ.c.length).fill(0), bZ(fZ.info.hasAlphaChannel ? 32 : 24), AZ(65535)], [aQ[fZ.track.source._codec]?.(fZ) ?? null, rf(fZ), (0, yZ.qb)(fZ.info.decoderConfig.colorSpace) ? null : Nf(fZ), yf(fZ)]),
      yf = ZZ => 0 === ZZ.avgBitrate && 0 === ZZ.maxBitrate ? null : PZ("btrt", [SZ(0), SZ(ZZ.maxBitrate), SZ(ZZ.avgBitrate)]),
      rf = ZZ => ZZ.info.pixelAspectRatio.num === ZZ.info.pixelAspectRatio.den ? null : PZ("pasp", [SZ(ZZ.info.pixelAspectRatio.num), SZ(ZZ.info.pixelAspectRatio.den)]),
      Nf = ZZ => {
        const fZ = ZZ.info.decoderConfig.colorSpace;
        return PZ("colr", [iZ(ZZ.muxer.isQuickTime ? "nclc" : "nclx"), bZ(null != fZ?.primaries ? yZ.g[fZ.primaries] : 2), bZ(null != fZ?.transfer ? yZ.C[fZ.transfer] : 2), bZ(null != fZ?.matrix ? yZ.u[fZ.matrix] : 2), ZZ.muxer.isQuickTime ? [] : cZ((fZ?.fullRange ? 1 : 0) << 7)])
      },
      gf = ZZ => {
        if (!ZZ.info.decoderConfig) return null;
        const fZ = ZZ.info.decoderConfig,
          QZ = fZ.codec.split("."),
          aZ = Number(QZ[1]),
          sZ = Number(QZ[2]),
          GZ = (Number(QZ[3]) << 4) + ((QZ[4] ? Number(QZ[4]) : 1) << 1) + (QZ[8] ? Number(QZ[8]) : Number(fZ.colorSpace?.fullRange ?? 0)),
          pZ = QZ[5] ? Number(QZ[5]) : fZ.colorSpace?.primaries ? yZ.g[fZ.colorSpace.primaries] : 1,
          rZ = QZ[6] ? Number(QZ[6]) : fZ.colorSpace?.transfer ? yZ.C[fZ.colorSpace.transfer] : 1,
          NZ = QZ[7] ? Number(QZ[7]) : fZ.colorSpace?.matrix ? yZ.u[fZ.colorSpace.matrix] : 1;
        return UZ("vpcC", 1, 0, [cZ(aZ), cZ(sZ), cZ(GZ), cZ(pZ), cZ(rZ), cZ(NZ), bZ(0)])
      },
      If = (ZZ, fZ) => {
        let QZ, aZ = 0,
          GZ = 16;
        const pZ = sZ.n.includes(fZ.track.source._codec);
        if (pZ) {
          const ZZ = fZ.track.source._codec,
            {
              sampleSize: QZ
            } = (0, sZ.O)(ZZ);
          GZ = 8 * QZ, GZ > 16 && (aZ = 1)
        }
        if (fZ.muxer.isQuickTime && (aZ = 1), 0 === aZ) QZ = [Array(6).fill(0), bZ(1), bZ(aZ), bZ(0), SZ(0), bZ(fZ.info.numberOfChannels), bZ(GZ), bZ(0), bZ(0), bZ(fZ.info.sampleRate < 65536 ? fZ.info.sampleRate : 0), bZ(0)];
        else {
          const ZZ = pZ ? 0 : -2;
          QZ = [Array(6).fill(0), bZ(1), bZ(aZ), bZ(0), SZ(0), bZ(fZ.info.numberOfChannels), bZ(Math.min(GZ, 16)), AZ(ZZ), bZ(0), bZ(fZ.info.sampleRate < 65536 ? fZ.info.sampleRate : 0), bZ(0), pZ ? [SZ(1), SZ(GZ / 8), SZ(fZ.info.numberOfChannels * GZ / 8)] : [SZ(0), SZ(0), SZ(0)], SZ(2)]
        }
        return PZ(ZZ, QZ, [GQ(fZ.track.source._codec, fZ.muxer.isQuickTime)?.(fZ) ?? null, yf(fZ)])
      },
      Cf = ZZ => {
        let fZ;
        switch (ZZ.track.source._codec) {
          case "aac":
            fZ = 64;
            break;
          case "mp3":
            fZ = 107;
            break;
          case "vorbis":
            fZ = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ZZ.track.source._codec}`)
        }
        let QZ = [...cZ(fZ), ...cZ(21), ...WZ(0), ...SZ(ZZ.maxBitrate), ...SZ(ZZ.avgBitrate)];
        if (ZZ.info.decoderConfig.description) {
          const fZ = (0, yZ.yd)(ZZ.info.decoderConfig.description);
          QZ = [...QZ, ...cZ(5), ...tZ(fZ.byteLength), ...fZ]
        }
        return QZ = [...bZ(1), ...cZ(0), ...cZ(4), ...tZ(QZ.length), ...QZ, ...cZ(6), ...cZ(1), ...cZ(2)], QZ = [...cZ(3), ...tZ(QZ.length), ...QZ], UZ("esds", 0, 0, QZ)
      },
      Kf = ZZ => PZ("wave", void 0, [vf(ZZ), uf(ZZ), PZ("\0\0\0\0")]),
      vf = ZZ => PZ("frma", [iZ(sQ(ZZ.track.source._codec, ZZ.info.decoderConfig.codec, ZZ.muxer.isQuickTime))]),
      uf = ZZ => {
        const {
          littleEndian: fZ
        } = (0, sZ.O)(ZZ.track.source._codec);
        return PZ("enda", [bZ(+fZ)])
      },
      qf = ZZ => {
        let fZ = ZZ.info.numberOfChannels,
          QZ = 3840,
          aZ = ZZ.info.sampleRate,
          sZ = 0,
          GZ = 0,
          pZ = new Uint8Array(0);
        const rZ = ZZ.info.decoderConfig?.description;
        if (rZ) {
          (0, yZ.V)(rZ.byteLength >= 18);
          const ZZ = (0, yZ.yd)(rZ),
            NZ = (0, uZ.ob)(ZZ);
          fZ = NZ.outputChannelCount, QZ = NZ.preSkip, aZ = NZ.inputSampleRate, sZ = NZ.outputGain, GZ = NZ.channelMappingFamily, NZ.channelMappingTable && (pZ = NZ.channelMappingTable)
        }
        return PZ("dOps", [cZ(0), cZ(fZ), bZ(QZ), SZ(aZ), AZ(sZ), cZ(GZ), ...pZ])
      },
      zf = ZZ => {
        const fZ = ZZ.info.decoderConfig?.description;
        (0, yZ.V)(fZ);
        const QZ = (0, yZ.yd)(fZ);
        return UZ("dfLa", 0, 0, [...QZ.subarray(4)])
      },
      hf = ZZ => {
        const {
          littleEndian: fZ,
          sampleSize: QZ
        } = (0, sZ.O)(ZZ.track.source._codec);
        return UZ("pcmC", 0, 0, [cZ(+fZ), cZ(8 * QZ)])
      },
      of = ZZ => {
        (0, yZ.V)(ZZ.info.primingPacket);
        const fZ = (0, uZ.gb)(ZZ.info.primingPacket.data);
        if (!fZ) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const QZ = new Uint8Array(3),
          aZ = new qZ.e(QZ);
        return aZ.writeBits(2, fZ.fscod), aZ.writeBits(5, fZ.bsid), aZ.writeBits(3, fZ.bsmod), aZ.writeBits(3, fZ.acmod), aZ.writeBits(1, fZ.lfeon), aZ.writeBits(5, fZ.bitRateCode), aZ.writeBits(5, 0), PZ("dac3", [...QZ])
      },
      nf = ZZ => {
        (0, yZ.V)(ZZ.info.primingPacket);
        const fZ = (0, uZ.kb)(ZZ.info.primingPacket.data);
        if (!fZ) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let QZ = 16;
        for (const pZ of fZ.substreams) QZ += 23, pZ.numDepSub > 0 ? QZ += 9 : QZ += 1;
        const aZ = Math.ceil(QZ / 8),
          sZ = new Uint8Array(aZ),
          GZ = new qZ.e(sZ);
        GZ.writeBits(13, fZ.dataRate), GZ.writeBits(3, fZ.substreams.length - 1);
        for (const pZ of fZ.substreams) GZ.writeBits(2, pZ.fscod), GZ.writeBits(5, pZ.bsid), GZ.writeBits(1, 0), GZ.writeBits(1, 0), GZ.writeBits(3, pZ.bsmod), GZ.writeBits(3, pZ.acmod), GZ.writeBits(1, pZ.lfeon), GZ.writeBits(3, 0), GZ.writeBits(4, pZ.numDepSub), pZ.numDepSub > 0 ? GZ.writeBits(9, pZ.chanLoc) : GZ.writeBits(1, 0);
        return PZ("dec3", [...sZ])
      },
      Jf = ZZ => {
        (0, yZ.V)(ZZ.info.primingPacket);
        const fZ = (0, uZ.jb)(ZZ.info.primingPacket.data);
        if (!fZ) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return PZ("ddts", [...(0, uZ.x)(fZ)])
      },
      bf = (ZZ, fZ) => PZ(ZZ, [Array(6).fill(0), bZ(1)], [yQ[fZ.track.source._codec](fZ), yf(fZ)]),
      Af = ZZ => UZ("stts", 0, 0, [SZ(ZZ.timeToSampleTable.length), ZZ.timeToSampleTable.map((ZZ => [SZ(ZZ.sampleCount), SZ(ZZ.sampleDelta)]))]),
      Wf = ZZ => {
        if (ZZ.samples.every((ZZ => "key" === ZZ.type))) return null;
        const fZ = [...ZZ.samples.entries()].filter((ZZ => {
          let [, fZ] = ZZ;
          return "key" === fZ.type
        }));
        return UZ("stss", 0, 0, [SZ(fZ.length), fZ.map((ZZ => {
          let [fZ] = ZZ;
          return SZ(fZ + 1)
        }))])
      },
      Sf = ZZ => UZ("stsc", 0, 0, [SZ(ZZ.compactlyCodedChunkTable.length), ZZ.compactlyCodedChunkTable.map((ZZ => [SZ(ZZ.firstChunk), SZ(ZZ.samplesPerChunk), SZ(1)]))]),
      Lf = ZZ => {
        if ("audio" === ZZ.type && ZZ.info.requiresPcmTransformation) {
          const {
            sampleSize: fZ
          } = (0, sZ.O)(ZZ.track.source._codec);
          return UZ("stsz", 0, 0, [SZ(fZ * ZZ.info.numberOfChannels), SZ(ZZ.samples.reduce(((fZ, QZ) => fZ + vQ(QZ.duration, ZZ.timescale)), 0))])
        }
        return UZ("stsz", 0, 0, [SZ(0), SZ(ZZ.samples.length), ZZ.samples.map((ZZ => SZ(ZZ.size)))])
      },
      ef = ZZ => ZZ.finalizedChunks.length > 0 && (0, yZ.uc)(ZZ.finalizedChunks).offset >= 2 ** 32 ? UZ("co64", 0, 0, [SZ(ZZ.finalizedChunks.length), ZZ.finalizedChunks.map((ZZ => eZ(ZZ.offset)))]) : UZ("stco", 0, 0, [SZ(ZZ.finalizedChunks.length), ZZ.finalizedChunks.map((ZZ => SZ(ZZ.offset)))]),
      Mf = ZZ => UZ("ctts", 1, 0, [SZ(ZZ.compositionTimeOffsetTable.length), ZZ.compositionTimeOffsetTable.map((ZZ => [SZ(ZZ.sampleCount), LZ(ZZ.sampleCompositionTimeOffset)]))]),
      Xf = ZZ => {
        let fZ = 1 / 0,
          QZ = -1 / 0,
          aZ = 1 / 0,
          sZ = -1 / 0;
        (0, yZ.V)(ZZ.compositionTimeOffsetTable.length > 0), (0, yZ.V)(ZZ.samples.length > 0);
        for (let pZ = 0; pZ < ZZ.compositionTimeOffsetTable.length; pZ++) {
          const aZ = ZZ.compositionTimeOffsetTable[pZ];
          fZ = Math.min(fZ, aZ.sampleCompositionTimeOffset), QZ = Math.max(QZ, aZ.sampleCompositionTimeOffset)
        }
        for (let pZ = 0; pZ < ZZ.samples.length; pZ++) {
          const fZ = ZZ.samples[pZ];
          aZ = Math.min(aZ, vQ(fZ.timestamp, ZZ.timescale)), sZ = Math.max(sZ, vQ(fZ.timestamp + fZ.duration, ZZ.timescale))
        }
        const GZ = Math.max(-fZ, 0);
        return sZ >= 2 ** 31 ? null : UZ("cslg", 0, 0, [LZ(GZ), LZ(fZ), LZ(QZ), LZ(aZ), LZ(sZ)])
      },
      df = ZZ => PZ("mvex", void 0, ZZ.map(Ef)),
      Ef = ZZ => UZ("trex", 0, 0, [SZ(ZZ.track.id), SZ(1), SZ(0), SZ(0), SZ(0)]),
      tf = (ZZ, fZ) => PZ("moof", void 0, [Hf(ZZ), ...fZ.map(Uf)]),
      Hf = ZZ => UZ("mfhd", 0, 0, [SZ(ZZ)]),
      Pf = ZZ => {
        let fZ = 0,
          QZ = 0;
        const aZ = "delta" === ZZ.type;
        return QZ |= +aZ, fZ |= aZ ? 1 : 2, fZ << 24 | QZ << 16
      },
      Uf = ZZ => PZ("traf", void 0, [kf(ZZ), Vf(ZZ), Df(ZZ)]),
      kf = ZZ => {
        (0, yZ.V)(ZZ.currentChunk);
        let fZ = 0;
        fZ |= 8, fZ |= 16, fZ |= 32, fZ |= 131072;
        const QZ = ZZ.currentChunk.samples[1] ?? ZZ.currentChunk.samples[0],
          aZ = {
            duration: QZ.timescaleUnitsToNextSample,
            size: QZ.size,
            flags: Pf(QZ)
          };
        return UZ("tfhd", 0, 131128, [SZ(ZZ.track.id), SZ(aZ.duration), SZ(aZ.size), SZ(aZ.flags)])
      },
      Vf = ZZ => ((0, yZ.V)(ZZ.currentChunk), UZ("tfdt", 1, 0, [eZ(vQ(ZZ.currentChunk.startTimestamp, ZZ.timescale))])),
      Df = ZZ => {
        (0, yZ.V)(ZZ.currentChunk);
        const fZ = ZZ.currentChunk.samples.map((ZZ => ZZ.timescaleUnitsToNextSample)),
          QZ = ZZ.currentChunk.samples.map((ZZ => ZZ.size)),
          aZ = ZZ.currentChunk.samples.map(Pf),
          sZ = ZZ.currentChunk.samples.map((fZ => vQ(fZ.timestamp - fZ.decodeTimestamp, ZZ.timescale))),
          GZ = new Set(fZ),
          pZ = new Set(QZ),
          rZ = new Set(aZ),
          NZ = new Set(sZ),
          gZ = 2 === rZ.size && aZ[0] !== aZ[1],
          IZ = GZ.size > 1,
          CZ = pZ.size > 1,
          KZ = !gZ && rZ.size > 1,
          vZ = NZ.size > 1 || [...NZ].some((ZZ => 0 !== ZZ));
        let uZ = 0;
        return uZ |= 1, uZ |= 4 * +gZ, uZ |= 256 * +IZ, uZ |= 512 * +CZ, uZ |= 1024 * +KZ, uZ |= 2048 * +vZ, UZ("trun", 1, uZ, [SZ(ZZ.currentChunk.samples.length), SZ(ZZ.currentChunk.offset - ZZ.currentChunk.moofOffset || 0), gZ ? SZ(aZ[0]) : [], ZZ.currentChunk.samples.map(((ZZ, GZ) => [IZ ? SZ(fZ[GZ]) : [], CZ ? SZ(QZ[GZ]) : [], KZ ? SZ(aZ[GZ]) : [], vZ ? LZ(sZ[GZ]) : []]))])
      },
      Yf = ZZ => UZ("tfra", 1, 0, [SZ(ZZ.track.id), SZ(63), SZ(ZZ.finalizedChunks.length), ZZ.finalizedChunks.map((fZ => [eZ(vQ(fZ.samples[0].timestamp, ZZ.timescale)), eZ(fZ.moofOffset), SZ(fZ.trafIndex + 1), SZ(1), SZ(1)]))]),
      Of = () => UZ("mfro", 0, 0, [SZ(0)]),
      Ff = () => PZ("vtte"),
      Tf = (ZZ, fZ, QZ, aZ, sZ) => PZ("vttc", void 0, [null !== sZ ? PZ("vsid", [LZ(sZ)]) : null, null !== QZ ? PZ("iden", [...yZ.td.encode(QZ)]) : null, null !== fZ ? PZ("ctim", [...yZ.td.encode((0, zZ.e)(fZ))]) : null, null !== aZ ? PZ("sttg", [...yZ.td.encode(aZ)]) : null, PZ("payl", [...yZ.td.encode(ZZ)])]),
      Rf = ZZ => PZ("vtta", [...yZ.td.encode(ZZ)]),
      mf = ZZ => {
        const fZ = [],
          QZ = ZZ.format._options.metadataFormat ?? "auto",
          aZ = ZZ.output._metadataTags;
        if ("mdir" === QZ || "auto" === QZ && !ZZ.isQuickTime) {
          const ZZ = Bf(aZ);
          ZZ && fZ.push(ZZ)
        } else if ("mdta" === QZ) {
          const ZZ = ZQ(aZ);
          ZZ && fZ.push(ZZ)
        } else("udta" === QZ || "auto" === QZ && ZZ.isQuickTime) && lf(fZ, ZZ.output._metadataTags);
        return 0 === fZ.length ? null : PZ("udta", void 0, fZ)
      },
      lf = (ZZ, fZ) => {
        for (const {
            key: QZ,
            value: aZ
          }
          of(0, yZ.tc)(fZ)) switch (QZ) {
          case "title":
            ZZ.push(xf("\xa9nam", aZ));
            break;
          case "description":
            ZZ.push(xf("\xa9des", aZ));
            break;
          case "artist":
            ZZ.push(xf("\xa9ART", aZ));
            break;
          case "album":
            ZZ.push(xf("\xa9alb", aZ));
            break;
          case "albumArtist":
            ZZ.push(xf("albr", aZ));
            break;
          case "genre":
            ZZ.push(xf("\xa9gen", aZ));
            break;
          case "date":
            ZZ.push(xf("\xa9day", aZ.toISOString().slice(0, 10)));
            break;
          case "comment":
            ZZ.push(xf("\xa9cmt", aZ));
            break;
          case "lyrics":
            ZZ.push(xf("\xa9lyr", aZ));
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
            (0, yZ.U)(QZ)
        }
        if (fZ.raw)
          for (const QZ in fZ.raw) {
            const aZ = fZ.raw[QZ];
            null == aZ || 4 !== QZ.length || ZZ.some((ZZ => ZZ.type === QZ)) || ("string" === typeof aZ ? ZZ.push(xf(QZ, aZ)) : aZ instanceof Uint8Array && ZZ.push(PZ(QZ, Array.from(aZ))))
          }
      },
      xf = (ZZ, fZ) => {
        const QZ = yZ.td.encode(fZ);
        return PZ(ZZ, [bZ(QZ.length), bZ(rQ("und")), Array.from(QZ)])
      },
      wf = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      jf = (ZZ, fZ) => {
        const QZ = [];
        for (const {
            key: aZ,
            value: sZ
          }
          of(0, yZ.tc)(ZZ)) switch (aZ) {
          case "title":
            QZ.push({
              key: fZ ? "title" : "\xa9nam",
              value: fQ(sZ)
            });
            break;
          case "description":
            QZ.push({
              key: fZ ? "description" : "\xa9des",
              value: fQ(sZ)
            });
            break;
          case "artist":
            QZ.push({
              key: fZ ? "artist" : "\xa9ART",
              value: fQ(sZ)
            });
            break;
          case "album":
            QZ.push({
              key: fZ ? "album" : "\xa9alb",
              value: fQ(sZ)
            });
            break;
          case "albumArtist":
            QZ.push({
              key: fZ ? "album_artist" : "aART",
              value: fQ(sZ)
            });
            break;
          case "comment":
            QZ.push({
              key: fZ ? "comment" : "\xa9cmt",
              value: fQ(sZ)
            });
            break;
          case "genre":
            QZ.push({
              key: fZ ? "genre" : "\xa9gen",
              value: fQ(sZ)
            });
            break;
          case "beatsPerMinute":
            fZ || QZ.push({
              key: "tmpo",
              value: PZ("data", [SZ(21), SZ(0), bZ(sZ)])
            });
            break;
          case "lyrics":
            QZ.push({
              key: fZ ? "lyrics" : "\xa9lyr",
              value: fQ(sZ)
            });
            break;
          case "date":
            QZ.push({
              key: fZ ? "date" : "\xa9day",
              value: fQ(sZ.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ZZ of sZ) "coverFront" === ZZ.kind && QZ.push({
              key: "covr",
              value: PZ("data", [SZ(wf[ZZ.mimeType] ?? 0), SZ(0), Array.from(ZZ.data)])
            });
            break;
          case "trackNumber":
            if (fZ) {
              const fZ = void 0 !== ZZ.tracksTotal ? `${sZ}/${ZZ.tracksTotal}` : sZ.toString();
              QZ.push({
                key: "track",
                value: fQ(fZ)
              })
            } else QZ.push({
              key: "trkn",
              value: PZ("data", [SZ(0), SZ(0), bZ(0), bZ(sZ), bZ(ZZ.tracksTotal ?? 0), bZ(0)])
            });
            break;
          case "discNumber":
            fZ || QZ.push({
              key: "disc",
              value: PZ("data", [SZ(0), SZ(0), bZ(0), bZ(sZ), bZ(ZZ.discsTotal ?? 0), bZ(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, yZ.U)(aZ)
        }
        if (ZZ.raw)
          for (const aZ in ZZ.raw) {
            const sZ = ZZ.raw[aZ];
            null == sZ || !fZ && 4 !== aZ.length || QZ.some((ZZ => ZZ.key === aZ)) || ("string" === typeof sZ ? QZ.push({
              key: aZ,
              value: fQ(sZ)
            }) : sZ instanceof Uint8Array ? QZ.push({
              key: aZ,
              value: PZ("data", [SZ(0), SZ(0), Array.from(sZ)])
            }) : sZ instanceof KZ.e && QZ.push({
              key: aZ,
              value: PZ("data", [SZ(wf[sZ.mimeType] ?? 0), SZ(0), Array.from(sZ.data)])
            }))
          }
        return QZ
      },
      Bf = ZZ => {
        const fZ = jf(ZZ, !1);
        return 0 === fZ.length ? null : UZ("meta", 0, 0, void 0, [jZ(!1, "mdir", "", "appl"), PZ("ilst", void 0, fZ.map((ZZ => PZ(ZZ.key, void 0, [ZZ.value]))))])
      },
      ZQ = ZZ => {
        const fZ = jf(ZZ, !0);
        return 0 === fZ.length ? null : PZ("meta", void 0, [jZ(!1, "mdta", ""), UZ("keys", 0, 0, [SZ(fZ.length)], fZ.map((ZZ => PZ("mdta", [...yZ.td.encode(ZZ.key)])))), PZ("ilst", void 0, fZ.map(((ZZ, fZ) => {
          const QZ = String.fromCharCode(...SZ(fZ + 1));
          return PZ(QZ, void 0, [ZZ.value])
        })))])
      },
      fQ = ZZ => PZ("data", [SZ(1), SZ(0), ...yZ.td.encode(ZZ)]),
      QQ = (ZZ, fZ) => {
        switch (ZZ) {
          case "avc":
            return fZ.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return fZ
        }
      },
      aQ = {
        avc: ZZ => ZZ.info.decoderConfig && PZ("avcC", [...(0, yZ.yd)(ZZ.info.decoderConfig.description)]),
        hevc: ZZ => ZZ.info.decoderConfig && PZ("hvcC", [...(0, yZ.yd)(ZZ.info.decoderConfig.description)]),
        vp8: gf,
        vp9: gf,
        av1: ZZ => PZ("av1C", (0, sZ.F)(ZZ.info.decoderConfig.codec)),
        prores: null
      },
      sQ = (ZZ, fZ, QZ) => {
        switch (ZZ) {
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
            return fZ
        }
        if (QZ) switch (ZZ) {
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
        } else switch (ZZ) {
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
      GQ = (ZZ, fZ) => {
        switch (ZZ) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Cf;
          case "opus":
            return qf;
          case "flac":
            return zf;
          case "ac3":
            return of;
          case "eac3":
            return nf;
          case "dts":
            return Jf
        }
        if (fZ) switch (ZZ) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Kf
        } else switch (ZZ) {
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
            return hf
        }
        return null
      },
      pQ = {
        webvtt: "wvtt"
      },
      yQ = {
        webvtt: ZZ => PZ("vttC", [...yZ.td.encode(ZZ.info.config.description)])
      },
      rQ = ZZ => {
        (0, yZ.V)(3 === ZZ.length);
        let fZ = 0;
        for (let QZ = 0; QZ < 3; QZ++) fZ <<= 5, fZ += ZZ.charCodeAt(QZ) - 96;
        return fZ
      };
    var NQ = QZ(43474),
      gQ = QZ(43480);
    const IQ = ZZ => {
        const fZ = ZZ.filePos,
          QZ = gZ(ZZ, 9),
          aZ = new qZ.e(QZ);
        if (4095 !== aZ.readBits(12)) return null;
        aZ.skipBits(1);
        if (0 !== aZ.readBits(2)) return null;
        const sZ = aZ.readBits(1),
          GZ = aZ.readBits(2) + 1,
          pZ = aZ.readBits(4);
        if (15 === pZ) return null;
        aZ.skipBits(1);
        const yZ = aZ.readBits(3);
        if (0 === yZ) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        aZ.skipBits(1), aZ.skipBits(1), aZ.skipBits(1), aZ.skipBits(1);
        const rZ = aZ.readBits(13);
        aZ.skipBits(11);
        const NZ = aZ.readBits(2) + 1;
        if (1 !== NZ) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let IZ = null;
        return 1 === sZ ? ZZ.filePos -= 2 : IZ = aZ.readBits(16), {
          objectType: GZ,
          samplingFrequencyIndex: pZ,
          channelConfiguration: yZ,
          frameLength: rZ,
          numberOfAacFrames: NZ,
          crcCheck: IZ,
          startPos: fZ
        }
      },
      CQ = 57600,
      KQ = ZZ => {
        const fZ = {},
          QZ = ZZ.track;
        return void 0 !== QZ.metadata.name && (fZ.name = QZ.metadata.name), fZ
      },
      vQ = function(ZZ, fZ) {
        const QZ = ZZ * fZ;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(QZ) : QZ
      },
      uQ = ZZ => {
        if (0 === ZZ.samples.length) return 0;
        let fZ = 1 / 0,
          QZ = -1 / 0;
        for (let aZ = 0; aZ < ZZ.samples.length; aZ++) {
          const sZ = ZZ.samples[aZ];
          sZ.timestamp < fZ && (fZ = sZ.timestamp), sZ.timestamp + sZ.duration > QZ && (QZ = sZ.timestamp + sZ.duration)
        }
        return fZ === 1 / 0 ? 0 : QZ - fZ
      };
    class qQ extends vZ {
      constructor(ZZ, fZ) {
        super(ZZ), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new gQ.b, this.auxWriter = new NQ.e(this.auxTarget, !1), this.auxBoxWriter = new oZ(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, yZ.Oc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = fZ, this.formatOptions = {
          ...fZ._options
        }, this.isQuickTime = fZ instanceof kQ, this.isCmaf = fZ instanceof UQ, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (fZ instanceof UQ ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ZZ = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ZZ => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ZZ instanceof gQ.b)), this.boxWriter = new oZ(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof gQ.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ZZ = await this.output._getInitTarget(),
            fZ = new NQ.e(ZZ, !0);
          fZ.start(), this.initWriter = fZ, this.initBoxWriter = new oZ(fZ)
        }
        const fZ = this.output.tracks.some((ZZ => ZZ.isVideoTrack() && "avc" === ZZ.source._codec));
        {
          const ZZ = this.initBoxWriter ?? this.boxWriter;
          if ((0, yZ.V)(ZZ), this.formatOptions.onFtyp && ZZ.writer.startTrackingWrites(), ZZ.writeBox((ZZ => {
              const fZ = 512;
              return ZZ.isQuickTime ? PZ("ftyp", [iZ("qt  "), SZ(fZ), iZ("qt  ")]) : ZZ.fragmented ? ZZ.cmaf ? PZ("ftyp", [iZ("iso5"), SZ(fZ), iZ("iso5"), iZ("iso6"), iZ("mp41"), iZ("cmfc"), iZ("dash")]) : PZ("ftyp", [iZ("iso5"), SZ(fZ), iZ("iso5"), iZ("iso6"), iZ("mp41")]) : PZ("ftyp", [iZ("isom"), SZ(fZ), iZ("isom"), ZZ.holdsAvc ? iZ("avc1") : [], iZ("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: fZ,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: fZ,
              start: QZ
            } = ZZ.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(fZ, QZ)
          }
          this.ftypSize = ZZ.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const QZ of this.output.tracks)
            if (void 0 === QZ.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, yZ.V)(this.writer), (0, yZ.V)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = DZ(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const QZ of this.output.tracks) QZ.isVideoTrack() && QZ.metadata.decoderConfig ? this.getVideoTrackData(QZ, QZ.metadata.primingPacket ?? null, {
          decoderConfig: QZ.metadata.decoderConfig
        }) : QZ.isAudioTrack() && QZ.metadata.decoderConfig && this.getAudioTrackData(QZ, QZ.metadata.primingPacket ?? null, {
          decoderConfig: QZ.metadata.decoderConfig
        });
        ZZ()
      }
      allTracksAreKnown() {
        for (const ZZ of this.output.tracks)
          if (!ZZ.source._closed && !this.trackDatas.some((fZ => fZ.track === ZZ))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ZZ = this.trackDatas.map((ZZ => {
          if ("video" === ZZ.type) return ZZ.info.decoderConfig.codec;
          if ("audio" === ZZ.type) return ZZ.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ZZ.track.source._codec]
        }));
        return (ZZ => {
          let fZ = (ZZ.hasVideo ? "video/" : ZZ.hasAudio ? "audio/" : "application/") + (ZZ.isQuickTime ? "quicktime" : "mp4");
          ZZ.codecStrings.length > 0 && (fZ += `; codecs="${[...new Set(ZZ.codecStrings)].join(", ")}"`);
          return fZ
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ZZ => "video" === ZZ.type)),
          hasAudio: this.trackDatas.some((ZZ => "audio" === ZZ.type)),
          codecStrings: ZZ
        })
      }
      getVideoTrackData(ZZ, fZ, QZ) {
        const aZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        if (aZ) return aZ;
        (0, sZ.U)(QZ, ZZ.source._codec), (0, yZ.V)(QZ), (0, yZ.V)(QZ.decoderConfig);
        const GZ = {
          ...QZ.decoderConfig
        };
        (0, yZ.V)(void 0 !== GZ.codedWidth), (0, yZ.V)(void 0 !== GZ.codedHeight);
        let pZ = !1;
        if ("avc" !== ZZ.source._codec || GZ.description) {
          if ("hevc" === ZZ.source._codec && !GZ.description) {
            if (!fZ) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ZZ = (0, uZ.V)(fZ.data);
            if (!ZZ) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            GZ.description = (0, uZ.yb)(ZZ), pZ = !0
          }
        } else {
          if (!fZ) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ZZ = (0, uZ.T)(fZ.data);
          if (!ZZ) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          GZ.description = (0, uZ.vb)(ZZ), pZ = !0
        }
        const rZ = (0, yZ.xb)(1 / (ZZ.metadata.frameRate ?? CQ), 1e6).den,
          NZ = GZ.displayAspectWidth,
          gZ = GZ.displayAspectHeight,
          IZ = void 0 === NZ || void 0 === gZ ? {
            num: 1,
            den: 1
          } : (0, yZ.pd)({
            num: NZ * GZ.codedHeight,
            den: gZ * GZ.codedWidth
          }),
          CZ = "ap4h" === GZ.codec || "ap4x" === GZ.codec,
          KZ = {
            muxer: this,
            track: ZZ,
            type: "video",
            info: {
              width: GZ.codedWidth,
              height: GZ.codedHeight,
              pixelAspectRatio: IZ,
              decoderConfig: GZ,
              requiresAnnexBTransformation: pZ,
              hasAlphaChannel: CZ
            },
            timescale: rZ,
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
            avgBitrate: ZZ.source._nominalBitrate ?? ZZ.metadata.averageBitrate ?? 0,
            maxBitrate: ZZ.source._nominalBitrate ?? ZZ.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(KZ), this.trackDatas.sort(((ZZ, fZ) => ZZ.track.id - fZ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), KZ
      }
      getAudioTrackData(ZZ, fZ, QZ) {
        const GZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        if (GZ) return GZ;
        (0, sZ.S)(QZ, ZZ.source._codec), (0, yZ.V)(QZ), (0, yZ.V)(QZ.decoderConfig);
        const pZ = {
          ...QZ.decoderConfig
        };
        let NZ = !1;
        if ("aac" === ZZ.source._codec && !pZ.description) {
          if (!fZ) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ZZ = IQ(rZ.tempFromBytes(fZ.data));
          if (!ZZ) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const QZ = aZ.h[ZZ.samplingFrequencyIndex],
            sZ = aZ.d[ZZ.channelConfiguration];
          if (void 0 === QZ || void 0 === sZ) throw new Error("Invalid ADTS frame header.");
          pZ.description = (0, aZ.j)({
            objectType: ZZ.objectType,
            outputSampleRate: QZ,
            outputNumberOfChannels: sZ
          }), NZ = !0
        }
        if (!fZ) {
          if ("ac3" === ZZ.source._codec || "eac3" === ZZ.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ZZ.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const gZ = {
          muxer: this,
          track: ZZ,
          type: "audio",
          info: {
            numberOfChannels: QZ.decoderConfig.numberOfChannels,
            sampleRate: QZ.decoderConfig.sampleRate,
            decoderConfig: pZ,
            requiresPcmTransformation: !this.isFragmented && sZ.n.includes(ZZ.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: NZ,
            primingPacket: fZ
          },
          timescale: pZ.sampleRate,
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
          avgBitrate: ZZ.source._nominalBitrate ?? ZZ.metadata.averageBitrate ?? 0,
          maxBitrate: ZZ.source._nominalBitrate ?? ZZ.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(gZ), this.trackDatas.sort(((ZZ, fZ) => ZZ.track.id - fZ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), gZ
      }
      getSubtitleTrackData(ZZ, fZ) {
        const QZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        if (QZ) return QZ;
        (0, sZ.T)(fZ), (0, yZ.V)(fZ), (0, yZ.V)(fZ.config);
        const aZ = {
          muxer: this,
          track: ZZ,
          type: "subtitle",
          info: {
            config: fZ.config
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
          avgBitrate: ZZ.source._nominalBitrate ?? ZZ.metadata.averageBitrate ?? 0,
          maxBitrate: ZZ.source._nominalBitrate ?? ZZ.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(aZ), this.trackDatas.sort(((ZZ, fZ) => ZZ.track.id - fZ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), aZ
      }
      async addEncodedVideoPacket(ZZ, fZ, QZ) {
        const aZ = await this.mutex.acquire();
        try {
          const aZ = this.getVideoTrackData(ZZ, fZ, QZ);
          let sZ = fZ.data;
          if (aZ.info.requiresAnnexBTransformation) {
            const ZZ = [...(0, uZ.ab)(sZ)].map((ZZ => sZ.subarray(ZZ.offset, ZZ.offset + ZZ.length)));
            if (0 === ZZ.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            sZ = (0, uZ.E)(ZZ, 4)
          }
          this.validateTimestamp(aZ.track, fZ.timestamp, "key" === fZ.type);
          const GZ = this.createSampleForTrack(aZ, sZ, fZ.timestamp, fZ.duration, fZ.type);
          await this.registerSample(aZ, GZ)
        } finally {
          aZ()
        }
      }
      async addEncodedAudioPacket(ZZ, fZ, QZ) {
        const aZ = await this.mutex.acquire();
        try {
          const aZ = this.getAudioTrackData(ZZ, fZ, QZ);
          let GZ = fZ.data;
          if (aZ.info.requiresAdtsStripping) {
            const ZZ = IQ(rZ.tempFromBytes(GZ));
            if (!ZZ) throw new Error("Expected ADTS frame, didn't get one.");
            const fZ = null === ZZ.crcCheck ? 7 : 9;
            GZ = GZ.subarray(fZ)
          }
          this.validateTimestamp(aZ.track, fZ.timestamp, "key" === fZ.type);
          let pZ = fZ.timestamp,
            yZ = fZ.duration;
          if (aZ.info.requiresPcmTransformation) {
            const ZZ = (0, sZ.O)(aZ.info.decoderConfig.codec).sampleSize * aZ.info.numberOfChannels;
            if (yZ = GZ.byteLength / ZZ / aZ.info.sampleRate, null !== aZ.info.expectedNextPcmPacketTimestamp) {
              const ZZ = pZ - aZ.info.expectedNextPcmPacketTimestamp;
              if (ZZ < .01) pZ = aZ.info.expectedNextPcmPacketTimestamp;
              else {
                const fZ = await this.padWithSilence(aZ, aZ.info.expectedNextPcmPacketTimestamp, ZZ);
                pZ = aZ.info.expectedNextPcmPacketTimestamp + fZ
              }
            }
            aZ.info.expectedNextPcmPacketTimestamp = pZ + yZ
          }
          const NZ = this.createSampleForTrack(aZ, GZ, pZ, yZ, fZ.type);
          await this.registerSample(aZ, NZ)
        } finally {
          aZ()
        }
      }
      async padWithSilence(ZZ, fZ, QZ) {
        const aZ = vQ(QZ, ZZ.timescale);
        if (QZ = aZ / ZZ.timescale, aZ > 0) {
          const {
            sampleSize: GZ,
            silentValue: pZ
          } = (0, sZ.O)(ZZ.info.decoderConfig.codec), yZ = aZ * ZZ.info.numberOfChannels, rZ = new Uint8Array(GZ * yZ).fill(pZ), NZ = this.createSampleForTrack(ZZ, new Uint8Array(rZ.buffer), fZ, QZ, "key");
          await this.registerSample(ZZ, NZ)
        }
        return QZ
      }
      async addSubtitleCue(ZZ, fZ, QZ) {
        const aZ = await this.mutex.acquire();
        try {
          const aZ = this.getSubtitleTrackData(ZZ, QZ);
          this.validateTimestamp(aZ.track, fZ.timestamp, !0), "webvtt" === ZZ.source._codec && (aZ.cueQueue.push(fZ), await this.processWebVTTCues(aZ, fZ.timestamp))
        } finally {
          aZ()
        }
      }
      async processWebVTTCues(ZZ, fZ) {
        for (; ZZ.cueQueue.length > 0;) {
          ZZ.lastCueEndTimestamp ??= Math.min(0, ZZ.cueQueue[0].timestamp);
          const QZ = new Set([]);
          for (const NZ of ZZ.cueQueue)(0, yZ.V)(NZ.timestamp <= fZ), (0, yZ.V)(ZZ.lastCueEndTimestamp <= NZ.timestamp + NZ.duration), QZ.add(Math.max(NZ.timestamp, ZZ.lastCueEndTimestamp)), QZ.add(NZ.timestamp + NZ.duration);
          const aZ = [...QZ].sort(((ZZ, fZ) => ZZ - fZ)),
            sZ = aZ[0],
            GZ = aZ[1] ?? sZ;
          if (fZ < GZ) break;
          if (ZZ.lastCueEndTimestamp < sZ) {
            this.auxWriter.seek(0);
            const fZ = Ff();
            this.auxBoxWriter.writeBox(fZ);
            const QZ = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              aZ = this.createSampleForTrack(ZZ, QZ, ZZ.lastCueEndTimestamp, sZ - ZZ.lastCueEndTimestamp, "key");
            await this.registerSample(ZZ, aZ), ZZ.lastCueEndTimestamp = sZ
          }
          this.auxWriter.seek(0);
          for (let fZ = 0; fZ < ZZ.cueQueue.length; fZ++) {
            const QZ = ZZ.cueQueue[fZ];
            if (QZ.timestamp >= GZ) break;
            zZ.i.lastIndex = 0;
            const aZ = zZ.i.test(QZ.text),
              pZ = QZ.timestamp + QZ.duration;
            let yZ = ZZ.cueToSourceId.get(QZ);
            if (void 0 === yZ && GZ < pZ && (yZ = ZZ.nextSourceId++, ZZ.cueToSourceId.set(QZ, yZ)), QZ.notes) {
              const ZZ = Rf(QZ.notes);
              this.auxBoxWriter.writeBox(ZZ)
            }
            const rZ = Tf(QZ.text, aZ ? sZ : null, QZ.identifier ?? null, QZ.settings ?? null, yZ ?? null);
            this.auxBoxWriter.writeBox(rZ), pZ === GZ && ZZ.cueQueue.splice(fZ--, 1)
          }
          const pZ = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            rZ = this.createSampleForTrack(ZZ, pZ, sZ, GZ - sZ, "key");
          await this.registerSample(ZZ, rZ), ZZ.lastCueEndTimestamp = GZ
        }
      }
      createSampleForTrack(ZZ, fZ, QZ, aZ, sZ) {
        return {
          timestamp: QZ,
          decodeTimestamp: QZ,
          duration: aZ,
          data: fZ,
          size: fZ.byteLength,
          type: sZ,
          timescaleUnitsToNextSample: vQ(aZ, ZZ.timescale)
        }
      }
      processTimestamps(ZZ, fZ) {
        if (0 === ZZ.timestampProcessingQueue.length) return;
        if ("audio" === ZZ.type && ZZ.info.requiresPcmTransformation) {
          (0, yZ.V)(!this.isFragmented), ZZ.startTimestampOffset ??= ZZ.timestampProcessingQueue[0].timestamp;
          let fZ = 0;
          for (let QZ = 0; QZ < ZZ.timestampProcessingQueue.length; QZ++) {
            const aZ = ZZ.timestampProcessingQueue[QZ];
            fZ += vQ(aZ.duration, ZZ.timescale)
          }
          if (0 === ZZ.timeToSampleTable.length) ZZ.timeToSampleTable.push({
            sampleCount: fZ,
            sampleDelta: 1
          });
          else {
            (0, yZ.uc)(ZZ.timeToSampleTable).sampleCount += fZ
          }
          return void(ZZ.timestampProcessingQueue.length = 0)
        }
        const QZ = ZZ.timestampProcessingQueue.map((ZZ => ZZ.timestamp)).sort(((ZZ, fZ) => ZZ - fZ));
        this.isFragmented ? ZZ.startTimestampOffset ??= Math.min(QZ[0], 0) : ZZ.startTimestampOffset ??= QZ[0];
        for (let aZ = 0; aZ < ZZ.timestampProcessingQueue.length; aZ++) {
          const fZ = ZZ.timestampProcessingQueue[aZ];
          fZ.decodeTimestamp = QZ[aZ];
          const sZ = vQ(fZ.timestamp - fZ.decodeTimestamp, ZZ.timescale),
            GZ = vQ(fZ.duration, ZZ.timescale);
          if (null !== ZZ.lastTimescaleUnits) {
            (0, yZ.V)(ZZ.lastSample);
            const QZ = vQ(fZ.decodeTimestamp, ZZ.timescale, !1),
              aZ = Math.round(QZ - ZZ.lastTimescaleUnits);
            if ((0, yZ.V)(aZ >= 0), ZZ.lastTimescaleUnits += aZ, ZZ.lastSample.timescaleUnitsToNextSample = aZ, !this.isFragmented) {
              let fZ = (0, yZ.uc)(ZZ.timeToSampleTable);
              if ((0, yZ.V)(fZ), 1 === fZ.sampleCount) {
                fZ.sampleDelta = aZ;
                const QZ = ZZ.timeToSampleTable[ZZ.timeToSampleTable.length - 2];
                QZ && QZ.sampleDelta === aZ && (QZ.sampleCount++, ZZ.timeToSampleTable.pop(), fZ = QZ)
              } else fZ.sampleDelta !== aZ && (fZ.sampleCount--, ZZ.timeToSampleTable.push(fZ = {
                sampleCount: 1,
                sampleDelta: aZ
              }));
              fZ.sampleDelta === GZ ? fZ.sampleCount++ : ZZ.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: GZ
              });
              const QZ = (0, yZ.uc)(ZZ.compositionTimeOffsetTable);
              (0, yZ.V)(QZ), QZ.sampleCompositionTimeOffset === sZ ? QZ.sampleCount++ : ZZ.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: sZ
              })
            }
          } else ZZ.lastTimescaleUnits = vQ(fZ.decodeTimestamp, ZZ.timescale, !1), this.isFragmented || (ZZ.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: GZ
          }), ZZ.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: sZ
          }));
          ZZ.lastSample = fZ
        }
        if (ZZ.timestampProcessingQueue.length = 0, (0, yZ.V)(ZZ.lastSample), (0, yZ.V)(null !== ZZ.lastTimescaleUnits), void 0 !== fZ && 0 === ZZ.lastSample.timescaleUnitsToNextSample) {
          (0, yZ.V)("key" === fZ.type);
          const QZ = vQ(fZ.timestamp, ZZ.timescale, !1),
            aZ = Math.round(QZ - ZZ.lastTimescaleUnits);
          ZZ.lastSample.timescaleUnitsToNextSample = aZ
        }
      }
      async registerSample(ZZ, fZ) {
        "key" === fZ.type && this.processTimestamps(ZZ, fZ), ZZ.timestampProcessingQueue.push(fZ), this.isFragmented ? (ZZ.sampleQueue.push(fZ), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ZZ, fZ) : await this.addSampleToTrack(ZZ, fZ)
      }
      async addSampleToTrack(ZZ, fZ) {
        if (!this.isFragmented && (ZZ.samples.push(fZ), "reserve" === this.fastStart)) {
          const fZ = ZZ.track.metadata.maximumPacketCount;
          if ((0, yZ.V)(void 0 !== fZ), ZZ.samples.length > fZ) throw new Error(`Track #${ZZ.track.id} has already reached the maximum packet count (${fZ}). Either add less packets or increase the maximum packet count.`)
        }
        let QZ = !1;
        if (ZZ.currentChunk) {
          ZZ.currentChunk.startTimestamp = Math.min(ZZ.currentChunk.startTimestamp, fZ.timestamp);
          const aZ = fZ.timestamp - ZZ.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const sZ = this.trackDatas.every((QZ => {
              if (ZZ === QZ) return "key" === fZ.type;
              const aZ = QZ.sampleQueue[0];
              return aZ ? "key" === aZ.type : QZ.closed
            }));
            aZ >= this.minimumFragmentDuration && sZ && fZ.timestamp > this.maxWrittenTimestamp && (QZ = !0, await this.finalizeFragment())
          } else QZ = aZ >= .5
        } else QZ = !0;
        QZ && (ZZ.currentChunk && await this.finalizeCurrentChunk(ZZ), ZZ.currentChunk = {
          startTimestamp: fZ.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, yZ.V)(ZZ.currentChunk), ZZ.currentChunk.samples.push(fZ), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, fZ.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, fZ.timestamp + fZ.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, fZ.timestamp))
      }
      async finalizeCurrentChunk(ZZ) {
        if ((0, yZ.V)(!this.isFragmented), (0, yZ.V)(this.writer), !ZZ.currentChunk) return;
        ZZ.finalizedChunks.push(ZZ.currentChunk), this.finalizedChunks.push(ZZ.currentChunk);
        let fZ = ZZ.currentChunk.samples.length;
        if ("audio" === ZZ.type && ZZ.info.requiresPcmTransformation && (fZ = ZZ.currentChunk.samples.reduce(((fZ, QZ) => fZ + vQ(QZ.duration, ZZ.timescale)), 0)), 0 !== ZZ.compactlyCodedChunkTable.length && (0, yZ.uc)(ZZ.compactlyCodedChunkTable).samplesPerChunk === fZ || ZZ.compactlyCodedChunkTable.push({
            firstChunk: ZZ.finalizedChunks.length,
            samplesPerChunk: fZ
          }), "in-memory" !== this.fastStart) {
          ZZ.currentChunk.offset = this.writer.getPos();
          for (const fZ of ZZ.currentChunk.samples)(0, yZ.V)(fZ.data), this.writer.write(fZ.data), fZ.data = null;
          await this.writer.flush()
        } else ZZ.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, yZ.V)(this.isFragmented), ZZ || this.allTracksAreKnown()) ZZ: for (;;) {
          let fZ = null,
            QZ = 1 / 0;
          for (const sZ of this.trackDatas) {
            if (!ZZ && 0 === sZ.sampleQueue.length && !sZ.closed) break ZZ;
            sZ.sampleQueue.length > 0 && sZ.sampleQueue[0].timestamp < QZ && (fZ = sZ, QZ = sZ.sampleQueue[0].timestamp)
          }
          if (!fZ) break;
          const aZ = fZ.sampleQueue.shift();
          await this.addSampleToTrack(fZ, aZ)
        }
      }
      async finalizeFragment() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, yZ.V)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ZZ = this.initBoxWriter ?? this.boxWriter;
          (0, yZ.V)(ZZ), this.formatOptions.onMoov && ZZ.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const fZ = YZ(this);
          if (ZZ.writeBox(fZ), this.formatOptions.onMoov) {
            const {
              data: fZ,
              start: QZ
            } = ZZ.writer.stopTrackingWrites();
            this.formatOptions.onMoov(fZ, QZ)
          }
          if (this.isCmaf) {
            (0, yZ.V)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new oZ(this.writer);
            const ZZ = this.boxWriter.measureBox(kZ()),
              fZ = this.boxWriter.measureBox(VZ(this, 0));
            this.segmentHeaderSize = ZZ + fZ, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, yZ.V)(this.writer), (0, yZ.V)(this.boxWriter);
        const fZ = this.trackDatas.filter((ZZ => ZZ.currentChunk));
        if (0 === fZ.length) return void(ZZ && await this.writer.flush());
        const QZ = this.nextFragmentNumber++,
          aZ = tf(QZ, fZ),
          sZ = this.writer.getPos(),
          GZ = sZ + this.boxWriter.measureBox(aZ);
        let pZ = GZ + 8,
          rZ = 1 / 0;
        for (let KZ = 0; KZ < fZ.length; KZ++) {
          const ZZ = fZ[KZ];
          (0, yZ.V)(ZZ.currentChunk), (0, yZ.V)(null !== ZZ.startTimestampOffset), ZZ.currentChunk.offset = pZ, ZZ.currentChunk.moofOffset = sZ, ZZ.currentChunk.trafIndex = KZ, ZZ.currentChunk.startTimestamp -= ZZ.startTimestampOffset;
          for (const fZ of ZZ.currentChunk.samples) pZ += fZ.size, fZ.timestamp -= ZZ.startTimestampOffset, fZ.decodeTimestamp -= ZZ.startTimestampOffset;
          rZ = Math.min(rZ, ZZ.currentChunk.startTimestamp)
        }
        const NZ = pZ - GZ,
          gZ = NZ >= 2 ** 32;
        if (gZ)
          for (const yZ of fZ) yZ.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const IZ = tf(QZ, fZ);
        if (this.boxWriter.writeBox(IZ), this.formatOptions.onMoof) {
          const {
            data: ZZ,
            start: fZ
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ZZ, fZ, rZ)
        }(0, yZ.V)(this.writer.getPos() === GZ), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const CZ = DZ(gZ);
        CZ.size = NZ, this.boxWriter.writeBox(CZ), this.writer.seek(GZ + (gZ ? 16 : 8));
        for (const yZ of fZ)
          for (const ZZ of yZ.currentChunk.samples) this.writer.write(ZZ.data), ZZ.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ZZ,
            start: fZ
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ZZ, fZ)
        }
        for (const yZ of fZ) yZ.finalizedChunks.push(yZ.currentChunk), this.finalizedChunks.push(yZ.currentChunk), yZ.currentChunk = null;
        ZZ && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ZZ, fZ) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ZZ, fZ)) : ZZ.sampleQueue.push(fZ)
      }
      async createFastStartReserveMdat() {
        (0, yZ.V)(this.writer), (0, yZ.V)(this.boxWriter), this.ensureOneEnabledTrack();
        const ZZ = YZ(this),
          fZ = this.boxWriter.measureBox(ZZ) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, yZ.V)(null !== this.ftypSize), this.writer.seek(this.ftypSize + fZ), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = DZ(!0), this.boxWriter.writeBox(this.mdat);
        for (const QZ of this.trackDatas) {
          for (const ZZ of QZ.sampleQueue) await this.addSampleToTrack(QZ, ZZ);
          QZ.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, yZ.V)("reserve" === this.fastStart);
        let ZZ = 0;
        for (const fZ of this.trackDatas) {
          const QZ = fZ.track.metadata.maximumPacketCount;
          (0, yZ.V)(void 0 !== QZ), ZZ += 8 * Math.ceil(2 / 3 * QZ), ZZ += 4 * QZ, ZZ += 8 * Math.ceil(2 / 3 * QZ), ZZ += 12 * Math.ceil(2 / 3 * QZ), ZZ += 4 * QZ, ZZ += 8 * QZ
        }
        return ZZ
      }
      async onTrackClose(ZZ) {
        const fZ = await this.mutex.acquire(),
          QZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        QZ && (QZ.closed = !0, "subtitle" === QZ.type && "webvtt" === ZZ.source._codec && await this.processWebVTTCues(QZ, 1 / 0), this.processTimestamps(QZ)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), fZ()
      }
      ensureOneEnabledTrack() {
        for (const ZZ of ["video", "audio", "subtitle"]) {
          const fZ = this.trackDatas.filter((fZ => fZ.type === ZZ));
          if (0 === fZ.length) continue;
          if (!fZ.some((ZZ => !1 !== ZZ.track.metadata.disposition?.default))) {
            const ZZ = fZ[0];
            ZZ.track.metadata.disposition = {
              ...ZZ.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, yZ.V)(this.isFragmented);
        const ZZ = await this.mutex.acquire();
        try {
          for (const ZZ of this.trackDatas) "subtitle" === ZZ.type && "webvtt" === ZZ.track.source._codec && await this.processWebVTTCues(ZZ, 1 / 0), this.processTimestamps(ZZ);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ZZ()
        }
      }
      async finalize() {
        const ZZ = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const QZ of this.trackDatas) QZ.closed = !0, "subtitle" === QZ.type && "webvtt" === QZ.track.source._codec && await this.processWebVTTCues(QZ, 1 / 0), this.processTimestamps(QZ);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const QZ of this.trackDatas) {
            await this.finalizeCurrentChunk(QZ);
            const ZZ = uQ(QZ);
            if (ZZ > 0) {
              let fZ = 0;
              for (const ZZ of QZ.samples) fZ += ZZ.size;
              QZ.avgBitrate = Math.round(8 * fZ / ZZ)
            } else QZ.avgBitrate = 0;
            let fZ = 0,
              aZ = 0,
              sZ = 0;
            for (let GZ = 0; GZ < QZ.samples.length; GZ++) {
              const ZZ = QZ.samples[GZ];
              for (aZ += ZZ.size; ZZ.decodeTimestamp - QZ.samples[fZ].decodeTimestamp >= 1;) aZ -= QZ.samples[fZ].size, fZ++;
              sZ = Math.max(sZ, aZ)
            }
            if (QZ.maxBitrate = 8 * sZ, null !== QZ.startTimestampOffset)
              for (let GZ = 0; GZ < QZ.samples.length; GZ++) {
                const ZZ = QZ.samples[GZ];
                ZZ.timestamp -= QZ.startTimestampOffset, ZZ.decodeTimestamp -= QZ.startTimestampOffset
              }
          }
        if ((0, yZ.V)(this.writer), (0, yZ.V)(this.boxWriter), "in-memory" === this.fastStart) {
          let ZZ;
          this.mdat = DZ(!1);
          for (let QZ = 0; QZ < 2; QZ++) {
            const fZ = YZ(this),
              QZ = this.boxWriter.measureBox(fZ);
            ZZ = this.boxWriter.measureBox(this.mdat);
            let aZ = this.writer.getPos() + QZ + ZZ;
            for (const sZ of this.finalizedChunks) {
              sZ.offset = aZ;
              for (const {
                  data: fZ
                }
                of sZ.samples)(0, yZ.V)(fZ), aZ += fZ.byteLength, ZZ += fZ.byteLength
            }
            if (aZ < 2 ** 32) break;
            ZZ >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const fZ = YZ(this);
          if (this.boxWriter.writeBox(fZ), this.formatOptions.onMoov) {
            const {
              data: ZZ,
              start: fZ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ZZ, fZ)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ZZ, this.boxWriter.writeBox(this.mdat);
          for (const QZ of this.finalizedChunks)
            for (const ZZ of QZ.samples)(0, yZ.V)(ZZ.data), this.writer.write(ZZ.data), ZZ.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ZZ,
              start: fZ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ZZ, fZ)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ZZ = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(kZ()), this.boxWriter.writeBox(VZ(this, ZZ))
          } else {
            const ZZ = this.writer.getPos(),
              QZ = (fZ = this.trackDatas, PZ("mfra", void 0, [...fZ.map(Yf), Of()]));
            this.boxWriter.writeBox(QZ);
            const aZ = this.writer.getPos() - ZZ;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(aZ)
          }
        else {
          (0, yZ.V)(this.mdat);
          const ZZ = this.boxWriter.offsets.get(this.mdat);
          (0, yZ.V)(void 0 !== ZZ);
          const fZ = this.writer.getPos() - ZZ;
          if (this.mdat.size = fZ, this.mdat.largeSize = fZ >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ZZ,
              start: fZ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ZZ, fZ)
          }
          const QZ = YZ(this);
          if ("reserve" === this.fastStart) {
            (0, yZ.V)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(QZ);
            const ZZ = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ZZ
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(QZ);
          if (this.formatOptions.onMoov) {
            const {
              data: ZZ,
              start: fZ
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ZZ, fZ)
          }
        }
        var fZ;
        ZZ()
      }
    }
    class zQ {
      constructor(ZZ) {
        this.value = ZZ
      }
    }
    class hQ {
      constructor(ZZ) {
        this.value = ZZ
      }
    }
    class oQ {
      constructor(ZZ) {
        this.value = ZZ
      }
    }
    class nQ {
      constructor(ZZ) {
        this.value = ZZ
      }
    }
    var JQ;
    ! function(ZZ) {
      ZZ[ZZ.EBML = 440786851] = "EBML", ZZ[ZZ.EBMLVersion = 17030] = "EBMLVersion", ZZ[ZZ.EBMLReadVersion = 17143] = "EBMLReadVersion", ZZ[ZZ.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ZZ[ZZ.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ZZ[ZZ.DocType = 17026] = "DocType", ZZ[ZZ.DocTypeVersion = 17031] = "DocTypeVersion", ZZ[ZZ.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ZZ[ZZ.Void = 236] = "Void", ZZ[ZZ.Segment = 408125543] = "Segment", ZZ[ZZ.SeekHead = 290298740] = "SeekHead", ZZ[ZZ.Seek = 19899] = "Seek", ZZ[ZZ.SeekID = 21419] = "SeekID", ZZ[ZZ.SeekPosition = 21420] = "SeekPosition", ZZ[ZZ.Duration = 17545] = "Duration", ZZ[ZZ.Info = 357149030] = "Info", ZZ[ZZ.TimestampScale = 2807729] = "TimestampScale", ZZ[ZZ.MuxingApp = 19840] = "MuxingApp", ZZ[ZZ.WritingApp = 22337] = "WritingApp", ZZ[ZZ.Tracks = 374648427] = "Tracks", ZZ[ZZ.TrackEntry = 174] = "TrackEntry", ZZ[ZZ.TrackNumber = 215] = "TrackNumber", ZZ[ZZ.TrackUID = 29637] = "TrackUID", ZZ[ZZ.TrackType = 131] = "TrackType", ZZ[ZZ.FlagEnabled = 185] = "FlagEnabled", ZZ[ZZ.FlagDefault = 136] = "FlagDefault", ZZ[ZZ.FlagForced = 21930] = "FlagForced", ZZ[ZZ.FlagOriginal = 21934] = "FlagOriginal", ZZ[ZZ.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ZZ[ZZ.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ZZ[ZZ.FlagCommentary = 21935] = "FlagCommentary", ZZ[ZZ.FlagLacing = 156] = "FlagLacing", ZZ[ZZ.Name = 21358] = "Name", ZZ[ZZ.Language = 2274716] = "Language", ZZ[ZZ.LanguageBCP47 = 2274717] = "LanguageBCP47", ZZ[ZZ.CodecID = 134] = "CodecID", ZZ[ZZ.CodecPrivate = 25506] = "CodecPrivate", ZZ[ZZ.CodecDelay = 22186] = "CodecDelay", ZZ[ZZ.SeekPreRoll = 22203] = "SeekPreRoll", ZZ[ZZ.DefaultDuration = 2352003] = "DefaultDuration", ZZ[ZZ.Video = 224] = "Video", ZZ[ZZ.PixelWidth = 176] = "PixelWidth", ZZ[ZZ.PixelHeight = 186] = "PixelHeight", ZZ[ZZ.DisplayWidth = 21680] = "DisplayWidth", ZZ[ZZ.DisplayHeight = 21690] = "DisplayHeight", ZZ[ZZ.DisplayUnit = 21682] = "DisplayUnit", ZZ[ZZ.AlphaMode = 21440] = "AlphaMode", ZZ[ZZ.Audio = 225] = "Audio", ZZ[ZZ.SamplingFrequency = 181] = "SamplingFrequency", ZZ[ZZ.Channels = 159] = "Channels", ZZ[ZZ.BitDepth = 25188] = "BitDepth", ZZ[ZZ.SimpleBlock = 163] = "SimpleBlock", ZZ[ZZ.BlockGroup = 160] = "BlockGroup", ZZ[ZZ.Block = 161] = "Block", ZZ[ZZ.BlockAdditions = 30113] = "BlockAdditions", ZZ[ZZ.BlockMore = 166] = "BlockMore", ZZ[ZZ.BlockAdditional = 165] = "BlockAdditional", ZZ[ZZ.BlockAddID = 238] = "BlockAddID", ZZ[ZZ.BlockDuration = 155] = "BlockDuration", ZZ[ZZ.ReferenceBlock = 251] = "ReferenceBlock", ZZ[ZZ.Cluster = 524531317] = "Cluster", ZZ[ZZ.Timestamp = 231] = "Timestamp", ZZ[ZZ.Cues = 475249515] = "Cues", ZZ[ZZ.CuePoint = 187] = "CuePoint", ZZ[ZZ.CueTime = 179] = "CueTime", ZZ[ZZ.CueTrackPositions = 183] = "CueTrackPositions", ZZ[ZZ.CueTrack = 247] = "CueTrack", ZZ[ZZ.CueClusterPosition = 241] = "CueClusterPosition", ZZ[ZZ.Colour = 21936] = "Colour", ZZ[ZZ.MatrixCoefficients = 21937] = "MatrixCoefficients", ZZ[ZZ.TransferCharacteristics = 21946] = "TransferCharacteristics", ZZ[ZZ.Primaries = 21947] = "Primaries", ZZ[ZZ.Range = 21945] = "Range", ZZ[ZZ.Projection = 30320] = "Projection", ZZ[ZZ.ProjectionType = 30321] = "ProjectionType", ZZ[ZZ.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ZZ[ZZ.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ZZ[ZZ.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ZZ[ZZ.Attachments = 423732329] = "Attachments", ZZ[ZZ.AttachedFile = 24999] = "AttachedFile", ZZ[ZZ.FileDescription = 18046] = "FileDescription", ZZ[ZZ.FileName = 18030] = "FileName", ZZ[ZZ.FileMediaType = 18016] = "FileMediaType", ZZ[ZZ.FileData = 18012] = "FileData", ZZ[ZZ.FileUID = 18094] = "FileUID", ZZ[ZZ.Chapters = 272869232] = "Chapters", ZZ[ZZ.Tags = 307544935] = "Tags", ZZ[ZZ.Tag = 29555] = "Tag", ZZ[ZZ.Targets = 25536] = "Targets", ZZ[ZZ.TargetTypeValue = 26826] = "TargetTypeValue", ZZ[ZZ.TargetType = 25546] = "TargetType", ZZ[ZZ.TagTrackUID = 25541] = "TagTrackUID", ZZ[ZZ.TagEditionUID = 25545] = "TagEditionUID", ZZ[ZZ.TagChapterUID = 25540] = "TagChapterUID", ZZ[ZZ.TagAttachmentUID = 25542] = "TagAttachmentUID", ZZ[ZZ.SimpleTag = 26568] = "SimpleTag", ZZ[ZZ.TagName = 17827] = "TagName", ZZ[ZZ.TagLanguage = 17530] = "TagLanguage", ZZ[ZZ.TagString = 17543] = "TagString", ZZ[ZZ.TagBinary = 17541] = "TagBinary", ZZ[ZZ.ContentEncodings = 28032] = "ContentEncodings", ZZ[ZZ.ContentEncoding = 25152] = "ContentEncoding", ZZ[ZZ.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ZZ[ZZ.ContentEncodingScope = 20530] = "ContentEncodingScope", ZZ[ZZ.ContentCompression = 20532] = "ContentCompression", ZZ[ZZ.ContentCompAlgo = 16980] = "ContentCompAlgo", ZZ[ZZ.ContentCompSettings = 16981] = "ContentCompSettings", ZZ[ZZ.ContentEncryption = 20533] = "ContentEncryption"
    }(JQ || (JQ = {}));
    JQ.EBML, JQ.Segment, JQ.SeekHead, JQ.Info, JQ.Cluster, JQ.Tracks, JQ.Cues, JQ.Attachments, JQ.Chapters, JQ.Tags;
    const cQ = ZZ => ZZ < 256 ? 1 : ZZ < 65536 ? 2 : ZZ < 1 << 24 ? 3 : ZZ < 2 ** 32 ? 4 : ZZ < 2 ** 40 ? 5 : 6,
      bQ = ZZ => ZZ < 256n ? 1 : ZZ < 65536n ? 2 : ZZ < 1n << 24n ? 3 : ZZ < 1n << 32n ? 4 : ZZ < 1n << 40n ? 5 : ZZ < 1n << 48n ? 6 : ZZ < 1n << 56n ? 7 : 8,
      AQ = ZZ => ZZ >= -64 && ZZ < 64 ? 1 : ZZ >= -8192 && ZZ < 8192 ? 2 : ZZ >= -1048576 && ZZ < 1 << 20 ? 3 : ZZ >= -(1 << 27) && ZZ < 1 << 27 ? 4 : ZZ >= -(2 ** 34) && ZZ < 2 ** 34 ? 5 : 6;
    class WQ {
      constructor(ZZ) {
        this.writer = ZZ, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ZZ) {
        this.helperView.setUint8(0, ZZ), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ZZ) {
        this.helperView.setFloat32(0, ZZ, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ZZ) {
        this.helperView.setFloat64(0, ZZ, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cQ(ZZ),
          QZ = 0;
        switch (fZ) {
          case 6:
            this.helperView.setUint8(QZ++, ZZ / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(QZ++, ZZ / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(QZ++, ZZ >> 24);
          case 3:
            this.helperView.setUint8(QZ++, ZZ >> 16);
          case 2:
            this.helperView.setUint8(QZ++, ZZ >> 8);
          case 1:
            this.helperView.setUint8(QZ++, ZZ);
            break;
          default:
            throw new Error("Bad unsigned int size " + fZ)
        }
        this.writer.write(this.helper.subarray(0, QZ))
      }
      writeUnsignedBigInt(ZZ) {
        let fZ = 0;
        for (let QZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bQ(ZZ)) - 1; QZ >= 0; QZ--) this.helperView.setUint8(fZ++, Number(ZZ >> BigInt(8 * QZ) & 0xffn));
        this.writer.write(this.helper.subarray(0, fZ))
      }
      writeSignedInt(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AQ(ZZ);
        ZZ < 0 && (ZZ += 2 ** (8 * fZ)), this.writeUnsignedInt(ZZ, fZ)
      }
      writeVarInt(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ZZ => {
            if (ZZ < 127) return 1;
            if (ZZ < 16383) return 2;
            if (ZZ < 2097151) return 3;
            if (ZZ < 268435455) return 4;
            if (ZZ < 2 ** 35 - 1) return 5;
            if (ZZ < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ZZ)
          })(ZZ),
          QZ = 0;
        switch (fZ) {
          case 1:
            this.helperView.setUint8(QZ++, 128 | ZZ);
            break;
          case 2:
            this.helperView.setUint8(QZ++, 64 | ZZ >> 8), this.helperView.setUint8(QZ++, ZZ);
            break;
          case 3:
            this.helperView.setUint8(QZ++, 32 | ZZ >> 16), this.helperView.setUint8(QZ++, ZZ >> 8), this.helperView.setUint8(QZ++, ZZ);
            break;
          case 4:
            this.helperView.setUint8(QZ++, 16 | ZZ >> 24), this.helperView.setUint8(QZ++, ZZ >> 16), this.helperView.setUint8(QZ++, ZZ >> 8), this.helperView.setUint8(QZ++, ZZ);
            break;
          case 5:
            this.helperView.setUint8(QZ++, 8 | ZZ / 2 ** 32 & 7), this.helperView.setUint8(QZ++, ZZ >> 24), this.helperView.setUint8(QZ++, ZZ >> 16), this.helperView.setUint8(QZ++, ZZ >> 8), this.helperView.setUint8(QZ++, ZZ);
            break;
          case 6:
            this.helperView.setUint8(QZ++, 4 | ZZ / 2 ** 40 & 3), this.helperView.setUint8(QZ++, ZZ / 2 ** 32 | 0), this.helperView.setUint8(QZ++, ZZ >> 24), this.helperView.setUint8(QZ++, ZZ >> 16), this.helperView.setUint8(QZ++, ZZ >> 8), this.helperView.setUint8(QZ++, ZZ);
            break;
          default:
            throw new Error("Bad EBML varint size " + fZ)
        }
        this.writer.write(this.helper.subarray(0, QZ))
      }
      writeAsciiString(ZZ) {
        this.writer.write(new Uint8Array(ZZ.split("").map((ZZ => ZZ.charCodeAt(0)))))
      }
      writeEBML(ZZ) {
        if (null !== ZZ)
          if (ZZ instanceof Uint8Array) this.writer.write(ZZ);
          else if (Array.isArray(ZZ))
          for (const fZ of ZZ) this.writeEBML(fZ);
        else if (this.offsets.set(ZZ, this.writer.getPos()), this.writeUnsignedInt(ZZ.id), Array.isArray(ZZ.data)) {
          const fZ = this.writer.getPos(),
            QZ = -1 === ZZ.size ? 1 : ZZ.size ?? 4; - 1 === ZZ.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + QZ);
          const aZ = this.writer.getPos();
          if (this.dataOffsets.set(ZZ, aZ), this.writeEBML(ZZ.data), -1 !== ZZ.size) {
            const ZZ = this.writer.getPos() - aZ,
              sZ = this.writer.getPos();
            this.writer.seek(fZ), this.writeVarInt(ZZ, QZ), this.writer.seek(sZ)
          }
        } else if ("number" === typeof ZZ.data) {
          const fZ = ZZ.size ?? cQ(ZZ.data);
          this.writeVarInt(fZ), this.writeUnsignedInt(ZZ.data, fZ)
        } else if ("bigint" === typeof ZZ.data) {
          const fZ = ZZ.size ?? bQ(ZZ.data);
          this.writeVarInt(fZ), this.writeUnsignedBigInt(ZZ.data, fZ)
        } else if ("string" === typeof ZZ.data) this.writeVarInt(ZZ.data.length), this.writeAsciiString(ZZ.data);
        else if (ZZ.data instanceof Uint8Array) this.writeVarInt(ZZ.data.byteLength, ZZ.size), this.writer.write(ZZ.data);
        else if (ZZ.data instanceof zQ) this.writeVarInt(4), this.writeFloat32(ZZ.data.value);
        else if (ZZ.data instanceof hQ) this.writeVarInt(8), this.writeFloat64(ZZ.data.value);
        else if (ZZ.data instanceof oQ) {
          const fZ = ZZ.size ?? AQ(ZZ.data.value);
          this.writeVarInt(fZ), this.writeSignedInt(ZZ.data.value, fZ)
        } else if (ZZ.data instanceof nQ) {
          const fZ = yZ.td.encode(ZZ.data.value);
          this.writeVarInt(fZ.length), this.writer.write(fZ)
        } else(0, yZ.U)(ZZ.data)
      }
    }
    const SQ = {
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
    const LQ = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class eQ extends vZ {
      constructor(ZZ, fZ) {
        super(ZZ), this.trackDatas = [], this.allTracksKnown = (0, yZ.Oc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = fZ
      }
      async start() {
        const ZZ = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new WQ(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const fZ of this.output.tracks) fZ.isVideoTrack() && fZ.metadata.decoderConfig ? this.getVideoTrackData(fZ, fZ.metadata.primingPacket ?? null, {
          decoderConfig: fZ.metadata.decoderConfig
        }) : fZ.isAudioTrack() && fZ.metadata.decoderConfig && this.getAudioTrackData(fZ, fZ.metadata.primingPacket ?? null, {
          decoderConfig: fZ.metadata.decoderConfig
        });
        ZZ()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ZZ = {
          id: JQ.EBML,
          data: [{
            id: JQ.EBMLVersion,
            data: 1
          }, {
            id: JQ.EBMLReadVersion,
            data: 1
          }, {
            id: JQ.EBMLMaxIDLength,
            data: 4
          }, {
            id: JQ.EBMLMaxSizeLength,
            data: 8
          }, {
            id: JQ.DocType,
            data: this.format instanceof DQ ? "webm" : "matroska"
          }, {
            id: JQ.DocTypeVersion,
            data: 4
          }, {
            id: JQ.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ZZ), this.format._options.onEbmlHeader) {
          const {
            data: ZZ,
            start: fZ
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ZZ, fZ)
        }
      }
      maybeCreateSeekHead(ZZ) {
        if (this.format._options.appendOnly) return;
        const fZ = new Uint8Array([28, 83, 187, 107]),
          QZ = new Uint8Array([21, 73, 169, 102]),
          aZ = new Uint8Array([22, 84, 174, 107]),
          sZ = new Uint8Array([25, 65, 164, 105]),
          GZ = new Uint8Array([18, 84, 195, 103]),
          pZ = {
            id: JQ.SeekHead,
            data: [{
              id: JQ.Seek,
              data: [{
                id: JQ.SeekID,
                data: QZ
              }, {
                id: JQ.SeekPosition,
                size: 5,
                data: ZZ ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: JQ.Seek,
              data: [{
                id: JQ.SeekID,
                data: aZ
              }, {
                id: JQ.SeekPosition,
                size: 5,
                data: ZZ ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: JQ.Seek,
              data: [{
                id: JQ.SeekID,
                data: sZ
              }, {
                id: JQ.SeekPosition,
                size: 5,
                data: ZZ ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: JQ.Seek,
              data: [{
                id: JQ.SeekID,
                data: GZ
              }, {
                id: JQ.SeekPosition,
                size: 5,
                data: ZZ ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: JQ.Seek,
              data: [{
                id: JQ.SeekID,
                data: fZ
              }, {
                id: JQ.SeekPosition,
                size: 5,
                data: ZZ ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = pZ
      }
      createSegmentInfo() {
        const ZZ = {
          id: JQ.Duration,
          data: new hQ(0)
        };
        this.segmentDuration = ZZ;
        const fZ = {
          id: JQ.Info,
          data: [{
            id: JQ.TimestampScale,
            data: 1e6
          }, {
            id: JQ.MuxingApp,
            data: hZ.c
          }, {
            id: JQ.WritingApp,
            data: hZ.c
          }, this.format._options.appendOnly ? null : ZZ]
        };
        this.segmentInfo = fZ
      }
      createTracks() {
        const ZZ = {
          id: JQ.Tracks,
          data: []
        };
        this.tracksElement = ZZ;
        for (const fZ of this.trackDatas) {
          let QZ = SQ[fZ.track.source._codec];
          (0, yZ.V)(QZ), "audio" === fZ.type && "dts" === fZ.track.source._codec && ("dtse" === fZ.info.decoderConfig.codec ? QZ = "A_DTS/EXPRESS" : "dtsl" === fZ.info.decoderConfig.codec && (QZ = "A_DTS/LOSSLESS"));
          let aZ = 0;
          if ("audio" === fZ.type && "opus" === fZ.track.source._codec) {
            aZ = 8e7;
            const ZZ = fZ.info.decoderConfig.description;
            if (ZZ) {
              const fZ = (0, yZ.yd)(ZZ),
                QZ = (0, uZ.ob)(fZ);
              aZ = Math.round(QZ.preSkip / sZ.j * 1e9)
            }
          }
          ZZ.data.push({
            id: JQ.TrackEntry,
            data: [{
              id: JQ.TrackNumber,
              data: fZ.track.id
            }, {
              id: JQ.TrackUID,
              data: fZ.track.id
            }, {
              id: JQ.TrackType,
              data: LQ[fZ.type]
            }, !1 === fZ.track.metadata.disposition?.default ? {
              id: JQ.FlagDefault,
              data: 0
            } : null, fZ.track.metadata.disposition?.forced ? {
              id: JQ.FlagForced,
              data: 1
            } : null, fZ.track.metadata.disposition?.hearingImpaired ? {
              id: JQ.FlagHearingImpaired,
              data: 1
            } : null, fZ.track.metadata.disposition?.visuallyImpaired ? {
              id: JQ.FlagVisualImpaired,
              data: 1
            } : null, fZ.track.metadata.disposition?.original ? {
              id: JQ.FlagOriginal,
              data: 1
            } : null, fZ.track.metadata.disposition?.commentary ? {
              id: JQ.FlagCommentary,
              data: 1
            } : null, {
              id: JQ.FlagLacing,
              data: 0
            }, {
              id: JQ.Language,
              data: fZ.track.metadata.languageCode ?? yZ.K
            }, {
              id: JQ.CodecID,
              data: QZ
            }, fZ.codecPrivate ? {
              id: JQ.CodecPrivate,
              data: (0, yZ.yd)(fZ.codecPrivate)
            } : null, aZ > 0 ? {
              id: JQ.SeekPreRoll,
              data: aZ
            } : null, void 0 !== fZ.track.metadata.name ? {
              id: JQ.Name,
              data: new nQ(fZ.track.metadata.name)
            } : null, "video" === fZ.type ? this.videoSpecificTrackInfo(fZ) : null, "audio" === fZ.type ? this.audioSpecificTrackInfo(fZ) : null, "subtitle" === fZ.type ? this.subtitleSpecificTrackInfo(fZ) : null]
          })
        }
      }
      videoSpecificTrackInfo(ZZ) {
        const {
          frameRate: fZ,
          transformationMatrix: QZ
        } = ZZ.track.metadata, aZ = [fZ ? {
          id: JQ.DefaultDuration,
          data: 1e9 / fZ
        } : null];
        let sZ, GZ, pZ;
        if (QZ) {
          sZ = (0, yZ.yb)(QZ);
          const ZZ = (0, yZ.Bc)((0, yZ.Xc)(-sZ), QZ);
          GZ = Math.sign(ZZ[0]), pZ = Math.sign(ZZ[4]), -1 === pZ && (pZ = 1, GZ = -GZ, sZ = (0, yZ.Fc)(sZ + 180))
        } else sZ = ZZ.track.metadata.rotation ?? 0, GZ = ZZ.track.metadata.flip ? -1 : 1, pZ = 1;
        const rZ = sZ ? (0, yZ.Fc)(-1 === GZ ? sZ : -sZ) : 0,
          NZ = Math.round(Math.acos(GZ) * yZ.x),
          gZ = Math.round(Math.acos(pZ) * yZ.x),
          IZ = !!ZZ.info.aspectRatio && ZZ.info.aspectRatio.num * ZZ.info.height !== ZZ.info.aspectRatio.den * ZZ.info.width,
          CZ = ZZ.info.decoderConfig.colorSpace,
          KZ = {
            id: JQ.Video,
            data: [{
              id: JQ.PixelWidth,
              data: ZZ.info.width
            }, {
              id: JQ.PixelHeight,
              data: ZZ.info.height
            }, IZ ? {
              id: JQ.DisplayWidth,
              data: ZZ.info.aspectRatio.num
            } : null, IZ ? {
              id: JQ.DisplayHeight,
              data: ZZ.info.aspectRatio.den
            } : null, IZ ? {
              id: JQ.DisplayUnit,
              data: 3
            } : null, ZZ.info.alphaMode ? {
              id: JQ.AlphaMode,
              data: 1
            } : null, (0, yZ.qb)(CZ) ? null : {
              id: JQ.Colour,
              data: [{
                id: JQ.MatrixCoefficients,
                data: null != CZ?.matrix ? yZ.u[CZ.matrix] : 2
              }, {
                id: JQ.TransferCharacteristics,
                data: null != CZ?.transfer ? yZ.C[CZ.transfer] : 2
              }, {
                id: JQ.Primaries,
                data: null != CZ?.primaries ? yZ.g[CZ.primaries] : 2
              }, {
                id: JQ.Range,
                data: null != CZ?.fullRange ? CZ.fullRange ? 2 : 1 : 0
              }]
            }, rZ || NZ || gZ ? {
              id: JQ.Projection,
              data: [{
                id: JQ.ProjectionType,
                data: 0
              }, NZ ? {
                id: JQ.ProjectionPoseYaw,
                data: new zQ(NZ)
              } : null, gZ ? {
                id: JQ.ProjectionPosePitch,
                data: new zQ(gZ)
              } : null, rZ ? {
                id: JQ.ProjectionPoseRoll,
                data: new zQ((rZ + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return aZ.push(KZ), aZ
      }
      audioSpecificTrackInfo(ZZ) {
        const fZ = sZ.n.includes(ZZ.track.source._codec) ? (0, sZ.O)(ZZ.track.source._codec) : null;
        return [{
          id: JQ.Audio,
          data: [{
            id: JQ.SamplingFrequency,
            data: new zQ(ZZ.info.sampleRate)
          }, {
            id: JQ.Channels,
            data: ZZ.info.numberOfChannels
          }, fZ ? {
            id: JQ.BitDepth,
            data: 8 * fZ.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ZZ) {
        return []
      }
      maybeCreateTags() {
        const ZZ = [],
          fZ = (fZ, QZ) => {
            ZZ.push({
              id: JQ.SimpleTag,
              data: [{
                id: JQ.TagName,
                data: new nQ(fZ)
              }, "string" === typeof QZ ? {
                id: JQ.TagString,
                data: new nQ(QZ)
              } : {
                id: JQ.TagBinary,
                data: QZ
              }]
            })
          },
          QZ = this.output._metadataTags,
          aZ = new Set;
        for (const {
            key: sZ,
            value: GZ
          }
          of(0, yZ.tc)(QZ)) switch (sZ) {
          case "title":
            fZ("TITLE", GZ), aZ.add("TITLE");
            break;
          case "description":
            fZ("DESCRIPTION", GZ), aZ.add("DESCRIPTION");
            break;
          case "artist":
            fZ("ARTIST", GZ), aZ.add("ARTIST");
            break;
          case "album":
            fZ("ALBUM", GZ), aZ.add("ALBUM");
            break;
          case "albumArtist":
            fZ("ALBUM_ARTIST", GZ), aZ.add("ALBUM_ARTIST");
            break;
          case "genre":
            fZ("GENRE", GZ), aZ.add("GENRE");
            break;
          case "beatsPerMinute":
            fZ("BPM", GZ.toString()), aZ.add("BPM");
            break;
          case "comment":
            fZ("COMMENT", GZ), aZ.add("COMMENT");
            break;
          case "lyrics":
            fZ("LYRICS", GZ), aZ.add("LYRICS");
            break;
          case "date":
            fZ("DATE", GZ.toISOString().slice(0, 10)), aZ.add("DATE");
            break;
          case "trackNumber":
            fZ("PART_NUMBER", void 0 !== QZ.tracksTotal ? `${GZ}/${QZ.tracksTotal}` : GZ.toString()), aZ.add("PART_NUMBER");
            break;
          case "discNumber":
            fZ("DISC", void 0 !== QZ.discsTotal ? `${GZ}/${QZ.discsTotal}` : GZ.toString()), aZ.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, yZ.U)(sZ)
        }
        if (QZ.raw)
          for (const sZ in QZ.raw) {
            const ZZ = QZ.raw[sZ];
            null == ZZ || aZ.has(sZ) || ("string" === typeof ZZ || ZZ instanceof Uint8Array) && fZ(sZ, ZZ)
          }
        0 !== ZZ.length && (this.tagsElement = {
          id: JQ.Tags,
          data: [{
            id: JQ.Tag,
            data: [{
              id: JQ.Targets,
              data: [{
                id: JQ.TargetTypeValue,
                data: 50
              }, {
                id: JQ.TargetType,
                data: "MOVIE"
              }]
            }, ...ZZ]
          }]
        })
      }
      maybeCreateAttachments() {
        const ZZ = this.output._metadataTags,
          fZ = [],
          QZ = new Set,
          aZ = ZZ.images ?? [];
        for (const sZ of aZ) {
          let ZZ, aZ = sZ.name;
          if (void 0 === aZ) {
            aZ = ("coverFront" === sZ.kind ? "cover" : "coverBack" === sZ.kind ? "back" : "image") + ((0, yZ.Kb)(sZ.mimeType) ?? "")
          }
          for (;;) {
            ZZ = 0n;
            for (let fZ = 0; fZ < 8; fZ++) ZZ <<= 8n, ZZ |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ZZ && !QZ.has(ZZ)) break
          }
          QZ.add(ZZ), fZ.push({
            id: JQ.AttachedFile,
            data: [void 0 !== sZ.description ? {
              id: JQ.FileDescription,
              data: new nQ(sZ.description)
            } : null, {
              id: JQ.FileName,
              data: new nQ(aZ)
            }, {
              id: JQ.FileMediaType,
              data: sZ.mimeType
            }, {
              id: JQ.FileData,
              data: sZ.data
            }, {
              id: JQ.FileUID,
              data: ZZ
            }]
          })
        }
        for (const [sZ, GZ] of Object.entries(ZZ.raw ?? {})) {
          if (!(GZ instanceof KZ.c)) continue;
          /^\d+$/.test(sZ) && (aZ.find((ZZ => ZZ.mimeType === GZ.mimeType && (0, yZ.Bd)(ZZ.data, GZ.data))) || fZ.push({
            id: JQ.AttachedFile,
            data: [void 0 !== GZ.description ? {
              id: JQ.FileDescription,
              data: new nQ(GZ.description)
            } : null, {
              id: JQ.FileName,
              data: new nQ(GZ.name ?? "")
            }, {
              id: JQ.FileMediaType,
              data: GZ.mimeType ?? ""
            }, {
              id: JQ.FileData,
              data: GZ.data
            }, {
              id: JQ.FileUID,
              data: BigInt(sZ)
            }]
          }))
        }
        0 !== fZ.length && (this.attachmentsElement = {
          id: JQ.Attachments,
          data: fZ
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ZZ = {
          id: JQ.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ZZ, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ZZ), this.format._options.onSegmentHeader) {
          const {
            data: ZZ,
            start: fZ
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ZZ, fZ)
        }
      }
      createCues() {
        this.cues = {
          id: JQ.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, yZ.V)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ZZ of this.output.tracks)
          if (!ZZ.source._closed && !this.trackDatas.some((fZ => fZ.track === ZZ))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ZZ = this.trackDatas.map((ZZ => {
          if ("video" === ZZ.type) return ZZ.info.decoderConfig.codec;
          if ("audio" === ZZ.type) return ZZ.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ZZ.track.source._codec]
        }));
        return (ZZ => {
          let fZ = (ZZ.hasVideo ? "video/" : ZZ.hasAudio ? "audio/" : "application/") + (ZZ.isWebM ? "webm" : "x-matroska");
          ZZ.codecStrings.length > 0 && (fZ += `; codecs="${[...new Set(ZZ.codecStrings.filter(Boolean))].join(", ")}"`);
          return fZ
        })({
          isWebM: this.format instanceof DQ,
          hasVideo: this.trackDatas.some((ZZ => "video" === ZZ.type)),
          hasAudio: this.trackDatas.some((ZZ => "audio" === ZZ.type)),
          codecStrings: ZZ
        })
      }
      getVideoTrackData(ZZ, fZ, QZ) {
        const aZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        if (aZ) return aZ;
        (0, sZ.U)(QZ, ZZ.source._codec), (0, yZ.V)(QZ), (0, yZ.V)(QZ.decoderConfig), (0, yZ.V)(void 0 !== QZ.decoderConfig.codedWidth), (0, yZ.V)(void 0 !== QZ.decoderConfig.codedHeight);
        const GZ = QZ.decoderConfig.displayAspectWidth,
          pZ = QZ.decoderConfig.displayAspectHeight,
          rZ = void 0 === GZ || void 0 === pZ ? null : (0, yZ.pd)({
            num: GZ,
            den: pZ
          }),
          NZ = {
            track: ZZ,
            type: "video",
            info: {
              width: QZ.decoderConfig.codedWidth,
              height: QZ.decoderConfig.codedHeight,
              aspectRatio: rZ,
              decoderConfig: QZ.decoderConfig,
              alphaMode: ZZ.metadata.canBeTransparent || (fZ ? !!fZ.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: QZ.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ZZ.source._codec ? NZ.codecPrivate = new Uint8Array((0, sZ.J)(NZ.info.decoderConfig.codec)) : "av1" === ZZ.source._codec ? NZ.codecPrivate = new Uint8Array((0, sZ.F)(NZ.info.decoderConfig.codec)) : "prores" === ZZ.source._codec && (NZ.codecPrivate = yZ.td.encode(QZ.decoderConfig.codec)), this.trackDatas.push(NZ), this.trackDatas.sort(((ZZ, fZ) => ZZ.track.id - fZ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), NZ
      }
      getAudioTrackData(ZZ, fZ, QZ) {
        const GZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        if (GZ) return GZ;
        (0, sZ.S)(QZ, ZZ.source._codec), (0, yZ.V)(QZ), (0, yZ.V)(QZ.decoderConfig);
        const pZ = {
          ...QZ.decoderConfig
        };
        let NZ = !1;
        if ("aac" === ZZ.source._codec && !pZ.description) {
          if (!fZ) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ZZ = IQ(rZ.tempFromBytes(fZ.data));
          if (!ZZ) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const QZ = aZ.h[ZZ.samplingFrequencyIndex],
            sZ = aZ.d[ZZ.channelConfiguration];
          if (void 0 === QZ || void 0 === sZ) throw new Error("Invalid ADTS frame header.");
          pZ.description = (0, aZ.j)({
            objectType: ZZ.objectType,
            outputSampleRate: QZ,
            outputNumberOfChannels: sZ
          }), NZ = !0
        }
        const gZ = {
          track: ZZ,
          type: "audio",
          info: {
            numberOfChannels: QZ.decoderConfig.numberOfChannels,
            sampleRate: QZ.decoderConfig.sampleRate,
            decoderConfig: pZ,
            requiresAdtsStripping: NZ
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: pZ.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(gZ), this.trackDatas.sort(((ZZ, fZ) => ZZ.track.id - fZ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), gZ
      }
      getSubtitleTrackData(ZZ, fZ) {
        const QZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        if (QZ) return QZ;
        (0, sZ.T)(fZ), (0, yZ.V)(fZ), (0, yZ.V)(fZ.config);
        const aZ = {
          track: ZZ,
          type: "subtitle",
          info: {
            config: fZ.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: yZ.td.encode(fZ.config.description),
          closed: !1
        };
        return this.trackDatas.push(aZ), this.trackDatas.sort(((ZZ, fZ) => ZZ.track.id - fZ.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), aZ
      }
      async addEncodedVideoPacket(ZZ, fZ, QZ) {
        const aZ = await this.mutex.acquire();
        try {
          const aZ = this.getVideoTrackData(ZZ, fZ, QZ);
          aZ.info.alphaMode ??= !!fZ.sideData.alpha;
          let sZ = fZ.data;
          if ("prores" === ZZ.source._codec) {
            if (sZ.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            sZ = sZ.subarray(8)
          }
          const GZ = "key" === fZ.type;
          this.validateTimestamp(aZ.track, fZ.timestamp, GZ);
          let pZ = fZ.timestamp,
            rZ = fZ.duration;
          void 0 !== ZZ.metadata.frameRate && (pZ = (0, yZ.$c)(pZ, ZZ.metadata.frameRate), rZ = (0, yZ.$c)(rZ, ZZ.metadata.frameRate));
          const NZ = aZ.info.alphaMode ? fZ.sideData.alpha ?? null : null,
            gZ = this.createInternalChunk(sZ, pZ, rZ, fZ.type, NZ);
          "vp9" === ZZ.source._codec && this.fixVP9ColorSpace(aZ, gZ), aZ.chunkQueue.push(gZ), await this.interleaveChunks()
        } finally {
          aZ()
        }
      }
      async addEncodedAudioPacket(ZZ, fZ, QZ) {
        const aZ = await this.mutex.acquire();
        try {
          const aZ = this.getAudioTrackData(ZZ, fZ, QZ);
          let sZ = fZ.data;
          if (aZ.info.requiresAdtsStripping) {
            const ZZ = IQ(rZ.tempFromBytes(sZ));
            if (!ZZ) throw new Error("Expected ADTS frame, didn't get one.");
            const fZ = null === ZZ.crcCheck ? 7 : 9;
            sZ = sZ.subarray(fZ)
          }
          const GZ = "key" === fZ.type;
          this.validateTimestamp(aZ.track, fZ.timestamp, GZ);
          const pZ = this.createInternalChunk(sZ, fZ.timestamp, fZ.duration, fZ.type);
          aZ.chunkQueue.push(pZ), await this.interleaveChunks()
        } finally {
          aZ()
        }
      }
      async addSubtitleCue(ZZ, fZ, QZ) {
        const aZ = await this.mutex.acquire();
        try {
          const aZ = this.getSubtitleTrackData(ZZ, QZ);
          this.validateTimestamp(aZ.track, fZ.timestamp, !0);
          let sZ = fZ.text;
          const GZ = Math.round(1e3 * fZ.timestamp);
          zZ.i.lastIndex = 0, sZ = sZ.replace(zZ.i, (ZZ => {
            const fZ = (0, zZ.j)(ZZ.slice(1, -1)) - GZ;
            return `<${(0,zZ.e)(fZ)}>`
          }));
          const pZ = yZ.td.encode(sZ),
            rZ = `${fZ.settings??""}\n${fZ.identifier??""}\n${fZ.notes??""}`,
            NZ = this.createInternalChunk(pZ, fZ.timestamp, fZ.duration, "key", rZ.trim() ? yZ.td.encode(rZ) : null);
          aZ.chunkQueue.push(NZ), await this.interleaveChunks()
        } finally {
          aZ()
        }
      }
      async interleaveChunks() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ZZ || this.allTracksAreKnown()) {
          ZZ: for (;;) {
            let fZ = null,
              QZ = 1 / 0;
            for (const sZ of this.trackDatas) {
              if (!ZZ && 0 === sZ.chunkQueue.length && !sZ.closed) break ZZ;
              sZ.chunkQueue.length > 0 && sZ.chunkQueue[0].timestamp < QZ && (fZ = sZ, QZ = sZ.chunkQueue[0].timestamp)
            }
            if (!fZ) break;
            const aZ = fZ.chunkQueue.shift();
            this.writeBlock(fZ, aZ)
          }
          ZZ || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ZZ, fZ) {
        if ("key" !== fZ.type) return;
        if (!ZZ.info.decoderConfig.colorSpace || !ZZ.info.decoderConfig.colorSpace.matrix) return;
        const QZ = new qZ.e(fZ.data);
        QZ.skipBits(2);
        const aZ = QZ.readBits(1),
          sZ = (QZ.readBits(1) << 1) + aZ;
        3 === sZ && QZ.skipBits(1);
        if (QZ.readBits(1)) return;
        if (0 !== QZ.readBits(1)) return;
        QZ.skipBits(2);
        if (4817730 !== QZ.readBits(24)) return;
        sZ >= 2 && QZ.skipBits(1);
        const GZ = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ZZ.info.decoderConfig.colorSpace.matrix];
        (0, yZ.Hd)(fZ.data, QZ.pos, QZ.pos + 3, GZ)
      }
      createInternalChunk(ZZ, fZ, QZ, aZ) {
        return {
          data: ZZ,
          type: aZ,
          timestamp: fZ,
          duration: QZ,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ZZ, fZ) {
        this.segment || this.createSegment();
        const QZ = Math.round(1e3 * fZ.timestamp),
          aZ = this.trackDatas.every((QZ => {
            if (ZZ === QZ) return "key" === fZ.type;
            const aZ = QZ.chunkQueue[0];
            return aZ ? "key" === aZ.type : QZ.closed
          }));
        let sZ = !1;
        if (this.currentCluster) {
          (0, yZ.V)(null !== this.currentClusterStartMsTimestamp), (0, yZ.V)(null !== this.currentClusterMaxMsTimestamp);
          const ZZ = QZ - this.currentClusterStartMsTimestamp;
          sZ = aZ && QZ > this.currentClusterMaxMsTimestamp && ZZ >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ZZ > 32767
        } else sZ = !0;
        sZ && this.createNewCluster(QZ);
        const GZ = QZ - this.currentClusterStartMsTimestamp;
        if (GZ < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ZZ = this.format instanceof DQ ? "WebM" : "Matroska";
            pZ.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ZZ}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const rZ = new Uint8Array(4),
          NZ = new DataView(rZ.buffer);
        NZ.setUint8(0, 128 | ZZ.track.id), NZ.setInt16(1, GZ, !1);
        const gZ = Math.round(1e3 * fZ.duration);
        if (!!fZ.additions || "subtitle" === ZZ.type) {
          const aZ = {
            id: JQ.BlockGroup,
            data: [{
              id: JQ.Block,
              data: [rZ, fZ.data]
            }, "delta" === fZ.type ? {
              id: JQ.ReferenceBlock,
              data: new oQ(ZZ.lastWrittenMsTimestamp - QZ)
            } : null, fZ.additions ? {
              id: JQ.BlockAdditions,
              data: [{
                id: JQ.BlockMore,
                data: [{
                  id: JQ.BlockAddID,
                  data: 1
                }, {
                  id: JQ.BlockAdditional,
                  data: fZ.additions
                }]
              }]
            } : null, gZ > 0 ? {
              id: JQ.BlockDuration,
              data: gZ
            } : null]
          };
          this.ebmlWriter.writeEBML(aZ)
        } else {
          NZ.setUint8(3, Number("key" === fZ.type) << 7);
          const ZZ = {
            id: JQ.SimpleBlock,
            data: [rZ, fZ.data]
          };
          this.ebmlWriter.writeEBML(ZZ)
        }
        this.startTimestamp = Math.min(this.startTimestamp, QZ), this.endTimestamp = Math.max(this.endTimestamp, QZ + gZ), ZZ.lastWrittenMsTimestamp = QZ, this.trackDatasInCurrentCluster.has(ZZ) || this.trackDatasInCurrentCluster.set(ZZ, {
          firstMsTimestamp: QZ
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, QZ)
      }
      createNewCluster(ZZ) {
        ZZ = Math.max(0, ZZ), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: JQ.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: JQ.Timestamp,
            data: ZZ
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ZZ, this.currentClusterMaxMsTimestamp = ZZ, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, yZ.V)(this.currentCluster), !this.format._options.appendOnly) {
          const ZZ = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            fZ = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ZZ, 5), this.writer.seek(fZ)
        }
        if (this.format._options.onCluster) {
          (0, yZ.V)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ZZ,
            start: fZ
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ZZ, fZ, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ZZ = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          fZ = new Map;
        for (const [aZ, {
            firstMsTimestamp: sZ
          }] of this.trackDatasInCurrentCluster) fZ.has(sZ) || fZ.set(sZ, []), fZ.get(sZ).push(aZ);
        const QZ = [...fZ.entries()].sort(((ZZ, fZ) => ZZ[0] - fZ[0]));
        for (const [aZ, sZ] of QZ)(0, yZ.V)(this.cues), this.cues.data.push({
          id: JQ.CuePoint,
          data: [{
            id: JQ.CueTime,
            data: Math.max(0, aZ)
          }, ...sZ.map((fZ => ({
            id: JQ.CueTrackPositions,
            data: [{
              id: JQ.CueTrack,
              data: fZ.track.id
            }, {
              id: JQ.CueClusterPosition,
              data: ZZ
            }]
          })))]
        })
      }
      async onTrackClose(ZZ) {
        const fZ = await this.mutex.acquire(),
          QZ = this.trackDatas.find((fZ => fZ.track === ZZ));
        QZ && (QZ.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), fZ()
      }
      async finalize() {
        const ZZ = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const fZ of this.trackDatas) fZ.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, yZ.V)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ZZ = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ZZ, 6);
          const fZ = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new hQ(fZ), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, yZ.V)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ZZ()
      }
    }
    const MQ = new Uint32Array(256);
    for (let YQ = 0; YQ < 256; YQ++) {
      let ZZ = YQ << 24;
      for (let fZ = 0; fZ < 8; fZ++) ZZ = 2147483648 & ZZ ? ZZ << 1 ^ 79764919 : ZZ << 1;
      MQ[YQ] = ZZ >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const XQ = new Uint32Array(256);
    for (let YQ = 0; YQ < 256; YQ++) {
      let ZZ = YQ << 24;
      for (let fZ = 0; fZ < 8; fZ++) ZZ = 2147483648 & ZZ ? ZZ << 1 ^ 79764919 : ZZ << 1;
      XQ[YQ] = ZZ >>> 0 & 4294967295
    }
    const dQ = ZZ => {
        let fZ = 4294967295;
        for (let QZ = 0; QZ < ZZ.length; QZ++) {
          const aZ = ZZ[QZ];
          fZ = (fZ << 8 ^ XQ[fZ >>> 24 ^ aZ]) >>> 0
        }
        return fZ
      },
      EQ = new Uint8Array(16);
    {
      const ZZ = (0, yZ.xd)(EQ);
      EQ[0] = 0, ZZ.setUint16(1, 45069, !1), ZZ.setUint16(3, 1, !1), EQ[5] = 193, EQ[6] = 0, EQ[7] = 0, ZZ.setUint16(8, 1, !1), ZZ.setUint16(10, 61440, !1), ZZ.setUint32(12, dQ(EQ.subarray(0, 12)), !1)
    }
    var tQ;
    QZ(43494);
    ! function(ZZ) {
      ZZ[ZZ.PCM = 1] = "PCM", ZZ[ZZ.IEEE_FLOAT = 3] = "IEEE_FLOAT", ZZ[ZZ.ALAW = 6] = "ALAW", ZZ[ZZ.MULAW = 7] = "MULAW", ZZ[ZZ.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(tQ || (tQ = {}));
    QZ(43502), QZ(43513), QZ(43412);
    class iQ {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ZZ => sZ.v.includes(ZZ)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ZZ => sZ.e.includes(ZZ)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ZZ => sZ.r.includes(ZZ)))
      }
      _codecUnsupportedHint(ZZ) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class HQ extends iQ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("options must be an object.");
        if (void 0 !== ZZ.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ZZ.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ZZ.minimumFragmentDuration && (!(0, yZ.gc)(ZZ.minimumFragmentDuration) || ZZ.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ZZ.onFtyp && "function" !== typeof ZZ.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ZZ.onMoov && "function" !== typeof ZZ.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ZZ.onMdat && "function" !== typeof ZZ.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ZZ.onMoof && "function" !== typeof ZZ.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ZZ.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ZZ.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ZZ
      }
      getSupportedTrackCounts() {
        const ZZ = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ZZ
          },
          audio: {
            min: 0,
            max: ZZ
          },
          subtitle: {
            min: 0,
            max: ZZ
          },
          total: {
            min: 0,
            max: ZZ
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
      _createMuxer(ZZ) {
        return new qQ(ZZ, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class PQ extends HQ {
      constructor(ZZ) {
        super(ZZ)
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
        return [...sZ.v, ...sZ.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sZ.r]
      }
      _codecUnsupportedHint(ZZ) {
        return (new kQ).getSupportedCodecs().includes(ZZ) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class UQ extends HQ {
      constructor(ZZ) {
        super(ZZ)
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
        return [...sZ.v, ...sZ.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...sZ.r]
      }
    }
    class kQ extends HQ {
      constructor(ZZ) {
        super(ZZ)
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
        return [...sZ.v, ...sZ.e]
      }
      _codecUnsupportedHint(ZZ) {
        return (new PQ).getSupportedCodecs().includes(ZZ) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class VQ extends iQ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("options must be an object.");
        if (void 0 !== ZZ.appendOnly && "boolean" !== typeof ZZ.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ZZ.minimumClusterDuration && (!(0, yZ.gc)(ZZ.minimumClusterDuration) || ZZ.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ZZ.onEbmlHeader && "function" !== typeof ZZ.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ZZ.onSegmentHeader && "function" !== typeof ZZ.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ZZ.onCluster && "function" !== typeof ZZ.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ZZ
      }
      _createMuxer(ZZ) {
        return new eQ(ZZ, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ZZ = 127;
        return {
          video: {
            min: 0,
            max: ZZ
          },
          audio: {
            min: 0,
            max: ZZ
          },
          subtitle: {
            min: 0,
            max: ZZ
          },
          total: {
            min: 0,
            max: ZZ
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
        return [...sZ.v, ...sZ.i, ...sZ.n.filter((ZZ => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ZZ))), ...sZ.r]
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
    class DQ extends VQ {
      constructor(ZZ) {
        super(ZZ)
      }
      getSupportedCodecs() {
        return [...sZ.v.filter((ZZ => ["vp8", "vp9", "av1"].includes(ZZ))), ...sZ.e.filter((ZZ => ["opus", "vorbis"].includes(ZZ))), ...sZ.r]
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
      _codecUnsupportedHint(ZZ) {
        return (new VQ).getSupportedCodecs().includes(ZZ) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43412: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => oZ
    });
    var aZ = QZ(43415),
      sZ = QZ(43423),
      GZ = QZ(43432),
      pZ = QZ(43513),
      yZ = QZ(43480),
      rZ = QZ(43474),
      NZ = QZ(43464),
      gZ = QZ(43494),
      IZ = QZ(43452);
    const CZ = ["video", "audio", "subtitle"];
    class KZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.id = ZZ, this.output = fZ, this.type = QZ, this.source = aZ, this.metadata = sZ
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
      canBePairedWith(ZZ) {
        if (!(ZZ instanceof KZ)) throw new TypeError("other must be an OutputTrack.");
        if (this === ZZ) return !1;
        const fZ = (0, aZ.ud)(this.metadata.group),
          QZ = (0, aZ.ud)(ZZ.metadata.group);
        for (const aZ of fZ) {
          if (this.type !== ZZ.type && QZ.some((ZZ => aZ === ZZ))) return !0;
          if (QZ.some((ZZ => aZ._pairedGroups.has(ZZ)))) return !0
        }
        return !1
      }
    }
    class vZ extends KZ {
      constructor(ZZ, fZ, QZ, aZ) {
        super(ZZ, fZ, "video", QZ, aZ)
      }
    }
    class uZ extends KZ {
      constructor(ZZ, fZ, QZ, aZ) {
        super(ZZ, fZ, "audio", QZ, aZ)
      }
    }
    class qZ extends KZ {
      constructor(ZZ, fZ, QZ, aZ) {
        super(ZZ, fZ, "subtitle", QZ, aZ)
      }
    }
    class zZ {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ZZ) {
        if (!(ZZ instanceof zZ)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ZZ) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ZZ), ZZ._pairedGroups.add(this)
      }
    }
    const hZ = ZZ => {
      if (!ZZ || "object" !== typeof ZZ) throw new TypeError("metadata must be an object.");
      if (void 0 !== ZZ.languageCode && !(0, aZ._b)(ZZ.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ZZ.name && "string" !== typeof ZZ.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ZZ.disposition && (0, sZ.l)(ZZ.disposition), void 0 !== ZZ.maximumPacketCount && (!Number.isInteger(ZZ.maximumPacketCount) || ZZ.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ZZ.bitrate && (!Number.isFinite(ZZ.bitrate) || ZZ.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ZZ.averageBitrate && (!Number.isFinite(ZZ.averageBitrate) || ZZ.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ZZ.group && !(ZZ.group instanceof zZ) && (!Array.isArray(ZZ.group) || ZZ.group.some((ZZ => !(ZZ instanceof zZ))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class oZ extends aZ.n {
      get target() {
        const ZZ = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ZZ);
        const fZ = this._getRootTarget();
        if ((0, aZ.mc)(fZ)) throw new TypeError(ZZ);
        return fZ
      }
      constructor(ZZ) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new zZ, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new aZ.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ZZ || "object" !== typeof ZZ) throw new TypeError("options must be an object.");
        if (!(ZZ.format instanceof GZ.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ZZ.target instanceof yZ.k || ZZ.target instanceof yZ.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ZZ.target instanceof yZ.k && this._rememberTarget(ZZ.target), void 0 !== ZZ.initTarget && !(ZZ.initTarget instanceof yZ.k) && "function" !== typeof ZZ.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ZZ.onFinalize && "function" !== typeof ZZ.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ZZ.format, this._target = ZZ.target, this._onFinalize = ZZ.onFinalize ?? null, this._initTarget = ZZ.initTarget ?? null, this._initTarget instanceof yZ.k && this._rememberTarget(this._initTarget), this._muxer = ZZ.format._createMuxer(this)
      }
      _getTargetValidated(ZZ) {
        (0, aZ.V)(this._target instanceof yZ.h);
        const fZ = this._target.getTarget(ZZ),
          QZ = ZZ => {
            if (!(ZZ instanceof yZ.k)) throw new TypeError("getTarget must return a Target.");
            return ZZ
          };
        return (0, aZ.mc)(fZ) ? fZ.then(QZ) : QZ(fZ)
      }
      async _getTarget(ZZ) {
        (0, aZ.V)(this._target instanceof yZ.h);
        const fZ = await this._getTargetValidated(ZZ);
        return this._emit("target", {
          target: fZ,
          request: ZZ,
          isRoot: ZZ.isRoot
        }), "canceled" === this.state ? await fZ._close() : this._rememberTarget(fZ), fZ
      }
      _rememberTarget(ZZ) {
        this._unfinalizedTargets.add(ZZ), ZZ.on("finalized", (() => this._unfinalizedTargets.delete(ZZ)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, aZ.V)(null !== this._initTarget), this._initTarget instanceof yZ.k) return this._initTarget;
        const ZZ = await this._initTarget();
        return "canceled" === this.state ? await ZZ._close() : this._rememberTarget(ZZ), ZZ
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof yZ.k) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const ZZ = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          fZ = this._getTargetValidated(ZZ),
          QZ = fZ => ("canceled" === this.state ? fZ._close() : this._rememberTarget(fZ), this._emit("target", {
            target: fZ,
            request: ZZ,
            isRoot: !0
          }), this._rootTarget = fZ, fZ);
        return (0, aZ.mc)(fZ) ? this._rootTargetPromise = fZ.then(QZ) : QZ(fZ)
      }
      _getRootWriter(ZZ) {
        return this._rootWriterPromise ??= (async () => {
          const fZ = await this._getRootTarget(),
            QZ = new rZ.e(fZ, "boolean" === typeof ZZ ? ZZ : ZZ(fZ));
          return QZ.start(), QZ
        })()
      }
      addVideoTrack(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ZZ instanceof pZ.p)) throw new TypeError("source must be a VideoSource.");
        if (hZ(fZ), void 0 !== fZ.rotation && ![0, 90, 180, 270].includes(fZ.rotation)) throw new TypeError(`Invalid video rotation: ${fZ.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== fZ.flip && "boolean" !== typeof fZ.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== fZ.transformationMatrix && (!Array.isArray(fZ.transformationMatrix) || 9 !== fZ.transformationMatrix.length || !fZ.transformationMatrix.every((ZZ => Number.isFinite(ZZ))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== fZ.frameRate && (!Number.isFinite(fZ.frameRate) || fZ.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${fZ.frameRate}. Must be a positive number.`);
        if (void 0 !== fZ.hasOnlyKeyPackets && "boolean" !== typeof fZ.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== fZ.canBeTransparent && "boolean" !== typeof fZ.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== fZ.decoderConfig && (0, IZ.U)({
            decoderConfig: fZ.decoderConfig
          }, ZZ._codec), void 0 !== fZ.primingPacket) {
          if (!(fZ.primingPacket instanceof gZ.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === fZ.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const QZ = {
          ...fZ
        };
        return QZ.group ??= this.defaultTrackGroup, this._addTrack(new vZ(this.tracks.length + 1, this, ZZ, QZ))
      }
      addAudioTrack(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ZZ instanceof pZ.c)) throw new TypeError("source must be an AudioSource.");
        if (hZ(fZ), void 0 !== fZ.decoderConfig && (0, IZ.S)({
            decoderConfig: fZ.decoderConfig
          }, ZZ._codec), void 0 !== fZ.primingPacket) {
          if (!(fZ.primingPacket instanceof gZ.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === fZ.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const QZ = {
          ...fZ
        };
        return QZ.group ??= this.defaultTrackGroup, this._addTrack(new uZ(this.tracks.length + 1, this, ZZ, QZ))
      }
      addSubtitleTrack(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ZZ instanceof pZ.m)) throw new TypeError("source must be a SubtitleSource.");
        hZ(fZ);
        const QZ = {
          ...fZ
        };
        return QZ.group ??= this.defaultTrackGroup, this._addTrack(new qZ(this.tracks.length + 1, this, ZZ, QZ))
      }
      setMetadataTags(ZZ) {
        if ((0, sZ.i)(ZZ), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ZZ
      }
      _addTrack(ZZ) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ZZ.source._connectedTrack) throw new Error("Source is already used for a track.");
        const fZ = this.format.getSupportedTrackCounts(),
          QZ = this.tracks.reduce(((fZ, QZ) => fZ + (QZ.type === ZZ.type ? 1 : 0)), 0),
          aZ = fZ[ZZ.type].max;
        if (QZ === aZ) throw new Error(0 === aZ ? `${this.format._name} does not support ${ZZ.type} tracks.` : `${this.format._name} does not support more than ${aZ} ${ZZ.type} track` + (1 === aZ ? "" : "s") + ".");
        const sZ = fZ.total.max;
        if (this.tracks.length === sZ) throw new Error(`${this.format._name} does not support more than ${sZ} tracks` + (1 === sZ ? "" : "s") + " in total.");
        if (ZZ.isVideoTrack()) {
          const fZ = this.format.getSupportedVideoCodecs();
          if (0 === fZ.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ZZ.source._codec));
          if (!fZ.includes(ZZ.source._codec)) throw new Error(`Codec '${ZZ.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${fZ.map((ZZ=>`'${ZZ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ZZ.source._codec))
        } else if (ZZ.isAudioTrack()) {
          const fZ = this.format.getSupportedAudioCodecs();
          if (0 === fZ.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ZZ.source._codec));
          if (!fZ.includes(ZZ.source._codec)) throw new Error(`Codec '${ZZ.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${fZ.map((ZZ=>`'${ZZ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ZZ.source._codec))
        } else if (ZZ.isSubtitleTrack()) {
          const fZ = this.format.getSupportedSubtitleCodecs();
          if (0 === fZ.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ZZ.source._codec));
          if (!fZ.includes(ZZ.source._codec)) throw new Error(`Codec '${ZZ.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${fZ.map((ZZ=>`'${ZZ}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ZZ.source._codec))
        }
        return this.tracks.push(ZZ), ZZ.source._connectedTrack = ZZ, ZZ
      }
      hasEnoughTracks() {
        const ZZ = this.format.getSupportedTrackCounts();
        for (const QZ of CZ) {
          if (this.tracks.reduce(((ZZ, fZ) => ZZ + (fZ.type === QZ ? 1 : 0)), 0) < ZZ[QZ].min) return !1
        }
        const fZ = ZZ.total.min;
        return !(this.tracks.length < fZ)
      }
      async start() {
        const ZZ = this.format.getSupportedTrackCounts();
        for (const QZ of CZ) {
          const fZ = this.tracks.reduce(((ZZ, fZ) => ZZ + (fZ.type === QZ ? 1 : 0)), 0),
            aZ = ZZ[QZ].min;
          if (fZ < aZ) throw new Error(aZ === ZZ[QZ].max ? `${this.format._name} requires exactly ${aZ} ${QZ} track${1===aZ?"":"s"}.` : `${this.format._name} requires at least ${aZ} ${QZ} track${1===aZ?"":"s"}.`)
        }
        const fZ = ZZ.total.min;
        if (this.tracks.length < fZ) throw new Error(fZ === ZZ.total.max ? `${this.format._name} requires exactly ${fZ} track` + (1 === fZ ? "" : "s") + "." : `${this.format._name} requires at least ${fZ} track` + (1 === fZ ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (NZ.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ZZ = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ZZ = this.tracks.map((ZZ => ZZ.source._start()));
            await Promise.all(ZZ)
          } finally {
            (await ZZ)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ZZ = await this._mutex.acquire();
          try {
            const ZZ = this.tracks.map((ZZ => ZZ.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ZZ), await Promise.all([...this._unfinalizedTargets].map((ZZ => ZZ._close()))), this._unfinalizedTargets.clear()
          } finally {
            ZZ()
          }
        })() : void("finalized" === this.state && NZ.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (NZ.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ZZ = await this._mutex.acquire();
          try {
            const ZZ = this.tracks.map((ZZ => ZZ.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ZZ), await this._muxer.finalize(), this._rootWriterPromise) {
              const ZZ = await this._rootWriterPromise;
              ZZ.finalized || (await ZZ.flush(), await ZZ.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (fZ) {
            throw this.state = "canceled", fZ
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ZZ => ZZ._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ZZ()
          }
        })()
      }
    }
  },
  43494: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => sZ
    });
    var aZ = QZ(43415);
    const sZ = new Uint8Array(0);
    class GZ {
      constructor(ZZ, fZ, QZ, aZ) {
        let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          pZ = arguments.length > 5 ? arguments[5] : void 0,
          yZ = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ZZ, this.type = fZ, this.timestamp = QZ, this.duration = aZ, this.sequenceNumber = GZ, ZZ === sZ && void 0 === pZ) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === pZ && (pZ = ZZ.byteLength), !(ZZ instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== fZ && "delta" !== fZ) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(QZ)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(aZ) || aZ < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(GZ)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(pZ) || pZ < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== yZ && ("object" !== typeof yZ || !yZ)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== yZ?.alpha && !(yZ.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== yZ?.alphaByteLength && (!Number.isInteger(yZ.alphaByteLength) || yZ.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = pZ, this.sideData = yZ ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === sZ
      }
      get microsecondTimestamp() {
        return Math.trunc(aZ.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(aZ.y * this.duration)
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
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ZZ,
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
      static fromEncodedChunk(ZZ, fZ) {
        if (!(ZZ instanceof EncodedVideoChunk || ZZ instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const QZ = new Uint8Array(ZZ.byteLength);
        return ZZ.copyTo(QZ), new GZ(QZ, ZZ.type, ZZ.timestamp / 1e6, (ZZ.duration ?? 0) / 1e6, void 0, void 0, fZ)
      }
      clone(ZZ) {
        if (void 0 !== ZZ && ("object" !== typeof ZZ || null === ZZ)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ZZ?.data && !(ZZ.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ZZ?.type && "key" !== ZZ.type && "delta" !== ZZ.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ZZ?.timestamp && !Number.isFinite(ZZ.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ZZ?.duration && !Number.isFinite(ZZ.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ZZ?.sequenceNumber && !Number.isFinite(ZZ.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ZZ?.sideData && ("object" !== typeof ZZ.sideData || null === ZZ.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new GZ(ZZ?.data ?? this.data, ZZ?.type ?? this.type, ZZ?.timestamp ?? this.timestamp, ZZ?.duration ?? this.duration, ZZ?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ZZ?.sideData ?? this.sideData)
      }
    }
  },
  43509: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => dZ,
      g: () => KZ,
      j: () => VZ,
      k: () => UZ,
      o: () => JZ
    });
    var aZ = QZ(43415),
      sZ = QZ(43464),
      GZ = function(ZZ, fZ, QZ) {
        if (null !== fZ && void 0 !== fZ) {
          if ("object" !== typeof fZ && "function" !== typeof fZ) throw new TypeError("Object expected.");
          var aZ, sZ;
          if (QZ) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            aZ = fZ[Symbol.asyncDispose]
          }
          if (void 0 === aZ) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            aZ = fZ[Symbol.dispose], QZ && (sZ = aZ)
          }
          if ("function" !== typeof aZ) throw new TypeError("Object not disposable.");
          sZ && (aZ = function() {
            try {
              sZ.call(this)
            } catch (ZZ) {
              return Promise.reject(ZZ)
            }
          }), ZZ.stack.push({
            value: fZ,
            dispose: aZ,
            async: QZ
          })
        } else QZ && ZZ.stack.push({
          async: !0
        });
        return fZ
      },
      pZ = function(ZZ) {
        return function(fZ) {
          function QZ(QZ) {
            fZ.error = fZ.hasError ? new ZZ(QZ, fZ.error, "An error was suppressed during disposal.") : QZ, fZ.hasError = !0
          }
          var aZ, sZ = 0;
          return function ZZ() {
            for (; aZ = fZ.stack.pop();) try {
              if (!aZ.async && 1 === sZ) return sZ = 0, fZ.stack.push(aZ), Promise.resolve().then(ZZ);
              if (aZ.dispose) {
                var GZ = aZ.dispose.call(aZ.value);
                if (aZ.async) return sZ |= 2, Promise.resolve(GZ).then(ZZ, (function(fZ) {
                  return QZ(fZ), ZZ()
                }))
              } else sZ |= 1
            } catch (pZ) {
              QZ(pZ)
            }
            if (1 === sZ) return fZ.hasError ? Promise.reject(fZ.error) : Promise.resolve();
            if (fZ.hasError) throw fZ.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ZZ, fZ, QZ) {
        var aZ = new Error(QZ);
        return aZ.name = "SuppressedError", aZ.error = ZZ, aZ.suppressed = fZ, aZ
      });
    (0, aZ.Ic)();
    let yZ = -1 / 0,
      rZ = -1 / 0,
      NZ = null;
    "undefined" !== typeof FinalizationRegistry && (NZ = new FinalizationRegistry((ZZ => {
      const fZ = performance.now();
      "video" === ZZ.type ? (fZ - yZ >= 1e3 && (sZ.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), yZ = fZ), "undefined" !== typeof VideoFrame && ZZ.data instanceof VideoFrame && ZZ.data.close()) : (fZ - rZ >= 1e3 && (sZ.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), rZ = fZ), "undefined" !== typeof AudioData && ZZ.data instanceof AudioData && ZZ.data.close())
    })));
    class gZ {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const IZ = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      CZ = new Set(IZ);
    class KZ {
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
        return Math.trunc(aZ.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(aZ.y * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ZZ, fZ) {
        if (this._closed = !1, ZZ instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ZZ instanceof SharedArrayBuffer || ArrayBuffer.isView(ZZ)) {
          if (!fZ || "object" !== typeof fZ) throw new TypeError("init must be an object.");
          if (void 0 === fZ.format || !CZ.has(fZ.format)) throw new TypeError("init.format must be one of: " + IZ.join(", "));
          if (!Number.isInteger(fZ.codedWidth) || fZ.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(fZ.codedHeight) || fZ.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== fZ.rotation && ![0, 90, 180, 270].includes(fZ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== fZ.flip && "boolean" !== typeof fZ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(fZ.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== fZ.duration && (!Number.isFinite(fZ.duration) || fZ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== fZ.layout) {
            if (!Array.isArray(fZ.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ZZ of fZ.layout) {
              if (!ZZ || "object" !== typeof ZZ || Array.isArray(ZZ)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ZZ.offset) || ZZ.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ZZ.stride) || ZZ.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== fZ.visibleRect && (0, aZ.Ed)(fZ.visibleRect, "init.visibleRect"), void 0 !== fZ.displayWidth && (!Number.isInteger(fZ.displayWidth) || fZ.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== fZ.displayHeight && (!Number.isInteger(fZ.displayHeight) || fZ.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== fZ.displayWidth !== (void 0 !== fZ.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = fZ.format, this.rotation = fZ.rotation ?? 0, this.flip = fZ.flip ?? !1, this.timestamp = fZ.timestamp, this.duration = fZ.duration ?? 0;
          const QZ = fZ.layout ?? bZ(fZ.format, fZ.codedWidth, fZ.codedHeight);
          let sZ = fZ.colorSpace ?? null;
          null === sZ && (sZ = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: fZ.visibleRect?.left ?? 0,
            top: fZ.visibleRect?.top ?? 0,
            width: fZ.visibleRect?.width ?? fZ.codedWidth,
            height: fZ.visibleRect?.height ?? fZ.codedHeight
          }, void 0 !== fZ.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? fZ.displayWidth : fZ.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? fZ.displayHeight : fZ.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = fZ._doNotCopy ? (0, aZ.yd)(ZZ) : (0, aZ.yd)(ZZ).slice(), this._layout = QZ, this.colorSpace = new hZ(sZ)
        } else if ("undefined" !== typeof VideoFrame && ZZ instanceof VideoFrame) {
          if (void 0 !== fZ?.rotation && ![0, 90, 180, 270].includes(fZ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== fZ?.flip && "boolean" !== typeof fZ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== fZ?.timestamp && !Number.isFinite(fZ?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== fZ?.duration && (!Number.isFinite(fZ.duration) || fZ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== fZ?.visibleRect && (0, aZ.Ed)(fZ.visibleRect, "init.visibleRect"), this._data = ZZ, this._layout = null, this.format = ZZ.format, this.visibleRect = {
            left: ZZ.visibleRect?.x ?? 0,
            top: ZZ.visibleRect?.y ?? 0,
            width: ZZ.visibleRect?.width ?? ZZ.codedWidth,
            height: ZZ.visibleRect?.height ?? ZZ.codedHeight
          }, this.rotation = fZ?.rotation ?? 0, this.flip = fZ?.flip ?? !1, this.squarePixelWidth = ZZ.displayWidth, this.squarePixelHeight = ZZ.displayHeight, this.timestamp = fZ?.timestamp ?? ZZ.timestamp / 1e6, this.duration = fZ?.duration ?? (ZZ.duration ?? 0) / 1e6, this.colorSpace = new hZ(ZZ.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ZZ instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ZZ instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ZZ instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ZZ instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ZZ instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ZZ instanceof OffscreenCanvas) {
          if (!fZ || "object" !== typeof fZ) throw new TypeError("init must be an object.");
          if (void 0 !== fZ.rotation && ![0, 90, 180, 270].includes(fZ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== fZ.flip && "boolean" !== typeof fZ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(fZ.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== fZ.duration && (!Number.isFinite(fZ.duration) || fZ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== fZ.visibleRect && (0, aZ.Ed)(fZ.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new KZ(new VideoFrame(ZZ, {
            timestamp: Math.trunc(fZ.timestamp * aZ.y),
            duration: Math.trunc((fZ.duration ?? 0) * aZ.y) || void 0,
            visibleRect: fZ.visibleRect && {
              x: fZ.visibleRect.left,
              y: fZ.visibleRect.top,
              width: fZ.visibleRect.width,
              height: fZ.visibleRect.height
            }
          }), fZ);
          let QZ = 0,
            sZ = 0;
          if ("naturalWidth" in ZZ ? (QZ = ZZ.naturalWidth, sZ = ZZ.naturalHeight) : "videoWidth" in ZZ ? (QZ = ZZ.videoWidth, sZ = ZZ.videoHeight) : "width" in ZZ && (QZ = Number(ZZ.width), sZ = Number(ZZ.height)), !QZ || !sZ) throw new TypeError("Could not determine dimensions.");
          const GZ = fZ.visibleRect ?? {
              left: 0,
              top: 0,
              width: QZ,
              height: sZ
            },
            pZ = new OffscreenCanvas(GZ.width, GZ.height),
            yZ = pZ.getContext("2d", {
              alpha: (0, aZ.Wb)(),
              willReadFrequently: !0
            });
          if (!yZ) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          yZ.drawImage(ZZ, -GZ.left, -GZ.top), this._data = pZ, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: GZ.width,
            height: GZ.height
          }, this.squarePixelWidth = GZ.width, this.squarePixelHeight = GZ.height, this.rotation = fZ.rotation ?? 0, this.flip = fZ.flip ?? !1, this.timestamp = fZ.timestamp, this.duration = fZ.duration ?? 0, this.colorSpace = new hZ({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ZZ instanceof gZ)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!fZ || "object" !== typeof fZ) throw new TypeError("init must be an object.");
          if (void 0 !== fZ.rotation && ![0, 90, 180, 270].includes(fZ.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== fZ.flip && "boolean" !== typeof fZ.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(fZ.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== fZ.duration && (!Number.isFinite(fZ.duration) || fZ.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ZZ, ZZ._referenceCount++, this.format = ZZ.getFormat(), null !== this.format && !IZ.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ZZ.getCodedWidth(),
              height: ZZ.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ZZ.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ZZ.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = fZ.rotation ?? 0, this.flip = fZ.flip ?? !1, this.timestamp = fZ.timestamp, this.duration = fZ.duration ?? 0, this.colorSpace = ZZ.getColorSpace()
        }
        this.encodeOptions = fZ?.encodeOptions ?? {}, this.pixelAspectRatio = (0, aZ.pd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), NZ?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, aZ.V)(null !== this._data), this._data instanceof gZ ? new KZ(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : oZ(this._data) ? new KZ(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, aZ.V)(this._layout), new KZ(this._data, {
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
        })) : new KZ(this._data, {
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
        this._closed || (NZ?.unregister(this), this._data instanceof gZ ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : oZ(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (cZ(ZZ), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ZZ.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (oZ(this._data)) return this._data.allocationSize(ZZ);
        return WZ(this, ZZ).allocationSize
      }
      async copyTo(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, aZ.Nb)(ZZ)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (cZ(fZ), this._closed) throw new Error("VideoSample is closed.");
        if (null == (fZ.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, aZ.V)(null !== this._data), oZ(this._data)) return this._data.copyTo(ZZ, fZ);
        if (fZ.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(fZ.format)) {
          if (!(this._data instanceof gZ)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const QZ = this.toVideoFrame(),
              aZ = await QZ.copyTo(ZZ, fZ);
            return QZ.close(), aZ
          } {
            const QZ = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const aZ = GZ(QZ, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, fZ.colorSpace ?? "srgb"), !1);
              if (!(aZ instanceof KZ)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(aZ.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${aZ.format}' instead.`);
              return await aZ.copyTo(ZZ, fZ)
            } catch (CZ) {
              QZ.error = CZ, QZ.hasError = !0
            } finally {
              pZ(QZ)
            }
          }
        }
        const QZ = WZ(this, fZ);
        (0, aZ.V)(this.format);
        const sZ = (0, aZ.yd)(ZZ);
        if (sZ.byteLength < QZ.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${QZ.allocationSize}, Available: ${sZ.byteLength}`);
        const yZ = AZ(this.format);
        let rZ;
        if (this._data instanceof gZ) {
          let ZZ = this._data.getDataPlanes();
          if ((0, aZ.mc)(ZZ) && (ZZ = await ZZ), !Array.isArray(ZZ) || ZZ.some((ZZ => !(ZZ.data instanceof Uint8Array) || !Number.isInteger(ZZ.stride) || ZZ.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          rZ = ZZ
        } else if (this._data instanceof Uint8Array)(0, aZ.V)(this._layout), (0, aZ.V)(this._layout.length === yZ.length), rZ = this._layout.map(((ZZ, fZ) => {
          const QZ = Math.ceil(this.codedHeight / yZ[fZ].heightDivisor);
          return {
            data: this._data.subarray(ZZ.offset, ZZ.offset + ZZ.stride * QZ),
            stride: ZZ.stride
          }
        }));
        else {
          const ZZ = this._data.getContext("2d");
          (0, aZ.V)(ZZ);
          const fZ = ZZ.getImageData(0, 0, this.codedWidth, this.codedHeight);
          rZ = [{
            data: (0, aZ.yd)(fZ.data),
            stride: 4 * this.codedWidth
          }]
        }
        const NZ = [],
          IZ = yZ.length;
        for (let aZ = 0; aZ < IZ; aZ++) {
          const ZZ = QZ.computedLayouts[aZ],
            fZ = rZ[aZ].stride,
            GZ = rZ[aZ].data;
          let pZ = ZZ.sourceTop * fZ;
          pZ += ZZ.sourceLeftBytes;
          let yZ = ZZ.destinationOffset;
          const gZ = ZZ.sourceWidthBytes,
            IZ = {
              offset: yZ,
              stride: ZZ.destinationStride
            };
          for (let QZ = 0; QZ < ZZ.sourceHeight; QZ++) {
            if (pZ + gZ > GZ.byteLength) throw new Error("Source buffer OOB read.");
            if (yZ + gZ > sZ.byteLength) throw new Error("Destination buffer OOB write.");
            const QZ = GZ.subarray(pZ, pZ + gZ);
            sZ.set(QZ, yZ), pZ += fZ, yZ += ZZ.destinationStride
          }
          NZ.push(IZ)
        }
        if (void 0 !== fZ.format) {
          const ZZ = this.format.startsWith("RGB") !== fZ.format.startsWith("RGB"),
            aZ = this.format.includes("X") && fZ.format.includes("A");
          if (ZZ || aZ)
            for (let fZ = 0; fZ < QZ.allocationSize; fZ += 4) {
              if (ZZ) {
                const ZZ = sZ[fZ],
                  QZ = sZ[fZ + 2];
                sZ[fZ] = QZ, sZ[fZ + 2] = ZZ
              }
              aZ && (sZ[fZ + 3] = 255)
            }
        }
        return NZ
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, aZ.V)(null !== this._data), this._data instanceof gZ) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ZZ = this._data.getDataPlanes();
          if ((0, aZ.mc)(ZZ)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const fZ = ZZ.reduce(((ZZ, fZ) => ZZ + fZ.data.byteLength), 0),
            QZ = new Uint8Array(fZ);
          let sZ = 0;
          const GZ = [];
          for (const aZ of ZZ) QZ.set(aZ.data, sZ), GZ.push(sZ), sZ += aZ.data.byteLength;
          return new VideoFrame(QZ, {
            format: this.format,
            layout: ZZ.map(((ZZ, fZ) => ({
              offset: GZ[fZ],
              stride: ZZ.stride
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
        return oZ(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, aZ.V)(this._layout), new VideoFrame(this._data, {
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
      draw(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        let NZ = 0,
          gZ = 0,
          IZ = this.displayWidth,
          CZ = this.displayHeight,
          KZ = 0,
          vZ = 0,
          uZ = this.displayWidth,
          qZ = this.displayHeight;
        if (void 0 !== GZ ? (NZ = fZ, gZ = QZ, IZ = aZ, CZ = sZ, KZ = GZ, vZ = pZ, void 0 !== yZ ? (uZ = yZ, qZ = rZ) : (uZ = IZ, qZ = CZ)) : (KZ = fZ, vZ = QZ, void 0 !== aZ && (uZ = aZ, qZ = sZ)), !("undefined" !== typeof CanvasRenderingContext2D && ZZ instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ZZ instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(NZ)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(gZ)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(IZ) || IZ < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(CZ) || CZ < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(KZ)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(vZ)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(uZ) || uZ < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(qZ) || qZ < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: NZ,
          sy: gZ,
          sWidth: IZ,
          sHeight: CZ
        } = this._unmapSourceRegion(NZ, gZ, IZ, CZ, this.rotation, this.flip));
        const zZ = this.toCanvasImageSource();
        ZZ.save();
        const hZ = KZ + uZ / 2,
          oZ = vZ + qZ / 2;
        ZZ.translate(hZ, oZ), this.flip && ZZ.scale(-1, 1), ZZ.rotate(this.rotation * Math.PI / 180);
        const nZ = this.rotation % 180 === 0 ? 1 : uZ / qZ;
        ZZ.scale(1 / nZ, nZ), ZZ.drawImage(zZ, NZ, gZ, IZ, CZ, -uZ / 2, -qZ / 2, uZ, qZ), ZZ.restore()
      }
      drawWithFit(ZZ, fZ) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ZZ instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ZZ instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!fZ || "object" !== typeof fZ) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(fZ.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== fZ.rotation && ![0, 90, 180, 270].includes(fZ.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== fZ.flip && "boolean" !== typeof fZ.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== fZ.crop && JZ(fZ.crop, "options.");
        const QZ = ZZ.canvas.width,
          aZ = ZZ.canvas.height,
          sZ = fZ.rotation ?? this.rotation,
          GZ = fZ.flip ?? this.flip,
          [pZ, yZ] = sZ % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let rZ, NZ, gZ, IZ, CZ = fZ.crop;
        CZ && (CZ = nZ(CZ, pZ, yZ));
        const {
          sx: KZ,
          sy: vZ,
          sWidth: uZ,
          sHeight: qZ
        } = this._unmapSourceRegion(fZ.crop?.left ?? 0, fZ.crop?.top ?? 0, fZ.crop?.width ?? pZ, fZ.crop?.height ?? yZ, sZ, GZ);
        if ("fill" === fZ.fit) rZ = 0, NZ = 0, gZ = QZ, IZ = aZ;
        else {
          const [ZZ, sZ] = fZ.crop ? [fZ.crop.width, fZ.crop.height] : [pZ, yZ], GZ = "contain" === fZ.fit ? Math.min(QZ / ZZ, aZ / sZ) : Math.max(QZ / ZZ, aZ / sZ);
          gZ = ZZ * GZ, IZ = sZ * GZ, rZ = (QZ - gZ) / 2, NZ = (aZ - IZ) / 2
        }
        ZZ.save();
        const zZ = sZ % 180 === 0 ? 1 : gZ / IZ;
        ZZ.translate(QZ / 2, aZ / 2), GZ && ZZ.scale(-1, 1), ZZ.rotate(sZ * Math.PI / 180), ZZ.scale(1 / zZ, zZ), ZZ.translate(-QZ / 2, -aZ / 2), ZZ.drawImage(this.toCanvasImageSource(), KZ, vZ, uZ, qZ, rZ, NZ, gZ, IZ), ZZ.restore()
      }
      _unmapSourceRegion(ZZ, fZ, QZ, aZ, sZ, GZ) {
        if (GZ) {
          ZZ = (sZ % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ZZ - QZ
        }
        return 90 === sZ ? [ZZ, fZ, QZ, aZ] = [fZ, this.squarePixelHeight - ZZ - QZ, aZ, QZ] : 180 === sZ ? [ZZ, fZ] = [this.squarePixelWidth - ZZ - QZ, this.squarePixelHeight - fZ - aZ] : 270 === sZ && ([ZZ, fZ, QZ, aZ] = [this.squarePixelWidth - fZ - aZ, ZZ, aZ, QZ]), {
          sx: ZZ,
          sy: fZ,
          sWidth: QZ,
          sHeight: aZ
        }
      }
      _drawWithFitAndMipmapping(ZZ, fZ, QZ) {
        const aZ = ZZ.width,
          sZ = ZZ.height,
          [GZ, pZ] = QZ.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          yZ = QZ.crop ? QZ.crop.width : GZ,
          rZ = QZ.crop ? QZ.crop.height : pZ;
        let NZ = 0;
        2 * aZ < yZ && 2 * sZ < rZ && (NZ = Math.floor(Math.log2(Math.min(yZ / aZ, rZ / sZ))));
        const gZ = aZ * 2 ** NZ,
          IZ = sZ * 2 ** NZ,
          {
            canvas: CZ,
            context: KZ,
            isNew: vZ
          } = NZ > 0 ? zZ(gZ, IZ) : {
            canvas: ZZ,
            context: fZ,
            isNew: QZ.targetIsFresh
          };
        KZ.imageSmoothingQuality = "high", QZ.fillBlack ? (KZ.fillStyle = "black", KZ.fillRect(0, 0, gZ, IZ)) : vZ || KZ.clearRect(0, 0, gZ, IZ), this.drawWithFit(KZ, {
          fit: QZ.fit,
          rotation: QZ.rotation,
          flip: QZ.flip,
          crop: QZ.crop
        }), KZ.globalCompositeOperation = "copy";
        for (let uZ = NZ; uZ > 1; uZ--) {
          const ZZ = aZ * 2 ** uZ,
            fZ = sZ * 2 ** uZ;
          KZ.drawImage(CZ, 0, 0, ZZ, fZ, 0, 0, ZZ / 2, fZ / 2)
        }
        KZ.globalCompositeOperation = "source-over", NZ > 0 && (fZ.imageSmoothingQuality = "high", fZ.globalCompositeOperation = "copy", fZ.drawImage(CZ, 0, 0, 2 * aZ, 2 * sZ, 0, 0, aZ, sZ), fZ.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, aZ.V)(null !== this._data), this._data instanceof gZ || this._data instanceof Uint8Array) {
          const ZZ = this.toVideoFrame();
          return queueMicrotask((() => ZZ.close())), ZZ
        }
        return this._data
      }
      async transform(ZZ) {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("options must be an object.");
        if (void 0 !== ZZ.width && (!Number.isInteger(ZZ.width) || ZZ.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ZZ.height && (!Number.isInteger(ZZ.height) || ZZ.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ZZ.roundDimensionsTo && (!Number.isInteger(ZZ.roundDimensionsTo) || ZZ.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ZZ.fit && !["fill", "contain", "cover"].includes(ZZ.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ZZ.width && void 0 !== ZZ.height && void 0 === ZZ.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ZZ.rotate && ![0, 90, 180, 270].includes(ZZ.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ZZ.flip && "boolean" !== typeof ZZ.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ZZ.crop && JZ(ZZ.crop, "options."), void 0 !== ZZ.alpha && !["keep", "discard"].includes(ZZ.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: fZ,
          flip: QZ
        } = (0, aZ.tb)(this.rotation, this.flip, ZZ.rotate ?? 0, ZZ.flip ?? !1), [sZ, GZ] = fZ % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let pZ = ZZ.crop;
        pZ && (pZ = nZ(pZ, sZ, GZ));
        const yZ = pZ ? pZ.width : sZ,
          rZ = pZ ? pZ.height : GZ,
          NZ = yZ / rZ;
        let gZ, IZ;
        void 0 !== ZZ.width && void 0 === ZZ.height ? (gZ = ZZ.width, IZ = gZ / NZ) : void 0 === ZZ.width && void 0 !== ZZ.height ? (IZ = ZZ.height, gZ = IZ * NZ) : void 0 !== ZZ.width && void 0 !== ZZ.height ? (gZ = ZZ.width, IZ = ZZ.height) : (gZ = yZ, IZ = rZ), gZ = (0, aZ.cd)(gZ, ZZ.roundDimensionsTo ?? 1), IZ = (0, aZ.cd)(IZ, ZZ.roundDimensionsTo ?? 1);
        const CZ = {
          width: gZ,
          height: IZ,
          fit: ZZ.fit ?? "fill",
          rotation: fZ,
          flip: QZ,
          crop: pZ ?? {
            left: 0,
            top: 0,
            width: sZ,
            height: GZ
          },
          alpha: ZZ.alpha ?? "keep"
        };
        for (const KZ of vZ) {
          let ZZ = KZ(this, CZ);
          if ((0, aZ.mc)(ZZ) && (ZZ = await ZZ), null !== ZZ) return ZZ
        }
        const {
          canvas: uZ,
          context: qZ,
          isNew: hZ
        } = zZ(CZ.width, CZ.height);
        return this._drawWithFitAndMipmapping(uZ, qZ, {
          fit: CZ.fit,
          rotation: CZ.rotation,
          flip: CZ.flip,
          crop: CZ.crop,
          targetIsFresh: hZ,
          fillBlack: "discard" === CZ.alpha
        }), new KZ(uZ, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ZZ) {
        if (![0, 90, 180, 270].includes(ZZ)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ZZ
      }
      setFlip(ZZ) {
        if ("boolean" !== typeof ZZ) throw new TypeError("newFlip must be a boolean.");
        this.flip = ZZ
      }
      setTimestamp(ZZ) {
        if (!Number.isFinite(ZZ)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ZZ
      }
      setDuration(ZZ) {
        if (!Number.isFinite(ZZ) || ZZ < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ZZ
      }
      setEncodeOptions(ZZ) {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ZZ
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const vZ = [],
      uZ = [];
    let qZ = 0;
    const zZ = (ZZ, fZ) => {
      for (const aZ of uZ)
        if (aZ.canvas.width === ZZ && aZ.canvas.height === fZ) return aZ.age = qZ++, {
          canvas: aZ.canvas,
          context: aZ.context,
          isNew: !1
        };
      let QZ;
      if ("undefined" !== typeof OffscreenCanvas) QZ = new OffscreenCanvas(ZZ, fZ);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        QZ = document.createElement("canvas"), QZ.width = ZZ, QZ.height = fZ
      }
      const sZ = QZ.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!sZ) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return uZ.length >= 3 && uZ.splice((0, aZ.S)(uZ, (ZZ => ZZ.age)), 1), uZ.push({
        canvas: QZ,
        context: sZ,
        age: qZ++
      }), {
        canvas: QZ,
        context: sZ,
        isNew: !0
      }
    };
    class hZ {
      constructor(ZZ) {
        if (void 0 !== ZZ) {
          if (!ZZ || "object" !== typeof ZZ) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const fZ = Object.keys(aZ.g);
          if (null != ZZ.primaries && !fZ.includes(ZZ.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${fZ.join(", ")}.`);
          const QZ = Object.keys(aZ.C);
          if (null != ZZ.transfer && !QZ.includes(ZZ.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${QZ.join(", ")}.`);
          const sZ = Object.keys(aZ.u);
          if (null != ZZ.matrix && !sZ.includes(ZZ.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${sZ.join(", ")}.`);
          if (null != ZZ.fullRange && "boolean" !== typeof ZZ.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ZZ?.primaries ?? null, this.transfer = ZZ?.transfer ?? null, this.matrix = ZZ?.matrix ?? null, this.fullRange = ZZ?.fullRange ?? null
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
    const oZ = ZZ => "undefined" !== typeof VideoFrame && ZZ instanceof VideoFrame,
      nZ = (ZZ, fZ, QZ) => {
        const sZ = Math.min(ZZ.left, fZ),
          GZ = Math.min(ZZ.top, QZ),
          pZ = Math.min(ZZ.width, fZ - sZ),
          yZ = Math.min(ZZ.height, QZ - GZ);
        return (0, aZ.V)(pZ >= 0), (0, aZ.V)(yZ >= 0), {
          left: sZ,
          top: GZ,
          width: pZ,
          height: yZ
        }
      },
      JZ = (ZZ, fZ) => {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError(fZ + "crop, when provided, must be an object.");
        if (!Number.isInteger(ZZ.left) || ZZ.left < 0) throw new TypeError(fZ + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ZZ.top) || ZZ.top < 0) throw new TypeError(fZ + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ZZ.width) || ZZ.width < 0) throw new TypeError(fZ + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ZZ.height) || ZZ.height < 0) throw new TypeError(fZ + "crop.height must be a non-negative integer.")
      },
      cZ = ZZ => {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("options must be an object.");
        if (void 0 !== ZZ.colorSpace && !["display-p3", "srgb"].includes(ZZ.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ZZ.format && "string" !== typeof ZZ.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ZZ.layout) {
          if (!Array.isArray(ZZ.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const fZ of ZZ.layout) {
            if (!fZ || "object" !== typeof fZ) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(fZ.offset) || fZ.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(fZ.stride) || fZ.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ZZ.rect) {
          if (!ZZ.rect || "object" !== typeof ZZ.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ZZ.rect.x && (!Number.isInteger(ZZ.rect.x) || ZZ.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ZZ.rect.y && (!Number.isInteger(ZZ.rect.y) || ZZ.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ZZ.rect.width && (!Number.isInteger(ZZ.rect.width) || ZZ.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ZZ.rect.height && (!Number.isInteger(ZZ.rect.height) || ZZ.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      bZ = (ZZ, fZ, QZ) => {
        const aZ = AZ(ZZ),
          sZ = [];
        let GZ = 0;
        for (const pZ of aZ) {
          const ZZ = Math.ceil(fZ / pZ.widthDivisor),
            aZ = Math.ceil(QZ / pZ.heightDivisor),
            yZ = ZZ * pZ.sampleBytes,
            rZ = yZ * aZ;
          sZ.push({
            offset: GZ,
            stride: yZ
          }), GZ += rZ
        }
        return sZ
      },
      AZ = ZZ => {
        const fZ = (ZZ, fZ, QZ, aZ, sZ) => {
          const GZ = [{
            sampleBytes: ZZ,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: fZ,
            widthDivisor: QZ,
            heightDivisor: aZ
          }, {
            sampleBytes: fZ,
            widthDivisor: QZ,
            heightDivisor: aZ
          }];
          return sZ && GZ.push({
            sampleBytes: ZZ,
            widthDivisor: 1,
            heightDivisor: 1
          }), GZ
        };
        switch (ZZ) {
          case "I420":
            return fZ(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return fZ(2, 2, 2, 2, !1);
          case "I420A":
            return fZ(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return fZ(2, 2, 2, 2, !0);
          case "I422":
            return fZ(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return fZ(2, 2, 2, 1, !1);
          case "I422A":
            return fZ(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return fZ(2, 2, 2, 1, !0);
          case "I444":
            return fZ(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return fZ(2, 2, 1, 1, !1);
          case "I444A":
            return fZ(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return fZ(2, 2, 1, 1, !0);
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
            (0, aZ.U)(ZZ), (0, aZ.V)(!1)
        }
      },
      WZ = (ZZ, fZ) => {
        const QZ = {
            left: 0,
            top: 0,
            width: ZZ.codedWidth,
            height: ZZ.codedHeight
          },
          aZ = fZ.rect,
          sZ = SZ(QZ, aZ, ZZ.codedWidth, ZZ.codedHeight, ZZ.format),
          GZ = fZ.layout;
        let pZ;
        if (fZ.format && fZ.format !== ZZ.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(fZ.format)) throw new Error("NotSupportedError: Invalid destination format.");
          pZ = fZ.format
        } else pZ = ZZ.format;
        return eZ(sZ, pZ, GZ)
      },
      SZ = (ZZ, fZ, QZ, aZ, sZ) => {
        const GZ = {
          ...ZZ
        };
        if (void 0 !== fZ) {
          if (0 === fZ.width || 0 === fZ.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((fZ.x || 0) + (fZ.width || 0) > QZ) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((fZ.y || 0) + (fZ.height || 0) > aZ) throw new TypeError("visibleRect exceeds codedHeight.");
          GZ.x = fZ.x || 0, GZ.y = fZ.y || 0, GZ.width = fZ.width || 0, GZ.height = fZ.height || 0
        }
        if (!LZ(sZ, GZ)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return GZ
      },
      LZ = (ZZ, fZ) => {
        if (null === ZZ) return !0;
        const QZ = AZ(ZZ);
        for (let aZ = 0; aZ < QZ.length; aZ++) {
          const ZZ = QZ[aZ],
            sZ = ZZ.widthDivisor,
            GZ = ZZ.heightDivisor;
          if ((fZ.x || 0) % sZ !== 0) return !1;
          if ((fZ.y || 0) % GZ !== 0) return !1
        }
        return !0
      },
      eZ = (ZZ, fZ, QZ) => {
        const aZ = AZ(fZ),
          sZ = aZ.length;
        if (void 0 !== QZ && QZ.length !== sZ) throw new TypeError(`Layout must have ${sZ} planes.`);
        let GZ = 0;
        const pZ = [],
          yZ = [];
        for (let rZ = 0; rZ < sZ; rZ++) {
          const fZ = aZ[rZ],
            sZ = fZ.sampleBytes,
            NZ = fZ.widthDivisor,
            gZ = fZ.heightDivisor,
            IZ = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (IZ.sourceTop = Math.ceil(Math.trunc(ZZ.y || 0) / gZ), IZ.sourceHeight = Math.ceil(Math.trunc(ZZ.height || 0) / gZ), IZ.sourceLeftBytes = Math.floor(Math.trunc(ZZ.x || 0) / NZ) * sZ, IZ.sourceWidthBytes = Math.floor(Math.trunc(ZZ.width || 0) / NZ) * sZ, void 0 !== QZ) {
            const ZZ = QZ[rZ];
            if (ZZ.stride < IZ.sourceWidthBytes) throw new TypeError(`Stride for plane ${rZ} is too small.`);
            IZ.destinationOffset = ZZ.offset, IZ.destinationStride = ZZ.stride
          } else IZ.destinationOffset = GZ, IZ.destinationStride = IZ.sourceWidthBytes;
          const CZ = IZ.destinationStride * IZ.sourceHeight + IZ.destinationOffset;
          if (CZ > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          yZ.push(CZ), GZ = Math.max(GZ, CZ);
          for (let ZZ = 0; ZZ < rZ; ZZ++) {
            const fZ = pZ[ZZ];
            if (!(yZ[rZ] <= fZ.destinationOffset || yZ[ZZ] <= IZ.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          pZ.push(IZ)
        }
        return {
          allocationSize: GZ,
          computedLayouts: pZ
        }
      },
      MZ = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class XZ {
      constructor() {
        this._referenceCount = 0
      }
    }
    class dZ {
      get microsecondTimestamp() {
        return Math.trunc(aZ.y * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(aZ.y * this.duration)
      }
      constructor(ZZ) {
        if (this._closed = !1, PZ(ZZ)) {
          if (null === ZZ.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ZZ, this.format = ZZ.format, this.sampleRate = ZZ.sampleRate, this.numberOfFrames = ZZ.numberOfFrames, this.numberOfChannels = ZZ.numberOfChannels, this.timestamp = ZZ.timestamp / 1e6, this.duration = ZZ.numberOfFrames / ZZ.sampleRate
        } else if (ZZ instanceof XZ) {
          if (this._data = ZZ, ZZ._referenceCount++, this.format = ZZ.getFormat(), !MZ.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ZZ.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ZZ.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ZZ.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ZZ.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ZZ || "object" !== typeof ZZ) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!MZ.has(ZZ.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ZZ.sampleRate) || ZZ.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ZZ.numberOfChannels) || 0 === ZZ.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ZZ?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const fZ = ZZ.data.byteLength / (EZ(ZZ.format) * ZZ.numberOfChannels);
          if (!Number.isInteger(fZ)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let QZ;
          if (this.format = ZZ.format, this.sampleRate = ZZ.sampleRate, this.numberOfFrames = fZ, this.numberOfChannels = ZZ.numberOfChannels, this.timestamp = ZZ.timestamp, this.duration = fZ / ZZ.sampleRate, ZZ.data instanceof ArrayBuffer) QZ = new Uint8Array(ZZ.data);
          else {
            if (!ArrayBuffer.isView(ZZ.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            QZ = new Uint8Array(ZZ.data.buffer, ZZ.data.byteOffset, ZZ.data.byteLength)
          }
          const aZ = this.numberOfFrames * this.numberOfChannels * EZ(this.format);
          if (QZ.byteLength < aZ) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = QZ
        }
        NZ?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ZZ) {
        if (!ZZ || "object" !== typeof ZZ) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ZZ.planeIndex) || ZZ.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ZZ.format && !MZ.has(ZZ.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ZZ.frameOffset && (!Number.isInteger(ZZ.frameOffset) || ZZ.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ZZ.frameCount && (!Number.isInteger(ZZ.frameCount) || ZZ.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const fZ = ZZ.format ?? this.format,
          QZ = ZZ.frameOffset ?? 0;
        if (QZ >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const aZ = void 0 !== ZZ.frameCount ? ZZ.frameCount : this.numberOfFrames - QZ;
        if (aZ > this.numberOfFrames - QZ) throw new RangeError("frameCount out of range");
        const sZ = EZ(fZ),
          GZ = tZ(fZ);
        if (GZ && ZZ.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!GZ && 0 !== ZZ.planeIndex) throw new RangeError("planeIndex out of range");
        return (GZ ? aZ : aZ * this.numberOfChannels) * sZ
      }
      copyTo(ZZ, fZ) {
        if (!(0, aZ.Nb)(ZZ)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!fZ || "object" !== typeof fZ) throw new TypeError("options must be an object.");
        if (!Number.isInteger(fZ.planeIndex) || fZ.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== fZ.format && !MZ.has(fZ.format)) throw new TypeError("Invalid format.");
        if (void 0 !== fZ.frameOffset && (!Number.isInteger(fZ.frameOffset) || fZ.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== fZ.frameCount && (!Number.isInteger(fZ.frameCount) || fZ.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: QZ,
          frameCount: sZ,
          frameOffset: GZ
        } = fZ;
        let {
          planeIndex: pZ
        } = fZ, yZ = this.format;
        const rZ = QZ ?? this.format;
        if (!rZ) throw new Error("Destination format not determined");
        const NZ = this.numberOfFrames,
          gZ = this.numberOfChannels,
          IZ = GZ ?? 0;
        if (IZ >= NZ) throw new RangeError("frameOffset out of range");
        const CZ = void 0 !== sZ ? sZ : NZ - IZ;
        if (CZ > NZ - IZ) throw new RangeError("frameCount out of range");
        const KZ = EZ(rZ),
          vZ = tZ(rZ);
        if (vZ && pZ >= gZ) throw new RangeError("planeIndex out of range");
        if (!vZ && 0 !== pZ) throw new RangeError("planeIndex out of range");
        const uZ = (vZ ? CZ : CZ * gZ) * KZ;
        if (ZZ.byteLength < uZ) throw new RangeError("Destination buffer is too small");
        const qZ = (0, aZ.xd)(ZZ),
          zZ = HZ(rZ);
        if (PZ(this._data)) {
          if ((0, aZ.pc)() && gZ > 2 && rZ !== yZ) return void kZ(this._data, qZ, yZ, rZ, gZ, pZ, IZ, CZ);
          try {
            return void this._data.copyTo(ZZ, {
              planeIndex: pZ,
              frameOffset: IZ,
              frameCount: CZ,
              format: rZ
            })
          } catch (bZ) {
            if ("f32-planar" === rZ) throw bZ;
            yZ = "f32-planar"
          }
        }
        const hZ = iZ(yZ),
          oZ = EZ(yZ),
          nZ = tZ(yZ);
        let JZ;
        if (this._data instanceof XZ) {
          const ZZ = ZZ => {
            const fZ = this._data.getDataPlane(ZZ);
            if (!(fZ instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const QZ = NZ * oZ * (nZ ? 1 : gZ);
            if (fZ.byteLength !== QZ) throw new TypeError(`Data plane ${ZZ} has invalid size. Expected exactly ${QZ} bytes, got ${fZ.byteLength} bytes.`);
            return fZ
          };
          if (nZ)
            if (vZ) JZ = ZZ(pZ), pZ = 0;
            else {
              JZ = new Uint8Array(NZ * oZ * gZ);
              for (let fZ = 0; fZ < gZ; fZ++) {
                const QZ = ZZ(fZ);
                JZ.set(QZ, fZ * NZ * oZ)
              }
            }
          else JZ = ZZ(0)
        } else if (this._data instanceof Uint8Array) JZ = this._data;
        else if ((0, aZ.V)("f32-planar" === yZ), vZ) JZ = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: pZ
        })), this._data.copyTo(JZ, {
          format: "f32-planar",
          planeIndex: pZ
        }), pZ = 0;
        else {
          JZ = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * gZ);
          for (let ZZ = 0; ZZ < gZ; ZZ++) this._data.copyTo(JZ.subarray(ZZ * NZ * oZ, (ZZ + 1) * NZ * oZ), {
            format: "f32-planar",
            planeIndex: ZZ
          })
        }
        const cZ = (0, aZ.xd)(JZ);
        for (let aZ = 0; aZ < CZ; aZ++)
          if (vZ) {
            let ZZ;
            ZZ = nZ ? (pZ * NZ + (aZ + IZ)) * oZ : ((aZ + IZ) * gZ + pZ) * oZ;
            zZ(qZ, aZ * KZ, hZ(cZ, ZZ))
          } else
            for (let ZZ = 0; ZZ < gZ; ZZ++) {
              let fZ;
              fZ = nZ ? (ZZ * NZ + (aZ + IZ)) * oZ : ((aZ + IZ) * gZ + ZZ) * oZ;
              zZ(qZ, (aZ * gZ + ZZ) * KZ, hZ(cZ, fZ))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof XZ) {
          const ZZ = new dZ(this._data);
          return ZZ.setTimestamp(this.timestamp), ZZ
        }
        if (PZ(this._data)) {
          const ZZ = new dZ(this._data.clone());
          return ZZ.setTimestamp(this.timestamp), ZZ
        }
        return new dZ({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ZZ) || ZZ < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(fZ) || fZ < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ZZ > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (fZ > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (fZ < ZZ) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const QZ = fZ - ZZ,
          aZ = EZ(this.format);
        let sZ;
        if (tZ(this.format)) {
          const fZ = QZ * aZ;
          if (sZ = new Uint8Array(fZ * this.numberOfChannels), QZ > 0)
            for (let aZ = 0; aZ < this.numberOfChannels; aZ++) this.copyTo(sZ.subarray(aZ * fZ, (aZ + 1) * fZ), {
              planeIndex: aZ,
              format: this.format,
              frameOffset: ZZ,
              frameCount: QZ
            })
        } else sZ = new Uint8Array(QZ * this.numberOfChannels * aZ), QZ > 0 && this.copyTo(sZ, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ZZ,
          frameCount: QZ
        });
        return new dZ({
          data: sZ,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ZZ / this.sampleRate
        })
      }
      close() {
        this._closed || (NZ?.unregister(this), this._data instanceof XZ ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : PZ(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof XZ ? this._createAudioDataFromData() : PZ(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (tZ(this.format)) {
          const ZZ = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            fZ = new ArrayBuffer(ZZ * this.numberOfChannels);
          for (let QZ = 0; QZ < this.numberOfChannels; QZ++) this.copyTo(new Uint8Array(fZ, QZ * ZZ, ZZ), {
            planeIndex: QZ,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: fZ
          })
        } {
          const ZZ = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ZZ, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ZZ
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ZZ = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          fZ = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let QZ = 0; QZ < this.numberOfChannels; QZ++) this.copyTo(fZ, {
          planeIndex: QZ,
          format: "f32-planar"
        }), ZZ.copyToChannel(fZ, QZ);
        return ZZ
      }
      setTimestamp(ZZ) {
        if (!Number.isFinite(ZZ)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ZZ
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ZZ, fZ) {
        if (!(ZZ instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const QZ = ZZ.numberOfChannels,
          aZ = ZZ.sampleRate,
          sZ = ZZ.length,
          GZ = Math.floor(24e4 / QZ);
        let pZ = 0,
          yZ = sZ;
        for (; yZ > 0;) {
          const sZ = Math.min(GZ, yZ),
            rZ = new Float32Array(QZ * sZ);
          for (let fZ = 0; fZ < QZ; fZ++) ZZ.copyFromChannel(rZ.subarray(fZ * sZ, (fZ + 1) * sZ), fZ, pZ);
          yield new dZ({
            format: "f32-planar",
            sampleRate: aZ,
            numberOfFrames: sZ,
            numberOfChannels: QZ,
            timestamp: fZ + pZ / aZ,
            data: rZ
          }), pZ += sZ, yZ -= sZ
        }
      }
      static fromAudioBuffer(ZZ, fZ) {
        if (!(ZZ instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const QZ = ZZ.numberOfChannels,
          aZ = ZZ.sampleRate,
          sZ = ZZ.length,
          GZ = Math.floor(24e4 / QZ);
        let pZ = 0,
          yZ = sZ;
        const rZ = [];
        for (; yZ > 0;) {
          const sZ = Math.min(GZ, yZ),
            NZ = new Float32Array(QZ * sZ);
          for (let fZ = 0; fZ < QZ; fZ++) ZZ.copyFromChannel(NZ.subarray(fZ * sZ, (fZ + 1) * sZ), fZ, pZ);
          const gZ = new dZ({
            format: "f32-planar",
            sampleRate: aZ,
            numberOfFrames: sZ,
            numberOfChannels: QZ,
            timestamp: fZ + pZ / aZ,
            data: NZ
          });
          rZ.push(gZ), pZ += sZ, yZ -= sZ
        }
        return rZ
      }
    }
    const EZ = ZZ => {
        switch (ZZ) {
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
      tZ = ZZ => {
        switch (ZZ) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      iZ = ZZ => {
        switch (ZZ) {
          case "u8":
          case "u8-planar":
            return (ZZ, fZ) => (ZZ.getUint8(fZ) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ZZ, fZ) => ZZ.getInt16(fZ, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ZZ, fZ) => ZZ.getInt32(fZ, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ZZ, fZ) => ZZ.getFloat32(fZ, !0)
        }
      },
      HZ = ZZ => {
        switch (ZZ) {
          case "u8":
          case "u8-planar":
            return (ZZ, fZ, QZ) => ZZ.setUint8(fZ, (0, aZ.hb)(Math.round(128 * QZ) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ZZ, fZ, QZ) => ZZ.setInt16(fZ, (0, aZ.hb)(Math.round(32768 * QZ), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ZZ, fZ, QZ) => ZZ.setInt32(fZ, (0, aZ.hb)(Math.round(2147483648 * QZ), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ZZ, fZ, QZ) => ZZ.setFloat32(fZ, QZ, !0)
        }
      },
      PZ = ZZ => "undefined" !== typeof AudioData && ZZ instanceof AudioData,
      UZ = ZZ => {
        switch (ZZ) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ZZ
        }
      },
      kZ = (ZZ, fZ, QZ, sZ, GZ, pZ, yZ, rZ) => {
        const NZ = iZ(QZ),
          gZ = HZ(sZ),
          IZ = EZ(QZ),
          CZ = EZ(sZ),
          KZ = tZ(QZ);
        if (tZ(sZ))
          if (KZ) {
            const sZ = new ArrayBuffer(rZ * IZ),
              GZ = (0, aZ.xd)(sZ);
            ZZ.copyTo(sZ, {
              planeIndex: pZ,
              frameOffset: yZ,
              frameCount: rZ,
              format: QZ
            });
            for (let ZZ = 0; ZZ < rZ; ZZ++) {
              gZ(fZ, ZZ * CZ, NZ(GZ, ZZ * IZ))
            }
          } else {
            const sZ = new ArrayBuffer(rZ * GZ * IZ),
              KZ = (0, aZ.xd)(sZ);
            ZZ.copyTo(sZ, {
              planeIndex: 0,
              frameOffset: yZ,
              frameCount: rZ,
              format: QZ
            });
            for (let ZZ = 0; ZZ < rZ; ZZ++) {
              gZ(fZ, ZZ * CZ, NZ(KZ, (ZZ * GZ + pZ) * IZ))
            }
          }
        else if (KZ) {
          const sZ = new ArrayBuffer(rZ * IZ),
            pZ = (0, aZ.xd)(sZ);
          for (let aZ = 0; aZ < GZ; aZ++) {
            ZZ.copyTo(sZ, {
              planeIndex: aZ,
              frameOffset: yZ,
              frameCount: rZ,
              format: QZ
            });
            for (let ZZ = 0; ZZ < rZ; ZZ++) {
              gZ(fZ, (ZZ * GZ + aZ) * CZ, NZ(pZ, ZZ * IZ))
            }
          }
        } else {
          const sZ = new ArrayBuffer(rZ * GZ * IZ),
            pZ = (0, aZ.xd)(sZ);
          ZZ.copyTo(sZ, {
            planeIndex: 0,
            frameOffset: yZ,
            frameCount: rZ,
            format: QZ
          });
          for (let ZZ = 0; ZZ < rZ; ZZ++)
            for (let QZ = 0; QZ < GZ; QZ++) {
              const aZ = ZZ * GZ + QZ;
              gZ(fZ, aZ * CZ, NZ(pZ, aZ * IZ))
            }
        }
      },
      VZ = (ZZ, fZ) => {
        const QZ = ZZ.allocationSize({
            format: fZ,
            planeIndex: 0
          }),
          aZ = new ArrayBuffer(QZ);
        return ZZ.copyTo(aZ, {
          format: fZ,
          planeIndex: 0
        }), new dZ({
          data: aZ,
          format: fZ,
          numberOfChannels: ZZ.numberOfChannels,
          sampleRate: ZZ.sampleRate,
          timestamp: ZZ.timestamp,
          duration: ZZ.duration
        })
      }
  },
  43472: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      e: () => NZ,
      i: () => GZ,
      j: () => rZ
    });
    const aZ = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      sZ = /^WEBVTT(.|\n)*?\n{2}/,
      GZ = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class pZ {
      constructor(ZZ) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ZZ
      }
      parse(ZZ) {
        let fZ;
        if (ZZ = ZZ.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), aZ.lastIndex = 0, !this.preambleText) {
          if (!sZ.test(ZZ)) throw new Error("WebVTT preamble incorrect.");
          fZ = aZ.exec(ZZ);
          const QZ = ZZ.slice(0, fZ?.index ?? ZZ.length).trimEnd();
          if (!QZ) throw new Error("No WebVTT preamble provided.");
          this.preambleText = QZ, fZ && (ZZ = ZZ.slice(fZ.index), aZ.lastIndex = 0)
        }
        for (; fZ = aZ.exec(ZZ);) {
          const QZ = ZZ.slice(0, fZ.index),
            sZ = fZ[1],
            GZ = fZ.index + fZ[0].length,
            pZ = ZZ.indexOf("\n", GZ) + 1,
            yZ = ZZ.slice(GZ, pZ).trim();
          let NZ = ZZ.indexOf("\n\n", GZ); - 1 === NZ && (NZ = ZZ.length);
          const gZ = rZ(fZ[2]),
            IZ = rZ(fZ[3]) - gZ,
            CZ = ZZ.slice(pZ, NZ).trim();
          ZZ = ZZ.slice(NZ).trimStart(), aZ.lastIndex = 0;
          const KZ = {
              timestamp: gZ / 1e3,
              duration: IZ / 1e3,
              text: CZ,
              identifier: sZ,
              settings: yZ,
              notes: QZ
            },
            vZ = {};
          this.preambleEmitted || (vZ.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(KZ, vZ)
        }
      }
    }
    const yZ = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      rZ = ZZ => {
        const fZ = yZ.exec(ZZ);
        if (!fZ) throw new Error("Expected match.");
        return 36e5 * Number(fZ[1] || "0") + 6e4 * Number(fZ[2]) + 1e3 * Number(fZ[3]) + Number(fZ[4])
      },
      NZ = ZZ => {
        const fZ = Math.floor(ZZ / 36e5),
          QZ = Math.floor(ZZ % 36e5 / 6e4),
          aZ = Math.floor(ZZ % 6e4 / 1e3),
          sZ = ZZ % 1e3;
        return fZ.toString().padStart(2, "0") + ":" + QZ.toString().padStart(2, "0") + ":" + aZ.toString().padStart(2, "0") + "." + sZ.toString().padStart(3, "0")
      }
  },
  43480: (ZZ, fZ, QZ) => {
    var aZ;
    QZ.d(fZ, {
      b: () => NZ,
      f: () => gZ,
      h: () => CZ,
      k: () => pZ
    });
    var sZ = QZ(43485),
      GZ = QZ(43415);
    "undefined" !== typeof(aZ || (aZ = QZ.t(sZ, 2))) && (aZ || (aZ = QZ.t(sZ, 2)));
    class pZ extends GZ.n {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ZZ) {
        !1 !== this._monotonicity && (this._monotonicity = ZZ)
      }
      _dispatchWrite(ZZ, fZ) {
        this.onwrite?.(ZZ, fZ), this._emit("write", {
          start: ZZ,
          end: fZ
        })
      }
      slice(ZZ) {
        if (!Number.isInteger(ZZ) || ZZ < 0) throw new TypeError("offset must be a non-negative integer.");
        return new IZ(this, ZZ)
      }
    }
    const yZ = 65536,
      rZ = 2 ** 32;
    class NZ extends pZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ZZ || "object" !== typeof ZZ) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ZZ.onFinalize && "function" !== typeof ZZ.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ZZ, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(yZ, {
            maxByteLength: rZ
          })
        } catch {
          this._buffer = new ArrayBuffer(yZ), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(yZ);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ZZ) {
        let fZ = this._buffer.byteLength;
        for (; fZ < ZZ;) fZ *= 2;
        if (fZ !== this._buffer.byteLength) {
          if (fZ > rZ) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(fZ);
          else {
            const ZZ = new ArrayBuffer(fZ),
              QZ = new Uint8Array(ZZ);
            QZ.set(this._bytes, 0), this._buffer = ZZ, this._bytes = QZ
          }
        }
      }
      _start() {}
      _write(ZZ, fZ) {
        this._ensureSize(fZ + ZZ.byteLength), this._bytes.set(ZZ, fZ), this._maxPos = Math.max(this._maxPos, fZ + ZZ.byteLength), this._dispatchWrite(fZ, fZ + ZZ.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ZZ, fZ) {
        return this._bytes.slice(ZZ, fZ)
      }
    }
    class gZ extends pZ {
      _start() {}
      _write(ZZ, fZ) {
        this._dispatchWrite(fZ, fZ + ZZ.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class IZ extends pZ {
      constructor(ZZ, fZ) {
        super(), this._baseTarget = ZZ, this._offset = fZ
      }
      _start() {}
      _write(ZZ, fZ) {
        this._baseTarget._write(ZZ, this._offset + fZ), this._dispatchWrite(fZ, fZ + ZZ.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ZZ) {
        super._setMonotonicity(ZZ), this._baseTarget._setMonotonicity(ZZ)
      }
    }
    class CZ {
      constructor(ZZ, fZ) {
        if (this.rootPath = ZZ, this.getTarget = fZ, "string" !== typeof ZZ) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof fZ) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43469: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = "Mediabunny v1.61.3"
  },
  43474: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(43415);
    class sZ {
      constructor(ZZ, fZ) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ZZ._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ZZ, ZZ._setMonotonicity(fZ), ZZ._writerAcquired = !0
      }
      start() {
        (0, aZ.V)(!this.started), this.target._start(), this.started = !0
      }
      write(ZZ) {
        (0, aZ.V)(this.started && !this.finalized), this.maybeTrackWrites(ZZ), this.target._write(ZZ, this.pos), this.pos += ZZ.byteLength
      }
      seek(ZZ) {
        this.pos = ZZ
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, aZ.V)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, aZ.V)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ZZ) {
        if (!this.trackedWrites) return;
        let fZ = this.getPos();
        if (fZ < this.trackedStart) {
          if (fZ + ZZ.byteLength <= this.trackedStart) return;
          ZZ = ZZ.subarray(this.trackedStart - fZ), fZ = 0
        }
        const QZ = fZ + ZZ.byteLength - this.trackedStart;
        let aZ = this.trackedWrites.byteLength;
        for (; aZ < QZ;) aZ *= 2;
        if (aZ !== this.trackedWrites.byteLength) {
          const ZZ = new Uint8Array(aZ);
          ZZ.set(this.trackedWrites, 0), this.trackedWrites = ZZ
        }
        this.trackedWrites.set(ZZ, fZ - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, fZ + ZZ.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ZZ = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ZZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);