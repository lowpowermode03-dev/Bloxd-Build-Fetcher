/*! For license information please see f61kqq.304.1683d36c.chunk.js.LICENSE.txt */
export const id = 304;
export const ids = [304];
export const modules = {
  43182: (mm, xm, Qm) => {
    function am() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Xm(mm) {
      return mm instanceof Uint8Array && (!am() || !Buffer.isBuffer(mm))
    }

    function Om(mm) {
      return mm instanceof ArrayBuffer
    }

    function nm(mm) {
      return !!am() && Buffer.isBuffer(mm)
    }
    var gm = Qm(43188).d,
      Ym = Qm(43196).c,
      cm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    xm.c = function(mm) {
      if (!Xm(mm) && !Om(mm) && !nm(mm)) throw new TypeError(cm);
      var xm = !1,
        Qm = !1;
      Xm(mm) ? xm = !0 : Om(mm) && (Qm = !0, mm = new Uint8Array(mm));
      var am, gm, Km, ym = new Ym(mm),
        em = ym.maxCompressedLength();
      if (xm ? (am = new Uint8Array(em), Km = ym.compressToBuffer(am)) : Qm ? (am = new ArrayBuffer(em), gm = new Uint8Array(am), Km = ym.compressToBuffer(gm)) : (am = Buffer.alloc(em), Km = ym.compressToBuffer(am)), !am.slice) {
        var Fm = new Uint8Array(Array.prototype.slice.call(am, 0, Km));
        if (xm) return Fm;
        if (Qm) return Fm.buffer;
        throw new Error("Not implemented")
      }
      return am.slice(0, Km)
    }
  },
  43196: (mm, xm) => {
    var Qm = new Array(15);

    function am(mm, xm) {
      return 506832829 * mm >>> xm
    }

    function Xm(mm, xm) {
      return mm[xm] + (mm[xm + 1] << 8) + (mm[xm + 2] << 16) + (mm[xm + 3] << 24)
    }

    function Om(mm, xm, Qm) {
      return mm[xm] === mm[Qm] && mm[xm + 1] === mm[Qm + 1] && mm[xm + 2] === mm[Qm + 2] && mm[xm + 3] === mm[Qm + 3]
    }

    function nm(mm, xm, Qm, am, Xm) {
      return Qm <= 60 ? (am[Xm] = Qm - 1 << 2, Xm += 1) : Qm < 256 ? (am[Xm] = 240, am[Xm + 1] = Qm - 1, Xm += 2) : (am[Xm] = 244, am[Xm + 1] = Qm - 1 & 255, am[Xm + 2] = Qm - 1 >>> 8, Xm += 3),
        function(mm, xm, Qm, am, Xm) {
          var Om;
          for (Om = 0; Om < Xm; Om++) Qm[am + Om] = mm[xm + Om]
        }(mm, xm, am, Xm, Qm), Xm + Qm
    }

    function gm(mm, xm, Qm, am) {
      return am < 12 && Qm < 2048 ? (mm[xm] = 1 + (am - 4 << 2) + (Qm >>> 8 << 5), mm[xm + 1] = 255 & Qm, xm + 2) : (mm[xm] = 2 + (am - 1 << 2), mm[xm + 1] = 255 & Qm, mm[xm + 2] = Qm >>> 8, xm + 3)
    }

    function Ym(mm, xm, Qm, am) {
      for (; am >= 68;) xm = gm(mm, xm, Qm, 64), am -= 64;
      return am > 64 && (xm = gm(mm, xm, Qm, 60), am -= 60), gm(mm, xm, Qm, am)
    }

    function cm(mm, xm, gm, cm, Km) {
      for (var ym = 1; 1 << ym <= gm && ym <= 14;) ym += 1;
      var em = 32 - (ym -= 1);
      "undefined" === typeof Qm[ym] && (Qm[ym] = new Uint16Array(1 << ym));
      var Fm, bm = Qm[ym];
      for (Fm = 0; Fm < bm.length; Fm++) bm[Fm] = 0;
      var Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm = xm + gm,
        Tm = xm,
        rm = xm,
        dm = !0;
      if (gm >= 15)
        for (Vm = Sm - 15, um = am(Xm(mm, xm += 1), em); dm;) {
          Jm = 32, Pm = xm;
          do {
            if (Dm = um, Am = Jm >>> 5, Jm += 1, Pm = (xm = Pm) + Am, xm > Vm) {
              dm = !1;
              break
            }
            um = am(Xm(mm, Pm), em), tm = Tm + bm[Dm], bm[Dm] = xm - Tm
          } while (!Om(mm, xm, tm));
          if (!dm) break;
          Km = nm(mm, rm, xm - rm, cm, Km);
          do {
            for (Zm = xm, km = 4; xm + km < Sm && mm[xm + km] === mm[tm + km];) km += 1;
            if (xm += km, Km = Ym(cm, Km, Zm - tm, km), rm = xm, xm >= Vm) {
              dm = !1;
              break
            }
            bm[am(Xm(mm, xm - 1), em)] = xm - 1 - Tm, tm = Tm + bm[om = am(Xm(mm, xm), em)], bm[om] = xm - Tm
          } while (Om(mm, xm, tm));
          if (!dm) break;
          um = am(Xm(mm, xm += 1), em)
        }
      return rm < Sm && (Km = nm(mm, rm, Sm - rm, cm, Km)), Km
    }

    function Km(mm) {
      this.array = mm
    }
    Km.prototype.maxCompressedLength = function() {
      var mm = this.array.length;
      return 32 + mm + Math.floor(mm / 6)
    }, Km.prototype.compressToBuffer = function(mm) {
      var xm, Qm = this.array,
        am = Qm.length,
        Xm = 0,
        Om = 0;
      for (Om = function(mm, xm, Qm) {
          do {
            xm[Qm] = 127 & mm, (mm >>>= 7) > 0 && (xm[Qm] += 128), Qm += 1
          } while (mm > 0);
          return Qm
        }(am, mm, Om); Xm < am;) Om = cm(Qm, Xm, xm = Math.min(am - Xm, 65536), mm, Om), Xm += xm;
      return Om
    }, xm.c = Km
  },
  43188: (mm, xm) => {
    var Qm = [0, 255, 65535, 16777215, 4294967295];

    function am(mm, xm, Qm, am, Xm) {
      var Om;
      for (Om = 0; Om < Xm; Om++) Qm[am + Om] = mm[xm + Om]
    }

    function Xm(mm, xm, Qm, am) {
      var Xm;
      for (Xm = 0; Xm < am; Xm++) mm[xm + Xm] = mm[xm - Qm + Xm]
    }

    function Om(mm) {
      this.array = mm, this.pos = 0
    }
    Om.prototype.readUncompressedLength = function() {
      for (var mm, xm, Qm = 0, am = 0; am < 32 && this.pos < this.array.length;) {
        if (mm = this.array[this.pos], this.pos += 1, (xm = 127 & mm) << am >>> am !== xm) return -1;
        if (Qm |= xm << am, mm < 128) return Qm;
        am += 7
      }
      return -1
    }, Om.prototype.uncompressToBuffer = function(mm) {
      for (var xm, Om, nm, gm, Ym = this.array, cm = Ym.length, Km = this.pos, ym = 0; Km < Ym.length;)
        if (xm = Ym[Km], Km += 1, 0 === (3 & xm)) {
          if ((Om = 1 + (xm >>> 2)) > 60) {
            if (Km + 3 >= cm) return !1;
            nm = Om - 60, Om = 1 + ((Om = Ym[Km] + (Ym[Km + 1] << 8) + (Ym[Km + 2] << 16) + (Ym[Km + 3] << 24)) & Qm[nm]), Km += nm
          }
          if (Km + Om > cm) return !1;
          am(Ym, Km, mm, ym, Om), Km += Om, ym += Om
        } else {
          switch (3 & xm) {
            case 1:
              Om = 4 + (xm >>> 2 & 7), gm = Ym[Km] + (xm >>> 5 << 8), Km += 1;
              break;
            case 2:
              if (Km + 1 >= cm) return !1;
              Om = 1 + (xm >>> 2), gm = Ym[Km] + (Ym[Km + 1] << 8), Km += 2;
              break;
            case 3:
              if (Km + 3 >= cm) return !1;
              Om = 1 + (xm >>> 2), gm = Ym[Km] + (Ym[Km + 1] << 8) + (Ym[Km + 2] << 16) + (Ym[Km + 3] << 24), Km += 4
          }
          if (0 === gm || gm > ym) return !1;
          Xm(mm, ym, gm, Om), ym += Om
        } return !0
    }, xm.d = Om
  },
  41921: mm => {
    mm.exports = function(mm, xm, Qm, am) {
      var Xm = self || window;
      try {
        try {
          var Om;
          try {
            Om = new Xm.Blob([mm])
          } catch (cm) {
            (Om = new(Xm.BlobBuilder || Xm.WebKitBlobBuilder || Xm.MozBlobBuilder || Xm.MSBlobBuilder)).append(mm), Om = Om.getBlob()
          }
          var nm = Xm.URL || Xm.webkitURL,
            gm = nm.createObjectURL(Om),
            Ym = new Xm[xm](gm, Qm);
          return nm.revokeObjectURL(gm), Ym
        } catch (cm) {
          return new Xm[xm]("data:application/javascript,".concat(encodeURIComponent(mm)), Qm)
        }
      } catch (cm) {
        if (!am) throw Error("Inline worker is not supported");
        return new Xm[xm](am, Qm)
      }
    }
  },
  43347: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      e: () => Xm,
      h: () => cm,
      j: () => Fm,
      l: () => nm,
      p: () => bm
    });
    var am = Qm(43354);
    const Xm = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Om = [-1, 1, 2, 3, 4, 5, 6, 8],
      nm = mm => {
        if (!mm || mm.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const xm = new am.b(mm),
          Qm = gm(xm),
          {
            frequencyIndex: Xm,
            sampleRate: nm
          } = Ym(xm),
          cm = xm.readBits(4);
        let Km = null;
        cm >= 1 && cm <= 7 && (Km = Om[cm]);
        let ym = Qm,
          em = !1,
          Fm = nm;
        if (5 === Qm || 29 === Qm) em = 29 === Qm, Fm = Ym(xm).sampleRate, ym = gm(xm), 22 === ym && xm.skipBits(4);
        else
          for (; xm.getBitsLeft() > 15;) {
            const mm = xm.pos;
            if (695 === xm.readBits(11)) {
              5 === gm(xm) && xm.readBits(1) && (Fm = Ym(xm).sampleRate, xm.getBitsLeft() > 11 && 1352 === xm.readBits(11) && (em = !!xm.readBits(1)));
              break
            }
            xm.pos = mm + 1
          }
        return null !== Km && Km > 1 && (em = !1), {
          objectType: Qm,
          coreObjectType: ym,
          frequencyIndex: Xm,
          channelConfiguration: cm,
          outputSampleRate: Fm,
          outputNumberOfChannels: em && 1 === Km ? 2 : Km
        }
      },
      gm = mm => {
        const xm = mm.readBits(5);
        return 31 === xm ? 32 + mm.readBits(6) : xm
      },
      Ym = mm => {
        const xm = mm.readBits(4);
        return 15 === xm ? {
          frequencyIndex: xm,
          sampleRate: mm.readBits(24)
        } : {
          frequencyIndex: xm,
          sampleRate: xm < Xm.length ? Xm[xm] : null
        }
      },
      cm = mm => {
        const xm = 5 === mm.objectType || 29 === mm.objectType,
          Qm = 29 === mm.objectType,
          Xm = xm ? mm.outputSampleRate / 2 : mm.outputSampleRate,
          nm = Qm ? 1 : mm.outputNumberOfChannels,
          gm = Om.indexOf(nm);
        if (-1 === gm) throw new TypeError(`Unsupported number of channels: ${mm.outputNumberOfChannels}`);
        let Ym = 16;
        mm.objectType >= 32 && (Ym += 6), 15 === em(Xm) && (Ym += 24), xm && (Ym += 9, 15 === em(mm.outputSampleRate) && (Ym += 24));
        const cm = Math.ceil(Ym / 8),
          Fm = new Uint8Array(cm),
          bm = new am.b(Fm);
        return Km(bm, mm.objectType), ym(bm, Xm), bm.writeBits(4, gm), xm && (ym(bm, mm.outputSampleRate), Km(bm, 2)), bm.writeBits(3, 0), Fm
      },
      Km = (mm, xm) => {
        xm < 32 ? mm.writeBits(5, xm) : (mm.writeBits(5, 31), mm.writeBits(6, xm - 32))
      },
      ym = (mm, xm) => {
        const Qm = em(xm);
        mm.writeBits(4, Qm), 15 === Qm && mm.writeBits(24, xm)
      },
      em = mm => {
        const xm = Xm.indexOf(mm);
        return -1 === xm ? 15 : xm
      },
      Fm = mm => {
        const xm = new Uint8Array(7),
          Qm = new am.b(xm),
          {
            coreObjectType: Xm,
            frequencyIndex: Om,
            channelConfiguration: nm
          } = mm,
          gm = Xm - 1;
        return Qm.writeBits(12, 4095), Qm.writeBits(1, 0), Qm.writeBits(2, 0), Qm.writeBits(1, 1), Qm.writeBits(2, gm), Qm.writeBits(4, Om), Qm.writeBits(1, 0), Qm.writeBits(3, nm), Qm.writeBits(1, 0), Qm.writeBits(1, 0), Qm.writeBits(1, 0), Qm.writeBits(1, 0), Qm.skipBits(13), Qm.writeBits(11, 2047), Qm.writeBits(2, 0), {
          header: xm,
          bitstream: Qm
        }
      },
      bm = (mm, xm) => {
        mm.pos = 30, mm.writeBits(13, xm)
      }
  },
  43354: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    class am {
      constructor(mm) {
        this.bytes = mm, this.pos = 0
      }
      seekToByte(mm) {
        this.pos = 8 * mm
      }
      readBit() {
        const mm = Math.floor(this.pos / 8),
          xm = this.bytes[mm] ?? 0,
          Qm = 7 - (7 & this.pos),
          am = (xm & 1 << Qm) >> Qm;
        return this.pos++, am
      }
      readBits(mm) {
        if (1 === mm) return this.readBit();
        let xm = 0;
        for (let Qm = 0; Qm < mm; Qm++) xm <<= 1, xm |= this.readBit();
        return xm
      }
      writeBits(mm, xm) {
        const Qm = this.pos + mm;
        for (let am = this.pos; am < Qm; am++) {
          const mm = Math.floor(am / 8);
          let Xm = this.bytes[mm];
          const Om = 7 - (7 & am);
          Xm &= ~(1 << Om), Xm |= (xm & 1 << Qm - am - 1) >> Qm - am - 1 << Om, this.bytes[mm] = Xm
        }
        this.pos = Qm
      }
      copyBits(mm, xm) {
        let Qm = 0;
        for (; Qm < mm - 7; Qm += 8) this.writeBits(8, xm.readBits(8));
        const am = mm - Qm;
        am > 0 && this.writeBits(am, xm.readBits(am))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const mm = this.pos / 8,
          xm = this.bytes[mm] ?? 0;
        return this.pos += 8, xm
      }
      skipBits(mm) {
        this.pos += mm
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const mm = new am(this.bytes);
        return mm.pos = this.pos, mm
      }
    }
  },
  43364: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => mx,
      e: () => Ym,
      i: () => xx,
      k: () => Cm,
      o: () => cm,
      r: () => im,
      s: () => bx,
      w: () => um,
      A: () => Pm,
      E: () => Rm,
      G: () => Am,
      I: () => Im,
      K: () => Lm,
      O: () => Mm,
      M: () => tm,
      Q: () => rm,
      U: () => bm,
      W: () => Tm,
      _: () => pm,
      cb: () => em,
      gb: () => Fm,
      hb: () => Hm,
      lb: () => yx,
      mb: () => ax,
      qb: () => zm,
      tb: () => Wm,
      xb: () => qm,
      zb: () => Jm,
      Cb: () => wm
    });
    var am = Qm(43360),
      Xm = Qm(43329),
      Om = Qm(43372);
    const nm = [48e3, 44100, 32e3],
      gm = [24e3, 22050, 16e3];
    var Ym, cm, Km = Qm(43354),
      ym = Qm(43380);
    ! function(mm) {
      mm[mm.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", mm[mm.SLICE_DPA = 2] = "SLICE_DPA", mm[mm.SLICE_DPB = 3] = "SLICE_DPB", mm[mm.SLICE_DPC = 4] = "SLICE_DPC", mm[mm.IDR = 5] = "IDR", mm[mm.SEI = 6] = "SEI", mm[mm.SPS = 7] = "SPS", mm[mm.PPS = 8] = "PPS", mm[mm.AUD = 9] = "AUD", mm[mm.SPS_EXT = 13] = "SPS_EXT"
    }(Ym || (Ym = {})),
    function(mm) {
      mm[mm.RASL_N = 8] = "RASL_N", mm[mm.RASL_R = 9] = "RASL_R", mm[mm.BLA_W_LP = 16] = "BLA_W_LP", mm[mm.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", mm[mm.VPS_NUT = 32] = "VPS_NUT", mm[mm.SPS_NUT = 33] = "SPS_NUT", mm[mm.PPS_NUT = 34] = "PPS_NUT", mm[mm.AUD_NUT = 35] = "AUD_NUT", mm[mm.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", mm[mm.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(cm || (cm = {}));
    const em = function*(mm) {
        let xm = 0,
          Qm = -1;
        for (; xm < mm.length - 2;) {
          const am = mm.indexOf(0, xm);
          if (-1 === am || am >= mm.length - 2) break;
          xm = am;
          let Xm = 0;
          xm + 3 < mm.length && 0 === mm[xm + 1] && 0 === mm[xm + 2] && 1 === mm[xm + 3] ? Xm = 4 : 0 === mm[xm + 1] && 1 === mm[xm + 2] && (Xm = 3), 0 !== Xm ? (-1 !== Qm && xm > Qm && (yield {
            offset: Qm,
            length: xm - Qm
          }), Qm = xm + Xm, xm = Qm) : xm++
        } - 1 !== Qm && Qm < mm.length && (yield {
          offset: Qm,
          length: mm.length - Qm
        })
      },
      Fm = function*(mm, xm) {
        let Qm = 0;
        const am = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
        for (; Qm + xm <= mm.length;) {
          let mm;
          1 === xm ? mm = am.getUint8(Qm) : 2 === xm ? mm = am.getUint16(Qm, !1) : 3 === xm ? mm = (0, Xm.rb)(am, Qm, !1) : ((0, Xm.L)(4 === xm), mm = am.getUint32(Qm, !1)), Qm += xm, yield {
            offset: Qm,
            length: mm
          }, Qm += mm
        }
      },
      bm = mm => 31 & mm,
      Vm = mm => {
        const xm = [],
          Qm = mm.length;
        for (let am = 0; am < Qm; am++) am + 2 < Qm && 0 === mm[am] && 0 === mm[am + 1] && 3 === mm[am + 2] ? (xm.push(0, 0), am += 2) : xm.push(mm[am]);
        return new Uint8Array(xm)
      },
      Dm = new Uint8Array([0, 0, 0, 1]),
      um = mm => {
        const xm = mm.reduce(((mm, xm) => mm + Dm.byteLength + xm.byteLength), 0),
          Qm = new Uint8Array(xm);
        let am = 0;
        for (const Xm of mm) Qm.set(Dm, am), am += Dm.byteLength, Qm.set(Xm, am), am += Xm.byteLength;
        return Qm
      },
      Pm = (mm, xm) => {
        const Qm = mm.reduce(((mm, Qm) => mm + xm + Qm.byteLength), 0),
          am = new Uint8Array(Qm);
        let Om = 0;
        for (const nm of mm) {
          const mm = new DataView(am.buffer, am.byteOffset, am.byteLength);
          switch (xm) {
            case 1:
              mm.setUint8(Om, nm.byteLength);
              break;
            case 2:
              mm.setUint16(Om, nm.byteLength, !1);
              break;
            case 3:
              (0, Xm.gd)(mm, Om, nm.byteLength, !1);
              break;
            case 4:
              mm.setUint32(Om, nm.byteLength, !1)
          }
          Om += xm, am.set(nm, Om), Om += nm.byteLength
        }
        return am
      },
      tm = mm => {
        try {
          const xm = [],
            Qm = [],
            am = [];
          for (const Xm of em(mm)) {
            const Om = mm.subarray(Xm.offset, Xm.offset + Xm.length),
              nm = bm(Om[0]);
            nm === Ym.SPS ? xm.push(Om) : nm === Ym.PPS ? Qm.push(Om) : nm === Ym.SPS_EXT && am.push(Om)
          }
          if (0 === xm.length) return null;
          if (0 === Qm.length) return null;
          const Om = xm[0],
            nm = km(Om);
          (0, Xm.L)(null !== nm);
          const gm = 100 === nm.profileIdc || 110 === nm.profileIdc || 122 === nm.profileIdc || 144 === nm.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: nm.profileIdc,
            profileCompatibility: nm.constraintFlags,
            avcLevelIndication: nm.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: xm,
            pictureParameterSets: Qm,
            chromaFormat: gm ? nm.chromaFormatIdc : null,
            bitDepthLumaMinus8: gm ? nm.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: gm ? nm.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: gm ? am : null
          }
        } catch (xm) {
          return Om.d._error("Error building AVC Decoder Configuration Record:", xm), null
        }
      },
      Jm = mm => {
        const xm = [];
        xm.push(mm.configurationVersion), xm.push(mm.avcProfileIndication), xm.push(mm.profileCompatibility), xm.push(mm.avcLevelIndication), xm.push(252 | 3 & mm.lengthSizeMinusOne), xm.push(224 | 31 & mm.sequenceParameterSets.length);
        for (const Qm of mm.sequenceParameterSets) {
          const mm = Qm.byteLength;
          xm.push(mm >> 8), xm.push(255 & mm);
          for (let am = 0; am < mm; am++) xm.push(Qm[am])
        }
        xm.push(mm.pictureParameterSets.length);
        for (const Qm of mm.pictureParameterSets) {
          const mm = Qm.byteLength;
          xm.push(mm >> 8), xm.push(255 & mm);
          for (let am = 0; am < mm; am++) xm.push(Qm[am])
        }
        if ((100 === mm.avcProfileIndication || 110 === mm.avcProfileIndication || 122 === mm.avcProfileIndication || 144 === mm.avcProfileIndication) && null !== mm.chromaFormat) {
          (0, Xm.L)(null !== mm.bitDepthLumaMinus8), (0, Xm.L)(null !== mm.bitDepthChromaMinus8), (0, Xm.L)(null !== mm.sequenceParameterSetExt), xm.push(252 | 3 & mm.chromaFormat), xm.push(248 | 7 & mm.bitDepthLumaMinus8), xm.push(248 | 7 & mm.bitDepthChromaMinus8), xm.push(mm.sequenceParameterSetExt.length);
          for (const Qm of mm.sequenceParameterSetExt) {
            const mm = Qm.byteLength;
            xm.push(mm >> 8), xm.push(255 & mm);
            for (let am = 0; am < mm; am++) xm.push(Qm[am])
          }
        }
        return new Uint8Array(xm)
      },
      Am = mm => {
        try {
          const xm = (0, Xm.vd)(mm);
          let Qm = 0;
          const am = xm.getUint8(Qm++),
            Om = xm.getUint8(Qm++),
            nm = xm.getUint8(Qm++),
            gm = xm.getUint8(Qm++),
            Ym = 3 & xm.getUint8(Qm++),
            cm = 31 & xm.getUint8(Qm++),
            Km = [];
          for (let Xm = 0; Xm < cm; Xm++) {
            const am = xm.getUint16(Qm, !1);
            Qm += 2, Km.push(mm.subarray(Qm, Qm + am)), Qm += am
          }
          const ym = xm.getUint8(Qm++),
            em = [];
          for (let Xm = 0; Xm < ym; Xm++) {
            const am = xm.getUint16(Qm, !1);
            Qm += 2, em.push(mm.subarray(Qm, Qm + am)), Qm += am
          }
          const Fm = {
            configurationVersion: am,
            avcProfileIndication: Om,
            profileCompatibility: nm,
            avcLevelIndication: gm,
            lengthSizeMinusOne: Ym,
            sequenceParameterSets: Km,
            pictureParameterSets: em,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Om || 110 === Om || 122 === Om || 144 === Om) && Qm + 4 <= mm.length) {
            const am = 3 & xm.getUint8(Qm++),
              Xm = 7 & xm.getUint8(Qm++),
              Om = 7 & xm.getUint8(Qm++),
              nm = xm.getUint8(Qm++);
            Fm.chromaFormat = am, Fm.bitDepthLumaMinus8 = Xm, Fm.bitDepthChromaMinus8 = Om;
            const gm = [];
            for (let Ym = 0; Ym < nm; Ym++) {
              const am = xm.getUint16(Qm, !1);
              Qm += 2, gm.push(mm.subarray(Qm, Qm + am)), Qm += am
            }
            Fm.sequenceParameterSetExt = gm
          }
          return Fm
        } catch (xm) {
          return Om.d._error("Error deserializing AVC Decoder Configuration Record:", xm), null
        }
      },
      Zm = {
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
      km = mm => {
        try {
          const xm = Vm(mm),
            Qm = new Km.b(xm);
          Qm.skipBits(1), Qm.skipBits(2);
          if (7 !== Qm.readBits(5)) return null;
          const Om = Qm.readAlignedByte(),
            nm = Qm.readAlignedByte(),
            gm = Qm.readAlignedByte();
          (0, Xm.Hc)(Qm);
          let Ym = 1,
            cm = 0,
            ym = 0,
            em = 0;
          if (100 === Om || 110 === Om || 122 === Om || 244 === Om || 44 === Om || 83 === Om || 86 === Om || 118 === Om || 128 === Om) {
            Ym = (0, Xm.Hc)(Qm), 3 === Ym && (em = Qm.readBits(1)), cm = (0, Xm.Hc)(Qm), ym = (0, Xm.Hc)(Qm), Qm.skipBits(1);
            if (Qm.readBits(1))
              for (let mm = 0; mm < (3 !== Ym ? 8 : 12); mm++) {
                if (Qm.readBits(1)) {
                  const xm = mm < 6 ? 16 : 64;
                  let am = 8,
                    Om = 8;
                  for (let mm = 0; mm < xm; mm++) {
                    if (0 !== Om) {
                      Om = (am + (0, Xm.Jc)(Qm) + 256) % 256
                    }
                    am = 0 === Om ? am : Om
                  }
                }
              }
          }(0, Xm.Hc)(Qm);
          const Fm = (0, Xm.Hc)(Qm);
          if (0 === Fm)(0, Xm.Hc)(Qm);
          else if (1 === Fm) {
            Qm.skipBits(1), (0, Xm.Jc)(Qm), (0, Xm.Jc)(Qm);
            const mm = (0, Xm.Hc)(Qm);
            for (let xm = 0; xm < mm; xm++)(0, Xm.Jc)(Qm)
          }(0, Xm.Hc)(Qm), Qm.skipBits(1);
          const bm = (0, Xm.Hc)(Qm),
            Dm = (0, Xm.Hc)(Qm),
            um = 16 * (bm + 1),
            Pm = 16 * (Dm + 1);
          let tm = um,
            Jm = Pm;
          const Am = Qm.readBits(1);
          Am || Qm.skipBits(1), Qm.skipBits(1);
          if (Qm.readBits(1)) {
            const mm = (0, Xm.Hc)(Qm),
              xm = (0, Xm.Hc)(Qm),
              am = (0, Xm.Hc)(Qm),
              Om = (0, Xm.Hc)(Qm);
            let nm, gm;
            if (0 === (0 === em ? Ym : 0)) nm = 1, gm = 2 - Am;
            else {
              nm = 3 === Ym ? 1 : 2, gm = (1 === Ym ? 2 : 1) * (2 - Am)
            }
            tm -= nm * (mm + xm), Jm -= gm * (am + Om)
          }
          let km = 2,
            Sm = 2,
            Tm = 2,
            rm = 0,
            dm = {
              num: 1,
              den: 1
            },
            sm = null,
            Gm = null,
            fm = null,
            hm = null;
          const Um = Qm.pos;
          if (Qm.readBits(1)) {
            if (Qm.readBits(1)) {
              const mm = Qm.readBits(8);
              if (255 === mm) dm = {
                num: Qm.readBits(16),
                den: Qm.readBits(16)
              };
              else {
                const xm = Zm[mm];
                xm && (dm = xm)
              }
            }
            Qm.readBits(1) && Qm.skipBits(1);
            if (Qm.readBits(1)) {
              Qm.skipBits(3), rm = Qm.readBits(1);
              Qm.readBits(1) && (km = Qm.readBits(8), Sm = Qm.readBits(8), Tm = Qm.readBits(8))
            }
            Qm.readBits(1) && ((0, Xm.Hc)(Qm), (0, Xm.Hc)(Qm));
            Qm.readBits(1) && (Qm.skipBits(32), Qm.skipBits(32), Qm.skipBits(1));
            const mm = Qm.readBits(1);
            mm && om(Qm);
            const xm = Qm.readBits(1);
            xm && om(Qm), (mm || xm) && Qm.skipBits(1), Qm.skipBits(1), fm = Qm.pos, hm = Qm.readBits(1), hm && (Qm.skipBits(1), (0, Xm.Hc)(Qm), (0, Xm.Hc)(Qm), (0, Xm.Hc)(Qm), (0, Xm.Hc)(Qm), sm = (0, Xm.Hc)(Qm), Gm = (0, Xm.Hc)(Qm))
          }
          if (null === sm) {
            (0, Xm.L)(null === Gm);
            if (44 !== Om && 86 !== Om && 100 !== Om && 110 !== Om && 122 !== Om && 244 !== Om || !(16 & nm)) {
              const mm = bm + 1,
                xm = (2 - Am) * (Dm + 1),
                Qm = am.f.find((mm => mm.level >= gm)) ?? (0, Xm.gc)(am.f),
                Om = Math.min(Math.floor(Qm.maxDpbMbs / (mm * xm)), 16);
              sm = Om, Gm = Om
            } else sm = 0, Gm = 0
          }
          return (0, Xm.L)(null !== Gm), {
            emulationUnpreventedBytes: xm,
            profileIdc: Om,
            constraintFlags: nm,
            levelIdc: gm,
            frameMbsOnlyFlag: Am,
            chromaFormatIdc: Ym,
            bitDepthLumaMinus8: cm,
            bitDepthChromaMinus8: ym,
            codedWidth: um,
            codedHeight: Pm,
            displayWidth: tm,
            displayHeight: Jm,
            pixelAspectRatio: dm,
            colourPrimaries: km,
            matrixCoefficients: Tm,
            transferCharacteristics: Sm,
            fullRangeFlag: rm,
            numReorderFrames: sm,
            maxDecFrameBuffering: Gm,
            vuiParametersFlagBitOffset: Um,
            bitstreamRestrictionFlagBitOffset: fm,
            bitstreamRestrictionFlag: hm
          }
        } catch (xm) {
          return Om.d._error("Error parsing AVC SPS:", xm), null
        }
      },
      om = mm => {
        const xm = (0, Xm.Hc)(mm);
        mm.skipBits(4), mm.skipBits(4);
        for (let Qm = 0; Qm <= xm; Qm++)(0, Xm.Hc)(mm), (0, Xm.Hc)(mm), mm.skipBits(1);
        mm.skipBits(5), mm.skipBits(5), mm.skipBits(5), mm.skipBits(5)
      },
      Sm = (mm, xm) => {
        if (xm.description) {
          const Qm = 3 & (0, Xm.yd)(xm.description)[21];
          return Fm(mm, Qm + 1)
        }
        return em(mm)
      },
      Tm = mm => mm >> 1 & 63,
      rm = mm => {
        try {
          const xm = [],
            Qm = [],
            am = [],
            nm = [];
          for (const Xm of em(mm)) {
            const Om = mm.subarray(Xm.offset, Xm.offset + Xm.length),
              gm = Tm(Om[0]);
            gm === cm.VPS_NUT ? xm.push(Om) : gm === cm.SPS_NUT ? Qm.push(Om) : gm === cm.PPS_NUT ? am.push(Om) : gm !== cm.PREFIX_SEI_NUT && gm !== cm.SUFFIX_SEI_NUT || nm.push(Om)
          }
          if (0 === Qm.length || 0 === am.length) return null;
          const gm = (mm => {
            try {
              const xm = new Km.b(Vm(mm));
              xm.skipBits(16), xm.readBits(4);
              const Qm = xm.readBits(3),
                am = xm.readBits(1),
                {
                  general_profile_space: Om,
                  general_tier_flag: nm,
                  general_profile_idc: gm,
                  general_profile_compatibility_flags: Ym,
                  general_constraint_indicator_flags: cm,
                  general_level_idc: ym
                } = dm(xm, Qm);
              (0, Xm.Hc)(xm);
              const em = (0, Xm.Hc)(xm);
              let Fm = 0;
              3 === em && (Fm = xm.readBits(1));
              const bm = (0, Xm.Hc)(xm),
                Dm = (0, Xm.Hc)(xm);
              let um = bm,
                Pm = Dm;
              if (xm.readBits(1)) {
                const mm = (0, Xm.Hc)(xm),
                  Qm = (0, Xm.Hc)(xm),
                  am = (0, Xm.Hc)(xm),
                  Om = (0, Xm.Hc)(xm);
                let nm = 1,
                  gm = 1;
                const Ym = 0 === Fm ? em : 0;
                1 === Ym ? (nm = 2, gm = 2) : 2 === Ym && (nm = 2, gm = 1), um -= (mm + Qm) * nm, Pm -= (am + Om) * gm
              }
              const tm = (0, Xm.Hc)(xm),
                Jm = (0, Xm.Hc)(xm);
              (0, Xm.Hc)(xm);
              const Am = xm.readBits(1);
              let Zm = 0;
              for (let mm = Am ? 0 : Qm; mm <= Qm; mm++)(0, Xm.Hc)(xm), Zm = (0, Xm.Hc)(xm), (0, Xm.Hc)(xm);
              (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), xm.readBits(1) && xm.readBits(1) && sm(xm), xm.skipBits(1), xm.skipBits(1), xm.readBits(1) && (xm.skipBits(4), xm.skipBits(4), (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), xm.skipBits(1));
              const km = (0, Xm.Hc)(xm);
              if (Gm(xm, km), xm.readBits(1)) {
                const mm = (0, Xm.Hc)(xm);
                for (let Qm = 0; Qm < mm; Qm++)(0, Xm.Hc)(xm), xm.skipBits(1)
              }
              xm.skipBits(1), xm.skipBits(1);
              let om = 2,
                Sm = 2,
                Tm = 2,
                rm = 0,
                fm = 0,
                Um = {
                  num: 1,
                  den: 1
                };
              if (xm.readBits(1)) {
                const mm = hm(xm, Qm);
                Um = mm.pixelAspectRatio, om = mm.colourPrimaries, Sm = mm.transferCharacteristics, Tm = mm.matrixCoefficients, rm = mm.fullRangeFlag, fm = mm.minSpatialSegmentationIdc
              }
              return {
                displayWidth: um,
                displayHeight: Pm,
                pixelAspectRatio: Um,
                colourPrimaries: om,
                transferCharacteristics: Sm,
                matrixCoefficients: Tm,
                fullRangeFlag: rm,
                maxDecFrameBuffering: Zm + 1,
                spsMaxSubLayersMinus1: Qm,
                spsTemporalIdNestingFlag: am,
                generalProfileSpace: Om,
                generalTierFlag: nm,
                generalProfileIdc: gm,
                generalProfileCompatibilityFlags: Ym,
                generalConstraintIndicatorFlags: cm,
                generalLevelIdc: ym,
                chromaFormatIdc: em,
                bitDepthLumaMinus8: tm,
                bitDepthChromaMinus8: Jm,
                minSpatialSegmentationIdc: fm
              }
            } catch (xm) {
              return Om.d._error("Error parsing HEVC SPS:", xm), null
            }
          })(Qm[0]);
          if (!gm) return null;
          let Ym = 0;
          if (am.length > 0) {
            const mm = am[0],
              xm = new Km.b(Vm(mm));
            xm.skipBits(16), (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), xm.skipBits(1), xm.skipBits(1), xm.skipBits(3), xm.skipBits(1), xm.skipBits(1), (0, Xm.Hc)(xm), (0, Xm.Hc)(xm), (0, Xm.Jc)(xm), xm.skipBits(1), xm.skipBits(1), xm.readBits(1) && (0, Xm.Hc)(xm), (0, Xm.Jc)(xm), (0, Xm.Jc)(xm), xm.skipBits(1), xm.skipBits(1), xm.skipBits(1), xm.skipBits(1);
            const Qm = xm.readBits(1),
              Om = xm.readBits(1);
            Ym = Qm || Om ? Qm && !Om ? 2 : !Qm && Om ? 3 : 0 : 0
          }
          const ym = [...xm.length ? [{
            arrayCompleteness: 1,
            nalUnitType: cm.VPS_NUT,
            nalUnits: xm
          }] : [], ...Qm.length ? [{
            arrayCompleteness: 1,
            nalUnitType: cm.SPS_NUT,
            nalUnits: Qm
          }] : [], ...am.length ? [{
            arrayCompleteness: 1,
            nalUnitType: cm.PPS_NUT,
            nalUnits: am
          }] : [], ...nm.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Tm(nm[0][0]),
            nalUnits: nm
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: gm.generalProfileSpace,
            generalTierFlag: gm.generalTierFlag,
            generalProfileIdc: gm.generalProfileIdc,
            generalProfileCompatibilityFlags: gm.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: gm.generalConstraintIndicatorFlags,
            generalLevelIdc: gm.generalLevelIdc,
            minSpatialSegmentationIdc: gm.minSpatialSegmentationIdc,
            parallelismType: Ym,
            chromaFormatIdc: gm.chromaFormatIdc,
            bitDepthLumaMinus8: gm.bitDepthLumaMinus8,
            bitDepthChromaMinus8: gm.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: gm.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: gm.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: ym
          }
        } catch (xm) {
          return Om.d._error("Error building HEVC Decoder Configuration Record:", xm), null
        }
      },
      dm = (mm, xm) => {
        const Qm = mm.readBits(2),
          am = mm.readBits(1),
          Xm = mm.readBits(5);
        let Om = 0;
        for (let Km = 0; Km < 32; Km++) Om = Om << 1 | mm.readBits(1);
        const nm = new Uint8Array(6);
        for (let Km = 0; Km < 6; Km++) nm[Km] = mm.readBits(8);
        const gm = mm.readBits(8),
          Ym = [],
          cm = [];
        for (let Km = 0; Km < xm; Km++) Ym.push(mm.readBits(1)), cm.push(mm.readBits(1));
        if (xm > 0)
          for (let Km = xm; Km < 8; Km++) mm.skipBits(2);
        for (let Km = 0; Km < xm; Km++) Ym[Km] && mm.skipBits(88), cm[Km] && mm.skipBits(8);
        return {
          general_profile_space: Qm,
          general_tier_flag: am,
          general_profile_idc: Xm,
          general_profile_compatibility_flags: Om,
          general_constraint_indicator_flags: nm,
          general_level_idc: gm
        }
      },
      sm = mm => {
        for (let xm = 0; xm < 4; xm++)
          for (let Qm = 0; Qm < (3 === xm ? 2 : 6); Qm++) {
            if (mm.readBits(1)) {
              const Qm = Math.min(64, 1 << 4 + (xm << 1));
              xm > 1 && (0, Xm.Jc)(mm);
              for (let xm = 0; xm < Qm; xm++)(0, Xm.Jc)(mm)
            } else(0, Xm.Hc)(mm)
          }
      },
      Gm = (mm, xm) => {
        const Qm = [];
        for (let am = 0; am < xm; am++) Qm[am] = fm(mm, am, xm, Qm)
      },
      fm = (mm, xm, Qm, am) => {
        let Om = 0,
          nm = 0,
          gm = 0;
        if (0 !== xm && (nm = mm.readBits(1)), nm) {
          if (xm === Qm) {
            gm = xm - ((0, Xm.Hc)(mm) + 1)
          } else gm = xm - 1;
          mm.readBits(1), (0, Xm.Hc)(mm);
          const nm = am[gm] ?? 0;
          for (let xm = 0; xm <= nm; xm++) {
            mm.readBits(1) || mm.readBits(1)
          }
          Om = am[gm]
        } else {
          const xm = (0, Xm.Hc)(mm),
            Qm = (0, Xm.Hc)(mm);
          for (let am = 0; am < xm; am++)(0, Xm.Hc)(mm), mm.readBits(1);
          for (let am = 0; am < Qm; am++)(0, Xm.Hc)(mm), mm.readBits(1);
          Om = xm + Qm
        }
        return Om
      },
      hm = (mm, xm) => {
        let Qm = 2,
          am = 2,
          Om = 2,
          nm = 0,
          gm = 0,
          Ym = {
            num: 1,
            den: 1
          };
        if (mm.readBits(1)) {
          const xm = mm.readBits(8);
          if (255 === xm) Ym = {
            num: mm.readBits(16),
            den: mm.readBits(16)
          };
          else {
            const mm = Zm[xm];
            mm && (Ym = mm)
          }
        }
        return mm.readBits(1) && mm.readBits(1), mm.readBits(1) && (mm.readBits(3), nm = mm.readBits(1), mm.readBits(1) && (Qm = mm.readBits(8), am = mm.readBits(8), Om = mm.readBits(8))), mm.readBits(1) && ((0, Xm.Hc)(mm), (0, Xm.Hc)(mm)), mm.readBits(1), mm.readBits(1), mm.readBits(1), mm.readBits(1) && ((0, Xm.Hc)(mm), (0, Xm.Hc)(mm), (0, Xm.Hc)(mm), (0, Xm.Hc)(mm)), mm.readBits(1) && (mm.readBits(32), mm.readBits(32), mm.readBits(1) && (0, Xm.Hc)(mm), mm.readBits(1) && Um(mm, !0, xm)), mm.readBits(1) && (mm.readBits(1), mm.readBits(1), mm.readBits(1), gm = (0, Xm.Hc)(mm), (0, Xm.Hc)(mm), (0, Xm.Hc)(mm), (0, Xm.Hc)(mm), (0, Xm.Hc)(mm)), {
          pixelAspectRatio: Ym,
          colourPrimaries: Qm,
          transferCharacteristics: am,
          matrixCoefficients: Om,
          fullRangeFlag: nm,
          minSpatialSegmentationIdc: gm
        }
      },
      Um = (mm, xm, Qm) => {
        let am = !1,
          Om = !1,
          nm = !1;
        xm && (am = 1 === mm.readBits(1), Om = 1 === mm.readBits(1), (am || Om) && (nm = 1 === mm.readBits(1), nm && (mm.readBits(8), mm.readBits(5), mm.readBits(1), mm.readBits(5)), mm.readBits(4), mm.readBits(4), nm && mm.readBits(4), mm.readBits(5), mm.readBits(5), mm.readBits(5)));
        for (let gm = 0; gm <= Qm; gm++) {
          let xm = !0;
          1 === mm.readBits(1) || (xm = 1 === mm.readBits(1));
          let Qm = !1;
          xm ? (0, Xm.Hc)(mm) : Qm = 1 === mm.readBits(1);
          let gm = 1;
          if (!Qm) {
            gm = (0, Xm.Hc)(mm) + 1
          }
          am && Nm(mm, gm, nm), Om && Nm(mm, gm, nm)
        }
      },
      Nm = (mm, xm, Qm) => {
        for (let am = 0; am < xm; am++)(0, Xm.Hc)(mm), (0, Xm.Hc)(mm), Qm && ((0, Xm.Hc)(mm), (0, Xm.Hc)(mm)), mm.readBits(1)
      },
      wm = mm => {
        const xm = [];
        xm.push(mm.configurationVersion), xm.push((3 & mm.generalProfileSpace) << 6 | (1 & mm.generalTierFlag) << 5 | 31 & mm.generalProfileIdc), xm.push(mm.generalProfileCompatibilityFlags >>> 24 & 255), xm.push(mm.generalProfileCompatibilityFlags >>> 16 & 255), xm.push(mm.generalProfileCompatibilityFlags >>> 8 & 255), xm.push(255 & mm.generalProfileCompatibilityFlags), xm.push(...mm.generalConstraintIndicatorFlags), xm.push(255 & mm.generalLevelIdc), xm.push(240 | mm.minSpatialSegmentationIdc >> 8 & 15), xm.push(255 & mm.minSpatialSegmentationIdc), xm.push(252 | 3 & mm.parallelismType), xm.push(252 | 3 & mm.chromaFormatIdc), xm.push(248 | 7 & mm.bitDepthLumaMinus8), xm.push(248 | 7 & mm.bitDepthChromaMinus8), xm.push(mm.avgFrameRate >> 8 & 255), xm.push(255 & mm.avgFrameRate), xm.push((3 & mm.constantFrameRate) << 6 | (7 & mm.numTemporalLayers) << 3 | (1 & mm.temporalIdNested) << 2 | 3 & mm.lengthSizeMinusOne), xm.push(255 & mm.arrays.length);
        for (const Qm of mm.arrays) {
          xm.push((1 & Qm.arrayCompleteness) << 7 | 63 & Qm.nalUnitType), xm.push(Qm.nalUnits.length >> 8 & 255), xm.push(255 & Qm.nalUnits.length);
          for (const mm of Qm.nalUnits) {
            xm.push(mm.length >> 8 & 255), xm.push(255 & mm.length);
            for (let Qm = 0; Qm < mm.length; Qm++) xm.push(mm[Qm])
          }
        }
        return new Uint8Array(xm)
      },
      Im = mm => {
        try {
          const xm = (0, Xm.vd)(mm);
          let Qm = 0;
          const am = xm.getUint8(Qm++),
            Om = xm.getUint8(Qm++),
            nm = Om >> 6 & 3,
            gm = Om >> 5 & 1,
            Ym = 31 & Om,
            cm = xm.getUint32(Qm, !1);
          Qm += 4;
          const Km = mm.subarray(Qm, Qm + 6);
          Qm += 6;
          const ym = xm.getUint8(Qm++),
            em = (15 & xm.getUint8(Qm++)) << 8 | xm.getUint8(Qm++),
            Fm = 3 & xm.getUint8(Qm++),
            bm = 3 & xm.getUint8(Qm++),
            Vm = 7 & xm.getUint8(Qm++),
            Dm = 7 & xm.getUint8(Qm++),
            um = xm.getUint16(Qm, !1);
          Qm += 2;
          const Pm = xm.getUint8(Qm++),
            tm = Pm >> 6 & 3,
            Jm = Pm >> 3 & 7,
            Am = Pm >> 2 & 1,
            Zm = 3 & Pm,
            km = xm.getUint8(Qm++),
            om = [];
          for (let Xm = 0; Xm < km; Xm++) {
            const am = xm.getUint8(Qm++),
              Xm = am >> 7 & 1,
              Om = 63 & am,
              nm = xm.getUint16(Qm, !1);
            Qm += 2;
            const gm = [];
            for (let Ym = 0; Ym < nm; Ym++) {
              const am = xm.getUint16(Qm, !1);
              Qm += 2, gm.push(mm.subarray(Qm, Qm + am)), Qm += am
            }
            om.push({
              arrayCompleteness: Xm,
              nalUnitType: Om,
              nalUnits: gm
            })
          }
          return {
            configurationVersion: am,
            generalProfileSpace: nm,
            generalTierFlag: gm,
            generalProfileIdc: Ym,
            generalProfileCompatibilityFlags: cm,
            generalConstraintIndicatorFlags: Km,
            generalLevelIdc: ym,
            minSpatialSegmentationIdc: em,
            parallelismType: Fm,
            chromaFormatIdc: bm,
            bitDepthLumaMinus8: Vm,
            bitDepthChromaMinus8: Dm,
            avgFrameRate: um,
            constantFrameRate: tm,
            numTemporalLayers: Jm,
            temporalIdNested: Am,
            lengthSizeMinusOne: Zm,
            arrays: om
          }
        } catch (xm) {
          return Om.d._error("Error deserializing HEVC Decoder Configuration Record:", xm), null
        }
      };
    var Em;
    ! function(mm) {
      mm[mm.audAllowed = 0] = "audAllowed", mm[mm.beforeFirstVcl = 1] = "beforeFirstVcl", mm[mm.afterFirstVcl = 2] = "afterFirstVcl", mm[mm.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", mm[mm.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Em || (Em = {}));
    const Bm = {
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
      pm = mm => {
        const xm = new Km.b(mm);
        if (2 !== xm.readBits(2)) return null;
        const Qm = xm.readBits(1),
          Om = (xm.readBits(1) << 1) + Qm;
        3 === Om && xm.skipBits(1);
        if (1 === xm.readBits(1)) return null;
        if (0 !== xm.readBits(1)) return null;
        xm.skipBits(2);
        if (4817730 !== xm.readBits(24)) return null;
        let nm = 8;
        if (Om >= 2) {
          nm = xm.readBits(1) ? 12 : 10
        }
        const gm = xm.readBits(3);
        let Ym = 0,
          cm = 0;
        if (7 !== gm) {
          if (cm = xm.readBits(1), 1 === Om || 3 === Om) {
            const mm = xm.readBits(1),
              Qm = xm.readBits(1);
            Ym = mm || Qm ? mm && !Qm ? 2 : 1 : 3, xm.skipBits(1)
          } else Ym = 1
        } else Ym = 3, cm = 1;
        const ym = (xm.readBits(16) + 1) * (xm.readBits(16) + 1);
        let em = (0, Xm.gc)(am.p).level;
        for (const Xm of am.p)
          if (ym <= Xm.maxPictureSize) {
            em = Xm.level;
            break
          } const Fm = Bm[gm];
        return {
          profile: Om,
          level: em,
          bitDepth: nm,
          chromaSubsampling: Ym,
          videoFullRangeFlag: cm,
          colourPrimaries: Fm?.colourPrimaries ?? 2,
          transferCharacteristics: Fm?.transferCharacteristics ?? 2,
          matrixCoefficients: Fm?.matrixCoefficients ?? 2
        }
      },
      lm = function*(mm) {
        const xm = new Km.b(mm),
          Qm = () => {
            let mm = 0;
            for (let Qm = 0; Qm < 8; Qm++) {
              const am = xm.readAlignedByte();
              if (mm += (127 & am) * 2 ** (7 * Qm), !(128 & am)) break;
              if (7 === Qm && 128 & am) return null
            }
            return mm > 2 ** 32 - 1 ? null : mm
          };
        for (; xm.getBitsLeft() >= 8;) {
          xm.skipBits(1);
          const am = xm.readBits(4),
            Om = xm.readBits(1),
            nm = xm.readBits(1);
          let gm;
          if (xm.skipBits(1), Om && xm.skipBits(8), nm) {
            const mm = Qm();
            if (null === mm) return;
            gm = mm
          } else gm = Math.floor(xm.getBitsLeft() / 8);
          (0, Xm.L)(xm.pos % 8 === 0), yield {
            type: am,
            data: mm.subarray(xm.pos / 8, xm.pos / 8 + gm)
          }, xm.skipBits(8 * gm)
        }
      },
      Mm = mm => {
        for (const {
            type: xm,
            data: Qm
          }
          of lm(mm)) {
          if (1 !== xm) continue;
          const mm = new Km.b(Qm),
            am = mm.readBits(3),
            Xm = (mm.readBits(1), mm.readBits(1));
          let Om = 0,
            nm = 0,
            gm = 0;
          if (Xm) Om = mm.readBits(5);
          else {
            let xm = 0;
            if (mm.readBits(1)) {
              mm.skipBits(32), mm.skipBits(32);
              if (mm.readBits(1)) {
                let xm = 0;
                for (; xm < 32 && !mm.readBits(1);) xm++;
                xm < 32 && mm.skipBits(xm)
              }
              xm = mm.readBits(1), xm && (gm = mm.readBits(5), mm.skipBits(32), mm.skipBits(5), mm.skipBits(5))
            }
            const Qm = mm.readBits(1),
              am = mm.readBits(5);
            for (let Xm = 0; Xm <= am; Xm++) {
              mm.skipBits(12);
              const am = mm.readBits(5);
              if (0 === Xm && (Om = am), am > 7) {
                const xm = mm.readBits(1);
                0 === Xm && (nm = xm)
              }
              if (xm) {
                if (mm.readBits(1)) {
                  const xm = gm + 1;
                  mm.skipBits(xm), mm.skipBits(xm), mm.skipBits(1)
                }
              }
              if (Qm) {
                mm.readBits(1) && mm.skipBits(4)
              }
            }
          }
          const Ym = mm.readBits(4),
            cm = mm.readBits(4),
            ym = Ym + 1;
          mm.skipBits(ym);
          const em = cm + 1;
          mm.skipBits(em);
          let Fm = 0;
          if (Fm = Xm ? 0 : mm.readBits(1), Fm && (mm.skipBits(4), mm.skipBits(3)), mm.skipBits(1), mm.skipBits(1), mm.skipBits(1), !Xm) {
            mm.skipBits(1), mm.skipBits(1), mm.skipBits(1), mm.skipBits(1);
            const xm = mm.readBits(1);
            xm && (mm.skipBits(1), mm.skipBits(1));
            let Qm = 0;
            if (Qm = mm.readBits(1) ? 2 : mm.readBits(1), Qm > 0) {
              mm.readBits(1) || mm.skipBits(1)
            }
            xm && mm.skipBits(3)
          }
          mm.skipBits(1), mm.skipBits(1), mm.skipBits(1);
          const bm = mm.readBits(1);
          let Vm = 8;
          if (2 === am && bm) {
            Vm = mm.readBits(1) ? 12 : 10
          } else am <= 2 && (Vm = bm ? 10 : 8);
          let Dm = 0;
          1 !== am && (Dm = mm.readBits(1));
          let um = 2,
            Pm = 2,
            tm = 2;
          mm.readBits(1) && (um = mm.readBits(8), Pm = mm.readBits(8), tm = mm.readBits(8));
          let Jm = 0,
            Am = 1,
            Zm = 1,
            km = 0;
          return Dm ? Jm = mm.readBits(1) : 1 === um && 13 === Pm && 0 === tm ? (Jm = 1, Am = 0, Zm = 0) : (Jm = mm.readBits(1), 0 === am ? (Am = 1, Zm = 1) : 1 === am ? (Am = 0, Zm = 0) : 12 === Vm ? (Am = mm.readBits(1), Zm = Am ? mm.readBits(1) : 0) : (Am = 1, Zm = 0), Am && Zm && (km = mm.readBits(2))), {
            profile: am,
            level: Om,
            tier: nm,
            bitDepth: Vm,
            monochrome: Dm,
            chromaSubsamplingX: Am,
            chromaSubsamplingY: Zm,
            chromaSamplePosition: km,
            videoFullRangeFlag: Jm,
            colourPrimaries: um,
            transferCharacteristics: Pm,
            matrixCoefficients: tm
          }
        }
        return null
      },
      im = mm => 2 !== mm.colourPrimaries || 2 !== mm.transferCharacteristics || 2 !== mm.matrixCoefficients,
      Wm = mm => {
        const xm = (0, Xm.vd)(mm),
          Qm = xm.getUint8(9),
          am = xm.getUint16(10, !0),
          Om = xm.getUint32(12, !0),
          nm = xm.getInt16(16, !0),
          gm = xm.getUint8(18);
        let Ym = null;
        return gm && (Ym = mm.subarray(19, 21 + Qm)), {
          outputChannelCount: Qm,
          preSkip: am,
          inputSampleRate: Om,
          outputGain: nm,
          channelMappingFamily: gm,
          channelMappingTable: Ym
        }
      },
      jm = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      qm = mm => {
        const xm = mm[0] >> 3,
          Qm = 3 & mm[0];
        let am;
        return am = 0 === Qm ? 1 : 1 === Qm || 2 === Qm ? 2 : 63 & mm[1], {
          durationInSamples: jm[xm] * am
        }
      },
      zm = mm => {
        if (mm.length < 7) throw new Error("Setup header is too short.");
        if (5 !== mm[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...mm.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const xm = mm.length,
          Qm = new Uint8Array(xm);
        for (let Km = 0; Km < xm; Km++) Qm[Km] = mm[xm - 1 - Km];
        const am = new Km.b(Qm);
        let Xm = 0;
        for (; am.getBitsLeft() > 97;)
          if (1 === am.readBits(1)) {
            Xm = am.pos;
            break
          } if (0 === Xm) throw new Error("Invalid Setup header: framing bit not found.");
        let Om = 0,
          nm = !1,
          gm = 0;
        for (; am.getBitsLeft() >= 97;) {
          const mm = am.pos,
            xm = am.readBits(8),
            Qm = am.readBits(16),
            Xm = am.readBits(16);
          if (xm > 63 || 0 !== Qm || 0 !== Xm) {
            am.pos = mm;
            break
          }
          if (am.skipBits(1), Om++, Om > 64) break;
          am.clone().readBits(6) + 1 === Om && (nm = !0, gm = Om)
        }
        if (!nm) throw new Error("Invalid Setup header: mode header not found.");
        if (gm > 63) throw new Error(`Unsupported mode count: ${gm}.`);
        const Ym = gm;
        am.pos = 0, am.skipBits(Xm);
        const cm = Array(Ym).fill(0);
        for (let Km = Ym - 1; Km >= 0; Km--) am.skipBits(40), cm[Km] = am.readBits(1);
        return {
          modeBlockflags: cm
        }
      },
      Lm = (mm, xm, Qm) => {
        switch (mm) {
          case "avc":
            for (const mm of ((mm, xm) => {
                if (xm.description) {
                  const Qm = 3 & (0, Xm.yd)(xm.description)[4];
                  return Fm(mm, Qm + 1)
                }
                return em(mm)
              })(Qm, xm)) {
              const xm = Qm[mm.offset],
                am = bm(xm);
              if (am >= Ym.NON_IDR_SLICE && am <= Ym.SLICE_DPC) return "delta";
              if (am === Ym.IDR) return "key";
              if (am === Ym.SEI && !(0, Xm.yb)()) {
                const xm = Qm.subarray(mm.offset, mm.offset + mm.length),
                  am = Vm(xm);
                let Om = 1;
                do {
                  let mm = 0;
                  for (;;) {
                    const xm = am[Om++];
                    if (void 0 === xm) break;
                    if (mm += xm, xm < 255) break
                  }
                  let xm = 0;
                  for (;;) {
                    const mm = am[Om++];
                    if (void 0 === mm) break;
                    if (xm += mm, mm < 255) break
                  }
                  if (mm === 6) {
                    const mm = new Km.b(am);
                    mm.pos = 8 * Om;
                    const xm = (0, Xm.Hc)(mm),
                      Qm = mm.readBits(1);
                    if (0 === xm && 1 === Qm) return "key"
                  }
                  Om += xm
                } while (Om < am.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const mm of Sm(Qm, xm)) {
              const xm = Tm(Qm[mm.offset]);
              if (xm < cm.BLA_W_LP) return "delta";
              if (xm <= cm.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Qm[0]) ? "key" : "delta";
          case "vp9": {
            const mm = new Km.b(Qm);
            if (2 !== mm.readBits(2)) return null;
            const xm = mm.readBits(1);
            3 === (mm.readBits(1) << 1) + xm && mm.skipBits(1);
            if (mm.readBits(1)) return null;
            return 0 === mm.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let mm = !1;
            for (const {
                type: xm,
                data: am
              }
              of lm(Qm))
              if (1 === xm) {
                const xm = new Km.b(am);
                xm.skipBits(4), mm = !!xm.readBits(1)
              } else if (3 === xm || 6 === xm || 7 === xm) {
              if (mm) return "key";
              const xm = new Km.b(am);
              if (xm.readBits(1)) return null;
              return 0 === xm.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Xm.J)(mm), (0, Xm.L)(!1)
        }
      };
    var Cm;
    ! function(mm) {
      mm[mm.STREAMINFO = 0] = "STREAMINFO", mm[mm.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", mm[mm.PICTURE = 6] = "PICTURE"
    }(Cm || (Cm = {}));
    const Rm = (mm, xm, Qm) => {
        const am = [mm],
          Om = Xm.pd.encode(ym.e);
        let nm = new Uint8Array(4 + Om.length),
          gm = new DataView(nm.buffer);
        gm.setUint32(0, Om.length, !0), nm.set(Om, 4), am.push(nm);
        const Ym = [],
          cm = (mm, xm) => {
            const Qm = `${mm}=${xm}`,
              Om = Xm.pd.encode(Qm);
            nm = new Uint8Array(4 + Om.length), gm = new DataView(nm.buffer), gm.setUint32(0, Om.length, !0), nm.set(Om, 4), am.push(nm), Ym.push(mm)
          };
        for (const {
            key: ym,
            value: Vm
          }
          of(0, Xm.fc)(xm)) switch (ym) {
          case "title":
            cm("TITLE", Vm);
            break;
          case "description":
            cm("DESCRIPTION", Vm);
            break;
          case "artist":
            cm("ARTIST", Vm);
            break;
          case "album":
            cm("ALBUM", Vm);
            break;
          case "albumArtist":
            cm("ALBUMARTIST", Vm);
            break;
          case "genre":
            cm("GENRE", Vm);
            break;
          case "date":
            cm("DATE", Vm.toISOString().slice(0, 10));
            break;
          case "comment":
            cm("COMMENT", Vm);
            break;
          case "lyrics":
            cm("LYRICS", Vm);
            break;
          case "trackNumber":
            cm("TRACKNUMBER", Vm.toString());
            break;
          case "tracksTotal":
            cm("TRACKTOTAL", Vm.toString());
            break;
          case "discNumber":
            cm("DISCNUMBER", Vm.toString());
            break;
          case "discsTotal":
            cm("DISCTOTAL", Vm.toString());
            break;
          case "beatsPerMinute":
            cm("BPM", Vm.toString());
            break;
          case "images":
            if (!Qm) break;
            for (const mm of Vm) {
              const xm = "coverFront" === mm.kind ? 3 : "coverBack" === mm.kind ? 4 : 0,
                Qm = new Uint8Array(mm.mimeType.length);
              for (let Xm = 0; Xm < mm.mimeType.length; Xm++) Qm[Xm] = mm.mimeType.charCodeAt(Xm);
              const am = Xm.pd.encode(mm.description ?? ""),
                Om = new Uint8Array(8 + Qm.length + 4 + am.length + 16 + 4 + mm.data.length),
                nm = (0, Xm.vd)(Om);
              nm.setUint32(0, xm, !1), nm.setUint32(4, Qm.length, !1), Om.set(Qm, 8), nm.setUint32(8 + Qm.length, am.length, !1), Om.set(am, 12 + Qm.length), nm.setUint32(28 + Qm.length + am.length, mm.data.length, !1), Om.set(mm.data, 32 + Qm.length + am.length);
              cm("METADATA_BLOCK_PICTURE", (0, Xm.O)(Om))
            }
            break;
          case "raw":
            break;
          default:
            (0, Xm.J)(ym)
        }
        if (xm.raw)
          for (const Xm in xm.raw) {
            const mm = xm.raw[Xm] ?? xm.raw[Xm.toLowerCase()];
            if ("vendor" !== Xm && null != mm && !Ym.includes(Xm))
              if ("string" === typeof mm) cm(Xm, mm);
              else if (Array.isArray(mm)) {
              if (mm.every((mm => "string" === typeof mm)))
                for (const xm of mm) cm(Xm, xm)
            }
          }
        const Km = new Uint8Array(4);
        (0, Xm.vd)(Km).setUint32(0, Ym.length, !0), am.splice(2, 0, Km);
        const em = am.reduce(((mm, xm) => mm + xm.length), 0),
          Fm = new Uint8Array(em);
        let bm = 0;
        for (const Xm of am) Fm.set(Xm, bm), bm += Xm.length;
        return Fm
      },
      Hm = mm => {
        if (mm.length < 7) return null;
        if (11 !== mm[0] || 119 !== mm[1]) return null;
        const xm = new Km.b(mm);
        xm.skipBits(16), xm.skipBits(16);
        const Qm = xm.readBits(2);
        if (3 === Qm) return null;
        const am = xm.readBits(6),
          Xm = xm.readBits(5);
        if (Xm > 8) return null;
        const Om = xm.readBits(3),
          nm = xm.readBits(3);
        0 !== (1 & nm) && 1 !== nm && xm.skipBits(2), 0 !== (4 & nm) && xm.skipBits(2), 2 === nm && xm.skipBits(2);
        return {
          fscod: Qm,
          bsid: Xm,
          bsmod: Om,
          acmod: nm,
          lfeon: xm.readBits(1),
          bitRateCode: Math.floor(am / 2)
        }
      },
      mx = new Uint8Array([5, 4, 65, 67, 45, 51]),
      xx = new Uint8Array([5, 4, 69, 65, 67, 51]),
      Qx = [1, 2, 3, 6],
      ax = mm => {
        if (mm.length < 6) return null;
        if (11 !== mm[0] || 119 !== mm[1]) return null;
        const xm = new Km.b(mm);
        xm.skipBits(16);
        const Qm = xm.readBits(2);
        if (xm.skipBits(3), 0 !== Qm && 2 !== Qm) return null;
        const am = xm.readBits(11),
          Xm = xm.readBits(2);
        let Om, Ym = 0;
        3 === Xm ? (Ym = xm.readBits(2), Om = 3) : Om = xm.readBits(2);
        const cm = xm.readBits(3),
          ym = xm.readBits(1),
          em = xm.readBits(5);
        if (em < 11 || em > 16) return null;
        const Fm = Qx[Om];
        let bm;
        bm = Xm < 3 ? nm[Xm] / 1e3 : gm[Ym] / 1e3;
        return {
          dataRate: Math.round((am + 1) * bm / (16 * Fm)),
          substreams: [{
            fscod: Xm,
            fscod2: Ym,
            bsid: em,
            bsmod: 0,
            acmod: cm,
            lfeon: ym,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Xx = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Ox = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      nx = [16, 16, 20, 20, 0, 24, 24, 0],
      gx = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Yx = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      vx = [32e3, 44100, 48e3, 0],
      cx = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Kx = [512, 1024, 2048, 4096],
      yx = mm => {
        const xm = ex(mm),
          Qm = (0, Xm.vd)(mm);
        let am = xm ? 4 * Math.ceil(xm.frameSize / 4) : 0,
          Om = null;
        for (; am + 4 <= mm.length && 1683496997 === Qm.getUint32(am);) {
          const xm = Fx(mm.subarray(am));
          if (!xm) break;
          Om ??= xm, am += xm.frameSize
        }
        if (xm) return {
          frameSize: Om ? am : xm.frameSize,
          sampleRate: xm.sampleRate,
          numberOfChannels: xm.numberOfChannels,
          sampleCount: xm.sampleCount,
          channelLayout: xm.channelLayout,
          pcmResolution: xm.pcmResolution,
          bitRate: xm.bitRate,
          core: xm,
          hasExtensions: null !== Om
        };
        if (!Om?.asset) return null;
        const {
          asset: nm
        } = Om;
        return {
          frameSize: am,
          sampleRate: nm.sampleRate,
          numberOfChannels: nm.numberOfChannels,
          sampleCount: nm.sampleCount,
          channelLayout: nm.channelLayout,
          pcmResolution: nm.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      ex = mm => {
        if (mm.length < 18) return null;
        if (127 !== mm[0] || 254 !== mm[1] || 128 !== mm[2] || 1 !== mm[3]) return null;
        const xm = new Km.b(mm);
        if (xm.skipBits(32), xm.skipBits(1), 31 !== xm.readBits(5)) return null;
        const Qm = xm.readBits(1),
          am = xm.readBits(7) + 1;
        if (am % 8 !== 0) return null;
        const Xm = xm.readBits(14) + 1;
        if (Xm < 96) return null;
        const Om = xm.readBits(6);
        if (Om >= gx.length) return null;
        const nm = Xx[xm.readBits(4)];
        if (0 === nm) return null;
        const gm = Ox[xm.readBits(5)];
        if (0 !== xm.readBits(1)) return null;
        xm.skipBits(4), xm.skipBits(5);
        const Ym = xm.readBits(2);
        if (3 === Ym) return null;
        xm.skipBits(1), Qm && xm.skipBits(16), xm.skipBits(7);
        const cm = nx[xm.readBits(3)];
        if (0 === cm) return null;
        const ym = 0 !== Ym;
        return {
          frameSize: Xm,
          sampleRate: nm,
          numberOfChannels: gx[Om] + (ym ? 1 : 0),
          sampleCount: 32 * am,
          channelLayout: Yx[Om] | (ym ? 8 : 0),
          amode: Om,
          lfePresent: ym,
          bitRate: gm,
          pcmResolution: cm
        }
      },
      Fx = mm => {
        if (mm.length < 10) return null;
        if (100 !== mm[0] || 88 !== mm[1] || 32 !== mm[2] || 37 !== mm[3]) return null;
        const xm = new Km.b(mm);
        xm.skipBits(32), xm.skipBits(8);
        const Qm = xm.readBits(2),
          am = xm.readBits(1),
          Om = 8 + 4 * am,
          nm = 16 + 4 * am;
        xm.skipBits(Om);
        const gm = xm.readBits(nm) + 1,
          Ym = {
            frameSize: gm,
            asset: null
          };
        if (!xm.readBits(1)) return Ym;
        const cm = vx[xm.readBits(2)],
          ym = 512 * (xm.readBits(3) + 1);
        xm.readBits(1) && xm.skipBits(36);
        const em = xm.readBits(3) + 1,
          Fm = xm.readBits(3) + 1,
          bm = [];
        for (let Xm = 0; Xm < em; Xm++) bm.push(xm.readBits(Qm + 1));
        for (const Km of bm) xm.skipBits(8 * (0, Xm.Bc)(Km));
        if (xm.readBits(1)) {
          xm.skipBits(2);
          const mm = xm.readBits(2) + 1 << 2,
            Qm = xm.readBits(2) + 1;
          xm.skipBits(Qm * mm)
        }
        for (let Xm = 0; Xm < Fm; Xm++) xm.skipBits(nm);
        xm.skipBits(9), xm.skipBits(3), xm.readBits(1) && xm.skipBits(4), xm.readBits(1) && xm.skipBits(24), xm.readBits(1) && xm.skipBits(8 * (xm.readBits(10) + 1));
        const Vm = xm.readBits(5) + 1,
          Dm = cx[xm.readBits(4)],
          um = xm.readBits(8) + 1;
        let Pm = 0;
        if (xm.readBits(1) && (um > 2 && xm.skipBits(1), um > 6 && xm.skipBits(1), xm.readBits(1))) {
          const mm = xm.readBits(2) + 1 << 2;
          Pm = xm.readBits(mm)
        }
        return 0 === cm || xm.getBitsLeft() < 0 ? Ym : {
          frameSize: gm,
          asset: {
            sampleRate: Dm,
            numberOfChannels: um,
            sampleCount: Math.round(ym * Dm / cm),
            channelLayout: Pm,
            pcmResolution: Vm
          }
        }
      },
      bx = mm => {
        const xm = new Uint8Array(20),
          Qm = (0, Xm.vd)(xm);
        Qm.setUint32(0, mm.sampleRate), Qm.setUint32(4, mm.bitRate), Qm.setUint32(8, mm.bitRate), xm[12] = mm.pcmResolution;
        const am = mm.core && !mm.hasExtensions ? 1 : 0,
          Om = new Km.b(xm);
        return Om.seekToByte(13), Om.writeBits(2, Math.max(Kx.indexOf(mm.sampleCount), 0)), Om.writeBits(5, am), Om.writeBits(1, mm.core?.lfePresent ? 1 : 0), Om.writeBits(6, mm.core?.amode ?? 0), Om.writeBits(14, mm.core ? mm.core.frameSize - 1 : 0), Om.writeBits(1, 0), Om.writeBits(3, 0), Om.writeBits(16, mm.channelLayout), Om.writeBits(1, 0), Om.writeBits(1, 0), Om.writeBits(1, 0), Om.writeBits(5, 0), xm
      }
  },
  43360: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => sm,
      D: () => dm,
      E: () => rm,
      H: () => Tm,
      K: () => Em,
      M: () => Bm,
      Q: () => wm,
      c: () => Ym,
      f: () => Km,
      g: () => gm,
      h: () => om,
      l: () => nm,
      n: () => cm,
      o: () => Om,
      p: () => em,
      r: () => km,
      s: () => tm,
      t: () => Zm,
      w: () => Am,
      z: () => Jm
    });
    var am = Qm(43364),
      Xm = Qm(43329);
    const Om = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      nm = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      gm = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Ym = [...gm, ...nm],
      cm = ["webvtt"],
      Km = [{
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
      ym = [{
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
      em = [{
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
      Fm = [{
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
      bm = ".01.01.01.01.00",
      Vm = ".0.110.01.01.01.0",
      Dm = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      um = ["dtsc", "dtsh", "dtsl", "dtse"],
      Pm = [{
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
      tm = (mm, xm, Qm, am, Om) => {
        if ("avc" === mm) {
          const mm = 100,
            Om = Math.ceil(xm / 16) * Math.ceil(Qm / 16),
            nm = Km.find((mm => Om <= mm.maxMacroblocks && am <= mm.maxBitrate)) ?? (0, Xm.gc)(Km),
            gm = nm ? nm.level : 0;
          return `avc1.${mm.toString(16).padStart(2,"0")}${"00"}${gm.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === mm) {
          const mm = "",
            Om = 1,
            nm = "6",
            gm = xm * Qm,
            Ym = ym.find((mm => gm <= mm.maxPictureSize && am <= mm.maxBitrate)) ?? (0, Xm.gc)(ym),
            cm = "B0";
          return `hev1.${mm}${Om}.${nm}.${Ym.tier}${Ym.level}.${cm}`
        }
        if ("vp8" === mm) return "vp8";
        if ("vp9" === mm) {
          const mm = xm * Qm,
            Om = "08";
          return `vp09.${"00"}.${(em.find((xm=>mm<=xm.maxPictureSize&&am<=xm.maxBitrate))??(0,Xm.gc)(em)).level.toString().padStart(2,"0")}.${Om}`
        }
        if ("av1" === mm) {
          const mm = 0,
            Om = xm * Qm,
            nm = Fm.find((mm => Om <= mm.maxPictureSize && am <= mm.maxBitrate)) ?? (0, Xm.gc)(Fm),
            gm = "08";
          return `av01.${mm}.${nm.level.toString().padStart(2,"0")}${nm.tier}.${gm}`
        }
        if ("prores" === mm) {
          const mm = 2073600,
            Xm = Math.pow(xm * Qm / mm, .95),
            nm = Pm.filter((mm => mm.alpha === Om));
          let gm = nm[0].fourCc,
            Ym = 1 / 0;
          for (const {
              fourCc: xm,
              bitrate: Qm
            }
            of nm) {
            const mm = Math.abs(Qm * Xm - am);
            mm < Ym && (Ym = mm, gm = xm)
          }
          return gm
        }
        throw (0, Xm.J)(mm), new TypeError(`Unhandled codec '${String(mm)}'.`)
      },
      Jm = mm => {
        const xm = mm.split(".");
        return [1, 1, Number(xm[1]), 2, 1, Number(xm[2]), 3, 1, Number(xm[3]), 4, 1, xm[4] ? Number(xm[4]) : 1]
      },
      Am = mm => {
        const xm = mm.split("."),
          Qm = Number(xm[1]),
          am = xm[2],
          Xm = (Qm << 5) + Number(am.slice(0, -1)),
          Om = "H" === am.slice(-1) ? 1 : 0,
          nm = Number(xm[3]);
        return [129, Xm, (Om << 7) + ((8 === nm ? 0 : 1) << 6) + ((12 === nm ? 1 : 0) << 5) + ((xm[4] ? Number(xm[4]) : 0) << 4) + ((xm[5] ? Number(xm[5][0]) : 1) << 3) + ((xm[5] ? Number(xm[5][1]) : 1) << 2) + (xm[5] ? Number(xm[5][2]) : 0), 0]
      },
      Zm = mm => {
        const {
          codec: xm,
          codecDescription: Qm,
          colorSpace: Om,
          avcCodecInfo: nm,
          hevcCodecInfo: gm,
          vp9CodecInfo: Ym,
          av1CodecInfo: cm,
          proresFormat: Km
        } = mm;
        if ("avc" === xm) {
          if ((0, Xm.L)(null !== mm.avcType), nm) {
            const xm = new Uint8Array([nm.avcProfileIndication, nm.profileCompatibility, nm.avcLevelIndication]);
            return `avc${mm.avcType}.${(0,Xm.Q)(xm)}`
          }
          if (!Qm || Qm.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${mm.avcType}.${(0,Xm.Q)(Qm.subarray(1,4))}`
        }
        if ("hevc" === xm) {
          let mm, xm, am, Om, nm, Ym;
          if (gm) mm = gm.generalProfileSpace, xm = gm.generalProfileIdc, am = (0, Xm.Mc)(gm.generalProfileCompatibilityFlags), Om = gm.generalTierFlag, nm = gm.generalLevelIdc, Ym = [...gm.generalConstraintIndicatorFlags];
          else {
            if (!Qm || Qm.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const gm = (0, Xm.vd)(Qm),
              cm = gm.getUint8(1);
            mm = cm >> 6 & 3, xm = 31 & cm, am = (0, Xm.Mc)(gm.getUint32(2)), Om = cm >> 5 & 1, nm = gm.getUint8(12), Ym = [];
            for (let mm = 0; mm < 6; mm++) Ym.push(gm.getUint8(6 + mm))
          }
          let cm = "hev1.";
          for (cm += ["", "A", "B", "C"][mm] + xm, cm += ".", cm += am.toString(16).toUpperCase(), cm += ".", cm += 0 === Om ? "L" : "H", cm += nm; Ym.length > 0 && 0 === Ym[Ym.length - 1];) Ym.pop();
          return Ym.length > 0 && (cm += ".", cm += Ym.map((mm => mm.toString(16).toUpperCase())).join(".")), cm
        }
        if ("vp8" === xm) return "vp8";
        if ("vp9" === xm) {
          if (!Ym) {
            const xm = mm.width * mm.height;
            let Qm = (0, Xm.gc)(em).level;
            for (const mm of em)
              if (xm <= mm.maxPictureSize) {
                Qm = mm.level;
                break
              } return `vp09.00.${Qm.toString().padStart(2,"0")}.08`
          }
          let xm = `vp09.${Ym.profile.toString().padStart(2,"0")}.${Ym.level.toString().padStart(2,"0")}.${Ym.bitDepth.toString().padStart(2,"0")}.${Ym.chromaSubsampling.toString().padStart(2,"0")}`;
          return xm += `.${Ym.colourPrimaries.toString().padStart(2,"0")}.${Ym.transferCharacteristics.toString().padStart(2,"0")}.${Ym.matrixCoefficients.toString().padStart(2,"0")}.${Ym.videoFullRangeFlag.toString().padStart(2,"0")}`, xm.endsWith(bm) && (xm = xm.slice(0, -15)), xm
        }
        if ("av1" === xm) {
          if (!cm) {
            const xm = mm.width * mm.height;
            let Qm = (0, Xm.gc)(em).level;
            for (const mm of em)
              if (xm <= mm.maxPictureSize) {
                Qm = mm.level;
                break
              } return `av01.0.${Qm.toString().padStart(2,"0")}M.08`
          }
          const xm = cm.profile,
            Qm = cm.level.toString().padStart(2, "0"),
            nm = cm.tier ? "H" : "M",
            gm = cm.bitDepth.toString().padStart(2, "0"),
            Ym = cm.monochrome ? "1" : "0",
            Km = 100 * cm.chromaSubsamplingX + 10 * cm.chromaSubsamplingY + 1 * (cm.chromaSubsamplingX && cm.chromaSubsamplingY ? cm.chromaSamplePosition : 0);
          let ym, Fm, bm, Dm;
          (0, am.r)(cm) ? (ym = cm.colourPrimaries, Fm = cm.transferCharacteristics, bm = cm.matrixCoefficients, Dm = cm.videoFullRangeFlag) : (ym = Om?.primaries ? Xm.e[Om.primaries] : 1, Fm = Om?.transfer ? Xm.z[Om.transfer] : 1, bm = Om?.matrix ? Xm.p[Om.matrix] : 1, Dm = Om?.fullRange ? 1 : 0);
          let um = `av01.${xm}.${Qm}${nm}.${gm}`;
          return um += `.${Ym}.${Km.toString().padStart(3,"0")}`, um += `.${ym.toString().padStart(2,"0")}`, um += `.${Fm.toString().padStart(2,"0")}`, um += `.${bm.toString().padStart(2,"0")}`, um += `.${Dm}`, um.endsWith(Vm) && (um = um.slice(0, -17)), um
        }
        if ("prores" === xm) return Km ?? "apch";
        throw null !== xm && (0, Xm.J)(xm), new TypeError(`Unhandled codec '${xm}'.`)
      },
      km = (mm, xm, Qm) => {
        if ("aac" === mm) return xm >= 2 && Qm <= 24e3 ? "mp4a.40.29" : Qm <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === mm) return "mp3";
        if ("opus" === mm) return "opus";
        if ("vorbis" === mm) return "vorbis";
        if ("flac" === mm) return "flac";
        if ("ac3" === mm) return "ac-3";
        if ("eac3" === mm) return "ec-3";
        if ("dts" === mm) return "dtsc";
        if (nm.includes(mm)) return mm;
        throw new TypeError(`Unhandled codec '${mm}'.`)
      },
      om = 48e3,
      Sm = /^pcm-([usf])(\d+)(be)?$/,
      Tm = mm => {
        if ((0, Xm.L)(nm.includes(mm)), "ulaw" === mm) return {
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
        const xm = Sm.exec(mm);
        let Qm;
        (0, Xm.L)(xm), Qm = "u" === xm[1] ? "unsigned" : "s" === xm[1] ? "signed" : "float";
        return {
          dataType: Qm,
          sampleSize: Number(xm[2]) / 8,
          littleEndian: "be" !== xm[3],
          silentValue: "pcm-u8" === mm ? 128 : 0
        }
      },
      rm = mm => mm.startsWith("avc1") || mm.startsWith("avc3") ? "avc" : mm.startsWith("hev1") || mm.startsWith("hvc1") ? "hevc" : "vp8" === mm ? "vp8" : mm.startsWith("vp09") ? "vp9" : mm.startsWith("av01") ? "av1" : Dm.includes(mm) ? "prores" : "mp3" === mm || "mp4a.69" === mm || "mp4a.6B" === mm || "mp4a.6b" === mm || "mp4a.40.34" === mm ? "mp3" : mm.startsWith("mp4a.40.") || "mp4a.67" === mm ? "aac" : "opus" === mm || "Opus" === mm ? "opus" : "vorbis" === mm ? "vorbis" : "flac" === mm ? "flac" : "ac-3" === mm || "ac3" === mm ? "ac3" : "ec-3" === mm || "eac3" === mm ? "eac3" : um.includes(mm) ? "dts" : "ulaw" === mm ? "ulaw" : "alaw" === mm ? "alaw" : Sm.test(mm) ? mm : "webvtt" === mm ? "webvtt" : null,
      dm = mm => "avc" === mm ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === mm ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      sm = mm => "aac" === mm ? {
        aac: {
          format: "aac"
        }
      } : "opus" === mm ? {
        opus: {
          format: "opus"
        }
      } : {},
      Gm = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Dm],
      fm = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      hm = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Um = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Nm = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      wm = (mm, xm) => {
        if (!mm) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof mm) throw new TypeError("Video chunk metadata must be an object.");
        if (!mm.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof mm.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof mm.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Gm.some((xm => mm.decoderConfig.codec.startsWith(xm)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(mm.decoderConfig.codedWidth) || mm.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(mm.decoderConfig.codedHeight) || mm.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== mm.decoderConfig.displayAspectWidth && (!Number.isInteger(mm.decoderConfig.displayAspectWidth) || mm.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== mm.decoderConfig.displayAspectHeight && (!Number.isInteger(mm.decoderConfig.displayAspectHeight) || mm.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== mm.decoderConfig.displayAspectWidth !== (void 0 !== mm.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== mm.decoderConfig.description && !(0, Xm.vb)(mm.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== mm.decoderConfig.colorSpace) {
          const {
            colorSpace: xm
          } = mm.decoderConfig;
          if ("object" !== typeof xm) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Qm = Object.keys(Xm.e);
          if (null != xm.primaries && !Qm.includes(xm.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Qm.join(", ")}.`);
          const am = Object.keys(Xm.z);
          if (null != xm.transfer && !am.includes(xm.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${am.join(", ")}.`);
          const Om = Object.keys(Xm.p);
          if (null != xm.matrix && !Om.includes(xm.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Om.join(", ")}.`);
          if (null != xm.fullRange && "boolean" !== typeof xm.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (mm.decoderConfig.codec.startsWith("avc1") || mm.decoderConfig.codec.startsWith("avc3")) {
          if (!fm.test(mm.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (mm.decoderConfig.codec.startsWith("hev1") || mm.decoderConfig.codec.startsWith("hvc1")) {
          if (!hm.test(mm.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (mm.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== mm.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (mm.decoderConfig.codec.startsWith("vp09")) {
          if (!Um.test(mm.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (mm.decoderConfig.codec.startsWith("av01")) {
          if (!Nm.test(mm.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Dm.some((xm => mm.decoderConfig.codec.startsWith(xm))) && !Dm.some((xm => mm.decoderConfig.codec === xm))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Dm.join(", ")}.`);
        if (null !== xm && rm(mm.decoderConfig.codec) !== xm) throw new TypeError(`Video chunk metadata decoder configuration codec string '${mm.decoderConfig.codec}' does not fit to the track codec '${xm}'.`)
      },
      Im = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Em = (mm, xm) => {
        if (!mm) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof mm) throw new TypeError("Audio chunk metadata must be an object.");
        if (!mm.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof mm.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof mm.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Im.some((xm => mm.decoderConfig.codec.startsWith(xm)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(mm.decoderConfig.sampleRate) || mm.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(mm.decoderConfig.numberOfChannels) || mm.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== mm.decoderConfig.description && !(0, Xm.vb)(mm.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const xm = 42;
          if (!mm.decoderConfig.description || mm.decoderConfig.description.byteLength < xm) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (mm.decoderConfig.codec.startsWith("ac-3") || mm.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (mm.decoderConfig.codec.startsWith("ec-3") || mm.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== mm.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (mm.decoderConfig.codec.startsWith("dts")) {
          if (!um.includes(mm.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${um.join(", ")}.`)
        } else if ((mm.decoderConfig.codec.startsWith("pcm") || mm.decoderConfig.codec.startsWith("ulaw") || mm.decoderConfig.codec.startsWith("alaw")) && !nm.includes(mm.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${nm.join(", ")}).`);
        if (null !== xm && rm(mm.decoderConfig.codec) !== xm) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${mm.decoderConfig.codec}' does not fit to the track codec '${xm}'.`)
      },
      Bm = mm => {
        if (!mm) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof mm) throw new TypeError("Subtitle metadata must be an object.");
        if (!mm.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof mm.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof mm.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43403: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      c: () => ym,
      e: () => um,
      h: () => Ym,
      j: () => Pm,
      l: () => cm,
      n: () => nm
    });
    var am = Qm(43360),
      Xm = Qm(43329),
      Om = Qm(43408);
    new Map, new Map;
    const nm = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("Encoding config must be an object.");
        if (!am.o.includes(mm.codec)) throw new TypeError(`Invalid video codec '${mm.codec}'. Must be one of: ${am.o.join(", ")}.`);
        const xm = mm.bitrate;
        if (void 0 === mm.quality && void 0 === xm) throw new TypeError("config.quality must be provided.");
        if (void 0 !== mm.quality && void 0 !== xm) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== mm.quality && !(mm.quality instanceof em)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== xm && !(xm instanceof em) && (!Number.isInteger(xm) || xm <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== mm.transform.crop && (0, Om.o)(mm.transform.crop, "config.transform."), void 0 !== mm.transform.process && "function" !== typeof mm.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== mm.transform.frameRate && (!Number.isFinite(mm.transform.frameRate) || mm.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== mm.transform.force && "boolean" !== typeof mm.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== mm.onEncodedPacket && "function" !== typeof mm.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== mm.onEncoderConfig && "function" !== typeof mm.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== mm.onEncodedSample && "function" !== typeof mm.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        gm(mm.codec, mm)
      },
      gm = (mm, xm) => {
        if (!xm || "object" !== typeof xm) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== xm.alpha && !["discard", "keep"].includes(xm.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Qm = xm.bitrateMode;
        if (void 0 !== Qm && !["constant", "variable"].includes(Qm)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== xm.latencyMode && !["quality", "realtime"].includes(xm.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== xm.fullCodecString && "string" !== typeof xm.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== xm.fullCodecString && (0, am.E)(xm.fullCodecString) !== mm) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${mm}).`);
        if (void 0 !== xm.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(xm.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== xm.scalabilityMode && "string" !== typeof xm.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== xm.contentHint && "string" !== typeof xm.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Ym = mm => {
        const xm = mm.bitrateMode,
          Qm = mm.quality._toVideoRateControl(mm.codec, mm.width, mm.height, xm),
          Om = (xm, Qm, Xm) => ({
            codec: mm.fullCodecString ?? (0, am.s)(mm.codec, mm.width, mm.height, Xm, "keep" === mm.alpha),
            width: mm.width,
            height: mm.height,
            displayWidth: mm.squarePixelWidth,
            displayHeight: mm.squarePixelHeight,
            bitrate: xm,
            bitrateMode: Qm,
            alpha: mm.alpha ?? "discard",
            framerate: mm.framerate,
            latencyMode: mm.latencyMode,
            hardwareAcceleration: mm.hardwareAcceleration,
            scalabilityMode: mm.scalabilityMode,
            contentHint: mm.contentHint,
            ...(0, am.D)(mm.codec)
          }),
          nm = [];
        return null !== Qm.quantizer && nm.push({
          config: Om(void 0, "quantizer", Qm.bitrate),
          quantizer: Qm.quantizer
        }), "quantizer" !== Qm.bitrateMode && nm.push({
          config: Om(Qm.bitrate, Qm.bitrateMode, Qm.bitrate),
          quantizer: null
        }), (0, Xm.L)(nm.length > 0), nm
      },
      cm = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("Encoding config must be an object.");
        if (!am.c.includes(mm.codec)) throw new TypeError(`Invalid audio codec '${mm.codec}'. Must be one of: ${am.c.join(", ")}.`);
        const xm = mm.bitrate;
        if (void 0 === mm.quality && void 0 === xm && !am.l.includes(mm.codec) && "flac" !== mm.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== mm.quality && void 0 !== xm) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== mm.quality && !(mm.quality instanceof em)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== xm && !(xm instanceof em) && (!Number.isInteger(xm) || xm <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        Km(mm.codec, mm)
      },
      Km = (mm, xm) => {
        if (!xm || "object" !== typeof xm) throw new TypeError("Encoding options must be an object.");
        const Qm = xm.bitrateMode;
        if (void 0 !== Qm && !["constant", "variable"].includes(Qm)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== xm.fullCodecString && "string" !== typeof xm.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== xm.fullCodecString && (0, am.E)(xm.fullCodecString) !== mm) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${mm}).`)
      },
      ym = mm => {
        const xm = mm.bitrateMode;
        return {
          codec: mm.fullCodecString ?? (0, am.r)(mm.codec, mm.numberOfChannels, mm.sampleRate),
          numberOfChannels: mm.numberOfChannels,
          sampleRate: mm.sampleRate,
          bitrate: mm.quality?._toAudioBitrate(mm.codec),
          bitrateMode: mm.quality?._bitrateMode ?? xm,
          ...(0, am.B)(mm.codec)
        }
      };
    class em {
      constructor(mm) {
        if ("number" !== typeof mm && "string" !== typeof mm || (mm = {
            quality: mm
          }), !mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.bitrateMode && !["constant", "variable"].includes(mm.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in mm) {
          if ("string" === typeof mm.quality ? !(mm.quality in Fm) : "number" !== typeof mm.quality || Number.isNaN(mm.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== mm.preferBitrate && "boolean" !== typeof mm.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in mm || "quantizer" in mm) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof mm.quality ? Fm[mm.quality] : mm.quality, this._preferBitrate = mm.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== mm.bitrate && (!Number.isInteger(mm.bitrate) || mm.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== mm.quantizer && (!Number.isInteger(mm.quantizer) || mm.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === mm.bitrate && void 0 === mm.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in mm) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = mm.bitrate, this._quantizer = mm.quantizer
        }
        this._bitrateMode = mm.bitrateMode
      }
      _toVideoRateControl(mm, xm, Qm, am) {
        const Om = bm[mm];
        let nm, gm = null,
          Ym = this._bitrateMode ?? am ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Om)
            if (this._quantizer < Om.min || this._quantizer > Om.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${mm}'; must be between ${Om.min} and ${Om.max}.`)
            } else gm = this._quantizer, void 0 === this._bitrate && (Ym = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${mm}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Om && !this._preferBitrate && ((0, Xm.L)(void 0 !== this._quality), gm = (0, Xm.V)(Math.round((0, Xm.ic)(Om.worst, Om.best, this._quality)), Om.min, Om.max));
        if (void 0 !== this._bitrate) nm = this._bitrate;
        else {
          let am = this._quality;
          void 0 === am && ((0, Xm.L)(null !== gm && Om), am = (0, Xm.V)((gm - Om.worst) / (Om.best - Om.worst), 0, 1)), nm = Dm(mm, xm, Qm, Vm(am))
        }
        return {
          quantizer: gm,
          bitrate: nm,
          bitrateMode: Ym
        }
      }
      _toVideoBitrate(mm, xm, Qm) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Xm.L)(void 0 !== this._quality), Dm(mm, xm, Qm, Vm(this._quality)))
      }
      _toAudioBitrate(mm) {
        if (am.l.includes(mm) || "flac" === mm) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const xm = Vm(this._quality),
          Qm = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [mm];
        if (!Qm) throw new Error(`Unhandled codec: ${mm}`);
        let Xm = Qm * xm;
        if ("aac" === mm) {
          Xm = [96e3, 128e3, 16e4, 192e3].reduce(((mm, xm) => Math.abs(xm - Xm) < Math.abs(mm - Xm) ? xm : mm))
        } else if ("opus" === mm || "vorbis" === mm) Xm = Math.max(6e3, Xm);
        else if ("mp3" === mm) {
          Xm = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((mm, xm) => Math.abs(xm - Xm) < Math.abs(mm - Xm) ? xm : mm))
        }
        return 1e3 * Math.round(Xm / 1e3)
      }
    }
    const Fm = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      bm = {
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
      Vm = mm => .3 * Math.exp(2.5538 * mm),
      Dm = (mm, xm, Qm, am) => {
        const Xm = xm * Qm,
          Om = 3e6,
          nm = Om * Math.pow(Xm / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [mm] * am;
        return 1e3 * Math.ceil(nm / 1e3)
      },
      um = (mm, xm) => "avc" === mm ? {
        avc: {
          quantizer: xm
        }
      } : "hevc" === mm ? {
        hevc: {
          quantizer: xm
        }
      } : "vp9" === mm ? {
        vp9: {
          quantizer: xm
        }
      } : "av1" === mm ? {
        av1: {
          quantizer: xm
        }
      } : void(0, Xm.L)(!1),
      Pm = (mm, xm) => void 0 !== mm ? mm : void 0 !== xm ? xm instanceof em ? xm : new em({
        bitrate: xm
      }) : void 0
  },
  43372: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am, Xm = Qm(43329);
    ! function(mm) {
      mm[mm.Silent = 0] = "Silent", mm[mm.Errors = 1] = "Errors", mm[mm.Warnings = 2] = "Warnings", mm[mm.Info = 3] = "Info"
    }(am || (am = {}));
    class Om {
      constructor() {}
      static get level() {
        return Om._level
      }
      static set level(mm) {
        if (mm !== am.Silent && mm !== am.Errors && mm !== am.Warnings && mm !== am.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Om._level = mm
      }
      static get _emitter() {
        return Om._emitterInstance ??= new Xm.h
      }
      static on(mm, xm, Qm) {
        return Om._emitter.on(mm, xm, Qm)
      }
      static _error() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        Om._emitter._emit("error", xm), Om._level >= am.Errors && console.error(...xm)
      }
      static _warn() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        Om._emitter._emit("warn", xm), Om._level >= am.Warnings && console.warn(...xm)
      }
      static _info() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        Om._emitter._emit("info", xm), Om._level >= am.Info && console.info(...xm)
      }
    }
    Om._level = am.Info, Om._emitterInstance = null
  },
  43417: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      g: () => Km,
      k: () => Ym,
      m: () => ym,
      o: () => nm
    });
    Qm(43347);
    var am = Qm(43360);
    Qm(43329), Qm(43387);
    var Xm = Qm(43401);
    Qm(43408), Qm(43403);
    Qm(43364), Qm(43372), "function" === typeof SuppressedError && SuppressedError;
    class Om {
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
    class nm extends Om {
      constructor(mm) {
        if (super(), !am.o.includes(mm)) throw new TypeError(`Invalid video codec '${mm}'. Must be one of: ${am.o.join(", ")}.`);
        this._codec = mm
      }
    }
    const gm = (mm, xm) => {
      if (mm.metadata.hasOnlyKeyPackets && "key" !== xm.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Ym extends nm {
      constructor(mm) {
        super(mm)
      }
      add(mm, xm) {
        if (!(mm instanceof Xm.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (mm.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== xm && (!xm || "object" !== typeof xm)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), gm(this._connectedTrack, mm), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, mm, xm)
      }
    }
    class cm extends Om {
      constructor(mm) {
        if (super(), !am.c.includes(mm)) throw new TypeError(`Invalid audio codec '${mm}'. Must be one of: ${am.c.join(", ")}.`);
        this._codec = mm
      }
    }
    class Km extends cm {
      constructor(mm) {
        super(mm)
      }
      add(mm, xm) {
        if (!(mm instanceof Xm.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (mm.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== xm && (!xm || "object" !== typeof xm)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, mm, xm)
      }
    }
    class ym extends Om {
      constructor(mm) {
        if (super(), !am.n.includes(mm)) throw new TypeError(`Invalid subtitle codec '${mm}'. Must be one of: ${am.n.join(", ")}.`);
        this._codec = mm
      }
    }
  },
  43333: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      g: () => Ym,
      h: () => Xm,
      i: () => gm,
      k: () => nm,
      o: () => cm
    });
    var am = Qm(43329);
    class Xm {
      constructor(mm, xm) {
        if (this.data = mm, this.mimeType = xm, !(mm instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof xm) throw new TypeError("mimeType must be a string.")
      }
    }
    class Om {
      constructor(mm, xm, Qm, am) {
        if (this.data = mm, this.mimeType = xm, this.name = Qm, this.description = am, !(mm instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== xm && "string" !== typeof xm) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Qm && "string" !== typeof Qm) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== am && "string" !== typeof am) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const nm = mm => {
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
          for (const xm of mm.images) {
            if (!xm || "object" !== typeof xm) throw new TypeError("Each image in tags.images must be an object.");
            if (!(xm.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof xm.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(xm.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== mm.comment && "string" !== typeof mm.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== mm.raw) {
          if (!mm.raw || "object" !== typeof mm.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const xm of Object.values(mm.raw))
            if (null !== xm && "string" !== typeof xm && (!Array.isArray(xm) || !xm.every((mm => "string" === typeof mm))) && !(xm instanceof Uint8Array) && !(xm instanceof Xm) && !(xm instanceof Om) && !(0, am.Rb)(xm)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      gm = mm => void 0 === mm.title && void 0 === mm.description && void 0 === mm.artist && void 0 === mm.album && void 0 === mm.albumArtist && void 0 === mm.trackNumber && void 0 === mm.tracksTotal && void 0 === mm.discNumber && void 0 === mm.discsTotal && void 0 === mm.genre && void 0 === mm.beatsPerMinute && void 0 === mm.date && void 0 === mm.lyrics && (!mm.images || 0 === mm.images.length) && void 0 === mm.comment && (void 0 === mm.raw || 0 === Object.keys(mm.raw).length),
      Ym = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      cm = mm => {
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
  43329: (mm, xm, Qm) => {
    function am(mm) {
      if (!mm) throw new Error("Assertion failed.")
    }
    Qm.d(xm, {
      $: () => ux,
      $c: () => Ix,
      A: () => Sm,
      B: () => Cm,
      Bc: () => Qx,
      Bd: () => Ax,
      Cb: () => bx,
      D: () => Tx,
      Eb: () => Kx,
      Ec: () => Bm,
      Fd: () => dx,
      H: () => Sx,
      Hc: () => tm,
      Ib: () => Xx,
      J: () => lm,
      Jc: () => Jm,
      Jd: () => Bx,
      L: () => am,
      Lb: () => dm,
      Ld: () => Am,
      M: () => Em,
      Mb: () => Pm,
      Mc: () => Im,
      O: () => Jx,
      Pb: () => kx,
      Q: () => wm,
      Qc: () => ym,
      R: () => Ym,
      Rb: () => Mx,
      Tc: () => Hm,
      V: () => qm,
      Vb: () => Dx,
      Wc: () => Rm,
      Y: () => Ex,
      Zb: () => um,
      Zc: () => Fm,
      ac: () => vx,
      b: () => Nm,
      bc: () => ox,
      bd: () => Wm,
      cb: () => hm,
      db: () => Vm,
      e: () => sm,
      ed: () => jm,
      fc: () => Px,
      g: () => gx,
      gb: () => nx,
      gc: () => Dm,
      gd: () => im,
      h: () => lx,
      ib: () => cm,
      ic: () => zm,
      kc: () => Fx,
      kd: () => rx,
      l: () => gm,
      mb: () => pm,
      nb: () => mx,
      nc: () => Lm,
      od: () => Tm,
      p: () => fm,
      pd: () => rm,
      rb: () => Mm,
      rc: () => bm,
      t: () => Om,
      tb: () => xx,
      td: () => px,
      ub: () => tx,
      uc: () => nm,
      v: () => Ox,
      vb: () => Um,
      vd: () => km,
      yb: () => ex,
      yc: () => Zx,
      yd: () => Zm,
      z: () => Gm
    });
    const Xm = Math.PI / 180,
      Om = 180 / Math.PI,
      nm = mm => {
        const xm = (mm % 360 + 360) % 360;
        if (0 === xm || 90 === xm || 180 === xm || 270 === xm) return xm;
        throw new Error(`Invalid rotation ${mm}.`)
      },
      gm = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Ym = (mm, xm, Qm) => {
        const [am, Xm, , Om, nm] = mm, gm = Math.abs(am) * xm + Math.abs(Om) * Qm, Ym = Math.abs(Xm) * xm + Math.abs(nm) * Qm;
        return bm(bm(em(-xm / 2, -Qm / 2), mm), em(gm / 2, Ym / 2))
      },
      cm = mm => {
        const [xm, Qm] = mm, am = Math.atan2(Qm, Km(mm) ? -xm : xm);
        return nm(Rm(am * Om, 90))
      },
      Km = mm => {
        const [xm, Qm, , am, Xm] = mm;
        return xm * Xm - Qm * am < 0
      },
      ym = mm => {
        const xm = mm * Xm,
          Qm = Math.round(Math.cos(xm)),
          am = Math.round(Math.sin(xm));
        return [Qm, am, 0, -am, Qm, 0, 0, 0, 1]
      },
      em = (mm, xm) => [1, 0, 0, 0, 1, 0, mm, xm, 1],
      Fm = (mm, xm) => [mm, 0, 0, 0, xm, 0, 0, 0, 1],
      bm = (mm, xm) => {
        const Qm = new Array(9);
        for (let am = 0; am < 3; am++)
          for (let Xm = 0; Xm < 3; Xm++) Qm[3 * am + Xm] = mm[3 * am] * xm[Xm] + mm[3 * am + 1] * xm[3 + Xm] + mm[3 * am + 2] * xm[6 + Xm];
        return Qm
      },
      Vm = (mm, xm, Qm, am) => ({
        rotation: nm(mm + (xm ? -Qm : Qm)),
        flip: xm !== am
      }),
      Dm = mm => mm && mm[mm.length - 1],
      um = mm => mm >= 0 && mm < 2 ** 32,
      Pm = mm => mm >= -(2 ** 31) && mm < 2 ** 31,
      tm = mm => {
        let xm = 0;
        for (; 0 === mm.readBits(1) && xm < 32;) xm++;
        if (xm >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << xm) - 1 + mm.readBits(xm)
      },
      Jm = mm => {
        const xm = tm(mm);
        return 0 === (1 & xm) ? -(xm >> 1) : xm + 1 >> 1
      },
      Am = (mm, xm, Qm, am) => {
        for (let Xm = xm; Xm < Qm; Xm++) {
          const xm = Math.floor(Xm / 8);
          let Om = mm[xm];
          const nm = 7 - (7 & Xm);
          Om &= ~(1 << nm), Om |= (am & 1 << Qm - Xm - 1) >> Qm - Xm - 1 << nm, mm[xm] = Om
        }
      },
      Zm = mm => mm.constructor === Uint8Array ? mm : ArrayBuffer.isView(mm) ? new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength) : new Uint8Array(mm),
      km = mm => mm.constructor === DataView ? mm : ArrayBuffer.isView(mm) ? new DataView(mm.buffer, mm.byteOffset, mm.byteLength) : new DataView(mm),
      om = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const xm = new Uint8Array(3 * mm.length);
          let Qm = 0;
          for (let am = 0; am < mm.length; am++) {
            let Xm = mm.charCodeAt(am);
            if (Xm < 128) xm[Qm++] = Xm;
            else if (Xm < 2048) xm[Qm++] = 192 | Xm >> 6, xm[Qm++] = 128 | 63 & Xm;
            else if (Xm < 55296 || Xm > 57343) xm[Qm++] = 224 | Xm >> 12, xm[Qm++] = 128 | Xm >> 6 & 63, xm[Qm++] = 128 | 63 & Xm;
            else {
              const Om = am + 1 < mm.length ? mm.charCodeAt(am + 1) : 0;
              Xm < 56320 && Om >= 56320 && Om <= 57343 ? (Xm = 65536 + (Xm - 55296 << 10) + (Om - 56320), am++, xm[Qm++] = 240 | Xm >> 18, xm[Qm++] = 128 | Xm >> 12 & 63, xm[Qm++] = 128 | Xm >> 6 & 63, xm[Qm++] = 128 | 63 & Xm) : (xm[Qm++] = 239, xm[Qm++] = 191, xm[Qm++] = 189)
            }
          }
          return xm.slice(0, Qm)
        }
      },
      Sm = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const xm = mm.trim().toLowerCase();
          if ("utf-8" === xm || "utf8" === xm || "unicode-1-1-utf-8" === xm) this.encoding = "utf-8";
          else if ("utf-16le" === xm || "utf-16" === xm) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== xm) throw new RangeError(`The encoding label provided ('${mm}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(mm) {
          const xm = mm ? Zm(mm) : new Uint8Array(0),
            Qm = [];
          if ("utf-8" === this.encoding) {
            let mm = xm.length >= 3 && 239 === xm[0] && 187 === xm[1] && 191 === xm[2] ? 3 : 0;
            for (; mm < xm.length;) {
              const am = xm[mm];
              if (am < 128) {
                Qm.push(am), mm++;
                continue
              }
              let Xm, Om;
              if (am >= 194 && am < 224) Xm = 1, Om = 31 & am;
              else if (am >= 224 && am < 240) Xm = 2, Om = 15 & am;
              else {
                if (!(am >= 240 && am < 245)) {
                  Qm.push(65533), mm++;
                  continue
                }
                Xm = 3, Om = 7 & am
              }
              let nm = 224 === am ? 160 : 240 === am ? 144 : 128,
                gm = 237 === am ? 159 : 244 === am ? 143 : 191,
                Ym = 1;
              for (; Ym <= Xm; Ym++) {
                const Qm = mm + Ym < xm.length ? xm[mm + Ym] : 0;
                if (Qm < nm || Qm > gm) break;
                Om = Om << 6 | 63 & Qm, nm = 128, gm = 191
              }
              mm += Ym, Ym <= Xm ? Qm.push(65533) : Om >= 65536 ? (Om -= 65536, Qm.push(55296 | Om >> 10, 56320 | 1023 & Om)) : Qm.push(Om)
            }
          } else {
            const mm = "utf-16le" === this.encoding,
              am = mm ? 255 : 254,
              Xm = mm ? 254 : 255;
            let Om = xm.length >= 2 && xm[0] === am && xm[1] === Xm ? 2 : 0;
            for (; Om + 1 < xm.length;) {
              const am = mm ? xm[Om] | xm[Om + 1] << 8 : xm[Om] << 8 | xm[Om + 1];
              if (Om += 2, am >= 55296 && am <= 56319) {
                const Xm = Om + 1 < xm.length ? mm ? xm[Om] | xm[Om + 1] << 8 : xm[Om] << 8 | xm[Om + 1] : -1;
                Xm >= 56320 && Xm <= 57343 ? (Qm.push(am, Xm), Om += 2) : Qm.push(65533)
              } else am >= 56320 && am <= 57343 ? Qm.push(65533) : Qm.push(am)
            }
            Om < xm.length && Qm.push(65533)
          }
          let am = "";
          for (let Xm = 0; Xm < Qm.length; Xm += 8192) am += String.fromCharCode(...Qm.slice(Xm, Xm + 8192));
          return am
        }
      },
      Tm = new Sm,
      rm = new om,
      dm = mm => {
        for (let xm = 0; xm < mm.length; xm++) {
          if (mm.charCodeAt(xm) > 255) return !1
        }
        return !0
      },
      sm = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Gm = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      fm = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      hm = mm => !mm || null == mm.primaries && null == mm.transfer && null == mm.matrix && null == mm.fullRange,
      Um = mm => mm instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && mm instanceof SharedArrayBuffer || ArrayBuffer.isView(mm);
    class Nm {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let mm;
        const xm = new Promise((xm => {
            let Qm = !1;
            mm = () => {
              Qm || (xm(), this.pending--, Qm = !0)
            }
          })),
          Qm = this.currentPromise;
        return this.currentPromise = xm, this.pending++, await Qm, mm
      }
    }
    const wm = mm => [...mm].map((mm => mm.toString(16).padStart(2, "0"))).join(""),
      Im = mm => (mm = (mm = (mm = (mm = (mm = mm >> 1 & 1431655765 | (1431655765 & mm) << 1) >> 2 & 858993459 | (858993459 & mm) << 2) >> 4 & 252645135 | (252645135 & mm) << 4) >> 8 & 16711935 | (16711935 & mm) << 8) >> 16 & 65535 | (65535 & mm) << 16) >>> 0,
      Em = (mm, xm, Qm) => {
        let am = 0,
          Xm = mm.length - 1,
          Om = -1;
        for (; am <= Xm;) {
          const nm = am + (Xm - am + 1) / 2 | 0;
          Qm(mm[nm]) <= xm ? (Om = nm, am = nm + 1) : Xm = nm - 1
        }
        return Om
      },
      Bm = () => {
        let mm, xm;
        return {
          promise: new Promise(((Qm, am) => {
            mm = Qm, xm = am
          })),
          resolve: mm,
          reject: xm
        }
      },
      pm = (mm, xm) => {
        for (let Qm = mm.length - 1; Qm >= 0; Qm--)
          if (xm(mm[Qm])) return Qm;
        return -1
      },
      lm = mm => {
        throw new Error(`Unexpected value: ${mm}`)
      },
      Mm = (mm, xm, Qm) => {
        const am = mm.getUint8(xm),
          Xm = mm.getUint8(xm + 1),
          Om = mm.getUint8(xm + 2);
        return Qm ? am | Xm << 8 | Om << 16 : am << 16 | Xm << 8 | Om
      },
      im = (mm, xm, Qm, am) => {
        Qm >>>= 0, Qm &= 16777215, am ? (mm.setUint8(xm, 255 & Qm), mm.setUint8(xm + 1, Qm >>> 8 & 255), mm.setUint8(xm + 2, Qm >>> 16 & 255)) : (mm.setUint8(xm, Qm >>> 16 & 255), mm.setUint8(xm + 1, Qm >>> 8 & 255), mm.setUint8(xm + 2, 255 & Qm))
      },
      Wm = (mm, xm, Qm, am) => {
        (Qm = qm(Qm, -8388608, 8388607)) < 0 && (Qm = Qm + 16777216 & 16777215), im(mm, xm, Qm, am)
      },
      jm = (mm, xm, Qm, am) => {
        am ? (mm.setUint32(xm + 0, Qm, !0), mm.setInt32(xm + 4, Math.floor(Qm / 2 ** 32), !0)) : (mm.setInt32(xm + 0, Math.floor(Qm / 2 ** 32), !0), mm.setUint32(xm + 4, Qm, !0))
      },
      qm = (mm, xm, Qm) => Math.max(xm, Math.min(Qm, mm)),
      zm = (mm, xm, Qm) => mm + (xm - mm) * Qm,
      Lm = (mm, xm) => mm - Math.floor(mm / xm) * xm,
      Cm = "und",
      Rm = (mm, xm) => Math.round(mm / xm) * xm,
      Hm = (mm, xm) => Math.round(mm * xm) / xm,
      mx = (mm, xm) => Math.floor(mm * xm) / xm,
      xx = mm => {
        let xm = 0;
        for (; mm;) xm++, mm >>= 1;
        return xm
      },
      Qx = mm => {
        let xm = 0;
        for (; 0 !== mm;) mm &= mm - 1, xm++;
        return xm
      },
      ax = /^[a-z]{3}$/,
      Xx = mm => ax.test(mm),
      Ox = 1e6 * (1 + Number.EPSILON),
      nx = (mm, xm) => {
        const Qm = mm < 0 ? -1 : 1;
        let am = 0,
          Xm = 1,
          Om = 1,
          nm = 0,
          gm = mm = Math.abs(mm);
        for (;;) {
          const mm = Math.floor(gm),
            Ym = mm * Om + am,
            cm = mm * nm + Xm;
          if (cm > xm) return {
            num: Qm * Om,
            den: nm
          };
          if (am = Om, Xm = nm, Om = Ym, nm = cm, gm = 1 / (gm - mm), !isFinite(gm)) break
        }
        return {
          num: Qm * Om,
          den: nm
        }
      };
    class gx {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(mm) {
        return this.currentPromise = this.currentPromise.then(mm)
      }
    }
    let Yx = null;
    const vx = () => null !== Yx ? Yx : Yx = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let cx = null;
    const Kx = () => null !== cx ? cx : cx = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let yx = null;
    const ex = () => null !== yx ? yx : yx = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Fx = mm => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${mm} is not available in this environment.` : `${mm} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      bx = mm => mm instanceof DOMException && "QuotaExceededError" === mm.name && /reclaimed/i.test(mm.message),
      Vx = (async () => {})().constructor,
      Dx = mm => mm instanceof Vx || mm instanceof Promise || "function" === typeof mm?.then,
      ux = (mm, xm) => -1 !== mm ? mm : xm,
      Px = function*(mm) {
        for (const xm in mm) {
          const Qm = mm[xm];
          void 0 !== Qm && (yield {
            key: xm,
            value: Qm
          })
        }
      },
      tx = mm => {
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
      Jx = mm => {
        let xm = "";
        for (let Qm = 0; Qm < mm.length; Qm++) xm += String.fromCharCode(mm[Qm]);
        return btoa(xm)
      },
      Ax = (mm, xm) => {
        if (mm.length !== xm.length) return !1;
        for (let Qm = 0; Qm < mm.length; Qm++)
          if (mm[Qm] !== xm[Qm]) return !1;
        return !0
      },
      Zx = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      kx = mm => "number" === typeof mm && !Number.isNaN(mm),
      ox = (mm, xm) => {
        if (xm.includes("://")) return xm;
        if (mm.includes("://")) {
          const xm = mm.indexOf("?"); - 1 !== xm && (mm = mm.slice(0, xm))
        }
        let Qm;
        if (xm.startsWith("/")) {
          const am = mm.indexOf("://");
          if (-1 === am) Qm = xm;
          else {
            const Xm = mm.indexOf("/", am + 3);
            Qm = -1 === Xm ? mm + xm : mm.slice(0, Xm) + xm
          }
        } else {
          const am = mm.lastIndexOf("/");
          Qm = -1 === am ? xm : mm.slice(0, am + 1) + xm
        }
        let am = "";
        const Xm = Qm.indexOf("://");
        if (-1 !== Xm) {
          const mm = Qm.indexOf("/", Xm + 3); - 1 !== mm && (am = Qm.slice(0, mm), Qm = Qm.slice(mm))
        }
        const Om = Qm.split("/"),
          nm = [];
        for (const gm of Om) ".." === gm ? nm.pop() : "." !== gm && nm.push(gm);
        return am + nm.join("/")
      },
      Sx = (mm, xm) => {
        let Qm = -1,
          am = 1 / 0;
        for (let Xm = 0; Xm < mm.length; Xm++) {
          const Om = xm(mm[Xm]);
          Om < am && (am = Om, Qm = Xm)
        }
        return Qm
      },
      Tx = (mm, xm) => {
        let Qm = -1,
          am = -1 / 0;
        for (let Xm = 0; Xm < mm.length; Xm++) {
          const Om = xm(mm[Xm]);
          Om > am && (am = Om, Qm = Xm)
        }
        return Qm
      },
      rx = mm => {
        am(Number.isInteger(mm.num)), am(Number.isInteger(mm.den)), am(0 !== mm.den);
        let xm = Math.abs(mm.num),
          Qm = Math.abs(mm.den);
        for (; 0 !== Qm;) {
          const mm = xm % Qm;
          xm = Qm, Qm = mm
        }
        const Xm = xm || 1;
        return {
          num: mm.num / Xm,
          den: mm.den / Xm
        }
      },
      dx = (mm, xm) => {
        if ("object" !== typeof mm || !mm) throw new TypeError(`${xm} must be an object.`);
        if (!Number.isInteger(mm.left) || mm.left < 0) throw new TypeError(`${xm}.left must be a non-negative integer.`);
        if (!Number.isInteger(mm.top) || mm.top < 0) throw new TypeError(`${xm}.top must be a non-negative integer.`);
        if (!Number.isInteger(mm.width) || mm.width < 0) throw new TypeError(`${xm}.width must be a non-negative integer.`);
        if (!Number.isInteger(mm.height) || mm.height < 0) throw new TypeError(`${xm}.height must be a non-negative integer.`)
      };
    let sx, Gx = 1;
    const fx = new Map,
      hx = new Map,
      Ux = () => "undefined" === typeof window,
      Nx = () => {
        const mm = new Map,
          xm = new Map;
        self.onmessage = Qm => {
          const am = Qm.data;
          switch (am.type) {
            case "set-timeout": {
              const xm = setTimeout((() => {
                mm.delete(am.timerId), self.postMessage({
                  type: "fire",
                  timerId: am.timerId
                })
              }), am.delay);
              mm.set(am.timerId, xm)
            }
            break;
            case "set-interval": {
              const mm = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: am.timerId
                })
              }), am.delay);
              xm.set(am.timerId, mm)
            }
            break;
            case "clear-timeout": {
              const xm = mm.get(am.timerId);
              void 0 !== xm && (clearTimeout(xm), mm.delete(am.timerId))
            }
            break;
            case "clear-interval": {
              const mm = xm.get(am.timerId);
              void 0 !== mm && (clearInterval(mm), xm.delete(am.timerId))
            }
          }
        }
      },
      wx = () => {
        if (sx) return sx;
        const mm = `(${Nx.toString()})();`,
          xm = URL.createObjectURL(new Blob([mm], {
            type: "text/javascript"
          }));
        return sx = new Worker(xm), URL.revokeObjectURL(xm), sx.onmessage = mm => {
          const xm = mm.data,
            Qm = fx.get(xm.timerId);
          if (Qm) return fx.delete(xm.timerId), void Qm();
          const am = hx.get(xm.timerId);
          am && am()
        }, sx
      },
      Ix = (mm, xm) => {
        if (Ux()) return {
          id: setInterval(mm, xm)
        };
        const Qm = Gx++;
        return hx.set(Qm, (() => {
          mm()
        })), wx().postMessage({
          type: "set-interval",
          timerId: Qm,
          delay: xm
        }), {
          id: Qm
        }
      },
      Ex = mm => {
        Ux() ? clearInterval(mm.id) : (am("number" === typeof mm.id), hx.delete(mm.id), wx().postMessage({
          type: "clear-interval",
          timerId: mm.id
        }))
      },
      Bx = mm => new Promise((xm => setTimeout(xm, mm))),
      px = mm => Array.isArray(mm) ? mm : [mm];
    class lx {
      constructor() {
        this._listeners = new Map
      }
      on(mm, xm, Qm) {
        this._listeners.has(mm) || this._listeners.set(mm, new Set);
        const am = {
          fn: xm,
          once: Qm?.once ?? !1
        };
        return this._listeners.get(mm).add(am), () => {
          this._listeners.get(mm)?.delete(am)
        }
      }
      _emit() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        const [am, Xm] = xm, Om = this._listeners.get(am);
        if (Om)
          for (const gm of Om) {
            try {
              gm.fn(Xm)
            } catch (nm) {
              console.error(nm)
            }
            gm.once && Om.delete(gm)
          }
      }
    }
    const Mx = mm => null !== mm && "object" === typeof mm && Object.getPrototypeOf(mm) === Object.prototype && Object.values(mm).every((mm => "string" === typeof mm))
  },
  43338: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => wQ,
      d: () => IQ,
      h: () => NQ,
      l: () => hQ,
      n: () => BQ
    });
    var am = Qm(43347),
      Xm = Qm(43360);
    var Om;
    ! function(mm) {
      mm[mm.FrameCount = 1] = "FrameCount", mm[mm.FileSize = 2] = "FileSize", mm[mm.Toc = 4] = "Toc"
    }(Om || (Om = {}));
    var nm = Qm(43372),
      gm = Qm(43329);
    class Ym {
      constructor(mm, xm, Qm, am, Xm) {
        this.bytes = mm, this.view = xm, this.offset = Qm, this.start = am, this.end = Xm, this.bufferPos = am - Qm
      }
      static tempFromBytes(mm) {
        return new Ym(mm, (0, gm.vd)(mm), 0, 0, mm.length)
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
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - mm;
        if (mm < this.start || mm + xm > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Ym(this.bytes, this.view, this.offset, mm, mm + xm)
      }
    }
    const cm = (mm, xm) => {
        if (mm.filePos < mm.start || mm.filePos + xm > mm.end) throw new RangeError(`Tried reading [${mm.filePos}, ${mm.filePos+xm}), but slice is [${mm.start}, ${mm.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Km = (mm, xm) => {
        cm(mm, xm);
        const Qm = mm.bytes.subarray(mm.bufferPos, mm.bufferPos + xm);
        return mm.bufferPos += xm, Qm
      };
    var ym, em;
    ! function(mm) {
      mm[mm.Unsynchronisation = 128] = "Unsynchronisation", mm[mm.ExtendedHeader = 64] = "ExtendedHeader", mm[mm.ExperimentalIndicator = 32] = "ExperimentalIndicator", mm[mm.Footer = 16] = "Footer"
    }(ym || (ym = {})),
    function(mm) {
      mm[mm.ISO_8859_1 = 0] = "ISO_8859_1", mm[mm.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", mm[mm.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", mm[mm.UTF_8 = 3] = "UTF_8"
    }(em || (em = {}));
    var Fm = Qm(43333);
    class bm {
      constructor(mm) {
        this.mutex = new gm.b, this.trackTimestampInfo = new WeakMap, this.output = mm
      }
      onTrackClose(mm) {}
      validateTimestamp(mm, xm, Qm) {
        let am = this.trackTimestampInfo.get(mm);
        if (am) {
          if (Qm && (am.maxTimestampBeforeLastKeyPacket = am.maxTimestamp), null !== am.maxTimestampBeforeLastKeyPacket && xm < am.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${xm}s, but largest timestamp is ${am.maxTimestampBeforeLastKeyPacket}s.`);
          am.maxTimestamp = Math.max(am.maxTimestamp, xm)
        } else {
          if (!Qm) throw new Error("First packet must be a key packet.");
          am = {
            maxTimestamp: xm,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(mm, am)
        }
      }
    }
    var Vm = Qm(43364),
      Dm = Qm(43354);
    var um = Qm(43387),
      Pm = Qm(43380);
    class tm {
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
        for (let xm = 0; xm < mm.length; xm++) this.helperView.setUint8(xm % 8, mm.charCodeAt(xm)), xm % 8 === 7 && this.writer.write(this.helper);
        mm.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, mm.length % 8))
      }
      writeBox(mm) {
        if (this.offsets.set(mm, this.writer.getPos()), mm.contents && !mm.children) this.writeBoxHeader(mm, mm.size ?? mm.contents.byteLength + 8), this.writer.write(mm.contents);
        else {
          const xm = this.writer.getPos();
          if (this.writeBoxHeader(mm, 0), mm.contents && this.writer.write(mm.contents), mm.children)
            for (const Xm of mm.children) Xm && this.writeBox(Xm);
          const Qm = this.writer.getPos(),
            am = mm.size ?? Qm - xm;
          this.writer.seek(xm), this.writeBoxHeader(mm, am), this.writer.seek(Qm)
        }
      }
      writeBoxHeader(mm, xm) {
        this.writeU32(mm.largeSize ? 1 : xm), this.writeAscii(mm.type), mm.largeSize && this.writeU64(xm)
      }
      measureBoxHeader(mm) {
        return 8 + (mm.largeSize ? 8 : 0)
      }
      patchBox(mm) {
        const xm = this.offsets.get(mm);
        (0, gm.L)(void 0 !== xm);
        const Qm = this.writer.getPos();
        this.writer.seek(xm), this.writeBox(mm), this.writer.seek(Qm)
      }
      measureBox(mm) {
        if (mm.contents && !mm.children) {
          return this.measureBoxHeader(mm) + mm.contents.byteLength
        } {
          let xm = this.measureBoxHeader(mm);
          if (mm.contents && (xm += mm.contents.byteLength), mm.children)
            for (const Qm of mm.children) Qm && (xm += this.measureBox(Qm));
          return xm
        }
      }
    }
    const Jm = new Uint8Array(8),
      Am = new DataView(Jm.buffer),
      Zm = mm => [(mm % 256 + 256) % 256],
      km = mm => (Am.setUint16(0, mm, !1), [Jm[0], Jm[1]]),
      om = mm => (Am.setInt16(0, mm, !1), [Jm[0], Jm[1]]),
      Sm = mm => (Am.setUint32(0, mm, !1), [Jm[1], Jm[2], Jm[3]]),
      Tm = mm => (Am.setUint32(0, mm, !1), [Jm[0], Jm[1], Jm[2], Jm[3]]),
      rm = mm => (Am.setInt32(0, mm, !1), [Jm[0], Jm[1], Jm[2], Jm[3]]),
      dm = mm => (Am.setUint32(0, Math.floor(mm / 2 ** 32), !1), Am.setUint32(4, mm, !1), [Jm[0], Jm[1], Jm[2], Jm[3], Jm[4], Jm[5], Jm[6], Jm[7]]),
      sm = mm => (Am.setInt32(0, Math.floor(mm / 2 ** 32), !1), Am.setUint32(4, mm, !1), [Jm[0], Jm[1], Jm[2], Jm[3], Jm[4], Jm[5], Jm[6], Jm[7]]),
      Gm = mm => (Am.setInt16(0, 256 * mm, !1), [Jm[0], Jm[1]]),
      fm = mm => (Am.setInt32(0, 65536 * mm, !1), [Jm[0], Jm[1], Jm[2], Jm[3]]),
      hm = mm => (Am.setInt32(0, 2 ** 30 * mm, !1), [Jm[0], Jm[1], Jm[2], Jm[3]]),
      Um = (mm, xm) => {
        const Qm = [];
        let am = mm;
        do {
          let mm = 127 & am;
          am >>= 7, Qm.length > 0 && (mm |= 128), Qm.push(mm), void 0 !== xm && xm--
        } while (am > 0 || xm);
        return Qm.reverse()
      },
      Nm = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qm = Array(mm.length).fill(null).map(((xm, Qm) => mm.charCodeAt(Qm)));
        return xm && Qm.push(0), Qm
      },
      wm = mm => [fm(mm[0]), fm(mm[1]), hm(mm[2]), fm(mm[3]), fm(mm[4]), hm(mm[5]), fm(mm[6]), fm(mm[7]), hm(mm[8])],
      Im = (mm, xm, Qm) => ({
        type: mm,
        contents: xm && new Uint8Array(xm.flat(10)),
        children: Qm
      }),
      Em = (mm, xm, Qm, am, Xm) => Im(mm, [Zm(xm), Sm(Qm), am ?? []], Xm),
      Bm = () => Im("styp", [Nm("iso5"), Tm(0), Nm("iso5"), Nm("iso6"), Nm("mp41"), Nm("cmfc"), Nm("dash")]),
      pm = (mm, xm) => {
        const Qm = Math.max(0, mm.minWrittenTimestamp);
        let am = Math.max(0, mm.maxWrittenEndTimestamp - Qm);
        return Number.isFinite(am) || (am = 0), Em("sidx", 1, 0, [Tm(1), Tm(KQ), dm(eQ(Qm, KQ)), dm(0), km(0), km(1), Tm(2147483647 & xm), Tm(eQ(am, KQ)), Tm(0)])
      },
      lm = mm => ({
        type: "mdat",
        largeSize: mm
      }),
      Mm = mm => Im("moov", void 0, [im(mm.creationTime, mm.trackDatas), ...mm.trackDatas.map((xm => Wm(xm, mm.creationTime))), mm.isFragmented ? Gx(mm.trackDatas) : null, jx(mm)]),
      im = (mm, xm) => {
        const Qm = Math.max(0, ...xm.map((mm => Math.max(0, eQ(FQ(mm), KQ) + eQ(mm.startTimestampOffset ?? 0, KQ))))),
          am = Math.max(0, ...xm.map((mm => mm.track.id))) + 1,
          Xm = !(0, gm.Zb)(mm) || !(0, gm.Zb)(Qm),
          Om = Xm ? dm : Tm;
        return Em("mvhd", +Xm, 0, [Om(mm), Om(mm), Tm(KQ), Om(Qm), fm(1), Gm(1), Array(10).fill(0), wm(gm.l), Array(24).fill(0), Tm(am)])
      },
      Wm = (mm, xm) => {
        const Qm = yQ(mm),
          am = null !== mm.startTimestampOffset && 0 !== mm.startTimestampOffset;
        return Im("trak", void 0, [jm(mm, xm), am ? qm(mm) : null, zm(mm, xm), void 0 !== Qm.name ? Im("udta", void 0, [Im("name", [...gm.pd.encode(Qm.name)])]) : null])
      },
      jm = (mm, xm) => {
        const Qm = Math.max(0, eQ(FQ(mm), KQ) + eQ(mm.startTimestampOffset ?? 0, KQ)),
          am = !(0, gm.Zb)(xm) || !(0, gm.Zb)(Qm),
          Xm = am ? dm : Tm;
        let Om;
        if ("video" === mm.type && mm.track.metadata.transformationMatrix) Om = mm.track.metadata.transformationMatrix;
        else if ("video" === mm.type) {
          const {
            rotation: xm,
            flip: Qm
          } = mm.track.metadata, am = (0, gm.rc)((0, gm.Qc)(xm ?? 0), (0, gm.Zc)(Qm ? -1 : 1, 1));
          Om = (0, gm.R)(am, mm.info.width, mm.info.height)
        } else Om = gm.l;
        let nm = 2;
        !1 !== mm.track.metadata.disposition?.default && (nm |= 1);
        const Ym = "video" === mm.type ? 0 : "audio" === mm.type ? 1 : "subtitle" === mm.type ? 2 : (0, gm.J)(mm);
        return Em("tkhd", +am, nm, [Xm(xm), Xm(xm), Tm(mm.track.id), Tm(0), Xm(Qm), Array(8).fill(0), km(0), km(Ym), Gm("audio" === mm.type ? 1 : 0), km(0), wm(Om), fm("video" === mm.type ? mm.info.width : 0), fm("video" === mm.type ? mm.info.height : 0)])
      },
      qm = mm => {
        const xm = mm.startTimestampOffset;
        if ((0, gm.L)(null !== xm), xm > 0) {
          const Qm = eQ(xm, KQ),
            am = eQ(FQ(mm), KQ),
            Xm = !(0, gm.Zb)(Qm) || !(0, gm.Zb)(am),
            Om = Xm ? dm : Tm,
            nm = Xm ? sm : rm;
          return Im("edts", void 0, [Em("elst", Xm ? 1 : 0, 0, [Tm(2), Om(Qm), nm(-1), fm(1), Om(am), nm(0), fm(1)])])
        } {
          const Qm = eQ(-xm, mm.timescale),
            am = Math.max(0, eQ(FQ(mm), KQ) + eQ(xm, KQ)),
            Xm = !(0, gm.Mb)(Qm) || !(0, gm.Zb)(am),
            Om = Xm ? dm : Tm,
            nm = Xm ? sm : rm;
          return Im("edts", void 0, [Em("elst", Xm ? 1 : 0, 0, [Tm(1), Om(am), nm(Qm), fm(1)])])
        }
      },
      zm = (mm, xm) => Im("mdia", void 0, [Lm(mm, xm), Hm(!0, Cm[mm.type], Rm[mm.type]), mx(mm)]),
      Lm = (mm, xm) => {
        const Qm = eQ(FQ(mm), mm.timescale),
          am = !(0, gm.Zb)(xm) || !(0, gm.Zb)(Qm),
          Xm = am ? dm : Tm;
        return Em("mdhd", +am, 0, [Xm(xm), Xm(xm), Tm(mm.timescale), Xm(Qm), km(gQ(mm.track.metadata.languageCode ?? gm.B)), km(0)])
      },
      Cm = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Rm = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Hm = function(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Em("hdlr", 0, 0, [mm ? Nm("mhlr") : Tm(0), Nm(xm), Nm(am), Tm(0), Tm(0), Nm(Qm, !0)])
      },
      mx = mm => Im("minf", void 0, [xx[mm.type](), Qx(), Ox(mm)]),
      xx = {
        video: () => Em("vmhd", 0, 1, [km(0), km(0), km(0), km(0)]),
        audio: () => Em("smhd", 0, 0, [km(0), km(0)]),
        subtitle: () => Em("nmhd", 0, 0)
      },
      Qx = () => Im("dinf", void 0, [ax()]),
      ax = () => Em("dref", 0, 0, [Tm(1)], [Xx()]),
      Xx = () => Em("url ", 0, 1),
      Ox = mm => {
        const xm = mm.compositionTimeOffsetTable.length > 1 || mm.compositionTimeOffsetTable.some((mm => 0 !== mm.sampleCompositionTimeOffset));
        return Im("stbl", void 0, [nx(mm), kx(mm), xm ? dx(mm) : null, xm ? sx(mm) : null, Sx(mm), Tx(mm), rx(mm), ox(mm)])
      },
      nx = mm => {
        let xm;
        if ("video" === mm.type) xm = gx(xQ(mm.track.source._codec, mm.info.decoderConfig.codec), mm);
        else if ("audio" === mm.type) {
          const Qm = aQ(mm.track.source._codec, mm.info.decoderConfig.codec, mm.muxer.isQuickTime);
          (0, gm.L)(Qm), xm = yx(Qm, mm)
        } else "subtitle" === mm.type && (xm = Zx(OQ[mm.track.source._codec], mm));
        return (0, gm.L)(xm), Em("stsd", 0, 0, [Tm(1)], [xm])
      },
      gx = (mm, xm) => Im(mm, [Array(6).fill(0), km(1), km(0), km(0), Array(12).fill(0), km(xm.info.width), km(xm.info.height), Tm(4718592), Tm(4718592), Tm(0), km(1), Zm(Pm.e.length), Nm(Pm.e), Array(31 - Pm.e.length).fill(0), km(xm.info.hasAlphaChannel ? 32 : 24), om(65535)], [QQ[xm.track.source._codec]?.(xm) ?? null, vx(xm), (0, gm.cb)(xm.info.decoderConfig.colorSpace) ? null : cx(xm), Yx(xm)]),
      Yx = mm => 0 === mm.avgBitrate && 0 === mm.maxBitrate ? null : Im("btrt", [Tm(0), Tm(mm.maxBitrate), Tm(mm.avgBitrate)]),
      vx = mm => mm.info.pixelAspectRatio.num === mm.info.pixelAspectRatio.den ? null : Im("pasp", [Tm(mm.info.pixelAspectRatio.num), Tm(mm.info.pixelAspectRatio.den)]),
      cx = mm => {
        const xm = mm.info.decoderConfig.colorSpace;
        return Im("colr", [Nm(mm.muxer.isQuickTime ? "nclc" : "nclx"), km(null != xm?.primaries ? gm.e[xm.primaries] : 2), km(null != xm?.transfer ? gm.z[xm.transfer] : 2), km(null != xm?.matrix ? gm.p[xm.matrix] : 2), mm.muxer.isQuickTime ? [] : Zm((xm?.fullRange ? 1 : 0) << 7)])
      },
      Kx = mm => {
        if (!mm.info.decoderConfig) return null;
        const xm = mm.info.decoderConfig,
          Qm = xm.codec.split("."),
          am = Number(Qm[1]),
          Xm = Number(Qm[2]),
          Om = (Number(Qm[3]) << 4) + ((Qm[4] ? Number(Qm[4]) : 1) << 1) + (Qm[8] ? Number(Qm[8]) : Number(xm.colorSpace?.fullRange ?? 0)),
          nm = Qm[5] ? Number(Qm[5]) : xm.colorSpace?.primaries ? gm.e[xm.colorSpace.primaries] : 1,
          Ym = Qm[6] ? Number(Qm[6]) : xm.colorSpace?.transfer ? gm.z[xm.colorSpace.transfer] : 1,
          cm = Qm[7] ? Number(Qm[7]) : xm.colorSpace?.matrix ? gm.p[xm.colorSpace.matrix] : 1;
        return Em("vpcC", 1, 0, [Zm(am), Zm(Xm), Zm(Om), Zm(nm), Zm(Ym), Zm(cm), km(0)])
      },
      yx = (mm, xm) => {
        let Qm, am = 0,
          Om = 16;
        const nm = Xm.l.includes(xm.track.source._codec);
        if (nm) {
          const mm = xm.track.source._codec,
            {
              sampleSize: Qm
            } = (0, Xm.H)(mm);
          Om = 8 * Qm, Om > 16 && (am = 1)
        }
        if (xm.muxer.isQuickTime && (am = 1), 0 === am) Qm = [Array(6).fill(0), km(1), km(am), km(0), Tm(0), km(xm.info.numberOfChannels), km(Om), km(0), km(0), km(xm.info.sampleRate < 65536 ? xm.info.sampleRate : 0), km(0)];
        else {
          const mm = nm ? 0 : -2;
          Qm = [Array(6).fill(0), km(1), km(am), km(0), Tm(0), km(xm.info.numberOfChannels), km(Math.min(Om, 16)), om(mm), km(0), km(xm.info.sampleRate < 65536 ? xm.info.sampleRate : 0), km(0), nm ? [Tm(1), Tm(Om / 8), Tm(xm.info.numberOfChannels * Om / 8)] : [Tm(0), Tm(0), Tm(0)], Tm(2)]
        }
        return Im(mm, Qm, [XQ(xm.track.source._codec, xm.muxer.isQuickTime)?.(xm) ?? null, Yx(xm)])
      },
      ex = mm => {
        let xm;
        switch (mm.track.source._codec) {
          case "aac":
            xm = 64;
            break;
          case "mp3":
            xm = 107;
            break;
          case "vorbis":
            xm = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${mm.track.source._codec}`)
        }
        let Qm = [...Zm(xm), ...Zm(21), ...Sm(0), ...Tm(mm.maxBitrate), ...Tm(mm.avgBitrate)];
        if (mm.info.decoderConfig.description) {
          const xm = (0, gm.yd)(mm.info.decoderConfig.description);
          Qm = [...Qm, ...Zm(5), ...Um(xm.byteLength), ...xm]
        }
        return Qm = [...km(1), ...Zm(0), ...Zm(4), ...Um(Qm.length), ...Qm, ...Zm(6), ...Zm(1), ...Zm(2)], Qm = [...Zm(3), ...Um(Qm.length), ...Qm], Em("esds", 0, 0, Qm)
      },
      Fx = mm => Im("wave", void 0, [bx(mm), Vx(mm), Im("\0\0\0\0")]),
      bx = mm => Im("frma", [Nm(aQ(mm.track.source._codec, mm.info.decoderConfig.codec, mm.muxer.isQuickTime))]),
      Vx = mm => {
        const {
          littleEndian: xm
        } = (0, Xm.H)(mm.track.source._codec);
        return Im("enda", [km(+xm)])
      },
      Dx = mm => {
        let xm = mm.info.numberOfChannels,
          Qm = 3840,
          am = mm.info.sampleRate,
          Xm = 0,
          Om = 0,
          nm = new Uint8Array(0);
        const Ym = mm.info.decoderConfig?.description;
        if (Ym) {
          (0, gm.L)(Ym.byteLength >= 18);
          const mm = (0, gm.yd)(Ym),
            cm = (0, Vm.tb)(mm);
          xm = cm.outputChannelCount, Qm = cm.preSkip, am = cm.inputSampleRate, Xm = cm.outputGain, Om = cm.channelMappingFamily, cm.channelMappingTable && (nm = cm.channelMappingTable)
        }
        return Im("dOps", [Zm(0), Zm(xm), km(Qm), Tm(am), om(Xm), Zm(Om), ...nm])
      },
      ux = mm => {
        const xm = mm.info.decoderConfig?.description;
        (0, gm.L)(xm);
        const Qm = (0, gm.yd)(xm);
        return Em("dfLa", 0, 0, [...Qm.subarray(4)])
      },
      Px = mm => {
        const {
          littleEndian: xm,
          sampleSize: Qm
        } = (0, Xm.H)(mm.track.source._codec);
        return Em("pcmC", 0, 0, [Zm(+xm), Zm(8 * Qm)])
      },
      tx = mm => {
        (0, gm.L)(mm.info.primingPacket);
        const xm = (0, Vm.hb)(mm.info.primingPacket.data);
        if (!xm) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Qm = new Uint8Array(3),
          am = new Dm.b(Qm);
        return am.writeBits(2, xm.fscod), am.writeBits(5, xm.bsid), am.writeBits(3, xm.bsmod), am.writeBits(3, xm.acmod), am.writeBits(1, xm.lfeon), am.writeBits(5, xm.bitRateCode), am.writeBits(5, 0), Im("dac3", [...Qm])
      },
      Jx = mm => {
        (0, gm.L)(mm.info.primingPacket);
        const xm = (0, Vm.mb)(mm.info.primingPacket.data);
        if (!xm) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Qm = 16;
        for (const nm of xm.substreams) Qm += 23, nm.numDepSub > 0 ? Qm += 9 : Qm += 1;
        const am = Math.ceil(Qm / 8),
          Xm = new Uint8Array(am),
          Om = new Dm.b(Xm);
        Om.writeBits(13, xm.dataRate), Om.writeBits(3, xm.substreams.length - 1);
        for (const nm of xm.substreams) Om.writeBits(2, nm.fscod), Om.writeBits(5, nm.bsid), Om.writeBits(1, 0), Om.writeBits(1, 0), Om.writeBits(3, nm.bsmod), Om.writeBits(3, nm.acmod), Om.writeBits(1, nm.lfeon), Om.writeBits(3, 0), Om.writeBits(4, nm.numDepSub), nm.numDepSub > 0 ? Om.writeBits(9, nm.chanLoc) : Om.writeBits(1, 0);
        return Im("dec3", [...Xm])
      },
      Ax = mm => {
        (0, gm.L)(mm.info.primingPacket);
        const xm = (0, Vm.lb)(mm.info.primingPacket.data);
        if (!xm) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Im("ddts", [...(0, Vm.s)(xm)])
      },
      Zx = (mm, xm) => Im(mm, [Array(6).fill(0), km(1)], [nQ[xm.track.source._codec](xm), Yx(xm)]),
      kx = mm => Em("stts", 0, 0, [Tm(mm.timeToSampleTable.length), mm.timeToSampleTable.map((mm => [Tm(mm.sampleCount), Tm(mm.sampleDelta)]))]),
      ox = mm => {
        if (mm.samples.every((mm => "key" === mm.type))) return null;
        const xm = [...mm.samples.entries()].filter((mm => {
          let [, xm] = mm;
          return "key" === xm.type
        }));
        return Em("stss", 0, 0, [Tm(xm.length), xm.map((mm => {
          let [xm] = mm;
          return Tm(xm + 1)
        }))])
      },
      Sx = mm => Em("stsc", 0, 0, [Tm(mm.compactlyCodedChunkTable.length), mm.compactlyCodedChunkTable.map((mm => [Tm(mm.firstChunk), Tm(mm.samplesPerChunk), Tm(1)]))]),
      Tx = mm => {
        if ("audio" === mm.type && mm.info.requiresPcmTransformation) {
          const {
            sampleSize: xm
          } = (0, Xm.H)(mm.track.source._codec);
          return Em("stsz", 0, 0, [Tm(xm * mm.info.numberOfChannels), Tm(mm.samples.reduce(((xm, Qm) => xm + eQ(Qm.duration, mm.timescale)), 0))])
        }
        return Em("stsz", 0, 0, [Tm(0), Tm(mm.samples.length), mm.samples.map((mm => Tm(mm.size)))])
      },
      rx = mm => mm.finalizedChunks.length > 0 && (0, gm.gc)(mm.finalizedChunks).offset >= 2 ** 32 ? Em("co64", 0, 0, [Tm(mm.finalizedChunks.length), mm.finalizedChunks.map((mm => dm(mm.offset)))]) : Em("stco", 0, 0, [Tm(mm.finalizedChunks.length), mm.finalizedChunks.map((mm => Tm(mm.offset)))]),
      dx = mm => Em("ctts", 1, 0, [Tm(mm.compositionTimeOffsetTable.length), mm.compositionTimeOffsetTable.map((mm => [Tm(mm.sampleCount), rm(mm.sampleCompositionTimeOffset)]))]),
      sx = mm => {
        let xm = 1 / 0,
          Qm = -1 / 0,
          am = 1 / 0,
          Xm = -1 / 0;
        (0, gm.L)(mm.compositionTimeOffsetTable.length > 0), (0, gm.L)(mm.samples.length > 0);
        for (let nm = 0; nm < mm.compositionTimeOffsetTable.length; nm++) {
          const am = mm.compositionTimeOffsetTable[nm];
          xm = Math.min(xm, am.sampleCompositionTimeOffset), Qm = Math.max(Qm, am.sampleCompositionTimeOffset)
        }
        for (let nm = 0; nm < mm.samples.length; nm++) {
          const xm = mm.samples[nm];
          am = Math.min(am, eQ(xm.timestamp, mm.timescale)), Xm = Math.max(Xm, eQ(xm.timestamp + xm.duration, mm.timescale))
        }
        const Om = Math.max(-xm, 0);
        return Xm >= 2 ** 31 ? null : Em("cslg", 0, 0, [rm(Om), rm(xm), rm(Qm), rm(am), rm(Xm)])
      },
      Gx = mm => Im("mvex", void 0, mm.map(fx)),
      fx = mm => Em("trex", 0, 0, [Tm(mm.track.id), Tm(1), Tm(0), Tm(0), Tm(0)]),
      hx = (mm, xm) => Im("moof", void 0, [Ux(mm), ...xm.map(wx)]),
      Ux = mm => Em("mfhd", 0, 0, [Tm(mm)]),
      Nx = mm => {
        let xm = 0,
          Qm = 0;
        const am = "delta" === mm.type;
        return Qm |= +am, xm |= am ? 1 : 2, xm << 24 | Qm << 16
      },
      wx = mm => Im("traf", void 0, [Ix(mm), Ex(mm), Bx(mm)]),
      Ix = mm => {
        (0, gm.L)(mm.currentChunk);
        let xm = 0;
        xm |= 8, xm |= 16, xm |= 32, xm |= 131072;
        const Qm = mm.currentChunk.samples[1] ?? mm.currentChunk.samples[0],
          am = {
            duration: Qm.timescaleUnitsToNextSample,
            size: Qm.size,
            flags: Nx(Qm)
          };
        return Em("tfhd", 0, 131128, [Tm(mm.track.id), Tm(am.duration), Tm(am.size), Tm(am.flags)])
      },
      Ex = mm => ((0, gm.L)(mm.currentChunk), Em("tfdt", 1, 0, [dm(eQ(mm.currentChunk.startTimestamp, mm.timescale))])),
      Bx = mm => {
        (0, gm.L)(mm.currentChunk);
        const xm = mm.currentChunk.samples.map((mm => mm.timescaleUnitsToNextSample)),
          Qm = mm.currentChunk.samples.map((mm => mm.size)),
          am = mm.currentChunk.samples.map(Nx),
          Xm = mm.currentChunk.samples.map((xm => eQ(xm.timestamp - xm.decodeTimestamp, mm.timescale))),
          Om = new Set(xm),
          nm = new Set(Qm),
          Ym = new Set(am),
          cm = new Set(Xm),
          Km = 2 === Ym.size && am[0] !== am[1],
          ym = Om.size > 1,
          em = nm.size > 1,
          Fm = !Km && Ym.size > 1,
          bm = cm.size > 1 || [...cm].some((mm => 0 !== mm));
        let Vm = 0;
        return Vm |= 1, Vm |= 4 * +Km, Vm |= 256 * +ym, Vm |= 512 * +em, Vm |= 1024 * +Fm, Vm |= 2048 * +bm, Em("trun", 1, Vm, [Tm(mm.currentChunk.samples.length), Tm(mm.currentChunk.offset - mm.currentChunk.moofOffset || 0), Km ? Tm(am[0]) : [], mm.currentChunk.samples.map(((mm, Om) => [ym ? Tm(xm[Om]) : [], em ? Tm(Qm[Om]) : [], Fm ? Tm(am[Om]) : [], bm ? rm(Xm[Om]) : []]))])
      },
      px = mm => Em("tfra", 1, 0, [Tm(mm.track.id), Tm(63), Tm(mm.finalizedChunks.length), mm.finalizedChunks.map((xm => [dm(eQ(xm.samples[0].timestamp, mm.timescale)), dm(xm.moofOffset), Tm(xm.trafIndex + 1), Tm(1), Tm(1)]))]),
      lx = () => Em("mfro", 0, 0, [Tm(0)]),
      Mx = () => Im("vtte"),
      ix = (mm, xm, Qm, am, Xm) => Im("vttc", void 0, [null !== Xm ? Im("vsid", [rm(Xm)]) : null, null !== Qm ? Im("iden", [...gm.pd.encode(Qm)]) : null, null !== xm ? Im("ctim", [...gm.pd.encode((0, um.g)(xm))]) : null, null !== am ? Im("sttg", [...gm.pd.encode(am)]) : null, Im("payl", [...gm.pd.encode(mm)])]),
      Wx = mm => Im("vtta", [...gm.pd.encode(mm)]),
      jx = mm => {
        const xm = [],
          Qm = mm.format._options.metadataFormat ?? "auto",
          am = mm.output._metadataTags;
        if ("mdir" === Qm || "auto" === Qm && !mm.isQuickTime) {
          const mm = Rx(am);
          mm && xm.push(mm)
        } else if ("mdta" === Qm) {
          const mm = Hx(am);
          mm && xm.push(mm)
        } else("udta" === Qm || "auto" === Qm && mm.isQuickTime) && qx(xm, mm.output._metadataTags);
        return 0 === xm.length ? null : Im("udta", void 0, xm)
      },
      qx = (mm, xm) => {
        for (const {
            key: Qm,
            value: am
          }
          of(0, gm.fc)(xm)) switch (Qm) {
          case "title":
            mm.push(zx("\xa9nam", am));
            break;
          case "description":
            mm.push(zx("\xa9des", am));
            break;
          case "artist":
            mm.push(zx("\xa9ART", am));
            break;
          case "album":
            mm.push(zx("\xa9alb", am));
            break;
          case "albumArtist":
            mm.push(zx("albr", am));
            break;
          case "genre":
            mm.push(zx("\xa9gen", am));
            break;
          case "date":
            mm.push(zx("\xa9day", am.toISOString().slice(0, 10)));
            break;
          case "comment":
            mm.push(zx("\xa9cmt", am));
            break;
          case "lyrics":
            mm.push(zx("\xa9lyr", am));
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
            (0, gm.J)(Qm)
        }
        if (xm.raw)
          for (const Qm in xm.raw) {
            const am = xm.raw[Qm];
            null == am || 4 !== Qm.length || mm.some((mm => mm.type === Qm)) || ("string" === typeof am ? mm.push(zx(Qm, am)) : am instanceof Uint8Array && mm.push(Im(Qm, Array.from(am))))
          }
      },
      zx = (mm, xm) => {
        const Qm = gm.pd.encode(xm);
        return Im(mm, [km(Qm.length), km(gQ("und")), Array.from(Qm)])
      },
      Lx = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Cx = (mm, xm) => {
        const Qm = [];
        for (const {
            key: am,
            value: Xm
          }
          of(0, gm.fc)(mm)) switch (am) {
          case "title":
            Qm.push({
              key: xm ? "title" : "\xa9nam",
              value: mQ(Xm)
            });
            break;
          case "description":
            Qm.push({
              key: xm ? "description" : "\xa9des",
              value: mQ(Xm)
            });
            break;
          case "artist":
            Qm.push({
              key: xm ? "artist" : "\xa9ART",
              value: mQ(Xm)
            });
            break;
          case "album":
            Qm.push({
              key: xm ? "album" : "\xa9alb",
              value: mQ(Xm)
            });
            break;
          case "albumArtist":
            Qm.push({
              key: xm ? "album_artist" : "aART",
              value: mQ(Xm)
            });
            break;
          case "comment":
            Qm.push({
              key: xm ? "comment" : "\xa9cmt",
              value: mQ(Xm)
            });
            break;
          case "genre":
            Qm.push({
              key: xm ? "genre" : "\xa9gen",
              value: mQ(Xm)
            });
            break;
          case "beatsPerMinute":
            xm || Qm.push({
              key: "tmpo",
              value: Im("data", [Tm(21), Tm(0), km(Xm)])
            });
            break;
          case "lyrics":
            Qm.push({
              key: xm ? "lyrics" : "\xa9lyr",
              value: mQ(Xm)
            });
            break;
          case "date":
            Qm.push({
              key: xm ? "date" : "\xa9day",
              value: mQ(Xm.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const mm of Xm) "coverFront" === mm.kind && Qm.push({
              key: "covr",
              value: Im("data", [Tm(Lx[mm.mimeType] ?? 0), Tm(0), Array.from(mm.data)])
            });
            break;
          case "trackNumber":
            if (xm) {
              const xm = void 0 !== mm.tracksTotal ? `${Xm}/${mm.tracksTotal}` : Xm.toString();
              Qm.push({
                key: "track",
                value: mQ(xm)
              })
            } else Qm.push({
              key: "trkn",
              value: Im("data", [Tm(0), Tm(0), km(0), km(Xm), km(mm.tracksTotal ?? 0), km(0)])
            });
            break;
          case "discNumber":
            xm || Qm.push({
              key: "disc",
              value: Im("data", [Tm(0), Tm(0), km(0), km(Xm), km(mm.discsTotal ?? 0), km(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, gm.J)(am)
        }
        if (mm.raw)
          for (const am in mm.raw) {
            const Xm = mm.raw[am];
            null == Xm || !xm && 4 !== am.length || Qm.some((mm => mm.key === am)) || ("string" === typeof Xm ? Qm.push({
              key: am,
              value: mQ(Xm)
            }) : Xm instanceof Uint8Array ? Qm.push({
              key: am,
              value: Im("data", [Tm(0), Tm(0), Array.from(Xm)])
            }) : Xm instanceof Fm.h && Qm.push({
              key: am,
              value: Im("data", [Tm(Lx[Xm.mimeType] ?? 0), Tm(0), Array.from(Xm.data)])
            }))
          }
        return Qm
      },
      Rx = mm => {
        const xm = Cx(mm, !1);
        return 0 === xm.length ? null : Em("meta", 0, 0, void 0, [Hm(!1, "mdir", "", "appl"), Im("ilst", void 0, xm.map((mm => Im(mm.key, void 0, [mm.value]))))])
      },
      Hx = mm => {
        const xm = Cx(mm, !0);
        return 0 === xm.length ? null : Im("meta", void 0, [Hm(!1, "mdta", ""), Em("keys", 0, 0, [Tm(xm.length)], xm.map((mm => Im("mdta", [...gm.pd.encode(mm.key)])))), Im("ilst", void 0, xm.map(((mm, xm) => {
          const Qm = String.fromCharCode(...Tm(xm + 1));
          return Im(Qm, void 0, [mm.value])
        })))])
      },
      mQ = mm => Im("data", [Tm(1), Tm(0), ...gm.pd.encode(mm)]),
      xQ = (mm, xm) => {
        switch (mm) {
          case "avc":
            return xm.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return xm
        }
      },
      QQ = {
        avc: mm => mm.info.decoderConfig && Im("avcC", [...(0, gm.yd)(mm.info.decoderConfig.description)]),
        hevc: mm => mm.info.decoderConfig && Im("hvcC", [...(0, gm.yd)(mm.info.decoderConfig.description)]),
        vp8: Kx,
        vp9: Kx,
        av1: mm => Im("av1C", (0, Xm.w)(mm.info.decoderConfig.codec)),
        prores: null
      },
      aQ = (mm, xm, Qm) => {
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
            return xm
        }
        if (Qm) switch (mm) {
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
      XQ = (mm, xm) => {
        switch (mm) {
          case "aac":
          case "mp3":
          case "vorbis":
            return ex;
          case "opus":
            return Dx;
          case "flac":
            return ux;
          case "ac3":
            return tx;
          case "eac3":
            return Jx;
          case "dts":
            return Ax
        }
        if (xm) switch (mm) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Fx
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
            return Px
        }
        return null
      },
      OQ = {
        webvtt: "wvtt"
      },
      nQ = {
        webvtt: mm => Im("vttC", [...gm.pd.encode(mm.info.config.description)])
      },
      gQ = mm => {
        (0, gm.L)(3 === mm.length);
        let xm = 0;
        for (let Qm = 0; Qm < 3; Qm++) xm <<= 5, xm += mm.charCodeAt(Qm) - 96;
        return xm
      };
    var YQ = Qm(43390),
      vQ = Qm(43394);
    const cQ = mm => {
        const xm = mm.filePos,
          Qm = Km(mm, 9),
          am = new Dm.b(Qm);
        if (4095 !== am.readBits(12)) return null;
        am.skipBits(1);
        if (0 !== am.readBits(2)) return null;
        const Xm = am.readBits(1),
          Om = am.readBits(2) + 1,
          nm = am.readBits(4);
        if (15 === nm) return null;
        am.skipBits(1);
        const gm = am.readBits(3);
        if (0 === gm) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        am.skipBits(1), am.skipBits(1), am.skipBits(1), am.skipBits(1);
        const Ym = am.readBits(13);
        am.skipBits(11);
        const cm = am.readBits(2) + 1;
        if (1 !== cm) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let ym = null;
        return 1 === Xm ? mm.filePos -= 2 : ym = am.readBits(16), {
          objectType: Om,
          samplingFrequencyIndex: nm,
          channelConfiguration: gm,
          frameLength: Ym,
          numberOfAacFrames: cm,
          crcCheck: ym,
          startPos: xm
        }
      },
      KQ = 57600,
      yQ = mm => {
        const xm = {},
          Qm = mm.track;
        return void 0 !== Qm.metadata.name && (xm.name = Qm.metadata.name), xm
      },
      eQ = function(mm, xm) {
        const Qm = mm * xm;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Qm) : Qm
      },
      FQ = mm => {
        if (0 === mm.samples.length) return 0;
        let xm = 1 / 0,
          Qm = -1 / 0;
        for (let am = 0; am < mm.samples.length; am++) {
          const Xm = mm.samples[am];
          Xm.timestamp < xm && (xm = Xm.timestamp), Xm.timestamp + Xm.duration > Qm && (Qm = Xm.timestamp + Xm.duration)
        }
        return xm === 1 / 0 ? 0 : Qm - xm
      };
    class bQ extends bm {
      constructor(mm, xm) {
        super(mm), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new vQ.e, this.auxWriter = new YQ.d(this.auxTarget, !1), this.auxBoxWriter = new tm(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, gm.Ec)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = xm, this.formatOptions = {
          ...xm._options
        }, this.isQuickTime = xm instanceof IQ, this.isCmaf = xm instanceof wQ, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (xm instanceof wQ ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const mm = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((mm => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : mm instanceof vQ.e)), this.boxWriter = new tm(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof vQ.e && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const mm = await this.output._getInitTarget(),
            xm = new YQ.d(mm, !0);
          xm.start(), this.initWriter = xm, this.initBoxWriter = new tm(xm)
        }
        const xm = this.output.tracks.some((mm => mm.isVideoTrack() && "avc" === mm.source._codec));
        {
          const mm = this.initBoxWriter ?? this.boxWriter;
          if ((0, gm.L)(mm), this.formatOptions.onFtyp && mm.writer.startTrackingWrites(), mm.writeBox((mm => {
              const xm = 512;
              return mm.isQuickTime ? Im("ftyp", [Nm("qt  "), Tm(xm), Nm("qt  ")]) : mm.fragmented ? mm.cmaf ? Im("ftyp", [Nm("iso5"), Tm(xm), Nm("iso5"), Nm("iso6"), Nm("mp41"), Nm("cmfc"), Nm("dash")]) : Im("ftyp", [Nm("iso5"), Tm(xm), Nm("iso5"), Nm("iso6"), Nm("mp41")]) : Im("ftyp", [Nm("isom"), Tm(xm), Nm("isom"), mm.holdsAvc ? Nm("avc1") : [], Nm("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: xm,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: xm,
              start: Qm
            } = mm.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(xm, Qm)
          }
          this.ftypSize = mm.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Qm of this.output.tracks)
            if (void 0 === Qm.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, gm.L)(this.writer), (0, gm.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lm(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Qm of this.output.tracks) Qm.isVideoTrack() && Qm.metadata.decoderConfig ? this.getVideoTrackData(Qm, Qm.metadata.primingPacket ?? null, {
          decoderConfig: Qm.metadata.decoderConfig
        }) : Qm.isAudioTrack() && Qm.metadata.decoderConfig && this.getAudioTrackData(Qm, Qm.metadata.primingPacket ?? null, {
          decoderConfig: Qm.metadata.decoderConfig
        });
        mm()
      }
      allTracksAreKnown() {
        for (const mm of this.output.tracks)
          if (!mm.source._closed && !this.trackDatas.some((xm => xm.track === mm))) return !1;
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
          let xm = (mm.hasVideo ? "video/" : mm.hasAudio ? "audio/" : "application/") + (mm.isQuickTime ? "quicktime" : "mp4");
          mm.codecStrings.length > 0 && (xm += `; codecs="${[...new Set(mm.codecStrings)].join(", ")}"`);
          return xm
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((mm => "video" === mm.type)),
          hasAudio: this.trackDatas.some((mm => "audio" === mm.type)),
          codecStrings: mm
        })
      }
      getVideoTrackData(mm, xm, Qm) {
        const am = this.trackDatas.find((xm => xm.track === mm));
        if (am) return am;
        (0, Xm.Q)(Qm, mm.source._codec), (0, gm.L)(Qm), (0, gm.L)(Qm.decoderConfig);
        const Om = {
          ...Qm.decoderConfig
        };
        (0, gm.L)(void 0 !== Om.codedWidth), (0, gm.L)(void 0 !== Om.codedHeight);
        let nm = !1;
        if ("avc" !== mm.source._codec || Om.description) {
          if ("hevc" === mm.source._codec && !Om.description) {
            if (!xm) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const mm = (0, Vm.Q)(xm.data);
            if (!mm) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Om.description = (0, Vm.Cb)(mm), nm = !0
          }
        } else {
          if (!xm) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const mm = (0, Vm.M)(xm.data);
          if (!mm) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Om.description = (0, Vm.zb)(mm), nm = !0
        }
        const Ym = (0, gm.gb)(1 / (mm.metadata.frameRate ?? KQ), 1e6).den,
          cm = Om.displayAspectWidth,
          Km = Om.displayAspectHeight,
          ym = void 0 === cm || void 0 === Km ? {
            num: 1,
            den: 1
          } : (0, gm.kd)({
            num: cm * Om.codedHeight,
            den: Km * Om.codedWidth
          }),
          em = "ap4h" === Om.codec || "ap4x" === Om.codec,
          Fm = {
            muxer: this,
            track: mm,
            type: "video",
            info: {
              width: Om.codedWidth,
              height: Om.codedHeight,
              pixelAspectRatio: ym,
              decoderConfig: Om,
              requiresAnnexBTransformation: nm,
              hasAlphaChannel: em
            },
            timescale: Ym,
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
        return this.trackDatas.push(Fm), this.trackDatas.sort(((mm, xm) => mm.track.id - xm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Fm
      }
      getAudioTrackData(mm, xm, Qm) {
        const Om = this.trackDatas.find((xm => xm.track === mm));
        if (Om) return Om;
        (0, Xm.K)(Qm, mm.source._codec), (0, gm.L)(Qm), (0, gm.L)(Qm.decoderConfig);
        const nm = {
          ...Qm.decoderConfig
        };
        let cm = !1;
        if ("aac" === mm.source._codec && !nm.description) {
          if (!xm) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const mm = cQ(Ym.tempFromBytes(xm.data));
          if (!mm) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Qm = am.e[mm.samplingFrequencyIndex],
            Xm = am.b[mm.channelConfiguration];
          if (void 0 === Qm || void 0 === Xm) throw new Error("Invalid ADTS frame header.");
          nm.description = (0, am.h)({
            objectType: mm.objectType,
            outputSampleRate: Qm,
            outputNumberOfChannels: Xm
          }), cm = !0
        }
        if (!xm) {
          if ("ac3" === mm.source._codec || "eac3" === mm.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === mm.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Km = {
          muxer: this,
          track: mm,
          type: "audio",
          info: {
            numberOfChannels: Qm.decoderConfig.numberOfChannels,
            sampleRate: Qm.decoderConfig.sampleRate,
            decoderConfig: nm,
            requiresPcmTransformation: !this.isFragmented && Xm.l.includes(mm.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: cm,
            primingPacket: xm
          },
          timescale: nm.sampleRate,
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
        return this.trackDatas.push(Km), this.trackDatas.sort(((mm, xm) => mm.track.id - xm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Km
      }
      getSubtitleTrackData(mm, xm) {
        const Qm = this.trackDatas.find((xm => xm.track === mm));
        if (Qm) return Qm;
        (0, Xm.M)(xm), (0, gm.L)(xm), (0, gm.L)(xm.config);
        const am = {
          muxer: this,
          track: mm,
          type: "subtitle",
          info: {
            config: xm.config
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
        return this.trackDatas.push(am), this.trackDatas.sort(((mm, xm) => mm.track.id - xm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), am
      }
      async addEncodedVideoPacket(mm, xm, Qm) {
        const am = await this.mutex.acquire();
        try {
          const am = this.getVideoTrackData(mm, xm, Qm);
          let Xm = xm.data;
          if (am.info.requiresAnnexBTransformation) {
            const mm = [...(0, Vm.cb)(Xm)].map((mm => Xm.subarray(mm.offset, mm.offset + mm.length)));
            if (0 === mm.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Xm = (0, Vm.A)(mm, 4)
          }
          this.validateTimestamp(am.track, xm.timestamp, "key" === xm.type);
          const Om = this.createSampleForTrack(am, Xm, xm.timestamp, xm.duration, xm.type);
          await this.registerSample(am, Om)
        } finally {
          am()
        }
      }
      async addEncodedAudioPacket(mm, xm, Qm) {
        const am = await this.mutex.acquire();
        try {
          const am = this.getAudioTrackData(mm, xm, Qm);
          let Om = xm.data;
          if (am.info.requiresAdtsStripping) {
            const mm = cQ(Ym.tempFromBytes(Om));
            if (!mm) throw new Error("Expected ADTS frame, didn't get one.");
            const xm = null === mm.crcCheck ? 7 : 9;
            Om = Om.subarray(xm)
          }
          this.validateTimestamp(am.track, xm.timestamp, "key" === xm.type);
          let nm = xm.timestamp,
            gm = xm.duration;
          if (am.info.requiresPcmTransformation) {
            const mm = (0, Xm.H)(am.info.decoderConfig.codec).sampleSize * am.info.numberOfChannels;
            if (gm = Om.byteLength / mm / am.info.sampleRate, null !== am.info.expectedNextPcmPacketTimestamp) {
              const mm = nm - am.info.expectedNextPcmPacketTimestamp;
              if (mm < .01) nm = am.info.expectedNextPcmPacketTimestamp;
              else {
                const xm = await this.padWithSilence(am, am.info.expectedNextPcmPacketTimestamp, mm);
                nm = am.info.expectedNextPcmPacketTimestamp + xm
              }
            }
            am.info.expectedNextPcmPacketTimestamp = nm + gm
          }
          const cm = this.createSampleForTrack(am, Om, nm, gm, xm.type);
          await this.registerSample(am, cm)
        } finally {
          am()
        }
      }
      async padWithSilence(mm, xm, Qm) {
        const am = eQ(Qm, mm.timescale);
        if (Qm = am / mm.timescale, am > 0) {
          const {
            sampleSize: Om,
            silentValue: nm
          } = (0, Xm.H)(mm.info.decoderConfig.codec), gm = am * mm.info.numberOfChannels, Ym = new Uint8Array(Om * gm).fill(nm), cm = this.createSampleForTrack(mm, new Uint8Array(Ym.buffer), xm, Qm, "key");
          await this.registerSample(mm, cm)
        }
        return Qm
      }
      async addSubtitleCue(mm, xm, Qm) {
        const am = await this.mutex.acquire();
        try {
          const am = this.getSubtitleTrackData(mm, Qm);
          this.validateTimestamp(am.track, xm.timestamp, !0), "webvtt" === mm.source._codec && (am.cueQueue.push(xm), await this.processWebVTTCues(am, xm.timestamp))
        } finally {
          am()
        }
      }
      async processWebVTTCues(mm, xm) {
        for (; mm.cueQueue.length > 0;) {
          mm.lastCueEndTimestamp ??= Math.min(0, mm.cueQueue[0].timestamp);
          const Qm = new Set([]);
          for (const cm of mm.cueQueue)(0, gm.L)(cm.timestamp <= xm), (0, gm.L)(mm.lastCueEndTimestamp <= cm.timestamp + cm.duration), Qm.add(Math.max(cm.timestamp, mm.lastCueEndTimestamp)), Qm.add(cm.timestamp + cm.duration);
          const am = [...Qm].sort(((mm, xm) => mm - xm)),
            Xm = am[0],
            Om = am[1] ?? Xm;
          if (xm < Om) break;
          if (mm.lastCueEndTimestamp < Xm) {
            this.auxWriter.seek(0);
            const xm = Mx();
            this.auxBoxWriter.writeBox(xm);
            const Qm = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              am = this.createSampleForTrack(mm, Qm, mm.lastCueEndTimestamp, Xm - mm.lastCueEndTimestamp, "key");
            await this.registerSample(mm, am), mm.lastCueEndTimestamp = Xm
          }
          this.auxWriter.seek(0);
          for (let xm = 0; xm < mm.cueQueue.length; xm++) {
            const Qm = mm.cueQueue[xm];
            if (Qm.timestamp >= Om) break;
            um.h.lastIndex = 0;
            const am = um.h.test(Qm.text),
              nm = Qm.timestamp + Qm.duration;
            let gm = mm.cueToSourceId.get(Qm);
            if (void 0 === gm && Om < nm && (gm = mm.nextSourceId++, mm.cueToSourceId.set(Qm, gm)), Qm.notes) {
              const mm = Wx(Qm.notes);
              this.auxBoxWriter.writeBox(mm)
            }
            const Ym = ix(Qm.text, am ? Xm : null, Qm.identifier ?? null, Qm.settings ?? null, gm ?? null);
            this.auxBoxWriter.writeBox(Ym), nm === Om && mm.cueQueue.splice(xm--, 1)
          }
          const nm = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Ym = this.createSampleForTrack(mm, nm, Xm, Om - Xm, "key");
          await this.registerSample(mm, Ym), mm.lastCueEndTimestamp = Om
        }
      }
      createSampleForTrack(mm, xm, Qm, am, Xm) {
        return {
          timestamp: Qm,
          decodeTimestamp: Qm,
          duration: am,
          data: xm,
          size: xm.byteLength,
          type: Xm,
          timescaleUnitsToNextSample: eQ(am, mm.timescale)
        }
      }
      processTimestamps(mm, xm) {
        if (0 === mm.timestampProcessingQueue.length) return;
        if ("audio" === mm.type && mm.info.requiresPcmTransformation) {
          (0, gm.L)(!this.isFragmented), mm.startTimestampOffset ??= mm.timestampProcessingQueue[0].timestamp;
          let xm = 0;
          for (let Qm = 0; Qm < mm.timestampProcessingQueue.length; Qm++) {
            const am = mm.timestampProcessingQueue[Qm];
            xm += eQ(am.duration, mm.timescale)
          }
          if (0 === mm.timeToSampleTable.length) mm.timeToSampleTable.push({
            sampleCount: xm,
            sampleDelta: 1
          });
          else {
            (0, gm.gc)(mm.timeToSampleTable).sampleCount += xm
          }
          return void(mm.timestampProcessingQueue.length = 0)
        }
        const Qm = mm.timestampProcessingQueue.map((mm => mm.timestamp)).sort(((mm, xm) => mm - xm));
        this.isFragmented ? mm.startTimestampOffset ??= Math.min(Qm[0], 0) : mm.startTimestampOffset ??= Qm[0];
        for (let am = 0; am < mm.timestampProcessingQueue.length; am++) {
          const xm = mm.timestampProcessingQueue[am];
          xm.decodeTimestamp = Qm[am];
          const Xm = eQ(xm.timestamp - xm.decodeTimestamp, mm.timescale),
            Om = eQ(xm.duration, mm.timescale);
          if (null !== mm.lastTimescaleUnits) {
            (0, gm.L)(mm.lastSample);
            const Qm = eQ(xm.decodeTimestamp, mm.timescale, !1),
              am = Math.round(Qm - mm.lastTimescaleUnits);
            if ((0, gm.L)(am >= 0), mm.lastTimescaleUnits += am, mm.lastSample.timescaleUnitsToNextSample = am, !this.isFragmented) {
              let xm = (0, gm.gc)(mm.timeToSampleTable);
              if ((0, gm.L)(xm), 1 === xm.sampleCount) {
                xm.sampleDelta = am;
                const Qm = mm.timeToSampleTable[mm.timeToSampleTable.length - 2];
                Qm && Qm.sampleDelta === am && (Qm.sampleCount++, mm.timeToSampleTable.pop(), xm = Qm)
              } else xm.sampleDelta !== am && (xm.sampleCount--, mm.timeToSampleTable.push(xm = {
                sampleCount: 1,
                sampleDelta: am
              }));
              xm.sampleDelta === Om ? xm.sampleCount++ : mm.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Om
              });
              const Qm = (0, gm.gc)(mm.compositionTimeOffsetTable);
              (0, gm.L)(Qm), Qm.sampleCompositionTimeOffset === Xm ? Qm.sampleCount++ : mm.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Xm
              })
            }
          } else mm.lastTimescaleUnits = eQ(xm.decodeTimestamp, mm.timescale, !1), this.isFragmented || (mm.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Om
          }), mm.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Xm
          }));
          mm.lastSample = xm
        }
        if (mm.timestampProcessingQueue.length = 0, (0, gm.L)(mm.lastSample), (0, gm.L)(null !== mm.lastTimescaleUnits), void 0 !== xm && 0 === mm.lastSample.timescaleUnitsToNextSample) {
          (0, gm.L)("key" === xm.type);
          const Qm = eQ(xm.timestamp, mm.timescale, !1),
            am = Math.round(Qm - mm.lastTimescaleUnits);
          mm.lastSample.timescaleUnitsToNextSample = am
        }
      }
      async registerSample(mm, xm) {
        "key" === xm.type && this.processTimestamps(mm, xm), mm.timestampProcessingQueue.push(xm), this.isFragmented ? (mm.sampleQueue.push(xm), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(mm, xm) : await this.addSampleToTrack(mm, xm)
      }
      async addSampleToTrack(mm, xm) {
        if (!this.isFragmented && (mm.samples.push(xm), "reserve" === this.fastStart)) {
          const xm = mm.track.metadata.maximumPacketCount;
          if ((0, gm.L)(void 0 !== xm), mm.samples.length > xm) throw new Error(`Track #${mm.track.id} has already reached the maximum packet count (${xm}). Either add less packets or increase the maximum packet count.`)
        }
        let Qm = !1;
        if (mm.currentChunk) {
          mm.currentChunk.startTimestamp = Math.min(mm.currentChunk.startTimestamp, xm.timestamp);
          const am = xm.timestamp - mm.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Xm = this.trackDatas.every((Qm => {
              if (mm === Qm) return "key" === xm.type;
              const am = Qm.sampleQueue[0];
              return am ? "key" === am.type : Qm.closed
            }));
            am >= this.minimumFragmentDuration && Xm && xm.timestamp > this.maxWrittenTimestamp && (Qm = !0, await this.finalizeFragment())
          } else Qm = am >= .5
        } else Qm = !0;
        Qm && (mm.currentChunk && await this.finalizeCurrentChunk(mm), mm.currentChunk = {
          startTimestamp: xm.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, gm.L)(mm.currentChunk), mm.currentChunk.samples.push(xm), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, xm.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, xm.timestamp + xm.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, xm.timestamp))
      }
      async finalizeCurrentChunk(mm) {
        if ((0, gm.L)(!this.isFragmented), (0, gm.L)(this.writer), !mm.currentChunk) return;
        mm.finalizedChunks.push(mm.currentChunk), this.finalizedChunks.push(mm.currentChunk);
        let xm = mm.currentChunk.samples.length;
        if ("audio" === mm.type && mm.info.requiresPcmTransformation && (xm = mm.currentChunk.samples.reduce(((xm, Qm) => xm + eQ(Qm.duration, mm.timescale)), 0)), 0 !== mm.compactlyCodedChunkTable.length && (0, gm.gc)(mm.compactlyCodedChunkTable).samplesPerChunk === xm || mm.compactlyCodedChunkTable.push({
            firstChunk: mm.finalizedChunks.length,
            samplesPerChunk: xm
          }), "in-memory" !== this.fastStart) {
          mm.currentChunk.offset = this.writer.getPos();
          for (const xm of mm.currentChunk.samples)(0, gm.L)(xm.data), this.writer.write(xm.data), xm.data = null;
          await this.writer.flush()
        } else mm.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, gm.L)(this.isFragmented), mm || this.allTracksAreKnown()) mm: for (;;) {
          let xm = null,
            Qm = 1 / 0;
          for (const Xm of this.trackDatas) {
            if (!mm && 0 === Xm.sampleQueue.length && !Xm.closed) break mm;
            Xm.sampleQueue.length > 0 && Xm.sampleQueue[0].timestamp < Qm && (xm = Xm, Qm = Xm.sampleQueue[0].timestamp)
          }
          if (!xm) break;
          const am = xm.sampleQueue.shift();
          await this.addSampleToTrack(xm, am)
        }
      }
      async finalizeFragment() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, gm.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const mm = this.initBoxWriter ?? this.boxWriter;
          (0, gm.L)(mm), this.formatOptions.onMoov && mm.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const xm = Mm(this);
          if (mm.writeBox(xm), this.formatOptions.onMoov) {
            const {
              data: xm,
              start: Qm
            } = mm.writer.stopTrackingWrites();
            this.formatOptions.onMoov(xm, Qm)
          }
          if (this.isCmaf) {
            (0, gm.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new tm(this.writer);
            const mm = this.boxWriter.measureBox(Bm()),
              xm = this.boxWriter.measureBox(pm(this, 0));
            this.segmentHeaderSize = mm + xm, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, gm.L)(this.writer), (0, gm.L)(this.boxWriter);
        const xm = this.trackDatas.filter((mm => mm.currentChunk));
        if (0 === xm.length) return void(mm && await this.writer.flush());
        const Qm = this.nextFragmentNumber++,
          am = hx(Qm, xm),
          Xm = this.writer.getPos(),
          Om = Xm + this.boxWriter.measureBox(am);
        let nm = Om + 8,
          Ym = 1 / 0;
        for (let Fm = 0; Fm < xm.length; Fm++) {
          const mm = xm[Fm];
          (0, gm.L)(mm.currentChunk), (0, gm.L)(null !== mm.startTimestampOffset), mm.currentChunk.offset = nm, mm.currentChunk.moofOffset = Xm, mm.currentChunk.trafIndex = Fm, mm.currentChunk.startTimestamp -= mm.startTimestampOffset;
          for (const xm of mm.currentChunk.samples) nm += xm.size, xm.timestamp -= mm.startTimestampOffset, xm.decodeTimestamp -= mm.startTimestampOffset;
          Ym = Math.min(Ym, mm.currentChunk.startTimestamp)
        }
        const cm = nm - Om,
          Km = cm >= 2 ** 32;
        if (Km)
          for (const gm of xm) gm.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const ym = hx(Qm, xm);
        if (this.boxWriter.writeBox(ym), this.formatOptions.onMoof) {
          const {
            data: mm,
            start: xm
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(mm, xm, Ym)
        }(0, gm.L)(this.writer.getPos() === Om), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const em = lm(Km);
        em.size = cm, this.boxWriter.writeBox(em), this.writer.seek(Om + (Km ? 16 : 8));
        for (const gm of xm)
          for (const mm of gm.currentChunk.samples) this.writer.write(mm.data), mm.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: mm,
            start: xm
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(mm, xm)
        }
        for (const gm of xm) gm.finalizedChunks.push(gm.currentChunk), this.finalizedChunks.push(gm.currentChunk), gm.currentChunk = null;
        mm && await this.writer.flush()
      }
      async registerSampleFastStartReserve(mm, xm) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(mm, xm)) : mm.sampleQueue.push(xm)
      }
      async createFastStartReserveMdat() {
        (0, gm.L)(this.writer), (0, gm.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const mm = Mm(this),
          xm = this.boxWriter.measureBox(mm) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, gm.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + xm), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = lm(!0), this.boxWriter.writeBox(this.mdat);
        for (const Qm of this.trackDatas) {
          for (const mm of Qm.sampleQueue) await this.addSampleToTrack(Qm, mm);
          Qm.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, gm.L)("reserve" === this.fastStart);
        let mm = 0;
        for (const xm of this.trackDatas) {
          const Qm = xm.track.metadata.maximumPacketCount;
          (0, gm.L)(void 0 !== Qm), mm += 8 * Math.ceil(2 / 3 * Qm), mm += 4 * Qm, mm += 8 * Math.ceil(2 / 3 * Qm), mm += 12 * Math.ceil(2 / 3 * Qm), mm += 4 * Qm, mm += 8 * Qm
        }
        return mm
      }
      async onTrackClose(mm) {
        const xm = await this.mutex.acquire(),
          Qm = this.trackDatas.find((xm => xm.track === mm));
        Qm && (Qm.closed = !0, "subtitle" === Qm.type && "webvtt" === mm.source._codec && await this.processWebVTTCues(Qm, 1 / 0), this.processTimestamps(Qm)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), xm()
      }
      ensureOneEnabledTrack() {
        for (const mm of ["video", "audio", "subtitle"]) {
          const xm = this.trackDatas.filter((xm => xm.type === mm));
          if (0 === xm.length) continue;
          if (!xm.some((mm => !1 !== mm.track.metadata.disposition?.default))) {
            const mm = xm[0];
            mm.track.metadata.disposition = {
              ...mm.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, gm.L)(this.isFragmented);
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
        for (const Qm of this.trackDatas) Qm.closed = !0, "subtitle" === Qm.type && "webvtt" === Qm.track.source._codec && await this.processWebVTTCues(Qm, 1 / 0), this.processTimestamps(Qm);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Qm of this.trackDatas) {
            await this.finalizeCurrentChunk(Qm);
            const mm = FQ(Qm);
            if (mm > 0) {
              let xm = 0;
              for (const mm of Qm.samples) xm += mm.size;
              Qm.avgBitrate = Math.round(8 * xm / mm)
            } else Qm.avgBitrate = 0;
            let xm = 0,
              am = 0,
              Xm = 0;
            for (let Om = 0; Om < Qm.samples.length; Om++) {
              const mm = Qm.samples[Om];
              for (am += mm.size; mm.decodeTimestamp - Qm.samples[xm].decodeTimestamp >= 1;) am -= Qm.samples[xm].size, xm++;
              Xm = Math.max(Xm, am)
            }
            if (Qm.maxBitrate = 8 * Xm, null !== Qm.startTimestampOffset)
              for (let Om = 0; Om < Qm.samples.length; Om++) {
                const mm = Qm.samples[Om];
                mm.timestamp -= Qm.startTimestampOffset, mm.decodeTimestamp -= Qm.startTimestampOffset
              }
          }
        if ((0, gm.L)(this.writer), (0, gm.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let mm;
          this.mdat = lm(!1);
          for (let Qm = 0; Qm < 2; Qm++) {
            const xm = Mm(this),
              Qm = this.boxWriter.measureBox(xm);
            mm = this.boxWriter.measureBox(this.mdat);
            let am = this.writer.getPos() + Qm + mm;
            for (const Xm of this.finalizedChunks) {
              Xm.offset = am;
              for (const {
                  data: xm
                }
                of Xm.samples)(0, gm.L)(xm), am += xm.byteLength, mm += xm.byteLength
            }
            if (am < 2 ** 32) break;
            mm >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const xm = Mm(this);
          if (this.boxWriter.writeBox(xm), this.formatOptions.onMoov) {
            const {
              data: mm,
              start: xm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(mm, xm)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = mm, this.boxWriter.writeBox(this.mdat);
          for (const Qm of this.finalizedChunks)
            for (const mm of Qm.samples)(0, gm.L)(mm.data), this.writer.write(mm.data), mm.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: mm,
              start: xm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(mm, xm)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const mm = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Bm()), this.boxWriter.writeBox(pm(this, mm))
          } else {
            const mm = this.writer.getPos(),
              Qm = (xm = this.trackDatas, Im("mfra", void 0, [...xm.map(px), lx()]));
            this.boxWriter.writeBox(Qm);
            const am = this.writer.getPos() - mm;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(am)
          }
        else {
          (0, gm.L)(this.mdat);
          const mm = this.boxWriter.offsets.get(this.mdat);
          (0, gm.L)(void 0 !== mm);
          const xm = this.writer.getPos() - mm;
          if (this.mdat.size = xm, this.mdat.largeSize = xm >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: mm,
              start: xm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(mm, xm)
          }
          const Qm = Mm(this);
          if ("reserve" === this.fastStart) {
            (0, gm.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Qm);
            const mm = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: mm
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Qm);
          if (this.formatOptions.onMoov) {
            const {
              data: mm,
              start: xm
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(mm, xm)
          }
        }
        var xm;
        mm()
      }
    }
    class VQ {
      constructor(mm) {
        this.value = mm
      }
    }
    class DQ {
      constructor(mm) {
        this.value = mm
      }
    }
    class uQ {
      constructor(mm) {
        this.value = mm
      }
    }
    class PQ {
      constructor(mm) {
        this.value = mm
      }
    }
    var tQ;
    ! function(mm) {
      mm[mm.EBML = 440786851] = "EBML", mm[mm.EBMLVersion = 17030] = "EBMLVersion", mm[mm.EBMLReadVersion = 17143] = "EBMLReadVersion", mm[mm.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", mm[mm.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", mm[mm.DocType = 17026] = "DocType", mm[mm.DocTypeVersion = 17031] = "DocTypeVersion", mm[mm.DocTypeReadVersion = 17029] = "DocTypeReadVersion", mm[mm.Void = 236] = "Void", mm[mm.Segment = 408125543] = "Segment", mm[mm.SeekHead = 290298740] = "SeekHead", mm[mm.Seek = 19899] = "Seek", mm[mm.SeekID = 21419] = "SeekID", mm[mm.SeekPosition = 21420] = "SeekPosition", mm[mm.Duration = 17545] = "Duration", mm[mm.Info = 357149030] = "Info", mm[mm.TimestampScale = 2807729] = "TimestampScale", mm[mm.MuxingApp = 19840] = "MuxingApp", mm[mm.WritingApp = 22337] = "WritingApp", mm[mm.Tracks = 374648427] = "Tracks", mm[mm.TrackEntry = 174] = "TrackEntry", mm[mm.TrackNumber = 215] = "TrackNumber", mm[mm.TrackUID = 29637] = "TrackUID", mm[mm.TrackType = 131] = "TrackType", mm[mm.FlagEnabled = 185] = "FlagEnabled", mm[mm.FlagDefault = 136] = "FlagDefault", mm[mm.FlagForced = 21930] = "FlagForced", mm[mm.FlagOriginal = 21934] = "FlagOriginal", mm[mm.FlagHearingImpaired = 21931] = "FlagHearingImpaired", mm[mm.FlagVisualImpaired = 21932] = "FlagVisualImpaired", mm[mm.FlagCommentary = 21935] = "FlagCommentary", mm[mm.FlagLacing = 156] = "FlagLacing", mm[mm.Name = 21358] = "Name", mm[mm.Language = 2274716] = "Language", mm[mm.LanguageBCP47 = 2274717] = "LanguageBCP47", mm[mm.CodecID = 134] = "CodecID", mm[mm.CodecPrivate = 25506] = "CodecPrivate", mm[mm.CodecDelay = 22186] = "CodecDelay", mm[mm.SeekPreRoll = 22203] = "SeekPreRoll", mm[mm.DefaultDuration = 2352003] = "DefaultDuration", mm[mm.Video = 224] = "Video", mm[mm.PixelWidth = 176] = "PixelWidth", mm[mm.PixelHeight = 186] = "PixelHeight", mm[mm.DisplayWidth = 21680] = "DisplayWidth", mm[mm.DisplayHeight = 21690] = "DisplayHeight", mm[mm.DisplayUnit = 21682] = "DisplayUnit", mm[mm.AlphaMode = 21440] = "AlphaMode", mm[mm.Audio = 225] = "Audio", mm[mm.SamplingFrequency = 181] = "SamplingFrequency", mm[mm.Channels = 159] = "Channels", mm[mm.BitDepth = 25188] = "BitDepth", mm[mm.SimpleBlock = 163] = "SimpleBlock", mm[mm.BlockGroup = 160] = "BlockGroup", mm[mm.Block = 161] = "Block", mm[mm.BlockAdditions = 30113] = "BlockAdditions", mm[mm.BlockMore = 166] = "BlockMore", mm[mm.BlockAdditional = 165] = "BlockAdditional", mm[mm.BlockAddID = 238] = "BlockAddID", mm[mm.BlockDuration = 155] = "BlockDuration", mm[mm.ReferenceBlock = 251] = "ReferenceBlock", mm[mm.Cluster = 524531317] = "Cluster", mm[mm.Timestamp = 231] = "Timestamp", mm[mm.Cues = 475249515] = "Cues", mm[mm.CuePoint = 187] = "CuePoint", mm[mm.CueTime = 179] = "CueTime", mm[mm.CueTrackPositions = 183] = "CueTrackPositions", mm[mm.CueTrack = 247] = "CueTrack", mm[mm.CueClusterPosition = 241] = "CueClusterPosition", mm[mm.Colour = 21936] = "Colour", mm[mm.MatrixCoefficients = 21937] = "MatrixCoefficients", mm[mm.TransferCharacteristics = 21946] = "TransferCharacteristics", mm[mm.Primaries = 21947] = "Primaries", mm[mm.Range = 21945] = "Range", mm[mm.Projection = 30320] = "Projection", mm[mm.ProjectionType = 30321] = "ProjectionType", mm[mm.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", mm[mm.ProjectionPosePitch = 30324] = "ProjectionPosePitch", mm[mm.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", mm[mm.Attachments = 423732329] = "Attachments", mm[mm.AttachedFile = 24999] = "AttachedFile", mm[mm.FileDescription = 18046] = "FileDescription", mm[mm.FileName = 18030] = "FileName", mm[mm.FileMediaType = 18016] = "FileMediaType", mm[mm.FileData = 18012] = "FileData", mm[mm.FileUID = 18094] = "FileUID", mm[mm.Chapters = 272869232] = "Chapters", mm[mm.Tags = 307544935] = "Tags", mm[mm.Tag = 29555] = "Tag", mm[mm.Targets = 25536] = "Targets", mm[mm.TargetTypeValue = 26826] = "TargetTypeValue", mm[mm.TargetType = 25546] = "TargetType", mm[mm.TagTrackUID = 25541] = "TagTrackUID", mm[mm.TagEditionUID = 25545] = "TagEditionUID", mm[mm.TagChapterUID = 25540] = "TagChapterUID", mm[mm.TagAttachmentUID = 25542] = "TagAttachmentUID", mm[mm.SimpleTag = 26568] = "SimpleTag", mm[mm.TagName = 17827] = "TagName", mm[mm.TagLanguage = 17530] = "TagLanguage", mm[mm.TagString = 17543] = "TagString", mm[mm.TagBinary = 17541] = "TagBinary", mm[mm.ContentEncodings = 28032] = "ContentEncodings", mm[mm.ContentEncoding = 25152] = "ContentEncoding", mm[mm.ContentEncodingOrder = 20529] = "ContentEncodingOrder", mm[mm.ContentEncodingScope = 20530] = "ContentEncodingScope", mm[mm.ContentCompression = 20532] = "ContentCompression", mm[mm.ContentCompAlgo = 16980] = "ContentCompAlgo", mm[mm.ContentCompSettings = 16981] = "ContentCompSettings", mm[mm.ContentEncryption = 20533] = "ContentEncryption"
    }(tQ || (tQ = {}));
    tQ.EBML, tQ.Segment, tQ.SeekHead, tQ.Info, tQ.Cluster, tQ.Tracks, tQ.Cues, tQ.Attachments, tQ.Chapters, tQ.Tags;
    const JQ = mm => mm < 256 ? 1 : mm < 65536 ? 2 : mm < 1 << 24 ? 3 : mm < 2 ** 32 ? 4 : mm < 2 ** 40 ? 5 : 6,
      AQ = mm => mm < 256n ? 1 : mm < 65536n ? 2 : mm < 1n << 24n ? 3 : mm < 1n << 32n ? 4 : mm < 1n << 40n ? 5 : mm < 1n << 48n ? 6 : mm < 1n << 56n ? 7 : 8,
      ZQ = mm => mm >= -64 && mm < 64 ? 1 : mm >= -8192 && mm < 8192 ? 2 : mm >= -1048576 && mm < 1 << 20 ? 3 : mm >= -(1 << 27) && mm < 1 << 27 ? 4 : mm >= -(2 ** 34) && mm < 2 ** 34 ? 5 : 6;
    class kQ {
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
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JQ(mm),
          Qm = 0;
        switch (xm) {
          case 6:
            this.helperView.setUint8(Qm++, mm / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Qm++, mm / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Qm++, mm >> 24);
          case 3:
            this.helperView.setUint8(Qm++, mm >> 16);
          case 2:
            this.helperView.setUint8(Qm++, mm >> 8);
          case 1:
            this.helperView.setUint8(Qm++, mm);
            break;
          default:
            throw new Error("Bad unsigned int size " + xm)
        }
        this.writer.write(this.helper.subarray(0, Qm))
      }
      writeUnsignedBigInt(mm) {
        let xm = 0;
        for (let Qm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AQ(mm)) - 1; Qm >= 0; Qm--) this.helperView.setUint8(xm++, Number(mm >> BigInt(8 * Qm) & 0xffn));
        this.writer.write(this.helper.subarray(0, xm))
      }
      writeSignedInt(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZQ(mm);
        mm < 0 && (mm += 2 ** (8 * xm)), this.writeUnsignedInt(mm, xm)
      }
      writeVarInt(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (mm => {
            if (mm < 127) return 1;
            if (mm < 16383) return 2;
            if (mm < 2097151) return 3;
            if (mm < 268435455) return 4;
            if (mm < 2 ** 35 - 1) return 5;
            if (mm < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + mm)
          })(mm),
          Qm = 0;
        switch (xm) {
          case 1:
            this.helperView.setUint8(Qm++, 128 | mm);
            break;
          case 2:
            this.helperView.setUint8(Qm++, 64 | mm >> 8), this.helperView.setUint8(Qm++, mm);
            break;
          case 3:
            this.helperView.setUint8(Qm++, 32 | mm >> 16), this.helperView.setUint8(Qm++, mm >> 8), this.helperView.setUint8(Qm++, mm);
            break;
          case 4:
            this.helperView.setUint8(Qm++, 16 | mm >> 24), this.helperView.setUint8(Qm++, mm >> 16), this.helperView.setUint8(Qm++, mm >> 8), this.helperView.setUint8(Qm++, mm);
            break;
          case 5:
            this.helperView.setUint8(Qm++, 8 | mm / 2 ** 32 & 7), this.helperView.setUint8(Qm++, mm >> 24), this.helperView.setUint8(Qm++, mm >> 16), this.helperView.setUint8(Qm++, mm >> 8), this.helperView.setUint8(Qm++, mm);
            break;
          case 6:
            this.helperView.setUint8(Qm++, 4 | mm / 2 ** 40 & 3), this.helperView.setUint8(Qm++, mm / 2 ** 32 | 0), this.helperView.setUint8(Qm++, mm >> 24), this.helperView.setUint8(Qm++, mm >> 16), this.helperView.setUint8(Qm++, mm >> 8), this.helperView.setUint8(Qm++, mm);
            break;
          default:
            throw new Error("Bad EBML varint size " + xm)
        }
        this.writer.write(this.helper.subarray(0, Qm))
      }
      writeAsciiString(mm) {
        this.writer.write(new Uint8Array(mm.split("").map((mm => mm.charCodeAt(0)))))
      }
      writeEBML(mm) {
        if (null !== mm)
          if (mm instanceof Uint8Array) this.writer.write(mm);
          else if (Array.isArray(mm))
          for (const xm of mm) this.writeEBML(xm);
        else if (this.offsets.set(mm, this.writer.getPos()), this.writeUnsignedInt(mm.id), Array.isArray(mm.data)) {
          const xm = this.writer.getPos(),
            Qm = -1 === mm.size ? 1 : mm.size ?? 4; - 1 === mm.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Qm);
          const am = this.writer.getPos();
          if (this.dataOffsets.set(mm, am), this.writeEBML(mm.data), -1 !== mm.size) {
            const mm = this.writer.getPos() - am,
              Xm = this.writer.getPos();
            this.writer.seek(xm), this.writeVarInt(mm, Qm), this.writer.seek(Xm)
          }
        } else if ("number" === typeof mm.data) {
          const xm = mm.size ?? JQ(mm.data);
          this.writeVarInt(xm), this.writeUnsignedInt(mm.data, xm)
        } else if ("bigint" === typeof mm.data) {
          const xm = mm.size ?? AQ(mm.data);
          this.writeVarInt(xm), this.writeUnsignedBigInt(mm.data, xm)
        } else if ("string" === typeof mm.data) this.writeVarInt(mm.data.length), this.writeAsciiString(mm.data);
        else if (mm.data instanceof Uint8Array) this.writeVarInt(mm.data.byteLength, mm.size), this.writer.write(mm.data);
        else if (mm.data instanceof VQ) this.writeVarInt(4), this.writeFloat32(mm.data.value);
        else if (mm.data instanceof DQ) this.writeVarInt(8), this.writeFloat64(mm.data.value);
        else if (mm.data instanceof uQ) {
          const xm = mm.size ?? ZQ(mm.data.value);
          this.writeVarInt(xm), this.writeSignedInt(mm.data.value, xm)
        } else if (mm.data instanceof PQ) {
          const xm = gm.pd.encode(mm.data.value);
          this.writeVarInt(xm.length), this.writer.write(xm)
        } else(0, gm.J)(mm.data)
      }
    }
    const oQ = {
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
    const SQ = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class TQ extends bm {
      constructor(mm, xm) {
        super(mm), this.trackDatas = [], this.allTracksKnown = (0, gm.Ec)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = xm
      }
      async start() {
        const mm = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new kQ(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const xm of this.output.tracks) xm.isVideoTrack() && xm.metadata.decoderConfig ? this.getVideoTrackData(xm, xm.metadata.primingPacket ?? null, {
          decoderConfig: xm.metadata.decoderConfig
        }) : xm.isAudioTrack() && xm.metadata.decoderConfig && this.getAudioTrackData(xm, xm.metadata.primingPacket ?? null, {
          decoderConfig: xm.metadata.decoderConfig
        });
        mm()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const mm = {
          id: tQ.EBML,
          data: [{
            id: tQ.EBMLVersion,
            data: 1
          }, {
            id: tQ.EBMLReadVersion,
            data: 1
          }, {
            id: tQ.EBMLMaxIDLength,
            data: 4
          }, {
            id: tQ.EBMLMaxSizeLength,
            data: 8
          }, {
            id: tQ.DocType,
            data: this.format instanceof BQ ? "webm" : "matroska"
          }, {
            id: tQ.DocTypeVersion,
            data: 4
          }, {
            id: tQ.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(mm), this.format._options.onEbmlHeader) {
          const {
            data: mm,
            start: xm
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(mm, xm)
        }
      }
      maybeCreateSeekHead(mm) {
        if (this.format._options.appendOnly) return;
        const xm = new Uint8Array([28, 83, 187, 107]),
          Qm = new Uint8Array([21, 73, 169, 102]),
          am = new Uint8Array([22, 84, 174, 107]),
          Xm = new Uint8Array([25, 65, 164, 105]),
          Om = new Uint8Array([18, 84, 195, 103]),
          nm = {
            id: tQ.SeekHead,
            data: [{
              id: tQ.Seek,
              data: [{
                id: tQ.SeekID,
                data: Qm
              }, {
                id: tQ.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: tQ.Seek,
              data: [{
                id: tQ.SeekID,
                data: am
              }, {
                id: tQ.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: tQ.Seek,
              data: [{
                id: tQ.SeekID,
                data: Xm
              }, {
                id: tQ.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: tQ.Seek,
              data: [{
                id: tQ.SeekID,
                data: Om
              }, {
                id: tQ.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: tQ.Seek,
              data: [{
                id: tQ.SeekID,
                data: xm
              }, {
                id: tQ.SeekPosition,
                size: 5,
                data: mm ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = nm
      }
      createSegmentInfo() {
        const mm = {
          id: tQ.Duration,
          data: new DQ(0)
        };
        this.segmentDuration = mm;
        const xm = {
          id: tQ.Info,
          data: [{
            id: tQ.TimestampScale,
            data: 1e6
          }, {
            id: tQ.MuxingApp,
            data: Pm.e
          }, {
            id: tQ.WritingApp,
            data: Pm.e
          }, this.format._options.appendOnly ? null : mm]
        };
        this.segmentInfo = xm
      }
      createTracks() {
        const mm = {
          id: tQ.Tracks,
          data: []
        };
        this.tracksElement = mm;
        for (const xm of this.trackDatas) {
          let Qm = oQ[xm.track.source._codec];
          (0, gm.L)(Qm), "audio" === xm.type && "dts" === xm.track.source._codec && ("dtse" === xm.info.decoderConfig.codec ? Qm = "A_DTS/EXPRESS" : "dtsl" === xm.info.decoderConfig.codec && (Qm = "A_DTS/LOSSLESS"));
          let am = 0;
          if ("audio" === xm.type && "opus" === xm.track.source._codec) {
            am = 8e7;
            const mm = xm.info.decoderConfig.description;
            if (mm) {
              const xm = (0, gm.yd)(mm),
                Qm = (0, Vm.tb)(xm);
              am = Math.round(Qm.preSkip / Xm.h * 1e9)
            }
          }
          mm.data.push({
            id: tQ.TrackEntry,
            data: [{
              id: tQ.TrackNumber,
              data: xm.track.id
            }, {
              id: tQ.TrackUID,
              data: xm.track.id
            }, {
              id: tQ.TrackType,
              data: SQ[xm.type]
            }, !1 === xm.track.metadata.disposition?.default ? {
              id: tQ.FlagDefault,
              data: 0
            } : null, xm.track.metadata.disposition?.forced ? {
              id: tQ.FlagForced,
              data: 1
            } : null, xm.track.metadata.disposition?.hearingImpaired ? {
              id: tQ.FlagHearingImpaired,
              data: 1
            } : null, xm.track.metadata.disposition?.visuallyImpaired ? {
              id: tQ.FlagVisualImpaired,
              data: 1
            } : null, xm.track.metadata.disposition?.original ? {
              id: tQ.FlagOriginal,
              data: 1
            } : null, xm.track.metadata.disposition?.commentary ? {
              id: tQ.FlagCommentary,
              data: 1
            } : null, {
              id: tQ.FlagLacing,
              data: 0
            }, {
              id: tQ.Language,
              data: xm.track.metadata.languageCode ?? gm.B
            }, {
              id: tQ.CodecID,
              data: Qm
            }, xm.codecPrivate ? {
              id: tQ.CodecPrivate,
              data: (0, gm.yd)(xm.codecPrivate)
            } : null, am > 0 ? {
              id: tQ.SeekPreRoll,
              data: am
            } : null, void 0 !== xm.track.metadata.name ? {
              id: tQ.Name,
              data: new PQ(xm.track.metadata.name)
            } : null, "video" === xm.type ? this.videoSpecificTrackInfo(xm) : null, "audio" === xm.type ? this.audioSpecificTrackInfo(xm) : null, "subtitle" === xm.type ? this.subtitleSpecificTrackInfo(xm) : null]
          })
        }
      }
      videoSpecificTrackInfo(mm) {
        const {
          frameRate: xm,
          transformationMatrix: Qm
        } = mm.track.metadata, am = [xm ? {
          id: tQ.DefaultDuration,
          data: 1e9 / xm
        } : null];
        let Xm, Om, nm;
        if (Qm) {
          Xm = (0, gm.ib)(Qm);
          const mm = (0, gm.rc)((0, gm.Qc)(-Xm), Qm);
          Om = Math.sign(mm[0]), nm = Math.sign(mm[4]), -1 === nm && (nm = 1, Om = -Om, Xm = (0, gm.uc)(Xm + 180))
        } else Xm = mm.track.metadata.rotation ?? 0, Om = mm.track.metadata.flip ? -1 : 1, nm = 1;
        const Ym = Xm ? (0, gm.uc)(-1 === Om ? Xm : -Xm) : 0,
          cm = Math.round(Math.acos(Om) * gm.t),
          Km = Math.round(Math.acos(nm) * gm.t),
          ym = !!mm.info.aspectRatio && mm.info.aspectRatio.num * mm.info.height !== mm.info.aspectRatio.den * mm.info.width,
          em = mm.info.decoderConfig.colorSpace,
          Fm = {
            id: tQ.Video,
            data: [{
              id: tQ.PixelWidth,
              data: mm.info.width
            }, {
              id: tQ.PixelHeight,
              data: mm.info.height
            }, ym ? {
              id: tQ.DisplayWidth,
              data: mm.info.aspectRatio.num
            } : null, ym ? {
              id: tQ.DisplayHeight,
              data: mm.info.aspectRatio.den
            } : null, ym ? {
              id: tQ.DisplayUnit,
              data: 3
            } : null, mm.info.alphaMode ? {
              id: tQ.AlphaMode,
              data: 1
            } : null, (0, gm.cb)(em) ? null : {
              id: tQ.Colour,
              data: [{
                id: tQ.MatrixCoefficients,
                data: null != em?.matrix ? gm.p[em.matrix] : 2
              }, {
                id: tQ.TransferCharacteristics,
                data: null != em?.transfer ? gm.z[em.transfer] : 2
              }, {
                id: tQ.Primaries,
                data: null != em?.primaries ? gm.e[em.primaries] : 2
              }, {
                id: tQ.Range,
                data: null != em?.fullRange ? em.fullRange ? 2 : 1 : 0
              }]
            }, Ym || cm || Km ? {
              id: tQ.Projection,
              data: [{
                id: tQ.ProjectionType,
                data: 0
              }, cm ? {
                id: tQ.ProjectionPoseYaw,
                data: new VQ(cm)
              } : null, Km ? {
                id: tQ.ProjectionPosePitch,
                data: new VQ(Km)
              } : null, Ym ? {
                id: tQ.ProjectionPoseRoll,
                data: new VQ((Ym + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return am.push(Fm), am
      }
      audioSpecificTrackInfo(mm) {
        const xm = Xm.l.includes(mm.track.source._codec) ? (0, Xm.H)(mm.track.source._codec) : null;
        return [{
          id: tQ.Audio,
          data: [{
            id: tQ.SamplingFrequency,
            data: new VQ(mm.info.sampleRate)
          }, {
            id: tQ.Channels,
            data: mm.info.numberOfChannels
          }, xm ? {
            id: tQ.BitDepth,
            data: 8 * xm.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(mm) {
        return []
      }
      maybeCreateTags() {
        const mm = [],
          xm = (xm, Qm) => {
            mm.push({
              id: tQ.SimpleTag,
              data: [{
                id: tQ.TagName,
                data: new PQ(xm)
              }, "string" === typeof Qm ? {
                id: tQ.TagString,
                data: new PQ(Qm)
              } : {
                id: tQ.TagBinary,
                data: Qm
              }]
            })
          },
          Qm = this.output._metadataTags,
          am = new Set;
        for (const {
            key: Xm,
            value: Om
          }
          of(0, gm.fc)(Qm)) switch (Xm) {
          case "title":
            xm("TITLE", Om), am.add("TITLE");
            break;
          case "description":
            xm("DESCRIPTION", Om), am.add("DESCRIPTION");
            break;
          case "artist":
            xm("ARTIST", Om), am.add("ARTIST");
            break;
          case "album":
            xm("ALBUM", Om), am.add("ALBUM");
            break;
          case "albumArtist":
            xm("ALBUM_ARTIST", Om), am.add("ALBUM_ARTIST");
            break;
          case "genre":
            xm("GENRE", Om), am.add("GENRE");
            break;
          case "beatsPerMinute":
            xm("BPM", Om.toString()), am.add("BPM");
            break;
          case "comment":
            xm("COMMENT", Om), am.add("COMMENT");
            break;
          case "lyrics":
            xm("LYRICS", Om), am.add("LYRICS");
            break;
          case "date":
            xm("DATE", Om.toISOString().slice(0, 10)), am.add("DATE");
            break;
          case "trackNumber":
            xm("PART_NUMBER", void 0 !== Qm.tracksTotal ? `${Om}/${Qm.tracksTotal}` : Om.toString()), am.add("PART_NUMBER");
            break;
          case "discNumber":
            xm("DISC", void 0 !== Qm.discsTotal ? `${Om}/${Qm.discsTotal}` : Om.toString()), am.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, gm.J)(Xm)
        }
        if (Qm.raw)
          for (const Xm in Qm.raw) {
            const mm = Qm.raw[Xm];
            null == mm || am.has(Xm) || ("string" === typeof mm || mm instanceof Uint8Array) && xm(Xm, mm)
          }
        0 !== mm.length && (this.tagsElement = {
          id: tQ.Tags,
          data: [{
            id: tQ.Tag,
            data: [{
              id: tQ.Targets,
              data: [{
                id: tQ.TargetTypeValue,
                data: 50
              }, {
                id: tQ.TargetType,
                data: "MOVIE"
              }]
            }, ...mm]
          }]
        })
      }
      maybeCreateAttachments() {
        const mm = this.output._metadataTags,
          xm = [],
          Qm = new Set,
          am = mm.images ?? [];
        for (const Xm of am) {
          let mm, am = Xm.name;
          if (void 0 === am) {
            am = ("coverFront" === Xm.kind ? "cover" : "coverBack" === Xm.kind ? "back" : "image") + ((0, gm.ub)(Xm.mimeType) ?? "")
          }
          for (;;) {
            mm = 0n;
            for (let xm = 0; xm < 8; xm++) mm <<= 8n, mm |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== mm && !Qm.has(mm)) break
          }
          Qm.add(mm), xm.push({
            id: tQ.AttachedFile,
            data: [void 0 !== Xm.description ? {
              id: tQ.FileDescription,
              data: new PQ(Xm.description)
            } : null, {
              id: tQ.FileName,
              data: new PQ(am)
            }, {
              id: tQ.FileMediaType,
              data: Xm.mimeType
            }, {
              id: tQ.FileData,
              data: Xm.data
            }, {
              id: tQ.FileUID,
              data: mm
            }]
          })
        }
        for (const [Xm, Om] of Object.entries(mm.raw ?? {})) {
          if (!(Om instanceof Fm.e)) continue;
          /^\d+$/.test(Xm) && (am.find((mm => mm.mimeType === Om.mimeType && (0, gm.Bd)(mm.data, Om.data))) || xm.push({
            id: tQ.AttachedFile,
            data: [void 0 !== Om.description ? {
              id: tQ.FileDescription,
              data: new PQ(Om.description)
            } : null, {
              id: tQ.FileName,
              data: new PQ(Om.name ?? "")
            }, {
              id: tQ.FileMediaType,
              data: Om.mimeType ?? ""
            }, {
              id: tQ.FileData,
              data: Om.data
            }, {
              id: tQ.FileUID,
              data: BigInt(Xm)
            }]
          }))
        }
        0 !== xm.length && (this.attachmentsElement = {
          id: tQ.Attachments,
          data: xm
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const mm = {
          id: tQ.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = mm, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(mm), this.format._options.onSegmentHeader) {
          const {
            data: mm,
            start: xm
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(mm, xm)
        }
      }
      createCues() {
        this.cues = {
          id: tQ.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, gm.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const mm of this.output.tracks)
          if (!mm.source._closed && !this.trackDatas.some((xm => xm.track === mm))) return !1;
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
          let xm = (mm.hasVideo ? "video/" : mm.hasAudio ? "audio/" : "application/") + (mm.isWebM ? "webm" : "x-matroska");
          mm.codecStrings.length > 0 && (xm += `; codecs="${[...new Set(mm.codecStrings.filter(Boolean))].join(", ")}"`);
          return xm
        })({
          isWebM: this.format instanceof BQ,
          hasVideo: this.trackDatas.some((mm => "video" === mm.type)),
          hasAudio: this.trackDatas.some((mm => "audio" === mm.type)),
          codecStrings: mm
        })
      }
      getVideoTrackData(mm, xm, Qm) {
        const am = this.trackDatas.find((xm => xm.track === mm));
        if (am) return am;
        (0, Xm.Q)(Qm, mm.source._codec), (0, gm.L)(Qm), (0, gm.L)(Qm.decoderConfig), (0, gm.L)(void 0 !== Qm.decoderConfig.codedWidth), (0, gm.L)(void 0 !== Qm.decoderConfig.codedHeight);
        const Om = Qm.decoderConfig.displayAspectWidth,
          nm = Qm.decoderConfig.displayAspectHeight,
          Ym = void 0 === Om || void 0 === nm ? null : (0, gm.kd)({
            num: Om,
            den: nm
          }),
          cm = {
            track: mm,
            type: "video",
            info: {
              width: Qm.decoderConfig.codedWidth,
              height: Qm.decoderConfig.codedHeight,
              aspectRatio: Ym,
              decoderConfig: Qm.decoderConfig,
              alphaMode: mm.metadata.canBeTransparent || (xm ? !!xm.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Qm.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === mm.source._codec ? cm.codecPrivate = new Uint8Array((0, Xm.z)(cm.info.decoderConfig.codec)) : "av1" === mm.source._codec ? cm.codecPrivate = new Uint8Array((0, Xm.w)(cm.info.decoderConfig.codec)) : "prores" === mm.source._codec && (cm.codecPrivate = gm.pd.encode(Qm.decoderConfig.codec)), this.trackDatas.push(cm), this.trackDatas.sort(((mm, xm) => mm.track.id - xm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), cm
      }
      getAudioTrackData(mm, xm, Qm) {
        const Om = this.trackDatas.find((xm => xm.track === mm));
        if (Om) return Om;
        (0, Xm.K)(Qm, mm.source._codec), (0, gm.L)(Qm), (0, gm.L)(Qm.decoderConfig);
        const nm = {
          ...Qm.decoderConfig
        };
        let cm = !1;
        if ("aac" === mm.source._codec && !nm.description) {
          if (!xm) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const mm = cQ(Ym.tempFromBytes(xm.data));
          if (!mm) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Qm = am.e[mm.samplingFrequencyIndex],
            Xm = am.b[mm.channelConfiguration];
          if (void 0 === Qm || void 0 === Xm) throw new Error("Invalid ADTS frame header.");
          nm.description = (0, am.h)({
            objectType: mm.objectType,
            outputSampleRate: Qm,
            outputNumberOfChannels: Xm
          }), cm = !0
        }
        const Km = {
          track: mm,
          type: "audio",
          info: {
            numberOfChannels: Qm.decoderConfig.numberOfChannels,
            sampleRate: Qm.decoderConfig.sampleRate,
            decoderConfig: nm,
            requiresAdtsStripping: cm
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: nm.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Km), this.trackDatas.sort(((mm, xm) => mm.track.id - xm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Km
      }
      getSubtitleTrackData(mm, xm) {
        const Qm = this.trackDatas.find((xm => xm.track === mm));
        if (Qm) return Qm;
        (0, Xm.M)(xm), (0, gm.L)(xm), (0, gm.L)(xm.config);
        const am = {
          track: mm,
          type: "subtitle",
          info: {
            config: xm.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: gm.pd.encode(xm.config.description),
          closed: !1
        };
        return this.trackDatas.push(am), this.trackDatas.sort(((mm, xm) => mm.track.id - xm.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), am
      }
      async addEncodedVideoPacket(mm, xm, Qm) {
        const am = await this.mutex.acquire();
        try {
          const am = this.getVideoTrackData(mm, xm, Qm);
          am.info.alphaMode ??= !!xm.sideData.alpha;
          let Xm = xm.data;
          if ("prores" === mm.source._codec) {
            if (Xm.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Xm = Xm.subarray(8)
          }
          const Om = "key" === xm.type;
          this.validateTimestamp(am.track, xm.timestamp, Om);
          let nm = xm.timestamp,
            Ym = xm.duration;
          void 0 !== mm.metadata.frameRate && (nm = (0, gm.Tc)(nm, mm.metadata.frameRate), Ym = (0, gm.Tc)(Ym, mm.metadata.frameRate));
          const cm = am.info.alphaMode ? xm.sideData.alpha ?? null : null,
            Km = this.createInternalChunk(Xm, nm, Ym, xm.type, cm);
          "vp9" === mm.source._codec && this.fixVP9ColorSpace(am, Km), am.chunkQueue.push(Km), await this.interleaveChunks()
        } finally {
          am()
        }
      }
      async addEncodedAudioPacket(mm, xm, Qm) {
        const am = await this.mutex.acquire();
        try {
          const am = this.getAudioTrackData(mm, xm, Qm);
          let Xm = xm.data;
          if (am.info.requiresAdtsStripping) {
            const mm = cQ(Ym.tempFromBytes(Xm));
            if (!mm) throw new Error("Expected ADTS frame, didn't get one.");
            const xm = null === mm.crcCheck ? 7 : 9;
            Xm = Xm.subarray(xm)
          }
          const Om = "key" === xm.type;
          this.validateTimestamp(am.track, xm.timestamp, Om);
          const nm = this.createInternalChunk(Xm, xm.timestamp, xm.duration, xm.type);
          am.chunkQueue.push(nm), await this.interleaveChunks()
        } finally {
          am()
        }
      }
      async addSubtitleCue(mm, xm, Qm) {
        const am = await this.mutex.acquire();
        try {
          const am = this.getSubtitleTrackData(mm, Qm);
          this.validateTimestamp(am.track, xm.timestamp, !0);
          let Xm = xm.text;
          const Om = Math.round(1e3 * xm.timestamp);
          um.h.lastIndex = 0, Xm = Xm.replace(um.h, (mm => {
            const xm = (0, um.j)(mm.slice(1, -1)) - Om;
            return `<${(0,um.g)(xm)}>`
          }));
          const nm = gm.pd.encode(Xm),
            Ym = `${xm.settings??""}\n${xm.identifier??""}\n${xm.notes??""}`,
            cm = this.createInternalChunk(nm, xm.timestamp, xm.duration, "key", Ym.trim() ? gm.pd.encode(Ym) : null);
          am.chunkQueue.push(cm), await this.interleaveChunks()
        } finally {
          am()
        }
      }
      async interleaveChunks() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (mm || this.allTracksAreKnown()) {
          mm: for (;;) {
            let xm = null,
              Qm = 1 / 0;
            for (const Xm of this.trackDatas) {
              if (!mm && 0 === Xm.chunkQueue.length && !Xm.closed) break mm;
              Xm.chunkQueue.length > 0 && Xm.chunkQueue[0].timestamp < Qm && (xm = Xm, Qm = Xm.chunkQueue[0].timestamp)
            }
            if (!xm) break;
            const am = xm.chunkQueue.shift();
            this.writeBlock(xm, am)
          }
          mm || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(mm, xm) {
        if ("key" !== xm.type) return;
        if (!mm.info.decoderConfig.colorSpace || !mm.info.decoderConfig.colorSpace.matrix) return;
        const Qm = new Dm.b(xm.data);
        Qm.skipBits(2);
        const am = Qm.readBits(1),
          Xm = (Qm.readBits(1) << 1) + am;
        3 === Xm && Qm.skipBits(1);
        if (Qm.readBits(1)) return;
        if (0 !== Qm.readBits(1)) return;
        Qm.skipBits(2);
        if (4817730 !== Qm.readBits(24)) return;
        Xm >= 2 && Qm.skipBits(1);
        const Om = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [mm.info.decoderConfig.colorSpace.matrix];
        (0, gm.Ld)(xm.data, Qm.pos, Qm.pos + 3, Om)
      }
      createInternalChunk(mm, xm, Qm, am) {
        return {
          data: mm,
          type: am,
          timestamp: xm,
          duration: Qm,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(mm, xm) {
        this.segment || this.createSegment();
        const Qm = Math.round(1e3 * xm.timestamp),
          am = this.trackDatas.every((Qm => {
            if (mm === Qm) return "key" === xm.type;
            const am = Qm.chunkQueue[0];
            return am ? "key" === am.type : Qm.closed
          }));
        let Xm = !1;
        if (this.currentCluster) {
          (0, gm.L)(null !== this.currentClusterStartMsTimestamp), (0, gm.L)(null !== this.currentClusterMaxMsTimestamp);
          const mm = Qm - this.currentClusterStartMsTimestamp;
          Xm = am && Qm > this.currentClusterMaxMsTimestamp && mm >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || mm > 32767
        } else Xm = !0;
        Xm && this.createNewCluster(Qm);
        const Om = Qm - this.currentClusterStartMsTimestamp;
        if (Om < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const mm = this.format instanceof BQ ? "WebM" : "Matroska";
            nm.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${mm}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Ym = new Uint8Array(4),
          cm = new DataView(Ym.buffer);
        cm.setUint8(0, 128 | mm.track.id), cm.setInt16(1, Om, !1);
        const Km = Math.round(1e3 * xm.duration);
        if (!!xm.additions || "subtitle" === mm.type) {
          const am = {
            id: tQ.BlockGroup,
            data: [{
              id: tQ.Block,
              data: [Ym, xm.data]
            }, "delta" === xm.type ? {
              id: tQ.ReferenceBlock,
              data: new uQ(mm.lastWrittenMsTimestamp - Qm)
            } : null, xm.additions ? {
              id: tQ.BlockAdditions,
              data: [{
                id: tQ.BlockMore,
                data: [{
                  id: tQ.BlockAddID,
                  data: 1
                }, {
                  id: tQ.BlockAdditional,
                  data: xm.additions
                }]
              }]
            } : null, Km > 0 ? {
              id: tQ.BlockDuration,
              data: Km
            } : null]
          };
          this.ebmlWriter.writeEBML(am)
        } else {
          cm.setUint8(3, Number("key" === xm.type) << 7);
          const mm = {
            id: tQ.SimpleBlock,
            data: [Ym, xm.data]
          };
          this.ebmlWriter.writeEBML(mm)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Qm), this.endTimestamp = Math.max(this.endTimestamp, Qm + Km), mm.lastWrittenMsTimestamp = Qm, this.trackDatasInCurrentCluster.has(mm) || this.trackDatasInCurrentCluster.set(mm, {
          firstMsTimestamp: Qm
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Qm)
      }
      createNewCluster(mm) {
        mm = Math.max(0, mm), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: tQ.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: tQ.Timestamp,
            data: mm
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = mm, this.currentClusterMaxMsTimestamp = mm, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, gm.L)(this.currentCluster), !this.format._options.appendOnly) {
          const mm = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            xm = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(mm, 5), this.writer.seek(xm)
        }
        if (this.format._options.onCluster) {
          (0, gm.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: mm,
            start: xm
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(mm, xm, this.currentClusterStartMsTimestamp / 1e3)
        }
        const mm = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          xm = new Map;
        for (const [am, {
            firstMsTimestamp: Xm
          }] of this.trackDatasInCurrentCluster) xm.has(Xm) || xm.set(Xm, []), xm.get(Xm).push(am);
        const Qm = [...xm.entries()].sort(((mm, xm) => mm[0] - xm[0]));
        for (const [am, Xm] of Qm)(0, gm.L)(this.cues), this.cues.data.push({
          id: tQ.CuePoint,
          data: [{
            id: tQ.CueTime,
            data: Math.max(0, am)
          }, ...Xm.map((xm => ({
            id: tQ.CueTrackPositions,
            data: [{
              id: tQ.CueTrack,
              data: xm.track.id
            }, {
              id: tQ.CueClusterPosition,
              data: mm
            }]
          })))]
        })
      }
      async onTrackClose(mm) {
        const xm = await this.mutex.acquire(),
          Qm = this.trackDatas.find((xm => xm.track === mm));
        Qm && (Qm.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), xm()
      }
      async finalize() {
        const mm = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const xm of this.trackDatas) xm.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, gm.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const mm = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(mm, 6);
          const xm = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new DQ(xm), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, gm.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        mm()
      }
    }
    const rQ = new Uint32Array(256);
    for (let pQ = 0; pQ < 256; pQ++) {
      let mm = pQ << 24;
      for (let xm = 0; xm < 8; xm++) mm = 2147483648 & mm ? mm << 1 ^ 79764919 : mm << 1;
      rQ[pQ] = mm >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const dQ = new Uint32Array(256);
    for (let pQ = 0; pQ < 256; pQ++) {
      let mm = pQ << 24;
      for (let xm = 0; xm < 8; xm++) mm = 2147483648 & mm ? mm << 1 ^ 79764919 : mm << 1;
      dQ[pQ] = mm >>> 0 & 4294967295
    }
    const sQ = mm => {
        let xm = 4294967295;
        for (let Qm = 0; Qm < mm.length; Qm++) {
          const am = mm[Qm];
          xm = (xm << 8 ^ dQ[xm >>> 24 ^ am]) >>> 0
        }
        return xm
      },
      GQ = new Uint8Array(16);
    {
      const mm = (0, gm.vd)(GQ);
      GQ[0] = 0, mm.setUint16(1, 45069, !1), mm.setUint16(3, 1, !1), GQ[5] = 193, GQ[6] = 0, GQ[7] = 0, mm.setUint16(8, 1, !1), mm.setUint16(10, 61440, !1), mm.setUint32(12, sQ(GQ.subarray(0, 12)), !1)
    }
    var fQ;
    Qm(43401);
    ! function(mm) {
      mm[mm.PCM = 1] = "PCM", mm[mm.IEEE_FLOAT = 3] = "IEEE_FLOAT", mm[mm.ALAW = 6] = "ALAW", mm[mm.MULAW = 7] = "MULAW", mm[mm.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(fQ || (fQ = {}));
    Qm(43403), Qm(43417), Qm(43321);
    class hQ {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((mm => Xm.o.includes(mm)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((mm => Xm.c.includes(mm)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((mm => Xm.n.includes(mm)))
      }
      _codecUnsupportedHint(mm) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class UQ extends hQ {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(mm.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== mm.minimumFragmentDuration && (!(0, gm.Pb)(mm.minimumFragmentDuration) || mm.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new bQ(mm, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class NQ extends UQ {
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
        return [...Xm.o, ...Xm.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Xm.n]
      }
      _codecUnsupportedHint(mm) {
        return (new IQ).getSupportedCodecs().includes(mm) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class wQ extends UQ {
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
        return [...Xm.o, ...Xm.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Xm.n]
      }
    }
    class IQ extends UQ {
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
        return [...Xm.o, ...Xm.c]
      }
      _codecUnsupportedHint(mm) {
        return (new NQ).getSupportedCodecs().includes(mm) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class EQ extends hQ {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.appendOnly && "boolean" !== typeof mm.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== mm.minimumClusterDuration && (!(0, gm.Pb)(mm.minimumClusterDuration) || mm.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== mm.onEbmlHeader && "function" !== typeof mm.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== mm.onSegmentHeader && "function" !== typeof mm.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== mm.onCluster && "function" !== typeof mm.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = mm
      }
      _createMuxer(mm) {
        return new TQ(mm, this)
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
        return [...Xm.o, ...Xm.g, ...Xm.l.filter((mm => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(mm))), ...Xm.n]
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
    class BQ extends EQ {
      constructor(mm) {
        super(mm)
      }
      getSupportedCodecs() {
        return [...Xm.o.filter((mm => ["vp8", "vp9", "av1"].includes(mm))), ...Xm.c.filter((mm => ["opus", "vorbis"].includes(mm))), ...Xm.n]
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
        return (new EQ).getSupportedCodecs().includes(mm) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43321: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => tm
    });
    var am = Qm(43329),
      Xm = Qm(43333),
      Om = Qm(43338),
      nm = Qm(43417),
      gm = Qm(43394),
      Ym = Qm(43390),
      cm = Qm(43372),
      Km = Qm(43401),
      ym = Qm(43360);
    const em = ["video", "audio", "subtitle"];
    class Fm {
      constructor(mm, xm, Qm, am, Xm) {
        this.id = mm, this.output = xm, this.type = Qm, this.source = am, this.metadata = Xm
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
        if (!(mm instanceof Fm)) throw new TypeError("other must be an OutputTrack.");
        if (this === mm) return !1;
        const xm = (0, am.td)(this.metadata.group),
          Qm = (0, am.td)(mm.metadata.group);
        for (const am of xm) {
          if (this.type !== mm.type && Qm.some((mm => am === mm))) return !0;
          if (Qm.some((mm => am._pairedGroups.has(mm)))) return !0
        }
        return !1
      }
    }
    class bm extends Fm {
      constructor(mm, xm, Qm, am) {
        super(mm, xm, "video", Qm, am)
      }
    }
    class Vm extends Fm {
      constructor(mm, xm, Qm, am) {
        super(mm, xm, "audio", Qm, am)
      }
    }
    class Dm extends Fm {
      constructor(mm, xm, Qm, am) {
        super(mm, xm, "subtitle", Qm, am)
      }
    }
    class um {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(mm) {
        if (!(mm instanceof um)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === mm) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(mm), mm._pairedGroups.add(this)
      }
    }
    const Pm = mm => {
      if (!mm || "object" !== typeof mm) throw new TypeError("metadata must be an object.");
      if (void 0 !== mm.languageCode && !(0, am.Ib)(mm.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== mm.name && "string" !== typeof mm.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== mm.disposition && (0, Xm.o)(mm.disposition), void 0 !== mm.maximumPacketCount && (!Number.isInteger(mm.maximumPacketCount) || mm.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== mm.bitrate && (!Number.isFinite(mm.bitrate) || mm.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== mm.averageBitrate && (!Number.isFinite(mm.averageBitrate) || mm.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== mm.group && !(mm.group instanceof um) && (!Array.isArray(mm.group) || mm.group.some((mm => !(mm instanceof um))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class tm extends am.h {
      get target() {
        const mm = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(mm);
        const xm = this._getRootTarget();
        if ((0, am.Vb)(xm)) throw new TypeError(mm);
        return xm
      }
      constructor(mm) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new um, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new am.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (!(mm.format instanceof Om.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(mm.target instanceof gm.n || mm.target instanceof gm.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (mm.target instanceof gm.n && this._rememberTarget(mm.target), void 0 !== mm.initTarget && !(mm.initTarget instanceof gm.n) && "function" !== typeof mm.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== mm.onFinalize && "function" !== typeof mm.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = mm.format, this._target = mm.target, this._onFinalize = mm.onFinalize ?? null, this._initTarget = mm.initTarget ?? null, this._initTarget instanceof gm.n && this._rememberTarget(this._initTarget), this._muxer = mm.format._createMuxer(this)
      }
      _getTargetValidated(mm) {
        (0, am.L)(this._target instanceof gm.j);
        const xm = this._target.getTarget(mm),
          Qm = mm => {
            if (!(mm instanceof gm.n)) throw new TypeError("getTarget must return a Target.");
            return mm
          };
        return (0, am.Vb)(xm) ? xm.then(Qm) : Qm(xm)
      }
      async _getTarget(mm) {
        (0, am.L)(this._target instanceof gm.j);
        const xm = await this._getTargetValidated(mm);
        return this._emit("target", {
          target: xm,
          request: mm,
          isRoot: mm.isRoot
        }), "canceled" === this.state ? await xm._close() : this._rememberTarget(xm), xm
      }
      _rememberTarget(mm) {
        this._unfinalizedTargets.add(mm), mm.on("finalized", (() => this._unfinalizedTargets.delete(mm)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, am.L)(null !== this._initTarget), this._initTarget instanceof gm.n) return this._initTarget;
        const mm = await this._initTarget();
        return "canceled" === this.state ? await mm._close() : this._rememberTarget(mm), mm
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof gm.n) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const mm = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          xm = this._getTargetValidated(mm),
          Qm = xm => ("canceled" === this.state ? xm._close() : this._rememberTarget(xm), this._emit("target", {
            target: xm,
            request: mm,
            isRoot: !0
          }), this._rootTarget = xm, xm);
        return (0, am.Vb)(xm) ? this._rootTargetPromise = xm.then(Qm) : Qm(xm)
      }
      _getRootWriter(mm) {
        return this._rootWriterPromise ??= (async () => {
          const xm = await this._getRootTarget(),
            Qm = new Ym.d(xm, "boolean" === typeof mm ? mm : mm(xm));
          return Qm.start(), Qm
        })()
      }
      addVideoTrack(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(mm instanceof nm.o)) throw new TypeError("source must be a VideoSource.");
        if (Pm(xm), void 0 !== xm.rotation && ![0, 90, 180, 270].includes(xm.rotation)) throw new TypeError(`Invalid video rotation: ${xm.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== xm.flip && "boolean" !== typeof xm.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== xm.transformationMatrix && (!Array.isArray(xm.transformationMatrix) || 9 !== xm.transformationMatrix.length || !xm.transformationMatrix.every((mm => Number.isFinite(mm))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== xm.frameRate && (!Number.isFinite(xm.frameRate) || xm.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${xm.frameRate}. Must be a positive number.`);
        if (void 0 !== xm.hasOnlyKeyPackets && "boolean" !== typeof xm.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== xm.canBeTransparent && "boolean" !== typeof xm.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== xm.decoderConfig && (0, ym.Q)({
            decoderConfig: xm.decoderConfig
          }, mm._codec), void 0 !== xm.primingPacket) {
          if (!(xm.primingPacket instanceof Km.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === xm.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Qm = {
          ...xm
        };
        return Qm.group ??= this.defaultTrackGroup, this._addTrack(new bm(this.tracks.length + 1, this, mm, Qm))
      }
      addAudioTrack(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(mm instanceof nm.c)) throw new TypeError("source must be an AudioSource.");
        if (Pm(xm), void 0 !== xm.decoderConfig && (0, ym.K)({
            decoderConfig: xm.decoderConfig
          }, mm._codec), void 0 !== xm.primingPacket) {
          if (!(xm.primingPacket instanceof Km.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === xm.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Qm = {
          ...xm
        };
        return Qm.group ??= this.defaultTrackGroup, this._addTrack(new Vm(this.tracks.length + 1, this, mm, Qm))
      }
      addSubtitleTrack(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(mm instanceof nm.m)) throw new TypeError("source must be a SubtitleSource.");
        Pm(xm);
        const Qm = {
          ...xm
        };
        return Qm.group ??= this.defaultTrackGroup, this._addTrack(new Dm(this.tracks.length + 1, this, mm, Qm))
      }
      setMetadataTags(mm) {
        if ((0, Xm.k)(mm), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = mm
      }
      _addTrack(mm) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (mm.source._connectedTrack) throw new Error("Source is already used for a track.");
        const xm = this.format.getSupportedTrackCounts(),
          Qm = this.tracks.reduce(((xm, Qm) => xm + (Qm.type === mm.type ? 1 : 0)), 0),
          am = xm[mm.type].max;
        if (Qm === am) throw new Error(0 === am ? `${this.format._name} does not support ${mm.type} tracks.` : `${this.format._name} does not support more than ${am} ${mm.type} track` + (1 === am ? "" : "s") + ".");
        const Xm = xm.total.max;
        if (this.tracks.length === Xm) throw new Error(`${this.format._name} does not support more than ${Xm} tracks` + (1 === Xm ? "" : "s") + " in total.");
        if (mm.isVideoTrack()) {
          const xm = this.format.getSupportedVideoCodecs();
          if (0 === xm.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(mm.source._codec));
          if (!xm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${xm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
        } else if (mm.isAudioTrack()) {
          const xm = this.format.getSupportedAudioCodecs();
          if (0 === xm.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(mm.source._codec));
          if (!xm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${xm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
        } else if (mm.isSubtitleTrack()) {
          const xm = this.format.getSupportedSubtitleCodecs();
          if (0 === xm.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(mm.source._codec));
          if (!xm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${xm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
        }
        return this.tracks.push(mm), mm.source._connectedTrack = mm, mm
      }
      hasEnoughTracks() {
        const mm = this.format.getSupportedTrackCounts();
        for (const Qm of em) {
          if (this.tracks.reduce(((mm, xm) => mm + (xm.type === Qm ? 1 : 0)), 0) < mm[Qm].min) return !1
        }
        const xm = mm.total.min;
        return !(this.tracks.length < xm)
      }
      async start() {
        const mm = this.format.getSupportedTrackCounts();
        for (const Qm of em) {
          const xm = this.tracks.reduce(((mm, xm) => mm + (xm.type === Qm ? 1 : 0)), 0),
            am = mm[Qm].min;
          if (xm < am) throw new Error(am === mm[Qm].max ? `${this.format._name} requires exactly ${am} ${Qm} track${1===am?"":"s"}.` : `${this.format._name} requires at least ${am} ${Qm} track${1===am?"":"s"}.`)
        }
        const xm = mm.total.min;
        if (this.tracks.length < xm) throw new Error(xm === mm.total.max ? `${this.format._name} requires exactly ${xm} track` + (1 === xm ? "" : "s") + "." : `${this.format._name} requires at least ${xm} track` + (1 === xm ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (cm.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && cm.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (cm.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const mm = await this._mutex.acquire();
          try {
            const mm = this.tracks.map((mm => mm.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(mm), await this._muxer.finalize(), this._rootWriterPromise) {
              const mm = await this._rootWriterPromise;
              mm.finalized || (await mm.flush(), await mm.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (xm) {
            throw this.state = "canceled", xm
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((mm => mm._close().catch((() => {}))))), this._unfinalizedTargets.clear(), mm()
          }
        })()
      }
    }
  },
  43401: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Xm
    });
    var am = Qm(43329);
    const Xm = new Uint8Array(0);
    class Om {
      constructor(mm, xm, Qm, am) {
        let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          nm = arguments.length > 5 ? arguments[5] : void 0,
          gm = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = mm, this.type = xm, this.timestamp = Qm, this.duration = am, this.sequenceNumber = Om, mm === Xm && void 0 === nm) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === nm && (nm = mm.byteLength), !(mm instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== xm && "delta" !== xm) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Qm)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(am) || am < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Om)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(nm) || nm < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== gm && ("object" !== typeof gm || !gm)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== gm?.alpha && !(gm.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== gm?.alphaByteLength && (!Number.isInteger(gm.alphaByteLength) || gm.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = nm, this.sideData = gm ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Xm
      }
      get microsecondTimestamp() {
        return Math.trunc(am.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(am.v * this.duration)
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
      static fromEncodedChunk(mm, xm) {
        if (!(mm instanceof EncodedVideoChunk || mm instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Qm = new Uint8Array(mm.byteLength);
        return mm.copyTo(Qm), new Om(Qm, mm.type, mm.timestamp / 1e6, (mm.duration ?? 0) / 1e6, void 0, void 0, xm)
      }
      clone(mm) {
        if (void 0 !== mm && ("object" !== typeof mm || null === mm)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== mm?.data && !(mm.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== mm?.type && "key" !== mm.type && "delta" !== mm.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== mm?.timestamp && !Number.isFinite(mm.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== mm?.duration && !Number.isFinite(mm.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== mm?.sequenceNumber && !Number.isFinite(mm.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== mm?.sideData && ("object" !== typeof mm.sideData || null === mm.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Om(mm?.data ?? this.data, mm?.type ?? this.type, mm?.timestamp ?? this.timestamp, mm?.duration ?? this.duration, mm?.sequenceNumber ?? this.sequenceNumber, this.byteLength, mm?.sideData ?? this.sideData)
      }
    }
  },
  43408: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => fm,
      e: () => Fm,
      h: () => pm,
      k: () => Em,
      o: () => Am
    });
    var am = Qm(43329),
      Xm = Qm(43372),
      Om = function(mm, xm, Qm) {
        if (null !== xm && void 0 !== xm) {
          if ("object" !== typeof xm && "function" !== typeof xm) throw new TypeError("Object expected.");
          var am, Xm;
          if (Qm) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            am = xm[Symbol.asyncDispose]
          }
          if (void 0 === am) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            am = xm[Symbol.dispose], Qm && (Xm = am)
          }
          if ("function" !== typeof am) throw new TypeError("Object not disposable.");
          Xm && (am = function() {
            try {
              Xm.call(this)
            } catch (mm) {
              return Promise.reject(mm)
            }
          }), mm.stack.push({
            value: xm,
            dispose: am,
            async: Qm
          })
        } else Qm && mm.stack.push({
          async: !0
        });
        return xm
      },
      nm = function(mm) {
        return function(xm) {
          function Qm(Qm) {
            xm.error = xm.hasError ? new mm(Qm, xm.error, "An error was suppressed during disposal.") : Qm, xm.hasError = !0
          }
          var am, Xm = 0;
          return function mm() {
            for (; am = xm.stack.pop();) try {
              if (!am.async && 1 === Xm) return Xm = 0, xm.stack.push(am), Promise.resolve().then(mm);
              if (am.dispose) {
                var Om = am.dispose.call(am.value);
                if (am.async) return Xm |= 2, Promise.resolve(Om).then(mm, (function(xm) {
                  return Qm(xm), mm()
                }))
              } else Xm |= 1
            } catch (nm) {
              Qm(nm)
            }
            if (1 === Xm) return xm.hasError ? Promise.reject(xm.error) : Promise.resolve();
            if (xm.hasError) throw xm.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(mm, xm, Qm) {
        var am = new Error(Qm);
        return am.name = "SuppressedError", am.error = mm, am.suppressed = xm, am
      });
    (0, am.yc)();
    let gm = -1 / 0,
      Ym = -1 / 0,
      cm = null;
    "undefined" !== typeof FinalizationRegistry && (cm = new FinalizationRegistry((mm => {
      const xm = performance.now();
      "video" === mm.type ? (xm - gm >= 1e3 && (Xm.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), gm = xm), "undefined" !== typeof VideoFrame && mm.data instanceof VideoFrame && mm.data.close()) : (xm - Ym >= 1e3 && (Xm.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Ym = xm), "undefined" !== typeof AudioData && mm.data instanceof AudioData && mm.data.close())
    })));
    class Km {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const ym = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      em = new Set(ym);
    class Fm {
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
        return Math.trunc(am.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(am.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(mm, xm) {
        if (this._closed = !1, mm instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && mm instanceof SharedArrayBuffer || ArrayBuffer.isView(mm)) {
          if (!xm || "object" !== typeof xm) throw new TypeError("init must be an object.");
          if (void 0 === xm.format || !em.has(xm.format)) throw new TypeError("init.format must be one of: " + ym.join(", "));
          if (!Number.isInteger(xm.codedWidth) || xm.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(xm.codedHeight) || xm.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== xm.rotation && ![0, 90, 180, 270].includes(xm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== xm.flip && "boolean" !== typeof xm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(xm.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== xm.duration && (!Number.isFinite(xm.duration) || xm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== xm.layout) {
            if (!Array.isArray(xm.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const mm of xm.layout) {
              if (!mm || "object" !== typeof mm || Array.isArray(mm)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(mm.offset) || mm.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(mm.stride) || mm.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== xm.visibleRect && (0, am.Fd)(xm.visibleRect, "init.visibleRect"), void 0 !== xm.displayWidth && (!Number.isInteger(xm.displayWidth) || xm.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== xm.displayHeight && (!Number.isInteger(xm.displayHeight) || xm.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== xm.displayWidth !== (void 0 !== xm.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = xm.format, this.rotation = xm.rotation ?? 0, this.flip = xm.flip ?? !1, this.timestamp = xm.timestamp, this.duration = xm.duration ?? 0;
          const Qm = xm.layout ?? km(xm.format, xm.codedWidth, xm.codedHeight);
          let Xm = xm.colorSpace ?? null;
          null === Xm && (Xm = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: xm.visibleRect?.left ?? 0,
            top: xm.visibleRect?.top ?? 0,
            width: xm.visibleRect?.width ?? xm.codedWidth,
            height: xm.visibleRect?.height ?? xm.codedHeight
          }, void 0 !== xm.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? xm.displayWidth : xm.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? xm.displayHeight : xm.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = xm._doNotCopy ? (0, am.yd)(mm) : (0, am.yd)(mm).slice(), this._layout = Qm, this.colorSpace = new Pm(Xm)
        } else if ("undefined" !== typeof VideoFrame && mm instanceof VideoFrame) {
          if (void 0 !== xm?.rotation && ![0, 90, 180, 270].includes(xm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== xm?.flip && "boolean" !== typeof xm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== xm?.timestamp && !Number.isFinite(xm?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== xm?.duration && (!Number.isFinite(xm.duration) || xm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== xm?.visibleRect && (0, am.Fd)(xm.visibleRect, "init.visibleRect"), this._data = mm, this._layout = null, this.format = mm.format, this.visibleRect = {
            left: mm.visibleRect?.x ?? 0,
            top: mm.visibleRect?.y ?? 0,
            width: mm.visibleRect?.width ?? mm.codedWidth,
            height: mm.visibleRect?.height ?? mm.codedHeight
          }, this.rotation = xm?.rotation ?? 0, this.flip = xm?.flip ?? !1, this.squarePixelWidth = mm.displayWidth, this.squarePixelHeight = mm.displayHeight, this.timestamp = xm?.timestamp ?? mm.timestamp / 1e6, this.duration = xm?.duration ?? (mm.duration ?? 0) / 1e6, this.colorSpace = new Pm(mm.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && mm instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && mm instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && mm instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && mm instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && mm instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && mm instanceof OffscreenCanvas) {
          if (!xm || "object" !== typeof xm) throw new TypeError("init must be an object.");
          if (void 0 !== xm.rotation && ![0, 90, 180, 270].includes(xm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== xm.flip && "boolean" !== typeof xm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(xm.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== xm.duration && (!Number.isFinite(xm.duration) || xm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== xm.visibleRect && (0, am.Fd)(xm.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Fm(new VideoFrame(mm, {
            timestamp: Math.trunc(xm.timestamp * am.v),
            duration: Math.trunc((xm.duration ?? 0) * am.v) || void 0,
            visibleRect: xm.visibleRect && {
              x: xm.visibleRect.left,
              y: xm.visibleRect.top,
              width: xm.visibleRect.width,
              height: xm.visibleRect.height
            }
          }), xm);
          let Qm = 0,
            Xm = 0;
          if ("naturalWidth" in mm ? (Qm = mm.naturalWidth, Xm = mm.naturalHeight) : "videoWidth" in mm ? (Qm = mm.videoWidth, Xm = mm.videoHeight) : "width" in mm && (Qm = Number(mm.width), Xm = Number(mm.height)), !Qm || !Xm) throw new TypeError("Could not determine dimensions.");
          const Om = xm.visibleRect ?? {
              left: 0,
              top: 0,
              width: Qm,
              height: Xm
            },
            nm = new OffscreenCanvas(Om.width, Om.height),
            gm = nm.getContext("2d", {
              alpha: (0, am.Eb)(),
              willReadFrequently: !0
            });
          if (!gm) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          gm.drawImage(mm, -Om.left, -Om.top), this._data = nm, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Om.width,
            height: Om.height
          }, this.squarePixelWidth = Om.width, this.squarePixelHeight = Om.height, this.rotation = xm.rotation ?? 0, this.flip = xm.flip ?? !1, this.timestamp = xm.timestamp, this.duration = xm.duration ?? 0, this.colorSpace = new Pm({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(mm instanceof Km)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!xm || "object" !== typeof xm) throw new TypeError("init must be an object.");
          if (void 0 !== xm.rotation && ![0, 90, 180, 270].includes(xm.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== xm.flip && "boolean" !== typeof xm.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(xm.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== xm.duration && (!Number.isFinite(xm.duration) || xm.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = mm, mm._referenceCount++, this.format = mm.getFormat(), null !== this.format && !ym.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: mm.getCodedWidth(),
              height: mm.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = mm.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = mm.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = xm.rotation ?? 0, this.flip = xm.flip ?? !1, this.timestamp = xm.timestamp, this.duration = xm.duration ?? 0, this.colorSpace = mm.getColorSpace()
        }
        this.encodeOptions = xm?.encodeOptions ?? {}, this.pixelAspectRatio = (0, am.kd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), cm?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, am.L)(null !== this._data), this._data instanceof Km ? new Fm(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : tm(this._data) ? new Fm(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, am.L)(this._layout), new Fm(this._data, {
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
        })) : new Fm(this._data, {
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
        this._closed || (cm?.unregister(this), this._data instanceof Km ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : tm(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Zm(mm), this._closed) throw new Error("VideoSample is closed.");
        if (null == (mm.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (tm(this._data)) return this._data.allocationSize(mm);
        return Sm(this, mm).allocationSize
      }
      async copyTo(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, am.vb)(mm)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Zm(xm), this._closed) throw new Error("VideoSample is closed.");
        if (null == (xm.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, am.L)(null !== this._data), tm(this._data)) return this._data.copyTo(mm, xm);
        if (xm.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(xm.format)) {
          if (!(this._data instanceof Km)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Qm = this.toVideoFrame(),
              am = await Qm.copyTo(mm, xm);
            return Qm.close(), am
          } {
            const Qm = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const am = Om(Qm, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, xm.colorSpace ?? "srgb"), !1);
              if (!(am instanceof Fm)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(am.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${am.format}' instead.`);
              return await am.copyTo(mm, xm)
            } catch (em) {
              Qm.error = em, Qm.hasError = !0
            } finally {
              nm(Qm)
            }
          }
        }
        const Qm = Sm(this, xm);
        (0, am.L)(this.format);
        const Xm = (0, am.yd)(mm);
        if (Xm.byteLength < Qm.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Qm.allocationSize}, Available: ${Xm.byteLength}`);
        const gm = om(this.format);
        let Ym;
        if (this._data instanceof Km) {
          let mm = this._data.getDataPlanes();
          if ((0, am.Vb)(mm) && (mm = await mm), !Array.isArray(mm) || mm.some((mm => !(mm.data instanceof Uint8Array) || !Number.isInteger(mm.stride) || mm.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Ym = mm
        } else if (this._data instanceof Uint8Array)(0, am.L)(this._layout), (0, am.L)(this._layout.length === gm.length), Ym = this._layout.map(((mm, xm) => {
          const Qm = Math.ceil(this.codedHeight / gm[xm].heightDivisor);
          return {
            data: this._data.subarray(mm.offset, mm.offset + mm.stride * Qm),
            stride: mm.stride
          }
        }));
        else {
          const mm = this._data.getContext("2d");
          (0, am.L)(mm);
          const xm = mm.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Ym = [{
            data: (0, am.yd)(xm.data),
            stride: 4 * this.codedWidth
          }]
        }
        const cm = [],
          ym = gm.length;
        for (let am = 0; am < ym; am++) {
          const mm = Qm.computedLayouts[am],
            xm = Ym[am].stride,
            Om = Ym[am].data;
          let nm = mm.sourceTop * xm;
          nm += mm.sourceLeftBytes;
          let gm = mm.destinationOffset;
          const Km = mm.sourceWidthBytes,
            ym = {
              offset: gm,
              stride: mm.destinationStride
            };
          for (let Qm = 0; Qm < mm.sourceHeight; Qm++) {
            if (nm + Km > Om.byteLength) throw new Error("Source buffer OOB read.");
            if (gm + Km > Xm.byteLength) throw new Error("Destination buffer OOB write.");
            const Qm = Om.subarray(nm, nm + Km);
            Xm.set(Qm, gm), nm += xm, gm += mm.destinationStride
          }
          cm.push(ym)
        }
        if (void 0 !== xm.format) {
          const mm = this.format.startsWith("RGB") !== xm.format.startsWith("RGB"),
            am = this.format.includes("X") && xm.format.includes("A");
          if (mm || am)
            for (let xm = 0; xm < Qm.allocationSize; xm += 4) {
              if (mm) {
                const mm = Xm[xm],
                  Qm = Xm[xm + 2];
                Xm[xm] = Qm, Xm[xm + 2] = mm
              }
              am && (Xm[xm + 3] = 255)
            }
        }
        return cm
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, am.L)(null !== this._data), this._data instanceof Km) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const mm = this._data.getDataPlanes();
          if ((0, am.Vb)(mm)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const xm = mm.reduce(((mm, xm) => mm + xm.data.byteLength), 0),
            Qm = new Uint8Array(xm);
          let Xm = 0;
          const Om = [];
          for (const am of mm) Qm.set(am.data, Xm), Om.push(Xm), Xm += am.data.byteLength;
          return new VideoFrame(Qm, {
            format: this.format,
            layout: mm.map(((mm, xm) => ({
              offset: Om[xm],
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
        return tm(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, am.L)(this._layout), new VideoFrame(this._data, {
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
      draw(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        let cm = 0,
          Km = 0,
          ym = this.displayWidth,
          em = this.displayHeight,
          Fm = 0,
          bm = 0,
          Vm = this.displayWidth,
          Dm = this.displayHeight;
        if (void 0 !== Om ? (cm = xm, Km = Qm, ym = am, em = Xm, Fm = Om, bm = nm, void 0 !== gm ? (Vm = gm, Dm = Ym) : (Vm = ym, Dm = em)) : (Fm = xm, bm = Qm, void 0 !== am && (Vm = am, Dm = Xm)), !("undefined" !== typeof CanvasRenderingContext2D && mm instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && mm instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(cm)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Km)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(ym) || ym < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(em) || em < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Fm)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(bm)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Vm) || Vm < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Dm) || Dm < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: cm,
          sy: Km,
          sWidth: ym,
          sHeight: em
        } = this._unmapSourceRegion(cm, Km, ym, em, this.rotation, this.flip));
        const um = this.toCanvasImageSource();
        mm.save();
        const Pm = Fm + Vm / 2,
          tm = bm + Dm / 2;
        mm.translate(Pm, tm), this.flip && mm.scale(-1, 1), mm.rotate(this.rotation * Math.PI / 180);
        const Jm = this.rotation % 180 === 0 ? 1 : Vm / Dm;
        mm.scale(1 / Jm, Jm), mm.drawImage(um, cm, Km, ym, em, -Vm / 2, -Dm / 2, Vm, Dm), mm.restore()
      }
      drawWithFit(mm, xm) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && mm instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && mm instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!xm || "object" !== typeof xm) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(xm.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== xm.rotation && ![0, 90, 180, 270].includes(xm.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== xm.flip && "boolean" !== typeof xm.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== xm.crop && Am(xm.crop, "options.");
        const Qm = mm.canvas.width,
          am = mm.canvas.height,
          Xm = xm.rotation ?? this.rotation,
          Om = xm.flip ?? this.flip,
          [nm, gm] = Xm % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ym, cm, Km, ym, em = xm.crop;
        em && (em = Jm(em, nm, gm));
        const {
          sx: Fm,
          sy: bm,
          sWidth: Vm,
          sHeight: Dm
        } = this._unmapSourceRegion(xm.crop?.left ?? 0, xm.crop?.top ?? 0, xm.crop?.width ?? nm, xm.crop?.height ?? gm, Xm, Om);
        if ("fill" === xm.fit) Ym = 0, cm = 0, Km = Qm, ym = am;
        else {
          const [mm, Xm] = xm.crop ? [xm.crop.width, xm.crop.height] : [nm, gm], Om = "contain" === xm.fit ? Math.min(Qm / mm, am / Xm) : Math.max(Qm / mm, am / Xm);
          Km = mm * Om, ym = Xm * Om, Ym = (Qm - Km) / 2, cm = (am - ym) / 2
        }
        mm.save();
        const um = Xm % 180 === 0 ? 1 : Km / ym;
        mm.translate(Qm / 2, am / 2), Om && mm.scale(-1, 1), mm.rotate(Xm * Math.PI / 180), mm.scale(1 / um, um), mm.translate(-Qm / 2, -am / 2), mm.drawImage(this.toCanvasImageSource(), Fm, bm, Vm, Dm, Ym, cm, Km, ym), mm.restore()
      }
      _unmapSourceRegion(mm, xm, Qm, am, Xm, Om) {
        if (Om) {
          mm = (Xm % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - mm - Qm
        }
        return 90 === Xm ? [mm, xm, Qm, am] = [xm, this.squarePixelHeight - mm - Qm, am, Qm] : 180 === Xm ? [mm, xm] = [this.squarePixelWidth - mm - Qm, this.squarePixelHeight - xm - am] : 270 === Xm && ([mm, xm, Qm, am] = [this.squarePixelWidth - xm - am, mm, am, Qm]), {
          sx: mm,
          sy: xm,
          sWidth: Qm,
          sHeight: am
        }
      }
      _drawWithFitAndMipmapping(mm, xm, Qm) {
        const am = mm.width,
          Xm = mm.height,
          [Om, nm] = Qm.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          gm = Qm.crop ? Qm.crop.width : Om,
          Ym = Qm.crop ? Qm.crop.height : nm;
        let cm = 0;
        2 * am < gm && 2 * Xm < Ym && (cm = Math.floor(Math.log2(Math.min(gm / am, Ym / Xm))));
        const Km = am * 2 ** cm,
          ym = Xm * 2 ** cm,
          {
            canvas: em,
            context: Fm,
            isNew: bm
          } = cm > 0 ? um(Km, ym) : {
            canvas: mm,
            context: xm,
            isNew: Qm.targetIsFresh
          };
        Fm.imageSmoothingQuality = "high", Qm.fillBlack ? (Fm.fillStyle = "black", Fm.fillRect(0, 0, Km, ym)) : bm || Fm.clearRect(0, 0, Km, ym), this.drawWithFit(Fm, {
          fit: Qm.fit,
          rotation: Qm.rotation,
          flip: Qm.flip,
          crop: Qm.crop
        }), Fm.globalCompositeOperation = "copy";
        for (let Vm = cm; Vm > 1; Vm--) {
          const mm = am * 2 ** Vm,
            xm = Xm * 2 ** Vm;
          Fm.drawImage(em, 0, 0, mm, xm, 0, 0, mm / 2, xm / 2)
        }
        Fm.globalCompositeOperation = "source-over", cm > 0 && (xm.imageSmoothingQuality = "high", xm.globalCompositeOperation = "copy", xm.drawImage(em, 0, 0, 2 * am, 2 * Xm, 0, 0, am, Xm), xm.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, am.L)(null !== this._data), this._data instanceof Km || this._data instanceof Uint8Array) {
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
        if (void 0 !== mm.crop && Am(mm.crop, "options."), void 0 !== mm.alpha && !["keep", "discard"].includes(mm.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: xm,
          flip: Qm
        } = (0, am.db)(this.rotation, this.flip, mm.rotate ?? 0, mm.flip ?? !1), [Xm, Om] = xm % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let nm = mm.crop;
        nm && (nm = Jm(nm, Xm, Om));
        const gm = nm ? nm.width : Xm,
          Ym = nm ? nm.height : Om,
          cm = gm / Ym;
        let Km, ym;
        void 0 !== mm.width && void 0 === mm.height ? (Km = mm.width, ym = Km / cm) : void 0 === mm.width && void 0 !== mm.height ? (ym = mm.height, Km = ym * cm) : void 0 !== mm.width && void 0 !== mm.height ? (Km = mm.width, ym = mm.height) : (Km = gm, ym = Ym), Km = (0, am.Wc)(Km, mm.roundDimensionsTo ?? 1), ym = (0, am.Wc)(ym, mm.roundDimensionsTo ?? 1);
        const em = {
          width: Km,
          height: ym,
          fit: mm.fit ?? "fill",
          rotation: xm,
          flip: Qm,
          crop: nm ?? {
            left: 0,
            top: 0,
            width: Xm,
            height: Om
          },
          alpha: mm.alpha ?? "keep"
        };
        for (const Fm of bm) {
          let mm = Fm(this, em);
          if ((0, am.Vb)(mm) && (mm = await mm), null !== mm) return mm
        }
        const {
          canvas: Vm,
          context: Dm,
          isNew: Pm
        } = um(em.width, em.height);
        return this._drawWithFitAndMipmapping(Vm, Dm, {
          fit: em.fit,
          rotation: em.rotation,
          flip: em.flip,
          crop: em.crop,
          targetIsFresh: Pm,
          fillBlack: "discard" === em.alpha
        }), new Fm(Vm, {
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
    const bm = [],
      Vm = [];
    let Dm = 0;
    const um = (mm, xm) => {
      for (const am of Vm)
        if (am.canvas.width === mm && am.canvas.height === xm) return am.age = Dm++, {
          canvas: am.canvas,
          context: am.context,
          isNew: !1
        };
      let Qm;
      if ("undefined" !== typeof OffscreenCanvas) Qm = new OffscreenCanvas(mm, xm);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Qm = document.createElement("canvas"), Qm.width = mm, Qm.height = xm
      }
      const Xm = Qm.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Xm) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Vm.length >= 3 && Vm.splice((0, am.H)(Vm, (mm => mm.age)), 1), Vm.push({
        canvas: Qm,
        context: Xm,
        age: Dm++
      }), {
        canvas: Qm,
        context: Xm,
        isNew: !0
      }
    };
    class Pm {
      constructor(mm) {
        if (void 0 !== mm) {
          if (!mm || "object" !== typeof mm) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const xm = Object.keys(am.e);
          if (null != mm.primaries && !xm.includes(mm.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${xm.join(", ")}.`);
          const Qm = Object.keys(am.z);
          if (null != mm.transfer && !Qm.includes(mm.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Qm.join(", ")}.`);
          const Xm = Object.keys(am.p);
          if (null != mm.matrix && !Xm.includes(mm.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Xm.join(", ")}.`);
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
    const tm = mm => "undefined" !== typeof VideoFrame && mm instanceof VideoFrame,
      Jm = (mm, xm, Qm) => {
        const Xm = Math.min(mm.left, xm),
          Om = Math.min(mm.top, Qm),
          nm = Math.min(mm.width, xm - Xm),
          gm = Math.min(mm.height, Qm - Om);
        return (0, am.L)(nm >= 0), (0, am.L)(gm >= 0), {
          left: Xm,
          top: Om,
          width: nm,
          height: gm
        }
      },
      Am = (mm, xm) => {
        if (!mm || "object" !== typeof mm) throw new TypeError(xm + "crop, when provided, must be an object.");
        if (!Number.isInteger(mm.left) || mm.left < 0) throw new TypeError(xm + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(mm.top) || mm.top < 0) throw new TypeError(xm + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(mm.width) || mm.width < 0) throw new TypeError(xm + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(mm.height) || mm.height < 0) throw new TypeError(xm + "crop.height must be a non-negative integer.")
      },
      Zm = mm => {
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (void 0 !== mm.colorSpace && !["display-p3", "srgb"].includes(mm.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== mm.format && "string" !== typeof mm.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== mm.layout) {
          if (!Array.isArray(mm.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const xm of mm.layout) {
            if (!xm || "object" !== typeof xm) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(xm.offset) || xm.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(xm.stride) || xm.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      km = (mm, xm, Qm) => {
        const am = om(mm),
          Xm = [];
        let Om = 0;
        for (const nm of am) {
          const mm = Math.ceil(xm / nm.widthDivisor),
            am = Math.ceil(Qm / nm.heightDivisor),
            gm = mm * nm.sampleBytes,
            Ym = gm * am;
          Xm.push({
            offset: Om,
            stride: gm
          }), Om += Ym
        }
        return Xm
      },
      om = mm => {
        const xm = (mm, xm, Qm, am, Xm) => {
          const Om = [{
            sampleBytes: mm,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: xm,
            widthDivisor: Qm,
            heightDivisor: am
          }, {
            sampleBytes: xm,
            widthDivisor: Qm,
            heightDivisor: am
          }];
          return Xm && Om.push({
            sampleBytes: mm,
            widthDivisor: 1,
            heightDivisor: 1
          }), Om
        };
        switch (mm) {
          case "I420":
            return xm(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return xm(2, 2, 2, 2, !1);
          case "I420A":
            return xm(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return xm(2, 2, 2, 2, !0);
          case "I422":
            return xm(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return xm(2, 2, 2, 1, !1);
          case "I422A":
            return xm(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return xm(2, 2, 2, 1, !0);
          case "I444":
            return xm(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return xm(2, 2, 1, 1, !1);
          case "I444A":
            return xm(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return xm(2, 2, 1, 1, !0);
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
            (0, am.J)(mm), (0, am.L)(!1)
        }
      },
      Sm = (mm, xm) => {
        const Qm = {
            left: 0,
            top: 0,
            width: mm.codedWidth,
            height: mm.codedHeight
          },
          am = xm.rect,
          Xm = Tm(Qm, am, mm.codedWidth, mm.codedHeight, mm.format),
          Om = xm.layout;
        let nm;
        if (xm.format && xm.format !== mm.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(xm.format)) throw new Error("NotSupportedError: Invalid destination format.");
          nm = xm.format
        } else nm = mm.format;
        return dm(Xm, nm, Om)
      },
      Tm = (mm, xm, Qm, am, Xm) => {
        const Om = {
          ...mm
        };
        if (void 0 !== xm) {
          if (0 === xm.width || 0 === xm.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((xm.x || 0) + (xm.width || 0) > Qm) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((xm.y || 0) + (xm.height || 0) > am) throw new TypeError("visibleRect exceeds codedHeight.");
          Om.x = xm.x || 0, Om.y = xm.y || 0, Om.width = xm.width || 0, Om.height = xm.height || 0
        }
        if (!rm(Xm, Om)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Om
      },
      rm = (mm, xm) => {
        if (null === mm) return !0;
        const Qm = om(mm);
        for (let am = 0; am < Qm.length; am++) {
          const mm = Qm[am],
            Xm = mm.widthDivisor,
            Om = mm.heightDivisor;
          if ((xm.x || 0) % Xm !== 0) return !1;
          if ((xm.y || 0) % Om !== 0) return !1
        }
        return !0
      },
      dm = (mm, xm, Qm) => {
        const am = om(xm),
          Xm = am.length;
        if (void 0 !== Qm && Qm.length !== Xm) throw new TypeError(`Layout must have ${Xm} planes.`);
        let Om = 0;
        const nm = [],
          gm = [];
        for (let Ym = 0; Ym < Xm; Ym++) {
          const xm = am[Ym],
            Xm = xm.sampleBytes,
            cm = xm.widthDivisor,
            Km = xm.heightDivisor,
            ym = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (ym.sourceTop = Math.ceil(Math.trunc(mm.y || 0) / Km), ym.sourceHeight = Math.ceil(Math.trunc(mm.height || 0) / Km), ym.sourceLeftBytes = Math.floor(Math.trunc(mm.x || 0) / cm) * Xm, ym.sourceWidthBytes = Math.floor(Math.trunc(mm.width || 0) / cm) * Xm, void 0 !== Qm) {
            const mm = Qm[Ym];
            if (mm.stride < ym.sourceWidthBytes) throw new TypeError(`Stride for plane ${Ym} is too small.`);
            ym.destinationOffset = mm.offset, ym.destinationStride = mm.stride
          } else ym.destinationOffset = Om, ym.destinationStride = ym.sourceWidthBytes;
          const em = ym.destinationStride * ym.sourceHeight + ym.destinationOffset;
          if (em > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          gm.push(em), Om = Math.max(Om, em);
          for (let mm = 0; mm < Ym; mm++) {
            const xm = nm[mm];
            if (!(gm[Ym] <= xm.destinationOffset || gm[mm] <= ym.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          nm.push(ym)
        }
        return {
          allocationSize: Om,
          computedLayouts: nm
        }
      },
      sm = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Gm {
      constructor() {
        this._referenceCount = 0
      }
    }
    class fm {
      get microsecondTimestamp() {
        return Math.trunc(am.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(am.v * this.duration)
      }
      constructor(mm) {
        if (this._closed = !1, Im(mm)) {
          if (null === mm.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = mm, this.format = mm.format, this.sampleRate = mm.sampleRate, this.numberOfFrames = mm.numberOfFrames, this.numberOfChannels = mm.numberOfChannels, this.timestamp = mm.timestamp / 1e6, this.duration = mm.numberOfFrames / mm.sampleRate
        } else if (mm instanceof Gm) {
          if (this._data = mm, mm._referenceCount++, this.format = mm.getFormat(), !sm.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = mm.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = mm.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = mm.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = mm.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!mm || "object" !== typeof mm) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!sm.has(mm.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(mm.sampleRate) || mm.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(mm.numberOfChannels) || 0 === mm.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(mm?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const xm = mm.data.byteLength / (hm(mm.format) * mm.numberOfChannels);
          if (!Number.isInteger(xm)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Qm;
          if (this.format = mm.format, this.sampleRate = mm.sampleRate, this.numberOfFrames = xm, this.numberOfChannels = mm.numberOfChannels, this.timestamp = mm.timestamp, this.duration = xm / mm.sampleRate, mm.data instanceof ArrayBuffer) Qm = new Uint8Array(mm.data);
          else {
            if (!ArrayBuffer.isView(mm.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Qm = new Uint8Array(mm.data.buffer, mm.data.byteOffset, mm.data.byteLength)
          }
          const am = this.numberOfFrames * this.numberOfChannels * hm(this.format);
          if (Qm.byteLength < am) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Qm
        }
        cm?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(mm) {
        if (!mm || "object" !== typeof mm) throw new TypeError("options must be an object.");
        if (!Number.isInteger(mm.planeIndex) || mm.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== mm.format && !sm.has(mm.format)) throw new TypeError("Invalid format.");
        if (void 0 !== mm.frameOffset && (!Number.isInteger(mm.frameOffset) || mm.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== mm.frameCount && (!Number.isInteger(mm.frameCount) || mm.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const xm = mm.format ?? this.format,
          Qm = mm.frameOffset ?? 0;
        if (Qm >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const am = void 0 !== mm.frameCount ? mm.frameCount : this.numberOfFrames - Qm;
        if (am > this.numberOfFrames - Qm) throw new RangeError("frameCount out of range");
        const Xm = hm(xm),
          Om = Um(xm);
        if (Om && mm.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Om && 0 !== mm.planeIndex) throw new RangeError("planeIndex out of range");
        return (Om ? am : am * this.numberOfChannels) * Xm
      }
      copyTo(mm, xm) {
        if (!(0, am.vb)(mm)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!xm || "object" !== typeof xm) throw new TypeError("options must be an object.");
        if (!Number.isInteger(xm.planeIndex) || xm.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== xm.format && !sm.has(xm.format)) throw new TypeError("Invalid format.");
        if (void 0 !== xm.frameOffset && (!Number.isInteger(xm.frameOffset) || xm.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== xm.frameCount && (!Number.isInteger(xm.frameCount) || xm.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Qm,
          frameCount: Xm,
          frameOffset: Om
        } = xm;
        let {
          planeIndex: nm
        } = xm, gm = this.format;
        const Ym = Qm ?? this.format;
        if (!Ym) throw new Error("Destination format not determined");
        const cm = this.numberOfFrames,
          Km = this.numberOfChannels,
          ym = Om ?? 0;
        if (ym >= cm) throw new RangeError("frameOffset out of range");
        const em = void 0 !== Xm ? Xm : cm - ym;
        if (em > cm - ym) throw new RangeError("frameCount out of range");
        const Fm = hm(Ym),
          bm = Um(Ym);
        if (bm && nm >= Km) throw new RangeError("planeIndex out of range");
        if (!bm && 0 !== nm) throw new RangeError("planeIndex out of range");
        const Vm = (bm ? em : em * Km) * Fm;
        if (mm.byteLength < Vm) throw new RangeError("Destination buffer is too small");
        const Dm = (0, am.vd)(mm),
          um = wm(Ym);
        if (Im(this._data)) {
          if ((0, am.ac)() && Km > 2 && Ym !== gm) return void Bm(this._data, Dm, gm, Ym, Km, nm, ym, em);
          try {
            return void this._data.copyTo(mm, {
              planeIndex: nm,
              frameOffset: ym,
              frameCount: em,
              format: Ym
            })
          } catch (km) {
            if ("f32-planar" === Ym) throw km;
            gm = "f32-planar"
          }
        }
        const Pm = Nm(gm),
          tm = hm(gm),
          Jm = Um(gm);
        let Am;
        if (this._data instanceof Gm) {
          const mm = mm => {
            const xm = this._data.getDataPlane(mm);
            if (!(xm instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Qm = cm * tm * (Jm ? 1 : Km);
            if (xm.byteLength !== Qm) throw new TypeError(`Data plane ${mm} has invalid size. Expected exactly ${Qm} bytes, got ${xm.byteLength} bytes.`);
            return xm
          };
          if (Jm)
            if (bm) Am = mm(nm), nm = 0;
            else {
              Am = new Uint8Array(cm * tm * Km);
              for (let xm = 0; xm < Km; xm++) {
                const Qm = mm(xm);
                Am.set(Qm, xm * cm * tm)
              }
            }
          else Am = mm(0)
        } else if (this._data instanceof Uint8Array) Am = this._data;
        else if ((0, am.L)("f32-planar" === gm), bm) Am = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: nm
        })), this._data.copyTo(Am, {
          format: "f32-planar",
          planeIndex: nm
        }), nm = 0;
        else {
          Am = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Km);
          for (let mm = 0; mm < Km; mm++) this._data.copyTo(Am.subarray(mm * cm * tm, (mm + 1) * cm * tm), {
            format: "f32-planar",
            planeIndex: mm
          })
        }
        const Zm = (0, am.vd)(Am);
        for (let am = 0; am < em; am++)
          if (bm) {
            let mm;
            mm = Jm ? (nm * cm + (am + ym)) * tm : ((am + ym) * Km + nm) * tm;
            um(Dm, am * Fm, Pm(Zm, mm))
          } else
            for (let mm = 0; mm < Km; mm++) {
              let xm;
              xm = Jm ? (mm * cm + (am + ym)) * tm : ((am + ym) * Km + mm) * tm;
              um(Dm, (am * Km + mm) * Fm, Pm(Zm, xm))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Gm) {
          const mm = new fm(this._data);
          return mm.setTimestamp(this.timestamp), mm
        }
        if (Im(this._data)) {
          const mm = new fm(this._data.clone());
          return mm.setTimestamp(this.timestamp), mm
        }
        return new fm({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(mm) || mm < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(xm) || xm < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (mm > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (xm > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (xm < mm) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Qm = xm - mm,
          am = hm(this.format);
        let Xm;
        if (Um(this.format)) {
          const xm = Qm * am;
          if (Xm = new Uint8Array(xm * this.numberOfChannels), Qm > 0)
            for (let am = 0; am < this.numberOfChannels; am++) this.copyTo(Xm.subarray(am * xm, (am + 1) * xm), {
              planeIndex: am,
              format: this.format,
              frameOffset: mm,
              frameCount: Qm
            })
        } else Xm = new Uint8Array(Qm * this.numberOfChannels * am), Qm > 0 && this.copyTo(Xm, {
          planeIndex: 0,
          format: this.format,
          frameOffset: mm,
          frameCount: Qm
        });
        return new fm({
          data: Xm,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + mm / this.sampleRate
        })
      }
      close() {
        this._closed || (cm?.unregister(this), this._data instanceof Gm ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Im(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Gm ? this._createAudioDataFromData() : Im(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Um(this.format)) {
          const mm = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            xm = new ArrayBuffer(mm * this.numberOfChannels);
          for (let Qm = 0; Qm < this.numberOfChannels; Qm++) this.copyTo(new Uint8Array(xm, Qm * mm, mm), {
            planeIndex: Qm,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: xm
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
          xm = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Qm = 0; Qm < this.numberOfChannels; Qm++) this.copyTo(xm, {
          planeIndex: Qm,
          format: "f32-planar"
        }), mm.copyToChannel(xm, Qm);
        return mm
      }
      setTimestamp(mm) {
        if (!Number.isFinite(mm)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = mm
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(mm, xm) {
        if (!(mm instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Qm = mm.numberOfChannels,
          am = mm.sampleRate,
          Xm = mm.length,
          Om = Math.floor(24e4 / Qm);
        let nm = 0,
          gm = Xm;
        for (; gm > 0;) {
          const Xm = Math.min(Om, gm),
            Ym = new Float32Array(Qm * Xm);
          for (let xm = 0; xm < Qm; xm++) mm.copyFromChannel(Ym.subarray(xm * Xm, (xm + 1) * Xm), xm, nm);
          yield new fm({
            format: "f32-planar",
            sampleRate: am,
            numberOfFrames: Xm,
            numberOfChannels: Qm,
            timestamp: xm + nm / am,
            data: Ym
          }), nm += Xm, gm -= Xm
        }
      }
      static fromAudioBuffer(mm, xm) {
        if (!(mm instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Qm = mm.numberOfChannels,
          am = mm.sampleRate,
          Xm = mm.length,
          Om = Math.floor(24e4 / Qm);
        let nm = 0,
          gm = Xm;
        const Ym = [];
        for (; gm > 0;) {
          const Xm = Math.min(Om, gm),
            cm = new Float32Array(Qm * Xm);
          for (let xm = 0; xm < Qm; xm++) mm.copyFromChannel(cm.subarray(xm * Xm, (xm + 1) * Xm), xm, nm);
          const Km = new fm({
            format: "f32-planar",
            sampleRate: am,
            numberOfFrames: Xm,
            numberOfChannels: Qm,
            timestamp: xm + nm / am,
            data: cm
          });
          Ym.push(Km), nm += Xm, gm -= Xm
        }
        return Ym
      }
    }
    const hm = mm => {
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
      Um = mm => {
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
      Nm = mm => {
        switch (mm) {
          case "u8":
          case "u8-planar":
            return (mm, xm) => (mm.getUint8(xm) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (mm, xm) => mm.getInt16(xm, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (mm, xm) => mm.getInt32(xm, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (mm, xm) => mm.getFloat32(xm, !0)
        }
      },
      wm = mm => {
        switch (mm) {
          case "u8":
          case "u8-planar":
            return (mm, xm, Qm) => mm.setUint8(xm, (0, am.V)(Math.round(128 * Qm) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (mm, xm, Qm) => mm.setInt16(xm, (0, am.V)(Math.round(32768 * Qm), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (mm, xm, Qm) => mm.setInt32(xm, (0, am.V)(Math.round(2147483648 * Qm), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (mm, xm, Qm) => mm.setFloat32(xm, Qm, !0)
        }
      },
      Im = mm => "undefined" !== typeof AudioData && mm instanceof AudioData,
      Em = mm => {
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
      Bm = (mm, xm, Qm, Xm, Om, nm, gm, Ym) => {
        const cm = Nm(Qm),
          Km = wm(Xm),
          ym = hm(Qm),
          em = hm(Xm),
          Fm = Um(Qm);
        if (Um(Xm))
          if (Fm) {
            const Xm = new ArrayBuffer(Ym * ym),
              Om = (0, am.vd)(Xm);
            mm.copyTo(Xm, {
              planeIndex: nm,
              frameOffset: gm,
              frameCount: Ym,
              format: Qm
            });
            for (let mm = 0; mm < Ym; mm++) {
              Km(xm, mm * em, cm(Om, mm * ym))
            }
          } else {
            const Xm = new ArrayBuffer(Ym * Om * ym),
              Fm = (0, am.vd)(Xm);
            mm.copyTo(Xm, {
              planeIndex: 0,
              frameOffset: gm,
              frameCount: Ym,
              format: Qm
            });
            for (let mm = 0; mm < Ym; mm++) {
              Km(xm, mm * em, cm(Fm, (mm * Om + nm) * ym))
            }
          }
        else if (Fm) {
          const Xm = new ArrayBuffer(Ym * ym),
            nm = (0, am.vd)(Xm);
          for (let am = 0; am < Om; am++) {
            mm.copyTo(Xm, {
              planeIndex: am,
              frameOffset: gm,
              frameCount: Ym,
              format: Qm
            });
            for (let mm = 0; mm < Ym; mm++) {
              Km(xm, (mm * Om + am) * em, cm(nm, mm * ym))
            }
          }
        } else {
          const Xm = new ArrayBuffer(Ym * Om * ym),
            nm = (0, am.vd)(Xm);
          mm.copyTo(Xm, {
            planeIndex: 0,
            frameOffset: gm,
            frameCount: Ym,
            format: Qm
          });
          for (let mm = 0; mm < Ym; mm++)
            for (let Qm = 0; Qm < Om; Qm++) {
              const am = mm * Om + Qm;
              Km(xm, am * em, cm(nm, am * ym))
            }
        }
      },
      pm = (mm, xm) => {
        const Qm = mm.allocationSize({
            format: xm,
            planeIndex: 0
          }),
          am = new ArrayBuffer(Qm);
        return mm.copyTo(am, {
          format: xm,
          planeIndex: 0
        }), new fm({
          data: am,
          format: xm,
          numberOfChannels: mm.numberOfChannels,
          sampleRate: mm.sampleRate,
          timestamp: mm.timestamp,
          duration: mm.duration
        })
      }
  },
  43387: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      g: () => cm,
      h: () => Om,
      j: () => Ym
    });
    const am = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Xm = /^WEBVTT(.|\n)*?\n{2}/,
      Om = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class nm {
      constructor(mm) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = mm
      }
      parse(mm) {
        let xm;
        if (mm = mm.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), am.lastIndex = 0, !this.preambleText) {
          if (!Xm.test(mm)) throw new Error("WebVTT preamble incorrect.");
          xm = am.exec(mm);
          const Qm = mm.slice(0, xm?.index ?? mm.length).trimEnd();
          if (!Qm) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Qm, xm && (mm = mm.slice(xm.index), am.lastIndex = 0)
        }
        for (; xm = am.exec(mm);) {
          const Qm = mm.slice(0, xm.index),
            Xm = xm[1],
            Om = xm.index + xm[0].length,
            nm = mm.indexOf("\n", Om) + 1,
            gm = mm.slice(Om, nm).trim();
          let cm = mm.indexOf("\n\n", Om); - 1 === cm && (cm = mm.length);
          const Km = Ym(xm[2]),
            ym = Ym(xm[3]) - Km,
            em = mm.slice(nm, cm).trim();
          mm = mm.slice(cm).trimStart(), am.lastIndex = 0;
          const Fm = {
              timestamp: Km / 1e3,
              duration: ym / 1e3,
              text: em,
              identifier: Xm,
              settings: gm,
              notes: Qm
            },
            bm = {};
          this.preambleEmitted || (bm.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Fm, bm)
        }
      }
    }
    const gm = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Ym = mm => {
        const xm = gm.exec(mm);
        if (!xm) throw new Error("Expected match.");
        return 36e5 * Number(xm[1] || "0") + 6e4 * Number(xm[2]) + 1e3 * Number(xm[3]) + Number(xm[4])
      },
      cm = mm => {
        const xm = Math.floor(mm / 36e5),
          Qm = Math.floor(mm % 36e5 / 6e4),
          am = Math.floor(mm % 6e4 / 1e3),
          Xm = mm % 1e3;
        return xm.toString().padStart(2, "0") + ":" + Qm.toString().padStart(2, "0") + ":" + am.toString().padStart(2, "0") + "." + Xm.toString().padStart(3, "0")
      }
  },
  43394: (mm, xm, Qm) => {
    var am;
    Qm.d(xm, {
      e: () => cm,
      i: () => Km,
      j: () => em,
      n: () => nm
    });
    var Xm = Qm(43399),
      Om = Qm(43329);
    "undefined" !== typeof(am || (am = Qm.t(Xm, 2))) && (am || (am = Qm.t(Xm, 2)));
    class nm extends Om.h {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(mm) {
        !1 !== this._monotonicity && (this._monotonicity = mm)
      }
      _dispatchWrite(mm, xm) {
        this.onwrite?.(mm, xm), this._emit("write", {
          start: mm,
          end: xm
        })
      }
      slice(mm) {
        if (!Number.isInteger(mm) || mm < 0) throw new TypeError("offset must be a non-negative integer.");
        return new ym(this, mm)
      }
    }
    const gm = 65536,
      Ym = 2 ** 32;
    class cm extends nm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !mm || "object" !== typeof mm) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== mm.onFinalize && "function" !== typeof mm.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = mm, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(gm, {
            maxByteLength: Ym
          })
        } catch {
          this._buffer = new ArrayBuffer(gm), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(gm);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(mm) {
        let xm = this._buffer.byteLength;
        for (; xm < mm;) xm *= 2;
        if (xm !== this._buffer.byteLength) {
          if (xm > Ym) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(xm);
          else {
            const mm = new ArrayBuffer(xm),
              Qm = new Uint8Array(mm);
            Qm.set(this._bytes, 0), this._buffer = mm, this._bytes = Qm
          }
        }
      }
      _start() {}
      _write(mm, xm) {
        this._ensureSize(xm + mm.byteLength), this._bytes.set(mm, xm), this._maxPos = Math.max(this._maxPos, xm + mm.byteLength), this._dispatchWrite(xm, xm + mm.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(mm, xm) {
        return this._bytes.slice(mm, xm)
      }
    }
    class Km extends nm {
      _start() {}
      _write(mm, xm) {
        this._dispatchWrite(xm, xm + mm.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class ym extends nm {
      constructor(mm, xm) {
        super(), this._baseTarget = mm, this._offset = xm
      }
      _start() {}
      _write(mm, xm) {
        this._baseTarget._write(mm, this._offset + xm), this._dispatchWrite(xm, xm + mm.byteLength)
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
    class em {
      constructor(mm, xm) {
        if (this.rootPath = mm, this.getTarget = xm, "string" !== typeof mm) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof xm) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43380: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => am
    });
    const am = "Mediabunny v1.61.3"
  },
  43390: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(43329);
    class Xm {
      constructor(mm, xm) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, mm._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = mm, mm._setMonotonicity(xm), mm._writerAcquired = !0
      }
      start() {
        (0, am.L)(!this.started), this.target._start(), this.started = !0
      }
      write(mm) {
        (0, am.L)(this.started && !this.finalized), this.maybeTrackWrites(mm), this.target._write(mm, this.pos), this.pos += mm.byteLength
      }
      seek(mm) {
        this.pos = mm
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, am.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, am.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(mm) {
        if (!this.trackedWrites) return;
        let xm = this.getPos();
        if (xm < this.trackedStart) {
          if (xm + mm.byteLength <= this.trackedStart) return;
          mm = mm.subarray(this.trackedStart - xm), xm = 0
        }
        const Qm = xm + mm.byteLength - this.trackedStart;
        let am = this.trackedWrites.byteLength;
        for (; am < Qm;) am *= 2;
        if (am !== this.trackedWrites.byteLength) {
          const mm = new Uint8Array(am);
          mm.set(this.trackedWrites, 0), this.trackedWrites = mm
        }
        this.trackedWrites.set(mm, xm - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, xm + mm.byteLength)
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