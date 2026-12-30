/*! For license information please see sc9uua.302.18a7b9ab.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  43530: (mm, Hm, Um) => {
    function dm() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function xm(mm) {
      return mm instanceof Uint8Array && (!dm() || !Buffer.isBuffer(mm))
    }

    function Am(mm) {
      return mm instanceof ArrayBuffer
    }

    function Dm(mm) {
      return !!dm() && Buffer.isBuffer(mm)
    }
    var Bm = Um(43533).c,
      Pm = Um(43541).c,
      Lm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Hm.e = function(mm) {
      if (!xm(mm) && !Am(mm) && !Dm(mm)) throw new TypeError(Lm);
      var Hm = !1,
        Um = !1;
      xm(mm) ? Hm = !0 : Am(mm) && (Um = !0, mm = new Uint8Array(mm));
      var dm, Bm, Fm, hm = new Pm(mm),
        bm = hm.maxCompressedLength();
      if (Hm ? (dm = new Uint8Array(bm), Fm = hm.compressToBuffer(dm)) : Um ? (dm = new ArrayBuffer(bm), Bm = new Uint8Array(dm), Fm = hm.compressToBuffer(Bm)) : (dm = Buffer.alloc(bm), Fm = hm.compressToBuffer(dm)), !dm.slice) {
        var am = new Uint8Array(Array.prototype.slice.call(dm, 0, Fm));
        if (Hm) return am;
        if (Um) return am.buffer;
        throw new Error("Not implemented")
      }
      return dm.slice(0, Fm)
    }
  },
  43541: (mm, Hm) => {
    var Um = new Array(15);

    function dm(mm, Hm) {
      return 506832829 * mm >>> Hm
    }

    function xm(mm, Hm) {
      return mm[Hm] + (mm[Hm + 1] << 8) + (mm[Hm + 2] << 16) + (mm[Hm + 3] << 24)
    }

    function Am(mm, Hm, Um) {
      return mm[Hm] === mm[Um] && mm[Hm + 1] === mm[Um + 1] && mm[Hm + 2] === mm[Um + 2] && mm[Hm + 3] === mm[Um + 3]
    }

    function Dm(mm, Hm, Um, dm, xm) {
      return Um <= 60 ? (dm[xm] = Um - 1 << 2, xm += 1) : Um < 256 ? (dm[xm] = 240, dm[xm + 1] = Um - 1, xm += 2) : (dm[xm] = 244, dm[xm + 1] = Um - 1 & 255, dm[xm + 2] = Um - 1 >>> 8, xm += 3),
        function(mm, Hm, Um, dm, xm) {
          var Am;
          for (Am = 0; Am < xm; Am++) Um[dm + Am] = mm[Hm + Am]
        }(mm, Hm, dm, xm, Um), xm + Um
    }

    function Bm(mm, Hm, Um, dm) {
      return dm < 12 && Um < 2048 ? (mm[Hm] = 1 + (dm - 4 << 2) + (Um >>> 8 << 5), mm[Hm + 1] = 255 & Um, Hm + 2) : (mm[Hm] = 2 + (dm - 1 << 2), mm[Hm + 1] = 255 & Um, mm[Hm + 2] = Um >>> 8, Hm + 3)
    }

    function Pm(mm, Hm, Um, dm) {
      for (; dm >= 68;) Hm = Bm(mm, Hm, Um, 64), dm -= 64;
      return dm > 64 && (Hm = Bm(mm, Hm, Um, 60), dm -= 60), Bm(mm, Hm, Um, dm)
    }

    function Lm(mm, Hm, Bm, Lm, Fm) {
      for (var hm = 1; 1 << hm <= Bm && hm <= 14;) hm += 1;
      var bm = 32 - (hm -= 1);
      "undefined" === typeof Um[hm] && (Um[hm] = new Uint16Array(1 << hm));
      var am, km = Um[hm];
      for (am = 0; am < km.length; am++) km[am] = 0;
      var Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm = Hm + Bm,
        Xm = Hm,
        tm = Hm,
        jm = !0;
      if (Bm >= 15)
        for (Rm = cm - 15, Im = dm(xm(mm, Hm += 1), bm); jm;) {
          pm = 32, Nm = Hm;
          do {
            if (lm = Im, Mm = pm >>> 5, pm += 1, Nm = (Hm = Nm) + Mm, Hm > Rm) {
              jm = !1;
              break
            }
            Im = dm(xm(mm, Nm), bm), sm = Xm + km[lm], km[lm] = Hm - Xm
          } while (!Am(mm, Hm, sm));
          if (!jm) break;
          Fm = Dm(mm, tm, Hm - tm, Lm, Fm);
          do {
            for (Km = Hm, Qm = 4; Hm + Qm < cm && mm[Hm + Qm] === mm[sm + Qm];) Qm += 1;
            if (Hm += Qm, Fm = Pm(Lm, Fm, Km - sm, Qm), tm = Hm, Hm >= Rm) {
              jm = !1;
              break
            }
            km[dm(xm(mm, Hm - 1), bm)] = Hm - 1 - Xm, sm = Xm + km[qm = dm(xm(mm, Hm), bm)], km[qm] = Hm - Xm
          } while (Am(mm, Hm, sm));
          if (!jm) break;
          Im = dm(xm(mm, Hm += 1), bm)
        }
      return tm < cm && (Fm = Dm(mm, tm, cm - tm, Lm, Fm)), Fm
    }

    function Fm(mm) {
      this.array = mm
    }
    Fm.prototype.maxCompressedLength = function() {
      var mm = this.array.length;
      return 32 + mm + Math.floor(mm / 6)
    }, Fm.prototype.compressToBuffer = function(mm) {
      var Hm, Um = this.array,
        dm = Um.length,
        xm = 0,
        Am = 0;
      for (Am = function(mm, Hm, Um) {
          do {
            Hm[Um] = 127 & mm, (mm >>>= 7) > 0 && (Hm[Um] += 128), Um += 1
          } while (mm > 0);
          return Um
        }(dm, mm, Am); xm < dm;) Am = Lm(Um, xm, Hm = Math.min(dm - xm, 65536), mm, Am), xm += Hm;
      return Am
    }, Hm.c = Fm
  },
  43533: (mm, Hm) => {
    var Um = [0, 255, 65535, 16777215, 4294967295];

    function dm(mm, Hm, Um, dm, xm) {
      var Am;
      for (Am = 0; Am < xm; Am++) Um[dm + Am] = mm[Hm + Am]
    }

    function xm(mm, Hm, Um, dm) {
      var xm;
      for (xm = 0; xm < dm; xm++) mm[Hm + xm] = mm[Hm - Um + xm]
    }

    function Am(mm) {
      this.array = mm, this.pos = 0
    }
    Am.prototype.readUncompressedLength = function() {
      for (var mm, Hm, Um = 0, dm = 0; dm < 32 && this.pos < this.array.length;) {
        if (mm = this.array[this.pos], this.pos += 1, (Hm = 127 & mm) << dm >>> dm !== Hm) return -1;
        if (Um |= Hm << dm, mm < 128) return Um;
        dm += 7
      }
      return -1
    }, Am.prototype.uncompressToBuffer = function(mm) {
      for (var Hm, Am, Dm, Bm, Pm = this.array, Lm = Pm.length, Fm = this.pos, hm = 0; Fm < Pm.length;)
        if (Hm = Pm[Fm], Fm += 1, 0 === (3 & Hm)) {
          if ((Am = 1 + (Hm >>> 2)) > 60) {
            if (Fm + 3 >= Lm) return !1;
            Dm = Am - 60, Am = 1 + ((Am = Pm[Fm] + (Pm[Fm + 1] << 8) + (Pm[Fm + 2] << 16) + (Pm[Fm + 3] << 24)) & Um[Dm]), Fm += Dm
          }
          if (Fm + Am > Lm) return !1;
          dm(Pm, Fm, mm, hm, Am), Fm += Am, hm += Am
        } else {
          switch (3 & Hm) {
            case 1:
              Am = 4 + (Hm >>> 2 & 7), Bm = Pm[Fm] + (Hm >>> 5 << 8), Fm += 1;
              break;
            case 2:
              if (Fm + 1 >= Lm) return !1;
              Am = 1 + (Hm >>> 2), Bm = Pm[Fm] + (Pm[Fm + 1] << 8), Fm += 2;
              break;
            case 3:
              if (Fm + 3 >= Lm) return !1;
              Am = 1 + (Hm >>> 2), Bm = Pm[Fm] + (Pm[Fm + 1] << 8) + (Pm[Fm + 2] << 16) + (Pm[Fm + 3] << 24), Fm += 4
          }
          if (0 === Bm || Bm > hm) return !1;
          xm(mm, hm, Bm, Am), hm += Am
        } return !0
    }, Hm.c = Am
  },
  42325: mm => {
    mm.exports = function(mm, Hm, Um, dm) {
      var xm = self || window;
      try {
        try {
          var Am;
          try {
            Am = new xm.Blob([mm])
          } catch (Lm) {
            (Am = new(xm.BlobBuilder || xm.WebKitBlobBuilder || xm.MozBlobBuilder || xm.MSBlobBuilder)).append(mm), Am = Am.getBlob()
          }
          var Dm = xm.URL || xm.webkitURL,
            Bm = Dm.createObjectURL(Am),
            Pm = new xm[Hm](Bm, Um);
          return Dm.revokeObjectURL(Bm), Pm
        } catch (Lm) {
          return new xm[Hm]("data:application/javascript,".concat(encodeURIComponent(mm)), Um)
        }
      } catch (Lm) {
        if (!dm) throw Error("Inline worker is not supported");
        return new xm[Hm](dm, Um)
      }
    }
  },
  43686: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm,
      i: () => Lm,
      l: () => am,
      m: () => Dm,
      n: () => km
    });
    var dm = Um(43689);
    const xm = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Am = [-1, 1, 2, 3, 4, 5, 6, 8],
      Dm = mm => {
        if (!mm || mm.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Hm = new dm.c(mm),
          Um = Bm(Hm),
          {
            frequencyIndex: xm,
            sampleRate: Dm
          } = Pm(Hm),
          Lm = Hm.readBits(4);
        let Fm = null;
        Lm >= 1 && Lm <= 7 && (Fm = Am[Lm]);
        let hm = Um,
          bm = !1,
          am = Dm;
        if (5 === Um || 29 === Um) bm = 29 === Um, am = Pm(Hm).sampleRate, hm = Bm(Hm), 22 === hm && Hm.skipBits(4);
        else
          for (; Hm.getBitsLeft() > 15;) {
            const mm = Hm.pos;
            if (695 === Hm.readBits(11)) {
              5 === Bm(Hm) && Hm.readBits(1) && (am = Pm(Hm).sampleRate, Hm.getBitsLeft() > 11 && 1352 === Hm.readBits(11) && (bm = !!Hm.readBits(1)));
              break
            }
            Hm.pos = mm + 1
          }
        return null !== Fm && Fm > 1 && (bm = !1), {
          objectType: Um,
          coreObjectType: hm,
          frequencyIndex: xm,
          channelConfiguration: Lm,
          outputSampleRate: am,
          outputNumberOfChannels: bm && 1 === Fm ? 2 : Fm
        }
      },
      Bm = mm => {
        const Hm = mm.readBits(5);
        return 31 === Hm ? 32 + mm.readBits(6) : Hm
      },
      Pm = mm => {
        const Hm = mm.readBits(4);
        return 15 === Hm ? {
          frequencyIndex: Hm,
          sampleRate: mm.readBits(24)
        } : {
          frequencyIndex: Hm,
          sampleRate: Hm < xm.length ? xm[Hm] : null
        }
      },
      Lm = mm => {
        const Hm = 5 === mm.objectType || 29 === mm.objectType,
          Um = 29 === mm.objectType,
          xm = Hm ? mm.outputSampleRate / 2 : mm.outputSampleRate,
          Dm = Um ? 1 : mm.outputNumberOfChannels,
          Bm = Am.indexOf(Dm);
        if (-1 === Bm) throw new TypeError(`Unsupported number of channels: ${mm.outputNumberOfChannels}`);
        let Pm = 16;
        mm.objectType >= 32 && (Pm += 6), 15 === bm(xm) && (Pm += 24), Hm && (Pm += 9, 15 === bm(mm.outputSampleRate) && (Pm += 24));
        const Lm = Math.ceil(Pm / 8),
          am = new Uint8Array(Lm),
          km = new dm.c(am);
        return Fm(km, mm.objectType), hm(km, xm), km.writeBits(4, Bm), Hm && (hm(km, mm.outputSampleRate), Fm(km, 2)), km.writeBits(3, 0), am
      },
      Fm = (mm, Hm) => {
        Hm < 32 ? mm.writeBits(5, Hm) : (mm.writeBits(5, 31), mm.writeBits(6, Hm - 32))
      },
      hm = (mm, Hm) => {
        const Um = bm(Hm);
        mm.writeBits(4, Um), 15 === Um && mm.writeBits(24, Hm)
      },
      bm = mm => {
        const Hm = xm.indexOf(mm);
        return -1 === Hm ? 15 : Hm
      },
      am = mm => {
        const Hm = new Uint8Array(7),
          Um = new dm.c(Hm),
          {
            coreObjectType: xm,
            frequencyIndex: Am,
            channelConfiguration: Dm
          } = mm,
          Bm = xm - 1;
        return Um.writeBits(12, 4095), Um.writeBits(1, 0), Um.writeBits(2, 0), Um.writeBits(1, 1), Um.writeBits(2, Bm), Um.writeBits(4, Am), Um.writeBits(1, 0), Um.writeBits(3, Dm), Um.writeBits(1, 0), Um.writeBits(1, 0), Um.writeBits(1, 0), Um.writeBits(1, 0), Um.skipBits(13), Um.writeBits(11, 2047), Um.writeBits(2, 0), {
          header: Hm,
          bitstream: Um
        }
      },
      km = (mm, Hm) => {
        mm.pos = 30, mm.writeBits(13, Hm)
      }
  },
  43689: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    class dm {
      constructor(mm) {
        this.bytes = mm, this.pos = 0
      }
      seekToByte(mm) {
        this.pos = 8 * mm
      }
      readBit() {
        const mm = Math.floor(this.pos / 8),
          Hm = this.bytes[mm] ?? 0,
          Um = 7 - (7 & this.pos),
          dm = (Hm & 1 << Um) >> Um;
        return this.pos++, dm
      }
      readBits(mm) {
        if (1 === mm) return this.readBit();
        let Hm = 0;
        for (let Um = 0; Um < mm; Um++) Hm <<= 1, Hm |= this.readBit();
        return Hm
      }
      writeBits(mm, Hm) {
        const Um = this.pos + mm;
        for (let dm = this.pos; dm < Um; dm++) {
          const mm = Math.floor(dm / 8);
          let xm = this.bytes[mm];
          const Am = 7 - (7 & dm);
          xm &= ~(1 << Am), xm |= (Hm & 1 << Um - dm - 1) >> Um - dm - 1 << Am, this.bytes[mm] = xm
        }
        this.pos = Um
      }
      copyBits(mm, Hm) {
        let Um = 0;
        for (; Um < mm - 7; Um += 8) this.writeBits(8, Hm.readBits(8));
        const dm = mm - Um;
        dm > 0 && this.writeBits(dm, Hm.readBits(dm))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const mm = this.pos / 8,
          Hm = this.bytes[mm] ?? 0;
        return this.pos += 8, Hm
      }
      skipBits(mm) {
        this.pos += mm
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const mm = new dm(this.bytes);
        return mm.pos = this.pos, mm
      }
    }
  },
  43696: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => mH,
      d: () => Pm,
      g: () => HH,
      k: () => wm,
      o: () => Lm,
      p: () => Em,
      s: () => RH,
      v: () => Im,
      x: () => Nm,
      A: () => Ym,
      D: () => Mm,
      F: () => Tm,
      H: () => Gm,
      P: () => ym,
      L: () => sm,
      R: () => tm,
      U: () => km,
      X: () => Xm,
      Z: () => rm,
      _: () => bm,
      $: () => am,
      bb: () => im,
      fb: () => bH,
      ib: () => dH,
      jb: () => fm,
      mb: () => Vm,
      pb: () => Om,
      rb: () => pm,
      ub: () => um
    });
    var dm = Um(43692),
      xm = Um(43668),
      Am = Um(43704);
    const Dm = [48e3, 44100, 32e3],
      Bm = [24e3, 22050, 16e3];
    var Pm, Lm, Fm = Um(43689),
      hm = Um(43707);
    ! function(mm) {
      mm[mm.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", mm[mm.SLICE_DPA = 2] = "SLICE_DPA", mm[mm.SLICE_DPB = 3] = "SLICE_DPB", mm[mm.SLICE_DPC = 4] = "SLICE_DPC", mm[mm.IDR = 5] = "IDR", mm[mm.SEI = 6] = "SEI", mm[mm.SPS = 7] = "SPS", mm[mm.PPS = 8] = "PPS", mm[mm.AUD = 9] = "AUD", mm[mm.SPS_EXT = 13] = "SPS_EXT"
    }(Pm || (Pm = {})),
    function(mm) {
      mm[mm.RASL_N = 8] = "RASL_N", mm[mm.RASL_R = 9] = "RASL_R", mm[mm.BLA_W_LP = 16] = "BLA_W_LP", mm[mm.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", mm[mm.VPS_NUT = 32] = "VPS_NUT", mm[mm.SPS_NUT = 33] = "SPS_NUT", mm[mm.PPS_NUT = 34] = "PPS_NUT", mm[mm.AUD_NUT = 35] = "AUD_NUT", mm[mm.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", mm[mm.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Lm || (Lm = {}));
    const bm = function*(mm) {
        let Hm = 0,
          Um = -1;
        for (; Hm < mm.length - 2;) {
          const dm = mm.indexOf(0, Hm);
          if (-1 === dm || dm >= mm.length - 2) break;
          Hm = dm;
          let xm = 0;
          Hm + 3 < mm.length && 0 === mm[Hm + 1] && 0 === mm[Hm + 2] && 1 === mm[Hm + 3] ? xm = 4 : 0 === mm[Hm + 1] && 1 === mm[Hm + 2] && (xm = 3), 0 !== xm ? (-1 !== Um && Hm > Um && (yield {
            offset: Um,
            length: Hm - Um
          }), Um = Hm + xm, Hm = Um) : Hm++
        } - 1 !== Um && Um < mm.length && (yield {
          offset: Um,
          length: mm.length - Um
        })
      },
      am = function*(mm, Hm) {
        let Um = 0;
        const dm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
        for (; Um + Hm <= mm.length;) {
          let mm;
          1 === Hm ? mm = dm.getUint8(Um) : 2 === Hm ? mm = dm.getUint16(Um, !1) : 3 === Hm ? mm = (0, xm.sb)(dm, Um, !1) : ((0, xm.H)(4 === Hm), mm = dm.getUint32(Um, !1)), Um += Hm, yield {
            offset: Um,
            length: mm
          }, Um += mm
        }
      },
      km = mm => 31 & mm,
      Rm = mm => {
        const Hm = [],
          Um = mm.length;
        for (let dm = 0; dm < Um; dm++) dm + 2 < Um && 0 === mm[dm] && 0 === mm[dm + 1] && 3 === mm[dm + 2] ? (Hm.push(0, 0), dm += 2) : Hm.push(mm[dm]);
        return new Uint8Array(Hm)
      },
      lm = new Uint8Array([0, 0, 0, 1]),
      Im = mm => {
        const Hm = mm.reduce(((mm, Hm) => mm + lm.byteLength + Hm.byteLength), 0),
          Um = new Uint8Array(Hm);
        let dm = 0;
        for (const xm of mm) Um.set(lm, dm), dm += lm.byteLength, Um.set(xm, dm), dm += xm.byteLength;
        return Um
      },
      Nm = (mm, Hm) => {
        const Um = mm.reduce(((mm, Um) => mm + Hm + Um.byteLength), 0),
          dm = new Uint8Array(Um);
        let Am = 0;
        for (const Dm of mm) {
          const mm = new DataView(dm.buffer, dm.byteOffset, dm.byteLength);
          switch (Hm) {
            case 1:
              mm.setUint8(Am, Dm.byteLength);
              break;
            case 2:
              mm.setUint16(Am, Dm.byteLength, !1);
              break;
            case 3:
              (0, xm.Tc)(mm, Am, Dm.byteLength, !1);
              break;
            case 4:
              mm.setUint32(Am, Dm.byteLength, !1)
          }
          Am += Hm, dm.set(Dm, Am), Am += Dm.byteLength
        }
        return dm
      },
      sm = mm => {
        try {
          const Hm = [],
            Um = [],
            dm = [];
          for (const xm of bm(mm)) {
            const Am = mm.subarray(xm.offset, xm.offset + xm.length),
              Dm = km(Am[0]);
            Dm === Pm.SPS ? Hm.push(Am) : Dm === Pm.PPS ? Um.push(Am) : Dm === Pm.SPS_EXT && dm.push(Am)
          }
          if (0 === Hm.length) return null;
          if (0 === Um.length) return null;
          const Am = Hm[0],
            Dm = Qm(Am);
          (0, xm.H)(null !== Dm);
          const Bm = 100 === Dm.profileIdc || 110 === Dm.profileIdc || 122 === Dm.profileIdc || 144 === Dm.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Dm.profileIdc,
            profileCompatibility: Dm.constraintFlags,
            avcLevelIndication: Dm.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Hm,
            pictureParameterSets: Um,
            chromaFormat: Bm ? Dm.chromaFormatIdc : null,
            bitDepthLumaMinus8: Bm ? Dm.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Bm ? Dm.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Bm ? dm : null
          }
        } catch (Hm) {
          return Am.b._error("Error building AVC Decoder Configuration Record:", Hm), null
        }
      },
      pm = mm => {
        const Hm = [];
        Hm.push(mm.configurationVersion), Hm.push(mm.avcProfileIndication), Hm.push(mm.profileCompatibility), Hm.push(mm.avcLevelIndication), Hm.push(252 | 3 & mm.lengthSizeMinusOne), Hm.push(224 | 31 & mm.sequenceParameterSets.length);
        for (const Um of mm.sequenceParameterSets) {
          const mm = Um.byteLength;
          Hm.push(mm >> 8), Hm.push(255 & mm);
          for (let dm = 0; dm < mm; dm++) Hm.push(Um[dm])
        }
        Hm.push(mm.pictureParameterSets.length);
        for (const Um of mm.pictureParameterSets) {
          const mm = Um.byteLength;
          Hm.push(mm >> 8), Hm.push(255 & mm);
          for (let dm = 0; dm < mm; dm++) Hm.push(Um[dm])
        }
        if ((100 === mm.avcProfileIndication || 110 === mm.avcProfileIndication || 122 === mm.avcProfileIndication || 144 === mm.avcProfileIndication) && null !== mm.chromaFormat) {
          (0, xm.H)(null !== mm.bitDepthLumaMinus8), (0, xm.H)(null !== mm.bitDepthChromaMinus8), (0, xm.H)(null !== mm.sequenceParameterSetExt), Hm.push(252 | 3 & mm.chromaFormat), Hm.push(248 | 7 & mm.bitDepthLumaMinus8), Hm.push(248 | 7 & mm.bitDepthChromaMinus8), Hm.push(mm.sequenceParameterSetExt.length);
          for (const Um of mm.sequenceParameterSetExt) {
            const mm = Um.byteLength;
            Hm.push(mm >> 8), Hm.push(255 & mm);
            for (let dm = 0; dm < mm; dm++) Hm.push(Um[dm])
          }
        }
        return new Uint8Array(Hm)
      },
      Mm = mm => {
        try {
          const Hm = (0, xm.dd)(mm);
          let Um = 0;
          const dm = Hm.getUint8(Um++),
            Am = Hm.getUint8(Um++),
            Dm = Hm.getUint8(Um++),
            Bm = Hm.getUint8(Um++),
            Pm = 3 & Hm.getUint8(Um++),
            Lm = 31 & Hm.getUint8(Um++),
            Fm = [];
          for (let xm = 0; xm < Lm; xm++) {
            const dm = Hm.getUint16(Um, !1);
            Um += 2, Fm.push(mm.subarray(Um, Um + dm)), Um += dm
          }
          const hm = Hm.getUint8(Um++),
            bm = [];
          for (let xm = 0; xm < hm; xm++) {
            const dm = Hm.getUint16(Um, !1);
            Um += 2, bm.push(mm.subarray(Um, Um + dm)), Um += dm
          }
          const am = {
            configurationVersion: dm,
            avcProfileIndication: Am,
            profileCompatibility: Dm,
            avcLevelIndication: Bm,
            lengthSizeMinusOne: Pm,
            sequenceParameterSets: Fm,
            pictureParameterSets: bm,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Am || 110 === Am || 122 === Am || 144 === Am) && Um + 4 <= mm.length) {
            const dm = 3 & Hm.getUint8(Um++),
              xm = 7 & Hm.getUint8(Um++),
              Am = 7 & Hm.getUint8(Um++),
              Dm = Hm.getUint8(Um++);
            am.chromaFormat = dm, am.bitDepthLumaMinus8 = xm, am.bitDepthChromaMinus8 = Am;
            const Bm = [];
            for (let Pm = 0; Pm < Dm; Pm++) {
              const dm = Hm.getUint16(Um, !1);
              Um += 2, Bm.push(mm.subarray(Um, Um + dm)), Um += dm
            }
            am.sequenceParameterSetExt = Bm
          }
          return am
        } catch (Hm) {
          return Am.b._error("Error deserializing AVC Decoder Configuration Record:", Hm), null
        }
      },
      Km = {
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
      Qm = mm => {
        try {
          const Hm = Rm(mm),
            Um = new Fm.c(Hm);
          Um.skipBits(1), Um.skipBits(2);
          if (7 !== Um.readBits(5)) return null;
          const Am = Um.readAlignedByte(),
            Dm = Um.readAlignedByte(),
            Bm = Um.readAlignedByte();
          (0, xm.vc)(Um);
          let Pm = 1,
            Lm = 0,
            hm = 0,
            bm = 0;
          if (100 === Am || 110 === Am || 122 === Am || 244 === Am || 44 === Am || 83 === Am || 86 === Am || 118 === Am || 128 === Am) {
            Pm = (0, xm.vc)(Um), 3 === Pm && (bm = Um.readBits(1)), Lm = (0, xm.vc)(Um), hm = (0, xm.vc)(Um), Um.skipBits(1);
            if (Um.readBits(1))
              for (let mm = 0; mm < (3 !== Pm ? 8 : 12); mm++) {
                if (Um.readBits(1)) {
                  const Hm = mm < 6 ? 16 : 64;
                  let dm = 8,
                    Am = 8;
                  for (let mm = 0; mm < Hm; mm++) {
                    if (0 !== Am) {
                      Am = (dm + (0, xm.xc)(Um) + 256) % 256
                    }
                    dm = 0 === Am ? dm : Am
                  }
                }
              }
          }(0, xm.vc)(Um);
          const am = (0, xm.vc)(Um);
          if (0 === am)(0, xm.vc)(Um);
          else if (1 === am) {
            Um.skipBits(1), (0, xm.xc)(Um), (0, xm.xc)(Um);
            const mm = (0, xm.vc)(Um);
            for (let Hm = 0; Hm < mm; Hm++)(0, xm.xc)(Um)
          }(0, xm.vc)(Um), Um.skipBits(1);
          const km = (0, xm.vc)(Um),
            lm = (0, xm.vc)(Um),
            Im = 16 * (km + 1),
            Nm = 16 * (lm + 1);
          let sm = Im,
            pm = Nm;
          const Mm = Um.readBits(1);
          Mm || Um.skipBits(1), Um.skipBits(1);
          if (Um.readBits(1)) {
            const mm = (0, xm.vc)(Um),
              Hm = (0, xm.vc)(Um),
              dm = (0, xm.vc)(Um),
              Am = (0, xm.vc)(Um);
            let Dm, Bm;
            if (0 === (0 === bm ? Pm : 0)) Dm = 1, Bm = 2 - Mm;
            else {
              Dm = 3 === Pm ? 1 : 2, Bm = (1 === Pm ? 2 : 1) * (2 - Mm)
            }
            sm -= Dm * (mm + Hm), pm -= Bm * (dm + Am)
          }
          let Qm = 2,
            cm = 2,
            Xm = 2,
            tm = 0,
            jm = {
              num: 1,
              den: 1
            },
            Zm = null,
            Cm = null,
            nm = null,
            om = null;
          const zm = Um.pos;
          if (Um.readBits(1)) {
            if (Um.readBits(1)) {
              const mm = Um.readBits(8);
              if (255 === mm) jm = {
                num: Um.readBits(16),
                den: Um.readBits(16)
              };
              else {
                const Hm = Km[mm];
                Hm && (jm = Hm)
              }
            }
            Um.readBits(1) && Um.skipBits(1);
            if (Um.readBits(1)) {
              Um.skipBits(3), tm = Um.readBits(1);
              Um.readBits(1) && (Qm = Um.readBits(8), cm = Um.readBits(8), Xm = Um.readBits(8))
            }
            Um.readBits(1) && ((0, xm.vc)(Um), (0, xm.vc)(Um));
            Um.readBits(1) && (Um.skipBits(32), Um.skipBits(32), Um.skipBits(1));
            const mm = Um.readBits(1);
            mm && qm(Um);
            const Hm = Um.readBits(1);
            Hm && qm(Um), (mm || Hm) && Um.skipBits(1), Um.skipBits(1), nm = Um.pos, om = Um.readBits(1), om && (Um.skipBits(1), (0, xm.vc)(Um), (0, xm.vc)(Um), (0, xm.vc)(Um), (0, xm.vc)(Um), Zm = (0, xm.vc)(Um), Cm = (0, xm.vc)(Um))
          }
          if (null === Zm) {
            (0, xm.H)(null === Cm);
            if (44 !== Am && 86 !== Am && 100 !== Am && 110 !== Am && 122 !== Am && 244 !== Am || !(16 & Dm)) {
              const mm = km + 1,
                Hm = (2 - Mm) * (lm + 1),
                Um = dm.d.find((mm => mm.level >= Bm)) ?? (0, xm._b)(dm.d),
                Am = Math.min(Math.floor(Um.maxDpbMbs / (mm * Hm)), 16);
              Zm = Am, Cm = Am
            } else Zm = 0, Cm = 0
          }
          return (0, xm.H)(null !== Cm), {
            emulationUnpreventedBytes: Hm,
            profileIdc: Am,
            constraintFlags: Dm,
            levelIdc: Bm,
            frameMbsOnlyFlag: Mm,
            chromaFormatIdc: Pm,
            bitDepthLumaMinus8: Lm,
            bitDepthChromaMinus8: hm,
            codedWidth: Im,
            codedHeight: Nm,
            displayWidth: sm,
            displayHeight: pm,
            pixelAspectRatio: jm,
            colourPrimaries: Qm,
            matrixCoefficients: Xm,
            transferCharacteristics: cm,
            fullRangeFlag: tm,
            numReorderFrames: Zm,
            maxDecFrameBuffering: Cm,
            vuiParametersFlagBitOffset: zm,
            bitstreamRestrictionFlagBitOffset: nm,
            bitstreamRestrictionFlag: om
          }
        } catch (Hm) {
          return Am.b._error("Error parsing AVC SPS:", Hm), null
        }
      },
      qm = mm => {
        const Hm = (0, xm.vc)(mm);
        mm.skipBits(4), mm.skipBits(4);
        for (let Um = 0; Um <= Hm; Um++)(0, xm.vc)(mm), (0, xm.vc)(mm), mm.skipBits(1);
        mm.skipBits(5), mm.skipBits(5), mm.skipBits(5), mm.skipBits(5)
      },
      cm = (mm, Hm) => {
        if (Hm.description) {
          const Um = 3 & (0, xm.fd)(Hm.description)[21];
          return am(mm, Um + 1)
        }
        return bm(mm)
      },
      Xm = mm => mm >> 1 & 63,
      tm = mm => {
        try {
          const Hm = [],
            Um = [],
            dm = [],
            Dm = [];
          for (const xm of bm(mm)) {
            const Am = mm.subarray(xm.offset, xm.offset + xm.length),
              Bm = Xm(Am[0]);
            Bm === Lm.VPS_NUT ? Hm.push(Am) : Bm === Lm.SPS_NUT ? Um.push(Am) : Bm === Lm.PPS_NUT ? dm.push(Am) : Bm !== Lm.PREFIX_SEI_NUT && Bm !== Lm.SUFFIX_SEI_NUT || Dm.push(Am)
          }
          if (0 === Um.length || 0 === dm.length) return null;
          const Bm = (mm => {
            try {
              const Hm = new Fm.c(Rm(mm));
              Hm.skipBits(16), Hm.readBits(4);
              const Um = Hm.readBits(3),
                dm = Hm.readBits(1),
                {
                  general_profile_space: Am,
                  general_tier_flag: Dm,
                  general_profile_idc: Bm,
                  general_profile_compatibility_flags: Pm,
                  general_constraint_indicator_flags: Lm,
                  general_level_idc: hm
                } = jm(Hm, Um);
              (0, xm.vc)(Hm);
              const bm = (0, xm.vc)(Hm);
              let am = 0;
              3 === bm && (am = Hm.readBits(1));
              const km = (0, xm.vc)(Hm),
                lm = (0, xm.vc)(Hm);
              let Im = km,
                Nm = lm;
              if (Hm.readBits(1)) {
                const mm = (0, xm.vc)(Hm),
                  Um = (0, xm.vc)(Hm),
                  dm = (0, xm.vc)(Hm),
                  Am = (0, xm.vc)(Hm);
                let Dm = 1,
                  Bm = 1;
                const Pm = 0 === am ? bm : 0;
                1 === Pm ? (Dm = 2, Bm = 2) : 2 === Pm && (Dm = 2, Bm = 1), Im -= (mm + Um) * Dm, Nm -= (dm + Am) * Bm
              }
              const sm = (0, xm.vc)(Hm),
                pm = (0, xm.vc)(Hm);
              (0, xm.vc)(Hm);
              const Mm = Hm.readBits(1);
              let Km = 0;
              for (let mm = Mm ? 0 : Um; mm <= Um; mm++)(0, xm.vc)(Hm), Km = (0, xm.vc)(Hm), (0, xm.vc)(Hm);
              (0, xm.vc)(Hm), (0, xm.vc)(Hm), (0, xm.vc)(Hm), (0, xm.vc)(Hm), (0, xm.vc)(Hm), (0, xm.vc)(Hm), Hm.readBits(1) && Hm.readBits(1) && Zm(Hm), Hm.skipBits(1), Hm.skipBits(1), Hm.readBits(1) && (Hm.skipBits(4), Hm.skipBits(4), (0, xm.vc)(Hm), (0, xm.vc)(Hm), Hm.skipBits(1));
              const Qm = (0, xm.vc)(Hm);
              if (Cm(Hm, Qm), Hm.readBits(1)) {
                const mm = (0, xm.vc)(Hm);
                for (let Um = 0; Um < mm; Um++)(0, xm.vc)(Hm), Hm.skipBits(1)
              }
              Hm.skipBits(1), Hm.skipBits(1);
              let qm = 2,
                cm = 2,
                Xm = 2,
                tm = 0,
                nm = 0,
                zm = {
                  num: 1,
                  den: 1
                };
              if (Hm.readBits(1)) {
                const mm = om(Hm, Um);
                zm = mm.pixelAspectRatio, qm = mm.colourPrimaries, cm = mm.transferCharacteristics, Xm = mm.matrixCoefficients, tm = mm.fullRangeFlag, nm = mm.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Im,
                displayHeight: Nm,
                pixelAspectRatio: zm,
                colourPrimaries: qm,
                transferCharacteristics: cm,
                matrixCoefficients: Xm,
                fullRangeFlag: tm,
                maxDecFrameBuffering: Km + 1,
                spsMaxSubLayersMinus1: Um,
                spsTemporalIdNestingFlag: dm,
                generalProfileSpace: Am,
                generalTierFlag: Dm,
                generalProfileIdc: Bm,
                generalProfileCompatibilityFlags: Pm,
                generalConstraintIndicatorFlags: Lm,
                generalLevelIdc: hm,
                chromaFormatIdc: bm,
                bitDepthLumaMinus8: sm,
                bitDepthChromaMinus8: pm,
                minSpatialSegmentationIdc: nm
              }
            } catch (Hm) {
              return Am.b._error("Error parsing HEVC SPS:", Hm), null
            }
          })(Um[0]);
          if (!Bm) return null;
          let Pm = 0;
          if (dm.length > 0) {
            const mm = dm[0],
              Hm = new Fm.c(Rm(mm));
            Hm.skipBits(16), (0, xm.vc)(Hm), (0, xm.vc)(Hm), Hm.skipBits(1), Hm.skipBits(1), Hm.skipBits(3), Hm.skipBits(1), Hm.skipBits(1), (0, xm.vc)(Hm), (0, xm.vc)(Hm), (0, xm.xc)(Hm), Hm.skipBits(1), Hm.skipBits(1), Hm.readBits(1) && (0, xm.vc)(Hm), (0, xm.xc)(Hm), (0, xm.xc)(Hm), Hm.skipBits(1), Hm.skipBits(1), Hm.skipBits(1), Hm.skipBits(1);
            const Um = Hm.readBits(1),
              Am = Hm.readBits(1);
            Pm = Um || Am ? Um && !Am ? 2 : !Um && Am ? 3 : 0 : 0
          }
          const hm = [...Hm.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Lm.VPS_NUT,
            nalUnits: Hm
          }] : [], ...Um.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Lm.SPS_NUT,
            nalUnits: Um
          }] : [], ...dm.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Lm.PPS_NUT,
            nalUnits: dm
          }] : [], ...Dm.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Xm(Dm[0][0]),
            nalUnits: Dm
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Bm.generalProfileSpace,
            generalTierFlag: Bm.generalTierFlag,
            generalProfileIdc: Bm.generalProfileIdc,
            generalProfileCompatibilityFlags: Bm.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Bm.generalConstraintIndicatorFlags,
            generalLevelIdc: Bm.generalLevelIdc,
            minSpatialSegmentationIdc: Bm.minSpatialSegmentationIdc,
            parallelismType: Pm,
            chromaFormatIdc: Bm.chromaFormatIdc,
            bitDepthLumaMinus8: Bm.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Bm.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Bm.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Bm.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: hm
          }
        } catch (Hm) {
          return Am.b._error("Error building HEVC Decoder Configuration Record:", Hm), null
        }
      },
      jm = (mm, Hm) => {
        const Um = mm.readBits(2),
          dm = mm.readBits(1),
          xm = mm.readBits(5);
        let Am = 0;
        for (let Fm = 0; Fm < 32; Fm++) Am = Am << 1 | mm.readBits(1);
        const Dm = new Uint8Array(6);
        for (let Fm = 0; Fm < 6; Fm++) Dm[Fm] = mm.readBits(8);
        const Bm = mm.readBits(8),
          Pm = [],
          Lm = [];
        for (let Fm = 0; Fm < Hm; Fm++) Pm.push(mm.readBits(1)), Lm.push(mm.readBits(1));
        if (Hm > 0)
          for (let Fm = Hm; Fm < 8; Fm++) mm.skipBits(2);
        for (let Fm = 0; Fm < Hm; Fm++) Pm[Fm] && mm.skipBits(88), Lm[Fm] && mm.skipBits(8);
        return {
          general_profile_space: Um,
          general_tier_flag: dm,
          general_profile_idc: xm,
          general_profile_compatibility_flags: Am,
          general_constraint_indicator_flags: Dm,
          general_level_idc: Bm
        }
      },
      Zm = mm => {
        for (let Hm = 0; Hm < 4; Hm++)
          for (let Um = 0; Um < (3 === Hm ? 2 : 6); Um++) {
            if (mm.readBits(1)) {
              const Um = Math.min(64, 1 << 4 + (Hm << 1));
              Hm > 1 && (0, xm.xc)(mm);
              for (let Hm = 0; Hm < Um; Hm++)(0, xm.xc)(mm)
            } else(0, xm.vc)(mm)
          }
      },
      Cm = (mm, Hm) => {
        const Um = [];
        for (let dm = 0; dm < Hm; dm++) Um[dm] = nm(mm, dm, Hm, Um)
      },
      nm = (mm, Hm, Um, dm) => {
        let Am = 0,
          Dm = 0,
          Bm = 0;
        if (0 !== Hm && (Dm = mm.readBits(1)), Dm) {
          if (Hm === Um) {
            Bm = Hm - ((0, xm.vc)(mm) + 1)
          } else Bm = Hm - 1;
          mm.readBits(1), (0, xm.vc)(mm);
          const Dm = dm[Bm] ?? 0;
          for (let Hm = 0; Hm <= Dm; Hm++) {
            mm.readBits(1) || mm.readBits(1)
          }
          Am = dm[Bm]
        } else {
          const Hm = (0, xm.vc)(mm),
            Um = (0, xm.vc)(mm);
          for (let dm = 0; dm < Hm; dm++)(0, xm.vc)(mm), mm.readBits(1);
          for (let dm = 0; dm < Um; dm++)(0, xm.vc)(mm), mm.readBits(1);
          Am = Hm + Um
        }
        return Am
      },
      om = (mm, Hm) => {
        let Um = 2,
          dm = 2,
          Am = 2,
          Dm = 0,
          Bm = 0,
          Pm = {
            num: 1,
            den: 1
          };
        if (mm.readBits(1)) {
          const Hm = mm.readBits(8);
          if (255 === Hm) Pm = {
            num: mm.readBits(16),
            den: mm.readBits(16)
          };
          else {
            const mm = Km[Hm];
            mm && (Pm = mm)
          }
        }
        return mm.readBits(1) && mm.readBits(1), mm.readBits(1) && (mm.readBits(3), Dm = mm.readBits(1), mm.readBits(1) && (Um = mm.readBits(8), dm = mm.readBits(8), Am = mm.readBits(8))), mm.readBits(1) && ((0, xm.vc)(mm), (0, xm.vc)(mm)), mm.readBits(1), mm.readBits(1), mm.readBits(1), mm.readBits(1) && ((0, xm.vc)(mm), (0, xm.vc)(mm), (0, xm.vc)(mm), (0, xm.vc)(mm)), mm.readBits(1) && (mm.readBits(32), mm.readBits(32), mm.readBits(1) && (0, xm.vc)(mm), mm.readBits(1) && zm(mm, !0, Hm)), mm.readBits(1) && (mm.readBits(1), mm.readBits(1), mm.readBits(1), Bm = (0, xm.vc)(mm), (0, xm.vc)(mm), (0, xm.vc)(mm), (0, xm.vc)(mm), (0, xm.vc)(mm)), {
          pixelAspectRatio: Pm,
          colourPrimaries: Um,
          transferCharacteristics: dm,
          matrixCoefficients: Am,
          fullRangeFlag: Dm,
          minSpatialSegmentationIdc: Bm
        }
      },
      zm = (mm, Hm, Um) => {
        let dm = !1,
          Am = !1,
          Dm = !1;
        Hm && (dm = 1 === mm.readBits(1), Am = 1 === mm.readBits(1), (dm || Am) && (Dm = 1 === mm.readBits(1), Dm && (mm.readBits(8), mm.readBits(5), mm.readBits(1), mm.readBits(5)), mm.readBits(4), mm.readBits(4), Dm && mm.readBits(4), mm.readBits(5), mm.readBits(5), mm.readBits(5)));
        for (let Bm = 0; Bm <= Um; Bm++) {
          let Hm = !0;
          1 === mm.readBits(1) || (Hm = 1 === mm.readBits(1));
          let Um = !1;
          Hm ? (0, xm.vc)(mm) : Um = 1 === mm.readBits(1);
          let Bm = 1;
          if (!Um) {
            Bm = (0, xm.vc)(mm) + 1
          }
          dm && Jm(mm, Bm, Dm), Am && Jm(mm, Bm, Dm)
        }
      },
      Jm = (mm, Hm, Um) => {
        for (let dm = 0; dm < Hm; dm++)(0, xm.vc)(mm), (0, xm.vc)(mm), Um && ((0, xm.vc)(mm), (0, xm.vc)(mm)), mm.readBits(1)
      },
      um = mm => {
        const Hm = [];
        Hm.push(mm.configurationVersion), Hm.push((3 & mm.generalProfileSpace) << 6 | (1 & mm.generalTierFlag) << 5 | 31 & mm.generalProfileIdc), Hm.push(mm.generalProfileCompatibilityFlags >>> 24 & 255), Hm.push(mm.generalProfileCompatibilityFlags >>> 16 & 255), Hm.push(mm.generalProfileCompatibilityFlags >>> 8 & 255), Hm.push(255 & mm.generalProfileCompatibilityFlags), Hm.push(...mm.generalConstraintIndicatorFlags), Hm.push(255 & mm.generalLevelIdc), Hm.push(240 | mm.minSpatialSegmentationIdc >> 8 & 15), Hm.push(255 & mm.minSpatialSegmentationIdc), Hm.push(252 | 3 & mm.parallelismType), Hm.push(252 | 3 & mm.chromaFormatIdc), Hm.push(248 | 7 & mm.bitDepthLumaMinus8), Hm.push(248 | 7 & mm.bitDepthChromaMinus8), Hm.push(mm.avgFrameRate >> 8 & 255), Hm.push(255 & mm.avgFrameRate), Hm.push((3 & mm.constantFrameRate) << 6 | (7 & mm.numTemporalLayers) << 3 | (1 & mm.temporalIdNested) << 2 | 3 & mm.lengthSizeMinusOne), Hm.push(255 & mm.arrays.length);
        for (const Um of mm.arrays) {
          Hm.push((1 & Um.arrayCompleteness) << 7 | 63 & Um.nalUnitType), Hm.push(Um.nalUnits.length >> 8 & 255), Hm.push(255 & Um.nalUnits.length);
          for (const mm of Um.nalUnits) {
            Hm.push(mm.length >> 8 & 255), Hm.push(255 & mm.length);
            for (let Um = 0; Um < mm.length; Um++) Hm.push(mm[Um])
          }
        }
        return new Uint8Array(Hm)
      },
      Tm = mm => {
        try {
          const Hm = (0, xm.dd)(mm);
          let Um = 0;
          const dm = Hm.getUint8(Um++),
            Am = Hm.getUint8(Um++),
            Dm = Am >> 6 & 3,
            Bm = Am >> 5 & 1,
            Pm = 31 & Am,
            Lm = Hm.getUint32(Um, !1);
          Um += 4;
          const Fm = mm.subarray(Um, Um + 6);
          Um += 6;
          const hm = Hm.getUint8(Um++),
            bm = (15 & Hm.getUint8(Um++)) << 8 | Hm.getUint8(Um++),
            am = 3 & Hm.getUint8(Um++),
            km = 3 & Hm.getUint8(Um++),
            Rm = 7 & Hm.getUint8(Um++),
            lm = 7 & Hm.getUint8(Um++),
            Im = Hm.getUint16(Um, !1);
          Um += 2;
          const Nm = Hm.getUint8(Um++),
            sm = Nm >> 6 & 3,
            pm = Nm >> 3 & 7,
            Mm = Nm >> 2 & 1,
            Km = 3 & Nm,
            Qm = Hm.getUint8(Um++),
            qm = [];
          for (let xm = 0; xm < Qm; xm++) {
            const dm = Hm.getUint8(Um++),
              xm = dm >> 7 & 1,
              Am = 63 & dm,
              Dm = Hm.getUint16(Um, !1);
            Um += 2;
            const Bm = [];
            for (let Pm = 0; Pm < Dm; Pm++) {
              const dm = Hm.getUint16(Um, !1);
              Um += 2, Bm.push(mm.subarray(Um, Um + dm)), Um += dm
            }
            qm.push({
              arrayCompleteness: xm,
              nalUnitType: Am,
              nalUnits: Bm
            })
          }
          return {
            configurationVersion: dm,
            generalProfileSpace: Dm,
            generalTierFlag: Bm,
            generalProfileIdc: Pm,
            generalProfileCompatibilityFlags: Lm,
            generalConstraintIndicatorFlags: Fm,
            generalLevelIdc: hm,
            minSpatialSegmentationIdc: bm,
            parallelismType: am,
            chromaFormatIdc: km,
            bitDepthLumaMinus8: Rm,
            bitDepthChromaMinus8: lm,
            avgFrameRate: Im,
            constantFrameRate: sm,
            numTemporalLayers: pm,
            temporalIdNested: Mm,
            lengthSizeMinusOne: Km,
            arrays: qm
          }
        } catch (Hm) {
          return Am.b._error("Error deserializing HEVC Decoder Configuration Record:", Hm), null
        }
      };
    var em;
    ! function(mm) {
      mm[mm.audAllowed = 0] = "audAllowed", mm[mm.beforeFirstVcl = 1] = "beforeFirstVcl", mm[mm.afterFirstVcl = 2] = "afterFirstVcl", mm[mm.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", mm[mm.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(em || (em = {}));
    const Sm = {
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
      rm = mm => {
        const Hm = new Fm.c(mm);
        if (2 !== Hm.readBits(2)) return null;
        const Um = Hm.readBits(1),
          Am = (Hm.readBits(1) << 1) + Um;
        3 === Am && Hm.skipBits(1);
        if (1 === Hm.readBits(1)) return null;
        if (0 !== Hm.readBits(1)) return null;
        Hm.skipBits(2);
        if (4817730 !== Hm.readBits(24)) return null;
        let Dm = 8;
        if (Am >= 2) {
          Dm = Hm.readBits(1) ? 12 : 10
        }
        const Bm = Hm.readBits(3);
        let Pm = 0,
          Lm = 0;
        if (7 !== Bm) {
          if (Lm = Hm.readBits(1), 1 === Am || 3 === Am) {
            const mm = Hm.readBits(1),
              Um = Hm.readBits(1);
            Pm = mm || Um ? mm && !Um ? 2 : 1 : 3, Hm.skipBits(1)
          } else Pm = 1
        } else Pm = 3, Lm = 1;
        const hm = (Hm.readBits(16) + 1) * (Hm.readBits(16) + 1);
        let bm = (0, xm._b)(dm.q).level;
        for (const xm of dm.q)
          if (hm <= xm.maxPictureSize) {
            bm = xm.level;
            break
          } const am = Sm[Bm];
        return {
          profile: Am,
          level: bm,
          bitDepth: Dm,
          chromaSubsampling: Pm,
          videoFullRangeFlag: Lm,
          colourPrimaries: am?.colourPrimaries ?? 2,
          transferCharacteristics: am?.transferCharacteristics ?? 2,
          matrixCoefficients: am?.matrixCoefficients ?? 2
        }
      },
      gm = function*(mm) {
        const Hm = new Fm.c(mm),
          Um = () => {
            let mm = 0;
            for (let Um = 0; Um < 8; Um++) {
              const dm = Hm.readAlignedByte();
              if (mm += (127 & dm) * 2 ** (7 * Um), !(128 & dm)) break;
              if (7 === Um && 128 & dm) return null
            }
            return mm > 2 ** 32 - 1 ? null : mm
          };
        for (; Hm.getBitsLeft() >= 8;) {
          Hm.skipBits(1);
          const dm = Hm.readBits(4),
            Am = Hm.readBits(1),
            Dm = Hm.readBits(1);
          let Bm;
          if (Hm.skipBits(1), Am && Hm.skipBits(8), Dm) {
            const mm = Um();
            if (null === mm) return;
            Bm = mm
          } else Bm = Math.floor(Hm.getBitsLeft() / 8);
          (0, xm.H)(Hm.pos % 8 === 0), yield {
            type: dm,
            data: mm.subarray(Hm.pos / 8, Hm.pos / 8 + Bm)
          }, Hm.skipBits(8 * Bm)
        }
      },
      ym = mm => {
        for (const {
            type: Hm,
            data: Um
          }
          of gm(mm)) {
          if (1 !== Hm) continue;
          const mm = new Fm.c(Um),
            dm = mm.readBits(3),
            xm = (mm.readBits(1), mm.readBits(1));
          let Am = 0,
            Dm = 0,
            Bm = 0;
          if (xm) Am = mm.readBits(5);
          else {
            let Hm = 0;
            if (mm.readBits(1)) {
              mm.skipBits(32), mm.skipBits(32);
              if (mm.readBits(1)) {
                let Hm = 0;
                for (; Hm < 32 && !mm.readBits(1);) Hm++;
                Hm < 32 && mm.skipBits(Hm)
              }
              Hm = mm.readBits(1), Hm && (Bm = mm.readBits(5), mm.skipBits(32), mm.skipBits(5), mm.skipBits(5))
            }
            const Um = mm.readBits(1),
              dm = mm.readBits(5);
            for (let xm = 0; xm <= dm; xm++) {
              mm.skipBits(12);
              const dm = mm.readBits(5);
              if (0 === xm && (Am = dm), dm > 7) {
                const Hm = mm.readBits(1);
                0 === xm && (Dm = Hm)
              }
              if (Hm) {
                if (mm.readBits(1)) {
                  const Hm = Bm + 1;
                  mm.skipBits(Hm), mm.skipBits(Hm), mm.skipBits(1)
                }
              }
              if (Um) {
                mm.readBits(1) && mm.skipBits(4)
              }
            }
          }
          const Pm = mm.readBits(4),
            Lm = mm.readBits(4),
            hm = Pm + 1;
          mm.skipBits(hm);
          const bm = Lm + 1;
          mm.skipBits(bm);
          let am = 0;
          if (am = xm ? 0 : mm.readBits(1), am && (mm.skipBits(4), mm.skipBits(3)), mm.skipBits(1), mm.skipBits(1), mm.skipBits(1), !xm) {
            mm.skipBits(1), mm.skipBits(1), mm.skipBits(1), mm.skipBits(1);
            const Hm = mm.readBits(1);
            Hm && (mm.skipBits(1), mm.skipBits(1));
            let Um = 0;
            if (Um = mm.readBits(1) ? 2 : mm.readBits(1), Um > 0) {
              mm.readBits(1) || mm.skipBits(1)
            }
            Hm && mm.skipBits(3)
          }
          mm.skipBits(1), mm.skipBits(1), mm.skipBits(1);
          const km = mm.readBits(1);
          let Rm = 8;
          if (2 === dm && km) {
            Rm = mm.readBits(1) ? 12 : 10
          } else dm <= 2 && (Rm = km ? 10 : 8);
          let lm = 0;
          1 !== dm && (lm = mm.readBits(1));
          let Im = 2,
            Nm = 2,
            sm = 2;
          mm.readBits(1) && (Im = mm.readBits(8), Nm = mm.readBits(8), sm = mm.readBits(8));
          let pm = 0,
            Mm = 1,
            Km = 1,
            Qm = 0;
          return lm ? pm = mm.readBits(1) : 1 === Im && 13 === Nm && 0 === sm ? (pm = 1, Mm = 0, Km = 0) : (pm = mm.readBits(1), 0 === dm ? (Mm = 1, Km = 1) : 1 === dm ? (Mm = 0, Km = 0) : 12 === Rm ? (Mm = mm.readBits(1), Km = Mm ? mm.readBits(1) : 0) : (Mm = 1, Km = 0), Mm && Km && (Qm = mm.readBits(2))), {
            profile: dm,
            level: Am,
            tier: Dm,
            bitDepth: Rm,
            monochrome: lm,
            chromaSubsamplingX: Mm,
            chromaSubsamplingY: Km,
            chromaSamplePosition: Qm,
            videoFullRangeFlag: pm,
            colourPrimaries: Im,
            transferCharacteristics: Nm,
            matrixCoefficients: sm
          }
        }
        return null
      },
      Em = mm => 2 !== mm.colourPrimaries || 2 !== mm.transferCharacteristics || 2 !== mm.matrixCoefficients,
      Vm = mm => {
        const Hm = (0, xm.dd)(mm),
          Um = Hm.getUint8(9),
          dm = Hm.getUint16(10, !0),
          Am = Hm.getUint32(12, !0),
          Dm = Hm.getInt16(16, !0),
          Bm = Hm.getUint8(18);
        let Pm = null;
        return Bm && (Pm = mm.subarray(19, 21 + Um)), {
          outputChannelCount: Um,
          preSkip: dm,
          inputSampleRate: Am,
          outputGain: Dm,
          channelMappingFamily: Bm,
          channelMappingTable: Pm
        }
      },
      Wm = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Om = mm => {
        const Hm = mm[0] >> 3,
          Um = 3 & mm[0];
        let dm;
        return dm = 0 === Um ? 1 : 1 === Um || 2 === Um ? 2 : 63 & mm[1], {
          durationInSamples: Wm[Hm] * dm
        }
      },
      fm = mm => {
        if (mm.length < 7) throw new Error("Setup header is too short.");
        if (5 !== mm[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...mm.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Hm = mm.length,
          Um = new Uint8Array(Hm);
        for (let Fm = 0; Fm < Hm; Fm++) Um[Fm] = mm[Hm - 1 - Fm];
        const dm = new Fm.c(Um);
        let xm = 0;
        for (; dm.getBitsLeft() > 97;)
          if (1 === dm.readBits(1)) {
            xm = dm.pos;
            break
          } if (0 === xm) throw new Error("Invalid Setup header: framing bit not found.");
        let Am = 0,
          Dm = !1,
          Bm = 0;
        for (; dm.getBitsLeft() >= 97;) {
          const mm = dm.pos,
            Hm = dm.readBits(8),
            Um = dm.readBits(16),
            xm = dm.readBits(16);
          if (Hm > 63 || 0 !== Um || 0 !== xm) {
            dm.pos = mm;
            break
          }
          if (dm.skipBits(1), Am++, Am > 64) break;
          dm.clone().readBits(6) + 1 === Am && (Dm = !0, Bm = Am)
        }
        if (!Dm) throw new Error("Invalid Setup header: mode header not found.");
        if (Bm > 63) throw new Error(`Unsupported mode count: ${Bm}.`);
        const Pm = Bm;
        dm.pos = 0, dm.skipBits(xm);
        const Lm = Array(Pm).fill(0);
        for (let Fm = Pm - 1; Fm >= 0; Fm--) dm.skipBits(40), Lm[Fm] = dm.readBits(1);
        return {
          modeBlockflags: Lm
        }
      },
      Gm = (mm, Hm, Um) => {
        switch (mm) {
          case "avc":
            for (const mm of ((mm, Hm) => {
                if (Hm.description) {
                  const Um = 3 & (0, xm.fd)(Hm.description)[4];
                  return am(mm, Um + 1)
                }
                return bm(mm)
              })(Um, Hm)) {
              const Hm = Um[mm.offset],
                dm = km(Hm);
              if (dm >= Pm.NON_IDR_SLICE && dm <= Pm.SLICE_DPC) return "delta";
              if (dm === Pm.IDR) return "key";
              if (dm === Pm.SEI && !(0, xm.Cb)()) {
                const Hm = Um.subarray(mm.offset, mm.offset + mm.length),
                  dm = Rm(Hm);
                let Am = 1;
                do {
                  let mm = 0;
                  for (;;) {
                    const Hm = dm[Am++];
                    if (void 0 === Hm) break;
                    if (mm += Hm, Hm < 255) break
                  }
                  let Hm = 0;
                  for (;;) {
                    const mm = dm[Am++];
                    if (void 0 === mm) break;
                    if (Hm += mm, mm < 255) break
                  }
                  if (mm === 6) {
                    const mm = new Fm.c(dm);
                    mm.pos = 8 * Am;
                    const Hm = (0, xm.vc)(mm),
                      Um = mm.readBits(1);
                    if (0 === Hm && 1 === Um) return "key"
                  }
                  Am += Hm
                } while (Am < dm.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const mm of cm(Um, Hm)) {
              const Hm = Xm(Um[mm.offset]);
              if (Hm < Lm.BLA_W_LP) return "delta";
              if (Hm <= Lm.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Um[0]) ? "key" : "delta";
          case "vp9": {
            const mm = new Fm.c(Um);
            if (2 !== mm.readBits(2)) return null;
            const Hm = mm.readBits(1);
            3 === (mm.readBits(1) << 1) + Hm && mm.skipBits(1);
            if (mm.readBits(1)) return null;
            return 0 === mm.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let mm = !1;
            for (const {
                type: Hm,
                data: dm
              }
              of gm(Um))
              if (1 === Hm) {
                const Hm = new Fm.c(dm);
                Hm.skipBits(4), mm = !!Hm.readBits(1)
              } else if (3 === Hm || 6 === Hm || 7 === Hm) {
              if (mm) return "key";
              const Hm = new Fm.c(dm);
              if (Hm.readBits(1)) return null;
              return 0 === Hm.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, xm.G)(mm), (0, xm.H)(!1)
        }
      };
    var wm;
    ! function(mm) {
      mm[mm.STREAMINFO = 0] = "STREAMINFO", mm[mm.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", mm[mm.PICTURE = 6] = "PICTURE"
    }(wm || (wm = {}));
    const Ym = (mm, Hm, Um) => {
        const dm = [mm],
          Am = xm.$c.encode(hm.b);
        let Dm = new Uint8Array(4 + Am.length),
          Bm = new DataView(Dm.buffer);
        Bm.setUint32(0, Am.length, !0), Dm.set(Am, 4), dm.push(Dm);
        const Pm = [],
          Lm = (mm, Hm) => {
            const Um = `${mm}=${Hm}`,
              Am = xm.$c.encode(Um);
            Dm = new Uint8Array(4 + Am.length), Bm = new DataView(Dm.buffer), Bm.setUint32(0, Am.length, !0), Dm.set(Am, 4), dm.push(Dm), Pm.push(mm)
          };
        for (const {
            key: hm,
            value: Rm
          }
          of(0, xm.Zb)(Hm)) switch (hm) {
          case "title":
            Lm("TITLE", Rm);
            break;
          case "description":
            Lm("DESCRIPTION", Rm);
            break;
          case "artist":
            Lm("ARTIST", Rm);
            break;
          case "album":
            Lm("ALBUM", Rm);
            break;
          case "albumArtist":
            Lm("ALBUMARTIST", Rm);
            break;
          case "genre":
            Lm("GENRE", Rm);
            break;
          case "date":
            Lm("DATE", Rm.toISOString().slice(0, 10));
            break;
          case "comment":
            Lm("COMMENT", Rm);
            break;
          case "lyrics":
            Lm("LYRICS", Rm);
            break;
          case "trackNumber":
            Lm("TRACKNUMBER", Rm.toString());
            break;
          case "tracksTotal":
            Lm("TRACKTOTAL", Rm.toString());
            break;
          case "discNumber":
            Lm("DISCNUMBER", Rm.toString());
            break;
          case "discsTotal":
            Lm("DISCTOTAL", Rm.toString());
            break;
          case "beatsPerMinute":
            Lm("BPM", Rm.toString());
            break;
          case "images":
            if (!Um) break;
            for (const mm of Rm) {
              const Hm = "coverFront" === mm.kind ? 3 : "coverBack" === mm.kind ? 4 : 0,
                Um = new Uint8Array(mm.mimeType.length);
              for (let xm = 0; xm < mm.mimeType.length; xm++) Um[xm] = mm.mimeType.charCodeAt(xm);
              const dm = xm.$c.encode(mm.description ?? ""),
                Am = new Uint8Array(8 + Um.length + 4 + dm.length + 16 + 4 + mm.data.length),
                Dm = (0, xm.dd)(Am);
              Dm.setUint32(0, Hm, !1), Dm.setUint32(4, Um.length, !1), Am.set(Um, 8), Dm.setUint32(8 + Um.length, dm.length, !1), Am.set(dm, 12 + Um.length), Dm.setUint32(28 + Um.length + dm.length, mm.data.length, !1), Am.set(mm.data, 32 + Um.length + dm.length);
              Lm("METADATA_BLOCK_PICTURE", (0, xm.O)(Am))
            }
            break;
          case "raw":
            break;
          default:
            (0, xm.G)(hm)
        }
        if (Hm.raw)
          for (const xm in Hm.raw) {
            const mm = Hm.raw[xm] ?? Hm.raw[xm.toLowerCase()];
            if ("vendor" !== xm && null != mm && !Pm.includes(xm))
              if ("string" === typeof mm) Lm(xm, mm);
              else if (Array.isArray(mm)) {
              if (mm.every((mm => "string" === typeof mm)))
                for (const Hm of mm) Lm(xm, Hm)
            }
          }
        const Fm = new Uint8Array(4);
        (0, xm.dd)(Fm).setUint32(0, Pm.length, !0), dm.splice(2, 0, Fm);
        const bm = dm.reduce(((mm, Hm) => mm + Hm.length), 0),
          am = new Uint8Array(bm);
        let km = 0;
        for (const xm of dm) am.set(xm, km), km += xm.length;
        return am
      },
      im = mm => {
        if (mm.length < 7) return null;
        if (11 !== mm[0] || 119 !== mm[1]) return null;
        const Hm = new Fm.c(mm);
        Hm.skipBits(16), Hm.skipBits(16);
        const Um = Hm.readBits(2);
        if (3 === Um) return null;
        const dm = Hm.readBits(6),
          xm = Hm.readBits(5);
        if (xm > 8) return null;
        const Am = Hm.readBits(3),
          Dm = Hm.readBits(3);
        0 !== (1 & Dm) && 1 !== Dm && Hm.skipBits(2), 0 !== (4 & Dm) && Hm.skipBits(2), 2 === Dm && Hm.skipBits(2);
        return {
          fscod: Um,
          bsid: xm,
          bsmod: Am,
          acmod: Dm,
          lfeon: Hm.readBits(1),
          bitRateCode: Math.floor(dm / 2)
        }
      },
      mH = new Uint8Array([5, 4, 65, 67, 45, 51]),
      HH = new Uint8Array([5, 4, 69, 65, 67, 51]),
      UH = [1, 2, 3, 6],
      dH = mm => {
        if (mm.length < 6) return null;
        if (11 !== mm[0] || 119 !== mm[1]) return null;
        const Hm = new Fm.c(mm);
        Hm.skipBits(16);
        const Um = Hm.readBits(2);
        if (Hm.skipBits(3), 0 !== Um && 2 !== Um) return null;
        const dm = Hm.readBits(11),
          xm = Hm.readBits(2);
        let Am, Pm = 0;
        3 === xm ? (Pm = Hm.readBits(2), Am = 3) : Am = Hm.readBits(2);
        const Lm = Hm.readBits(3),
          hm = Hm.readBits(1),
          bm = Hm.readBits(5);
        if (bm < 11 || bm > 16) return null;
        const am = UH[Am];
        let km;
        km = xm < 3 ? Dm[xm] / 1e3 : Bm[Pm] / 1e3;
        return {
          dataRate: Math.round((dm + 1) * km / (16 * am)),
          substreams: [{
            fscod: xm,
            fscod2: Pm,
            bsid: bm,
            bsmod: 0,
            acmod: Lm,
            lfeon: hm,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      xH = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      AH = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      DH = [16, 16, 20, 20, 0, 24, 24, 0],
      BH = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      PH = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      LH = [32e3, 44100, 48e3, 0],
      FH = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      hH = [512, 1024, 2048, 4096],
      bH = mm => {
        const Hm = aH(mm),
          Um = (0, xm.dd)(mm);
        let dm = Hm ? 4 * Math.ceil(Hm.frameSize / 4) : 0,
          Am = null;
        for (; dm + 4 <= mm.length && 1683496997 === Um.getUint32(dm);) {
          const Hm = kH(mm.subarray(dm));
          if (!Hm) break;
          Am ??= Hm, dm += Hm.frameSize
        }
        if (Hm) return {
          frameSize: Am ? dm : Hm.frameSize,
          sampleRate: Hm.sampleRate,
          numberOfChannels: Hm.numberOfChannels,
          sampleCount: Hm.sampleCount,
          channelLayout: Hm.channelLayout,
          pcmResolution: Hm.pcmResolution,
          bitRate: Hm.bitRate,
          core: Hm,
          hasExtensions: null !== Am
        };
        if (!Am?.asset) return null;
        const {
          asset: Dm
        } = Am;
        return {
          frameSize: dm,
          sampleRate: Dm.sampleRate,
          numberOfChannels: Dm.numberOfChannels,
          sampleCount: Dm.sampleCount,
          channelLayout: Dm.channelLayout,
          pcmResolution: Dm.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      aH = mm => {
        if (mm.length < 18) return null;
        if (127 !== mm[0] || 254 !== mm[1] || 128 !== mm[2] || 1 !== mm[3]) return null;
        const Hm = new Fm.c(mm);
        if (Hm.skipBits(32), Hm.skipBits(1), 31 !== Hm.readBits(5)) return null;
        const Um = Hm.readBits(1),
          dm = Hm.readBits(7) + 1;
        if (dm % 8 !== 0) return null;
        const xm = Hm.readBits(14) + 1;
        if (xm < 96) return null;
        const Am = Hm.readBits(6);
        if (Am >= BH.length) return null;
        const Dm = xH[Hm.readBits(4)];
        if (0 === Dm) return null;
        const Bm = AH[Hm.readBits(5)];
        if (0 !== Hm.readBits(1)) return null;
        Hm.skipBits(4), Hm.skipBits(5);
        const Pm = Hm.readBits(2);
        if (3 === Pm) return null;
        Hm.skipBits(1), Um && Hm.skipBits(16), Hm.skipBits(7);
        const Lm = DH[Hm.readBits(3)];
        if (0 === Lm) return null;
        const hm = 0 !== Pm;
        return {
          frameSize: xm,
          sampleRate: Dm,
          numberOfChannels: BH[Am] + (hm ? 1 : 0),
          sampleCount: 32 * dm,
          channelLayout: PH[Am] | (hm ? 8 : 0),
          amode: Am,
          lfePresent: hm,
          bitRate: Bm,
          pcmResolution: Lm
        }
      },
      kH = mm => {
        if (mm.length < 10) return null;
        if (100 !== mm[0] || 88 !== mm[1] || 32 !== mm[2] || 37 !== mm[3]) return null;
        const Hm = new Fm.c(mm);
        Hm.skipBits(32), Hm.skipBits(8);
        const Um = Hm.readBits(2),
          dm = Hm.readBits(1),
          Am = 8 + 4 * dm,
          Dm = 16 + 4 * dm;
        Hm.skipBits(Am);
        const Bm = Hm.readBits(Dm) + 1,
          Pm = {
            frameSize: Bm,
            asset: null
          };
        if (!Hm.readBits(1)) return Pm;
        const Lm = LH[Hm.readBits(2)],
          hm = 512 * (Hm.readBits(3) + 1);
        Hm.readBits(1) && Hm.skipBits(36);
        const bm = Hm.readBits(3) + 1,
          am = Hm.readBits(3) + 1,
          km = [];
        for (let xm = 0; xm < bm; xm++) km.push(Hm.readBits(Um + 1));
        for (const Fm of km) Hm.skipBits(8 * (0, xm.sc)(Fm));
        if (Hm.readBits(1)) {
          Hm.skipBits(2);
          const mm = Hm.readBits(2) + 1 << 2,
            Um = Hm.readBits(2) + 1;
          Hm.skipBits(Um * mm)
        }
        for (let xm = 0; xm < am; xm++) Hm.skipBits(Dm);
        Hm.skipBits(9), Hm.skipBits(3), Hm.readBits(1) && Hm.skipBits(4), Hm.readBits(1) && Hm.skipBits(24), Hm.readBits(1) && Hm.skipBits(8 * (Hm.readBits(10) + 1));
        const Rm = Hm.readBits(5) + 1,
          lm = FH[Hm.readBits(4)],
          Im = Hm.readBits(8) + 1;
        let Nm = 0;
        if (Hm.readBits(1) && (Im > 2 && Hm.skipBits(1), Im > 6 && Hm.skipBits(1), Hm.readBits(1))) {
          const mm = Hm.readBits(2) + 1 << 2;
          Nm = Hm.readBits(mm)
        }
        return 0 === Lm || Hm.getBitsLeft() < 0 ? Pm : {
          frameSize: Bm,
          asset: {
            sampleRate: lm,
            numberOfChannels: Im,
            sampleCount: Math.round(hm * lm / Lm),
            channelLayout: Nm,
            pcmResolution: Rm
          }
        }
      },
      RH = mm => {
        const Hm = new Uint8Array(20),
          Um = (0, xm.dd)(Hm);
        Um.setUint32(0, mm.sampleRate), Um.setUint32(4, mm.bitRate), Um.setUint32(8, mm.bitRate), Hm[12] = mm.pcmResolution;
        const dm = mm.core && !mm.hasExtensions ? 1 : 0,
          Am = new Fm.c(Hm);
        return Am.seekToByte(13), Am.writeBits(2, Math.max(hH.indexOf(mm.sampleCount), 0)), Am.writeBits(5, dm), Am.writeBits(1, mm.core?.lfePresent ? 1 : 0), Am.writeBits(6, mm.core?.amode ?? 0), Am.writeBits(14, mm.core ? mm.core.frameSize - 1 : 0), Am.writeBits(1, 0), Am.writeBits(3, 0), Am.writeBits(16, mm.channelLayout), Am.writeBits(1, 0), Am.writeBits(1, 0), Am.writeBits(1, 0), Am.writeBits(5, 0), Hm
      }
  },
  43692: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Mm,
      E: () => pm,
      I: () => Zm,
      K: () => jm,
      L: () => tm,
      P: () => Xm,
      S: () => em,
      V: () => Sm,
      X: () => um,
      c: () => Pm,
      d: () => Fm,
      h: () => Bm,
      i: () => qm,
      k: () => Dm,
      m: () => Lm,
      n: () => Am,
      q: () => bm,
      u: () => Qm,
      v: () => sm,
      y: () => Km
    });
    var dm = Um(43696),
      xm = Um(43668);
    const Am = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Dm = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Bm = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Pm = [...Bm, ...Dm],
      Lm = ["webvtt"],
      Fm = [{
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
      hm = [{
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
      bm = [{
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
      am = [{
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
      km = ".01.01.01.01.00",
      Rm = ".0.110.01.01.01.0",
      lm = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Im = ["dtsc", "dtsh", "dtsl", "dtse"],
      Nm = [{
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
      sm = (mm, Hm, Um, dm, Am) => {
        if ("avc" === mm) {
          const mm = 100,
            Am = Math.ceil(Hm / 16) * Math.ceil(Um / 16),
            Dm = Fm.find((mm => Am <= mm.maxMacroblocks && dm <= mm.maxBitrate)) ?? (0, xm._b)(Fm),
            Bm = Dm ? Dm.level : 0;
          return `avc1.${mm.toString(16).padStart(2,"0")}${"00"}${Bm.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === mm) {
          const mm = "",
            Am = 1,
            Dm = "6",
            Bm = Hm * Um,
            Pm = hm.find((mm => Bm <= mm.maxPictureSize && dm <= mm.maxBitrate)) ?? (0, xm._b)(hm),
            Lm = "B0";
          return `hev1.${mm}${Am}.${Dm}.${Pm.tier}${Pm.level}.${Lm}`
        }
        if ("vp8" === mm) return "vp8";
        if ("vp9" === mm) {
          const mm = Hm * Um,
            Am = "08";
          return `vp09.${"00"}.${(bm.find((Hm=>mm<=Hm.maxPictureSize&&dm<=Hm.maxBitrate))??(0,xm._b)(bm)).level.toString().padStart(2,"0")}.${Am}`
        }
        if ("av1" === mm) {
          const mm = 0,
            Am = Hm * Um,
            Dm = am.find((mm => Am <= mm.maxPictureSize && dm <= mm.maxBitrate)) ?? (0, xm._b)(am),
            Bm = "08";
          return `av01.${mm}.${Dm.level.toString().padStart(2,"0")}${Dm.tier}.${Bm}`
        }
        if ("prores" === mm) {
          const mm = 2073600,
            xm = Math.pow(Hm * Um / mm, .95),
            Dm = Nm.filter((mm => mm.alpha === Am));
          let Bm = Dm[0].fourCc,
            Pm = 1 / 0;
          for (const {
              fourCc: Hm,
              bitrate: Um
            }
            of Dm) {
            const mm = Math.abs(Um * xm - dm);
            mm < Pm && (Pm = mm, Bm = Hm)
          }
          return Bm
        }
        throw (0, xm.G)(mm), new TypeError(`Unhandled codec '${String(mm)}'.`)
      },
      pm = mm => {
        const Hm = mm.split(".");
        return [1, 1, Number(Hm[1]), 2, 1, Number(Hm[2]), 3, 1, Number(Hm[3]), 4, 1, Hm[4] ? Number(Hm[4]) : 1]
      },
      Mm = mm => {
        const Hm = mm.split("."),
          Um = Number(Hm[1]),
          dm = Hm[2],
          xm = (Um << 5) + Number(dm.slice(0, -1)),
          Am = "H" === dm.slice(-1) ? 1 : 0,
          Dm = Number(Hm[3]);
        return [129, xm, (Am << 7) + ((8 === Dm ? 0 : 1) << 6) + ((12 === Dm ? 1 : 0) << 5) + ((Hm[4] ? Number(Hm[4]) : 0) << 4) + ((Hm[5] ? Number(Hm[5][0]) : 1) << 3) + ((Hm[5] ? Number(Hm[5][1]) : 1) << 2) + (Hm[5] ? Number(Hm[5][2]) : 0), 0]
      },
      Km = mm => {
        const {
          codec: Hm,
          codecDescription: Um,
          colorSpace: Am,
          avcCodecInfo: Dm,
          hevcCodecInfo: Bm,
          vp9CodecInfo: Pm,
          av1CodecInfo: Lm,
          proresFormat: Fm
        } = mm;
        if ("avc" === Hm) {
          if ((0, xm.H)(null !== mm.avcType), Dm) {
            const Hm = new Uint8Array([Dm.avcProfileIndication, Dm.profileCompatibility, Dm.avcLevelIndication]);
            return `avc${mm.avcType}.${(0,xm.Q)(Hm)}`
          }
          if (!Um || Um.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${mm.avcType}.${(0,xm.Q)(Um.subarray(1,4))}`
        }
        if ("hevc" === Hm) {
          let mm, Hm, dm, Am, Dm, Pm;
          if (Bm) mm = Bm.generalProfileSpace, Hm = Bm.generalProfileIdc, dm = (0, xm.Ac)(Bm.generalProfileCompatibilityFlags), Am = Bm.generalTierFlag, Dm = Bm.generalLevelIdc, Pm = [...Bm.generalConstraintIndicatorFlags];
          else {
            if (!Um || Um.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Bm = (0, xm.dd)(Um),
              Lm = Bm.getUint8(1);
            mm = Lm >> 6 & 3, Hm = 31 & Lm, dm = (0, xm.Ac)(Bm.getUint32(2)), Am = Lm >> 5 & 1, Dm = Bm.getUint8(12), Pm = [];
            for (let mm = 0; mm < 6; mm++) Pm.push(Bm.getUint8(6 + mm))
          }
          let Lm = "hev1.";
          for (Lm += ["", "A", "B", "C"][mm] + Hm, Lm += ".", Lm += dm.toString(16).toUpperCase(), Lm += ".", Lm += 0 === Am ? "L" : "H", Lm += Dm; Pm.length > 0 && 0 === Pm[Pm.length - 1];) Pm.pop();
          return Pm.length > 0 && (Lm += ".", Lm += Pm.map((mm => mm.toString(16).toUpperCase())).join(".")), Lm
        }
        if ("vp8" === Hm) return "vp8";
        if ("vp9" === Hm) {
          if (!Pm) {
            const Hm = mm.width * mm.height;
            let Um = (0, xm._b)(bm).level;
            for (const mm of bm)
              if (Hm <= mm.maxPictureSize) {
                Um = mm.level;
                break
              } return `vp09.00.${Um.toString().padStart(2,"0")}.08`
          }
          let Hm = `vp09.${Pm.profile.toString().padStart(2,"0")}.${Pm.level.toString().padStart(2,"0")}.${Pm.bitDepth.toString().padStart(2,"0")}.${Pm.chromaSubsampling.toString().padStart(2,"0")}`;
          return Hm += `.${Pm.colourPrimaries.toString().padStart(2,"0")}.${Pm.transferCharacteristics.toString().padStart(2,"0")}.${Pm.matrixCoefficients.toString().padStart(2,"0")}.${Pm.videoFullRangeFlag.toString().padStart(2,"0")}`, Hm.endsWith(km) && (Hm = Hm.slice(0, -15)), Hm
        }
        if ("av1" === Hm) {
          if (!Lm) {
            const Hm = mm.width * mm.height;
            let Um = (0, xm._b)(bm).level;
            for (const mm of bm)
              if (Hm <= mm.maxPictureSize) {
                Um = mm.level;
                break
              } return `av01.0.${Um.toString().padStart(2,"0")}M.08`
          }
          const Hm = Lm.profile,
            Um = Lm.level.toString().padStart(2, "0"),
            Dm = Lm.tier ? "H" : "M",
            Bm = Lm.bitDepth.toString().padStart(2, "0"),
            Pm = Lm.monochrome ? "1" : "0",
            Fm = 100 * Lm.chromaSubsamplingX + 10 * Lm.chromaSubsamplingY + 1 * (Lm.chromaSubsamplingX && Lm.chromaSubsamplingY ? Lm.chromaSamplePosition : 0);
          let hm, am, km, lm;
          (0, dm.p)(Lm) ? (hm = Lm.colourPrimaries, am = Lm.transferCharacteristics, km = Lm.matrixCoefficients, lm = Lm.videoFullRangeFlag) : (hm = Am?.primaries ? xm.f[Am.primaries] : 1, am = Am?.transfer ? xm.x[Am.transfer] : 1, km = Am?.matrix ? xm.o[Am.matrix] : 1, lm = Am?.fullRange ? 1 : 0);
          let Im = `av01.${Hm}.${Um}${Dm}.${Bm}`;
          return Im += `.${Pm}.${Fm.toString().padStart(3,"0")}`, Im += `.${hm.toString().padStart(2,"0")}`, Im += `.${am.toString().padStart(2,"0")}`, Im += `.${km.toString().padStart(2,"0")}`, Im += `.${lm}`, Im.endsWith(Rm) && (Im = Im.slice(0, -17)), Im
        }
        if ("prores" === Hm) return Fm ?? "apch";
        throw null !== Hm && (0, xm.G)(Hm), new TypeError(`Unhandled codec '${Hm}'.`)
      },
      Qm = (mm, Hm, Um) => {
        if ("aac" === mm) return Hm >= 2 && Um <= 24e3 ? "mp4a.40.29" : Um <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === mm) return "mp3";
        if ("opus" === mm) return "opus";
        if ("vorbis" === mm) return "vorbis";
        if ("flac" === mm) return "flac";
        if ("ac3" === mm) return "ac-3";
        if ("eac3" === mm) return "ec-3";
        if ("dts" === mm) return "dtsc";
        if (Dm.includes(mm)) return mm;
        throw new TypeError(`Unhandled codec '${mm}'.`)
      },
      qm = 48e3,
      cm = /^pcm-([usf])(\d+)(be)?$/,
      Xm = mm => {
        if ((0, xm.H)(Dm.includes(mm)), "ulaw" === mm) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === mm) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Hm = cm.exec(mm);
        let Um;
        (0, xm.H)(Hm), Um = "u" === Hm[1] ? "unsigned" : "s" === Hm[1] ? "signed" : "float";
        return {
          dataType: Um,
          sampleSize: Number(Hm[2]) / 8,
          littleEndian: "be" !== Hm[3],
          silentValue: "pcm-u8" === mm ? 128 : 0
        }
      },
      tm = mm => mm.startsWith("avc1") || mm.startsWith("avc3") ? "avc" : mm.startsWith("hev1") || mm.startsWith("hvc1") ? "hevc" : "vp8" === mm ? "vp8" : mm.startsWith("vp09") ? "vp9" : mm.startsWith("av01") ? "av1" : lm.includes(mm) ? "prores" : "mp3" === mm || "mp4a.69" === mm || "mp4a.6B" === mm || "mp4a.6b" === mm || "mp4a.40.34" === mm ? "mp3" : mm.startsWith("mp4a.40.") || "mp4a.67" === mm ? "aac" : "opus" === mm || "Opus" === mm ? "opus" : "vorbis" === mm ? "vorbis" : "flac" === mm ? "flac" : "ac-3" === mm || "ac3" === mm ? "ac3" : "ec-3" === mm || "eac3" === mm ? "eac3" : Im.includes(mm) ? "dts" : "ulaw" === mm ? "ulaw" : "alaw" === mm ? "alaw" : cm.test(mm) ? mm : "webvtt" === mm ? "webvtt" : null,
      jm = mm => "avc" === mm ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === mm ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Zm = mm => "aac" === mm ? {
        aac: {
          format: "aac"
        }
      } : "opus" === mm ? {
        opus: {
          format: "opus"
        }
      } : {},
      Cm = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...lm],
      nm = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      om = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      zm = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Jm = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      um = (mm, Hm) => {
        if (!mm) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof mm) throw new TypeError("Video chunk metadata must be an object.");
        if (!mm.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof mm.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof mm.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Cm.some((Hm => mm.decoderConfig.codec.startsWith(Hm)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(mm.decoderConfig.codedWidth) || mm.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(mm.decoderConfig.codedHeight) || mm.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== mm.decoderConfig.displayAspectWidth && (!Number.isInteger(mm.decoderConfig.displayAspectWidth) || mm.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== mm.decoderConfig.displayAspectHeight && (!Number.isInteger(mm.decoderConfig.displayAspectHeight) || mm.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== mm.decoderConfig.displayAspectWidth !== (void 0 !== mm.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== mm.decoderConfig.description && !(0, xm.Bb)(mm.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== mm.decoderConfig.colorSpace) {
          const {
            colorSpace: Hm
          } = mm.decoderConfig;
          if ("object" !== typeof Hm) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Um = Object.keys(xm.f);
          if (null != Hm.primaries && !Um.includes(Hm.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Um.join(", ")}.`);
          const dm = Object.keys(xm.x);
          if (null != Hm.transfer && !dm.includes(Hm.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${dm.join(", ")}.`);
          const Am = Object.keys(xm.o);
          if (null != Hm.matrix && !Am.includes(Hm.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Am.join(", ")}.`);
          if (null != Hm.fullRange && "boolean" !== typeof Hm.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (mm.decoderConfig.codec.startsWith("avc1") || mm.decoderConfig.codec.startsWith("avc3")) {
          if (!nm.test(mm.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (mm.decoderConfig.codec.startsWith("hev1") || mm.decoderConfig.codec.startsWith("hvc1")) {
          if (!om.test(mm.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (mm.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== mm.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (mm.decoderConfig.codec.startsWith("vp09")) {
          if (!zm.test(mm.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (mm.decoderConfig.codec.startsWith("av01")) {
          if (!Jm.test(mm.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (lm.some((Hm => mm.decoderConfig.codec.startsWith(Hm))) && !lm.some((Hm => mm.decoderConfig.codec === Hm))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${lm.join(", ")}.`);
        if (null !== Hm && tm(mm.decoderConfig.codec) !== Hm) throw new TypeError(`Video chunk metadata decoder configuration codec string '${mm.decoderConfig.codec}' does not fit to the track codec '${Hm}'.`)
      },
      Tm = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      em = (mm, Hm) => {
        if (!mm) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof mm) throw new TypeError("Audio chunk metadata must be an object.");
        if (!mm.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof mm.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof mm.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Tm.some((Hm => mm.decoderConfig.codec.startsWith(Hm)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(mm.decoderConfig.sampleRate) || mm.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(mm.decoderConfig.numberOfChannels) || mm.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== mm.decoderConfig.description && !(0, xm.Bb)(mm.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (mm.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== mm.decoderConfig.codec && "mp4a.6B" !== mm.decoderConfig.codec && "mp4a.6b" !== mm.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(mm.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (mm.decoderConfig.codec.startsWith("mp3") || mm.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== mm.decoderConfig.codec && "mp4a.69" !== mm.decoderConfig.codec && "mp4a.6B" !== mm.decoderConfig.codec && "mp4a.6b" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (mm.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (mm.decoderConfig.description && mm.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (mm.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!mm.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (mm.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Hm = 42;
          if (!mm.decoderConfig.description || mm.decoderConfig.description.byteLength < Hm) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (mm.decoderConfig.codec.startsWith("ac-3") || mm.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (mm.decoderConfig.codec.startsWith("ec-3") || mm.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (mm.decoderConfig.codec.startsWith("dts")) {
          if (!Im.includes(mm.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Im.join(", ")}.`)
        } else if ((mm.decoderConfig.codec.startsWith("pcm") || mm.decoderConfig.codec.startsWith("ulaw") || mm.decoderConfig.codec.startsWith("alaw")) && !Dm.includes(mm.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Dm.join(", ")}).`);
        if (null !== Hm && tm(mm.decoderConfig.codec) !== Hm) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${mm.decoderConfig.codec}' does not fit to the track codec '${Hm}'.`)
      },
      Sm = mm => {
        if (!mm) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof mm) throw new TypeError("Subtitle metadata must be an object.");
        if (!mm.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof mm.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof mm.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43738: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => bm,
      h: () => hm,
      i: () => Im,
      m: () => Pm,
      n: () => Nm,
      o: () => Lm,
      s: () => Dm
    });
    var dm = Um(43692),
      xm = Um(43668),
      Am = Um(43743);
    new Map, new Map;
    const Dm = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("Encoding config must be an object.");
        if (!dm.n.includes(mm.codec)) throw new TypeError(`Invalid video codec '${mm.codec}'. Must be one of: ${dm.n.join(", ")}.`);
        const Hm = mm.bitrate;
        if (void 0 === mm.quality && void 0 === Hm) throw new TypeError("config.quality must be provided.");
        if (void 0 !== mm.quality && void 0 !== Hm) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== mm.quality && !(mm.quality instanceof bm)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Hm && !(Hm instanceof bm) && (!Number.isInteger(Hm) || Hm <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== mm.keyFrameInterval && (!Number.isFinite(mm.keyFrameInterval) || mm.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== mm.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(mm.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== mm.transform) {
          if ("object" !== typeof mm.transform || !mm.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== mm.transform.width && (!Number.isInteger(mm.transform.width) || mm.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== mm.transform.height && (!Number.isInteger(mm.transform.height) || mm.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== mm.transform.fit && !["fill", "contain", "cover"].includes(mm.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== mm.transform.width && void 0 !== mm.transform.height && void 0 === mm.transform.fit && !["fill", "contain", "cover"].includes(mm.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== mm.transform.fit && ["fill", "contain", "cover"].includes(mm.sizeChangeBehavior) && mm.transform.fit !== mm.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== mm.transform.rotate && ![0, 90, 180, 270].includes(mm.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== mm.transform.flip && "boolean" !== typeof mm.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== mm.transform.crop && (0, Am.m)(mm.transform.crop, "config.transform."), void 0 !== mm.transform.process && "function" !== typeof mm.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== mm.transform.frameRate && (!Number.isFinite(mm.transform.frameRate) || mm.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== mm.transform.force && "boolean" !== typeof mm.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== mm.onEncodedPacket && "function" !== typeof mm.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== mm.onEncoderConfig && "function" !== typeof mm.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== mm.onEncodedSample && "function" !== typeof mm.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Bm(mm.codec, mm)
      },
      Bm = (mm, Hm) => {
        if (!Hm || "object" !== typeof Hm) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Hm.alpha && !["discard", "keep"].includes(Hm.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Um = Hm.bitrateMode;
        if (void 0 !== Um && !["constant", "variable"].includes(Um)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Hm.latencyMode && !["quality", "realtime"].includes(Hm.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Hm.fullCodecString && "string" !== typeof Hm.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Hm.fullCodecString && (0, dm.L)(Hm.fullCodecString) !== mm) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${mm}).`);
        if (void 0 !== Hm.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Hm.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Hm.scalabilityMode && "string" !== typeof Hm.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Hm.contentHint && "string" !== typeof Hm.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Pm = mm => {
        const Hm = mm.bitrateMode,
          Um = mm.quality._toVideoRateControl(mm.codec, mm.width, mm.height, Hm),
          Am = (Hm, Um, xm) => ({
            codec: mm.fullCodecString ?? (0, dm.v)(mm.codec, mm.width, mm.height, xm, "keep" === mm.alpha),
            width: mm.width,
            height: mm.height,
            displayWidth: mm.squarePixelWidth,
            displayHeight: mm.squarePixelHeight,
            bitrate: Hm,
            bitrateMode: Um,
            alpha: mm.alpha ?? "discard",
            framerate: mm.framerate,
            latencyMode: mm.latencyMode,
            hardwareAcceleration: mm.hardwareAcceleration,
            scalabilityMode: mm.scalabilityMode,
            contentHint: mm.contentHint,
            ...(0, dm.K)(mm.codec)
          }),
          Dm = [];
        return null !== Um.quantizer && Dm.push({
          config: Am(void 0, "quantizer", Um.bitrate),
          quantizer: Um.quantizer
        }), "quantizer" !== Um.bitrateMode && Dm.push({
          config: Am(Um.bitrate, Um.bitrateMode, Um.bitrate),
          quantizer: null
        }), (0, xm.H)(Dm.length > 0), Dm
      },
      Lm = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("Encoding config must be an object.");
        if (!dm.c.includes(mm.codec)) throw new TypeError(`Invalid audio codec '${mm.codec}'. Must be one of: ${dm.c.join(", ")}.`);
        const Hm = mm.bitrate;
        if (void 0 === mm.quality && void 0 === Hm && !dm.k.includes(mm.codec) && "flac" !== mm.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== mm.quality && void 0 !== Hm) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== mm.quality && !(mm.quality instanceof bm)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Hm && !(Hm instanceof bm) && (!Number.isInteger(Hm) || Hm <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== mm.transform) {
          if ("object" !== typeof mm.transform || !mm.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== mm.transform.numberOfChannels && (!Number.isInteger(mm.transform.numberOfChannels) || mm.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== mm.transform.sampleRate && (!Number.isInteger(mm.transform.sampleRate) || mm.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== mm.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(mm.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== mm.transform.process && "function" !== typeof mm.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== mm.onEncodedPacket && "function" !== typeof mm.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== mm.onEncoderConfig && "function" !== typeof mm.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== mm.onEncodedSample && "function" !== typeof mm.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Fm(mm.codec, mm)
      },
      Fm = (mm, Hm) => {
        if (!Hm || "object" !== typeof Hm) throw new TypeError("Encoding options must be an object.");
        const Um = Hm.bitrateMode;
        if (void 0 !== Um && !["constant", "variable"].includes(Um)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Hm.fullCodecString && "string" !== typeof Hm.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Hm.fullCodecString && (0, dm.L)(Hm.fullCodecString) !== mm) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${mm}).`)
      },
      hm = mm => {
        const Hm = mm.bitrateMode;
        return {
          codec: mm.fullCodecString ?? (0, dm.u)(mm.codec, mm.numberOfChannels, mm.sampleRate),
          numberOfChannels: mm.numberOfChannels,
          sampleRate: mm.sampleRate,
          bitrate: mm.quality?._toAudioBitrate(mm.codec),
          bitrateMode: mm.quality?._bitrateMode ?? Hm,
          ...(0, dm.I)(mm.codec)
        }
      };
    class bm {
      constructor(mm) {
        if ("number" !== typeof mm && "string" !== typeof mm || (mm = {
            quality: mm
          }), !mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.bitrateMode && !["constant", "variable"].includes(mm.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in mm) {
          if ("string" === typeof mm.quality ? !(mm.quality in am) : "number" !== typeof mm.quality || Number.isNaN(mm.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== mm.preferBitrate && "boolean" !== typeof mm.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in mm || "quantizer" in mm) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof mm.quality ? am[mm.quality] : mm.quality, this._preferBitrate = mm.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== mm.bitrate && (!Number.isInteger(mm.bitrate) || mm.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== mm.quantizer && (!Number.isInteger(mm.quantizer) || mm.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === mm.bitrate && void 0 === mm.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in mm) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = mm.bitrate, this._quantizer = mm.quantizer
        }
        this._bitrateMode = mm.bitrateMode
      }
      _toVideoRateControl(mm, Hm, Um, dm) {
        const Am = km[mm];
        let Dm, Bm = null,
          Pm = this._bitrateMode ?? dm ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Am)
            if (this._quantizer < Am.min || this._quantizer > Am.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${mm}'; must be between ${Am.min} and ${Am.max}.`)
            } else Bm = this._quantizer, void 0 === this._bitrate && (Pm = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${mm}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Am && !this._preferBitrate && ((0, xm.H)(void 0 !== this._quality), Bm = (0, xm.U)(Math.round((0, xm.$b)(Am.worst, Am.best, this._quality)), Am.min, Am.max));
        if (void 0 !== this._bitrate) Dm = this._bitrate;
        else {
          let dm = this._quality;
          void 0 === dm && ((0, xm.H)(null !== Bm && Am), dm = (0, xm.U)((Bm - Am.worst) / (Am.best - Am.worst), 0, 1)), Dm = lm(mm, Hm, Um, Rm(dm))
        }
        return {
          quantizer: Bm,
          bitrate: Dm,
          bitrateMode: Pm
        }
      }
      _toVideoBitrate(mm, Hm, Um) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, xm.H)(void 0 !== this._quality), lm(mm, Hm, Um, Rm(this._quality)))
      }
      _toAudioBitrate(mm) {
        if (dm.k.includes(mm) || "flac" === mm) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Hm = Rm(this._quality),
          Um = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [mm];
        if (!Um) throw new Error(`Unhandled codec: ${mm}`);
        let xm = Um * Hm;
        if ("aac" === mm) {
          xm = [96e3, 128e3, 16e4, 192e3].reduce(((mm, Hm) => Math.abs(Hm - xm) < Math.abs(mm - xm) ? Hm : mm))
        } else if ("opus" === mm || "vorbis" === mm) xm = Math.max(6e3, xm);
        else if ("mp3" === mm) {
          xm = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((mm, Hm) => Math.abs(Hm - xm) < Math.abs(mm - xm) ? Hm : mm))
        }
        return 1e3 * Math.round(xm / 1e3)
      }
    }
    const am = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      km = {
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
      Rm = mm => .3 * Math.exp(2.5538 * mm),
      lm = (mm, Hm, Um, dm) => {
        const xm = Hm * Um,
          Am = 3e6,
          Dm = Am * Math.pow(xm / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [mm] * dm;
        return 1e3 * Math.ceil(Dm / 1e3)
      },
      Im = (mm, Hm) => "avc" === mm ? {
        avc: {
          quantizer: Hm
        }
      } : "hevc" === mm ? {
        hevc: {
          quantizer: Hm
        }
      } : "vp9" === mm ? {
        vp9: {
          quantizer: Hm
        }
      } : "av1" === mm ? {
        av1: {
          quantizer: Hm
        }
      } : void(0, xm.H)(!1),
      Nm = (mm, Hm) => void 0 !== mm ? mm : void 0 !== Hm ? Hm instanceof bm ? Hm : new bm({
        bitrate: Hm
      }) : void 0
  },
  43704: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm, xm = Um(43668);
    ! function(mm) {
      mm[mm.Silent = 0] = "Silent", mm[mm.Errors = 1] = "Errors", mm[mm.Warnings = 2] = "Warnings", mm[mm.Info = 3] = "Info"
    }(dm || (dm = {}));
    class Am {
      constructor() {}
      static get level() {
        return Am._level
      }
      static set level(mm) {
        if (mm !== dm.Silent && mm !== dm.Errors && mm !== dm.Warnings && mm !== dm.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Am._level = mm
      }
      static get _emitter() {
        return Am._emitterInstance ??= new xm.l
      }
      static on(mm, Hm, Um) {
        return Am._emitter.on(mm, Hm, Um)
      }
      static _error() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        Am._emitter._emit("error", Hm), Am._level >= dm.Errors && console.error(...Hm)
      }
      static _warn() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        Am._emitter._emit("warn", Hm), Am._level >= dm.Warnings && console.warn(...Hm)
      }
      static _info() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        Am._emitter._emit("info", Hm), Am._level >= dm.Info && console.info(...Hm)
      }
    }
    Am._level = dm.Info, Am._emitterInstance = null
  },
  43752: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Lm,
      f: () => Fm,
      j: () => Pm,
      l: () => hm,
      p: () => Dm
    });
    Um(43686);
    var dm = Um(43692);
    Um(43668), Um(43711);
    var xm = Um(43734);
    Um(43743), Um(43738);
    Um(43696), Um(43704), "function" === typeof SuppressedError && SuppressedError;
    class Am {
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
      async _flushAndClose(mm) {}
      close() {
        if (this._closingPromise) return;
        const mm = this._connectedTrack;
        if (!mm) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === mm.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== mm.output.state && "finalized" !== mm.output.state && mm.output._muxer.onTrackClose(mm)
        })()
      }
      async _flushOrWaitForOngoingClose(mm) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(mm), this._closed = !0
        })()
      }
    }
    class Dm extends Am {
      constructor(mm) {
        if (super(), !dm.n.includes(mm)) throw new TypeError(`Invalid video codec '${mm}'. Must be one of: ${dm.n.join(", ")}.`);
        this._codec = mm
      }
    }
    const Bm = (mm, Hm) => {
      if (mm.metadata.hasOnlyKeyPackets && "key" !== Hm.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Pm extends Dm {
      constructor(mm) {
        super(mm)
      }
      add(mm, Hm) {
        if (!(mm instanceof xm.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (mm.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Hm && (!Hm || "object" !== typeof Hm)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Bm(this._connectedTrack, mm), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, mm, Hm)
      }
    }
    class Lm extends Am {
      constructor(mm) {
        if (super(), !dm.c.includes(mm)) throw new TypeError(`Invalid audio codec '${mm}'. Must be one of: ${dm.c.join(", ")}.`);
        this._codec = mm
      }
    }
    class Fm extends Lm {
      constructor(mm) {
        super(mm)
      }
      add(mm, Hm) {
        if (!(mm instanceof xm.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (mm.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Hm && (!Hm || "object" !== typeof Hm)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, mm, Hm)
      }
    }
    class hm extends Am {
      constructor(mm) {
        if (super(), !dm.m.includes(mm)) throw new TypeError(`Invalid subtitle codec '${mm}'. Must be one of: ${dm.m.join(", ")}.`);
        this._codec = mm
      }
    }
  },
  43676: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      e: () => Pm,
      h: () => xm,
      l: () => Bm,
      m: () => Dm,
      n: () => Lm
    });
    var dm = Um(43668);
    class xm {
      constructor(mm, Hm) {
        if (this.data = mm, this.mimeType = Hm, !(mm instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Hm) throw new TypeError("mimeType must be a string.")
      }
    }
    class Am {
      constructor(mm, Hm, Um, dm) {
        if (this.data = mm, this.mimeType = Hm, this.name = Um, this.description = dm, !(mm instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Hm && "string" !== typeof Hm) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Um && "string" !== typeof Um) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== dm && "string" !== typeof dm) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Dm = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("tags must be an object.");
        if (void 0 !== mm.title && "string" !== typeof mm.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== mm.description && "string" !== typeof mm.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== mm.artist && "string" !== typeof mm.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== mm.album && "string" !== typeof mm.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== mm.albumArtist && "string" !== typeof mm.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== mm.trackNumber && (!Number.isInteger(mm.trackNumber) || mm.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== mm.tracksTotal && (!Number.isInteger(mm.tracksTotal) || mm.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== mm.discNumber && (!Number.isInteger(mm.discNumber) || mm.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== mm.discsTotal && (!Number.isInteger(mm.discsTotal) || mm.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== mm.genre && "string" !== typeof mm.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== mm.date && (!(mm.date instanceof Date) || Number.isNaN(mm.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== mm.beatsPerMinute && (!Number.isInteger(mm.beatsPerMinute) || mm.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== mm.lyrics && "string" !== typeof mm.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== mm.images) {
          if (!Array.isArray(mm.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Hm of mm.images) {
            if (!Hm || "object" !== typeof Hm) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Hm.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Hm.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Hm.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== mm.comment && "string" !== typeof mm.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== mm.raw) {
          if (!mm.raw || "object" !== typeof mm.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Hm of Object.values(mm.raw))
            if (null !== Hm && "string" !== typeof Hm && (!Array.isArray(Hm) || !Hm.every((mm => "string" === typeof mm))) && !(Hm instanceof Uint8Array) && !(Hm instanceof xm) && !(Hm instanceof Am) && !(0, dm.Pb)(Hm)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Bm = mm => void 0 === mm.title && void 0 === mm.description && void 0 === mm.artist && void 0 === mm.album && void 0 === mm.albumArtist && void 0 === mm.trackNumber && void 0 === mm.tracksTotal && void 0 === mm.discNumber && void 0 === mm.discsTotal && void 0 === mm.genre && void 0 === mm.beatsPerMinute && void 0 === mm.date && void 0 === mm.lyrics && (!mm.images || 0 === mm.images.length) && void 0 === mm.comment && (void 0 === mm.raw || 0 === Object.keys(mm.raw).length),
      Pm = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Lm = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("disposition must be an object.");
        if (void 0 !== mm.default && "boolean" !== typeof mm.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== mm.primary && "boolean" !== typeof mm.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== mm.forced && "boolean" !== typeof mm.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== mm.original && "boolean" !== typeof mm.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== mm.commentary && "boolean" !== typeof mm.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== mm.hearingImpaired && "boolean" !== typeof mm.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== mm.visuallyImpaired && "boolean" !== typeof mm.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43668: (mm, Hm, Um) => {
    function dm(mm) {
      if (!mm) throw new Error("Assertion failed.")
    }
    Um.d(Hm, {
      $b: () => fm,
      $c: () => tm,
      A: () => wm,
      Ac: () => Tm,
      B: () => XH,
      Bb: () => zm,
      Cb: () => aH,
      D: () => vH,
      Db: () => RH,
      Dc: () => hm,
      Eb: () => hH,
      Ec: () => im,
      G: () => gm,
      Gc: () => Ym,
      H: () => dm,
      Hb: () => xH,
      Jb: () => jm,
      Kc: () => am,
      L: () => em,
      Lc: () => TH,
      Nb: () => Nm,
      O: () => MH,
      Ob: () => qH,
      Pb: () => yH,
      Pc: () => Vm,
      Q: () => um,
      Qb: () => IH,
      Rc: () => Wm,
      S: () => Pm,
      Sb: () => Im,
      Tc: () => Em,
      U: () => Om,
      Vb: () => LH,
      Wc: () => tH,
      Y: () => eH,
      Yb: () => cH,
      Zb: () => sH,
      _: () => NH,
      _b: () => lm,
      _c: () => Xm,
      ad: () => rH,
      bc: () => kH,
      cb: () => om,
      db: () => Rm,
      dd: () => Qm,
      e: () => Jm,
      f: () => Zm,
      fc: () => Gm,
      fd: () => Km,
      gb: () => DH,
      hb: () => Lm,
      hd: () => KH,
      i: () => BH,
      jc: () => km,
      jd: () => jH,
      kb: () => rm,
      l: () => gH,
      mc: () => Dm,
      md: () => SH,
      n: () => Bm,
      o: () => nm,
      ob: () => mH,
      oc: () => QH,
      od: () => Mm,
      p: () => Am,
      sb: () => ym,
      sc: () => UH,
      t: () => AH,
      tb: () => HH,
      uc: () => Sm,
      vc: () => sm,
      x: () => Cm,
      xb: () => pH,
      xc: () => pm,
      z: () => cm
    });
    const xm = Math.PI / 180,
      Am = 180 / Math.PI,
      Dm = mm => {
        const Hm = (mm % 360 + 360) % 360;
        if (0 === Hm || 90 === Hm || 180 === Hm || 270 === Hm) return Hm;
        throw new Error(`Invalid rotation ${mm}.`)
      },
      Bm = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Pm = (mm, Hm, Um) => {
        const [dm, xm, , Am, Dm] = mm, Bm = Math.abs(dm) * Hm + Math.abs(Am) * Um, Pm = Math.abs(xm) * Hm + Math.abs(Dm) * Um;
        return km(km(bm(-Hm / 2, -Um / 2), mm), bm(Bm / 2, Pm / 2))
      },
      Lm = mm => {
        const [Hm, Um] = mm, dm = Math.atan2(Um, Fm(mm) ? -Hm : Hm);
        return Dm(Ym(dm * Am, 90))
      },
      Fm = mm => {
        const [Hm, Um, , dm, xm] = mm;
        return Hm * xm - Um * dm < 0
      },
      hm = mm => {
        const Hm = mm * xm,
          Um = Math.round(Math.cos(Hm)),
          dm = Math.round(Math.sin(Hm));
        return [Um, dm, 0, -dm, Um, 0, 0, 0, 1]
      },
      bm = (mm, Hm) => [1, 0, 0, 0, 1, 0, mm, Hm, 1],
      am = (mm, Hm) => [mm, 0, 0, 0, Hm, 0, 0, 0, 1],
      km = (mm, Hm) => {
        const Um = new Array(9);
        for (let dm = 0; dm < 3; dm++)
          for (let xm = 0; xm < 3; xm++) Um[3 * dm + xm] = mm[3 * dm] * Hm[xm] + mm[3 * dm + 1] * Hm[3 + xm] + mm[3 * dm + 2] * Hm[6 + xm];
        return Um
      },
      Rm = (mm, Hm, Um, dm) => ({
        rotation: Dm(mm + (Hm ? -Um : Um)),
        flip: Hm !== dm
      }),
      lm = mm => mm && mm[mm.length - 1],
      Im = mm => mm >= 0 && mm < 2 ** 32,
      Nm = mm => mm >= -(2 ** 31) && mm < 2 ** 31,
      sm = mm => {
        let Hm = 0;
        for (; 0 === mm.readBits(1) && Hm < 32;) Hm++;
        if (Hm >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Hm) - 1 + mm.readBits(Hm)
      },
      pm = mm => {
        const Hm = sm(mm);
        return 0 === (1 & Hm) ? -(Hm >> 1) : Hm + 1 >> 1
      },
      Mm = (mm, Hm, Um, dm) => {
        for (let xm = Hm; xm < Um; xm++) {
          const Hm = Math.floor(xm / 8);
          let Am = mm[Hm];
          const Dm = 7 - (7 & xm);
          Am &= ~(1 << Dm), Am |= (dm & 1 << Um - xm - 1) >> Um - xm - 1 << Dm, mm[Hm] = Am
        }
      },
      Km = mm => mm.constructor === Uint8Array ? mm : ArrayBuffer.isView(mm) ? new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength) : new Uint8Array(mm),
      Qm = mm => mm.constructor === DataView ? mm : ArrayBuffer.isView(mm) ? new DataView(mm.buffer, mm.byteOffset, mm.byteLength) : new DataView(mm),
      qm = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Hm = new Uint8Array(3 * mm.length);
          let Um = 0;
          for (let dm = 0; dm < mm.length; dm++) {
            let xm = mm.charCodeAt(dm);
            if (xm < 128) Hm[Um++] = xm;
            else if (xm < 2048) Hm[Um++] = 192 | xm >> 6, Hm[Um++] = 128 | 63 & xm;
            else if (xm < 55296 || xm > 57343) Hm[Um++] = 224 | xm >> 12, Hm[Um++] = 128 | xm >> 6 & 63, Hm[Um++] = 128 | 63 & xm;
            else {
              const Am = dm + 1 < mm.length ? mm.charCodeAt(dm + 1) : 0;
              xm < 56320 && Am >= 56320 && Am <= 57343 ? (xm = 65536 + (xm - 55296 << 10) + (Am - 56320), dm++, Hm[Um++] = 240 | xm >> 18, Hm[Um++] = 128 | xm >> 12 & 63, Hm[Um++] = 128 | xm >> 6 & 63, Hm[Um++] = 128 | 63 & xm) : (Hm[Um++] = 239, Hm[Um++] = 191, Hm[Um++] = 189)
            }
          }
          return Hm.slice(0, Um)
        }
      },
      cm = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Hm = mm.trim().toLowerCase();
          if ("utf-8" === Hm || "utf8" === Hm || "unicode-1-1-utf-8" === Hm) this.encoding = "utf-8";
          else if ("utf-16le" === Hm || "utf-16" === Hm) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Hm) throw new RangeError(`The encoding label provided ('${mm}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(mm) {
          const Hm = mm ? Km(mm) : new Uint8Array(0),
            Um = [];
          if ("utf-8" === this.encoding) {
            let mm = Hm.length >= 3 && 239 === Hm[0] && 187 === Hm[1] && 191 === Hm[2] ? 3 : 0;
            for (; mm < Hm.length;) {
              const dm = Hm[mm];
              if (dm < 128) {
                Um.push(dm), mm++;
                continue
              }
              let xm, Am;
              if (dm >= 194 && dm < 224) xm = 1, Am = 31 & dm;
              else if (dm >= 224 && dm < 240) xm = 2, Am = 15 & dm;
              else {
                if (!(dm >= 240 && dm < 245)) {
                  Um.push(65533), mm++;
                  continue
                }
                xm = 3, Am = 7 & dm
              }
              let Dm = 224 === dm ? 160 : 240 === dm ? 144 : 128,
                Bm = 237 === dm ? 159 : 244 === dm ? 143 : 191,
                Pm = 1;
              for (; Pm <= xm; Pm++) {
                const Um = mm + Pm < Hm.length ? Hm[mm + Pm] : 0;
                if (Um < Dm || Um > Bm) break;
                Am = Am << 6 | 63 & Um, Dm = 128, Bm = 191
              }
              mm += Pm, Pm <= xm ? Um.push(65533) : Am >= 65536 ? (Am -= 65536, Um.push(55296 | Am >> 10, 56320 | 1023 & Am)) : Um.push(Am)
            }
          } else {
            const mm = "utf-16le" === this.encoding,
              dm = mm ? 255 : 254,
              xm = mm ? 254 : 255;
            let Am = Hm.length >= 2 && Hm[0] === dm && Hm[1] === xm ? 2 : 0;
            for (; Am + 1 < Hm.length;) {
              const dm = mm ? Hm[Am] | Hm[Am + 1] << 8 : Hm[Am] << 8 | Hm[Am + 1];
              if (Am += 2, dm >= 55296 && dm <= 56319) {
                const xm = Am + 1 < Hm.length ? mm ? Hm[Am] | Hm[Am + 1] << 8 : Hm[Am] << 8 | Hm[Am + 1] : -1;
                xm >= 56320 && xm <= 57343 ? (Um.push(dm, xm), Am += 2) : Um.push(65533)
              } else dm >= 56320 && dm <= 57343 ? Um.push(65533) : Um.push(dm)
            }
            Am < Hm.length && Um.push(65533)
          }
          let dm = "";
          for (let xm = 0; xm < Um.length; xm += 8192) dm += String.fromCharCode(...Um.slice(xm, xm + 8192));
          return dm
        }
      },
      Xm = new cm,
      tm = new qm,
      jm = mm => {
        for (let Hm = 0; Hm < mm.length; Hm++) {
          if (mm.charCodeAt(Hm) > 255) return !1
        }
        return !0
      },
      Zm = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Cm = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      nm = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      om = mm => !mm || null == mm.primaries && null == mm.transfer && null == mm.matrix && null == mm.fullRange,
      zm = mm => mm instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && mm instanceof SharedArrayBuffer || ArrayBuffer.isView(mm);
    class Jm {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let mm;
        const Hm = new Promise((Hm => {
            let Um = !1;
            mm = () => {
              Um || (Hm(), this.pending--, Um = !0)
            }
          })),
          Um = this.currentPromise;
        return this.currentPromise = Hm, this.pending++, await Um, mm
      }
    }
    const um = mm => [...mm].map((mm => mm.toString(16).padStart(2, "0"))).join(""),
      Tm = mm => (mm = (mm = (mm = (mm = (mm = mm >> 1 & 1431655765 | (1431655765 & mm) << 1) >> 2 & 858993459 | (858993459 & mm) << 2) >> 4 & 252645135 | (252645135 & mm) << 4) >> 8 & 16711935 | (16711935 & mm) << 8) >> 16 & 65535 | (65535 & mm) << 16) >>> 0,
      em = (mm, Hm, Um) => {
        let dm = 0,
          xm = mm.length - 1,
          Am = -1;
        for (; dm <= xm;) {
          const Dm = dm + (xm - dm + 1) / 2 | 0;
          Um(mm[Dm]) <= Hm ? (Am = Dm, dm = Dm + 1) : xm = Dm - 1
        }
        return Am
      },
      Sm = () => {
        let mm, Hm;
        return {
          promise: new Promise(((Um, dm) => {
            mm = Um, Hm = dm
          })),
          resolve: mm,
          reject: Hm
        }
      },
      rm = (mm, Hm) => {
        for (let Um = mm.length - 1; Um >= 0; Um--)
          if (Hm(mm[Um])) return Um;
        return -1
      },
      gm = mm => {
        throw new Error(`Unexpected value: ${mm}`)
      },
      ym = (mm, Hm, Um) => {
        const dm = mm.getUint8(Hm),
          xm = mm.getUint8(Hm + 1),
          Am = mm.getUint8(Hm + 2);
        return Um ? dm | xm << 8 | Am << 16 : dm << 16 | xm << 8 | Am
      },
      Em = (mm, Hm, Um, dm) => {
        Um >>>= 0, Um &= 16777215, dm ? (mm.setUint8(Hm, 255 & Um), mm.setUint8(Hm + 1, Um >>> 8 & 255), mm.setUint8(Hm + 2, Um >>> 16 & 255)) : (mm.setUint8(Hm, Um >>> 16 & 255), mm.setUint8(Hm + 1, Um >>> 8 & 255), mm.setUint8(Hm + 2, 255 & Um))
      },
      Vm = (mm, Hm, Um, dm) => {
        (Um = Om(Um, -8388608, 8388607)) < 0 && (Um = Um + 16777216 & 16777215), Em(mm, Hm, Um, dm)
      },
      Wm = (mm, Hm, Um, dm) => {
        dm ? (mm.setUint32(Hm + 0, Um, !0), mm.setInt32(Hm + 4, Math.floor(Um / 2 ** 32), !0)) : (mm.setInt32(Hm + 0, Math.floor(Um / 2 ** 32), !0), mm.setUint32(Hm + 4, Um, !0))
      },
      Om = (mm, Hm, Um) => Math.max(Hm, Math.min(Um, mm)),
      fm = (mm, Hm, Um) => mm + (Hm - mm) * Um,
      Gm = (mm, Hm) => mm - Math.floor(mm / Hm) * Hm,
      wm = "und",
      Ym = (mm, Hm) => Math.round(mm / Hm) * Hm,
      im = (mm, Hm) => Math.round(mm * Hm) / Hm,
      mH = (mm, Hm) => Math.floor(mm * Hm) / Hm,
      HH = mm => {
        let Hm = 0;
        for (; mm;) Hm++, mm >>= 1;
        return Hm
      },
      UH = mm => {
        let Hm = 0;
        for (; 0 !== mm;) mm &= mm - 1, Hm++;
        return Hm
      },
      dH = /^[a-z]{3}$/,
      xH = mm => dH.test(mm),
      AH = 1e6 * (1 + Number.EPSILON),
      DH = (mm, Hm) => {
        const Um = mm < 0 ? -1 : 1;
        let dm = 0,
          xm = 1,
          Am = 1,
          Dm = 0,
          Bm = mm = Math.abs(mm);
        for (;;) {
          const mm = Math.floor(Bm),
            Pm = mm * Am + dm,
            Lm = mm * Dm + xm;
          if (Lm > Hm) return {
            num: Um * Am,
            den: Dm
          };
          if (dm = Am, xm = Dm, Am = Pm, Dm = Lm, Bm = 1 / (Bm - mm), !isFinite(Bm)) break
        }
        return {
          num: Um * Am,
          den: Dm
        }
      };
    class BH {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(mm) {
        return this.currentPromise = this.currentPromise.then(mm)
      }
    }
    let PH = null;
    const LH = () => null !== PH ? PH : PH = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let FH = null;
    const hH = () => null !== FH ? FH : FH = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let bH = null;
    const aH = () => null !== bH ? bH : bH = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const kH = mm => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${mm} is not available in this environment.` : `${mm} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      RH = mm => mm instanceof DOMException && "QuotaExceededError" === mm.name && /reclaimed/i.test(mm.message),
      lH = (async () => {})().constructor,
      IH = mm => mm instanceof lH || mm instanceof Promise || "function" === typeof mm?.then,
      NH = (mm, Hm) => -1 !== mm ? mm : Hm,
      sH = function*(mm) {
        for (const Hm in mm) {
          const Um = mm[Hm];
          void 0 !== Um && (yield {
            key: Hm,
            value: Um
          })
        }
      },
      pH = mm => {
        switch (mm.toLowerCase()) {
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
      MH = mm => {
        let Hm = "";
        for (let Um = 0; Um < mm.length; Um++) Hm += String.fromCharCode(mm[Um]);
        return btoa(Hm)
      },
      KH = (mm, Hm) => {
        if (mm.length !== Hm.length) return !1;
        for (let Um = 0; Um < mm.length; Um++)
          if (mm[Um] !== Hm[Um]) return !1;
        return !0
      },
      QH = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      qH = mm => "number" === typeof mm && !Number.isNaN(mm),
      cH = (mm, Hm) => {
        if (Hm.includes("://")) return Hm;
        if (mm.includes("://")) {
          const Hm = mm.indexOf("?"); - 1 !== Hm && (mm = mm.slice(0, Hm))
        }
        let Um;
        if (Hm.startsWith("/")) {
          const dm = mm.indexOf("://");
          if (-1 === dm) Um = Hm;
          else {
            const xm = mm.indexOf("/", dm + 3);
            Um = -1 === xm ? mm + Hm : mm.slice(0, xm) + Hm
          }
        } else {
          const dm = mm.lastIndexOf("/");
          Um = -1 === dm ? Hm : mm.slice(0, dm + 1) + Hm
        }
        let dm = "";
        const xm = Um.indexOf("://");
        if (-1 !== xm) {
          const mm = Um.indexOf("/", xm + 3); - 1 !== mm && (dm = Um.slice(0, mm), Um = Um.slice(mm))
        }
        const Am = Um.split("/"),
          Dm = [];
        for (const Bm of Am) ".." === Bm ? Dm.pop() : "." !== Bm && Dm.push(Bm);
        return dm + Dm.join("/")
      },
      vH = (mm, Hm) => {
        let Um = -1,
          dm = 1 / 0;
        for (let xm = 0; xm < mm.length; xm++) {
          const Am = Hm(mm[xm]);
          Am < dm && (dm = Am, Um = xm)
        }
        return Um
      },
      XH = (mm, Hm) => {
        let Um = -1,
          dm = -1 / 0;
        for (let xm = 0; xm < mm.length; xm++) {
          const Am = Hm(mm[xm]);
          Am > dm && (dm = Am, Um = xm)
        }
        return Um
      },
      tH = mm => {
        dm(Number.isInteger(mm.num)), dm(Number.isInteger(mm.den)), dm(0 !== mm.den);
        let Hm = Math.abs(mm.num),
          Um = Math.abs(mm.den);
        for (; 0 !== Um;) {
          const mm = Hm % Um;
          Hm = Um, Um = mm
        }
        const xm = Hm || 1;
        return {
          num: mm.num / xm,
          den: mm.den / xm
        }
      },
      jH = (mm, Hm) => {
        if ("object" !== typeof mm || !mm) throw new TypeError(`${Hm} must be an object.`);
        if (!Number.isInteger(mm.left) || mm.left < 0) throw new TypeError(`${Hm}.left must be a non-negative integer.`);
        if (!Number.isInteger(mm.top) || mm.top < 0) throw new TypeError(`${Hm}.top must be a non-negative integer.`);
        if (!Number.isInteger(mm.width) || mm.width < 0) throw new TypeError(`${Hm}.width must be a non-negative integer.`);
        if (!Number.isInteger(mm.height) || mm.height < 0) throw new TypeError(`${Hm}.height must be a non-negative integer.`)
      };
    let ZH, CH = 1;
    const nH = new Map,
      oH = new Map,
      zH = () => "undefined" === typeof window,
      JH = () => {
        const mm = new Map,
          Hm = new Map;
        self.onmessage = Um => {
          const dm = Um.data;
          switch (dm.type) {
            case "set-timeout": {
              const Hm = setTimeout((() => {
                mm.delete(dm.timerId), self.postMessage({
                  type: "fire",
                  timerId: dm.timerId
                })
              }), dm.delay);
              mm.set(dm.timerId, Hm)
            }
            break;
            case "set-interval": {
              const mm = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: dm.timerId
                })
              }), dm.delay);
              Hm.set(dm.timerId, mm)
            }
            break;
            case "clear-timeout": {
              const Hm = mm.get(dm.timerId);
              void 0 !== Hm && (clearTimeout(Hm), mm.delete(dm.timerId))
            }
            break;
            case "clear-interval": {
              const mm = Hm.get(dm.timerId);
              void 0 !== mm && (clearInterval(mm), Hm.delete(dm.timerId))
            }
          }
        }
      },
      uH = () => {
        if (ZH) return ZH;
        const mm = `(${JH.toString()})();`,
          Hm = URL.createObjectURL(new Blob([mm], {
            type: "text/javascript"
          }));
        return ZH = new Worker(Hm), URL.revokeObjectURL(Hm), ZH.onmessage = mm => {
          const Hm = mm.data,
            Um = nH.get(Hm.timerId);
          if (Um) return nH.delete(Hm.timerId), void Um();
          const dm = oH.get(Hm.timerId);
          dm && dm()
        }, ZH
      },
      TH = (mm, Hm) => {
        if (zH()) return {
          id: setInterval(mm, Hm)
        };
        const Um = CH++;
        return oH.set(Um, (() => {
          mm()
        })), uH().postMessage({
          type: "set-interval",
          timerId: Um,
          delay: Hm
        }), {
          id: Um
        }
      },
      eH = mm => {
        zH() ? clearInterval(mm.id) : (dm("number" === typeof mm.id), oH.delete(mm.id), uH().postMessage({
          type: "clear-interval",
          timerId: mm.id
        }))
      },
      SH = mm => new Promise((Hm => setTimeout(Hm, mm))),
      rH = mm => Array.isArray(mm) ? mm : [mm];
    class gH {
      constructor() {
        this._listeners = new Map
      }
      on(mm, Hm, Um) {
        this._listeners.has(mm) || this._listeners.set(mm, new Set);
        const dm = {
          fn: Hm,
          once: Um?.once ?? !1
        };
        return this._listeners.get(mm).add(dm), () => {
          this._listeners.get(mm)?.delete(dm)
        }
      }
      _emit() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        const [dm, xm] = Hm, Am = this._listeners.get(dm);
        if (Am)
          for (const Bm of Am) {
            try {
              Bm.fn(xm)
            } catch (Dm) {
              console.error(Dm)
            }
            Bm.once && Am.delete(Bm)
          }
      }
    }
    const yH = mm => null !== mm && "object" === typeof mm && Object.getPrototypeOf(mm) === Object.prototype && Object.values(mm).every((mm => "string" === typeof mm))
  },
  43683: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => uU,
      f: () => TU,
      g: () => JU,
      j: () => oU,
      m: () => SU
    });
    var dm = Um(43686),
      xm = Um(43692);
    var Am;
    ! function(mm) {
      mm[mm.FrameCount = 1] = "FrameCount", mm[mm.FileSize = 2] = "FileSize", mm[mm.Toc = 4] = "Toc"
    }(Am || (Am = {}));
    var Dm = Um(43704),
      Bm = Um(43668);
    class Pm {
      constructor(mm, Hm, Um, dm, xm) {
        this.bytes = mm, this.view = Hm, this.offset = Um, this.start = dm, this.end = xm, this.bufferPos = dm - Um
      }
      static tempFromBytes(mm) {
        return new Pm(mm, (0, Bm.dd)(mm), 0, 0, mm.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(mm) {
        this.bufferPos = mm - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(mm) {
        this.bufferPos += mm
      }
      slice(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - mm;
        if (mm < this.start || mm + Hm > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Pm(this.bytes, this.view, this.offset, mm, mm + Hm)
      }
    }
    const Lm = (mm, Hm) => {
        if (mm.filePos < mm.start || mm.filePos + Hm > mm.end) throw new RangeError(`Tried reading [${mm.filePos}, ${mm.filePos+Hm}), but slice is [${mm.start}, ${mm.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Fm = (mm, Hm) => {
        Lm(mm, Hm);
        const Um = mm.bytes.subarray(mm.bufferPos, mm.bufferPos + Hm);
        return mm.bufferPos += Hm, Um
      };
    var hm, bm;
    ! function(mm) {
      mm[mm.Unsynchronisation = 128] = "Unsynchronisation", mm[mm.ExtendedHeader = 64] = "ExtendedHeader", mm[mm.ExperimentalIndicator = 32] = "ExperimentalIndicator", mm[mm.Footer = 16] = "Footer"
    }(hm || (hm = {})),
    function(mm) {
      mm[mm.ISO_8859_1 = 0] = "ISO_8859_1", mm[mm.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", mm[mm.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", mm[mm.UTF_8 = 3] = "UTF_8"
    }(bm || (bm = {}));
    var am = Um(43676);
    class km {
      constructor(mm) {
        this.mutex = new Bm.e, this.trackTimestampInfo = new WeakMap, this.output = mm
      }
      onTrackClose(mm) {}
      validateTimestamp(mm, Hm, Um) {
        let dm = this.trackTimestampInfo.get(mm);
        if (dm) {
          if (Um && (dm.maxTimestampBeforeLastKeyPacket = dm.maxTimestamp), null !== dm.maxTimestampBeforeLastKeyPacket && Hm < dm.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Hm}s, but largest timestamp is ${dm.maxTimestampBeforeLastKeyPacket}s.`);
          dm.maxTimestamp = Math.max(dm.maxTimestamp, Hm)
        } else {
          if (!Um) throw new Error("First packet must be a key packet.");
          dm = {
            maxTimestamp: Hm,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(mm, dm)
        }
      }
    }
    var Rm = Um(43696),
      lm = Um(43689);
    var Im = Um(43711),
      Nm = Um(43707);
    class sm {
      constructor(mm) {
        this.writer = mm, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(mm) {
        this.helperView.setUint32(0, mm, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(mm) {
        this.helperView.setUint32(0, Math.floor(mm / 2 ** 32), !1), this.helperView.setUint32(4, mm, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(mm) {
        for (let Hm = 0; Hm < mm.length; Hm++) this.helperView.setUint8(Hm % 8, mm.charCodeAt(Hm)), Hm % 8 === 7 && this.writer.write(this.helper);
        mm.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, mm.length % 8))
      }
      writeBox(mm) {
        if (this.offsets.set(mm, this.writer.getPos()), mm.contents && !mm.children) this.writeBoxHeader(mm, mm.size ?? mm.contents.byteLength + 8), this.writer.write(mm.contents);
        else {
          const Hm = this.writer.getPos();
          if (this.writeBoxHeader(mm, 0), mm.contents && this.writer.write(mm.contents), mm.children)
            for (const xm of mm.children) xm && this.writeBox(xm);
          const Um = this.writer.getPos(),
            dm = mm.size ?? Um - Hm;
          this.writer.seek(Hm), this.writeBoxHeader(mm, dm), this.writer.seek(Um)
        }
      }
      writeBoxHeader(mm, Hm) {
        this.writeU32(mm.largeSize ? 1 : Hm), this.writeAscii(mm.type), mm.largeSize && this.writeU64(Hm)
      }
      measureBoxHeader(mm) {
        return 8 + (mm.largeSize ? 8 : 0)
      }
      patchBox(mm) {
        const Hm = this.offsets.get(mm);
        (0, Bm.H)(void 0 !== Hm);
        const Um = this.writer.getPos();
        this.writer.seek(Hm), this.writeBox(mm), this.writer.seek(Um)
      }
      measureBox(mm) {
        if (mm.contents && !mm.children) {
          return this.measureBoxHeader(mm) + mm.contents.byteLength
        } {
          let Hm = this.measureBoxHeader(mm);
          if (mm.contents && (Hm += mm.contents.byteLength), mm.children)
            for (const Um of mm.children) Um && (Hm += this.measureBox(Um));
          return Hm
        }
      }
    }
    const pm = new Uint8Array(8),
      Mm = new DataView(pm.buffer),
      Km = mm => [(mm % 256 + 256) % 256],
      Qm = mm => (Mm.setUint16(0, mm, !1), [pm[0], pm[1]]),
      qm = mm => (Mm.setInt16(0, mm, !1), [pm[0], pm[1]]),
      cm = mm => (Mm.setUint32(0, mm, !1), [pm[1], pm[2], pm[3]]),
      Xm = mm => (Mm.setUint32(0, mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
      tm = mm => (Mm.setInt32(0, mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
      jm = mm => (Mm.setUint32(0, Math.floor(mm / 2 ** 32), !1), Mm.setUint32(4, mm, !1), [pm[0], pm[1], pm[2], pm[3], pm[4], pm[5], pm[6], pm[7]]),
      Zm = mm => (Mm.setInt32(0, Math.floor(mm / 2 ** 32), !1), Mm.setUint32(4, mm, !1), [pm[0], pm[1], pm[2], pm[3], pm[4], pm[5], pm[6], pm[7]]),
      Cm = mm => (Mm.setInt16(0, 256 * mm, !1), [pm[0], pm[1]]),
      nm = mm => (Mm.setInt32(0, 65536 * mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
      om = mm => (Mm.setInt32(0, 2 ** 30 * mm, !1), [pm[0], pm[1], pm[2], pm[3]]),
      zm = (mm, Hm) => {
        const Um = [];
        let dm = mm;
        do {
          let mm = 127 & dm;
          dm >>= 7, Um.length > 0 && (mm |= 128), Um.push(mm), void 0 !== Hm && Hm--
        } while (dm > 0 || Hm);
        return Um.reverse()
      },
      Jm = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Um = Array(mm.length).fill(null).map(((Hm, Um) => mm.charCodeAt(Um)));
        return Hm && Um.push(0), Um
      },
      um = mm => [nm(mm[0]), nm(mm[1]), om(mm[2]), nm(mm[3]), nm(mm[4]), om(mm[5]), nm(mm[6]), nm(mm[7]), om(mm[8])],
      Tm = (mm, Hm, Um) => ({
        type: mm,
        contents: Hm && new Uint8Array(Hm.flat(10)),
        children: Um
      }),
      em = (mm, Hm, Um, dm, xm) => Tm(mm, [Km(Hm), cm(Um), dm ?? []], xm),
      Sm = () => Tm("styp", [Jm("iso5"), Xm(0), Jm("iso5"), Jm("iso6"), Jm("mp41"), Jm("cmfc"), Jm("dash")]),
      rm = (mm, Hm) => {
        const Um = Math.max(0, mm.minWrittenTimestamp);
        let dm = Math.max(0, mm.maxWrittenEndTimestamp - Um);
        return Number.isFinite(dm) || (dm = 0), em("sidx", 1, 0, [Xm(1), Xm(hU), jm(aU(Um, hU)), jm(0), Qm(0), Qm(1), Xm(2147483647 & Hm), Xm(aU(dm, hU)), Xm(0)])
      },
      gm = mm => ({
        type: "mdat",
        largeSize: mm
      }),
      ym = mm => Tm("moov", void 0, [Em(mm.creationTime, mm.trackDatas), ...mm.trackDatas.map((Hm => Vm(Hm, mm.creationTime))), mm.isFragmented ? CH(mm.trackDatas) : null, WH(mm)]),
      Em = (mm, Hm) => {
        const Um = Math.max(0, ...Hm.map((mm => Math.max(0, aU(kU(mm), hU) + aU(mm.startTimestampOffset ?? 0, hU))))),
          dm = Math.max(0, ...Hm.map((mm => mm.track.id))) + 1,
          xm = !(0, Bm.Sb)(mm) || !(0, Bm.Sb)(Um),
          Am = xm ? jm : Xm;
        return em("mvhd", +xm, 0, [Am(mm), Am(mm), Xm(hU), Am(Um), nm(1), Cm(1), Array(10).fill(0), um(Bm.n), Array(24).fill(0), Xm(dm)])
      },
      Vm = (mm, Hm) => {
        const Um = bU(mm),
          dm = null !== mm.startTimestampOffset && 0 !== mm.startTimestampOffset;
        return Tm("trak", void 0, [Wm(mm, Hm), dm ? Om(mm) : null, fm(mm, Hm), void 0 !== Um.name ? Tm("udta", void 0, [Tm("name", [...Bm.$c.encode(Um.name)])]) : null])
      },
      Wm = (mm, Hm) => {
        const Um = Math.max(0, aU(kU(mm), hU) + aU(mm.startTimestampOffset ?? 0, hU)),
          dm = !(0, Bm.Sb)(Hm) || !(0, Bm.Sb)(Um),
          xm = dm ? jm : Xm;
        let Am;
        if ("video" === mm.type && mm.track.metadata.transformationMatrix) Am = mm.track.metadata.transformationMatrix;
        else if ("video" === mm.type) {
          const {
            rotation: Hm,
            flip: Um
          } = mm.track.metadata, dm = (0, Bm.jc)((0, Bm.Dc)(Hm ?? 0), (0, Bm.Kc)(Um ? -1 : 1, 1));
          Am = (0, Bm.S)(dm, mm.info.width, mm.info.height)
        } else Am = Bm.n;
        let Dm = 2;
        !1 !== mm.track.metadata.disposition?.default && (Dm |= 1);
        const Pm = "video" === mm.type ? 0 : "audio" === mm.type ? 1 : "subtitle" === mm.type ? 2 : (0, Bm.G)(mm);
        return em("tkhd", +dm, Dm, [xm(Hm), xm(Hm), Xm(mm.track.id), Xm(0), xm(Um), Array(8).fill(0), Qm(0), Qm(Pm), Cm("audio" === mm.type ? 1 : 0), Qm(0), um(Am), nm("video" === mm.type ? mm.info.width : 0), nm("video" === mm.type ? mm.info.height : 0)])
      },
      Om = mm => {
        const Hm = mm.startTimestampOffset;
        if ((0, Bm.H)(null !== Hm), Hm > 0) {
          const Um = aU(Hm, hU),
            dm = aU(kU(mm), hU),
            xm = !(0, Bm.Sb)(Um) || !(0, Bm.Sb)(dm),
            Am = xm ? jm : Xm,
            Dm = xm ? Zm : tm;
          return Tm("edts", void 0, [em("elst", xm ? 1 : 0, 0, [Xm(2), Am(Um), Dm(-1), nm(1), Am(dm), Dm(0), nm(1)])])
        } {
          const Um = aU(-Hm, mm.timescale),
            dm = Math.max(0, aU(kU(mm), hU) + aU(Hm, hU)),
            xm = !(0, Bm.Nb)(Um) || !(0, Bm.Sb)(dm),
            Am = xm ? jm : Xm,
            Dm = xm ? Zm : tm;
          return Tm("edts", void 0, [em("elst", xm ? 1 : 0, 0, [Xm(1), Am(dm), Dm(Um), nm(1)])])
        }
      },
      fm = (mm, Hm) => Tm("mdia", void 0, [Gm(mm, Hm), im(!0, wm[mm.type], Ym[mm.type]), mH(mm)]),
      Gm = (mm, Hm) => {
        const Um = aU(kU(mm), mm.timescale),
          dm = !(0, Bm.Sb)(Hm) || !(0, Bm.Sb)(Um),
          xm = dm ? jm : Xm;
        return em("mdhd", +dm, 0, [xm(Hm), xm(Hm), Xm(mm.timescale), xm(Um), Qm(BU(mm.track.metadata.languageCode ?? Bm.A)), Qm(0)])
      },
      wm = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Ym = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      im = function(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return em("hdlr", 0, 0, [mm ? Jm("mhlr") : Xm(0), Jm(Hm), Jm(dm), Xm(0), Xm(0), Jm(Um, !0)])
      },
      mH = mm => Tm("minf", void 0, [HH[mm.type](), UH(), AH(mm)]),
      HH = {
        video: () => em("vmhd", 0, 1, [Qm(0), Qm(0), Qm(0), Qm(0)]),
        audio: () => em("smhd", 0, 0, [Qm(0), Qm(0)]),
        subtitle: () => em("nmhd", 0, 0)
      },
      UH = () => Tm("dinf", void 0, [dH()]),
      dH = () => em("dref", 0, 0, [Xm(1)], [xH()]),
      xH = () => em("url ", 0, 1),
      AH = mm => {
        const Hm = mm.compositionTimeOffsetTable.length > 1 || mm.compositionTimeOffsetTable.some((mm => 0 !== mm.sampleCompositionTimeOffset));
        return Tm("stbl", void 0, [DH(mm), qH(mm), Hm ? jH(mm) : null, Hm ? ZH(mm) : null, vH(mm), XH(mm), tH(mm), cH(mm)])
      },
      DH = mm => {
        let Hm;
        if ("video" === mm.type) Hm = BH(HU(mm.track.source._codec, mm.info.decoderConfig.codec), mm);
        else if ("audio" === mm.type) {
          const Um = dU(mm.track.source._codec, mm.info.decoderConfig.codec, mm.muxer.isQuickTime);
          (0, Bm.H)(Um), Hm = bH(Um, mm)
        } else "subtitle" === mm.type && (Hm = QH(AU[mm.track.source._codec], mm));
        return (0, Bm.H)(Hm), em("stsd", 0, 0, [Xm(1)], [Hm])
      },
      BH = (mm, Hm) => Tm(mm, [Array(6).fill(0), Qm(1), Qm(0), Qm(0), Array(12).fill(0), Qm(Hm.info.width), Qm(Hm.info.height), Xm(4718592), Xm(4718592), Xm(0), Qm(1), Km(Nm.b.length), Jm(Nm.b), Array(31 - Nm.b.length).fill(0), Qm(Hm.info.hasAlphaChannel ? 32 : 24), qm(65535)], [UU[Hm.track.source._codec]?.(Hm) ?? null, LH(Hm), (0, Bm.cb)(Hm.info.decoderConfig.colorSpace) ? null : FH(Hm), PH(Hm)]),
      PH = mm => 0 === mm.avgBitrate && 0 === mm.maxBitrate ? null : Tm("btrt", [Xm(0), Xm(mm.maxBitrate), Xm(mm.avgBitrate)]),
      LH = mm => mm.info.pixelAspectRatio.num === mm.info.pixelAspectRatio.den ? null : Tm("pasp", [Xm(mm.info.pixelAspectRatio.num), Xm(mm.info.pixelAspectRatio.den)]),
      FH = mm => {
        const Hm = mm.info.decoderConfig.colorSpace;
        return Tm("colr", [Jm(mm.muxer.isQuickTime ? "nclc" : "nclx"), Qm(null != Hm?.primaries ? Bm.f[Hm.primaries] : 2), Qm(null != Hm?.transfer ? Bm.x[Hm.transfer] : 2), Qm(null != Hm?.matrix ? Bm.o[Hm.matrix] : 2), mm.muxer.isQuickTime ? [] : Km((Hm?.fullRange ? 1 : 0) << 7)])
      },
      hH = mm => {
        if (!mm.info.decoderConfig) return null;
        const Hm = mm.info.decoderConfig,
          Um = Hm.codec.split("."),
          dm = Number(Um[1]),
          xm = Number(Um[2]),
          Am = (Number(Um[3]) << 4) + ((Um[4] ? Number(Um[4]) : 1) << 1) + (Um[8] ? Number(Um[8]) : Number(Hm.colorSpace?.fullRange ?? 0)),
          Dm = Um[5] ? Number(Um[5]) : Hm.colorSpace?.primaries ? Bm.f[Hm.colorSpace.primaries] : 1,
          Pm = Um[6] ? Number(Um[6]) : Hm.colorSpace?.transfer ? Bm.x[Hm.colorSpace.transfer] : 1,
          Lm = Um[7] ? Number(Um[7]) : Hm.colorSpace?.matrix ? Bm.o[Hm.colorSpace.matrix] : 1;
        return em("vpcC", 1, 0, [Km(dm), Km(xm), Km(Am), Km(Dm), Km(Pm), Km(Lm), Qm(0)])
      },
      bH = (mm, Hm) => {
        let Um, dm = 0,
          Am = 16;
        const Dm = xm.k.includes(Hm.track.source._codec);
        if (Dm) {
          const mm = Hm.track.source._codec,
            {
              sampleSize: Um
            } = (0, xm.P)(mm);
          Am = 8 * Um, Am > 16 && (dm = 1)
        }
        if (Hm.muxer.isQuickTime && (dm = 1), 0 === dm) Um = [Array(6).fill(0), Qm(1), Qm(dm), Qm(0), Xm(0), Qm(Hm.info.numberOfChannels), Qm(Am), Qm(0), Qm(0), Qm(Hm.info.sampleRate < 65536 ? Hm.info.sampleRate : 0), Qm(0)];
        else {
          const mm = Dm ? 0 : -2;
          Um = [Array(6).fill(0), Qm(1), Qm(dm), Qm(0), Xm(0), Qm(Hm.info.numberOfChannels), Qm(Math.min(Am, 16)), qm(mm), Qm(0), Qm(Hm.info.sampleRate < 65536 ? Hm.info.sampleRate : 0), Qm(0), Dm ? [Xm(1), Xm(Am / 8), Xm(Hm.info.numberOfChannels * Am / 8)] : [Xm(0), Xm(0), Xm(0)], Xm(2)]
        }
        return Tm(mm, Um, [xU(Hm.track.source._codec, Hm.muxer.isQuickTime)?.(Hm) ?? null, PH(Hm)])
      },
      aH = mm => {
        let Hm;
        switch (mm.track.source._codec) {
          case "aac":
            Hm = 64;
            break;
          case "mp3":
            Hm = 107;
            break;
          case "vorbis":
            Hm = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${mm.track.source._codec}`)
        }
        let Um = [...Km(Hm), ...Km(21), ...cm(0), ...Xm(mm.maxBitrate), ...Xm(mm.avgBitrate)];
        if (mm.info.decoderConfig.description) {
          const Hm = (0, Bm.fd)(mm.info.decoderConfig.description);
          Um = [...Um, ...Km(5), ...zm(Hm.byteLength), ...Hm]
        }
        return Um = [...Qm(1), ...Km(0), ...Km(4), ...zm(Um.length), ...Um, ...Km(6), ...Km(1), ...Km(2)], Um = [...Km(3), ...zm(Um.length), ...Um], em("esds", 0, 0, Um)
      },
      kH = mm => Tm("wave", void 0, [RH(mm), lH(mm), Tm("\0\0\0\0")]),
      RH = mm => Tm("frma", [Jm(dU(mm.track.source._codec, mm.info.decoderConfig.codec, mm.muxer.isQuickTime))]),
      lH = mm => {
        const {
          littleEndian: Hm
        } = (0, xm.P)(mm.track.source._codec);
        return Tm("enda", [Qm(+Hm)])
      },
      IH = mm => {
        let Hm = mm.info.numberOfChannels,
          Um = 3840,
          dm = mm.info.sampleRate,
          xm = 0,
          Am = 0,
          Dm = new Uint8Array(0);
        const Pm = mm.info.decoderConfig?.description;
        if (Pm) {
          (0, Bm.H)(Pm.byteLength >= 18);
          const mm = (0, Bm.fd)(Pm),
            Lm = (0, Rm.mb)(mm);
          Hm = Lm.outputChannelCount, Um = Lm.preSkip, dm = Lm.inputSampleRate, xm = Lm.outputGain, Am = Lm.channelMappingFamily, Lm.channelMappingTable && (Dm = Lm.channelMappingTable)
        }
        return Tm("dOps", [Km(0), Km(Hm), Qm(Um), Xm(dm), qm(xm), Km(Am), ...Dm])
      },
      NH = mm => {
        const Hm = mm.info.decoderConfig?.description;
        (0, Bm.H)(Hm);
        const Um = (0, Bm.fd)(Hm);
        return em("dfLa", 0, 0, [...Um.subarray(4)])
      },
      sH = mm => {
        const {
          littleEndian: Hm,
          sampleSize: Um
        } = (0, xm.P)(mm.track.source._codec);
        return em("pcmC", 0, 0, [Km(+Hm), Km(8 * Um)])
      },
      pH = mm => {
        (0, Bm.H)(mm.info.primingPacket);
        const Hm = (0, Rm.bb)(mm.info.primingPacket.data);
        if (!Hm) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Um = new Uint8Array(3),
          dm = new lm.c(Um);
        return dm.writeBits(2, Hm.fscod), dm.writeBits(5, Hm.bsid), dm.writeBits(3, Hm.bsmod), dm.writeBits(3, Hm.acmod), dm.writeBits(1, Hm.lfeon), dm.writeBits(5, Hm.bitRateCode), dm.writeBits(5, 0), Tm("dac3", [...Um])
      },
      MH = mm => {
        (0, Bm.H)(mm.info.primingPacket);
        const Hm = (0, Rm.ib)(mm.info.primingPacket.data);
        if (!Hm) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Um = 16;
        for (const Dm of Hm.substreams) Um += 23, Dm.numDepSub > 0 ? Um += 9 : Um += 1;
        const dm = Math.ceil(Um / 8),
          xm = new Uint8Array(dm),
          Am = new lm.c(xm);
        Am.writeBits(13, Hm.dataRate), Am.writeBits(3, Hm.substreams.length - 1);
        for (const Dm of Hm.substreams) Am.writeBits(2, Dm.fscod), Am.writeBits(5, Dm.bsid), Am.writeBits(1, 0), Am.writeBits(1, 0), Am.writeBits(3, Dm.bsmod), Am.writeBits(3, Dm.acmod), Am.writeBits(1, Dm.lfeon), Am.writeBits(3, 0), Am.writeBits(4, Dm.numDepSub), Dm.numDepSub > 0 ? Am.writeBits(9, Dm.chanLoc) : Am.writeBits(1, 0);
        return Tm("dec3", [...xm])
      },
      KH = mm => {
        (0, Bm.H)(mm.info.primingPacket);
        const Hm = (0, Rm.fb)(mm.info.primingPacket.data);
        if (!Hm) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Tm("ddts", [...(0, Rm.s)(Hm)])
      },
      QH = (mm, Hm) => Tm(mm, [Array(6).fill(0), Qm(1)], [DU[Hm.track.source._codec](Hm), PH(Hm)]),
      qH = mm => em("stts", 0, 0, [Xm(mm.timeToSampleTable.length), mm.timeToSampleTable.map((mm => [Xm(mm.sampleCount), Xm(mm.sampleDelta)]))]),
      cH = mm => {
        if (mm.samples.every((mm => "key" === mm.type))) return null;
        const Hm = [...mm.samples.entries()].filter((mm => {
          let [, Hm] = mm;
          return "key" === Hm.type
        }));
        return em("stss", 0, 0, [Xm(Hm.length), Hm.map((mm => {
          let [Hm] = mm;
          return Xm(Hm + 1)
        }))])
      },
      vH = mm => em("stsc", 0, 0, [Xm(mm.compactlyCodedChunkTable.length), mm.compactlyCodedChunkTable.map((mm => [Xm(mm.firstChunk), Xm(mm.samplesPerChunk), Xm(1)]))]),
      XH = mm => {
        if ("audio" === mm.type && mm.info.requiresPcmTransformation) {
          const {
            sampleSize: Hm
          } = (0, xm.P)(mm.track.source._codec);
          return em("stsz", 0, 0, [Xm(Hm * mm.info.numberOfChannels), Xm(mm.samples.reduce(((Hm, Um) => Hm + aU(Um.duration, mm.timescale)), 0))])
        }
        return em("stsz", 0, 0, [Xm(0), Xm(mm.samples.length), mm.samples.map((mm => Xm(mm.size)))])
      },
      tH = mm => mm.finalizedChunks.length > 0 && (0, Bm._b)(mm.finalizedChunks).offset >= 2 ** 32 ? em("co64", 0, 0, [Xm(mm.finalizedChunks.length), mm.finalizedChunks.map((mm => jm(mm.offset)))]) : em("stco", 0, 0, [Xm(mm.finalizedChunks.length), mm.finalizedChunks.map((mm => Xm(mm.offset)))]),
      jH = mm => em("ctts", 1, 0, [Xm(mm.compositionTimeOffsetTable.length), mm.compositionTimeOffsetTable.map((mm => [Xm(mm.sampleCount), tm(mm.sampleCompositionTimeOffset)]))]),
      ZH = mm => {
        let Hm = 1 / 0,
          Um = -1 / 0,
          dm = 1 / 0,
          xm = -1 / 0;
        (0, Bm.H)(mm.compositionTimeOffsetTable.length > 0), (0, Bm.H)(mm.samples.length > 0);
        for (let Dm = 0; Dm < mm.compositionTimeOffsetTable.length; Dm++) {
          const dm = mm.compositionTimeOffsetTable[Dm];
          Hm = Math.min(Hm, dm.sampleCompositionTimeOffset), Um = Math.max(Um, dm.sampleCompositionTimeOffset)
        }
        for (let Dm = 0; Dm < mm.samples.length; Dm++) {
          const Hm = mm.samples[Dm];
          dm = Math.min(dm, aU(Hm.timestamp, mm.timescale)), xm = Math.max(xm, aU(Hm.timestamp + Hm.duration, mm.timescale))
        }
        const Am = Math.max(-Hm, 0);
        return xm >= 2 ** 31 ? null : em("cslg", 0, 0, [tm(Am), tm(Hm), tm(Um), tm(dm), tm(xm)])
      },
      CH = mm => Tm("mvex", void 0, mm.map(nH)),
      nH = mm => em("trex", 0, 0, [Xm(mm.track.id), Xm(1), Xm(0), Xm(0), Xm(0)]),
      oH = (mm, Hm) => Tm("moof", void 0, [zH(mm), ...Hm.map(uH)]),
      zH = mm => em("mfhd", 0, 0, [Xm(mm)]),
      JH = mm => {
        let Hm = 0,
          Um = 0;
        const dm = "delta" === mm.type;
        return Um |= +dm, Hm |= dm ? 1 : 2, Hm << 24 | Um << 16
      },
      uH = mm => Tm("traf", void 0, [TH(mm), eH(mm), SH(mm)]),
      TH = mm => {
        (0, Bm.H)(mm.currentChunk);
        let Hm = 0;
        Hm |= 8, Hm |= 16, Hm |= 32, Hm |= 131072;
        const Um = mm.currentChunk.samples[1] ?? mm.currentChunk.samples[0],
          dm = {
            duration: Um.timescaleUnitsToNextSample,
            size: Um.size,
            flags: JH(Um)
          };
        return em("tfhd", 0, 131128, [Xm(mm.track.id), Xm(dm.duration), Xm(dm.size), Xm(dm.flags)])
      },
      eH = mm => ((0, Bm.H)(mm.currentChunk), em("tfdt", 1, 0, [jm(aU(mm.currentChunk.startTimestamp, mm.timescale))])),
      SH = mm => {
        (0, Bm.H)(mm.currentChunk);
        const Hm = mm.currentChunk.samples.map((mm => mm.timescaleUnitsToNextSample)),
          Um = mm.currentChunk.samples.map((mm => mm.size)),
          dm = mm.currentChunk.samples.map(JH),
          xm = mm.currentChunk.samples.map((Hm => aU(Hm.timestamp - Hm.decodeTimestamp, mm.timescale))),
          Am = new Set(Hm),
          Dm = new Set(Um),
          Pm = new Set(dm),
          Lm = new Set(xm),
          Fm = 2 === Pm.size && dm[0] !== dm[1],
          hm = Am.size > 1,
          bm = Dm.size > 1,
          am = !Fm && Pm.size > 1,
          km = Lm.size > 1 || [...Lm].some((mm => 0 !== mm));
        let Rm = 0;
        return Rm |= 1, Rm |= 4 * +Fm, Rm |= 256 * +hm, Rm |= 512 * +bm, Rm |= 1024 * +am, Rm |= 2048 * +km, em("trun", 1, Rm, [Xm(mm.currentChunk.samples.length), Xm(mm.currentChunk.offset - mm.currentChunk.moofOffset || 0), Fm ? Xm(dm[0]) : [], mm.currentChunk.samples.map(((mm, Am) => [hm ? Xm(Hm[Am]) : [], bm ? Xm(Um[Am]) : [], am ? Xm(dm[Am]) : [], km ? tm(xm[Am]) : []]))])
      },
      rH = mm => em("tfra", 1, 0, [Xm(mm.track.id), Xm(63), Xm(mm.finalizedChunks.length), mm.finalizedChunks.map((Hm => [jm(aU(Hm.samples[0].timestamp, mm.timescale)), jm(Hm.moofOffset), Xm(Hm.trafIndex + 1), Xm(1), Xm(1)]))]),
      gH = () => em("mfro", 0, 0, [Xm(0)]),
      yH = () => Tm("vtte"),
      EH = (mm, Hm, Um, dm, xm) => Tm("vttc", void 0, [null !== xm ? Tm("vsid", [tm(xm)]) : null, null !== Um ? Tm("iden", [...Bm.$c.encode(Um)]) : null, null !== Hm ? Tm("ctim", [...Bm.$c.encode((0, Im.d)(Hm))]) : null, null !== dm ? Tm("sttg", [...Bm.$c.encode(dm)]) : null, Tm("payl", [...Bm.$c.encode(mm)])]),
      VH = mm => Tm("vtta", [...Bm.$c.encode(mm)]),
      WH = mm => {
        const Hm = [],
          Um = mm.format._options.metadataFormat ?? "auto",
          dm = mm.output._metadataTags;
        if ("mdir" === Um || "auto" === Um && !mm.isQuickTime) {
          const mm = YH(dm);
          mm && Hm.push(mm)
        } else if ("mdta" === Um) {
          const mm = iH(dm);
          mm && Hm.push(mm)
        } else("udta" === Um || "auto" === Um && mm.isQuickTime) && OH(Hm, mm.output._metadataTags);
        return 0 === Hm.length ? null : Tm("udta", void 0, Hm)
      },
      OH = (mm, Hm) => {
        for (const {
            key: Um,
            value: dm
          }
          of(0, Bm.Zb)(Hm)) switch (Um) {
          case "title":
            mm.push(fH("\xa9nam", dm));
            break;
          case "description":
            mm.push(fH("\xa9des", dm));
            break;
          case "artist":
            mm.push(fH("\xa9ART", dm));
            break;
          case "album":
            mm.push(fH("\xa9alb", dm));
            break;
          case "albumArtist":
            mm.push(fH("albr", dm));
            break;
          case "genre":
            mm.push(fH("\xa9gen", dm));
            break;
          case "date":
            mm.push(fH("\xa9day", dm.toISOString().slice(0, 10)));
            break;
          case "comment":
            mm.push(fH("\xa9cmt", dm));
            break;
          case "lyrics":
            mm.push(fH("\xa9lyr", dm));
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
            (0, Bm.G)(Um)
        }
        if (Hm.raw)
          for (const Um in Hm.raw) {
            const dm = Hm.raw[Um];
            null == dm || 4 !== Um.length || mm.some((mm => mm.type === Um)) || ("string" === typeof dm ? mm.push(fH(Um, dm)) : dm instanceof Uint8Array && mm.push(Tm(Um, Array.from(dm))))
          }
      },
      fH = (mm, Hm) => {
        const Um = Bm.$c.encode(Hm);
        return Tm(mm, [Qm(Um.length), Qm(BU("und")), Array.from(Um)])
      },
      GH = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      wH = (mm, Hm) => {
        const Um = [];
        for (const {
            key: dm,
            value: xm
          }
          of(0, Bm.Zb)(mm)) switch (dm) {
          case "title":
            Um.push({
              key: Hm ? "title" : "\xa9nam",
              value: mU(xm)
            });
            break;
          case "description":
            Um.push({
              key: Hm ? "description" : "\xa9des",
              value: mU(xm)
            });
            break;
          case "artist":
            Um.push({
              key: Hm ? "artist" : "\xa9ART",
              value: mU(xm)
            });
            break;
          case "album":
            Um.push({
              key: Hm ? "album" : "\xa9alb",
              value: mU(xm)
            });
            break;
          case "albumArtist":
            Um.push({
              key: Hm ? "album_artist" : "aART",
              value: mU(xm)
            });
            break;
          case "comment":
            Um.push({
              key: Hm ? "comment" : "\xa9cmt",
              value: mU(xm)
            });
            break;
          case "genre":
            Um.push({
              key: Hm ? "genre" : "\xa9gen",
              value: mU(xm)
            });
            break;
          case "beatsPerMinute":
            Hm || Um.push({
              key: "tmpo",
              value: Tm("data", [Xm(21), Xm(0), Qm(xm)])
            });
            break;
          case "lyrics":
            Um.push({
              key: Hm ? "lyrics" : "\xa9lyr",
              value: mU(xm)
            });
            break;
          case "date":
            Um.push({
              key: Hm ? "date" : "\xa9day",
              value: mU(xm.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const mm of xm) "coverFront" === mm.kind && Um.push({
              key: "covr",
              value: Tm("data", [Xm(GH[mm.mimeType] ?? 0), Xm(0), Array.from(mm.data)])
            });
            break;
          case "trackNumber":
            if (Hm) {
              const Hm = void 0 !== mm.tracksTotal ? `${xm}/${mm.tracksTotal}` : xm.toString();
              Um.push({
                key: "track",
                value: mU(Hm)
              })
            } else Um.push({
              key: "trkn",
              value: Tm("data", [Xm(0), Xm(0), Qm(0), Qm(xm), Qm(mm.tracksTotal ?? 0), Qm(0)])
            });
            break;
          case "discNumber":
            Hm || Um.push({
              key: "disc",
              value: Tm("data", [Xm(0), Xm(0), Qm(0), Qm(xm), Qm(mm.discsTotal ?? 0), Qm(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Bm.G)(dm)
        }
        if (mm.raw)
          for (const dm in mm.raw) {
            const xm = mm.raw[dm];
            null == xm || !Hm && 4 !== dm.length || Um.some((mm => mm.key === dm)) || ("string" === typeof xm ? Um.push({
              key: dm,
              value: mU(xm)
            }) : xm instanceof Uint8Array ? Um.push({
              key: dm,
              value: Tm("data", [Xm(0), Xm(0), Array.from(xm)])
            }) : xm instanceof am.h && Um.push({
              key: dm,
              value: Tm("data", [Xm(GH[xm.mimeType] ?? 0), Xm(0), Array.from(xm.data)])
            }))
          }
        return Um
      },
      YH = mm => {
        const Hm = wH(mm, !1);
        return 0 === Hm.length ? null : em("meta", 0, 0, void 0, [im(!1, "mdir", "", "appl"), Tm("ilst", void 0, Hm.map((mm => Tm(mm.key, void 0, [mm.value]))))])
      },
      iH = mm => {
        const Hm = wH(mm, !0);
        return 0 === Hm.length ? null : Tm("meta", void 0, [im(!1, "mdta", ""), em("keys", 0, 0, [Xm(Hm.length)], Hm.map((mm => Tm("mdta", [...Bm.$c.encode(mm.key)])))), Tm("ilst", void 0, Hm.map(((mm, Hm) => {
          const Um = String.fromCharCode(...Xm(Hm + 1));
          return Tm(Um, void 0, [mm.value])
        })))])
      },
      mU = mm => Tm("data", [Xm(1), Xm(0), ...Bm.$c.encode(mm)]),
      HU = (mm, Hm) => {
        switch (mm) {
          case "avc":
            return Hm.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Hm
        }
      },
      UU = {
        avc: mm => mm.info.decoderConfig && Tm("avcC", [...(0, Bm.fd)(mm.info.decoderConfig.description)]),
        hevc: mm => mm.info.decoderConfig && Tm("hvcC", [...(0, Bm.fd)(mm.info.decoderConfig.description)]),
        vp8: hH,
        vp9: hH,
        av1: mm => Tm("av1C", (0, xm.A)(mm.info.decoderConfig.codec)),
        prores: null
      },
      dU = (mm, Hm, Um) => {
        switch (mm) {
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
            return Hm
        }
        if (Um) switch (mm) {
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
        } else switch (mm) {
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
      xU = (mm, Hm) => {
        switch (mm) {
          case "aac":
          case "mp3":
          case "vorbis":
            return aH;
          case "opus":
            return IH;
          case "flac":
            return NH;
          case "ac3":
            return pH;
          case "eac3":
            return MH;
          case "dts":
            return KH
        }
        if (Hm) switch (mm) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return kH
        } else switch (mm) {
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
            return sH
        }
        return null
      },
      AU = {
        webvtt: "wvtt"
      },
      DU = {
        webvtt: mm => Tm("vttC", [...Bm.$c.encode(mm.info.config.description)])
      },
      BU = mm => {
        (0, Bm.H)(3 === mm.length);
        let Hm = 0;
        for (let Um = 0; Um < 3; Um++) Hm <<= 5, Hm += mm.charCodeAt(Um) - 96;
        return Hm
      };
    var PU = Um(43720),
      LU = Um(43725);
    const FU = mm => {
        const Hm = mm.filePos,
          Um = Fm(mm, 9),
          dm = new lm.c(Um);
        if (4095 !== dm.readBits(12)) return null;
        dm.skipBits(1);
        if (0 !== dm.readBits(2)) return null;
        const xm = dm.readBits(1),
          Am = dm.readBits(2) + 1,
          Dm = dm.readBits(4);
        if (15 === Dm) return null;
        dm.skipBits(1);
        const Bm = dm.readBits(3);
        if (0 === Bm) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        dm.skipBits(1), dm.skipBits(1), dm.skipBits(1), dm.skipBits(1);
        const Pm = dm.readBits(13);
        dm.skipBits(11);
        const Lm = dm.readBits(2) + 1;
        if (1 !== Lm) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let hm = null;
        return 1 === xm ? mm.filePos -= 2 : hm = dm.readBits(16), {
          objectType: Am,
          samplingFrequencyIndex: Dm,
          channelConfiguration: Bm,
          frameLength: Pm,
          numberOfAacFrames: Lm,
          crcCheck: hm,
          startPos: Hm
        }
      },
      hU = 57600,
      bU = mm => {
        const Hm = {},
          Um = mm.track;
        return void 0 !== Um.metadata.name && (Hm.name = Um.metadata.name), Hm
      },
      aU = function(mm, Hm) {
        const Um = mm * Hm;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Um) : Um
      },
      kU = mm => {
        if (0 === mm.samples.length) return 0;
        let Hm = 1 / 0,
          Um = -1 / 0;
        for (let dm = 0; dm < mm.samples.length; dm++) {
          const xm = mm.samples[dm];
          xm.timestamp < Hm && (Hm = xm.timestamp), xm.timestamp + xm.duration > Um && (Um = xm.timestamp + xm.duration)
        }
        return Hm === 1 / 0 ? 0 : Um - Hm
      };
    class RU extends km {
      constructor(mm, Hm) {
        super(mm), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new LU.c, this.auxWriter = new PU.b(this.auxTarget, !1), this.auxBoxWriter = new sm(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Bm.uc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Hm, this.formatOptions = {
          ...Hm._options
        }, this.isQuickTime = Hm instanceof TU, this.isCmaf = Hm instanceof uU, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Hm instanceof uU ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const mm = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((mm => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : mm instanceof LU.c)), this.boxWriter = new sm(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof LU.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const mm = await this.output._getInitTarget(),
            Hm = new PU.b(mm, !0);
          Hm.start(), this.initWriter = Hm, this.initBoxWriter = new sm(Hm)
        }
        const Hm = this.output.tracks.some((mm => mm.isVideoTrack() && "avc" === mm.source._codec));
        {
          const mm = this.initBoxWriter ?? this.boxWriter;
          if ((0, Bm.H)(mm), this.formatOptions.onFtyp && mm.writer.startTrackingWrites(), mm.writeBox((mm => {
              const Hm = 512;
              return mm.isQuickTime ? Tm("ftyp", [Jm("qt  "), Xm(Hm), Jm("qt  ")]) : mm.fragmented ? mm.cmaf ? Tm("ftyp", [Jm("iso5"), Xm(Hm), Jm("iso5"), Jm("iso6"), Jm("mp41"), Jm("cmfc"), Jm("dash")]) : Tm("ftyp", [Jm("iso5"), Xm(Hm), Jm("iso5"), Jm("iso6"), Jm("mp41")]) : Tm("ftyp", [Jm("isom"), Xm(Hm), Jm("isom"), mm.holdsAvc ? Jm("avc1") : [], Jm("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Hm,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Hm,
              start: Um
            } = mm.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Hm, Um)
          }
          this.ftypSize = mm.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Um of this.output.tracks)
            if (void 0 === Um.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Bm.H)(this.writer), (0, Bm.H)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = gm(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Um of this.output.tracks) Um.isVideoTrack() && Um.metadata.decoderConfig ? this.getVideoTrackData(Um, Um.metadata.primingPacket ?? null, {
          decoderConfig: Um.metadata.decoderConfig
        }) : Um.isAudioTrack() && Um.metadata.decoderConfig && this.getAudioTrackData(Um, Um.metadata.primingPacket ?? null, {
          decoderConfig: Um.metadata.decoderConfig
        });
        mm()
      }
      allTracksAreKnown() {
        for (const mm of this.output.tracks)
          if (!mm.source._closed && !this.trackDatas.some((Hm => Hm.track === mm))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const mm = this.trackDatas.map((mm => {
          if ("video" === mm.type) return mm.info.decoderConfig.codec;
          if ("audio" === mm.type) return mm.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [mm.track.source._codec]
        }));
        return (mm => {
          let Hm = (mm.hasVideo ? "video/" : mm.hasAudio ? "audio/" : "application/") + (mm.isQuickTime ? "quicktime" : "mp4");
          mm.codecStrings.length > 0 && (Hm += `; codecs="${[...new Set(mm.codecStrings)].join(", ")}"`);
          return Hm
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((mm => "video" === mm.type)),
          hasAudio: this.trackDatas.some((mm => "audio" === mm.type)),
          codecStrings: mm
        })
      }
      getVideoTrackData(mm, Hm, Um) {
        const dm = this.trackDatas.find((Hm => Hm.track === mm));
        if (dm) return dm;
        (0, xm.X)(Um, mm.source._codec), (0, Bm.H)(Um), (0, Bm.H)(Um.decoderConfig);
        const Am = {
          ...Um.decoderConfig
        };
        (0, Bm.H)(void 0 !== Am.codedWidth), (0, Bm.H)(void 0 !== Am.codedHeight);
        let Dm = !1;
        if ("avc" !== mm.source._codec || Am.description) {
          if ("hevc" === mm.source._codec && !Am.description) {
            if (!Hm) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const mm = (0, Rm.R)(Hm.data);
            if (!mm) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Am.description = (0, Rm.ub)(mm), Dm = !0
          }
        } else {
          if (!Hm) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const mm = (0, Rm.L)(Hm.data);
          if (!mm) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Am.description = (0, Rm.rb)(mm), Dm = !0
        }
        const Pm = (0, Bm.gb)(1 / (mm.metadata.frameRate ?? hU), 1e6).den,
          Lm = Am.displayAspectWidth,
          Fm = Am.displayAspectHeight,
          hm = void 0 === Lm || void 0 === Fm ? {
            num: 1,
            den: 1
          } : (0, Bm.Wc)({
            num: Lm * Am.codedHeight,
            den: Fm * Am.codedWidth
          }),
          bm = "ap4h" === Am.codec || "ap4x" === Am.codec,
          am = {
            muxer: this,
            track: mm,
            type: "video",
            info: {
              width: Am.codedWidth,
              height: Am.codedHeight,
              pixelAspectRatio: hm,
              decoderConfig: Am,
              requiresAnnexBTransformation: Dm,
              hasAlphaChannel: bm
            },
            timescale: Pm,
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
            avgBitrate: mm.source._nominalBitrate ?? mm.metadata.averageBitrate ?? 0,
            maxBitrate: mm.source._nominalBitrate ?? mm.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(am), this.trackDatas.sort(((mm, Hm) => mm.track.id - Hm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), am
      }
      getAudioTrackData(mm, Hm, Um) {
        const Am = this.trackDatas.find((Hm => Hm.track === mm));
        if (Am) return Am;
        (0, xm.S)(Um, mm.source._codec), (0, Bm.H)(Um), (0, Bm.H)(Um.decoderConfig);
        const Dm = {
          ...Um.decoderConfig
        };
        let Lm = !1;
        if ("aac" === mm.source._codec && !Dm.description) {
          if (!Hm) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const mm = FU(Pm.tempFromBytes(Hm.data));
          if (!mm) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Um = dm.g[mm.samplingFrequencyIndex],
            xm = dm.e[mm.channelConfiguration];
          if (void 0 === Um || void 0 === xm) throw new Error("Invalid ADTS frame header.");
          Dm.description = (0, dm.i)({
            objectType: mm.objectType,
            outputSampleRate: Um,
            outputNumberOfChannels: xm
          }), Lm = !0
        }
        if (!Hm) {
          if ("ac3" === mm.source._codec || "eac3" === mm.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === mm.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Fm = {
          muxer: this,
          track: mm,
          type: "audio",
          info: {
            numberOfChannels: Um.decoderConfig.numberOfChannels,
            sampleRate: Um.decoderConfig.sampleRate,
            decoderConfig: Dm,
            requiresPcmTransformation: !this.isFragmented && xm.k.includes(mm.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Lm,
            primingPacket: Hm
          },
          timescale: Dm.sampleRate,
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
          avgBitrate: mm.source._nominalBitrate ?? mm.metadata.averageBitrate ?? 0,
          maxBitrate: mm.source._nominalBitrate ?? mm.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Fm), this.trackDatas.sort(((mm, Hm) => mm.track.id - Hm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Fm
      }
      getSubtitleTrackData(mm, Hm) {
        const Um = this.trackDatas.find((Hm => Hm.track === mm));
        if (Um) return Um;
        (0, xm.V)(Hm), (0, Bm.H)(Hm), (0, Bm.H)(Hm.config);
        const dm = {
          muxer: this,
          track: mm,
          type: "subtitle",
          info: {
            config: Hm.config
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
          avgBitrate: mm.source._nominalBitrate ?? mm.metadata.averageBitrate ?? 0,
          maxBitrate: mm.source._nominalBitrate ?? mm.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(dm), this.trackDatas.sort(((mm, Hm) => mm.track.id - Hm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dm
      }
      async addEncodedVideoPacket(mm, Hm, Um) {
        const dm = await this.mutex.acquire();
        try {
          const dm = this.getVideoTrackData(mm, Hm, Um);
          let xm = Hm.data;
          if (dm.info.requiresAnnexBTransformation) {
            const mm = [...(0, Rm._)(xm)].map((mm => xm.subarray(mm.offset, mm.offset + mm.length)));
            if (0 === mm.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            xm = (0, Rm.x)(mm, 4)
          }
          this.validateTimestamp(dm.track, Hm.timestamp, "key" === Hm.type);
          const Am = this.createSampleForTrack(dm, xm, Hm.timestamp, Hm.duration, Hm.type);
          await this.registerSample(dm, Am)
        } finally {
          dm()
        }
      }
      async addEncodedAudioPacket(mm, Hm, Um) {
        const dm = await this.mutex.acquire();
        try {
          const dm = this.getAudioTrackData(mm, Hm, Um);
          let Am = Hm.data;
          if (dm.info.requiresAdtsStripping) {
            const mm = FU(Pm.tempFromBytes(Am));
            if (!mm) throw new Error("Expected ADTS frame, didn't get one.");
            const Hm = null === mm.crcCheck ? 7 : 9;
            Am = Am.subarray(Hm)
          }
          this.validateTimestamp(dm.track, Hm.timestamp, "key" === Hm.type);
          let Dm = Hm.timestamp,
            Bm = Hm.duration;
          if (dm.info.requiresPcmTransformation) {
            const mm = (0, xm.P)(dm.info.decoderConfig.codec).sampleSize * dm.info.numberOfChannels;
            if (Bm = Am.byteLength / mm / dm.info.sampleRate, null !== dm.info.expectedNextPcmPacketTimestamp) {
              const mm = Dm - dm.info.expectedNextPcmPacketTimestamp;
              if (mm < .01) Dm = dm.info.expectedNextPcmPacketTimestamp;
              else {
                const Hm = await this.padWithSilence(dm, dm.info.expectedNextPcmPacketTimestamp, mm);
                Dm = dm.info.expectedNextPcmPacketTimestamp + Hm
              }
            }
            dm.info.expectedNextPcmPacketTimestamp = Dm + Bm
          }
          const Lm = this.createSampleForTrack(dm, Am, Dm, Bm, Hm.type);
          await this.registerSample(dm, Lm)
        } finally {
          dm()
        }
      }
      async padWithSilence(mm, Hm, Um) {
        const dm = aU(Um, mm.timescale);
        if (Um = dm / mm.timescale, dm > 0) {
          const {
            sampleSize: Am,
            silentValue: Dm
          } = (0, xm.P)(mm.info.decoderConfig.codec), Bm = dm * mm.info.numberOfChannels, Pm = new Uint8Array(Am * Bm).fill(Dm), Lm = this.createSampleForTrack(mm, new Uint8Array(Pm.buffer), Hm, Um, "key");
          await this.registerSample(mm, Lm)
        }
        return Um
      }
      async addSubtitleCue(mm, Hm, Um) {
        const dm = await this.mutex.acquire();
        try {
          const dm = this.getSubtitleTrackData(mm, Um);
          this.validateTimestamp(dm.track, Hm.timestamp, !0), "webvtt" === mm.source._codec && (dm.cueQueue.push(Hm), await this.processWebVTTCues(dm, Hm.timestamp))
        } finally {
          dm()
        }
      }
      async processWebVTTCues(mm, Hm) {
        for (; mm.cueQueue.length > 0;) {
          mm.lastCueEndTimestamp ??= Math.min(0, mm.cueQueue[0].timestamp);
          const Um = new Set([]);
          for (const Lm of mm.cueQueue)(0, Bm.H)(Lm.timestamp <= Hm), (0, Bm.H)(mm.lastCueEndTimestamp <= Lm.timestamp + Lm.duration), Um.add(Math.max(Lm.timestamp, mm.lastCueEndTimestamp)), Um.add(Lm.timestamp + Lm.duration);
          const dm = [...Um].sort(((mm, Hm) => mm - Hm)),
            xm = dm[0],
            Am = dm[1] ?? xm;
          if (Hm < Am) break;
          if (mm.lastCueEndTimestamp < xm) {
            this.auxWriter.seek(0);
            const Hm = yH();
            this.auxBoxWriter.writeBox(Hm);
            const Um = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              dm = this.createSampleForTrack(mm, Um, mm.lastCueEndTimestamp, xm - mm.lastCueEndTimestamp, "key");
            await this.registerSample(mm, dm), mm.lastCueEndTimestamp = xm
          }
          this.auxWriter.seek(0);
          for (let Hm = 0; Hm < mm.cueQueue.length; Hm++) {
            const Um = mm.cueQueue[Hm];
            if (Um.timestamp >= Am) break;
            Im.f.lastIndex = 0;
            const dm = Im.f.test(Um.text),
              Dm = Um.timestamp + Um.duration;
            let Bm = mm.cueToSourceId.get(Um);
            if (void 0 === Bm && Am < Dm && (Bm = mm.nextSourceId++, mm.cueToSourceId.set(Um, Bm)), Um.notes) {
              const mm = VH(Um.notes);
              this.auxBoxWriter.writeBox(mm)
            }
            const Pm = EH(Um.text, dm ? xm : null, Um.identifier ?? null, Um.settings ?? null, Bm ?? null);
            this.auxBoxWriter.writeBox(Pm), Dm === Am && mm.cueQueue.splice(Hm--, 1)
          }
          const Dm = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Pm = this.createSampleForTrack(mm, Dm, xm, Am - xm, "key");
          await this.registerSample(mm, Pm), mm.lastCueEndTimestamp = Am
        }
      }
      createSampleForTrack(mm, Hm, Um, dm, xm) {
        return {
          timestamp: Um,
          decodeTimestamp: Um,
          duration: dm,
          data: Hm,
          size: Hm.byteLength,
          type: xm,
          timescaleUnitsToNextSample: aU(dm, mm.timescale)
        }
      }
      processTimestamps(mm, Hm) {
        if (0 === mm.timestampProcessingQueue.length) return;
        if ("audio" === mm.type && mm.info.requiresPcmTransformation) {
          (0, Bm.H)(!this.isFragmented), mm.startTimestampOffset ??= mm.timestampProcessingQueue[0].timestamp;
          let Hm = 0;
          for (let Um = 0; Um < mm.timestampProcessingQueue.length; Um++) {
            const dm = mm.timestampProcessingQueue[Um];
            Hm += aU(dm.duration, mm.timescale)
          }
          if (0 === mm.timeToSampleTable.length) mm.timeToSampleTable.push({
            sampleCount: Hm,
            sampleDelta: 1
          });
          else {
            (0, Bm._b)(mm.timeToSampleTable).sampleCount += Hm
          }
          return void(mm.timestampProcessingQueue.length = 0)
        }
        const Um = mm.timestampProcessingQueue.map((mm => mm.timestamp)).sort(((mm, Hm) => mm - Hm));
        this.isFragmented ? mm.startTimestampOffset ??= Math.min(Um[0], 0) : mm.startTimestampOffset ??= Um[0];
        for (let dm = 0; dm < mm.timestampProcessingQueue.length; dm++) {
          const Hm = mm.timestampProcessingQueue[dm];
          Hm.decodeTimestamp = Um[dm];
          const xm = aU(Hm.timestamp - Hm.decodeTimestamp, mm.timescale),
            Am = aU(Hm.duration, mm.timescale);
          if (null !== mm.lastTimescaleUnits) {
            (0, Bm.H)(mm.lastSample);
            const Um = aU(Hm.decodeTimestamp, mm.timescale, !1),
              dm = Math.round(Um - mm.lastTimescaleUnits);
            if ((0, Bm.H)(dm >= 0), mm.lastTimescaleUnits += dm, mm.lastSample.timescaleUnitsToNextSample = dm, !this.isFragmented) {
              let Hm = (0, Bm._b)(mm.timeToSampleTable);
              if ((0, Bm.H)(Hm), 1 === Hm.sampleCount) {
                Hm.sampleDelta = dm;
                const Um = mm.timeToSampleTable[mm.timeToSampleTable.length - 2];
                Um && Um.sampleDelta === dm && (Um.sampleCount++, mm.timeToSampleTable.pop(), Hm = Um)
              } else Hm.sampleDelta !== dm && (Hm.sampleCount--, mm.timeToSampleTable.push(Hm = {
                sampleCount: 1,
                sampleDelta: dm
              }));
              Hm.sampleDelta === Am ? Hm.sampleCount++ : mm.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Am
              });
              const Um = (0, Bm._b)(mm.compositionTimeOffsetTable);
              (0, Bm.H)(Um), Um.sampleCompositionTimeOffset === xm ? Um.sampleCount++ : mm.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: xm
              })
            }
          } else mm.lastTimescaleUnits = aU(Hm.decodeTimestamp, mm.timescale, !1), this.isFragmented || (mm.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Am
          }), mm.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: xm
          }));
          mm.lastSample = Hm
        }
        if (mm.timestampProcessingQueue.length = 0, (0, Bm.H)(mm.lastSample), (0, Bm.H)(null !== mm.lastTimescaleUnits), void 0 !== Hm && 0 === mm.lastSample.timescaleUnitsToNextSample) {
          (0, Bm.H)("key" === Hm.type);
          const Um = aU(Hm.timestamp, mm.timescale, !1),
            dm = Math.round(Um - mm.lastTimescaleUnits);
          mm.lastSample.timescaleUnitsToNextSample = dm
        }
      }
      async registerSample(mm, Hm) {
        "key" === Hm.type && this.processTimestamps(mm, Hm), mm.timestampProcessingQueue.push(Hm), this.isFragmented ? (mm.sampleQueue.push(Hm), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(mm, Hm) : await this.addSampleToTrack(mm, Hm)
      }
      async addSampleToTrack(mm, Hm) {
        if (!this.isFragmented && (mm.samples.push(Hm), "reserve" === this.fastStart)) {
          const Hm = mm.track.metadata.maximumPacketCount;
          if ((0, Bm.H)(void 0 !== Hm), mm.samples.length > Hm) throw new Error(`Track #${mm.track.id} has already reached the maximum packet count (${Hm}). Either add less packets or increase the maximum packet count.`)
        }
        let Um = !1;
        if (mm.currentChunk) {
          mm.currentChunk.startTimestamp = Math.min(mm.currentChunk.startTimestamp, Hm.timestamp);
          const dm = Hm.timestamp - mm.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const xm = this.trackDatas.every((Um => {
              if (mm === Um) return "key" === Hm.type;
              const dm = Um.sampleQueue[0];
              return dm ? "key" === dm.type : Um.closed
            }));
            dm >= this.minimumFragmentDuration && xm && Hm.timestamp > this.maxWrittenTimestamp && (Um = !0, await this.finalizeFragment())
          } else Um = dm >= .5
        } else Um = !0;
        Um && (mm.currentChunk && await this.finalizeCurrentChunk(mm), mm.currentChunk = {
          startTimestamp: Hm.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Bm.H)(mm.currentChunk), mm.currentChunk.samples.push(Hm), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Hm.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Hm.timestamp + Hm.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Hm.timestamp))
      }
      async finalizeCurrentChunk(mm) {
        if ((0, Bm.H)(!this.isFragmented), (0, Bm.H)(this.writer), !mm.currentChunk) return;
        mm.finalizedChunks.push(mm.currentChunk), this.finalizedChunks.push(mm.currentChunk);
        let Hm = mm.currentChunk.samples.length;
        if ("audio" === mm.type && mm.info.requiresPcmTransformation && (Hm = mm.currentChunk.samples.reduce(((Hm, Um) => Hm + aU(Um.duration, mm.timescale)), 0)), 0 !== mm.compactlyCodedChunkTable.length && (0, Bm._b)(mm.compactlyCodedChunkTable).samplesPerChunk === Hm || mm.compactlyCodedChunkTable.push({
            firstChunk: mm.finalizedChunks.length,
            samplesPerChunk: Hm
          }), "in-memory" !== this.fastStart) {
          mm.currentChunk.offset = this.writer.getPos();
          for (const Hm of mm.currentChunk.samples)(0, Bm.H)(Hm.data), this.writer.write(Hm.data), Hm.data = null;
          await this.writer.flush()
        } else mm.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Bm.H)(this.isFragmented), mm || this.allTracksAreKnown()) mm: for (;;) {
          let Hm = null,
            Um = 1 / 0;
          for (const xm of this.trackDatas) {
            if (!mm && 0 === xm.sampleQueue.length && !xm.closed) break mm;
            xm.sampleQueue.length > 0 && xm.sampleQueue[0].timestamp < Um && (Hm = xm, Um = xm.sampleQueue[0].timestamp)
          }
          if (!Hm) break;
          const dm = Hm.sampleQueue.shift();
          await this.addSampleToTrack(Hm, dm)
        }
      }
      async finalizeFragment() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Bm.H)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const mm = this.initBoxWriter ?? this.boxWriter;
          (0, Bm.H)(mm), this.formatOptions.onMoov && mm.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Hm = ym(this);
          if (mm.writeBox(Hm), this.formatOptions.onMoov) {
            const {
              data: Hm,
              start: Um
            } = mm.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Hm, Um)
          }
          if (this.isCmaf) {
            (0, Bm.H)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new sm(this.writer);
            const mm = this.boxWriter.measureBox(Sm()),
              Hm = this.boxWriter.measureBox(rm(this, 0));
            this.segmentHeaderSize = mm + Hm, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Bm.H)(this.writer), (0, Bm.H)(this.boxWriter);
        const Hm = this.trackDatas.filter((mm => mm.currentChunk));
        if (0 === Hm.length) return void(mm && await this.writer.flush());
        const Um = this.nextFragmentNumber++,
          dm = oH(Um, Hm),
          xm = this.writer.getPos(),
          Am = xm + this.boxWriter.measureBox(dm);
        let Dm = Am + 8,
          Pm = 1 / 0;
        for (let am = 0; am < Hm.length; am++) {
          const mm = Hm[am];
          (0, Bm.H)(mm.currentChunk), (0, Bm.H)(null !== mm.startTimestampOffset), mm.currentChunk.offset = Dm, mm.currentChunk.moofOffset = xm, mm.currentChunk.trafIndex = am, mm.currentChunk.startTimestamp -= mm.startTimestampOffset;
          for (const Hm of mm.currentChunk.samples) Dm += Hm.size, Hm.timestamp -= mm.startTimestampOffset, Hm.decodeTimestamp -= mm.startTimestampOffset;
          Pm = Math.min(Pm, mm.currentChunk.startTimestamp)
        }
        const Lm = Dm - Am,
          Fm = Lm >= 2 ** 32;
        if (Fm)
          for (const Bm of Hm) Bm.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const hm = oH(Um, Hm);
        if (this.boxWriter.writeBox(hm), this.formatOptions.onMoof) {
          const {
            data: mm,
            start: Hm
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(mm, Hm, Pm)
        }(0, Bm.H)(this.writer.getPos() === Am), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const bm = gm(Fm);
        bm.size = Lm, this.boxWriter.writeBox(bm), this.writer.seek(Am + (Fm ? 16 : 8));
        for (const Bm of Hm)
          for (const mm of Bm.currentChunk.samples) this.writer.write(mm.data), mm.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: mm,
            start: Hm
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(mm, Hm)
        }
        for (const Bm of Hm) Bm.finalizedChunks.push(Bm.currentChunk), this.finalizedChunks.push(Bm.currentChunk), Bm.currentChunk = null;
        mm && await this.writer.flush()
      }
      async registerSampleFastStartReserve(mm, Hm) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(mm, Hm)) : mm.sampleQueue.push(Hm)
      }
      async createFastStartReserveMdat() {
        (0, Bm.H)(this.writer), (0, Bm.H)(this.boxWriter), this.ensureOneEnabledTrack();
        const mm = ym(this),
          Hm = this.boxWriter.measureBox(mm) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Bm.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Hm), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = gm(!0), this.boxWriter.writeBox(this.mdat);
        for (const Um of this.trackDatas) {
          for (const mm of Um.sampleQueue) await this.addSampleToTrack(Um, mm);
          Um.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Bm.H)("reserve" === this.fastStart);
        let mm = 0;
        for (const Hm of this.trackDatas) {
          const Um = Hm.track.metadata.maximumPacketCount;
          (0, Bm.H)(void 0 !== Um), mm += 8 * Math.ceil(2 / 3 * Um), mm += 4 * Um, mm += 8 * Math.ceil(2 / 3 * Um), mm += 12 * Math.ceil(2 / 3 * Um), mm += 4 * Um, mm += 8 * Um
        }
        return mm
      }
      async onTrackClose(mm) {
        const Hm = await this.mutex.acquire(),
          Um = this.trackDatas.find((Hm => Hm.track === mm));
        Um && (Um.closed = !0, "subtitle" === Um.type && "webvtt" === mm.source._codec && await this.processWebVTTCues(Um, 1 / 0), this.processTimestamps(Um)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Hm()
      }
      ensureOneEnabledTrack() {
        for (const mm of ["video", "audio", "subtitle"]) {
          const Hm = this.trackDatas.filter((Hm => Hm.type === mm));
          if (0 === Hm.length) continue;
          if (!Hm.some((mm => !1 !== mm.track.metadata.disposition?.default))) {
            const mm = Hm[0];
            mm.track.metadata.disposition = {
              ...mm.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Bm.H)(this.isFragmented);
        const mm = await this.mutex.acquire();
        try {
          for (const mm of this.trackDatas) "subtitle" === mm.type && "webvtt" === mm.track.source._codec && await this.processWebVTTCues(mm, 1 / 0), this.processTimestamps(mm);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          mm()
        }
      }
      async finalize() {
        const mm = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Um of this.trackDatas) Um.closed = !0, "subtitle" === Um.type && "webvtt" === Um.track.source._codec && await this.processWebVTTCues(Um, 1 / 0), this.processTimestamps(Um);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Um of this.trackDatas) {
            await this.finalizeCurrentChunk(Um);
            const mm = kU(Um);
            if (mm > 0) {
              let Hm = 0;
              for (const mm of Um.samples) Hm += mm.size;
              Um.avgBitrate = Math.round(8 * Hm / mm)
            } else Um.avgBitrate = 0;
            let Hm = 0,
              dm = 0,
              xm = 0;
            for (let Am = 0; Am < Um.samples.length; Am++) {
              const mm = Um.samples[Am];
              for (dm += mm.size; mm.decodeTimestamp - Um.samples[Hm].decodeTimestamp >= 1;) dm -= Um.samples[Hm].size, Hm++;
              xm = Math.max(xm, dm)
            }
            if (Um.maxBitrate = 8 * xm, null !== Um.startTimestampOffset)
              for (let Am = 0; Am < Um.samples.length; Am++) {
                const mm = Um.samples[Am];
                mm.timestamp -= Um.startTimestampOffset, mm.decodeTimestamp -= Um.startTimestampOffset
              }
          }
        if ((0, Bm.H)(this.writer), (0, Bm.H)(this.boxWriter), "in-memory" === this.fastStart) {
          let mm;
          this.mdat = gm(!1);
          for (let Um = 0; Um < 2; Um++) {
            const Hm = ym(this),
              Um = this.boxWriter.measureBox(Hm);
            mm = this.boxWriter.measureBox(this.mdat);
            let dm = this.writer.getPos() + Um + mm;
            for (const xm of this.finalizedChunks) {
              xm.offset = dm;
              for (const {
                  data: Hm
                }
                of xm.samples)(0, Bm.H)(Hm), dm += Hm.byteLength, mm += Hm.byteLength
            }
            if (dm < 2 ** 32) break;
            mm >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Hm = ym(this);
          if (this.boxWriter.writeBox(Hm), this.formatOptions.onMoov) {
            const {
              data: mm,
              start: Hm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(mm, Hm)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = mm, this.boxWriter.writeBox(this.mdat);
          for (const Um of this.finalizedChunks)
            for (const mm of Um.samples)(0, Bm.H)(mm.data), this.writer.write(mm.data), mm.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: mm,
              start: Hm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(mm, Hm)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const mm = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Sm()), this.boxWriter.writeBox(rm(this, mm))
          } else {
            const mm = this.writer.getPos(),
              Um = (Hm = this.trackDatas, Tm("mfra", void 0, [...Hm.map(rH), gH()]));
            this.boxWriter.writeBox(Um);
            const dm = this.writer.getPos() - mm;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(dm)
          }
        else {
          (0, Bm.H)(this.mdat);
          const mm = this.boxWriter.offsets.get(this.mdat);
          (0, Bm.H)(void 0 !== mm);
          const Hm = this.writer.getPos() - mm;
          if (this.mdat.size = Hm, this.mdat.largeSize = Hm >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: mm,
              start: Hm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(mm, Hm)
          }
          const Um = ym(this);
          if ("reserve" === this.fastStart) {
            (0, Bm.H)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Um);
            const mm = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: mm
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Um);
          if (this.formatOptions.onMoov) {
            const {
              data: mm,
              start: Hm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(mm, Hm)
          }
        }
        var Hm;
        mm()
      }
    }
    class lU {
      constructor(mm) {
        this.value = mm
      }
    }
    class IU {
      constructor(mm) {
        this.value = mm
      }
    }
    class NU {
      constructor(mm) {
        this.value = mm
      }
    }
    class sU {
      constructor(mm) {
        this.value = mm
      }
    }
    var pU;
    ! function(mm) {
      mm[mm.EBML = 440786851] = "EBML", mm[mm.EBMLVersion = 17030] = "EBMLVersion", mm[mm.EBMLReadVersion = 17143] = "EBMLReadVersion", mm[mm.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", mm[mm.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", mm[mm.DocType = 17026] = "DocType", mm[mm.DocTypeVersion = 17031] = "DocTypeVersion", mm[mm.DocTypeReadVersion = 17029] = "DocTypeReadVersion", mm[mm.Void = 236] = "Void", mm[mm.Segment = 408125543] = "Segment", mm[mm.SeekHead = 290298740] = "SeekHead", mm[mm.Seek = 19899] = "Seek", mm[mm.SeekID = 21419] = "SeekID", mm[mm.SeekPosition = 21420] = "SeekPosition", mm[mm.Duration = 17545] = "Duration", mm[mm.Info = 357149030] = "Info", mm[mm.TimestampScale = 2807729] = "TimestampScale", mm[mm.MuxingApp = 19840] = "MuxingApp", mm[mm.WritingApp = 22337] = "WritingApp", mm[mm.Tracks = 374648427] = "Tracks", mm[mm.TrackEntry = 174] = "TrackEntry", mm[mm.TrackNumber = 215] = "TrackNumber", mm[mm.TrackUID = 29637] = "TrackUID", mm[mm.TrackType = 131] = "TrackType", mm[mm.FlagEnabled = 185] = "FlagEnabled", mm[mm.FlagDefault = 136] = "FlagDefault", mm[mm.FlagForced = 21930] = "FlagForced", mm[mm.FlagOriginal = 21934] = "FlagOriginal", mm[mm.FlagHearingImpaired = 21931] = "FlagHearingImpaired", mm[mm.FlagVisualImpaired = 21932] = "FlagVisualImpaired", mm[mm.FlagCommentary = 21935] = "FlagCommentary", mm[mm.FlagLacing = 156] = "FlagLacing", mm[mm.Name = 21358] = "Name", mm[mm.Language = 2274716] = "Language", mm[mm.LanguageBCP47 = 2274717] = "LanguageBCP47", mm[mm.CodecID = 134] = "CodecID", mm[mm.CodecPrivate = 25506] = "CodecPrivate", mm[mm.CodecDelay = 22186] = "CodecDelay", mm[mm.SeekPreRoll = 22203] = "SeekPreRoll", mm[mm.DefaultDuration = 2352003] = "DefaultDuration", mm[mm.Video = 224] = "Video", mm[mm.PixelWidth = 176] = "PixelWidth", mm[mm.PixelHeight = 186] = "PixelHeight", mm[mm.DisplayWidth = 21680] = "DisplayWidth", mm[mm.DisplayHeight = 21690] = "DisplayHeight", mm[mm.DisplayUnit = 21682] = "DisplayUnit", mm[mm.AlphaMode = 21440] = "AlphaMode", mm[mm.Audio = 225] = "Audio", mm[mm.SamplingFrequency = 181] = "SamplingFrequency", mm[mm.Channels = 159] = "Channels", mm[mm.BitDepth = 25188] = "BitDepth", mm[mm.SimpleBlock = 163] = "SimpleBlock", mm[mm.BlockGroup = 160] = "BlockGroup", mm[mm.Block = 161] = "Block", mm[mm.BlockAdditions = 30113] = "BlockAdditions", mm[mm.BlockMore = 166] = "BlockMore", mm[mm.BlockAdditional = 165] = "BlockAdditional", mm[mm.BlockAddID = 238] = "BlockAddID", mm[mm.BlockDuration = 155] = "BlockDuration", mm[mm.ReferenceBlock = 251] = "ReferenceBlock", mm[mm.Cluster = 524531317] = "Cluster", mm[mm.Timestamp = 231] = "Timestamp", mm[mm.Cues = 475249515] = "Cues", mm[mm.CuePoint = 187] = "CuePoint", mm[mm.CueTime = 179] = "CueTime", mm[mm.CueTrackPositions = 183] = "CueTrackPositions", mm[mm.CueTrack = 247] = "CueTrack", mm[mm.CueClusterPosition = 241] = "CueClusterPosition", mm[mm.Colour = 21936] = "Colour", mm[mm.MatrixCoefficients = 21937] = "MatrixCoefficients", mm[mm.TransferCharacteristics = 21946] = "TransferCharacteristics", mm[mm.Primaries = 21947] = "Primaries", mm[mm.Range = 21945] = "Range", mm[mm.Projection = 30320] = "Projection", mm[mm.ProjectionType = 30321] = "ProjectionType", mm[mm.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", mm[mm.ProjectionPosePitch = 30324] = "ProjectionPosePitch", mm[mm.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", mm[mm.Attachments = 423732329] = "Attachments", mm[mm.AttachedFile = 24999] = "AttachedFile", mm[mm.FileDescription = 18046] = "FileDescription", mm[mm.FileName = 18030] = "FileName", mm[mm.FileMediaType = 18016] = "FileMediaType", mm[mm.FileData = 18012] = "FileData", mm[mm.FileUID = 18094] = "FileUID", mm[mm.Chapters = 272869232] = "Chapters", mm[mm.Tags = 307544935] = "Tags", mm[mm.Tag = 29555] = "Tag", mm[mm.Targets = 25536] = "Targets", mm[mm.TargetTypeValue = 26826] = "TargetTypeValue", mm[mm.TargetType = 25546] = "TargetType", mm[mm.TagTrackUID = 25541] = "TagTrackUID", mm[mm.TagEditionUID = 25545] = "TagEditionUID", mm[mm.TagChapterUID = 25540] = "TagChapterUID", mm[mm.TagAttachmentUID = 25542] = "TagAttachmentUID", mm[mm.SimpleTag = 26568] = "SimpleTag", mm[mm.TagName = 17827] = "TagName", mm[mm.TagLanguage = 17530] = "TagLanguage", mm[mm.TagString = 17543] = "TagString", mm[mm.TagBinary = 17541] = "TagBinary", mm[mm.ContentEncodings = 28032] = "ContentEncodings", mm[mm.ContentEncoding = 25152] = "ContentEncoding", mm[mm.ContentEncodingOrder = 20529] = "ContentEncodingOrder", mm[mm.ContentEncodingScope = 20530] = "ContentEncodingScope", mm[mm.ContentCompression = 20532] = "ContentCompression", mm[mm.ContentCompAlgo = 16980] = "ContentCompAlgo", mm[mm.ContentCompSettings = 16981] = "ContentCompSettings", mm[mm.ContentEncryption = 20533] = "ContentEncryption"
    }(pU || (pU = {}));
    pU.EBML, pU.Segment, pU.SeekHead, pU.Info, pU.Cluster, pU.Tracks, pU.Cues, pU.Attachments, pU.Chapters, pU.Tags;
    const MU = mm => mm < 256 ? 1 : mm < 65536 ? 2 : mm < 1 << 24 ? 3 : mm < 2 ** 32 ? 4 : mm < 2 ** 40 ? 5 : 6,
      KU = mm => mm < 256n ? 1 : mm < 65536n ? 2 : mm < 1n << 24n ? 3 : mm < 1n << 32n ? 4 : mm < 1n << 40n ? 5 : mm < 1n << 48n ? 6 : mm < 1n << 56n ? 7 : 8,
      QU = mm => mm >= -64 && mm < 64 ? 1 : mm >= -8192 && mm < 8192 ? 2 : mm >= -1048576 && mm < 1 << 20 ? 3 : mm >= -(1 << 27) && mm < 1 << 27 ? 4 : mm >= -(2 ** 34) && mm < 2 ** 34 ? 5 : 6;
    class qU {
      constructor(mm) {
        this.writer = mm, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(mm) {
        this.helperView.setUint8(0, mm), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(mm) {
        this.helperView.setFloat32(0, mm, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(mm) {
        this.helperView.setFloat64(0, mm, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU(mm),
          Um = 0;
        switch (Hm) {
          case 6:
            this.helperView.setUint8(Um++, mm / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Um++, mm / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Um++, mm >> 24);
          case 3:
            this.helperView.setUint8(Um++, mm >> 16);
          case 2:
            this.helperView.setUint8(Um++, mm >> 8);
          case 1:
            this.helperView.setUint8(Um++, mm);
            break;
          default:
            throw new Error("Bad unsigned int size " + Hm)
        }
        this.writer.write(this.helper.subarray(0, Um))
      }
      writeUnsignedBigInt(mm) {
        let Hm = 0;
        for (let Um = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU(mm)) - 1; Um >= 0; Um--) this.helperView.setUint8(Hm++, Number(mm >> BigInt(8 * Um) & 0xffn));
        this.writer.write(this.helper.subarray(0, Hm))
      }
      writeSignedInt(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QU(mm);
        mm < 0 && (mm += 2 ** (8 * Hm)), this.writeUnsignedInt(mm, Hm)
      }
      writeVarInt(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (mm => {
            if (mm < 127) return 1;
            if (mm < 16383) return 2;
            if (mm < 2097151) return 3;
            if (mm < 268435455) return 4;
            if (mm < 2 ** 35 - 1) return 5;
            if (mm < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + mm)
          })(mm),
          Um = 0;
        switch (Hm) {
          case 1:
            this.helperView.setUint8(Um++, 128 | mm);
            break;
          case 2:
            this.helperView.setUint8(Um++, 64 | mm >> 8), this.helperView.setUint8(Um++, mm);
            break;
          case 3:
            this.helperView.setUint8(Um++, 32 | mm >> 16), this.helperView.setUint8(Um++, mm >> 8), this.helperView.setUint8(Um++, mm);
            break;
          case 4:
            this.helperView.setUint8(Um++, 16 | mm >> 24), this.helperView.setUint8(Um++, mm >> 16), this.helperView.setUint8(Um++, mm >> 8), this.helperView.setUint8(Um++, mm);
            break;
          case 5:
            this.helperView.setUint8(Um++, 8 | mm / 2 ** 32 & 7), this.helperView.setUint8(Um++, mm >> 24), this.helperView.setUint8(Um++, mm >> 16), this.helperView.setUint8(Um++, mm >> 8), this.helperView.setUint8(Um++, mm);
            break;
          case 6:
            this.helperView.setUint8(Um++, 4 | mm / 2 ** 40 & 3), this.helperView.setUint8(Um++, mm / 2 ** 32 | 0), this.helperView.setUint8(Um++, mm >> 24), this.helperView.setUint8(Um++, mm >> 16), this.helperView.setUint8(Um++, mm >> 8), this.helperView.setUint8(Um++, mm);
            break;
          default:
            throw new Error("Bad EBML varint size " + Hm)
        }
        this.writer.write(this.helper.subarray(0, Um))
      }
      writeAsciiString(mm) {
        this.writer.write(new Uint8Array(mm.split("").map((mm => mm.charCodeAt(0)))))
      }
      writeEBML(mm) {
        if (null !== mm)
          if (mm instanceof Uint8Array) this.writer.write(mm);
          else if (Array.isArray(mm))
          for (const Hm of mm) this.writeEBML(Hm);
        else if (this.offsets.set(mm, this.writer.getPos()), this.writeUnsignedInt(mm.id), Array.isArray(mm.data)) {
          const Hm = this.writer.getPos(),
            Um = -1 === mm.size ? 1 : mm.size ?? 4; - 1 === mm.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Um);
          const dm = this.writer.getPos();
          if (this.dataOffsets.set(mm, dm), this.writeEBML(mm.data), -1 !== mm.size) {
            const mm = this.writer.getPos() - dm,
              xm = this.writer.getPos();
            this.writer.seek(Hm), this.writeVarInt(mm, Um), this.writer.seek(xm)
          }
        } else if ("number" === typeof mm.data) {
          const Hm = mm.size ?? MU(mm.data);
          this.writeVarInt(Hm), this.writeUnsignedInt(mm.data, Hm)
        } else if ("bigint" === typeof mm.data) {
          const Hm = mm.size ?? KU(mm.data);
          this.writeVarInt(Hm), this.writeUnsignedBigInt(mm.data, Hm)
        } else if ("string" === typeof mm.data) this.writeVarInt(mm.data.length), this.writeAsciiString(mm.data);
        else if (mm.data instanceof Uint8Array) this.writeVarInt(mm.data.byteLength, mm.size), this.writer.write(mm.data);
        else if (mm.data instanceof lU) this.writeVarInt(4), this.writeFloat32(mm.data.value);
        else if (mm.data instanceof IU) this.writeVarInt(8), this.writeFloat64(mm.data.value);
        else if (mm.data instanceof NU) {
          const Hm = mm.size ?? QU(mm.data.value);
          this.writeVarInt(Hm), this.writeSignedInt(mm.data.value, Hm)
        } else if (mm.data instanceof sU) {
          const Hm = Bm.$c.encode(mm.data.value);
          this.writeVarInt(Hm.length), this.writer.write(Hm)
        } else(0, Bm.G)(mm.data)
      }
    }
    const cU = {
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
    const vU = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class XU extends km {
      constructor(mm, Hm) {
        super(mm), this.trackDatas = [], this.allTracksKnown = (0, Bm.uc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Hm
      }
      async start() {
        const mm = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new qU(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Hm of this.output.tracks) Hm.isVideoTrack() && Hm.metadata.decoderConfig ? this.getVideoTrackData(Hm, Hm.metadata.primingPacket ?? null, {
          decoderConfig: Hm.metadata.decoderConfig
        }) : Hm.isAudioTrack() && Hm.metadata.decoderConfig && this.getAudioTrackData(Hm, Hm.metadata.primingPacket ?? null, {
          decoderConfig: Hm.metadata.decoderConfig
        });
        mm()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const mm = {
          id: pU.EBML,
          data: [{
            id: pU.EBMLVersion,
            data: 1
          }, {
            id: pU.EBMLReadVersion,
            data: 1
          }, {
            id: pU.EBMLMaxIDLength,
            data: 4
          }, {
            id: pU.EBMLMaxSizeLength,
            data: 8
          }, {
            id: pU.DocType,
            data: this.format instanceof SU ? "webm" : "matroska"
          }, {
            id: pU.DocTypeVersion,
            data: 4
          }, {
            id: pU.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(mm), this.format._options.onEbmlHeader) {
          const {
            data: mm,
            start: Hm
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(mm, Hm)
        }
      }
      maybeCreateSeekHead(mm) {
        if (this.format._options.appendOnly) return;
        const Hm = new Uint8Array([28, 83, 187, 107]),
          Um = new Uint8Array([21, 73, 169, 102]),
          dm = new Uint8Array([22, 84, 174, 107]),
          xm = new Uint8Array([25, 65, 164, 105]),
          Am = new Uint8Array([18, 84, 195, 103]),
          Dm = {
            id: pU.SeekHead,
            data: [{
              id: pU.Seek,
              data: [{
                id: pU.SeekID,
                data: Um
              }, {
                id: pU.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: pU.Seek,
              data: [{
                id: pU.SeekID,
                data: dm
              }, {
                id: pU.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: pU.Seek,
              data: [{
                id: pU.SeekID,
                data: xm
              }, {
                id: pU.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: pU.Seek,
              data: [{
                id: pU.SeekID,
                data: Am
              }, {
                id: pU.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: pU.Seek,
              data: [{
                id: pU.SeekID,
                data: Hm
              }, {
                id: pU.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Dm
      }
      createSegmentInfo() {
        const mm = {
          id: pU.Duration,
          data: new IU(0)
        };
        this.segmentDuration = mm;
        const Hm = {
          id: pU.Info,
          data: [{
            id: pU.TimestampScale,
            data: 1e6
          }, {
            id: pU.MuxingApp,
            data: Nm.b
          }, {
            id: pU.WritingApp,
            data: Nm.b
          }, this.format._options.appendOnly ? null : mm]
        };
        this.segmentInfo = Hm
      }
      createTracks() {
        const mm = {
          id: pU.Tracks,
          data: []
        };
        this.tracksElement = mm;
        for (const Hm of this.trackDatas) {
          let Um = cU[Hm.track.source._codec];
          (0, Bm.H)(Um), "audio" === Hm.type && "dts" === Hm.track.source._codec && ("dtse" === Hm.info.decoderConfig.codec ? Um = "A_DTS/EXPRESS" : "dtsl" === Hm.info.decoderConfig.codec && (Um = "A_DTS/LOSSLESS"));
          let dm = 0;
          if ("audio" === Hm.type && "opus" === Hm.track.source._codec) {
            dm = 8e7;
            const mm = Hm.info.decoderConfig.description;
            if (mm) {
              const Hm = (0, Bm.fd)(mm),
                Um = (0, Rm.mb)(Hm);
              dm = Math.round(Um.preSkip / xm.i * 1e9)
            }
          }
          mm.data.push({
            id: pU.TrackEntry,
            data: [{
              id: pU.TrackNumber,
              data: Hm.track.id
            }, {
              id: pU.TrackUID,
              data: Hm.track.id
            }, {
              id: pU.TrackType,
              data: vU[Hm.type]
            }, !1 === Hm.track.metadata.disposition?.default ? {
              id: pU.FlagDefault,
              data: 0
            } : null, Hm.track.metadata.disposition?.forced ? {
              id: pU.FlagForced,
              data: 1
            } : null, Hm.track.metadata.disposition?.hearingImpaired ? {
              id: pU.FlagHearingImpaired,
              data: 1
            } : null, Hm.track.metadata.disposition?.visuallyImpaired ? {
              id: pU.FlagVisualImpaired,
              data: 1
            } : null, Hm.track.metadata.disposition?.original ? {
              id: pU.FlagOriginal,
              data: 1
            } : null, Hm.track.metadata.disposition?.commentary ? {
              id: pU.FlagCommentary,
              data: 1
            } : null, {
              id: pU.FlagLacing,
              data: 0
            }, {
              id: pU.Language,
              data: Hm.track.metadata.languageCode ?? Bm.A
            }, {
              id: pU.CodecID,
              data: Um
            }, Hm.codecPrivate ? {
              id: pU.CodecPrivate,
              data: (0, Bm.fd)(Hm.codecPrivate)
            } : null, dm > 0 ? {
              id: pU.SeekPreRoll,
              data: dm
            } : null, void 0 !== Hm.track.metadata.name ? {
              id: pU.Name,
              data: new sU(Hm.track.metadata.name)
            } : null, "video" === Hm.type ? this.videoSpecificTrackInfo(Hm) : null, "audio" === Hm.type ? this.audioSpecificTrackInfo(Hm) : null, "subtitle" === Hm.type ? this.subtitleSpecificTrackInfo(Hm) : null]
          })
        }
      }
      videoSpecificTrackInfo(mm) {
        const {
          frameRate: Hm,
          transformationMatrix: Um
        } = mm.track.metadata, dm = [Hm ? {
          id: pU.DefaultDuration,
          data: 1e9 / Hm
        } : null];
        let xm, Am, Dm;
        if (Um) {
          xm = (0, Bm.hb)(Um);
          const mm = (0, Bm.jc)((0, Bm.Dc)(-xm), Um);
          Am = Math.sign(mm[0]), Dm = Math.sign(mm[4]), -1 === Dm && (Dm = 1, Am = -Am, xm = (0, Bm.mc)(xm + 180))
        } else xm = mm.track.metadata.rotation ?? 0, Am = mm.track.metadata.flip ? -1 : 1, Dm = 1;
        const Pm = xm ? (0, Bm.mc)(-1 === Am ? xm : -xm) : 0,
          Lm = Math.round(Math.acos(Am) * Bm.p),
          Fm = Math.round(Math.acos(Dm) * Bm.p),
          hm = !!mm.info.aspectRatio && mm.info.aspectRatio.num * mm.info.height !== mm.info.aspectRatio.den * mm.info.width,
          bm = mm.info.decoderConfig.colorSpace,
          am = {
            id: pU.Video,
            data: [{
              id: pU.PixelWidth,
              data: mm.info.width
            }, {
              id: pU.PixelHeight,
              data: mm.info.height
            }, hm ? {
              id: pU.DisplayWidth,
              data: mm.info.aspectRatio.num
            } : null, hm ? {
              id: pU.DisplayHeight,
              data: mm.info.aspectRatio.den
            } : null, hm ? {
              id: pU.DisplayUnit,
              data: 3
            } : null, mm.info.alphaMode ? {
              id: pU.AlphaMode,
              data: 1
            } : null, (0, Bm.cb)(bm) ? null : {
              id: pU.Colour,
              data: [{
                id: pU.MatrixCoefficients,
                data: null != bm?.matrix ? Bm.o[bm.matrix] : 2
              }, {
                id: pU.TransferCharacteristics,
                data: null != bm?.transfer ? Bm.x[bm.transfer] : 2
              }, {
                id: pU.Primaries,
                data: null != bm?.primaries ? Bm.f[bm.primaries] : 2
              }, {
                id: pU.Range,
                data: null != bm?.fullRange ? bm.fullRange ? 2 : 1 : 0
              }]
            }, Pm || Lm || Fm ? {
              id: pU.Projection,
              data: [{
                id: pU.ProjectionType,
                data: 0
              }, Lm ? {
                id: pU.ProjectionPoseYaw,
                data: new lU(Lm)
              } : null, Fm ? {
                id: pU.ProjectionPosePitch,
                data: new lU(Fm)
              } : null, Pm ? {
                id: pU.ProjectionPoseRoll,
                data: new lU((Pm + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return dm.push(am), dm
      }
      audioSpecificTrackInfo(mm) {
        const Hm = xm.k.includes(mm.track.source._codec) ? (0, xm.P)(mm.track.source._codec) : null;
        return [{
          id: pU.Audio,
          data: [{
            id: pU.SamplingFrequency,
            data: new lU(mm.info.sampleRate)
          }, {
            id: pU.Channels,
            data: mm.info.numberOfChannels
          }, Hm ? {
            id: pU.BitDepth,
            data: 8 * Hm.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(mm) {
        return []
      }
      maybeCreateTags() {
        const mm = [],
          Hm = (Hm, Um) => {
            mm.push({
              id: pU.SimpleTag,
              data: [{
                id: pU.TagName,
                data: new sU(Hm)
              }, "string" === typeof Um ? {
                id: pU.TagString,
                data: new sU(Um)
              } : {
                id: pU.TagBinary,
                data: Um
              }]
            })
          },
          Um = this.output._metadataTags,
          dm = new Set;
        for (const {
            key: xm,
            value: Am
          }
          of(0, Bm.Zb)(Um)) switch (xm) {
          case "title":
            Hm("TITLE", Am), dm.add("TITLE");
            break;
          case "description":
            Hm("DESCRIPTION", Am), dm.add("DESCRIPTION");
            break;
          case "artist":
            Hm("ARTIST", Am), dm.add("ARTIST");
            break;
          case "album":
            Hm("ALBUM", Am), dm.add("ALBUM");
            break;
          case "albumArtist":
            Hm("ALBUM_ARTIST", Am), dm.add("ALBUM_ARTIST");
            break;
          case "genre":
            Hm("GENRE", Am), dm.add("GENRE");
            break;
          case "beatsPerMinute":
            Hm("BPM", Am.toString()), dm.add("BPM");
            break;
          case "comment":
            Hm("COMMENT", Am), dm.add("COMMENT");
            break;
          case "lyrics":
            Hm("LYRICS", Am), dm.add("LYRICS");
            break;
          case "date":
            Hm("DATE", Am.toISOString().slice(0, 10)), dm.add("DATE");
            break;
          case "trackNumber":
            Hm("PART_NUMBER", void 0 !== Um.tracksTotal ? `${Am}/${Um.tracksTotal}` : Am.toString()), dm.add("PART_NUMBER");
            break;
          case "discNumber":
            Hm("DISC", void 0 !== Um.discsTotal ? `${Am}/${Um.discsTotal}` : Am.toString()), dm.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Bm.G)(xm)
        }
        if (Um.raw)
          for (const xm in Um.raw) {
            const mm = Um.raw[xm];
            null == mm || dm.has(xm) || ("string" === typeof mm || mm instanceof Uint8Array) && Hm(xm, mm)
          }
        0 !== mm.length && (this.tagsElement = {
          id: pU.Tags,
          data: [{
            id: pU.Tag,
            data: [{
              id: pU.Targets,
              data: [{
                id: pU.TargetTypeValue,
                data: 50
              }, {
                id: pU.TargetType,
                data: "MOVIE"
              }]
            }, ...mm]
          }]
        })
      }
      maybeCreateAttachments() {
        const mm = this.output._metadataTags,
          Hm = [],
          Um = new Set,
          dm = mm.images ?? [];
        for (const xm of dm) {
          let mm, dm = xm.name;
          if (void 0 === dm) {
            dm = ("coverFront" === xm.kind ? "cover" : "coverBack" === xm.kind ? "back" : "image") + ((0, Bm.xb)(xm.mimeType) ?? "")
          }
          for (;;) {
            mm = 0n;
            for (let Hm = 0; Hm < 8; Hm++) mm <<= 8n, mm |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== mm && !Um.has(mm)) break
          }
          Um.add(mm), Hm.push({
            id: pU.AttachedFile,
            data: [void 0 !== xm.description ? {
              id: pU.FileDescription,
              data: new sU(xm.description)
            } : null, {
              id: pU.FileName,
              data: new sU(dm)
            }, {
              id: pU.FileMediaType,
              data: xm.mimeType
            }, {
              id: pU.FileData,
              data: xm.data
            }, {
              id: pU.FileUID,
              data: mm
            }]
          })
        }
        for (const [xm, Am] of Object.entries(mm.raw ?? {})) {
          if (!(Am instanceof am.c)) continue;
          /^\d+$/.test(xm) && (dm.find((mm => mm.mimeType === Am.mimeType && (0, Bm.hd)(mm.data, Am.data))) || Hm.push({
            id: pU.AttachedFile,
            data: [void 0 !== Am.description ? {
              id: pU.FileDescription,
              data: new sU(Am.description)
            } : null, {
              id: pU.FileName,
              data: new sU(Am.name ?? "")
            }, {
              id: pU.FileMediaType,
              data: Am.mimeType ?? ""
            }, {
              id: pU.FileData,
              data: Am.data
            }, {
              id: pU.FileUID,
              data: BigInt(xm)
            }]
          }))
        }
        0 !== Hm.length && (this.attachmentsElement = {
          id: pU.Attachments,
          data: Hm
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const mm = {
          id: pU.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = mm, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(mm), this.format._options.onSegmentHeader) {
          const {
            data: mm,
            start: Hm
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(mm, Hm)
        }
      }
      createCues() {
        this.cues = {
          id: pU.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Bm.H)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const mm of this.output.tracks)
          if (!mm.source._closed && !this.trackDatas.some((Hm => Hm.track === mm))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const mm = this.trackDatas.map((mm => {
          if ("video" === mm.type) return mm.info.decoderConfig.codec;
          if ("audio" === mm.type) return mm.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [mm.track.source._codec]
        }));
        return (mm => {
          let Hm = (mm.hasVideo ? "video/" : mm.hasAudio ? "audio/" : "application/") + (mm.isWebM ? "webm" : "x-matroska");
          mm.codecStrings.length > 0 && (Hm += `; codecs="${[...new Set(mm.codecStrings.filter(Boolean))].join(", ")}"`);
          return Hm
        })({
          isWebM: this.format instanceof SU,
          hasVideo: this.trackDatas.some((mm => "video" === mm.type)),
          hasAudio: this.trackDatas.some((mm => "audio" === mm.type)),
          codecStrings: mm
        })
      }
      getVideoTrackData(mm, Hm, Um) {
        const dm = this.trackDatas.find((Hm => Hm.track === mm));
        if (dm) return dm;
        (0, xm.X)(Um, mm.source._codec), (0, Bm.H)(Um), (0, Bm.H)(Um.decoderConfig), (0, Bm.H)(void 0 !== Um.decoderConfig.codedWidth), (0, Bm.H)(void 0 !== Um.decoderConfig.codedHeight);
        const Am = Um.decoderConfig.displayAspectWidth,
          Dm = Um.decoderConfig.displayAspectHeight,
          Pm = void 0 === Am || void 0 === Dm ? null : (0, Bm.Wc)({
            num: Am,
            den: Dm
          }),
          Lm = {
            track: mm,
            type: "video",
            info: {
              width: Um.decoderConfig.codedWidth,
              height: Um.decoderConfig.codedHeight,
              aspectRatio: Pm,
              decoderConfig: Um.decoderConfig,
              alphaMode: mm.metadata.canBeTransparent || (Hm ? !!Hm.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Um.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === mm.source._codec ? Lm.codecPrivate = new Uint8Array((0, xm.E)(Lm.info.decoderConfig.codec)) : "av1" === mm.source._codec ? Lm.codecPrivate = new Uint8Array((0, xm.A)(Lm.info.decoderConfig.codec)) : "prores" === mm.source._codec && (Lm.codecPrivate = Bm.$c.encode(Um.decoderConfig.codec)), this.trackDatas.push(Lm), this.trackDatas.sort(((mm, Hm) => mm.track.id - Hm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Lm
      }
      getAudioTrackData(mm, Hm, Um) {
        const Am = this.trackDatas.find((Hm => Hm.track === mm));
        if (Am) return Am;
        (0, xm.S)(Um, mm.source._codec), (0, Bm.H)(Um), (0, Bm.H)(Um.decoderConfig);
        const Dm = {
          ...Um.decoderConfig
        };
        let Lm = !1;
        if ("aac" === mm.source._codec && !Dm.description) {
          if (!Hm) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const mm = FU(Pm.tempFromBytes(Hm.data));
          if (!mm) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Um = dm.g[mm.samplingFrequencyIndex],
            xm = dm.e[mm.channelConfiguration];
          if (void 0 === Um || void 0 === xm) throw new Error("Invalid ADTS frame header.");
          Dm.description = (0, dm.i)({
            objectType: mm.objectType,
            outputSampleRate: Um,
            outputNumberOfChannels: xm
          }), Lm = !0
        }
        const Fm = {
          track: mm,
          type: "audio",
          info: {
            numberOfChannels: Um.decoderConfig.numberOfChannels,
            sampleRate: Um.decoderConfig.sampleRate,
            decoderConfig: Dm,
            requiresAdtsStripping: Lm
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Dm.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Fm), this.trackDatas.sort(((mm, Hm) => mm.track.id - Hm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Fm
      }
      getSubtitleTrackData(mm, Hm) {
        const Um = this.trackDatas.find((Hm => Hm.track === mm));
        if (Um) return Um;
        (0, xm.V)(Hm), (0, Bm.H)(Hm), (0, Bm.H)(Hm.config);
        const dm = {
          track: mm,
          type: "subtitle",
          info: {
            config: Hm.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Bm.$c.encode(Hm.config.description),
          closed: !1
        };
        return this.trackDatas.push(dm), this.trackDatas.sort(((mm, Hm) => mm.track.id - Hm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dm
      }
      async addEncodedVideoPacket(mm, Hm, Um) {
        const dm = await this.mutex.acquire();
        try {
          const dm = this.getVideoTrackData(mm, Hm, Um);
          dm.info.alphaMode ??= !!Hm.sideData.alpha;
          let xm = Hm.data;
          if ("prores" === mm.source._codec) {
            if (xm.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            xm = xm.subarray(8)
          }
          const Am = "key" === Hm.type;
          this.validateTimestamp(dm.track, Hm.timestamp, Am);
          let Dm = Hm.timestamp,
            Pm = Hm.duration;
          void 0 !== mm.metadata.frameRate && (Dm = (0, Bm.Ec)(Dm, mm.metadata.frameRate), Pm = (0, Bm.Ec)(Pm, mm.metadata.frameRate));
          const Lm = dm.info.alphaMode ? Hm.sideData.alpha ?? null : null,
            Fm = this.createInternalChunk(xm, Dm, Pm, Hm.type, Lm);
          "vp9" === mm.source._codec && this.fixVP9ColorSpace(dm, Fm), dm.chunkQueue.push(Fm), await this.interleaveChunks()
        } finally {
          dm()
        }
      }
      async addEncodedAudioPacket(mm, Hm, Um) {
        const dm = await this.mutex.acquire();
        try {
          const dm = this.getAudioTrackData(mm, Hm, Um);
          let xm = Hm.data;
          if (dm.info.requiresAdtsStripping) {
            const mm = FU(Pm.tempFromBytes(xm));
            if (!mm) throw new Error("Expected ADTS frame, didn't get one.");
            const Hm = null === mm.crcCheck ? 7 : 9;
            xm = xm.subarray(Hm)
          }
          const Am = "key" === Hm.type;
          this.validateTimestamp(dm.track, Hm.timestamp, Am);
          const Dm = this.createInternalChunk(xm, Hm.timestamp, Hm.duration, Hm.type);
          dm.chunkQueue.push(Dm), await this.interleaveChunks()
        } finally {
          dm()
        }
      }
      async addSubtitleCue(mm, Hm, Um) {
        const dm = await this.mutex.acquire();
        try {
          const dm = this.getSubtitleTrackData(mm, Um);
          this.validateTimestamp(dm.track, Hm.timestamp, !0);
          let xm = Hm.text;
          const Am = Math.round(1e3 * Hm.timestamp);
          Im.f.lastIndex = 0, xm = xm.replace(Im.f, (mm => {
            const Hm = (0, Im.h)(mm.slice(1, -1)) - Am;
            return `<${(0,Im.d)(Hm)}>`
          }));
          const Dm = Bm.$c.encode(xm),
            Pm = `${Hm.settings??""}\n${Hm.identifier??""}\n${Hm.notes??""}`,
            Lm = this.createInternalChunk(Dm, Hm.timestamp, Hm.duration, "key", Pm.trim() ? Bm.$c.encode(Pm) : null);
          dm.chunkQueue.push(Lm), await this.interleaveChunks()
        } finally {
          dm()
        }
      }
      async interleaveChunks() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (mm || this.allTracksAreKnown()) {
          mm: for (;;) {
            let Hm = null,
              Um = 1 / 0;
            for (const xm of this.trackDatas) {
              if (!mm && 0 === xm.chunkQueue.length && !xm.closed) break mm;
              xm.chunkQueue.length > 0 && xm.chunkQueue[0].timestamp < Um && (Hm = xm, Um = xm.chunkQueue[0].timestamp)
            }
            if (!Hm) break;
            const dm = Hm.chunkQueue.shift();
            this.writeBlock(Hm, dm)
          }
          mm || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(mm, Hm) {
        if ("key" !== Hm.type) return;
        if (!mm.info.decoderConfig.colorSpace || !mm.info.decoderConfig.colorSpace.matrix) return;
        const Um = new lm.c(Hm.data);
        Um.skipBits(2);
        const dm = Um.readBits(1),
          xm = (Um.readBits(1) << 1) + dm;
        3 === xm && Um.skipBits(1);
        if (Um.readBits(1)) return;
        if (0 !== Um.readBits(1)) return;
        Um.skipBits(2);
        if (4817730 !== Um.readBits(24)) return;
        xm >= 2 && Um.skipBits(1);
        const Am = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [mm.info.decoderConfig.colorSpace.matrix];
        (0, Bm.od)(Hm.data, Um.pos, Um.pos + 3, Am)
      }
      createInternalChunk(mm, Hm, Um, dm) {
        return {
          data: mm,
          type: dm,
          timestamp: Hm,
          duration: Um,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(mm, Hm) {
        this.segment || this.createSegment();
        const Um = Math.round(1e3 * Hm.timestamp),
          dm = this.trackDatas.every((Um => {
            if (mm === Um) return "key" === Hm.type;
            const dm = Um.chunkQueue[0];
            return dm ? "key" === dm.type : Um.closed
          }));
        let xm = !1;
        if (this.currentCluster) {
          (0, Bm.H)(null !== this.currentClusterStartMsTimestamp), (0, Bm.H)(null !== this.currentClusterMaxMsTimestamp);
          const mm = Um - this.currentClusterStartMsTimestamp;
          xm = dm && Um > this.currentClusterMaxMsTimestamp && mm >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || mm > 32767
        } else xm = !0;
        xm && this.createNewCluster(Um);
        const Am = Um - this.currentClusterStartMsTimestamp;
        if (Am < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const mm = this.format instanceof SU ? "WebM" : "Matroska";
            Dm.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${mm}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Pm = new Uint8Array(4),
          Lm = new DataView(Pm.buffer);
        Lm.setUint8(0, 128 | mm.track.id), Lm.setInt16(1, Am, !1);
        const Fm = Math.round(1e3 * Hm.duration);
        if (!!Hm.additions || "subtitle" === mm.type) {
          const dm = {
            id: pU.BlockGroup,
            data: [{
              id: pU.Block,
              data: [Pm, Hm.data]
            }, "delta" === Hm.type ? {
              id: pU.ReferenceBlock,
              data: new NU(mm.lastWrittenMsTimestamp - Um)
            } : null, Hm.additions ? {
              id: pU.BlockAdditions,
              data: [{
                id: pU.BlockMore,
                data: [{
                  id: pU.BlockAddID,
                  data: 1
                }, {
                  id: pU.BlockAdditional,
                  data: Hm.additions
                }]
              }]
            } : null, Fm > 0 ? {
              id: pU.BlockDuration,
              data: Fm
            } : null]
          };
          this.ebmlWriter.writeEBML(dm)
        } else {
          Lm.setUint8(3, Number("key" === Hm.type) << 7);
          const mm = {
            id: pU.SimpleBlock,
            data: [Pm, Hm.data]
          };
          this.ebmlWriter.writeEBML(mm)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Um), this.endTimestamp = Math.max(this.endTimestamp, Um + Fm), mm.lastWrittenMsTimestamp = Um, this.trackDatasInCurrentCluster.has(mm) || this.trackDatasInCurrentCluster.set(mm, {
          firstMsTimestamp: Um
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Um)
      }
      createNewCluster(mm) {
        mm = Math.max(0, mm), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: pU.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: pU.Timestamp,
            data: mm
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = mm, this.currentClusterMaxMsTimestamp = mm, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Bm.H)(this.currentCluster), !this.format._options.appendOnly) {
          const mm = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Hm = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(mm, 5), this.writer.seek(Hm)
        }
        if (this.format._options.onCluster) {
          (0, Bm.H)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: mm,
            start: Hm
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(mm, Hm, this.currentClusterStartMsTimestamp / 1e3)
        }
        const mm = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Hm = new Map;
        for (const [dm, {
            firstMsTimestamp: xm
          }] of this.trackDatasInCurrentCluster) Hm.has(xm) || Hm.set(xm, []), Hm.get(xm).push(dm);
        const Um = [...Hm.entries()].sort(((mm, Hm) => mm[0] - Hm[0]));
        for (const [dm, xm] of Um)(0, Bm.H)(this.cues), this.cues.data.push({
          id: pU.CuePoint,
          data: [{
            id: pU.CueTime,
            data: Math.max(0, dm)
          }, ...xm.map((Hm => ({
            id: pU.CueTrackPositions,
            data: [{
              id: pU.CueTrack,
              data: Hm.track.id
            }, {
              id: pU.CueClusterPosition,
              data: mm
            }]
          })))]
        })
      }
      async onTrackClose(mm) {
        const Hm = await this.mutex.acquire(),
          Um = this.trackDatas.find((Hm => Hm.track === mm));
        Um && (Um.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Hm()
      }
      async finalize() {
        const mm = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Hm of this.trackDatas) Hm.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Bm.H)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const mm = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(mm, 6);
          const Hm = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new IU(Hm), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Bm.H)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        mm()
      }
    }
    const tU = new Uint32Array(256);
    for (let rU = 0; rU < 256; rU++) {
      let mm = rU << 24;
      for (let Hm = 0; Hm < 8; Hm++) mm = 2147483648 & mm ? mm << 1 ^ 79764919 : mm << 1;
      tU[rU] = mm >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const jU = new Uint32Array(256);
    for (let rU = 0; rU < 256; rU++) {
      let mm = rU << 24;
      for (let Hm = 0; Hm < 8; Hm++) mm = 2147483648 & mm ? mm << 1 ^ 79764919 : mm << 1;
      jU[rU] = mm >>> 0 & 4294967295
    }
    const ZU = mm => {
        let Hm = 4294967295;
        for (let Um = 0; Um < mm.length; Um++) {
          const dm = mm[Um];
          Hm = (Hm << 8 ^ jU[Hm >>> 24 ^ dm]) >>> 0
        }
        return Hm
      },
      CU = new Uint8Array(16);
    {
      const mm = (0, Bm.dd)(CU);
      CU[0] = 0, mm.setUint16(1, 45069, !1), mm.setUint16(3, 1, !1), CU[5] = 193, CU[6] = 0, CU[7] = 0, mm.setUint16(8, 1, !1), mm.setUint16(10, 61440, !1), mm.setUint32(12, ZU(CU.subarray(0, 12)), !1)
    }
    var nU;
    Um(43734);
    ! function(mm) {
      mm[mm.PCM = 1] = "PCM", mm[mm.IEEE_FLOAT = 3] = "IEEE_FLOAT", mm[mm.ALAW = 6] = "ALAW", mm[mm.MULAW = 7] = "MULAW", mm[mm.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(nU || (nU = {}));
    Um(43738), Um(43752), Um(43665);
    class oU {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((mm => xm.n.includes(mm)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((mm => xm.c.includes(mm)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((mm => xm.m.includes(mm)))
      }
      _codecUnsupportedHint(mm) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class zU extends oU {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(mm.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== mm.minimumFragmentDuration && (!(0, Bm.Ob)(mm.minimumFragmentDuration) || mm.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== mm.onFtyp && "function" !== typeof mm.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== mm.onMoov && "function" !== typeof mm.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== mm.onMdat && "function" !== typeof mm.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== mm.onMoof && "function" !== typeof mm.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== mm.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(mm.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = mm
      }
      getSupportedTrackCounts() {
        const mm = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: mm
          },
          audio: {
            min: 0,
            max: mm
          },
          subtitle: {
            min: 0,
            max: mm
          },
          total: {
            min: 0,
            max: mm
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
      _createMuxer(mm) {
        return new RU(mm, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class JU extends zU {
      constructor(mm) {
        super(mm)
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
        return [...xm.n, ...xm.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...xm.m]
      }
      _codecUnsupportedHint(mm) {
        return (new TU).getSupportedCodecs().includes(mm) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class uU extends zU {
      constructor(mm) {
        super(mm)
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
        return [...xm.n, ...xm.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...xm.m]
      }
    }
    class TU extends zU {
      constructor(mm) {
        super(mm)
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
        return [...xm.n, ...xm.c]
      }
      _codecUnsupportedHint(mm) {
        return (new JU).getSupportedCodecs().includes(mm) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class eU extends oU {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.appendOnly && "boolean" !== typeof mm.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== mm.minimumClusterDuration && (!(0, Bm.Ob)(mm.minimumClusterDuration) || mm.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== mm.onEbmlHeader && "function" !== typeof mm.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== mm.onSegmentHeader && "function" !== typeof mm.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== mm.onCluster && "function" !== typeof mm.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = mm
      }
      _createMuxer(mm) {
        return new XU(mm, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const mm = 127;
        return {
          video: {
            min: 0,
            max: mm
          },
          audio: {
            min: 0,
            max: mm
          },
          subtitle: {
            min: 0,
            max: mm
          },
          total: {
            min: 0,
            max: mm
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
        return [...xm.n, ...xm.h, ...xm.k.filter((mm => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(mm))), ...xm.m]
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
    class SU extends eU {
      constructor(mm) {
        super(mm)
      }
      getSupportedCodecs() {
        return [...xm.n.filter((mm => ["vp8", "vp9", "av1"].includes(mm))), ...xm.c.filter((mm => ["opus", "vorbis"].includes(mm))), ...xm.m]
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
      _codecUnsupportedHint(mm) {
        return (new eU).getSupportedCodecs().includes(mm) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43665: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => sm
    });
    var dm = Um(43668),
      xm = Um(43676),
      Am = Um(43683),
      Dm = Um(43752),
      Bm = Um(43725),
      Pm = Um(43720),
      Lm = Um(43704),
      Fm = Um(43734),
      hm = Um(43692);
    const bm = ["video", "audio", "subtitle"];
    class am {
      constructor(mm, Hm, Um, dm, xm) {
        this.id = mm, this.output = Hm, this.type = Um, this.source = dm, this.metadata = xm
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
      canBePairedWith(mm) {
        if (!(mm instanceof am)) throw new TypeError("other must be an OutputTrack.");
        if (this === mm) return !1;
        const Hm = (0, dm.ad)(this.metadata.group),
          Um = (0, dm.ad)(mm.metadata.group);
        for (const dm of Hm) {
          if (this.type !== mm.type && Um.some((mm => dm === mm))) return !0;
          if (Um.some((mm => dm._pairedGroups.has(mm)))) return !0
        }
        return !1
      }
    }
    class km extends am {
      constructor(mm, Hm, Um, dm) {
        super(mm, Hm, "video", Um, dm)
      }
    }
    class Rm extends am {
      constructor(mm, Hm, Um, dm) {
        super(mm, Hm, "audio", Um, dm)
      }
    }
    class lm extends am {
      constructor(mm, Hm, Um, dm) {
        super(mm, Hm, "subtitle", Um, dm)
      }
    }
    class Im {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(mm) {
        if (!(mm instanceof Im)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === mm) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(mm), mm._pairedGroups.add(this)
      }
    }
    const Nm = mm => {
      if (!mm || "object" !== typeof mm) throw new TypeError("metadata must be an object.");
      if (void 0 !== mm.languageCode && !(0, dm.Hb)(mm.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== mm.name && "string" !== typeof mm.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== mm.disposition && (0, xm.n)(mm.disposition), void 0 !== mm.maximumPacketCount && (!Number.isInteger(mm.maximumPacketCount) || mm.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== mm.bitrate && (!Number.isFinite(mm.bitrate) || mm.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== mm.averageBitrate && (!Number.isFinite(mm.averageBitrate) || mm.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== mm.group && !(mm.group instanceof Im) && (!Array.isArray(mm.group) || mm.group.some((mm => !(mm instanceof Im))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class sm extends dm.l {
      get target() {
        const mm = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(mm);
        const Hm = this._getRootTarget();
        if ((0, dm.Qb)(Hm)) throw new TypeError(mm);
        return Hm
      }
      constructor(mm) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Im, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new dm.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (!(mm.format instanceof Am.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(mm.target instanceof Bm.f || mm.target instanceof Bm.e)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (mm.target instanceof Bm.f && this._rememberTarget(mm.target), void 0 !== mm.initTarget && !(mm.initTarget instanceof Bm.f) && "function" !== typeof mm.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== mm.onFinalize && "function" !== typeof mm.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = mm.format, this._target = mm.target, this._onFinalize = mm.onFinalize ?? null, this._initTarget = mm.initTarget ?? null, this._initTarget instanceof Bm.f && this._rememberTarget(this._initTarget), this._muxer = mm.format._createMuxer(this)
      }
      _getTargetValidated(mm) {
        (0, dm.H)(this._target instanceof Bm.e);
        const Hm = this._target.getTarget(mm),
          Um = mm => {
            if (!(mm instanceof Bm.f)) throw new TypeError("getTarget must return a Target.");
            return mm
          };
        return (0, dm.Qb)(Hm) ? Hm.then(Um) : Um(Hm)
      }
      async _getTarget(mm) {
        (0, dm.H)(this._target instanceof Bm.e);
        const Hm = await this._getTargetValidated(mm);
        return this._emit("target", {
          target: Hm,
          request: mm,
          isRoot: mm.isRoot
        }), "canceled" === this.state ? await Hm._close() : this._rememberTarget(Hm), Hm
      }
      _rememberTarget(mm) {
        this._unfinalizedTargets.add(mm), mm.on("finalized", (() => this._unfinalizedTargets.delete(mm)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, dm.H)(null !== this._initTarget), this._initTarget instanceof Bm.f) return this._initTarget;
        const mm = await this._initTarget();
        return "canceled" === this.state ? await mm._close() : this._rememberTarget(mm), mm
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof Bm.f) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const mm = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Hm = this._getTargetValidated(mm),
          Um = Hm => ("canceled" === this.state ? Hm._close() : this._rememberTarget(Hm), this._emit("target", {
            target: Hm,
            request: mm,
            isRoot: !0
          }), this._rootTarget = Hm, Hm);
        return (0, dm.Qb)(Hm) ? this._rootTargetPromise = Hm.then(Um) : Um(Hm)
      }
      _getRootWriter(mm) {
        return this._rootWriterPromise ??= (async () => {
          const Hm = await this._getRootTarget(),
            Um = new Pm.b(Hm, "boolean" === typeof mm ? mm : mm(Hm));
          return Um.start(), Um
        })()
      }
      addVideoTrack(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(mm instanceof Dm.p)) throw new TypeError("source must be a VideoSource.");
        if (Nm(Hm), void 0 !== Hm.rotation && ![0, 90, 180, 270].includes(Hm.rotation)) throw new TypeError(`Invalid video rotation: ${Hm.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Hm.flip && "boolean" !== typeof Hm.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Hm.transformationMatrix && (!Array.isArray(Hm.transformationMatrix) || 9 !== Hm.transformationMatrix.length || !Hm.transformationMatrix.every((mm => Number.isFinite(mm))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Hm.frameRate && (!Number.isFinite(Hm.frameRate) || Hm.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Hm.frameRate}. Must be a positive number.`);
        if (void 0 !== Hm.hasOnlyKeyPackets && "boolean" !== typeof Hm.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Hm.canBeTransparent && "boolean" !== typeof Hm.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Hm.decoderConfig && (0, hm.X)({
            decoderConfig: Hm.decoderConfig
          }, mm._codec), void 0 !== Hm.primingPacket) {
          if (!(Hm.primingPacket instanceof Fm.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Hm.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Um = {
          ...Hm
        };
        return Um.group ??= this.defaultTrackGroup, this._addTrack(new km(this.tracks.length + 1, this, mm, Um))
      }
      addAudioTrack(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(mm instanceof Dm.d)) throw new TypeError("source must be an AudioSource.");
        if (Nm(Hm), void 0 !== Hm.decoderConfig && (0, hm.S)({
            decoderConfig: Hm.decoderConfig
          }, mm._codec), void 0 !== Hm.primingPacket) {
          if (!(Hm.primingPacket instanceof Fm.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Hm.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Um = {
          ...Hm
        };
        return Um.group ??= this.defaultTrackGroup, this._addTrack(new Rm(this.tracks.length + 1, this, mm, Um))
      }
      addSubtitleTrack(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(mm instanceof Dm.l)) throw new TypeError("source must be a SubtitleSource.");
        Nm(Hm);
        const Um = {
          ...Hm
        };
        return Um.group ??= this.defaultTrackGroup, this._addTrack(new lm(this.tracks.length + 1, this, mm, Um))
      }
      setMetadataTags(mm) {
        if ((0, xm.m)(mm), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = mm
      }
      _addTrack(mm) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (mm.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Hm = this.format.getSupportedTrackCounts(),
          Um = this.tracks.reduce(((Hm, Um) => Hm + (Um.type === mm.type ? 1 : 0)), 0),
          dm = Hm[mm.type].max;
        if (Um === dm) throw new Error(0 === dm ? `${this.format._name} does not support ${mm.type} tracks.` : `${this.format._name} does not support more than ${dm} ${mm.type} track` + (1 === dm ? "" : "s") + ".");
        const xm = Hm.total.max;
        if (this.tracks.length === xm) throw new Error(`${this.format._name} does not support more than ${xm} tracks` + (1 === xm ? "" : "s") + " in total.");
        if (mm.isVideoTrack()) {
          const Hm = this.format.getSupportedVideoCodecs();
          if (0 === Hm.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(mm.source._codec));
          if (!Hm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Hm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
        } else if (mm.isAudioTrack()) {
          const Hm = this.format.getSupportedAudioCodecs();
          if (0 === Hm.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(mm.source._codec));
          if (!Hm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Hm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
        } else if (mm.isSubtitleTrack()) {
          const Hm = this.format.getSupportedSubtitleCodecs();
          if (0 === Hm.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(mm.source._codec));
          if (!Hm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Hm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
        }
        return this.tracks.push(mm), mm.source._connectedTrack = mm, mm
      }
      hasEnoughTracks() {
        const mm = this.format.getSupportedTrackCounts();
        for (const Um of bm) {
          if (this.tracks.reduce(((mm, Hm) => mm + (Hm.type === Um ? 1 : 0)), 0) < mm[Um].min) return !1
        }
        const Hm = mm.total.min;
        return !(this.tracks.length < Hm)
      }
      async start() {
        const mm = this.format.getSupportedTrackCounts();
        for (const Um of bm) {
          const Hm = this.tracks.reduce(((mm, Hm) => mm + (Hm.type === Um ? 1 : 0)), 0),
            dm = mm[Um].min;
          if (Hm < dm) throw new Error(dm === mm[Um].max ? `${this.format._name} requires exactly ${dm} ${Um} track${1===dm?"":"s"}.` : `${this.format._name} requires at least ${dm} ${Um} track${1===dm?"":"s"}.`)
        }
        const Hm = mm.total.min;
        if (this.tracks.length < Hm) throw new Error(Hm === mm.total.max ? `${this.format._name} requires exactly ${Hm} track` + (1 === Hm ? "" : "s") + "." : `${this.format._name} requires at least ${Hm} track` + (1 === Hm ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Lm.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const mm = this._mutex.acquire();
          try {
            await this._muxer.start();
            const mm = this.tracks.map((mm => mm.source._start()));
            await Promise.all(mm)
          } finally {
            (await mm)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const mm = await this._mutex.acquire();
          try {
            const mm = this.tracks.map((mm => mm.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(mm), await Promise.all([...this._unfinalizedTargets].map((mm => mm._close()))), this._unfinalizedTargets.clear()
          } finally {
            mm()
          }
        })() : void("finalized" === this.state && Lm.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Lm.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const mm = await this._mutex.acquire();
          try {
            const mm = this.tracks.map((mm => mm.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(mm), await this._muxer.finalize(), this._rootWriterPromise) {
              const mm = await this._rootWriterPromise;
              mm.finalized || (await mm.flush(), await mm.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Hm) {
            throw this.state = "canceled", Hm
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((mm => mm._close().catch((() => {}))))), this._unfinalizedTargets.clear(), mm()
          }
        })()
      }
    }
  },
  43734: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      c: () => xm
    });
    var dm = Um(43668);
    const xm = new Uint8Array(0);
    class Am {
      constructor(mm, Hm, Um, dm) {
        let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Dm = arguments.length > 5 ? arguments[5] : void 0,
          Bm = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = mm, this.type = Hm, this.timestamp = Um, this.duration = dm, this.sequenceNumber = Am, mm === xm && void 0 === Dm) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Dm && (Dm = mm.byteLength), !(mm instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Hm && "delta" !== Hm) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Um)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(dm) || dm < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Am)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Dm) || Dm < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Bm && ("object" !== typeof Bm || !Bm)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Bm?.alpha && !(Bm.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Bm?.alphaByteLength && (!Number.isInteger(Bm.alphaByteLength) || Bm.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Dm, this.sideData = Bm ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === xm
      }
      get microsecondTimestamp() {
        return Math.trunc(dm.t * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dm.t * this.duration)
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
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: mm,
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
      static fromEncodedChunk(mm, Hm) {
        if (!(mm instanceof EncodedVideoChunk || mm instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Um = new Uint8Array(mm.byteLength);
        return mm.copyTo(Um), new Am(Um, mm.type, mm.timestamp / 1e6, (mm.duration ?? 0) / 1e6, void 0, void 0, Hm)
      }
      clone(mm) {
        if (void 0 !== mm && ("object" !== typeof mm || null === mm)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== mm?.data && !(mm.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== mm?.type && "key" !== mm.type && "delta" !== mm.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== mm?.timestamp && !Number.isFinite(mm.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== mm?.duration && !Number.isFinite(mm.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== mm?.sequenceNumber && !Number.isFinite(mm.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== mm?.sideData && ("object" !== typeof mm.sideData || null === mm.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Am(mm?.data ?? this.data, mm?.type ?? this.type, mm?.timestamp ?? this.timestamp, mm?.duration ?? this.duration, mm?.sequenceNumber ?? this.sequenceNumber, this.byteLength, mm?.sideData ?? this.sideData)
      }
    }
  },
  43743: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => nm,
      e: () => am,
      h: () => rm,
      i: () => em,
      m: () => Mm
    });
    var dm = Um(43668),
      xm = Um(43704),
      Am = function(mm, Hm, Um) {
        if (null !== Hm && void 0 !== Hm) {
          if ("object" !== typeof Hm && "function" !== typeof Hm) throw new TypeError("Object expected.");
          var dm, xm;
          if (Um) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            dm = Hm[Symbol.asyncDispose]
          }
          if (void 0 === dm) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            dm = Hm[Symbol.dispose], Um && (xm = dm)
          }
          if ("function" !== typeof dm) throw new TypeError("Object not disposable.");
          xm && (dm = function() {
            try {
              xm.call(this)
            } catch (mm) {
              return Promise.reject(mm)
            }
          }), mm.stack.push({
            value: Hm,
            dispose: dm,
            async: Um
          })
        } else Um && mm.stack.push({
          async: !0
        });
        return Hm
      },
      Dm = function(mm) {
        return function(Hm) {
          function Um(Um) {
            Hm.error = Hm.hasError ? new mm(Um, Hm.error, "An error was suppressed during disposal.") : Um, Hm.hasError = !0
          }
          var dm, xm = 0;
          return function mm() {
            for (; dm = Hm.stack.pop();) try {
              if (!dm.async && 1 === xm) return xm = 0, Hm.stack.push(dm), Promise.resolve().then(mm);
              if (dm.dispose) {
                var Am = dm.dispose.call(dm.value);
                if (dm.async) return xm |= 2, Promise.resolve(Am).then(mm, (function(Hm) {
                  return Um(Hm), mm()
                }))
              } else xm |= 1
            } catch (Dm) {
              Um(Dm)
            }
            if (1 === xm) return Hm.hasError ? Promise.reject(Hm.error) : Promise.resolve();
            if (Hm.hasError) throw Hm.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(mm, Hm, Um) {
        var dm = new Error(Um);
        return dm.name = "SuppressedError", dm.error = mm, dm.suppressed = Hm, dm
      });
    (0, dm.oc)();
    let Bm = -1 / 0,
      Pm = -1 / 0,
      Lm = null;
    "undefined" !== typeof FinalizationRegistry && (Lm = new FinalizationRegistry((mm => {
      const Hm = performance.now();
      "video" === mm.type ? (Hm - Bm >= 1e3 && (xm.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Bm = Hm), "undefined" !== typeof VideoFrame && mm.data instanceof VideoFrame && mm.data.close()) : (Hm - Pm >= 1e3 && (xm.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Pm = Hm), "undefined" !== typeof AudioData && mm.data instanceof AudioData && mm.data.close())
    })));
    class Fm {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const hm = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      bm = new Set(hm);
    class am {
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
        return Math.trunc(dm.t * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dm.t * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(mm, Hm) {
        if (this._closed = !1, mm instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && mm instanceof SharedArrayBuffer || ArrayBuffer.isView(mm)) {
          if (!Hm || "object" !== typeof Hm) throw new TypeError("init must be an object.");
          if (void 0 === Hm.format || !bm.has(Hm.format)) throw new TypeError("init.format must be one of: " + hm.join(", "));
          if (!Number.isInteger(Hm.codedWidth) || Hm.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Hm.codedHeight) || Hm.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Hm.rotation && ![0, 90, 180, 270].includes(Hm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hm.flip && "boolean" !== typeof Hm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Hm.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Hm.duration && (!Number.isFinite(Hm.duration) || Hm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Hm.layout) {
            if (!Array.isArray(Hm.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const mm of Hm.layout) {
              if (!mm || "object" !== typeof mm || Array.isArray(mm)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(mm.offset) || mm.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(mm.stride) || mm.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Hm.visibleRect && (0, dm.jd)(Hm.visibleRect, "init.visibleRect"), void 0 !== Hm.displayWidth && (!Number.isInteger(Hm.displayWidth) || Hm.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Hm.displayHeight && (!Number.isInteger(Hm.displayHeight) || Hm.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Hm.displayWidth !== (void 0 !== Hm.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Hm.format, this.rotation = Hm.rotation ?? 0, this.flip = Hm.flip ?? !1, this.timestamp = Hm.timestamp, this.duration = Hm.duration ?? 0;
          const Um = Hm.layout ?? Qm(Hm.format, Hm.codedWidth, Hm.codedHeight);
          let xm = Hm.colorSpace ?? null;
          null === xm && (xm = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Hm.visibleRect?.left ?? 0,
            top: Hm.visibleRect?.top ?? 0,
            width: Hm.visibleRect?.width ?? Hm.codedWidth,
            height: Hm.visibleRect?.height ?? Hm.codedHeight
          }, void 0 !== Hm.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Hm.displayWidth : Hm.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Hm.displayHeight : Hm.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Hm._doNotCopy ? (0, dm.fd)(mm) : (0, dm.fd)(mm).slice(), this._layout = Um, this.colorSpace = new Nm(xm)
        } else if ("undefined" !== typeof VideoFrame && mm instanceof VideoFrame) {
          if (void 0 !== Hm?.rotation && ![0, 90, 180, 270].includes(Hm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hm?.flip && "boolean" !== typeof Hm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Hm?.timestamp && !Number.isFinite(Hm?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Hm?.duration && (!Number.isFinite(Hm.duration) || Hm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Hm?.visibleRect && (0, dm.jd)(Hm.visibleRect, "init.visibleRect"), this._data = mm, this._layout = null, this.format = mm.format, this.visibleRect = {
            left: mm.visibleRect?.x ?? 0,
            top: mm.visibleRect?.y ?? 0,
            width: mm.visibleRect?.width ?? mm.codedWidth,
            height: mm.visibleRect?.height ?? mm.codedHeight
          }, this.rotation = Hm?.rotation ?? 0, this.flip = Hm?.flip ?? !1, this.squarePixelWidth = mm.displayWidth, this.squarePixelHeight = mm.displayHeight, this.timestamp = Hm?.timestamp ?? mm.timestamp / 1e6, this.duration = Hm?.duration ?? (mm.duration ?? 0) / 1e6, this.colorSpace = new Nm(mm.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && mm instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && mm instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && mm instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && mm instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && mm instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && mm instanceof OffscreenCanvas) {
          if (!Hm || "object" !== typeof Hm) throw new TypeError("init must be an object.");
          if (void 0 !== Hm.rotation && ![0, 90, 180, 270].includes(Hm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hm.flip && "boolean" !== typeof Hm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Hm.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Hm.duration && (!Number.isFinite(Hm.duration) || Hm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Hm.visibleRect && (0, dm.jd)(Hm.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new am(new VideoFrame(mm, {
            timestamp: Math.trunc(Hm.timestamp * dm.t),
            duration: Math.trunc((Hm.duration ?? 0) * dm.t) || void 0,
            visibleRect: Hm.visibleRect && {
              x: Hm.visibleRect.left,
              y: Hm.visibleRect.top,
              width: Hm.visibleRect.width,
              height: Hm.visibleRect.height
            }
          }), Hm);
          let Um = 0,
            xm = 0;
          if ("naturalWidth" in mm ? (Um = mm.naturalWidth, xm = mm.naturalHeight) : "videoWidth" in mm ? (Um = mm.videoWidth, xm = mm.videoHeight) : "width" in mm && (Um = Number(mm.width), xm = Number(mm.height)), !Um || !xm) throw new TypeError("Could not determine dimensions.");
          const Am = Hm.visibleRect ?? {
              left: 0,
              top: 0,
              width: Um,
              height: xm
            },
            Dm = new OffscreenCanvas(Am.width, Am.height),
            Bm = Dm.getContext("2d", {
              alpha: (0, dm.Eb)(),
              willReadFrequently: !0
            });
          if (!Bm) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Bm.drawImage(mm, -Am.left, -Am.top), this._data = Dm, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Am.width,
            height: Am.height
          }, this.squarePixelWidth = Am.width, this.squarePixelHeight = Am.height, this.rotation = Hm.rotation ?? 0, this.flip = Hm.flip ?? !1, this.timestamp = Hm.timestamp, this.duration = Hm.duration ?? 0, this.colorSpace = new Nm({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(mm instanceof Fm)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Hm || "object" !== typeof Hm) throw new TypeError("init must be an object.");
          if (void 0 !== Hm.rotation && ![0, 90, 180, 270].includes(Hm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hm.flip && "boolean" !== typeof Hm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Hm.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Hm.duration && (!Number.isFinite(Hm.duration) || Hm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = mm, mm._referenceCount++, this.format = mm.getFormat(), null !== this.format && !hm.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: mm.getCodedWidth(),
              height: mm.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = mm.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = mm.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Hm.rotation ?? 0, this.flip = Hm.flip ?? !1, this.timestamp = Hm.timestamp, this.duration = Hm.duration ?? 0, this.colorSpace = mm.getColorSpace()
        }
        this.encodeOptions = Hm?.encodeOptions ?? {}, this.pixelAspectRatio = (0, dm.Wc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Lm?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, dm.H)(null !== this._data), this._data instanceof Fm ? new am(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : sm(this._data) ? new am(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, dm.H)(this._layout), new am(this._data, {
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
        })) : new am(this._data, {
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
        this._closed || (Lm?.unregister(this), this._data instanceof Fm ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : sm(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Km(mm), this._closed) throw new Error("VideoSample is closed.");
        if (null == (mm.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (sm(this._data)) return this._data.allocationSize(mm);
        return cm(this, mm).allocationSize
      }
      async copyTo(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, dm.Bb)(mm)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Km(Hm), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Hm.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, dm.H)(null !== this._data), sm(this._data)) return this._data.copyTo(mm, Hm);
        if (Hm.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Hm.format)) {
          if (!(this._data instanceof Fm)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Um = this.toVideoFrame(),
              dm = await Um.copyTo(mm, Hm);
            return Um.close(), dm
          } {
            const Um = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const dm = Am(Um, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Hm.colorSpace ?? "srgb"), !1);
              if (!(dm instanceof am)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(dm.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${dm.format}' instead.`);
              return await dm.copyTo(mm, Hm)
            } catch (bm) {
              Um.error = bm, Um.hasError = !0
            } finally {
              Dm(Um)
            }
          }
        }
        const Um = cm(this, Hm);
        (0, dm.H)(this.format);
        const xm = (0, dm.fd)(mm);
        if (xm.byteLength < Um.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Um.allocationSize}, Available: ${xm.byteLength}`);
        const Bm = qm(this.format);
        let Pm;
        if (this._data instanceof Fm) {
          let mm = this._data.getDataPlanes();
          if ((0, dm.Qb)(mm) && (mm = await mm), !Array.isArray(mm) || mm.some((mm => !(mm.data instanceof Uint8Array) || !Number.isInteger(mm.stride) || mm.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Pm = mm
        } else if (this._data instanceof Uint8Array)(0, dm.H)(this._layout), (0, dm.H)(this._layout.length === Bm.length), Pm = this._layout.map(((mm, Hm) => {
          const Um = Math.ceil(this.codedHeight / Bm[Hm].heightDivisor);
          return {
            data: this._data.subarray(mm.offset, mm.offset + mm.stride * Um),
            stride: mm.stride
          }
        }));
        else {
          const mm = this._data.getContext("2d");
          (0, dm.H)(mm);
          const Hm = mm.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Pm = [{
            data: (0, dm.fd)(Hm.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Lm = [],
          hm = Bm.length;
        for (let dm = 0; dm < hm; dm++) {
          const mm = Um.computedLayouts[dm],
            Hm = Pm[dm].stride,
            Am = Pm[dm].data;
          let Dm = mm.sourceTop * Hm;
          Dm += mm.sourceLeftBytes;
          let Bm = mm.destinationOffset;
          const Fm = mm.sourceWidthBytes,
            hm = {
              offset: Bm,
              stride: mm.destinationStride
            };
          for (let Um = 0; Um < mm.sourceHeight; Um++) {
            if (Dm + Fm > Am.byteLength) throw new Error("Source buffer OOB read.");
            if (Bm + Fm > xm.byteLength) throw new Error("Destination buffer OOB write.");
            const Um = Am.subarray(Dm, Dm + Fm);
            xm.set(Um, Bm), Dm += Hm, Bm += mm.destinationStride
          }
          Lm.push(hm)
        }
        if (void 0 !== Hm.format) {
          const mm = this.format.startsWith("RGB") !== Hm.format.startsWith("RGB"),
            dm = this.format.includes("X") && Hm.format.includes("A");
          if (mm || dm)
            for (let Hm = 0; Hm < Um.allocationSize; Hm += 4) {
              if (mm) {
                const mm = xm[Hm],
                  Um = xm[Hm + 2];
                xm[Hm] = Um, xm[Hm + 2] = mm
              }
              dm && (xm[Hm + 3] = 255)
            }
        }
        return Lm
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, dm.H)(null !== this._data), this._data instanceof Fm) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const mm = this._data.getDataPlanes();
          if ((0, dm.Qb)(mm)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Hm = mm.reduce(((mm, Hm) => mm + Hm.data.byteLength), 0),
            Um = new Uint8Array(Hm);
          let xm = 0;
          const Am = [];
          for (const dm of mm) Um.set(dm.data, xm), Am.push(xm), xm += dm.data.byteLength;
          return new VideoFrame(Um, {
            format: this.format,
            layout: mm.map(((mm, Hm) => ({
              offset: Am[Hm],
              stride: mm.stride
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
        return sm(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, dm.H)(this._layout), new VideoFrame(this._data, {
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
      draw(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        let Lm = 0,
          Fm = 0,
          hm = this.displayWidth,
          bm = this.displayHeight,
          am = 0,
          km = 0,
          Rm = this.displayWidth,
          lm = this.displayHeight;
        if (void 0 !== Am ? (Lm = Hm, Fm = Um, hm = dm, bm = xm, am = Am, km = Dm, void 0 !== Bm ? (Rm = Bm, lm = Pm) : (Rm = hm, lm = bm)) : (am = Hm, km = Um, void 0 !== dm && (Rm = dm, lm = xm)), !("undefined" !== typeof CanvasRenderingContext2D && mm instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && mm instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Lm)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Fm)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(hm) || hm < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(bm) || bm < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(am)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(km)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Rm) || Rm < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(lm) || lm < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Lm,
          sy: Fm,
          sWidth: hm,
          sHeight: bm
        } = this._unmapSourceRegion(Lm, Fm, hm, bm, this.rotation, this.flip));
        const Im = this.toCanvasImageSource();
        mm.save();
        const Nm = am + Rm / 2,
          sm = km + lm / 2;
        mm.translate(Nm, sm), this.flip && mm.scale(-1, 1), mm.rotate(this.rotation * Math.PI / 180);
        const pm = this.rotation % 180 === 0 ? 1 : Rm / lm;
        mm.scale(1 / pm, pm), mm.drawImage(Im, Lm, Fm, hm, bm, -Rm / 2, -lm / 2, Rm, lm), mm.restore()
      }
      drawWithFit(mm, Hm) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && mm instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && mm instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Hm || "object" !== typeof Hm) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Hm.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Hm.rotation && ![0, 90, 180, 270].includes(Hm.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Hm.flip && "boolean" !== typeof Hm.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Hm.crop && Mm(Hm.crop, "options.");
        const Um = mm.canvas.width,
          dm = mm.canvas.height,
          xm = Hm.rotation ?? this.rotation,
          Am = Hm.flip ?? this.flip,
          [Dm, Bm] = xm % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Pm, Lm, Fm, hm, bm = Hm.crop;
        bm && (bm = pm(bm, Dm, Bm));
        const {
          sx: am,
          sy: km,
          sWidth: Rm,
          sHeight: lm
        } = this._unmapSourceRegion(Hm.crop?.left ?? 0, Hm.crop?.top ?? 0, Hm.crop?.width ?? Dm, Hm.crop?.height ?? Bm, xm, Am);
        if ("fill" === Hm.fit) Pm = 0, Lm = 0, Fm = Um, hm = dm;
        else {
          const [mm, xm] = Hm.crop ? [Hm.crop.width, Hm.crop.height] : [Dm, Bm], Am = "contain" === Hm.fit ? Math.min(Um / mm, dm / xm) : Math.max(Um / mm, dm / xm);
          Fm = mm * Am, hm = xm * Am, Pm = (Um - Fm) / 2, Lm = (dm - hm) / 2
        }
        mm.save();
        const Im = xm % 180 === 0 ? 1 : Fm / hm;
        mm.translate(Um / 2, dm / 2), Am && mm.scale(-1, 1), mm.rotate(xm * Math.PI / 180), mm.scale(1 / Im, Im), mm.translate(-Um / 2, -dm / 2), mm.drawImage(this.toCanvasImageSource(), am, km, Rm, lm, Pm, Lm, Fm, hm), mm.restore()
      }
      _unmapSourceRegion(mm, Hm, Um, dm, xm, Am) {
        if (Am) {
          mm = (xm % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - mm - Um
        }
        return 90 === xm ? [mm, Hm, Um, dm] = [Hm, this.squarePixelHeight - mm - Um, dm, Um] : 180 === xm ? [mm, Hm] = [this.squarePixelWidth - mm - Um, this.squarePixelHeight - Hm - dm] : 270 === xm && ([mm, Hm, Um, dm] = [this.squarePixelWidth - Hm - dm, mm, dm, Um]), {
          sx: mm,
          sy: Hm,
          sWidth: Um,
          sHeight: dm
        }
      }
      _drawWithFitAndMipmapping(mm, Hm, Um) {
        const dm = mm.width,
          xm = mm.height,
          [Am, Dm] = Um.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Bm = Um.crop ? Um.crop.width : Am,
          Pm = Um.crop ? Um.crop.height : Dm;
        let Lm = 0;
        2 * dm < Bm && 2 * xm < Pm && (Lm = Math.floor(Math.log2(Math.min(Bm / dm, Pm / xm))));
        const Fm = dm * 2 ** Lm,
          hm = xm * 2 ** Lm,
          {
            canvas: bm,
            context: am,
            isNew: km
          } = Lm > 0 ? Im(Fm, hm) : {
            canvas: mm,
            context: Hm,
            isNew: Um.targetIsFresh
          };
        am.imageSmoothingQuality = "high", Um.fillBlack ? (am.fillStyle = "black", am.fillRect(0, 0, Fm, hm)) : km || am.clearRect(0, 0, Fm, hm), this.drawWithFit(am, {
          fit: Um.fit,
          rotation: Um.rotation,
          flip: Um.flip,
          crop: Um.crop
        }), am.globalCompositeOperation = "copy";
        for (let Rm = Lm; Rm > 1; Rm--) {
          const mm = dm * 2 ** Rm,
            Hm = xm * 2 ** Rm;
          am.drawImage(bm, 0, 0, mm, Hm, 0, 0, mm / 2, Hm / 2)
        }
        am.globalCompositeOperation = "source-over", Lm > 0 && (Hm.imageSmoothingQuality = "high", Hm.globalCompositeOperation = "copy", Hm.drawImage(bm, 0, 0, 2 * dm, 2 * xm, 0, 0, dm, xm), Hm.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, dm.H)(null !== this._data), this._data instanceof Fm || this._data instanceof Uint8Array) {
          const mm = this.toVideoFrame();
          return queueMicrotask((() => mm.close())), mm
        }
        return this._data
      }
      async transform(mm) {
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.width && (!Number.isInteger(mm.width) || mm.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== mm.height && (!Number.isInteger(mm.height) || mm.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== mm.roundDimensionsTo && (!Number.isInteger(mm.roundDimensionsTo) || mm.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== mm.fit && !["fill", "contain", "cover"].includes(mm.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== mm.width && void 0 !== mm.height && void 0 === mm.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== mm.rotate && ![0, 90, 180, 270].includes(mm.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== mm.flip && "boolean" !== typeof mm.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== mm.crop && Mm(mm.crop, "options."), void 0 !== mm.alpha && !["keep", "discard"].includes(mm.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Hm,
          flip: Um
        } = (0, dm.db)(this.rotation, this.flip, mm.rotate ?? 0, mm.flip ?? !1), [xm, Am] = Hm % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Dm = mm.crop;
        Dm && (Dm = pm(Dm, xm, Am));
        const Bm = Dm ? Dm.width : xm,
          Pm = Dm ? Dm.height : Am,
          Lm = Bm / Pm;
        let Fm, hm;
        void 0 !== mm.width && void 0 === mm.height ? (Fm = mm.width, hm = Fm / Lm) : void 0 === mm.width && void 0 !== mm.height ? (hm = mm.height, Fm = hm * Lm) : void 0 !== mm.width && void 0 !== mm.height ? (Fm = mm.width, hm = mm.height) : (Fm = Bm, hm = Pm), Fm = (0, dm.Gc)(Fm, mm.roundDimensionsTo ?? 1), hm = (0, dm.Gc)(hm, mm.roundDimensionsTo ?? 1);
        const bm = {
          width: Fm,
          height: hm,
          fit: mm.fit ?? "fill",
          rotation: Hm,
          flip: Um,
          crop: Dm ?? {
            left: 0,
            top: 0,
            width: xm,
            height: Am
          },
          alpha: mm.alpha ?? "keep"
        };
        for (const am of km) {
          let mm = am(this, bm);
          if ((0, dm.Qb)(mm) && (mm = await mm), null !== mm) return mm
        }
        const {
          canvas: Rm,
          context: lm,
          isNew: Nm
        } = Im(bm.width, bm.height);
        return this._drawWithFitAndMipmapping(Rm, lm, {
          fit: bm.fit,
          rotation: bm.rotation,
          flip: bm.flip,
          crop: bm.crop,
          targetIsFresh: Nm,
          fillBlack: "discard" === bm.alpha
        }), new am(Rm, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(mm) {
        if (![0, 90, 180, 270].includes(mm)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = mm
      }
      setFlip(mm) {
        if ("boolean" !== typeof mm) throw new TypeError("newFlip must be a boolean.");
        this.flip = mm
      }
      setTimestamp(mm) {
        if (!Number.isFinite(mm)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = mm
      }
      setDuration(mm) {
        if (!Number.isFinite(mm) || mm < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = mm
      }
      setEncodeOptions(mm) {
        if (!mm || "object" !== typeof mm) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = mm
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const km = [],
      Rm = [];
    let lm = 0;
    const Im = (mm, Hm) => {
      for (const dm of Rm)
        if (dm.canvas.width === mm && dm.canvas.height === Hm) return dm.age = lm++, {
          canvas: dm.canvas,
          context: dm.context,
          isNew: !1
        };
      let Um;
      if ("undefined" !== typeof OffscreenCanvas) Um = new OffscreenCanvas(mm, Hm);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Um = document.createElement("canvas"), Um.width = mm, Um.height = Hm
      }
      const xm = Um.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!xm) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Rm.length >= 3 && Rm.splice((0, dm.D)(Rm, (mm => mm.age)), 1), Rm.push({
        canvas: Um,
        context: xm,
        age: lm++
      }), {
        canvas: Um,
        context: xm,
        isNew: !0
      }
    };
    class Nm {
      constructor(mm) {
        if (void 0 !== mm) {
          if (!mm || "object" !== typeof mm) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Hm = Object.keys(dm.f);
          if (null != mm.primaries && !Hm.includes(mm.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Hm.join(", ")}.`);
          const Um = Object.keys(dm.x);
          if (null != mm.transfer && !Um.includes(mm.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Um.join(", ")}.`);
          const xm = Object.keys(dm.o);
          if (null != mm.matrix && !xm.includes(mm.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${xm.join(", ")}.`);
          if (null != mm.fullRange && "boolean" !== typeof mm.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = mm?.primaries ?? null, this.transfer = mm?.transfer ?? null, this.matrix = mm?.matrix ?? null, this.fullRange = mm?.fullRange ?? null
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
    const sm = mm => "undefined" !== typeof VideoFrame && mm instanceof VideoFrame,
      pm = (mm, Hm, Um) => {
        const xm = Math.min(mm.left, Hm),
          Am = Math.min(mm.top, Um),
          Dm = Math.min(mm.width, Hm - xm),
          Bm = Math.min(mm.height, Um - Am);
        return (0, dm.H)(Dm >= 0), (0, dm.H)(Bm >= 0), {
          left: xm,
          top: Am,
          width: Dm,
          height: Bm
        }
      },
      Mm = (mm, Hm) => {
        if (!mm || "object" !== typeof mm) throw new TypeError(Hm + "crop, when provided, must be an object.");
        if (!Number.isInteger(mm.left) || mm.left < 0) throw new TypeError(Hm + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(mm.top) || mm.top < 0) throw new TypeError(Hm + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(mm.width) || mm.width < 0) throw new TypeError(Hm + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(mm.height) || mm.height < 0) throw new TypeError(Hm + "crop.height must be a non-negative integer.")
      },
      Km = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.colorSpace && !["display-p3", "srgb"].includes(mm.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== mm.format && "string" !== typeof mm.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== mm.layout) {
          if (!Array.isArray(mm.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Hm of mm.layout) {
            if (!Hm || "object" !== typeof Hm) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Hm.offset) || Hm.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Hm.stride) || Hm.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== mm.rect) {
          if (!mm.rect || "object" !== typeof mm.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== mm.rect.x && (!Number.isInteger(mm.rect.x) || mm.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== mm.rect.y && (!Number.isInteger(mm.rect.y) || mm.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== mm.rect.width && (!Number.isInteger(mm.rect.width) || mm.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== mm.rect.height && (!Number.isInteger(mm.rect.height) || mm.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Qm = (mm, Hm, Um) => {
        const dm = qm(mm),
          xm = [];
        let Am = 0;
        for (const Dm of dm) {
          const mm = Math.ceil(Hm / Dm.widthDivisor),
            dm = Math.ceil(Um / Dm.heightDivisor),
            Bm = mm * Dm.sampleBytes,
            Pm = Bm * dm;
          xm.push({
            offset: Am,
            stride: Bm
          }), Am += Pm
        }
        return xm
      },
      qm = mm => {
        const Hm = (mm, Hm, Um, dm, xm) => {
          const Am = [{
            sampleBytes: mm,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Hm,
            widthDivisor: Um,
            heightDivisor: dm
          }, {
            sampleBytes: Hm,
            widthDivisor: Um,
            heightDivisor: dm
          }];
          return xm && Am.push({
            sampleBytes: mm,
            widthDivisor: 1,
            heightDivisor: 1
          }), Am
        };
        switch (mm) {
          case "I420":
            return Hm(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Hm(2, 2, 2, 2, !1);
          case "I420A":
            return Hm(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Hm(2, 2, 2, 2, !0);
          case "I422":
            return Hm(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Hm(2, 2, 2, 1, !1);
          case "I422A":
            return Hm(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Hm(2, 2, 2, 1, !0);
          case "I444":
            return Hm(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Hm(2, 2, 1, 1, !1);
          case "I444A":
            return Hm(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Hm(2, 2, 1, 1, !0);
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
            (0, dm.G)(mm), (0, dm.H)(!1)
        }
      },
      cm = (mm, Hm) => {
        const Um = {
            left: 0,
            top: 0,
            width: mm.codedWidth,
            height: mm.codedHeight
          },
          dm = Hm.rect,
          xm = Xm(Um, dm, mm.codedWidth, mm.codedHeight, mm.format),
          Am = Hm.layout;
        let Dm;
        if (Hm.format && Hm.format !== mm.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Hm.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Dm = Hm.format
        } else Dm = mm.format;
        return jm(xm, Dm, Am)
      },
      Xm = (mm, Hm, Um, dm, xm) => {
        const Am = {
          ...mm
        };
        if (void 0 !== Hm) {
          if (0 === Hm.width || 0 === Hm.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Hm.x || 0) + (Hm.width || 0) > Um) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Hm.y || 0) + (Hm.height || 0) > dm) throw new TypeError("visibleRect exceeds codedHeight.");
          Am.x = Hm.x || 0, Am.y = Hm.y || 0, Am.width = Hm.width || 0, Am.height = Hm.height || 0
        }
        if (!tm(xm, Am)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Am
      },
      tm = (mm, Hm) => {
        if (null === mm) return !0;
        const Um = qm(mm);
        for (let dm = 0; dm < Um.length; dm++) {
          const mm = Um[dm],
            xm = mm.widthDivisor,
            Am = mm.heightDivisor;
          if ((Hm.x || 0) % xm !== 0) return !1;
          if ((Hm.y || 0) % Am !== 0) return !1
        }
        return !0
      },
      jm = (mm, Hm, Um) => {
        const dm = qm(Hm),
          xm = dm.length;
        if (void 0 !== Um && Um.length !== xm) throw new TypeError(`Layout must have ${xm} planes.`);
        let Am = 0;
        const Dm = [],
          Bm = [];
        for (let Pm = 0; Pm < xm; Pm++) {
          const Hm = dm[Pm],
            xm = Hm.sampleBytes,
            Lm = Hm.widthDivisor,
            Fm = Hm.heightDivisor,
            hm = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (hm.sourceTop = Math.ceil(Math.trunc(mm.y || 0) / Fm), hm.sourceHeight = Math.ceil(Math.trunc(mm.height || 0) / Fm), hm.sourceLeftBytes = Math.floor(Math.trunc(mm.x || 0) / Lm) * xm, hm.sourceWidthBytes = Math.floor(Math.trunc(mm.width || 0) / Lm) * xm, void 0 !== Um) {
            const mm = Um[Pm];
            if (mm.stride < hm.sourceWidthBytes) throw new TypeError(`Stride for plane ${Pm} is too small.`);
            hm.destinationOffset = mm.offset, hm.destinationStride = mm.stride
          } else hm.destinationOffset = Am, hm.destinationStride = hm.sourceWidthBytes;
          const bm = hm.destinationStride * hm.sourceHeight + hm.destinationOffset;
          if (bm > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Bm.push(bm), Am = Math.max(Am, bm);
          for (let mm = 0; mm < Pm; mm++) {
            const Hm = Dm[mm];
            if (!(Bm[Pm] <= Hm.destinationOffset || Bm[mm] <= hm.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Dm.push(hm)
        }
        return {
          allocationSize: Am,
          computedLayouts: Dm
        }
      },
      Zm = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Cm {
      constructor() {
        this._referenceCount = 0
      }
    }
    class nm {
      get microsecondTimestamp() {
        return Math.trunc(dm.t * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(dm.t * this.duration)
      }
      constructor(mm) {
        if (this._closed = !1, Tm(mm)) {
          if (null === mm.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = mm, this.format = mm.format, this.sampleRate = mm.sampleRate, this.numberOfFrames = mm.numberOfFrames, this.numberOfChannels = mm.numberOfChannels, this.timestamp = mm.timestamp / 1e6, this.duration = mm.numberOfFrames / mm.sampleRate
        } else if (mm instanceof Cm) {
          if (this._data = mm, mm._referenceCount++, this.format = mm.getFormat(), !Zm.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = mm.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = mm.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = mm.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = mm.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!mm || "object" !== typeof mm) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Zm.has(mm.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(mm.sampleRate) || mm.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(mm.numberOfChannels) || 0 === mm.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(mm?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Hm = mm.data.byteLength / (om(mm.format) * mm.numberOfChannels);
          if (!Number.isInteger(Hm)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Um;
          if (this.format = mm.format, this.sampleRate = mm.sampleRate, this.numberOfFrames = Hm, this.numberOfChannels = mm.numberOfChannels, this.timestamp = mm.timestamp, this.duration = Hm / mm.sampleRate, mm.data instanceof ArrayBuffer) Um = new Uint8Array(mm.data);
          else {
            if (!ArrayBuffer.isView(mm.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Um = new Uint8Array(mm.data.buffer, mm.data.byteOffset, mm.data.byteLength)
          }
          const dm = this.numberOfFrames * this.numberOfChannels * om(this.format);
          if (Um.byteLength < dm) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Um
        }
        Lm?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(mm) {
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (!Number.isInteger(mm.planeIndex) || mm.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== mm.format && !Zm.has(mm.format)) throw new TypeError("Invalid format.");
        if (void 0 !== mm.frameOffset && (!Number.isInteger(mm.frameOffset) || mm.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== mm.frameCount && (!Number.isInteger(mm.frameCount) || mm.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Hm = mm.format ?? this.format,
          Um = mm.frameOffset ?? 0;
        if (Um >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const dm = void 0 !== mm.frameCount ? mm.frameCount : this.numberOfFrames - Um;
        if (dm > this.numberOfFrames - Um) throw new RangeError("frameCount out of range");
        const xm = om(Hm),
          Am = zm(Hm);
        if (Am && mm.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Am && 0 !== mm.planeIndex) throw new RangeError("planeIndex out of range");
        return (Am ? dm : dm * this.numberOfChannels) * xm
      }
      copyTo(mm, Hm) {
        if (!(0, dm.Bb)(mm)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Hm || "object" !== typeof Hm) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Hm.planeIndex) || Hm.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Hm.format && !Zm.has(Hm.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Hm.frameOffset && (!Number.isInteger(Hm.frameOffset) || Hm.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Hm.frameCount && (!Number.isInteger(Hm.frameCount) || Hm.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Um,
          frameCount: xm,
          frameOffset: Am
        } = Hm;
        let {
          planeIndex: Dm
        } = Hm, Bm = this.format;
        const Pm = Um ?? this.format;
        if (!Pm) throw new Error("Destination format not determined");
        const Lm = this.numberOfFrames,
          Fm = this.numberOfChannels,
          hm = Am ?? 0;
        if (hm >= Lm) throw new RangeError("frameOffset out of range");
        const bm = void 0 !== xm ? xm : Lm - hm;
        if (bm > Lm - hm) throw new RangeError("frameCount out of range");
        const am = om(Pm),
          km = zm(Pm);
        if (km && Dm >= Fm) throw new RangeError("planeIndex out of range");
        if (!km && 0 !== Dm) throw new RangeError("planeIndex out of range");
        const Rm = (km ? bm : bm * Fm) * am;
        if (mm.byteLength < Rm) throw new RangeError("Destination buffer is too small");
        const lm = (0, dm.dd)(mm),
          Im = um(Pm);
        if (Tm(this._data)) {
          if ((0, dm.Vb)() && Fm > 2 && Pm !== Bm) return void Sm(this._data, lm, Bm, Pm, Fm, Dm, hm, bm);
          try {
            return void this._data.copyTo(mm, {
              planeIndex: Dm,
              frameOffset: hm,
              frameCount: bm,
              format: Pm
            })
          } catch (Qm) {
            if ("f32-planar" === Pm) throw Qm;
            Bm = "f32-planar"
          }
        }
        const Nm = Jm(Bm),
          sm = om(Bm),
          pm = zm(Bm);
        let Mm;
        if (this._data instanceof Cm) {
          const mm = mm => {
            const Hm = this._data.getDataPlane(mm);
            if (!(Hm instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Um = Lm * sm * (pm ? 1 : Fm);
            if (Hm.byteLength !== Um) throw new TypeError(`Data plane ${mm} has invalid size. Expected exactly ${Um} bytes, got ${Hm.byteLength} bytes.`);
            return Hm
          };
          if (pm)
            if (km) Mm = mm(Dm), Dm = 0;
            else {
              Mm = new Uint8Array(Lm * sm * Fm);
              for (let Hm = 0; Hm < Fm; Hm++) {
                const Um = mm(Hm);
                Mm.set(Um, Hm * Lm * sm)
              }
            }
          else Mm = mm(0)
        } else if (this._data instanceof Uint8Array) Mm = this._data;
        else if ((0, dm.H)("f32-planar" === Bm), km) Mm = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Dm
        })), this._data.copyTo(Mm, {
          format: "f32-planar",
          planeIndex: Dm
        }), Dm = 0;
        else {
          Mm = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Fm);
          for (let mm = 0; mm < Fm; mm++) this._data.copyTo(Mm.subarray(mm * Lm * sm, (mm + 1) * Lm * sm), {
            format: "f32-planar",
            planeIndex: mm
          })
        }
        const Km = (0, dm.dd)(Mm);
        for (let dm = 0; dm < bm; dm++)
          if (km) {
            let mm;
            mm = pm ? (Dm * Lm + (dm + hm)) * sm : ((dm + hm) * Fm + Dm) * sm;
            Im(lm, dm * am, Nm(Km, mm))
          } else
            for (let mm = 0; mm < Fm; mm++) {
              let Hm;
              Hm = pm ? (mm * Lm + (dm + hm)) * sm : ((dm + hm) * Fm + mm) * sm;
              Im(lm, (dm * Fm + mm) * am, Nm(Km, Hm))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Cm) {
          const mm = new nm(this._data);
          return mm.setTimestamp(this.timestamp), mm
        }
        if (Tm(this._data)) {
          const mm = new nm(this._data.clone());
          return mm.setTimestamp(this.timestamp), mm
        }
        return new nm({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(mm) || mm < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Hm) || Hm < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (mm > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Hm > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Hm < mm) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Um = Hm - mm,
          dm = om(this.format);
        let xm;
        if (zm(this.format)) {
          const Hm = Um * dm;
          if (xm = new Uint8Array(Hm * this.numberOfChannels), Um > 0)
            for (let dm = 0; dm < this.numberOfChannels; dm++) this.copyTo(xm.subarray(dm * Hm, (dm + 1) * Hm), {
              planeIndex: dm,
              format: this.format,
              frameOffset: mm,
              frameCount: Um
            })
        } else xm = new Uint8Array(Um * this.numberOfChannels * dm), Um > 0 && this.copyTo(xm, {
          planeIndex: 0,
          format: this.format,
          frameOffset: mm,
          frameCount: Um
        });
        return new nm({
          data: xm,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + mm / this.sampleRate
        })
      }
      close() {
        this._closed || (Lm?.unregister(this), this._data instanceof Cm ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Tm(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Cm ? this._createAudioDataFromData() : Tm(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (zm(this.format)) {
          const mm = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Hm = new ArrayBuffer(mm * this.numberOfChannels);
          for (let Um = 0; Um < this.numberOfChannels; Um++) this.copyTo(new Uint8Array(Hm, Um * mm, mm), {
            planeIndex: Um,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Hm
          })
        } {
          const mm = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(mm, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: mm
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const mm = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Hm = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Um = 0; Um < this.numberOfChannels; Um++) this.copyTo(Hm, {
          planeIndex: Um,
          format: "f32-planar"
        }), mm.copyToChannel(Hm, Um);
        return mm
      }
      setTimestamp(mm) {
        if (!Number.isFinite(mm)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = mm
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(mm, Hm) {
        if (!(mm instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Um = mm.numberOfChannels,
          dm = mm.sampleRate,
          xm = mm.length,
          Am = Math.floor(24e4 / Um);
        let Dm = 0,
          Bm = xm;
        for (; Bm > 0;) {
          const xm = Math.min(Am, Bm),
            Pm = new Float32Array(Um * xm);
          for (let Hm = 0; Hm < Um; Hm++) mm.copyFromChannel(Pm.subarray(Hm * xm, (Hm + 1) * xm), Hm, Dm);
          yield new nm({
            format: "f32-planar",
            sampleRate: dm,
            numberOfFrames: xm,
            numberOfChannels: Um,
            timestamp: Hm + Dm / dm,
            data: Pm
          }), Dm += xm, Bm -= xm
        }
      }
      static fromAudioBuffer(mm, Hm) {
        if (!(mm instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Um = mm.numberOfChannels,
          dm = mm.sampleRate,
          xm = mm.length,
          Am = Math.floor(24e4 / Um);
        let Dm = 0,
          Bm = xm;
        const Pm = [];
        for (; Bm > 0;) {
          const xm = Math.min(Am, Bm),
            Lm = new Float32Array(Um * xm);
          for (let Hm = 0; Hm < Um; Hm++) mm.copyFromChannel(Lm.subarray(Hm * xm, (Hm + 1) * xm), Hm, Dm);
          const Fm = new nm({
            format: "f32-planar",
            sampleRate: dm,
            numberOfFrames: xm,
            numberOfChannels: Um,
            timestamp: Hm + Dm / dm,
            data: Lm
          });
          Pm.push(Fm), Dm += xm, Bm -= xm
        }
        return Pm
      }
    }
    const om = mm => {
        switch (mm) {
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
      zm = mm => {
        switch (mm) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Jm = mm => {
        switch (mm) {
          case "u8":
          case "u8-planar":
            return (mm, Hm) => (mm.getUint8(Hm) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (mm, Hm) => mm.getInt16(Hm, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (mm, Hm) => mm.getInt32(Hm, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (mm, Hm) => mm.getFloat32(Hm, !0)
        }
      },
      um = mm => {
        switch (mm) {
          case "u8":
          case "u8-planar":
            return (mm, Hm, Um) => mm.setUint8(Hm, (0, dm.U)(Math.round(128 * Um) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (mm, Hm, Um) => mm.setInt16(Hm, (0, dm.U)(Math.round(32768 * Um), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (mm, Hm, Um) => mm.setInt32(Hm, (0, dm.U)(Math.round(2147483648 * Um), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (mm, Hm, Um) => mm.setFloat32(Hm, Um, !0)
        }
      },
      Tm = mm => "undefined" !== typeof AudioData && mm instanceof AudioData,
      em = mm => {
        switch (mm) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return mm
        }
      },
      Sm = (mm, Hm, Um, xm, Am, Dm, Bm, Pm) => {
        const Lm = Jm(Um),
          Fm = um(xm),
          hm = om(Um),
          bm = om(xm),
          am = zm(Um);
        if (zm(xm))
          if (am) {
            const xm = new ArrayBuffer(Pm * hm),
              Am = (0, dm.dd)(xm);
            mm.copyTo(xm, {
              planeIndex: Dm,
              frameOffset: Bm,
              frameCount: Pm,
              format: Um
            });
            for (let mm = 0; mm < Pm; mm++) {
              Fm(Hm, mm * bm, Lm(Am, mm * hm))
            }
          } else {
            const xm = new ArrayBuffer(Pm * Am * hm),
              am = (0, dm.dd)(xm);
            mm.copyTo(xm, {
              planeIndex: 0,
              frameOffset: Bm,
              frameCount: Pm,
              format: Um
            });
            for (let mm = 0; mm < Pm; mm++) {
              Fm(Hm, mm * bm, Lm(am, (mm * Am + Dm) * hm))
            }
          }
        else if (am) {
          const xm = new ArrayBuffer(Pm * hm),
            Dm = (0, dm.dd)(xm);
          for (let dm = 0; dm < Am; dm++) {
            mm.copyTo(xm, {
              planeIndex: dm,
              frameOffset: Bm,
              frameCount: Pm,
              format: Um
            });
            for (let mm = 0; mm < Pm; mm++) {
              Fm(Hm, (mm * Am + dm) * bm, Lm(Dm, mm * hm))
            }
          }
        } else {
          const xm = new ArrayBuffer(Pm * Am * hm),
            Dm = (0, dm.dd)(xm);
          mm.copyTo(xm, {
            planeIndex: 0,
            frameOffset: Bm,
            frameCount: Pm,
            format: Um
          });
          for (let mm = 0; mm < Pm; mm++)
            for (let Um = 0; Um < Am; Um++) {
              const dm = mm * Am + Um;
              Fm(Hm, dm * bm, Lm(Dm, dm * hm))
            }
        }
      },
      rm = (mm, Hm) => {
        const Um = mm.allocationSize({
            format: Hm,
            planeIndex: 0
          }),
          dm = new ArrayBuffer(Um);
        return mm.copyTo(dm, {
          format: Hm,
          planeIndex: 0
        }), new nm({
          data: dm,
          format: Hm,
          numberOfChannels: mm.numberOfChannels,
          sampleRate: mm.sampleRate,
          timestamp: mm.timestamp,
          duration: mm.duration
        })
      }
  },
  43711: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      d: () => Lm,
      f: () => Am,
      h: () => Pm
    });
    const dm = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      xm = /^WEBVTT(.|\n)*?\n{2}/,
      Am = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Dm {
      constructor(mm) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = mm
      }
      parse(mm) {
        let Hm;
        if (mm = mm.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), dm.lastIndex = 0, !this.preambleText) {
          if (!xm.test(mm)) throw new Error("WebVTT preamble incorrect.");
          Hm = dm.exec(mm);
          const Um = mm.slice(0, Hm?.index ?? mm.length).trimEnd();
          if (!Um) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Um, Hm && (mm = mm.slice(Hm.index), dm.lastIndex = 0)
        }
        for (; Hm = dm.exec(mm);) {
          const Um = mm.slice(0, Hm.index),
            xm = Hm[1],
            Am = Hm.index + Hm[0].length,
            Dm = mm.indexOf("\n", Am) + 1,
            Bm = mm.slice(Am, Dm).trim();
          let Lm = mm.indexOf("\n\n", Am); - 1 === Lm && (Lm = mm.length);
          const Fm = Pm(Hm[2]),
            hm = Pm(Hm[3]) - Fm,
            bm = mm.slice(Dm, Lm).trim();
          mm = mm.slice(Lm).trimStart(), dm.lastIndex = 0;
          const am = {
              timestamp: Fm / 1e3,
              duration: hm / 1e3,
              text: bm,
              identifier: xm,
              settings: Bm,
              notes: Um
            },
            km = {};
          this.preambleEmitted || (km.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(am, km)
        }
      }
    }
    const Bm = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Pm = mm => {
        const Hm = Bm.exec(mm);
        if (!Hm) throw new Error("Expected match.");
        return 36e5 * Number(Hm[1] || "0") + 6e4 * Number(Hm[2]) + 1e3 * Number(Hm[3]) + Number(Hm[4])
      },
      Lm = mm => {
        const Hm = Math.floor(mm / 36e5),
          Um = Math.floor(mm % 36e5 / 6e4),
          dm = Math.floor(mm % 6e4 / 1e3),
          xm = mm % 1e3;
        return Hm.toString().padStart(2, "0") + ":" + Um.toString().padStart(2, "0") + ":" + dm.toString().padStart(2, "0") + "." + xm.toString().padStart(3, "0")
      }
  },
  43725: (mm, Hm, Um) => {
    var dm;
    Um.d(Hm, {
      c: () => Lm,
      d: () => Fm,
      e: () => bm,
      f: () => Dm
    });
    var xm = Um(43729),
      Am = Um(43668);
    "undefined" !== typeof(dm || (dm = Um.t(xm, 2))) && (dm || (dm = Um.t(xm, 2)));
    class Dm extends Am.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(mm) {
        !1 !== this._monotonicity && (this._monotonicity = mm)
      }
      _dispatchWrite(mm, Hm) {
        this.onwrite?.(mm, Hm), this._emit("write", {
          start: mm,
          end: Hm
        })
      }
      slice(mm) {
        if (!Number.isInteger(mm) || mm < 0) throw new TypeError("offset must be a non-negative integer.");
        return new hm(this, mm)
      }
    }
    const Bm = 65536,
      Pm = 2 ** 32;
    class Lm extends Dm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !mm || "object" !== typeof mm) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== mm.onFinalize && "function" !== typeof mm.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = mm, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Bm, {
            maxByteLength: Pm
          })
        } catch {
          this._buffer = new ArrayBuffer(Bm), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Bm);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(mm) {
        let Hm = this._buffer.byteLength;
        for (; Hm < mm;) Hm *= 2;
        if (Hm !== this._buffer.byteLength) {
          if (Hm > Pm) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Hm);
          else {
            const mm = new ArrayBuffer(Hm),
              Um = new Uint8Array(mm);
            Um.set(this._bytes, 0), this._buffer = mm, this._bytes = Um
          }
        }
      }
      _start() {}
      _write(mm, Hm) {
        this._ensureSize(Hm + mm.byteLength), this._bytes.set(mm, Hm), this._maxPos = Math.max(this._maxPos, Hm + mm.byteLength), this._dispatchWrite(Hm, Hm + mm.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(mm, Hm) {
        return this._bytes.slice(mm, Hm)
      }
    }
    class Fm extends Dm {
      _start() {}
      _write(mm, Hm) {
        this._dispatchWrite(Hm, Hm + mm.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class hm extends Dm {
      constructor(mm, Hm) {
        super(), this._baseTarget = mm, this._offset = Hm
      }
      _start() {}
      _write(mm, Hm) {
        this._baseTarget._write(mm, this._offset + Hm), this._dispatchWrite(Hm, Hm + mm.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(mm) {
        super._setMonotonicity(mm), this._baseTarget._setMonotonicity(mm)
      }
    }
    class bm {
      constructor(mm, Hm) {
        if (this.rootPath = mm, this.getTarget = Hm, "string" !== typeof mm) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Hm) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43707: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = "Mediabunny v1.61.3"
  },
  43720: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(43668);
    class xm {
      constructor(mm, Hm) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, mm._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = mm, mm._setMonotonicity(Hm), mm._writerAcquired = !0
      }
      start() {
        (0, dm.H)(!this.started), this.target._start(), this.started = !0
      }
      write(mm) {
        (0, dm.H)(this.started && !this.finalized), this.maybeTrackWrites(mm), this.target._write(mm, this.pos), this.pos += mm.byteLength
      }
      seek(mm) {
        this.pos = mm
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, dm.H)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, dm.H)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(mm) {
        if (!this.trackedWrites) return;
        let Hm = this.getPos();
        if (Hm < this.trackedStart) {
          if (Hm + mm.byteLength <= this.trackedStart) return;
          mm = mm.subarray(this.trackedStart - Hm), Hm = 0
        }
        const Um = Hm + mm.byteLength - this.trackedStart;
        let dm = this.trackedWrites.byteLength;
        for (; dm < Um;) dm *= 2;
        if (dm !== this.trackedWrites.byteLength) {
          const mm = new Uint8Array(dm);
          mm.set(this.trackedWrites, 0), this.trackedWrites = mm
        }
        this.trackedWrites.set(mm, Hm - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Hm + mm.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const mm = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, mm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);