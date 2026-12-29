/*! For license information please see vzkonn.302.0cde97ef.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  43189: (hh, bh, Bh) => {
    function xh() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Vh(hh) {
      return hh instanceof Uint8Array && (!xh() || !Buffer.isBuffer(hh))
    }

    function kh(hh) {
      return hh instanceof ArrayBuffer
    }

    function Oh(hh) {
      return !!xh() && Buffer.isBuffer(hh)
    }
    var vh = Bh(43197).c,
      Zh = Bh(43201).e,
      Rh = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    bh.e = function(hh) {
      if (!Vh(hh) && !kh(hh) && !Oh(hh)) throw new TypeError(Rh);
      var bh = !1,
        Bh = !1;
      Vh(hh) ? bh = !0 : kh(hh) && (Bh = !0, hh = new Uint8Array(hh));
      var xh, vh, nh, oh = new Zh(hh),
        Wh = oh.maxCompressedLength();
      if (bh ? (xh = new Uint8Array(Wh), nh = oh.compressToBuffer(xh)) : Bh ? (xh = new ArrayBuffer(Wh), vh = new Uint8Array(xh), nh = oh.compressToBuffer(vh)) : (xh = Buffer.alloc(Wh), nh = oh.compressToBuffer(xh)), !xh.slice) {
        var Th = new Uint8Array(Array.prototype.slice.call(xh, 0, nh));
        if (bh) return Th;
        if (Bh) return Th.buffer;
        throw new Error("Not implemented")
      }
      return xh.slice(0, nh)
    }
  },
  43201: (hh, bh) => {
    var Bh = new Array(15);

    function xh(hh, bh) {
      return 506832829 * hh >>> bh
    }

    function Vh(hh, bh) {
      return hh[bh] + (hh[bh + 1] << 8) + (hh[bh + 2] << 16) + (hh[bh + 3] << 24)
    }

    function kh(hh, bh, Bh) {
      return hh[bh] === hh[Bh] && hh[bh + 1] === hh[Bh + 1] && hh[bh + 2] === hh[Bh + 2] && hh[bh + 3] === hh[Bh + 3]
    }

    function Oh(hh, bh, Bh, xh, Vh) {
      return Bh <= 60 ? (xh[Vh] = Bh - 1 << 2, Vh += 1) : Bh < 256 ? (xh[Vh] = 240, xh[Vh + 1] = Bh - 1, Vh += 2) : (xh[Vh] = 244, xh[Vh + 1] = Bh - 1 & 255, xh[Vh + 2] = Bh - 1 >>> 8, Vh += 3),
        function(hh, bh, Bh, xh, Vh) {
          var kh;
          for (kh = 0; kh < Vh; kh++) Bh[xh + kh] = hh[bh + kh]
        }(hh, bh, xh, Vh, Bh), Vh + Bh
    }

    function vh(hh, bh, Bh, xh) {
      return xh < 12 && Bh < 2048 ? (hh[bh] = 1 + (xh - 4 << 2) + (Bh >>> 8 << 5), hh[bh + 1] = 255 & Bh, bh + 2) : (hh[bh] = 2 + (xh - 1 << 2), hh[bh + 1] = 255 & Bh, hh[bh + 2] = Bh >>> 8, bh + 3)
    }

    function Zh(hh, bh, Bh, xh) {
      for (; xh >= 68;) bh = vh(hh, bh, Bh, 64), xh -= 64;
      return xh > 64 && (bh = vh(hh, bh, Bh, 60), xh -= 60), vh(hh, bh, Bh, xh)
    }

    function Rh(hh, bh, vh, Rh, nh) {
      for (var oh = 1; 1 << oh <= vh && oh <= 14;) oh += 1;
      var Wh = 32 - (oh -= 1);
      "undefined" === typeof Bh[oh] && (Bh[oh] = new Uint16Array(1 << oh));
      var Th, Hh = Bh[oh];
      for (Th = 0; Th < Hh.length; Th++) Hh[Th] = 0;
      var th, fh, Xh, Kh, mh, wh, lh, Ch, ih, Yh, Qh = bh + vh,
        Lh = bh,
        ph = bh,
        dh = !0;
      if (vh >= 15)
        for (th = Qh - 15, Xh = xh(Vh(hh, bh += 1), Wh); dh;) {
          wh = 32, Kh = bh;
          do {
            if (fh = Xh, lh = wh >>> 5, wh += 1, Kh = (bh = Kh) + lh, bh > th) {
              dh = !1;
              break
            }
            Xh = xh(Vh(hh, Kh), Wh), mh = Lh + Hh[fh], Hh[fh] = bh - Lh
          } while (!kh(hh, bh, mh));
          if (!dh) break;
          nh = Oh(hh, ph, bh - ph, Rh, nh);
          do {
            for (Ch = bh, ih = 4; bh + ih < Qh && hh[bh + ih] === hh[mh + ih];) ih += 1;
            if (bh += ih, nh = Zh(Rh, nh, Ch - mh, ih), ph = bh, bh >= th) {
              dh = !1;
              break
            }
            Hh[xh(Vh(hh, bh - 1), Wh)] = bh - 1 - Lh, mh = Lh + Hh[Yh = xh(Vh(hh, bh), Wh)], Hh[Yh] = bh - Lh
          } while (kh(hh, bh, mh));
          if (!dh) break;
          Xh = xh(Vh(hh, bh += 1), Wh)
        }
      return ph < Qh && (nh = Oh(hh, ph, Qh - ph, Rh, nh)), nh
    }

    function nh(hh) {
      this.array = hh
    }
    nh.prototype.maxCompressedLength = function() {
      var hh = this.array.length;
      return 32 + hh + Math.floor(hh / 6)
    }, nh.prototype.compressToBuffer = function(hh) {
      var bh, Bh = this.array,
        xh = Bh.length,
        Vh = 0,
        kh = 0;
      for (kh = function(hh, bh, Bh) {
          do {
            bh[Bh] = 127 & hh, (hh >>>= 7) > 0 && (bh[Bh] += 128), Bh += 1
          } while (hh > 0);
          return Bh
        }(xh, hh, kh); Vh < xh;) kh = Rh(Bh, Vh, bh = Math.min(xh - Vh, 65536), hh, kh), Vh += bh;
      return kh
    }, bh.e = nh
  },
  43197: (hh, bh) => {
    var Bh = [0, 255, 65535, 16777215, 4294967295];

    function xh(hh, bh, Bh, xh, Vh) {
      var kh;
      for (kh = 0; kh < Vh; kh++) Bh[xh + kh] = hh[bh + kh]
    }

    function Vh(hh, bh, Bh, xh) {
      var Vh;
      for (Vh = 0; Vh < xh; Vh++) hh[bh + Vh] = hh[bh - Bh + Vh]
    }

    function kh(hh) {
      this.array = hh, this.pos = 0
    }
    kh.prototype.readUncompressedLength = function() {
      for (var hh, bh, Bh = 0, xh = 0; xh < 32 && this.pos < this.array.length;) {
        if (hh = this.array[this.pos], this.pos += 1, (bh = 127 & hh) << xh >>> xh !== bh) return -1;
        if (Bh |= bh << xh, hh < 128) return Bh;
        xh += 7
      }
      return -1
    }, kh.prototype.uncompressToBuffer = function(hh) {
      for (var bh, kh, Oh, vh, Zh = this.array, Rh = Zh.length, nh = this.pos, oh = 0; nh < Zh.length;)
        if (bh = Zh[nh], nh += 1, 0 === (3 & bh)) {
          if ((kh = 1 + (bh >>> 2)) > 60) {
            if (nh + 3 >= Rh) return !1;
            Oh = kh - 60, kh = 1 + ((kh = Zh[nh] + (Zh[nh + 1] << 8) + (Zh[nh + 2] << 16) + (Zh[nh + 3] << 24)) & Bh[Oh]), nh += Oh
          }
          if (nh + kh > Rh) return !1;
          xh(Zh, nh, hh, oh, kh), nh += kh, oh += kh
        } else {
          switch (3 & bh) {
            case 1:
              kh = 4 + (bh >>> 2 & 7), vh = Zh[nh] + (bh >>> 5 << 8), nh += 1;
              break;
            case 2:
              if (nh + 1 >= Rh) return !1;
              kh = 1 + (bh >>> 2), vh = Zh[nh] + (Zh[nh + 1] << 8), nh += 2;
              break;
            case 3:
              if (nh + 3 >= Rh) return !1;
              kh = 1 + (bh >>> 2), vh = Zh[nh] + (Zh[nh + 1] << 8) + (Zh[nh + 2] << 16) + (Zh[nh + 3] << 24), nh += 4
          }
          if (0 === vh || vh > oh) return !1;
          Vh(hh, oh, vh, kh), oh += kh
        } return !0
    }, bh.c = kh
  },
  41990: hh => {
    hh.exports = function(hh, bh, Bh, xh) {
      var Vh = self || window;
      try {
        try {
          var kh;
          try {
            kh = new Vh.Blob([hh])
          } catch (Rh) {
            (kh = new(Vh.BlobBuilder || Vh.WebKitBlobBuilder || Vh.MozBlobBuilder || Vh.MSBlobBuilder)).append(hh), kh = kh.getBlob()
          }
          var Oh = Vh.URL || Vh.webkitURL,
            vh = Oh.createObjectURL(kh),
            Zh = new Vh[bh](vh, Bh);
          return Oh.revokeObjectURL(vh), Zh
        } catch (Rh) {
          return new Vh[bh]("data:application/javascript,".concat(encodeURIComponent(hh)), Bh)
        }
      } catch (Rh) {
        if (!xh) throw Error("Inline worker is not supported");
        return new Vh[bh](xh, Bh)
      }
    }
  },
  43344: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      f: () => Vh,
      j: () => Rh,
      l: () => Th,
      p: () => Oh,
      t: () => Hh
    });
    var xh = Bh(43353);
    const Vh = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      kh = [-1, 1, 2, 3, 4, 5, 6, 8],
      Oh = hh => {
        if (!hh || hh.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const bh = new xh.b(hh),
          Bh = vh(bh),
          {
            frequencyIndex: Vh,
            sampleRate: Oh
          } = Zh(bh),
          Rh = bh.readBits(4);
        let nh = null;
        Rh >= 1 && Rh <= 7 && (nh = kh[Rh]);
        let oh = Bh,
          Wh = !1,
          Th = Oh;
        if (5 === Bh || 29 === Bh) Wh = 29 === Bh, Th = Zh(bh).sampleRate, oh = vh(bh), 22 === oh && bh.skipBits(4);
        else
          for (; bh.getBitsLeft() > 15;) {
            const hh = bh.pos;
            if (695 === bh.readBits(11)) {
              5 === vh(bh) && bh.readBits(1) && (Th = Zh(bh).sampleRate, bh.getBitsLeft() > 11 && 1352 === bh.readBits(11) && (Wh = !!bh.readBits(1)));
              break
            }
            bh.pos = hh + 1
          }
        return null !== nh && nh > 1 && (Wh = !1), {
          objectType: Bh,
          coreObjectType: oh,
          frequencyIndex: Vh,
          channelConfiguration: Rh,
          outputSampleRate: Th,
          outputNumberOfChannels: Wh && 1 === nh ? 2 : nh
        }
      },
      vh = hh => {
        const bh = hh.readBits(5);
        return 31 === bh ? 32 + hh.readBits(6) : bh
      },
      Zh = hh => {
        const bh = hh.readBits(4);
        return 15 === bh ? {
          frequencyIndex: bh,
          sampleRate: hh.readBits(24)
        } : {
          frequencyIndex: bh,
          sampleRate: bh < Vh.length ? Vh[bh] : null
        }
      },
      Rh = hh => {
        const bh = 5 === hh.objectType || 29 === hh.objectType,
          Bh = 29 === hh.objectType,
          Vh = bh ? hh.outputSampleRate / 2 : hh.outputSampleRate,
          Oh = Bh ? 1 : hh.outputNumberOfChannels,
          vh = kh.indexOf(Oh);
        if (-1 === vh) throw new TypeError(`Unsupported number of channels: ${hh.outputNumberOfChannels}`);
        let Zh = 16;
        hh.objectType >= 32 && (Zh += 6), 15 === Wh(Vh) && (Zh += 24), bh && (Zh += 9, 15 === Wh(hh.outputSampleRate) && (Zh += 24));
        const Rh = Math.ceil(Zh / 8),
          Th = new Uint8Array(Rh),
          Hh = new xh.b(Th);
        return nh(Hh, hh.objectType), oh(Hh, Vh), Hh.writeBits(4, vh), bh && (oh(Hh, hh.outputSampleRate), nh(Hh, 2)), Hh.writeBits(3, 0), Th
      },
      nh = (hh, bh) => {
        bh < 32 ? hh.writeBits(5, bh) : (hh.writeBits(5, 31), hh.writeBits(6, bh - 32))
      },
      oh = (hh, bh) => {
        const Bh = Wh(bh);
        hh.writeBits(4, Bh), 15 === Bh && hh.writeBits(24, bh)
      },
      Wh = hh => {
        const bh = Vh.indexOf(hh);
        return -1 === bh ? 15 : bh
      },
      Th = hh => {
        const bh = new Uint8Array(7),
          Bh = new xh.b(bh),
          {
            coreObjectType: Vh,
            frequencyIndex: kh,
            channelConfiguration: Oh
          } = hh,
          vh = Vh - 1;
        return Bh.writeBits(12, 4095), Bh.writeBits(1, 0), Bh.writeBits(2, 0), Bh.writeBits(1, 1), Bh.writeBits(2, vh), Bh.writeBits(4, kh), Bh.writeBits(1, 0), Bh.writeBits(3, Oh), Bh.writeBits(1, 0), Bh.writeBits(1, 0), Bh.writeBits(1, 0), Bh.writeBits(1, 0), Bh.skipBits(13), Bh.writeBits(11, 2047), Bh.writeBits(2, 0), {
          header: bh,
          bitstream: Bh
        }
      },
      Hh = (hh, bh) => {
        hh.pos = 30, hh.writeBits(13, bh)
      }
  },
  43353: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh
    });
    class xh {
      constructor(hh) {
        this.bytes = hh, this.pos = 0
      }
      seekToByte(hh) {
        this.pos = 8 * hh
      }
      readBit() {
        const hh = Math.floor(this.pos / 8),
          bh = this.bytes[hh] ?? 0,
          Bh = 7 - (7 & this.pos),
          xh = (bh & 1 << Bh) >> Bh;
        return this.pos++, xh
      }
      readBits(hh) {
        if (1 === hh) return this.readBit();
        let bh = 0;
        for (let Bh = 0; Bh < hh; Bh++) bh <<= 1, bh |= this.readBit();
        return bh
      }
      writeBits(hh, bh) {
        const Bh = this.pos + hh;
        for (let xh = this.pos; xh < Bh; xh++) {
          const hh = Math.floor(xh / 8);
          let Vh = this.bytes[hh];
          const kh = 7 - (7 & xh);
          Vh &= ~(1 << kh), Vh |= (bh & 1 << Bh - xh - 1) >> Bh - xh - 1 << kh, this.bytes[hh] = Vh
        }
        this.pos = Bh
      }
      copyBits(hh, bh) {
        let Bh = 0;
        for (; Bh < hh - 7; Bh += 8) this.writeBits(8, bh.readBits(8));
        const xh = hh - Bh;
        xh > 0 && this.writeBits(xh, bh.readBits(xh))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const hh = this.pos / 8,
          bh = this.bytes[hh] ?? 0;
        return this.pos += 8, bh
      }
      skipBits(hh) {
        this.pos += hh
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const hh = new xh(this.bytes);
        return hh.pos = this.pos, hh
      }
    }
  },
  43369: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => uh,
      f: () => Zh,
      h: () => hb,
      k: () => Ah,
      m: () => Rh,
      o: () => eh,
      r: () => Hb,
      v: () => Xh,
      z: () => Kh,
      B: () => Mh,
      E: () => lh,
      F: () => sh,
      I: () => Uh,
      P: () => jh,
      M: () => mh,
      S: () => ph,
      W: () => Hh,
      Z: () => Lh,
      ab: () => ch,
      db: () => Wh,
      fb: () => Th,
      hb: () => Eh,
      jb: () => ob,
      nb: () => Bb,
      ob: () => rh,
      rb: () => Gh,
      sb: () => Ph,
      vb: () => wh,
      zb: () => Fh
    });
    var xh = Bh(43360),
      Vh = Bh(43326),
      kh = Bh(43374);
    const Oh = [48e3, 44100, 32e3],
      vh = [24e3, 22050, 16e3];
    var Zh, Rh, nh = Bh(43353),
      oh = Bh(43378);
    ! function(hh) {
      hh[hh.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", hh[hh.SLICE_DPA = 2] = "SLICE_DPA", hh[hh.SLICE_DPB = 3] = "SLICE_DPB", hh[hh.SLICE_DPC = 4] = "SLICE_DPC", hh[hh.IDR = 5] = "IDR", hh[hh.SEI = 6] = "SEI", hh[hh.SPS = 7] = "SPS", hh[hh.PPS = 8] = "PPS", hh[hh.AUD = 9] = "AUD", hh[hh.SPS_EXT = 13] = "SPS_EXT"
    }(Zh || (Zh = {})),
    function(hh) {
      hh[hh.RASL_N = 8] = "RASL_N", hh[hh.RASL_R = 9] = "RASL_R", hh[hh.BLA_W_LP = 16] = "BLA_W_LP", hh[hh.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", hh[hh.VPS_NUT = 32] = "VPS_NUT", hh[hh.SPS_NUT = 33] = "SPS_NUT", hh[hh.PPS_NUT = 34] = "PPS_NUT", hh[hh.AUD_NUT = 35] = "AUD_NUT", hh[hh.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", hh[hh.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Rh || (Rh = {}));
    const Wh = function*(hh) {
        let bh = 0,
          Bh = -1;
        for (; bh < hh.length - 2;) {
          const xh = hh.indexOf(0, bh);
          if (-1 === xh || xh >= hh.length - 2) break;
          bh = xh;
          let Vh = 0;
          bh + 3 < hh.length && 0 === hh[bh + 1] && 0 === hh[bh + 2] && 1 === hh[bh + 3] ? Vh = 4 : 0 === hh[bh + 1] && 1 === hh[bh + 2] && (Vh = 3), 0 !== Vh ? (-1 !== Bh && bh > Bh && (yield {
            offset: Bh,
            length: bh - Bh
          }), Bh = bh + Vh, bh = Bh) : bh++
        } - 1 !== Bh && Bh < hh.length && (yield {
          offset: Bh,
          length: hh.length - Bh
        })
      },
      Th = function*(hh, bh) {
        let Bh = 0;
        const xh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
        for (; Bh + bh <= hh.length;) {
          let hh;
          1 === bh ? hh = xh.getUint8(Bh) : 2 === bh ? hh = xh.getUint16(Bh, !1) : 3 === bh ? hh = (0, Vh.jb)(xh, Bh, !1) : ((0, Vh.I)(4 === bh), hh = xh.getUint32(Bh, !1)), Bh += bh, yield {
            offset: Bh,
            length: hh
          }, Bh += hh
        }
      },
      Hh = hh => 31 & hh,
      th = hh => {
        const bh = [],
          Bh = hh.length;
        for (let xh = 0; xh < Bh; xh++) xh + 2 < Bh && 0 === hh[xh] && 0 === hh[xh + 1] && 3 === hh[xh + 2] ? (bh.push(0, 0), xh += 2) : bh.push(hh[xh]);
        return new Uint8Array(bh)
      },
      fh = new Uint8Array([0, 0, 0, 1]),
      Xh = hh => {
        const bh = hh.reduce(((hh, bh) => hh + fh.byteLength + bh.byteLength), 0),
          Bh = new Uint8Array(bh);
        let xh = 0;
        for (const Vh of hh) Bh.set(fh, xh), xh += fh.byteLength, Bh.set(Vh, xh), xh += Vh.byteLength;
        return Bh
      },
      Kh = (hh, bh) => {
        const Bh = hh.reduce(((hh, Bh) => hh + bh + Bh.byteLength), 0),
          xh = new Uint8Array(Bh);
        let kh = 0;
        for (const Oh of hh) {
          const hh = new DataView(xh.buffer, xh.byteOffset, xh.byteLength);
          switch (bh) {
            case 1:
              hh.setUint8(kh, Oh.byteLength);
              break;
            case 2:
              hh.setUint16(kh, Oh.byteLength, !1);
              break;
            case 3:
              (0, Vh.Oc)(hh, kh, Oh.byteLength, !1);
              break;
            case 4:
              hh.setUint32(kh, Oh.byteLength, !1)
          }
          kh += bh, xh.set(Oh, kh), kh += Oh.byteLength
        }
        return xh
      },
      mh = hh => {
        try {
          const bh = [],
            Bh = [],
            xh = [];
          for (const Vh of Wh(hh)) {
            const kh = hh.subarray(Vh.offset, Vh.offset + Vh.length),
              Oh = Hh(kh[0]);
            Oh === Zh.SPS ? bh.push(kh) : Oh === Zh.PPS ? Bh.push(kh) : Oh === Zh.SPS_EXT && xh.push(kh)
          }
          if (0 === bh.length) return null;
          if (0 === Bh.length) return null;
          const kh = bh[0],
            Oh = ih(kh);
          (0, Vh.I)(null !== Oh);
          const vh = 100 === Oh.profileIdc || 110 === Oh.profileIdc || 122 === Oh.profileIdc || 144 === Oh.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Oh.profileIdc,
            profileCompatibility: Oh.constraintFlags,
            avcLevelIndication: Oh.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: bh,
            pictureParameterSets: Bh,
            chromaFormat: vh ? Oh.chromaFormatIdc : null,
            bitDepthLumaMinus8: vh ? Oh.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: vh ? Oh.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: vh ? xh : null
          }
        } catch (bh) {
          return kh.d._error("Error building AVC Decoder Configuration Record:", bh), null
        }
      },
      wh = hh => {
        const bh = [];
        bh.push(hh.configurationVersion), bh.push(hh.avcProfileIndication), bh.push(hh.profileCompatibility), bh.push(hh.avcLevelIndication), bh.push(252 | 3 & hh.lengthSizeMinusOne), bh.push(224 | 31 & hh.sequenceParameterSets.length);
        for (const Bh of hh.sequenceParameterSets) {
          const hh = Bh.byteLength;
          bh.push(hh >> 8), bh.push(255 & hh);
          for (let xh = 0; xh < hh; xh++) bh.push(Bh[xh])
        }
        bh.push(hh.pictureParameterSets.length);
        for (const Bh of hh.pictureParameterSets) {
          const hh = Bh.byteLength;
          bh.push(hh >> 8), bh.push(255 & hh);
          for (let xh = 0; xh < hh; xh++) bh.push(Bh[xh])
        }
        if ((100 === hh.avcProfileIndication || 110 === hh.avcProfileIndication || 122 === hh.avcProfileIndication || 144 === hh.avcProfileIndication) && null !== hh.chromaFormat) {
          (0, Vh.I)(null !== hh.bitDepthLumaMinus8), (0, Vh.I)(null !== hh.bitDepthChromaMinus8), (0, Vh.I)(null !== hh.sequenceParameterSetExt), bh.push(252 | 3 & hh.chromaFormat), bh.push(248 | 7 & hh.bitDepthLumaMinus8), bh.push(248 | 7 & hh.bitDepthChromaMinus8), bh.push(hh.sequenceParameterSetExt.length);
          for (const Bh of hh.sequenceParameterSetExt) {
            const hh = Bh.byteLength;
            bh.push(hh >> 8), bh.push(255 & hh);
            for (let xh = 0; xh < hh; xh++) bh.push(Bh[xh])
          }
        }
        return new Uint8Array(bh)
      },
      lh = hh => {
        try {
          const bh = (0, Vh.Yc)(hh);
          let Bh = 0;
          const xh = bh.getUint8(Bh++),
            kh = bh.getUint8(Bh++),
            Oh = bh.getUint8(Bh++),
            vh = bh.getUint8(Bh++),
            Zh = 3 & bh.getUint8(Bh++),
            Rh = 31 & bh.getUint8(Bh++),
            nh = [];
          for (let Vh = 0; Vh < Rh; Vh++) {
            const xh = bh.getUint16(Bh, !1);
            Bh += 2, nh.push(hh.subarray(Bh, Bh + xh)), Bh += xh
          }
          const oh = bh.getUint8(Bh++),
            Wh = [];
          for (let Vh = 0; Vh < oh; Vh++) {
            const xh = bh.getUint16(Bh, !1);
            Bh += 2, Wh.push(hh.subarray(Bh, Bh + xh)), Bh += xh
          }
          const Th = {
            configurationVersion: xh,
            avcProfileIndication: kh,
            profileCompatibility: Oh,
            avcLevelIndication: vh,
            lengthSizeMinusOne: Zh,
            sequenceParameterSets: nh,
            pictureParameterSets: Wh,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === kh || 110 === kh || 122 === kh || 144 === kh) && Bh + 4 <= hh.length) {
            const xh = 3 & bh.getUint8(Bh++),
              Vh = 7 & bh.getUint8(Bh++),
              kh = 7 & bh.getUint8(Bh++),
              Oh = bh.getUint8(Bh++);
            Th.chromaFormat = xh, Th.bitDepthLumaMinus8 = Vh, Th.bitDepthChromaMinus8 = kh;
            const vh = [];
            for (let Zh = 0; Zh < Oh; Zh++) {
              const xh = bh.getUint16(Bh, !1);
              Bh += 2, vh.push(hh.subarray(Bh, Bh + xh)), Bh += xh
            }
            Th.sequenceParameterSetExt = vh
          }
          return Th
        } catch (bh) {
          return kh.d._error("Error deserializing AVC Decoder Configuration Record:", bh), null
        }
      },
      Ch = {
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
      ih = hh => {
        try {
          const bh = th(hh),
            Bh = new nh.b(bh);
          Bh.skipBits(1), Bh.skipBits(2);
          if (7 !== Bh.readBits(5)) return null;
          const kh = Bh.readAlignedByte(),
            Oh = Bh.readAlignedByte(),
            vh = Bh.readAlignedByte();
          (0, Vh.pc)(Bh);
          let Zh = 1,
            Rh = 0,
            oh = 0,
            Wh = 0;
          if (100 === kh || 110 === kh || 122 === kh || 244 === kh || 44 === kh || 83 === kh || 86 === kh || 118 === kh || 128 === kh) {
            Zh = (0, Vh.pc)(Bh), 3 === Zh && (Wh = Bh.readBits(1)), Rh = (0, Vh.pc)(Bh), oh = (0, Vh.pc)(Bh), Bh.skipBits(1);
            if (Bh.readBits(1))
              for (let hh = 0; hh < (3 !== Zh ? 8 : 12); hh++) {
                if (Bh.readBits(1)) {
                  const bh = hh < 6 ? 16 : 64;
                  let xh = 8,
                    kh = 8;
                  for (let hh = 0; hh < bh; hh++) {
                    if (0 !== kh) {
                      kh = (xh + (0, Vh.rc)(Bh) + 256) % 256
                    }
                    xh = 0 === kh ? xh : kh
                  }
                }
              }
          }(0, Vh.pc)(Bh);
          const Th = (0, Vh.pc)(Bh);
          if (0 === Th)(0, Vh.pc)(Bh);
          else if (1 === Th) {
            Bh.skipBits(1), (0, Vh.rc)(Bh), (0, Vh.rc)(Bh);
            const hh = (0, Vh.pc)(Bh);
            for (let bh = 0; bh < hh; bh++)(0, Vh.rc)(Bh)
          }(0, Vh.pc)(Bh), Bh.skipBits(1);
          const Hh = (0, Vh.pc)(Bh),
            fh = (0, Vh.pc)(Bh),
            Xh = 16 * (Hh + 1),
            Kh = 16 * (fh + 1);
          let mh = Xh,
            wh = Kh;
          const lh = Bh.readBits(1);
          lh || Bh.skipBits(1), Bh.skipBits(1);
          if (Bh.readBits(1)) {
            const hh = (0, Vh.pc)(Bh),
              bh = (0, Vh.pc)(Bh),
              xh = (0, Vh.pc)(Bh),
              kh = (0, Vh.pc)(Bh);
            let Oh, vh;
            if (0 === (0 === Wh ? Zh : 0)) Oh = 1, vh = 2 - lh;
            else {
              Oh = 3 === Zh ? 1 : 2, vh = (1 === Zh ? 2 : 1) * (2 - lh)
            }
            mh -= Oh * (hh + bh), wh -= vh * (xh + kh)
          }
          let ih = 2,
            Qh = 2,
            Lh = 2,
            ph = 0,
            dh = {
              num: 1,
              den: 1
            },
            Ih = null,
            Jh = null,
            Sh = null,
            ah = null;
          const Nh = Bh.pos;
          if (Bh.readBits(1)) {
            if (Bh.readBits(1)) {
              const hh = Bh.readBits(8);
              if (255 === hh) dh = {
                num: Bh.readBits(16),
                den: Bh.readBits(16)
              };
              else {
                const bh = Ch[hh];
                bh && (dh = bh)
              }
            }
            Bh.readBits(1) && Bh.skipBits(1);
            if (Bh.readBits(1)) {
              Bh.skipBits(3), ph = Bh.readBits(1);
              Bh.readBits(1) && (ih = Bh.readBits(8), Qh = Bh.readBits(8), Lh = Bh.readBits(8))
            }
            Bh.readBits(1) && ((0, Vh.pc)(Bh), (0, Vh.pc)(Bh));
            Bh.readBits(1) && (Bh.skipBits(32), Bh.skipBits(32), Bh.skipBits(1));
            const hh = Bh.readBits(1);
            hh && Yh(Bh);
            const bh = Bh.readBits(1);
            bh && Yh(Bh), (hh || bh) && Bh.skipBits(1), Bh.skipBits(1), Sh = Bh.pos, ah = Bh.readBits(1), ah && (Bh.skipBits(1), (0, Vh.pc)(Bh), (0, Vh.pc)(Bh), (0, Vh.pc)(Bh), (0, Vh.pc)(Bh), Ih = (0, Vh.pc)(Bh), Jh = (0, Vh.pc)(Bh))
          }
          if (null === Ih) {
            (0, Vh.I)(null === Jh);
            if (44 !== kh && 86 !== kh && 100 !== kh && 110 !== kh && 122 !== kh && 244 !== kh || !(16 & Oh)) {
              const hh = Hh + 1,
                bh = (2 - lh) * (fh + 1),
                Bh = xh.f.find((hh => hh.level >= vh)) ?? (0, Vh.Ub)(xh.f),
                kh = Math.min(Math.floor(Bh.maxDpbMbs / (hh * bh)), 16);
              Ih = kh, Jh = kh
            } else Ih = 0, Jh = 0
          }
          return (0, Vh.I)(null !== Jh), {
            emulationUnpreventedBytes: bh,
            profileIdc: kh,
            constraintFlags: Oh,
            levelIdc: vh,
            frameMbsOnlyFlag: lh,
            chromaFormatIdc: Zh,
            bitDepthLumaMinus8: Rh,
            bitDepthChromaMinus8: oh,
            codedWidth: Xh,
            codedHeight: Kh,
            displayWidth: mh,
            displayHeight: wh,
            pixelAspectRatio: dh,
            colourPrimaries: ih,
            matrixCoefficients: Lh,
            transferCharacteristics: Qh,
            fullRangeFlag: ph,
            numReorderFrames: Ih,
            maxDecFrameBuffering: Jh,
            vuiParametersFlagBitOffset: Nh,
            bitstreamRestrictionFlagBitOffset: Sh,
            bitstreamRestrictionFlag: ah
          }
        } catch (bh) {
          return kh.d._error("Error parsing AVC SPS:", bh), null
        }
      },
      Yh = hh => {
        const bh = (0, Vh.pc)(hh);
        hh.skipBits(4), hh.skipBits(4);
        for (let Bh = 0; Bh <= bh; Bh++)(0, Vh.pc)(hh), (0, Vh.pc)(hh), hh.skipBits(1);
        hh.skipBits(5), hh.skipBits(5), hh.skipBits(5), hh.skipBits(5)
      },
      Qh = (hh, bh) => {
        if (bh.description) {
          const Bh = 3 & (0, Vh.ad)(bh.description)[21];
          return Th(hh, Bh + 1)
        }
        return Wh(hh)
      },
      Lh = hh => hh >> 1 & 63,
      ph = hh => {
        try {
          const bh = [],
            Bh = [],
            xh = [],
            Oh = [];
          for (const Vh of Wh(hh)) {
            const kh = hh.subarray(Vh.offset, Vh.offset + Vh.length),
              vh = Lh(kh[0]);
            vh === Rh.VPS_NUT ? bh.push(kh) : vh === Rh.SPS_NUT ? Bh.push(kh) : vh === Rh.PPS_NUT ? xh.push(kh) : vh !== Rh.PREFIX_SEI_NUT && vh !== Rh.SUFFIX_SEI_NUT || Oh.push(kh)
          }
          if (0 === Bh.length || 0 === xh.length) return null;
          const vh = (hh => {
            try {
              const bh = new nh.b(th(hh));
              bh.skipBits(16), bh.readBits(4);
              const Bh = bh.readBits(3),
                xh = bh.readBits(1),
                {
                  general_profile_space: kh,
                  general_tier_flag: Oh,
                  general_profile_idc: vh,
                  general_profile_compatibility_flags: Zh,
                  general_constraint_indicator_flags: Rh,
                  general_level_idc: oh
                } = dh(bh, Bh);
              (0, Vh.pc)(bh);
              const Wh = (0, Vh.pc)(bh);
              let Th = 0;
              3 === Wh && (Th = bh.readBits(1));
              const Hh = (0, Vh.pc)(bh),
                fh = (0, Vh.pc)(bh);
              let Xh = Hh,
                Kh = fh;
              if (bh.readBits(1)) {
                const hh = (0, Vh.pc)(bh),
                  Bh = (0, Vh.pc)(bh),
                  xh = (0, Vh.pc)(bh),
                  kh = (0, Vh.pc)(bh);
                let Oh = 1,
                  vh = 1;
                const Zh = 0 === Th ? Wh : 0;
                1 === Zh ? (Oh = 2, vh = 2) : 2 === Zh && (Oh = 2, vh = 1), Xh -= (hh + Bh) * Oh, Kh -= (xh + kh) * vh
              }
              const mh = (0, Vh.pc)(bh),
                wh = (0, Vh.pc)(bh);
              (0, Vh.pc)(bh);
              const lh = bh.readBits(1);
              let Ch = 0;
              for (let hh = lh ? 0 : Bh; hh <= Bh; hh++)(0, Vh.pc)(bh), Ch = (0, Vh.pc)(bh), (0, Vh.pc)(bh);
              (0, Vh.pc)(bh), (0, Vh.pc)(bh), (0, Vh.pc)(bh), (0, Vh.pc)(bh), (0, Vh.pc)(bh), (0, Vh.pc)(bh), bh.readBits(1) && bh.readBits(1) && Ih(bh), bh.skipBits(1), bh.skipBits(1), bh.readBits(1) && (bh.skipBits(4), bh.skipBits(4), (0, Vh.pc)(bh), (0, Vh.pc)(bh), bh.skipBits(1));
              const ih = (0, Vh.pc)(bh);
              if (Jh(bh, ih), bh.readBits(1)) {
                const hh = (0, Vh.pc)(bh);
                for (let Bh = 0; Bh < hh; Bh++)(0, Vh.pc)(bh), bh.skipBits(1)
              }
              bh.skipBits(1), bh.skipBits(1);
              let Yh = 2,
                Qh = 2,
                Lh = 2,
                ph = 0,
                Sh = 0,
                Nh = {
                  num: 1,
                  den: 1
                };
              if (bh.readBits(1)) {
                const hh = ah(bh, Bh);
                Nh = hh.pixelAspectRatio, Yh = hh.colourPrimaries, Qh = hh.transferCharacteristics, Lh = hh.matrixCoefficients, ph = hh.fullRangeFlag, Sh = hh.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Xh,
                displayHeight: Kh,
                pixelAspectRatio: Nh,
                colourPrimaries: Yh,
                transferCharacteristics: Qh,
                matrixCoefficients: Lh,
                fullRangeFlag: ph,
                maxDecFrameBuffering: Ch + 1,
                spsMaxSubLayersMinus1: Bh,
                spsTemporalIdNestingFlag: xh,
                generalProfileSpace: kh,
                generalTierFlag: Oh,
                generalProfileIdc: vh,
                generalProfileCompatibilityFlags: Zh,
                generalConstraintIndicatorFlags: Rh,
                generalLevelIdc: oh,
                chromaFormatIdc: Wh,
                bitDepthLumaMinus8: mh,
                bitDepthChromaMinus8: wh,
                minSpatialSegmentationIdc: Sh
              }
            } catch (bh) {
              return kh.d._error("Error parsing HEVC SPS:", bh), null
            }
          })(Bh[0]);
          if (!vh) return null;
          let Zh = 0;
          if (xh.length > 0) {
            const hh = xh[0],
              bh = new nh.b(th(hh));
            bh.skipBits(16), (0, Vh.pc)(bh), (0, Vh.pc)(bh), bh.skipBits(1), bh.skipBits(1), bh.skipBits(3), bh.skipBits(1), bh.skipBits(1), (0, Vh.pc)(bh), (0, Vh.pc)(bh), (0, Vh.rc)(bh), bh.skipBits(1), bh.skipBits(1), bh.readBits(1) && (0, Vh.pc)(bh), (0, Vh.rc)(bh), (0, Vh.rc)(bh), bh.skipBits(1), bh.skipBits(1), bh.skipBits(1), bh.skipBits(1);
            const Bh = bh.readBits(1),
              kh = bh.readBits(1);
            Zh = Bh || kh ? Bh && !kh ? 2 : !Bh && kh ? 3 : 0 : 0
          }
          const oh = [...bh.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Rh.VPS_NUT,
            nalUnits: bh
          }] : [], ...Bh.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Rh.SPS_NUT,
            nalUnits: Bh
          }] : [], ...xh.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Rh.PPS_NUT,
            nalUnits: xh
          }] : [], ...Oh.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Lh(Oh[0][0]),
            nalUnits: Oh
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: vh.generalProfileSpace,
            generalTierFlag: vh.generalTierFlag,
            generalProfileIdc: vh.generalProfileIdc,
            generalProfileCompatibilityFlags: vh.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: vh.generalConstraintIndicatorFlags,
            generalLevelIdc: vh.generalLevelIdc,
            minSpatialSegmentationIdc: vh.minSpatialSegmentationIdc,
            parallelismType: Zh,
            chromaFormatIdc: vh.chromaFormatIdc,
            bitDepthLumaMinus8: vh.bitDepthLumaMinus8,
            bitDepthChromaMinus8: vh.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: vh.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: vh.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: oh
          }
        } catch (bh) {
          return kh.d._error("Error building HEVC Decoder Configuration Record:", bh), null
        }
      },
      dh = (hh, bh) => {
        const Bh = hh.readBits(2),
          xh = hh.readBits(1),
          Vh = hh.readBits(5);
        let kh = 0;
        for (let nh = 0; nh < 32; nh++) kh = kh << 1 | hh.readBits(1);
        const Oh = new Uint8Array(6);
        for (let nh = 0; nh < 6; nh++) Oh[nh] = hh.readBits(8);
        const vh = hh.readBits(8),
          Zh = [],
          Rh = [];
        for (let nh = 0; nh < bh; nh++) Zh.push(hh.readBits(1)), Rh.push(hh.readBits(1));
        if (bh > 0)
          for (let nh = bh; nh < 8; nh++) hh.skipBits(2);
        for (let nh = 0; nh < bh; nh++) Zh[nh] && hh.skipBits(88), Rh[nh] && hh.skipBits(8);
        return {
          general_profile_space: Bh,
          general_tier_flag: xh,
          general_profile_idc: Vh,
          general_profile_compatibility_flags: kh,
          general_constraint_indicator_flags: Oh,
          general_level_idc: vh
        }
      },
      Ih = hh => {
        for (let bh = 0; bh < 4; bh++)
          for (let Bh = 0; Bh < (3 === bh ? 2 : 6); Bh++) {
            if (hh.readBits(1)) {
              const Bh = Math.min(64, 1 << 4 + (bh << 1));
              bh > 1 && (0, Vh.rc)(hh);
              for (let bh = 0; bh < Bh; bh++)(0, Vh.rc)(hh)
            } else(0, Vh.pc)(hh)
          }
      },
      Jh = (hh, bh) => {
        const Bh = [];
        for (let xh = 0; xh < bh; xh++) Bh[xh] = Sh(hh, xh, bh, Bh)
      },
      Sh = (hh, bh, Bh, xh) => {
        let kh = 0,
          Oh = 0,
          vh = 0;
        if (0 !== bh && (Oh = hh.readBits(1)), Oh) {
          if (bh === Bh) {
            vh = bh - ((0, Vh.pc)(hh) + 1)
          } else vh = bh - 1;
          hh.readBits(1), (0, Vh.pc)(hh);
          const Oh = xh[vh] ?? 0;
          for (let bh = 0; bh <= Oh; bh++) {
            hh.readBits(1) || hh.readBits(1)
          }
          kh = xh[vh]
        } else {
          const bh = (0, Vh.pc)(hh),
            Bh = (0, Vh.pc)(hh);
          for (let xh = 0; xh < bh; xh++)(0, Vh.pc)(hh), hh.readBits(1);
          for (let xh = 0; xh < Bh; xh++)(0, Vh.pc)(hh), hh.readBits(1);
          kh = bh + Bh
        }
        return kh
      },
      ah = (hh, bh) => {
        let Bh = 2,
          xh = 2,
          kh = 2,
          Oh = 0,
          vh = 0,
          Zh = {
            num: 1,
            den: 1
          };
        if (hh.readBits(1)) {
          const bh = hh.readBits(8);
          if (255 === bh) Zh = {
            num: hh.readBits(16),
            den: hh.readBits(16)
          };
          else {
            const hh = Ch[bh];
            hh && (Zh = hh)
          }
        }
        return hh.readBits(1) && hh.readBits(1), hh.readBits(1) && (hh.readBits(3), Oh = hh.readBits(1), hh.readBits(1) && (Bh = hh.readBits(8), xh = hh.readBits(8), kh = hh.readBits(8))), hh.readBits(1) && ((0, Vh.pc)(hh), (0, Vh.pc)(hh)), hh.readBits(1), hh.readBits(1), hh.readBits(1), hh.readBits(1) && ((0, Vh.pc)(hh), (0, Vh.pc)(hh), (0, Vh.pc)(hh), (0, Vh.pc)(hh)), hh.readBits(1) && (hh.readBits(32), hh.readBits(32), hh.readBits(1) && (0, Vh.pc)(hh), hh.readBits(1) && Nh(hh, !0, bh)), hh.readBits(1) && (hh.readBits(1), hh.readBits(1), hh.readBits(1), vh = (0, Vh.pc)(hh), (0, Vh.pc)(hh), (0, Vh.pc)(hh), (0, Vh.pc)(hh), (0, Vh.pc)(hh)), {
          pixelAspectRatio: Zh,
          colourPrimaries: Bh,
          transferCharacteristics: xh,
          matrixCoefficients: kh,
          fullRangeFlag: Oh,
          minSpatialSegmentationIdc: vh
        }
      },
      Nh = (hh, bh, Bh) => {
        let xh = !1,
          kh = !1,
          Oh = !1;
        bh && (xh = 1 === hh.readBits(1), kh = 1 === hh.readBits(1), (xh || kh) && (Oh = 1 === hh.readBits(1), Oh && (hh.readBits(8), hh.readBits(5), hh.readBits(1), hh.readBits(5)), hh.readBits(4), hh.readBits(4), Oh && hh.readBits(4), hh.readBits(5), hh.readBits(5), hh.readBits(5)));
        for (let vh = 0; vh <= Bh; vh++) {
          let bh = !0;
          1 === hh.readBits(1) || (bh = 1 === hh.readBits(1));
          let Bh = !1;
          bh ? (0, Vh.pc)(hh) : Bh = 1 === hh.readBits(1);
          let vh = 1;
          if (!Bh) {
            vh = (0, Vh.pc)(hh) + 1
          }
          xh && gh(hh, vh, Oh), kh && gh(hh, vh, Oh)
        }
      },
      gh = (hh, bh, Bh) => {
        for (let xh = 0; xh < bh; xh++)(0, Vh.pc)(hh), (0, Vh.pc)(hh), Bh && ((0, Vh.pc)(hh), (0, Vh.pc)(hh)), hh.readBits(1)
      },
      Fh = hh => {
        const bh = [];
        bh.push(hh.configurationVersion), bh.push((3 & hh.generalProfileSpace) << 6 | (1 & hh.generalTierFlag) << 5 | 31 & hh.generalProfileIdc), bh.push(hh.generalProfileCompatibilityFlags >>> 24 & 255), bh.push(hh.generalProfileCompatibilityFlags >>> 16 & 255), bh.push(hh.generalProfileCompatibilityFlags >>> 8 & 255), bh.push(255 & hh.generalProfileCompatibilityFlags), bh.push(...hh.generalConstraintIndicatorFlags), bh.push(255 & hh.generalLevelIdc), bh.push(240 | hh.minSpatialSegmentationIdc >> 8 & 15), bh.push(255 & hh.minSpatialSegmentationIdc), bh.push(252 | 3 & hh.parallelismType), bh.push(252 | 3 & hh.chromaFormatIdc), bh.push(248 | 7 & hh.bitDepthLumaMinus8), bh.push(248 | 7 & hh.bitDepthChromaMinus8), bh.push(hh.avgFrameRate >> 8 & 255), bh.push(255 & hh.avgFrameRate), bh.push((3 & hh.constantFrameRate) << 6 | (7 & hh.numTemporalLayers) << 3 | (1 & hh.temporalIdNested) << 2 | 3 & hh.lengthSizeMinusOne), bh.push(255 & hh.arrays.length);
        for (const Bh of hh.arrays) {
          bh.push((1 & Bh.arrayCompleteness) << 7 | 63 & Bh.nalUnitType), bh.push(Bh.nalUnits.length >> 8 & 255), bh.push(255 & Bh.nalUnits.length);
          for (const hh of Bh.nalUnits) {
            bh.push(hh.length >> 8 & 255), bh.push(255 & hh.length);
            for (let Bh = 0; Bh < hh.length; Bh++) bh.push(hh[Bh])
          }
        }
        return new Uint8Array(bh)
      },
      sh = hh => {
        try {
          const bh = (0, Vh.Yc)(hh);
          let Bh = 0;
          const xh = bh.getUint8(Bh++),
            kh = bh.getUint8(Bh++),
            Oh = kh >> 6 & 3,
            vh = kh >> 5 & 1,
            Zh = 31 & kh,
            Rh = bh.getUint32(Bh, !1);
          Bh += 4;
          const nh = hh.subarray(Bh, Bh + 6);
          Bh += 6;
          const oh = bh.getUint8(Bh++),
            Wh = (15 & bh.getUint8(Bh++)) << 8 | bh.getUint8(Bh++),
            Th = 3 & bh.getUint8(Bh++),
            Hh = 3 & bh.getUint8(Bh++),
            th = 7 & bh.getUint8(Bh++),
            fh = 7 & bh.getUint8(Bh++),
            Xh = bh.getUint16(Bh, !1);
          Bh += 2;
          const Kh = bh.getUint8(Bh++),
            mh = Kh >> 6 & 3,
            wh = Kh >> 3 & 7,
            lh = Kh >> 2 & 1,
            Ch = 3 & Kh,
            ih = bh.getUint8(Bh++),
            Yh = [];
          for (let Vh = 0; Vh < ih; Vh++) {
            const xh = bh.getUint8(Bh++),
              Vh = xh >> 7 & 1,
              kh = 63 & xh,
              Oh = bh.getUint16(Bh, !1);
            Bh += 2;
            const vh = [];
            for (let Zh = 0; Zh < Oh; Zh++) {
              const xh = bh.getUint16(Bh, !1);
              Bh += 2, vh.push(hh.subarray(Bh, Bh + xh)), Bh += xh
            }
            Yh.push({
              arrayCompleteness: Vh,
              nalUnitType: kh,
              nalUnits: vh
            })
          }
          return {
            configurationVersion: xh,
            generalProfileSpace: Oh,
            generalTierFlag: vh,
            generalProfileIdc: Zh,
            generalProfileCompatibilityFlags: Rh,
            generalConstraintIndicatorFlags: nh,
            generalLevelIdc: oh,
            minSpatialSegmentationIdc: Wh,
            parallelismType: Th,
            chromaFormatIdc: Hh,
            bitDepthLumaMinus8: th,
            bitDepthChromaMinus8: fh,
            avgFrameRate: Xh,
            constantFrameRate: mh,
            numTemporalLayers: wh,
            temporalIdNested: lh,
            lengthSizeMinusOne: Ch,
            arrays: Yh
          }
        } catch (bh) {
          return kh.d._error("Error deserializing HEVC Decoder Configuration Record:", bh), null
        }
      };
    var qh;
    ! function(hh) {
      hh[hh.audAllowed = 0] = "audAllowed", hh[hh.beforeFirstVcl = 1] = "beforeFirstVcl", hh[hh.afterFirstVcl = 2] = "afterFirstVcl", hh[hh.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", hh[hh.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(qh || (qh = {}));
    const zh = {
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
      ch = hh => {
        const bh = new nh.b(hh);
        if (2 !== bh.readBits(2)) return null;
        const Bh = bh.readBits(1),
          kh = (bh.readBits(1) << 1) + Bh;
        3 === kh && bh.skipBits(1);
        if (1 === bh.readBits(1)) return null;
        if (0 !== bh.readBits(1)) return null;
        bh.skipBits(2);
        if (4817730 !== bh.readBits(24)) return null;
        let Oh = 8;
        if (kh >= 2) {
          Oh = bh.readBits(1) ? 12 : 10
        }
        const vh = bh.readBits(3);
        let Zh = 0,
          Rh = 0;
        if (7 !== vh) {
          if (Rh = bh.readBits(1), 1 === kh || 3 === kh) {
            const hh = bh.readBits(1),
              Bh = bh.readBits(1);
            Zh = hh || Bh ? hh && !Bh ? 2 : 1 : 3, bh.skipBits(1)
          } else Zh = 1
        } else Zh = 3, Rh = 1;
        const oh = (bh.readBits(16) + 1) * (bh.readBits(16) + 1);
        let Wh = (0, Vh.Ub)(xh.t).level;
        for (const Vh of xh.t)
          if (oh <= Vh.maxPictureSize) {
            Wh = Vh.level;
            break
          } const Th = zh[vh];
        return {
          profile: kh,
          level: Wh,
          bitDepth: Oh,
          chromaSubsampling: Zh,
          videoFullRangeFlag: Rh,
          colourPrimaries: Th?.colourPrimaries ?? 2,
          transferCharacteristics: Th?.transferCharacteristics ?? 2,
          matrixCoefficients: Th?.matrixCoefficients ?? 2
        }
      },
      Dh = function*(hh) {
        const bh = new nh.b(hh),
          Bh = () => {
            let hh = 0;
            for (let Bh = 0; Bh < 8; Bh++) {
              const xh = bh.readAlignedByte();
              if (hh += (127 & xh) * 2 ** (7 * Bh), !(128 & xh)) break;
              if (7 === Bh && 128 & xh) return null
            }
            return hh > 2 ** 32 - 1 ? null : hh
          };
        for (; bh.getBitsLeft() >= 8;) {
          bh.skipBits(1);
          const xh = bh.readBits(4),
            kh = bh.readBits(1),
            Oh = bh.readBits(1);
          let vh;
          if (bh.skipBits(1), kh && bh.skipBits(8), Oh) {
            const hh = Bh();
            if (null === hh) return;
            vh = hh
          } else vh = Math.floor(bh.getBitsLeft() / 8);
          (0, Vh.I)(bh.pos % 8 === 0), yield {
            type: xh,
            data: hh.subarray(bh.pos / 8, bh.pos / 8 + vh)
          }, bh.skipBits(8 * vh)
        }
      },
      jh = hh => {
        for (const {
            type: bh,
            data: Bh
          }
          of Dh(hh)) {
          if (1 !== bh) continue;
          const hh = new nh.b(Bh),
            xh = hh.readBits(3),
            Vh = (hh.readBits(1), hh.readBits(1));
          let kh = 0,
            Oh = 0,
            vh = 0;
          if (Vh) kh = hh.readBits(5);
          else {
            let bh = 0;
            if (hh.readBits(1)) {
              hh.skipBits(32), hh.skipBits(32);
              if (hh.readBits(1)) {
                let bh = 0;
                for (; bh < 32 && !hh.readBits(1);) bh++;
                bh < 32 && hh.skipBits(bh)
              }
              bh = hh.readBits(1), bh && (vh = hh.readBits(5), hh.skipBits(32), hh.skipBits(5), hh.skipBits(5))
            }
            const Bh = hh.readBits(1),
              xh = hh.readBits(5);
            for (let Vh = 0; Vh <= xh; Vh++) {
              hh.skipBits(12);
              const xh = hh.readBits(5);
              if (0 === Vh && (kh = xh), xh > 7) {
                const bh = hh.readBits(1);
                0 === Vh && (Oh = bh)
              }
              if (bh) {
                if (hh.readBits(1)) {
                  const bh = vh + 1;
                  hh.skipBits(bh), hh.skipBits(bh), hh.skipBits(1)
                }
              }
              if (Bh) {
                hh.readBits(1) && hh.skipBits(4)
              }
            }
          }
          const Zh = hh.readBits(4),
            Rh = hh.readBits(4),
            oh = Zh + 1;
          hh.skipBits(oh);
          const Wh = Rh + 1;
          hh.skipBits(Wh);
          let Th = 0;
          if (Th = Vh ? 0 : hh.readBits(1), Th && (hh.skipBits(4), hh.skipBits(3)), hh.skipBits(1), hh.skipBits(1), hh.skipBits(1), !Vh) {
            hh.skipBits(1), hh.skipBits(1), hh.skipBits(1), hh.skipBits(1);
            const bh = hh.readBits(1);
            bh && (hh.skipBits(1), hh.skipBits(1));
            let Bh = 0;
            if (Bh = hh.readBits(1) ? 2 : hh.readBits(1), Bh > 0) {
              hh.readBits(1) || hh.skipBits(1)
            }
            bh && hh.skipBits(3)
          }
          hh.skipBits(1), hh.skipBits(1), hh.skipBits(1);
          const Hh = hh.readBits(1);
          let th = 8;
          if (2 === xh && Hh) {
            th = hh.readBits(1) ? 12 : 10
          } else xh <= 2 && (th = Hh ? 10 : 8);
          let fh = 0;
          1 !== xh && (fh = hh.readBits(1));
          let Xh = 2,
            Kh = 2,
            mh = 2;
          hh.readBits(1) && (Xh = hh.readBits(8), Kh = hh.readBits(8), mh = hh.readBits(8));
          let wh = 0,
            lh = 1,
            Ch = 1,
            ih = 0;
          return fh ? wh = hh.readBits(1) : 1 === Xh && 13 === Kh && 0 === mh ? (wh = 1, lh = 0, Ch = 0) : (wh = hh.readBits(1), 0 === xh ? (lh = 1, Ch = 1) : 1 === xh ? (lh = 0, Ch = 0) : 12 === th ? (lh = hh.readBits(1), Ch = lh ? hh.readBits(1) : 0) : (lh = 1, Ch = 0), lh && Ch && (ih = hh.readBits(2))), {
            profile: xh,
            level: kh,
            tier: Oh,
            bitDepth: th,
            monochrome: fh,
            chromaSubsamplingX: lh,
            chromaSubsamplingY: Ch,
            chromaSamplePosition: ih,
            videoFullRangeFlag: wh,
            colourPrimaries: Xh,
            transferCharacteristics: Kh,
            matrixCoefficients: mh
          }
        }
        return null
      },
      eh = hh => 2 !== hh.colourPrimaries || 2 !== hh.transferCharacteristics || 2 !== hh.matrixCoefficients,
      Gh = hh => {
        const bh = (0, Vh.Yc)(hh),
          Bh = bh.getUint8(9),
          xh = bh.getUint16(10, !0),
          kh = bh.getUint32(12, !0),
          Oh = bh.getInt16(16, !0),
          vh = bh.getUint8(18);
        let Zh = null;
        return vh && (Zh = hh.subarray(19, 21 + Bh)), {
          outputChannelCount: Bh,
          preSkip: xh,
          inputSampleRate: kh,
          outputGain: Oh,
          channelMappingFamily: vh,
          channelMappingTable: Zh
        }
      },
      yh = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Ph = hh => {
        const bh = hh[0] >> 3,
          Bh = 3 & hh[0];
        let xh;
        return xh = 0 === Bh ? 1 : 1 === Bh || 2 === Bh ? 2 : 63 & hh[1], {
          durationInSamples: yh[bh] * xh
        }
      },
      rh = hh => {
        if (hh.length < 7) throw new Error("Setup header is too short.");
        if (5 !== hh[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...hh.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const bh = hh.length,
          Bh = new Uint8Array(bh);
        for (let nh = 0; nh < bh; nh++) Bh[nh] = hh[bh - 1 - nh];
        const xh = new nh.b(Bh);
        let Vh = 0;
        for (; xh.getBitsLeft() > 97;)
          if (1 === xh.readBits(1)) {
            Vh = xh.pos;
            break
          } if (0 === Vh) throw new Error("Invalid Setup header: framing bit not found.");
        let kh = 0,
          Oh = !1,
          vh = 0;
        for (; xh.getBitsLeft() >= 97;) {
          const hh = xh.pos,
            bh = xh.readBits(8),
            Bh = xh.readBits(16),
            Vh = xh.readBits(16);
          if (bh > 63 || 0 !== Bh || 0 !== Vh) {
            xh.pos = hh;
            break
          }
          if (xh.skipBits(1), kh++, kh > 64) break;
          xh.clone().readBits(6) + 1 === kh && (Oh = !0, vh = kh)
        }
        if (!Oh) throw new Error("Invalid Setup header: mode header not found.");
        if (vh > 63) throw new Error(`Unsupported mode count: ${vh}.`);
        const Zh = vh;
        xh.pos = 0, xh.skipBits(Vh);
        const Rh = Array(Zh).fill(0);
        for (let nh = Zh - 1; nh >= 0; nh--) xh.skipBits(40), Rh[nh] = xh.readBits(1);
        return {
          modeBlockflags: Rh
        }
      },
      Uh = (hh, bh, Bh) => {
        switch (hh) {
          case "avc":
            for (const hh of ((hh, bh) => {
                if (bh.description) {
                  const Bh = 3 & (0, Vh.ad)(bh.description)[4];
                  return Th(hh, Bh + 1)
                }
                return Wh(hh)
              })(Bh, bh)) {
              const bh = Bh[hh.offset],
                xh = Hh(bh);
              if (xh >= Zh.NON_IDR_SLICE && xh <= Zh.SLICE_DPC) return "delta";
              if (xh === Zh.IDR) return "key";
              if (xh === Zh.SEI && !(0, Vh.sb)()) {
                const bh = Bh.subarray(hh.offset, hh.offset + hh.length),
                  xh = th(bh);
                let kh = 1;
                do {
                  let hh = 0;
                  for (;;) {
                    const bh = xh[kh++];
                    if (void 0 === bh) break;
                    if (hh += bh, bh < 255) break
                  }
                  let bh = 0;
                  for (;;) {
                    const hh = xh[kh++];
                    if (void 0 === hh) break;
                    if (bh += hh, hh < 255) break
                  }
                  if (hh === 6) {
                    const hh = new nh.b(xh);
                    hh.pos = 8 * kh;
                    const bh = (0, Vh.pc)(hh),
                      Bh = hh.readBits(1);
                    if (0 === bh && 1 === Bh) return "key"
                  }
                  kh += bh
                } while (kh < xh.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const hh of Qh(Bh, bh)) {
              const bh = Lh(Bh[hh.offset]);
              if (bh < Rh.BLA_W_LP) return "delta";
              if (bh <= Rh.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Bh[0]) ? "key" : "delta";
          case "vp9": {
            const hh = new nh.b(Bh);
            if (2 !== hh.readBits(2)) return null;
            const bh = hh.readBits(1);
            3 === (hh.readBits(1) << 1) + bh && hh.skipBits(1);
            if (hh.readBits(1)) return null;
            return 0 === hh.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let hh = !1;
            for (const {
                type: bh,
                data: xh
              }
              of Dh(Bh))
              if (1 === bh) {
                const bh = new nh.b(xh);
                bh.skipBits(4), hh = !!bh.readBits(1)
              } else if (3 === bh || 6 === bh || 7 === bh) {
              if (hh) return "key";
              const bh = new nh.b(xh);
              if (bh.readBits(1)) return null;
              return 0 === bh.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Vh.E)(hh), (0, Vh.I)(!1)
        }
      };
    var Ah;
    ! function(hh) {
      hh[hh.STREAMINFO = 0] = "STREAMINFO", hh[hh.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", hh[hh.PICTURE = 6] = "PICTURE"
    }(Ah || (Ah = {}));
    const Mh = (hh, bh, Bh) => {
        const xh = [hh],
          kh = Vh.Vc.encode(oh.e);
        let Oh = new Uint8Array(4 + kh.length),
          vh = new DataView(Oh.buffer);
        vh.setUint32(0, kh.length, !0), Oh.set(kh, 4), xh.push(Oh);
        const Zh = [],
          Rh = (hh, bh) => {
            const Bh = `${hh}=${bh}`,
              kh = Vh.Vc.encode(Bh);
            Oh = new Uint8Array(4 + kh.length), vh = new DataView(Oh.buffer), vh.setUint32(0, kh.length, !0), Oh.set(kh, 4), xh.push(Oh), Zh.push(hh)
          };
        for (const {
            key: oh,
            value: th
          }
          of(0, Vh.Tb)(bh)) switch (oh) {
          case "title":
            Rh("TITLE", th);
            break;
          case "description":
            Rh("DESCRIPTION", th);
            break;
          case "artist":
            Rh("ARTIST", th);
            break;
          case "album":
            Rh("ALBUM", th);
            break;
          case "albumArtist":
            Rh("ALBUMARTIST", th);
            break;
          case "genre":
            Rh("GENRE", th);
            break;
          case "date":
            Rh("DATE", th.toISOString().slice(0, 10));
            break;
          case "comment":
            Rh("COMMENT", th);
            break;
          case "lyrics":
            Rh("LYRICS", th);
            break;
          case "trackNumber":
            Rh("TRACKNUMBER", th.toString());
            break;
          case "tracksTotal":
            Rh("TRACKTOTAL", th.toString());
            break;
          case "discNumber":
            Rh("DISCNUMBER", th.toString());
            break;
          case "discsTotal":
            Rh("DISCTOTAL", th.toString());
            break;
          case "beatsPerMinute":
            Rh("BPM", th.toString());
            break;
          case "images":
            if (!Bh) break;
            for (const hh of th) {
              const bh = "coverFront" === hh.kind ? 3 : "coverBack" === hh.kind ? 4 : 0,
                Bh = new Uint8Array(hh.mimeType.length);
              for (let Vh = 0; Vh < hh.mimeType.length; Vh++) Bh[Vh] = hh.mimeType.charCodeAt(Vh);
              const xh = Vh.Vc.encode(hh.description ?? ""),
                kh = new Uint8Array(8 + Bh.length + 4 + xh.length + 16 + 4 + hh.data.length),
                Oh = (0, Vh.Yc)(kh);
              Oh.setUint32(0, bh, !1), Oh.setUint32(4, Bh.length, !1), kh.set(Bh, 8), Oh.setUint32(8 + Bh.length, xh.length, !1), kh.set(xh, 12 + Bh.length), Oh.setUint32(28 + Bh.length + xh.length, hh.data.length, !1), kh.set(hh.data, 32 + Bh.length + xh.length);
              Rh("METADATA_BLOCK_PICTURE", (0, Vh.P)(kh))
            }
            break;
          case "raw":
            break;
          default:
            (0, Vh.E)(oh)
        }
        if (bh.raw)
          for (const Vh in bh.raw) {
            const hh = bh.raw[Vh] ?? bh.raw[Vh.toLowerCase()];
            if ("vendor" !== Vh && null != hh && !Zh.includes(Vh))
              if ("string" === typeof hh) Rh(Vh, hh);
              else if (Array.isArray(hh)) {
              if (hh.every((hh => "string" === typeof hh)))
                for (const bh of hh) Rh(Vh, bh)
            }
          }
        const nh = new Uint8Array(4);
        (0, Vh.Yc)(nh).setUint32(0, Zh.length, !0), xh.splice(2, 0, nh);
        const Wh = xh.reduce(((hh, bh) => hh + bh.length), 0),
          Th = new Uint8Array(Wh);
        let Hh = 0;
        for (const Vh of xh) Th.set(Vh, Hh), Hh += Vh.length;
        return Th
      },
      Eh = hh => {
        if (hh.length < 7) return null;
        if (11 !== hh[0] || 119 !== hh[1]) return null;
        const bh = new nh.b(hh);
        bh.skipBits(16), bh.skipBits(16);
        const Bh = bh.readBits(2);
        if (3 === Bh) return null;
        const xh = bh.readBits(6),
          Vh = bh.readBits(5);
        if (Vh > 8) return null;
        const kh = bh.readBits(3),
          Oh = bh.readBits(3);
        0 !== (1 & Oh) && 1 !== Oh && bh.skipBits(2), 0 !== (4 & Oh) && bh.skipBits(2), 2 === Oh && bh.skipBits(2);
        return {
          fscod: Bh,
          bsid: Vh,
          bsmod: kh,
          acmod: Oh,
          lfeon: bh.readBits(1),
          bitRateCode: Math.floor(xh / 2)
        }
      },
      uh = new Uint8Array([5, 4, 65, 67, 45, 51]),
      hb = new Uint8Array([5, 4, 69, 65, 67, 51]),
      bb = [1, 2, 3, 6],
      Bb = hh => {
        if (hh.length < 6) return null;
        if (11 !== hh[0] || 119 !== hh[1]) return null;
        const bh = new nh.b(hh);
        bh.skipBits(16);
        const Bh = bh.readBits(2);
        if (bh.skipBits(3), 0 !== Bh && 2 !== Bh) return null;
        const xh = bh.readBits(11),
          Vh = bh.readBits(2);
        let kh, Zh = 0;
        3 === Vh ? (Zh = bh.readBits(2), kh = 3) : kh = bh.readBits(2);
        const Rh = bh.readBits(3),
          oh = bh.readBits(1),
          Wh = bh.readBits(5);
        if (Wh < 11 || Wh > 16) return null;
        const Th = bb[kh];
        let Hh;
        Hh = Vh < 3 ? Oh[Vh] / 1e3 : vh[Zh] / 1e3;
        return {
          dataRate: Math.round((xh + 1) * Hh / (16 * Th)),
          substreams: [{
            fscod: Vh,
            fscod2: Zh,
            bsid: Wh,
            bsmod: 0,
            acmod: Rh,
            lfeon: oh,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      xb = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Vb = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      kb = [16, 16, 20, 20, 0, 24, 24, 0],
      Ob = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      vb = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Zb = [32e3, 44100, 48e3, 0],
      Rb = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      nb = [512, 1024, 2048, 4096],
      ob = hh => {
        const bh = Wb(hh),
          Bh = (0, Vh.Yc)(hh);
        let xh = bh ? 4 * Math.ceil(bh.frameSize / 4) : 0,
          kh = null;
        for (; xh + 4 <= hh.length && 1683496997 === Bh.getUint32(xh);) {
          const bh = Tb(hh.subarray(xh));
          if (!bh) break;
          kh ??= bh, xh += bh.frameSize
        }
        if (bh) return {
          frameSize: kh ? xh : bh.frameSize,
          sampleRate: bh.sampleRate,
          numberOfChannels: bh.numberOfChannels,
          sampleCount: bh.sampleCount,
          channelLayout: bh.channelLayout,
          pcmResolution: bh.pcmResolution,
          bitRate: bh.bitRate,
          core: bh,
          hasExtensions: null !== kh
        };
        if (!kh?.asset) return null;
        const {
          asset: Oh
        } = kh;
        return {
          frameSize: xh,
          sampleRate: Oh.sampleRate,
          numberOfChannels: Oh.numberOfChannels,
          sampleCount: Oh.sampleCount,
          channelLayout: Oh.channelLayout,
          pcmResolution: Oh.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Wb = hh => {
        if (hh.length < 18) return null;
        if (127 !== hh[0] || 254 !== hh[1] || 128 !== hh[2] || 1 !== hh[3]) return null;
        const bh = new nh.b(hh);
        if (bh.skipBits(32), bh.skipBits(1), 31 !== bh.readBits(5)) return null;
        const Bh = bh.readBits(1),
          xh = bh.readBits(7) + 1;
        if (xh % 8 !== 0) return null;
        const Vh = bh.readBits(14) + 1;
        if (Vh < 96) return null;
        const kh = bh.readBits(6);
        if (kh >= Ob.length) return null;
        const Oh = xb[bh.readBits(4)];
        if (0 === Oh) return null;
        const vh = Vb[bh.readBits(5)];
        if (0 !== bh.readBits(1)) return null;
        bh.skipBits(4), bh.skipBits(5);
        const Zh = bh.readBits(2);
        if (3 === Zh) return null;
        bh.skipBits(1), Bh && bh.skipBits(16), bh.skipBits(7);
        const Rh = kb[bh.readBits(3)];
        if (0 === Rh) return null;
        const oh = 0 !== Zh;
        return {
          frameSize: Vh,
          sampleRate: Oh,
          numberOfChannels: Ob[kh] + (oh ? 1 : 0),
          sampleCount: 32 * xh,
          channelLayout: vb[kh] | (oh ? 8 : 0),
          amode: kh,
          lfePresent: oh,
          bitRate: vh,
          pcmResolution: Rh
        }
      },
      Tb = hh => {
        if (hh.length < 10) return null;
        if (100 !== hh[0] || 88 !== hh[1] || 32 !== hh[2] || 37 !== hh[3]) return null;
        const bh = new nh.b(hh);
        bh.skipBits(32), bh.skipBits(8);
        const Bh = bh.readBits(2),
          xh = bh.readBits(1),
          kh = 8 + 4 * xh,
          Oh = 16 + 4 * xh;
        bh.skipBits(kh);
        const vh = bh.readBits(Oh) + 1,
          Zh = {
            frameSize: vh,
            asset: null
          };
        if (!bh.readBits(1)) return Zh;
        const Rh = Zb[bh.readBits(2)],
          oh = 512 * (bh.readBits(3) + 1);
        bh.readBits(1) && bh.skipBits(36);
        const Wh = bh.readBits(3) + 1,
          Th = bh.readBits(3) + 1,
          Hh = [];
        for (let Vh = 0; Vh < Wh; Vh++) Hh.push(bh.readBits(Bh + 1));
        for (const nh of Hh) bh.skipBits(8 * (0, Vh.hc)(nh));
        if (bh.readBits(1)) {
          bh.skipBits(2);
          const hh = bh.readBits(2) + 1 << 2,
            Bh = bh.readBits(2) + 1;
          bh.skipBits(Bh * hh)
        }
        for (let Vh = 0; Vh < Th; Vh++) bh.skipBits(Oh);
        bh.skipBits(9), bh.skipBits(3), bh.readBits(1) && bh.skipBits(4), bh.readBits(1) && bh.skipBits(24), bh.readBits(1) && bh.skipBits(8 * (bh.readBits(10) + 1));
        const th = bh.readBits(5) + 1,
          fh = Rb[bh.readBits(4)],
          Xh = bh.readBits(8) + 1;
        let Kh = 0;
        if (bh.readBits(1) && (Xh > 2 && bh.skipBits(1), Xh > 6 && bh.skipBits(1), bh.readBits(1))) {
          const hh = bh.readBits(2) + 1 << 2;
          Kh = bh.readBits(hh)
        }
        return 0 === Rh || bh.getBitsLeft() < 0 ? Zh : {
          frameSize: vh,
          asset: {
            sampleRate: fh,
            numberOfChannels: Xh,
            sampleCount: Math.round(oh * fh / Rh),
            channelLayout: Kh,
            pcmResolution: th
          }
        }
      },
      Hb = hh => {
        const bh = new Uint8Array(20),
          Bh = (0, Vh.Yc)(bh);
        Bh.setUint32(0, hh.sampleRate), Bh.setUint32(4, hh.bitRate), Bh.setUint32(8, hh.bitRate), bh[12] = hh.pcmResolution;
        const xh = hh.core && !hh.hasExtensions ? 1 : 0,
          kh = new nh.b(bh);
        return kh.seekToByte(13), kh.writeBits(2, Math.max(nb.indexOf(hh.sampleCount), 0)), kh.writeBits(5, xh), kh.writeBits(1, hh.core?.lfePresent ? 1 : 0), kh.writeBits(6, hh.core?.amode ?? 0), kh.writeBits(14, hh.core ? hh.core.frameSize - 1 : 0), kh.writeBits(1, 0), kh.writeBits(3, 0), kh.writeBits(16, hh.channelLayout), kh.writeBits(1, 0), kh.writeBits(1, 0), kh.writeBits(1, 0), kh.writeBits(5, 0), bh
      }
  },
  43360: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => mh,
      B: () => Ch,
      D: () => lh,
      G: () => wh,
      K: () => Ih,
      L: () => dh,
      P: () => ph,
      S: () => Lh,
      W: () => qh,
      Z: () => zh,
      _: () => Fh,
      d: () => Zh,
      f: () => nh,
      g: () => vh,
      h: () => Yh,
      i: () => Oh,
      m: () => Rh,
      p: () => kh,
      t: () => Wh,
      x: () => ih
    });
    var xh = Bh(43369),
      Vh = Bh(43326);
    const kh = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Oh = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      vh = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Zh = [...vh, ...Oh],
      Rh = ["webvtt"],
      nh = [{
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
      oh = [{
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
      Wh = [{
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
      Th = [{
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
      Hh = ".01.01.01.01.00",
      th = ".0.110.01.01.01.0",
      fh = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Xh = ["dtsc", "dtsh", "dtsl", "dtse"],
      Kh = [{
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
      mh = (hh, bh, Bh, xh, kh) => {
        if ("avc" === hh) {
          const hh = 100,
            kh = Math.ceil(bh / 16) * Math.ceil(Bh / 16),
            Oh = nh.find((hh => kh <= hh.maxMacroblocks && xh <= hh.maxBitrate)) ?? (0, Vh.Ub)(nh),
            vh = Oh ? Oh.level : 0;
          return `avc1.${hh.toString(16).padStart(2,"0")}${"00"}${vh.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === hh) {
          const hh = "",
            kh = 1,
            Oh = "6",
            vh = bh * Bh,
            Zh = oh.find((hh => vh <= hh.maxPictureSize && xh <= hh.maxBitrate)) ?? (0, Vh.Ub)(oh),
            Rh = "B0";
          return `hev1.${hh}${kh}.${Oh}.${Zh.tier}${Zh.level}.${Rh}`
        }
        if ("vp8" === hh) return "vp8";
        if ("vp9" === hh) {
          const hh = bh * Bh,
            kh = "08";
          return `vp09.${"00"}.${(Wh.find((bh=>hh<=bh.maxPictureSize&&xh<=bh.maxBitrate))??(0,Vh.Ub)(Wh)).level.toString().padStart(2,"0")}.${kh}`
        }
        if ("av1" === hh) {
          const hh = 0,
            kh = bh * Bh,
            Oh = Th.find((hh => kh <= hh.maxPictureSize && xh <= hh.maxBitrate)) ?? (0, Vh.Ub)(Th),
            vh = "08";
          return `av01.${hh}.${Oh.level.toString().padStart(2,"0")}${Oh.tier}.${vh}`
        }
        if ("prores" === hh) {
          const hh = 2073600,
            Vh = Math.pow(bh * Bh / hh, .95),
            Oh = Kh.filter((hh => hh.alpha === kh));
          let vh = Oh[0].fourCc,
            Zh = 1 / 0;
          for (const {
              fourCc: bh,
              bitrate: Bh
            }
            of Oh) {
            const hh = Math.abs(Bh * Vh - xh);
            hh < Zh && (Zh = hh, vh = bh)
          }
          return vh
        }
        throw (0, Vh.E)(hh), new TypeError(`Unhandled codec '${String(hh)}'.`)
      },
      wh = hh => {
        const bh = hh.split(".");
        return [1, 1, Number(bh[1]), 2, 1, Number(bh[2]), 3, 1, Number(bh[3]), 4, 1, bh[4] ? Number(bh[4]) : 1]
      },
      lh = hh => {
        const bh = hh.split("."),
          Bh = Number(bh[1]),
          xh = bh[2],
          Vh = (Bh << 5) + Number(xh.slice(0, -1)),
          kh = "H" === xh.slice(-1) ? 1 : 0,
          Oh = Number(bh[3]);
        return [129, Vh, (kh << 7) + ((8 === Oh ? 0 : 1) << 6) + ((12 === Oh ? 1 : 0) << 5) + ((bh[4] ? Number(bh[4]) : 0) << 4) + ((bh[5] ? Number(bh[5][0]) : 1) << 3) + ((bh[5] ? Number(bh[5][1]) : 1) << 2) + (bh[5] ? Number(bh[5][2]) : 0), 0]
      },
      Ch = hh => {
        const {
          codec: bh,
          codecDescription: Bh,
          colorSpace: kh,
          avcCodecInfo: Oh,
          hevcCodecInfo: vh,
          vp9CodecInfo: Zh,
          av1CodecInfo: Rh,
          proresFormat: nh
        } = hh;
        if ("avc" === bh) {
          if ((0, Vh.I)(null !== hh.avcType), Oh) {
            const bh = new Uint8Array([Oh.avcProfileIndication, Oh.profileCompatibility, Oh.avcLevelIndication]);
            return `avc${hh.avcType}.${(0,Vh.Q)(bh)}`
          }
          if (!Bh || Bh.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${hh.avcType}.${(0,Vh.Q)(Bh.subarray(1,4))}`
        }
        if ("hevc" === bh) {
          let hh, bh, xh, kh, Oh, Zh;
          if (vh) hh = vh.generalProfileSpace, bh = vh.generalProfileIdc, xh = (0, Vh.tc)(vh.generalProfileCompatibilityFlags), kh = vh.generalTierFlag, Oh = vh.generalLevelIdc, Zh = [...vh.generalConstraintIndicatorFlags];
          else {
            if (!Bh || Bh.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const vh = (0, Vh.Yc)(Bh),
              Rh = vh.getUint8(1);
            hh = Rh >> 6 & 3, bh = 31 & Rh, xh = (0, Vh.tc)(vh.getUint32(2)), kh = Rh >> 5 & 1, Oh = vh.getUint8(12), Zh = [];
            for (let hh = 0; hh < 6; hh++) Zh.push(vh.getUint8(6 + hh))
          }
          let Rh = "hev1.";
          for (Rh += ["", "A", "B", "C"][hh] + bh, Rh += ".", Rh += xh.toString(16).toUpperCase(), Rh += ".", Rh += 0 === kh ? "L" : "H", Rh += Oh; Zh.length > 0 && 0 === Zh[Zh.length - 1];) Zh.pop();
          return Zh.length > 0 && (Rh += ".", Rh += Zh.map((hh => hh.toString(16).toUpperCase())).join(".")), Rh
        }
        if ("vp8" === bh) return "vp8";
        if ("vp9" === bh) {
          if (!Zh) {
            const bh = hh.width * hh.height;
            let Bh = (0, Vh.Ub)(Wh).level;
            for (const hh of Wh)
              if (bh <= hh.maxPictureSize) {
                Bh = hh.level;
                break
              } return `vp09.00.${Bh.toString().padStart(2,"0")}.08`
          }
          let bh = `vp09.${Zh.profile.toString().padStart(2,"0")}.${Zh.level.toString().padStart(2,"0")}.${Zh.bitDepth.toString().padStart(2,"0")}.${Zh.chromaSubsampling.toString().padStart(2,"0")}`;
          return bh += `.${Zh.colourPrimaries.toString().padStart(2,"0")}.${Zh.transferCharacteristics.toString().padStart(2,"0")}.${Zh.matrixCoefficients.toString().padStart(2,"0")}.${Zh.videoFullRangeFlag.toString().padStart(2,"0")}`, bh.endsWith(Hh) && (bh = bh.slice(0, -15)), bh
        }
        if ("av1" === bh) {
          if (!Rh) {
            const bh = hh.width * hh.height;
            let Bh = (0, Vh.Ub)(Wh).level;
            for (const hh of Wh)
              if (bh <= hh.maxPictureSize) {
                Bh = hh.level;
                break
              } return `av01.0.${Bh.toString().padStart(2,"0")}M.08`
          }
          const bh = Rh.profile,
            Bh = Rh.level.toString().padStart(2, "0"),
            Oh = Rh.tier ? "H" : "M",
            vh = Rh.bitDepth.toString().padStart(2, "0"),
            Zh = Rh.monochrome ? "1" : "0",
            nh = 100 * Rh.chromaSubsamplingX + 10 * Rh.chromaSubsamplingY + 1 * (Rh.chromaSubsamplingX && Rh.chromaSubsamplingY ? Rh.chromaSamplePosition : 0);
          let oh, Th, Hh, fh;
          (0, xh.o)(Rh) ? (oh = Rh.colourPrimaries, Th = Rh.transferCharacteristics, Hh = Rh.matrixCoefficients, fh = Rh.videoFullRangeFlag) : (oh = kh?.primaries ? Vh.d[kh.primaries] : 1, Th = kh?.transfer ? Vh.s[kh.transfer] : 1, Hh = kh?.matrix ? Vh.k[kh.matrix] : 1, fh = kh?.fullRange ? 1 : 0);
          let Xh = `av01.${bh}.${Bh}${Oh}.${vh}`;
          return Xh += `.${Zh}.${nh.toString().padStart(3,"0")}`, Xh += `.${oh.toString().padStart(2,"0")}`, Xh += `.${Th.toString().padStart(2,"0")}`, Xh += `.${Hh.toString().padStart(2,"0")}`, Xh += `.${fh}`, Xh.endsWith(th) && (Xh = Xh.slice(0, -17)), Xh
        }
        if ("prores" === bh) return nh ?? "apch";
        throw null !== bh && (0, Vh.E)(bh), new TypeError(`Unhandled codec '${bh}'.`)
      },
      ih = (hh, bh, Bh) => {
        if ("aac" === hh) return bh >= 2 && Bh <= 24e3 ? "mp4a.40.29" : Bh <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === hh) return "mp3";
        if ("opus" === hh) return "opus";
        if ("vorbis" === hh) return "vorbis";
        if ("flac" === hh) return "flac";
        if ("ac3" === hh) return "ac-3";
        if ("eac3" === hh) return "ec-3";
        if ("dts" === hh) return "dtsc";
        if (Oh.includes(hh)) return hh;
        throw new TypeError(`Unhandled codec '${hh}'.`)
      },
      Yh = 48e3,
      Qh = /^pcm-([usf])(\d+)(be)?$/,
      Lh = hh => {
        if ((0, Vh.I)(Oh.includes(hh)), "ulaw" === hh) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === hh) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const bh = Qh.exec(hh);
        let Bh;
        (0, Vh.I)(bh), Bh = "u" === bh[1] ? "unsigned" : "s" === bh[1] ? "signed" : "float";
        return {
          dataType: Bh,
          sampleSize: Number(bh[2]) / 8,
          littleEndian: "be" !== bh[3],
          silentValue: "pcm-u8" === hh ? 128 : 0
        }
      },
      ph = hh => hh.startsWith("avc1") || hh.startsWith("avc3") ? "avc" : hh.startsWith("hev1") || hh.startsWith("hvc1") ? "hevc" : "vp8" === hh ? "vp8" : hh.startsWith("vp09") ? "vp9" : hh.startsWith("av01") ? "av1" : fh.includes(hh) ? "prores" : "mp3" === hh || "mp4a.69" === hh || "mp4a.6B" === hh || "mp4a.6b" === hh || "mp4a.40.34" === hh ? "mp3" : hh.startsWith("mp4a.40.") || "mp4a.67" === hh ? "aac" : "opus" === hh || "Opus" === hh ? "opus" : "vorbis" === hh ? "vorbis" : "flac" === hh ? "flac" : "ac-3" === hh || "ac3" === hh ? "ac3" : "ec-3" === hh || "eac3" === hh ? "eac3" : Xh.includes(hh) ? "dts" : "ulaw" === hh ? "ulaw" : "alaw" === hh ? "alaw" : Qh.test(hh) ? hh : "webvtt" === hh ? "webvtt" : null,
      dh = hh => "avc" === hh ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === hh ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Ih = hh => "aac" === hh ? {
        aac: {
          format: "aac"
        }
      } : "opus" === hh ? {
        opus: {
          format: "opus"
        }
      } : {},
      Jh = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...fh],
      Sh = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      ah = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      Nh = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      gh = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Fh = (hh, bh) => {
        if (!hh) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof hh) throw new TypeError("Video chunk metadata must be an object.");
        if (!hh.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof hh.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof hh.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Jh.some((bh => hh.decoderConfig.codec.startsWith(bh)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(hh.decoderConfig.codedWidth) || hh.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(hh.decoderConfig.codedHeight) || hh.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== hh.decoderConfig.displayAspectWidth && (!Number.isInteger(hh.decoderConfig.displayAspectWidth) || hh.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== hh.decoderConfig.displayAspectHeight && (!Number.isInteger(hh.decoderConfig.displayAspectHeight) || hh.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== hh.decoderConfig.displayAspectWidth !== (void 0 !== hh.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== hh.decoderConfig.description && !(0, Vh.pb)(hh.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== hh.decoderConfig.colorSpace) {
          const {
            colorSpace: bh
          } = hh.decoderConfig;
          if ("object" !== typeof bh) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Bh = Object.keys(Vh.d);
          if (null != bh.primaries && !Bh.includes(bh.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Bh.join(", ")}.`);
          const xh = Object.keys(Vh.s);
          if (null != bh.transfer && !xh.includes(bh.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${xh.join(", ")}.`);
          const kh = Object.keys(Vh.k);
          if (null != bh.matrix && !kh.includes(bh.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${kh.join(", ")}.`);
          if (null != bh.fullRange && "boolean" !== typeof bh.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (hh.decoderConfig.codec.startsWith("avc1") || hh.decoderConfig.codec.startsWith("avc3")) {
          if (!Sh.test(hh.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (hh.decoderConfig.codec.startsWith("hev1") || hh.decoderConfig.codec.startsWith("hvc1")) {
          if (!ah.test(hh.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (hh.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== hh.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (hh.decoderConfig.codec.startsWith("vp09")) {
          if (!Nh.test(hh.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (hh.decoderConfig.codec.startsWith("av01")) {
          if (!gh.test(hh.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (fh.some((bh => hh.decoderConfig.codec.startsWith(bh))) && !fh.some((bh => hh.decoderConfig.codec === bh))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${fh.join(", ")}.`);
        if (null !== bh && ph(hh.decoderConfig.codec) !== bh) throw new TypeError(`Video chunk metadata decoder configuration codec string '${hh.decoderConfig.codec}' does not fit to the track codec '${bh}'.`)
      },
      sh = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      qh = (hh, bh) => {
        if (!hh) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof hh) throw new TypeError("Audio chunk metadata must be an object.");
        if (!hh.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof hh.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof hh.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!sh.some((bh => hh.decoderConfig.codec.startsWith(bh)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(hh.decoderConfig.sampleRate) || hh.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(hh.decoderConfig.numberOfChannels) || hh.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== hh.decoderConfig.description && !(0, Vh.pb)(hh.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (hh.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== hh.decoderConfig.codec && "mp4a.6B" !== hh.decoderConfig.codec && "mp4a.6b" !== hh.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(hh.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (hh.decoderConfig.codec.startsWith("mp3") || hh.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== hh.decoderConfig.codec && "mp4a.69" !== hh.decoderConfig.codec && "mp4a.6B" !== hh.decoderConfig.codec && "mp4a.6b" !== hh.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (hh.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== hh.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (hh.decoderConfig.description && hh.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (hh.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== hh.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!hh.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (hh.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== hh.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const bh = 42;
          if (!hh.decoderConfig.description || hh.decoderConfig.description.byteLength < bh) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (hh.decoderConfig.codec.startsWith("ac-3") || hh.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== hh.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (hh.decoderConfig.codec.startsWith("ec-3") || hh.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== hh.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (hh.decoderConfig.codec.startsWith("dts")) {
          if (!Xh.includes(hh.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Xh.join(", ")}.`)
        } else if ((hh.decoderConfig.codec.startsWith("pcm") || hh.decoderConfig.codec.startsWith("ulaw") || hh.decoderConfig.codec.startsWith("alaw")) && !Oh.includes(hh.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Oh.join(", ")}).`);
        if (null !== bh && ph(hh.decoderConfig.codec) !== bh) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${hh.decoderConfig.codec}' does not fit to the track codec '${bh}'.`)
      },
      zh = hh => {
        if (!hh) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof hh) throw new TypeError("Subtitle metadata must be an object.");
        if (!hh.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof hh.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof hh.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43398: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      d: () => oh,
      e: () => Xh,
      f: () => Zh,
      h: () => Kh,
      k: () => Rh,
      n: () => Oh
    });
    var xh = Bh(43360),
      Vh = Bh(43326),
      kh = Bh(43403);
    new Map, new Map;
    const Oh = hh => {
        if (!hh || "object" !== typeof hh) throw new TypeError("Encoding config must be an object.");
        if (!xh.p.includes(hh.codec)) throw new TypeError(`Invalid video codec '${hh.codec}'. Must be one of: ${xh.p.join(", ")}.`);
        const bh = hh.bitrate;
        if (void 0 === hh.quality && void 0 === bh) throw new TypeError("config.quality must be provided.");
        if (void 0 !== hh.quality && void 0 !== bh) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== hh.quality && !(hh.quality instanceof Wh)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== bh && !(bh instanceof Wh) && (!Number.isInteger(bh) || bh <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== hh.keyFrameInterval && (!Number.isFinite(hh.keyFrameInterval) || hh.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== hh.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(hh.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== hh.transform) {
          if ("object" !== typeof hh.transform || !hh.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== hh.transform.width && (!Number.isInteger(hh.transform.width) || hh.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== hh.transform.height && (!Number.isInteger(hh.transform.height) || hh.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== hh.transform.fit && !["fill", "contain", "cover"].includes(hh.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== hh.transform.width && void 0 !== hh.transform.height && void 0 === hh.transform.fit && !["fill", "contain", "cover"].includes(hh.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== hh.transform.fit && ["fill", "contain", "cover"].includes(hh.sizeChangeBehavior) && hh.transform.fit !== hh.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== hh.transform.rotate && ![0, 90, 180, 270].includes(hh.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== hh.transform.flip && "boolean" !== typeof hh.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== hh.transform.crop && (0, kh.o)(hh.transform.crop, "config.transform."), void 0 !== hh.transform.process && "function" !== typeof hh.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== hh.transform.frameRate && (!Number.isFinite(hh.transform.frameRate) || hh.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== hh.transform.force && "boolean" !== typeof hh.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== hh.onEncodedPacket && "function" !== typeof hh.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== hh.onEncoderConfig && "function" !== typeof hh.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== hh.onEncodedSample && "function" !== typeof hh.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        vh(hh.codec, hh)
      },
      vh = (hh, bh) => {
        if (!bh || "object" !== typeof bh) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== bh.alpha && !["discard", "keep"].includes(bh.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Bh = bh.bitrateMode;
        if (void 0 !== Bh && !["constant", "variable"].includes(Bh)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== bh.latencyMode && !["quality", "realtime"].includes(bh.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== bh.fullCodecString && "string" !== typeof bh.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== bh.fullCodecString && (0, xh.P)(bh.fullCodecString) !== hh) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${hh}).`);
        if (void 0 !== bh.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(bh.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== bh.scalabilityMode && "string" !== typeof bh.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== bh.contentHint && "string" !== typeof bh.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Zh = hh => {
        const bh = hh.bitrateMode,
          Bh = hh.quality._toVideoRateControl(hh.codec, hh.width, hh.height, bh),
          kh = (bh, Bh, Vh) => ({
            codec: hh.fullCodecString ?? (0, xh.A)(hh.codec, hh.width, hh.height, Vh, "keep" === hh.alpha),
            width: hh.width,
            height: hh.height,
            displayWidth: hh.squarePixelWidth,
            displayHeight: hh.squarePixelHeight,
            bitrate: bh,
            bitrateMode: Bh,
            alpha: hh.alpha ?? "discard",
            framerate: hh.framerate,
            latencyMode: hh.latencyMode,
            hardwareAcceleration: hh.hardwareAcceleration,
            scalabilityMode: hh.scalabilityMode,
            contentHint: hh.contentHint,
            ...(0, xh.L)(hh.codec)
          }),
          Oh = [];
        return null !== Bh.quantizer && Oh.push({
          config: kh(void 0, "quantizer", Bh.bitrate),
          quantizer: Bh.quantizer
        }), "quantizer" !== Bh.bitrateMode && Oh.push({
          config: kh(Bh.bitrate, Bh.bitrateMode, Bh.bitrate),
          quantizer: null
        }), (0, Vh.I)(Oh.length > 0), Oh
      },
      Rh = hh => {
        if (!hh || "object" !== typeof hh) throw new TypeError("Encoding config must be an object.");
        if (!xh.d.includes(hh.codec)) throw new TypeError(`Invalid audio codec '${hh.codec}'. Must be one of: ${xh.d.join(", ")}.`);
        const bh = hh.bitrate;
        if (void 0 === hh.quality && void 0 === bh && !xh.i.includes(hh.codec) && "flac" !== hh.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== hh.quality && void 0 !== bh) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== hh.quality && !(hh.quality instanceof Wh)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== bh && !(bh instanceof Wh) && (!Number.isInteger(bh) || bh <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== hh.transform) {
          if ("object" !== typeof hh.transform || !hh.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== hh.transform.numberOfChannels && (!Number.isInteger(hh.transform.numberOfChannels) || hh.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== hh.transform.sampleRate && (!Number.isInteger(hh.transform.sampleRate) || hh.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== hh.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(hh.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== hh.transform.process && "function" !== typeof hh.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== hh.onEncodedPacket && "function" !== typeof hh.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== hh.onEncoderConfig && "function" !== typeof hh.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== hh.onEncodedSample && "function" !== typeof hh.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        nh(hh.codec, hh)
      },
      nh = (hh, bh) => {
        if (!bh || "object" !== typeof bh) throw new TypeError("Encoding options must be an object.");
        const Bh = bh.bitrateMode;
        if (void 0 !== Bh && !["constant", "variable"].includes(Bh)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== bh.fullCodecString && "string" !== typeof bh.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== bh.fullCodecString && (0, xh.P)(bh.fullCodecString) !== hh) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${hh}).`)
      },
      oh = hh => {
        const bh = hh.bitrateMode;
        return {
          codec: hh.fullCodecString ?? (0, xh.x)(hh.codec, hh.numberOfChannels, hh.sampleRate),
          numberOfChannels: hh.numberOfChannels,
          sampleRate: hh.sampleRate,
          bitrate: hh.quality?._toAudioBitrate(hh.codec),
          bitrateMode: hh.quality?._bitrateMode ?? bh,
          ...(0, xh.K)(hh.codec)
        }
      };
    class Wh {
      constructor(hh) {
        if ("number" !== typeof hh && "string" !== typeof hh || (hh = {
            quality: hh
          }), !hh || "object" !== typeof hh) throw new TypeError("options must be an object.");
        if (void 0 !== hh.bitrateMode && !["constant", "variable"].includes(hh.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in hh) {
          if ("string" === typeof hh.quality ? !(hh.quality in Th) : "number" !== typeof hh.quality || Number.isNaN(hh.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== hh.preferBitrate && "boolean" !== typeof hh.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in hh || "quantizer" in hh) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof hh.quality ? Th[hh.quality] : hh.quality, this._preferBitrate = hh.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== hh.bitrate && (!Number.isInteger(hh.bitrate) || hh.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== hh.quantizer && (!Number.isInteger(hh.quantizer) || hh.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === hh.bitrate && void 0 === hh.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in hh) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = hh.bitrate, this._quantizer = hh.quantizer
        }
        this._bitrateMode = hh.bitrateMode
      }
      _toVideoRateControl(hh, bh, Bh, xh) {
        const kh = Hh[hh];
        let Oh, vh = null,
          Zh = this._bitrateMode ?? xh ?? "variable";
        if (void 0 !== this._quantizer) {
          if (kh)
            if (this._quantizer < kh.min || this._quantizer > kh.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${hh}'; must be between ${kh.min} and ${kh.max}.`)
            } else vh = this._quantizer, void 0 === this._bitrate && (Zh = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${hh}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && kh && !this._preferBitrate && ((0, Vh.I)(void 0 !== this._quality), vh = (0, Vh.V)(Math.round((0, Vh.Vb)(kh.worst, kh.best, this._quality)), kh.min, kh.max));
        if (void 0 !== this._bitrate) Oh = this._bitrate;
        else {
          let xh = this._quality;
          void 0 === xh && ((0, Vh.I)(null !== vh && kh), xh = (0, Vh.V)((vh - kh.worst) / (kh.best - kh.worst), 0, 1)), Oh = fh(hh, bh, Bh, th(xh))
        }
        return {
          quantizer: vh,
          bitrate: Oh,
          bitrateMode: Zh
        }
      }
      _toVideoBitrate(hh, bh, Bh) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Vh.I)(void 0 !== this._quality), fh(hh, bh, Bh, th(this._quality)))
      }
      _toAudioBitrate(hh) {
        if (xh.i.includes(hh) || "flac" === hh) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const bh = th(this._quality),
          Bh = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [hh];
        if (!Bh) throw new Error(`Unhandled codec: ${hh}`);
        let Vh = Bh * bh;
        if ("aac" === hh) {
          Vh = [96e3, 128e3, 16e4, 192e3].reduce(((hh, bh) => Math.abs(bh - Vh) < Math.abs(hh - Vh) ? bh : hh))
        } else if ("opus" === hh || "vorbis" === hh) Vh = Math.max(6e3, Vh);
        else if ("mp3" === hh) {
          Vh = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((hh, bh) => Math.abs(bh - Vh) < Math.abs(hh - Vh) ? bh : hh))
        }
        return 1e3 * Math.round(Vh / 1e3)
      }
    }
    const Th = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Hh = {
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
      th = hh => .3 * Math.exp(2.5538 * hh),
      fh = (hh, bh, Bh, xh) => {
        const Vh = bh * Bh,
          kh = 3e6,
          Oh = kh * Math.pow(Vh / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [hh] * xh;
        return 1e3 * Math.ceil(Oh / 1e3)
      },
      Xh = (hh, bh) => "avc" === hh ? {
        avc: {
          quantizer: bh
        }
      } : "hevc" === hh ? {
        hevc: {
          quantizer: bh
        }
      } : "vp9" === hh ? {
        vp9: {
          quantizer: bh
        }
      } : "av1" === hh ? {
        av1: {
          quantizer: bh
        }
      } : void(0, Vh.I)(!1),
      Kh = (hh, bh) => void 0 !== hh ? hh : void 0 !== bh ? bh instanceof Wh ? bh : new Wh({
        bitrate: bh
      }) : void 0
  },
  43374: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh
    });
    var xh, Vh = Bh(43326);
    ! function(hh) {
      hh[hh.Silent = 0] = "Silent", hh[hh.Errors = 1] = "Errors", hh[hh.Warnings = 2] = "Warnings", hh[hh.Info = 3] = "Info"
    }(xh || (xh = {}));
    class kh {
      constructor() {}
      static get level() {
        return kh._level
      }
      static set level(hh) {
        if (hh !== xh.Silent && hh !== xh.Errors && hh !== xh.Warnings && hh !== xh.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        kh._level = hh
      }
      static get _emitter() {
        return kh._emitterInstance ??= new Vh.g
      }
      static on(hh, bh, Bh) {
        return kh._emitter.on(hh, bh, Bh)
      }
      static _error() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        kh._emitter._emit("error", bh), kh._level >= xh.Errors && console.error(...bh)
      }
      static _warn() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        kh._emitter._emit("warn", bh), kh._level >= xh.Warnings && console.warn(...bh)
      }
      static _info() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        kh._emitter._emit("info", bh), kh._level >= xh.Info && console.info(...bh)
      }
    }
    kh._level = xh.Info, kh._emitterInstance = null
  },
  43409: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      f: () => nh,
      g: () => Zh,
      i: () => oh,
      j: () => Oh
    });
    Bh(43344);
    var xh = Bh(43360);
    Bh(43326), Bh(43381);
    var Vh = Bh(43396);
    Bh(43403), Bh(43398);
    Bh(43369), Bh(43374), "function" === typeof SuppressedError && SuppressedError;
    class kh {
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
      async _flushAndClose(hh) {}
      close() {
        if (this._closingPromise) return;
        const hh = this._connectedTrack;
        if (!hh) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === hh.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== hh.output.state && "finalized" !== hh.output.state && hh.output._muxer.onTrackClose(hh)
        })()
      }
      async _flushOrWaitForOngoingClose(hh) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(hh), this._closed = !0
        })()
      }
    }
    class Oh extends kh {
      constructor(hh) {
        if (super(), !xh.p.includes(hh)) throw new TypeError(`Invalid video codec '${hh}'. Must be one of: ${xh.p.join(", ")}.`);
        this._codec = hh
      }
    }
    const vh = (hh, bh) => {
      if (hh.metadata.hasOnlyKeyPackets && "key" !== bh.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Zh extends Oh {
      constructor(hh) {
        super(hh)
      }
      add(hh, bh) {
        if (!(hh instanceof Vh.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (hh.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== bh && (!bh || "object" !== typeof bh)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), vh(this._connectedTrack, hh), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, hh, bh)
      }
    }
    class Rh extends kh {
      constructor(hh) {
        if (super(), !xh.d.includes(hh)) throw new TypeError(`Invalid audio codec '${hh}'. Must be one of: ${xh.d.join(", ")}.`);
        this._codec = hh
      }
    }
    class nh extends Rh {
      constructor(hh) {
        super(hh)
      }
      add(hh, bh) {
        if (!(hh instanceof Vh.e)) throw new TypeError("packet must be an EncodedPacket.");
        if (hh.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== bh && (!bh || "object" !== typeof bh)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, hh, bh)
      }
    }
    class oh extends kh {
      constructor(hh) {
        if (super(), !xh.m.includes(hh)) throw new TypeError(`Invalid subtitle codec '${hh}'. Must be one of: ${xh.m.join(", ")}.`);
        this._codec = hh
      }
    }
  },
  43328: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      d: () => Zh,
      g: () => Vh,
      h: () => vh,
      k: () => Oh,
      l: () => Rh
    });
    var xh = Bh(43326);
    class Vh {
      constructor(hh, bh) {
        if (this.data = hh, this.mimeType = bh, !(hh instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof bh) throw new TypeError("mimeType must be a string.")
      }
    }
    class kh {
      constructor(hh, bh, Bh, xh) {
        if (this.data = hh, this.mimeType = bh, this.name = Bh, this.description = xh, !(hh instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== bh && "string" !== typeof bh) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Bh && "string" !== typeof Bh) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== xh && "string" !== typeof xh) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Oh = hh => {
        if (!hh || "object" !== typeof hh) throw new TypeError("tags must be an object.");
        if (void 0 !== hh.title && "string" !== typeof hh.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== hh.description && "string" !== typeof hh.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== hh.artist && "string" !== typeof hh.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== hh.album && "string" !== typeof hh.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== hh.albumArtist && "string" !== typeof hh.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== hh.trackNumber && (!Number.isInteger(hh.trackNumber) || hh.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== hh.tracksTotal && (!Number.isInteger(hh.tracksTotal) || hh.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== hh.discNumber && (!Number.isInteger(hh.discNumber) || hh.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== hh.discsTotal && (!Number.isInteger(hh.discsTotal) || hh.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== hh.genre && "string" !== typeof hh.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== hh.date && (!(hh.date instanceof Date) || Number.isNaN(hh.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== hh.beatsPerMinute && (!Number.isInteger(hh.beatsPerMinute) || hh.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== hh.lyrics && "string" !== typeof hh.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== hh.images) {
          if (!Array.isArray(hh.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const bh of hh.images) {
            if (!bh || "object" !== typeof bh) throw new TypeError("Each image in tags.images must be an object.");
            if (!(bh.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof bh.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(bh.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== hh.comment && "string" !== typeof hh.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== hh.raw) {
          if (!hh.raw || "object" !== typeof hh.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const bh of Object.values(hh.raw))
            if (null !== bh && "string" !== typeof bh && (!Array.isArray(bh) || !bh.every((hh => "string" === typeof hh))) && !(bh instanceof Uint8Array) && !(bh instanceof Vh) && !(bh instanceof kh) && !(0, xh.Ib)(bh)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      vh = hh => void 0 === hh.title && void 0 === hh.description && void 0 === hh.artist && void 0 === hh.album && void 0 === hh.albumArtist && void 0 === hh.trackNumber && void 0 === hh.tracksTotal && void 0 === hh.discNumber && void 0 === hh.discsTotal && void 0 === hh.genre && void 0 === hh.beatsPerMinute && void 0 === hh.date && void 0 === hh.lyrics && (!hh.images || 0 === hh.images.length) && void 0 === hh.comment && (void 0 === hh.raw || 0 === Object.keys(hh.raw).length),
      Zh = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Rh = hh => {
        if (!hh || "object" !== typeof hh) throw new TypeError("disposition must be an object.");
        if (void 0 !== hh.default && "boolean" !== typeof hh.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== hh.primary && "boolean" !== typeof hh.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== hh.forced && "boolean" !== typeof hh.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== hh.original && "boolean" !== typeof hh.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== hh.commentary && "boolean" !== typeof hh.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== hh.hearingImpaired && "boolean" !== typeof hh.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== hh.visuallyImpaired && "boolean" !== typeof hh.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43326: (hh, bh, Bh) => {
    function xh(hh) {
      if (!hh) throw new Error("Assertion failed.")
    }
    Bh.d(bh, {
      $: () => Xb,
      $b: () => Hh,
      C: () => Qb,
      Cc: () => Mh,
      Db: () => dh,
      E: () => Dh,
      Fc: () => Th,
      Gb: () => Kh,
      Hb: () => ib,
      Hc: () => sb,
      I: () => xh,
      Ib: () => jb,
      Jb: () => fb,
      Jc: () => Gh,
      M: () => qh,
      Mb: () => Xh,
      Nc: () => yh,
      Ob: () => Zb,
      Oc: () => eh,
      P: () => wb,
      Pb: () => Yb,
      Q: () => Fh,
      R: () => Zh,
      Sc: () => pb,
      Tb: () => Kb,
      Ub: () => fh,
      Uc: () => Lh,
      V: () => Ph,
      Vb: () => rh,
      Vc: () => ph,
      Wc: () => cb,
      X: () => qb,
      Xb: () => Tb,
      Yc: () => ih,
      Zb: () => Uh,
      ad: () => Ch,
      bb: () => ah,
      c: () => gh,
      cd: () => lb,
      d: () => Ih,
      db: () => th,
      dc: () => Oh,
      e: () => Ob,
      eb: () => kb,
      ed: () => db,
      fb: () => Rh,
      g: () => Db,
      gb: () => ch,
      gc: () => Cb,
      hb: () => uh,
      hc: () => bb,
      id: () => zb,
      j: () => vh,
      jb: () => jh,
      k: () => Sh,
      lb: () => hb,
      lc: () => zh,
      ld: () => lh,
      m: () => kh,
      o: () => Vb,
      ob: () => mb,
      pb: () => Nh,
      pc: () => mh,
      rc: () => wh,
      s: () => Jh,
      sb: () => Wb,
      t: () => Qh,
      tc: () => sh,
      ub: () => Hb,
      v: () => Ah,
      wc: () => oh,
      xb: () => nb,
      yc: () => Eh,
      z: () => Lb,
      zb: () => xb
    });
    const Vh = Math.PI / 180,
      kh = 180 / Math.PI,
      Oh = hh => {
        const bh = (hh % 360 + 360) % 360;
        if (0 === bh || 90 === bh || 180 === bh || 270 === bh) return bh;
        throw new Error(`Invalid rotation ${hh}.`)
      },
      vh = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Zh = (hh, bh, Bh) => {
        const [xh, Vh, , kh, Oh] = hh, vh = Math.abs(xh) * bh + Math.abs(kh) * Bh, Zh = Math.abs(Vh) * bh + Math.abs(Oh) * Bh;
        return Hh(Hh(Wh(-bh / 2, -Bh / 2), hh), Wh(vh / 2, Zh / 2))
      },
      Rh = hh => {
        const [bh, Bh] = hh, xh = Math.atan2(Bh, nh(hh) ? -bh : bh);
        return Oh(Mh(xh * kh, 90))
      },
      nh = hh => {
        const [bh, Bh, , xh, Vh] = hh;
        return bh * Vh - Bh * xh < 0
      },
      oh = hh => {
        const bh = hh * Vh,
          Bh = Math.round(Math.cos(bh)),
          xh = Math.round(Math.sin(bh));
        return [Bh, xh, 0, -xh, Bh, 0, 0, 0, 1]
      },
      Wh = (hh, bh) => [1, 0, 0, 0, 1, 0, hh, bh, 1],
      Th = (hh, bh) => [hh, 0, 0, 0, bh, 0, 0, 0, 1],
      Hh = (hh, bh) => {
        const Bh = new Array(9);
        for (let xh = 0; xh < 3; xh++)
          for (let Vh = 0; Vh < 3; Vh++) Bh[3 * xh + Vh] = hh[3 * xh] * bh[Vh] + hh[3 * xh + 1] * bh[3 + Vh] + hh[3 * xh + 2] * bh[6 + Vh];
        return Bh
      },
      th = (hh, bh, Bh, xh) => ({
        rotation: Oh(hh + (bh ? -Bh : Bh)),
        flip: bh !== xh
      }),
      fh = hh => hh && hh[hh.length - 1],
      Xh = hh => hh >= 0 && hh < 2 ** 32,
      Kh = hh => hh >= -(2 ** 31) && hh < 2 ** 31,
      mh = hh => {
        let bh = 0;
        for (; 0 === hh.readBits(1) && bh < 32;) bh++;
        if (bh >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << bh) - 1 + hh.readBits(bh)
      },
      wh = hh => {
        const bh = mh(hh);
        return 0 === (1 & bh) ? -(bh >> 1) : bh + 1 >> 1
      },
      lh = (hh, bh, Bh, xh) => {
        for (let Vh = bh; Vh < Bh; Vh++) {
          const bh = Math.floor(Vh / 8);
          let kh = hh[bh];
          const Oh = 7 - (7 & Vh);
          kh &= ~(1 << Oh), kh |= (xh & 1 << Bh - Vh - 1) >> Bh - Vh - 1 << Oh, hh[bh] = kh
        }
      },
      Ch = hh => hh.constructor === Uint8Array ? hh : ArrayBuffer.isView(hh) ? new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength) : new Uint8Array(hh),
      ih = hh => hh.constructor === DataView ? hh : ArrayBuffer.isView(hh) ? new DataView(hh.buffer, hh.byteOffset, hh.byteLength) : new DataView(hh),
      Yh = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const bh = new Uint8Array(3 * hh.length);
          let Bh = 0;
          for (let xh = 0; xh < hh.length; xh++) {
            let Vh = hh.charCodeAt(xh);
            if (Vh < 128) bh[Bh++] = Vh;
            else if (Vh < 2048) bh[Bh++] = 192 | Vh >> 6, bh[Bh++] = 128 | 63 & Vh;
            else if (Vh < 55296 || Vh > 57343) bh[Bh++] = 224 | Vh >> 12, bh[Bh++] = 128 | Vh >> 6 & 63, bh[Bh++] = 128 | 63 & Vh;
            else {
              const kh = xh + 1 < hh.length ? hh.charCodeAt(xh + 1) : 0;
              Vh < 56320 && kh >= 56320 && kh <= 57343 ? (Vh = 65536 + (Vh - 55296 << 10) + (kh - 56320), xh++, bh[Bh++] = 240 | Vh >> 18, bh[Bh++] = 128 | Vh >> 12 & 63, bh[Bh++] = 128 | Vh >> 6 & 63, bh[Bh++] = 128 | 63 & Vh) : (bh[Bh++] = 239, bh[Bh++] = 191, bh[Bh++] = 189)
            }
          }
          return bh.slice(0, Bh)
        }
      },
      Qh = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const bh = hh.trim().toLowerCase();
          if ("utf-8" === bh || "utf8" === bh || "unicode-1-1-utf-8" === bh) this.encoding = "utf-8";
          else if ("utf-16le" === bh || "utf-16" === bh) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== bh) throw new RangeError(`The encoding label provided ('${hh}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(hh) {
          const bh = hh ? Ch(hh) : new Uint8Array(0),
            Bh = [];
          if ("utf-8" === this.encoding) {
            let hh = bh.length >= 3 && 239 === bh[0] && 187 === bh[1] && 191 === bh[2] ? 3 : 0;
            for (; hh < bh.length;) {
              const xh = bh[hh];
              if (xh < 128) {
                Bh.push(xh), hh++;
                continue
              }
              let Vh, kh;
              if (xh >= 194 && xh < 224) Vh = 1, kh = 31 & xh;
              else if (xh >= 224 && xh < 240) Vh = 2, kh = 15 & xh;
              else {
                if (!(xh >= 240 && xh < 245)) {
                  Bh.push(65533), hh++;
                  continue
                }
                Vh = 3, kh = 7 & xh
              }
              let Oh = 224 === xh ? 160 : 240 === xh ? 144 : 128,
                vh = 237 === xh ? 159 : 244 === xh ? 143 : 191,
                Zh = 1;
              for (; Zh <= Vh; Zh++) {
                const Bh = hh + Zh < bh.length ? bh[hh + Zh] : 0;
                if (Bh < Oh || Bh > vh) break;
                kh = kh << 6 | 63 & Bh, Oh = 128, vh = 191
              }
              hh += Zh, Zh <= Vh ? Bh.push(65533) : kh >= 65536 ? (kh -= 65536, Bh.push(55296 | kh >> 10, 56320 | 1023 & kh)) : Bh.push(kh)
            }
          } else {
            const hh = "utf-16le" === this.encoding,
              xh = hh ? 255 : 254,
              Vh = hh ? 254 : 255;
            let kh = bh.length >= 2 && bh[0] === xh && bh[1] === Vh ? 2 : 0;
            for (; kh + 1 < bh.length;) {
              const xh = hh ? bh[kh] | bh[kh + 1] << 8 : bh[kh] << 8 | bh[kh + 1];
              if (kh += 2, xh >= 55296 && xh <= 56319) {
                const Vh = kh + 1 < bh.length ? hh ? bh[kh] | bh[kh + 1] << 8 : bh[kh] << 8 | bh[kh + 1] : -1;
                Vh >= 56320 && Vh <= 57343 ? (Bh.push(xh, Vh), kh += 2) : Bh.push(65533)
              } else xh >= 56320 && xh <= 57343 ? Bh.push(65533) : Bh.push(xh)
            }
            kh < bh.length && Bh.push(65533)
          }
          let xh = "";
          for (let Vh = 0; Vh < Bh.length; Vh += 8192) xh += String.fromCharCode(...Bh.slice(Vh, Vh + 8192));
          return xh
        }
      },
      Lh = new Qh,
      ph = new Yh,
      dh = hh => {
        for (let bh = 0; bh < hh.length; bh++) {
          if (hh.charCodeAt(bh) > 255) return !1
        }
        return !0
      },
      Ih = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Jh = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Sh = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      ah = hh => !hh || null == hh.primaries && null == hh.transfer && null == hh.matrix && null == hh.fullRange,
      Nh = hh => hh instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && hh instanceof SharedArrayBuffer || ArrayBuffer.isView(hh);
    class gh {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let hh;
        const bh = new Promise((bh => {
            let Bh = !1;
            hh = () => {
              Bh || (bh(), this.pending--, Bh = !0)
            }
          })),
          Bh = this.currentPromise;
        return this.currentPromise = bh, this.pending++, await Bh, hh
      }
    }
    const Fh = hh => [...hh].map((hh => hh.toString(16).padStart(2, "0"))).join(""),
      sh = hh => (hh = (hh = (hh = (hh = (hh = hh >> 1 & 1431655765 | (1431655765 & hh) << 1) >> 2 & 858993459 | (858993459 & hh) << 2) >> 4 & 252645135 | (252645135 & hh) << 4) >> 8 & 16711935 | (16711935 & hh) << 8) >> 16 & 65535 | (65535 & hh) << 16) >>> 0,
      qh = (hh, bh, Bh) => {
        let xh = 0,
          Vh = hh.length - 1,
          kh = -1;
        for (; xh <= Vh;) {
          const Oh = xh + (Vh - xh + 1) / 2 | 0;
          Bh(hh[Oh]) <= bh ? (kh = Oh, xh = Oh + 1) : Vh = Oh - 1
        }
        return kh
      },
      zh = () => {
        let hh, bh;
        return {
          promise: new Promise(((Bh, xh) => {
            hh = Bh, bh = xh
          })),
          resolve: hh,
          reject: bh
        }
      },
      ch = (hh, bh) => {
        for (let Bh = hh.length - 1; Bh >= 0; Bh--)
          if (bh(hh[Bh])) return Bh;
        return -1
      },
      Dh = hh => {
        throw new Error(`Unexpected value: ${hh}`)
      },
      jh = (hh, bh, Bh) => {
        const xh = hh.getUint8(bh),
          Vh = hh.getUint8(bh + 1),
          kh = hh.getUint8(bh + 2);
        return Bh ? xh | Vh << 8 | kh << 16 : xh << 16 | Vh << 8 | kh
      },
      eh = (hh, bh, Bh, xh) => {
        Bh >>>= 0, Bh &= 16777215, xh ? (hh.setUint8(bh, 255 & Bh), hh.setUint8(bh + 1, Bh >>> 8 & 255), hh.setUint8(bh + 2, Bh >>> 16 & 255)) : (hh.setUint8(bh, Bh >>> 16 & 255), hh.setUint8(bh + 1, Bh >>> 8 & 255), hh.setUint8(bh + 2, 255 & Bh))
      },
      Gh = (hh, bh, Bh, xh) => {
        (Bh = Ph(Bh, -8388608, 8388607)) < 0 && (Bh = Bh + 16777216 & 16777215), eh(hh, bh, Bh, xh)
      },
      yh = (hh, bh, Bh, xh) => {
        xh ? (hh.setUint32(bh + 0, Bh, !0), hh.setInt32(bh + 4, Math.floor(Bh / 2 ** 32), !0)) : (hh.setInt32(bh + 0, Math.floor(Bh / 2 ** 32), !0), hh.setUint32(bh + 4, Bh, !0))
      },
      Ph = (hh, bh, Bh) => Math.max(bh, Math.min(Bh, hh)),
      rh = (hh, bh, Bh) => hh + (bh - hh) * Bh,
      Uh = (hh, bh) => hh - Math.floor(hh / bh) * bh,
      Ah = "und",
      Mh = (hh, bh) => Math.round(hh / bh) * bh,
      Eh = (hh, bh) => Math.round(hh * bh) / bh,
      uh = (hh, bh) => Math.floor(hh * bh) / bh,
      hb = hh => {
        let bh = 0;
        for (; hh;) bh++, hh >>= 1;
        return bh
      },
      bb = hh => {
        let bh = 0;
        for (; 0 !== hh;) hh &= hh - 1, bh++;
        return bh
      },
      Bb = /^[a-z]{3}$/,
      xb = hh => Bb.test(hh),
      Vb = 1e6 * (1 + Number.EPSILON),
      kb = (hh, bh) => {
        const Bh = hh < 0 ? -1 : 1;
        let xh = 0,
          Vh = 1,
          kh = 1,
          Oh = 0,
          vh = hh = Math.abs(hh);
        for (;;) {
          const hh = Math.floor(vh),
            Zh = hh * kh + xh,
            Rh = hh * Oh + Vh;
          if (Rh > bh) return {
            num: Bh * kh,
            den: Oh
          };
          if (xh = kh, Vh = Oh, kh = Zh, Oh = Rh, vh = 1 / (vh - hh), !isFinite(vh)) break
        }
        return {
          num: Bh * kh,
          den: Oh
        }
      };
    class Ob {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(hh) {
        return this.currentPromise = this.currentPromise.then(hh)
      }
    }
    let vb = null;
    const Zb = () => null !== vb ? vb : vb = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Rb = null;
    const nb = () => null !== Rb ? Rb : Rb = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let ob = null;
    const Wb = () => null !== ob ? ob : ob = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Tb = hh => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${hh} is not available in this environment.` : `${hh} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Hb = hh => hh instanceof DOMException && "QuotaExceededError" === hh.name && /reclaimed/i.test(hh.message),
      tb = (async () => {})().constructor,
      fb = hh => hh instanceof tb || hh instanceof Promise || "function" === typeof hh?.then,
      Xb = (hh, bh) => -1 !== hh ? hh : bh,
      Kb = function*(hh) {
        for (const bh in hh) {
          const Bh = hh[bh];
          void 0 !== Bh && (yield {
            key: bh,
            value: Bh
          })
        }
      },
      mb = hh => {
        switch (hh.toLowerCase()) {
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
      wb = hh => {
        let bh = "";
        for (let Bh = 0; Bh < hh.length; Bh++) bh += String.fromCharCode(hh[Bh]);
        return btoa(bh)
      },
      lb = (hh, bh) => {
        if (hh.length !== bh.length) return !1;
        for (let Bh = 0; Bh < hh.length; Bh++)
          if (hh[Bh] !== bh[Bh]) return !1;
        return !0
      },
      Cb = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      ib = hh => "number" === typeof hh && !Number.isNaN(hh),
      Yb = (hh, bh) => {
        if (bh.includes("://")) return bh;
        if (hh.includes("://")) {
          const bh = hh.indexOf("?"); - 1 !== bh && (hh = hh.slice(0, bh))
        }
        let Bh;
        if (bh.startsWith("/")) {
          const xh = hh.indexOf("://");
          if (-1 === xh) Bh = bh;
          else {
            const Vh = hh.indexOf("/", xh + 3);
            Bh = -1 === Vh ? hh + bh : hh.slice(0, Vh) + bh
          }
        } else {
          const xh = hh.lastIndexOf("/");
          Bh = -1 === xh ? bh : hh.slice(0, xh + 1) + bh
        }
        let xh = "";
        const Vh = Bh.indexOf("://");
        if (-1 !== Vh) {
          const hh = Bh.indexOf("/", Vh + 3); - 1 !== hh && (xh = Bh.slice(0, hh), Bh = Bh.slice(hh))
        }
        const kh = Bh.split("/"),
          Oh = [];
        for (const vh of kh) ".." === vh ? Oh.pop() : "." !== vh && Oh.push(vh);
        return xh + Oh.join("/")
      },
      Qb = (hh, bh) => {
        let Bh = -1,
          xh = 1 / 0;
        for (let Vh = 0; Vh < hh.length; Vh++) {
          const kh = bh(hh[Vh]);
          kh < xh && (xh = kh, Bh = Vh)
        }
        return Bh
      },
      Lb = (hh, bh) => {
        let Bh = -1,
          xh = -1 / 0;
        for (let Vh = 0; Vh < hh.length; Vh++) {
          const kh = bh(hh[Vh]);
          kh > xh && (xh = kh, Bh = Vh)
        }
        return Bh
      },
      pb = hh => {
        xh(Number.isInteger(hh.num)), xh(Number.isInteger(hh.den)), xh(0 !== hh.den);
        let bh = Math.abs(hh.num),
          Bh = Math.abs(hh.den);
        for (; 0 !== Bh;) {
          const hh = bh % Bh;
          bh = Bh, Bh = hh
        }
        const Vh = bh || 1;
        return {
          num: hh.num / Vh,
          den: hh.den / Vh
        }
      },
      db = (hh, bh) => {
        if ("object" !== typeof hh || !hh) throw new TypeError(`${bh} must be an object.`);
        if (!Number.isInteger(hh.left) || hh.left < 0) throw new TypeError(`${bh}.left must be a non-negative integer.`);
        if (!Number.isInteger(hh.top) || hh.top < 0) throw new TypeError(`${bh}.top must be a non-negative integer.`);
        if (!Number.isInteger(hh.width) || hh.width < 0) throw new TypeError(`${bh}.width must be a non-negative integer.`);
        if (!Number.isInteger(hh.height) || hh.height < 0) throw new TypeError(`${bh}.height must be a non-negative integer.`)
      };
    let Ib, Jb = 1;
    const Sb = new Map,
      ab = new Map,
      Nb = () => "undefined" === typeof window,
      gb = () => {
        const hh = new Map,
          bh = new Map;
        self.onmessage = Bh => {
          const xh = Bh.data;
          switch (xh.type) {
            case "set-timeout": {
              const bh = setTimeout((() => {
                hh.delete(xh.timerId), self.postMessage({
                  type: "fire",
                  timerId: xh.timerId
                })
              }), xh.delay);
              hh.set(xh.timerId, bh)
            }
            break;
            case "set-interval": {
              const hh = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: xh.timerId
                })
              }), xh.delay);
              bh.set(xh.timerId, hh)
            }
            break;
            case "clear-timeout": {
              const bh = hh.get(xh.timerId);
              void 0 !== bh && (clearTimeout(bh), hh.delete(xh.timerId))
            }
            break;
            case "clear-interval": {
              const hh = bh.get(xh.timerId);
              void 0 !== hh && (clearInterval(hh), bh.delete(xh.timerId))
            }
          }
        }
      },
      Fb = () => {
        if (Ib) return Ib;
        const hh = `(${gb.toString()})();`,
          bh = URL.createObjectURL(new Blob([hh], {
            type: "text/javascript"
          }));
        return Ib = new Worker(bh), URL.revokeObjectURL(bh), Ib.onmessage = hh => {
          const bh = hh.data,
            Bh = Sb.get(bh.timerId);
          if (Bh) return Sb.delete(bh.timerId), void Bh();
          const xh = ab.get(bh.timerId);
          xh && xh()
        }, Ib
      },
      sb = (hh, bh) => {
        if (Nb()) return {
          id: setInterval(hh, bh)
        };
        const Bh = Jb++;
        return ab.set(Bh, (() => {
          hh()
        })), Fb().postMessage({
          type: "set-interval",
          timerId: Bh,
          delay: bh
        }), {
          id: Bh
        }
      },
      qb = hh => {
        Nb() ? clearInterval(hh.id) : (xh("number" === typeof hh.id), ab.delete(hh.id), Fb().postMessage({
          type: "clear-interval",
          timerId: hh.id
        }))
      },
      zb = hh => new Promise((bh => setTimeout(bh, hh))),
      cb = hh => Array.isArray(hh) ? hh : [hh];
    class Db {
      constructor() {
        this._listeners = new Map
      }
      on(hh, bh, Bh) {
        this._listeners.has(hh) || this._listeners.set(hh, new Set);
        const xh = {
          fn: bh,
          once: Bh?.once ?? !1
        };
        return this._listeners.get(hh).add(xh), () => {
          this._listeners.get(hh)?.delete(xh)
        }
      }
      _emit() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        const [xh, Vh] = bh, kh = this._listeners.get(xh);
        if (kh)
          for (const vh of kh) {
            try {
              vh.fn(Vh)
            } catch (Oh) {
              console.error(Oh)
            }
            vh.once && kh.delete(vh)
          }
      }
    }
    const jb = hh => null !== hh && "object" === typeof hh && Object.getPrototypeOf(hh) === Object.prototype && Object.values(hh).every((hh => "string" === typeof hh))
  },
  43336: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => FB,
      c: () => sB,
      d: () => gB,
      h: () => aB,
      l: () => zB
    });
    var xh = Bh(43344),
      Vh = Bh(43360);
    var kh;
    ! function(hh) {
      hh[hh.FrameCount = 1] = "FrameCount", hh[hh.FileSize = 2] = "FileSize", hh[hh.Toc = 4] = "Toc"
    }(kh || (kh = {}));
    var Oh = Bh(43374),
      vh = Bh(43326);
    class Zh {
      constructor(hh, bh, Bh, xh, Vh) {
        this.bytes = hh, this.view = bh, this.offset = Bh, this.start = xh, this.end = Vh, this.bufferPos = xh - Bh
      }
      static tempFromBytes(hh) {
        return new Zh(hh, (0, vh.Yc)(hh), 0, 0, hh.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(hh) {
        this.bufferPos = hh - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(hh) {
        this.bufferPos += hh
      }
      slice(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - hh;
        if (hh < this.start || hh + bh > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Zh(this.bytes, this.view, this.offset, hh, hh + bh)
      }
    }
    const Rh = (hh, bh) => {
        if (hh.filePos < hh.start || hh.filePos + bh > hh.end) throw new RangeError(`Tried reading [${hh.filePos}, ${hh.filePos+bh}), but slice is [${hh.start}, ${hh.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      nh = (hh, bh) => {
        Rh(hh, bh);
        const Bh = hh.bytes.subarray(hh.bufferPos, hh.bufferPos + bh);
        return hh.bufferPos += bh, Bh
      };
    var oh, Wh;
    ! function(hh) {
      hh[hh.Unsynchronisation = 128] = "Unsynchronisation", hh[hh.ExtendedHeader = 64] = "ExtendedHeader", hh[hh.ExperimentalIndicator = 32] = "ExperimentalIndicator", hh[hh.Footer = 16] = "Footer"
    }(oh || (oh = {})),
    function(hh) {
      hh[hh.ISO_8859_1 = 0] = "ISO_8859_1", hh[hh.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", hh[hh.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", hh[hh.UTF_8 = 3] = "UTF_8"
    }(Wh || (Wh = {}));
    var Th = Bh(43328);
    class Hh {
      constructor(hh) {
        this.mutex = new vh.c, this.trackTimestampInfo = new WeakMap, this.output = hh
      }
      onTrackClose(hh) {}
      validateTimestamp(hh, bh, Bh) {
        let xh = this.trackTimestampInfo.get(hh);
        if (xh) {
          if (Bh && (xh.maxTimestampBeforeLastKeyPacket = xh.maxTimestamp), null !== xh.maxTimestampBeforeLastKeyPacket && bh < xh.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${bh}s, but largest timestamp is ${xh.maxTimestampBeforeLastKeyPacket}s.`);
          xh.maxTimestamp = Math.max(xh.maxTimestamp, bh)
        } else {
          if (!Bh) throw new Error("First packet must be a key packet.");
          xh = {
            maxTimestamp: bh,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(hh, xh)
        }
      }
    }
    var th = Bh(43369),
      fh = Bh(43353);
    var Xh = Bh(43381),
      Kh = Bh(43378);
    class mh {
      constructor(hh) {
        this.writer = hh, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(hh) {
        this.helperView.setUint32(0, hh, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(hh) {
        this.helperView.setUint32(0, Math.floor(hh / 2 ** 32), !1), this.helperView.setUint32(4, hh, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(hh) {
        for (let bh = 0; bh < hh.length; bh++) this.helperView.setUint8(bh % 8, hh.charCodeAt(bh)), bh % 8 === 7 && this.writer.write(this.helper);
        hh.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, hh.length % 8))
      }
      writeBox(hh) {
        if (this.offsets.set(hh, this.writer.getPos()), hh.contents && !hh.children) this.writeBoxHeader(hh, hh.size ?? hh.contents.byteLength + 8), this.writer.write(hh.contents);
        else {
          const bh = this.writer.getPos();
          if (this.writeBoxHeader(hh, 0), hh.contents && this.writer.write(hh.contents), hh.children)
            for (const Vh of hh.children) Vh && this.writeBox(Vh);
          const Bh = this.writer.getPos(),
            xh = hh.size ?? Bh - bh;
          this.writer.seek(bh), this.writeBoxHeader(hh, xh), this.writer.seek(Bh)
        }
      }
      writeBoxHeader(hh, bh) {
        this.writeU32(hh.largeSize ? 1 : bh), this.writeAscii(hh.type), hh.largeSize && this.writeU64(bh)
      }
      measureBoxHeader(hh) {
        return 8 + (hh.largeSize ? 8 : 0)
      }
      patchBox(hh) {
        const bh = this.offsets.get(hh);
        (0, vh.I)(void 0 !== bh);
        const Bh = this.writer.getPos();
        this.writer.seek(bh), this.writeBox(hh), this.writer.seek(Bh)
      }
      measureBox(hh) {
        if (hh.contents && !hh.children) {
          return this.measureBoxHeader(hh) + hh.contents.byteLength
        } {
          let bh = this.measureBoxHeader(hh);
          if (hh.contents && (bh += hh.contents.byteLength), hh.children)
            for (const Bh of hh.children) Bh && (bh += this.measureBox(Bh));
          return bh
        }
      }
    }
    const wh = new Uint8Array(8),
      lh = new DataView(wh.buffer),
      Ch = hh => [(hh % 256 + 256) % 256],
      ih = hh => (lh.setUint16(0, hh, !1), [wh[0], wh[1]]),
      Yh = hh => (lh.setInt16(0, hh, !1), [wh[0], wh[1]]),
      Qh = hh => (lh.setUint32(0, hh, !1), [wh[1], wh[2], wh[3]]),
      Lh = hh => (lh.setUint32(0, hh, !1), [wh[0], wh[1], wh[2], wh[3]]),
      ph = hh => (lh.setInt32(0, hh, !1), [wh[0], wh[1], wh[2], wh[3]]),
      dh = hh => (lh.setUint32(0, Math.floor(hh / 2 ** 32), !1), lh.setUint32(4, hh, !1), [wh[0], wh[1], wh[2], wh[3], wh[4], wh[5], wh[6], wh[7]]),
      Ih = hh => (lh.setInt32(0, Math.floor(hh / 2 ** 32), !1), lh.setUint32(4, hh, !1), [wh[0], wh[1], wh[2], wh[3], wh[4], wh[5], wh[6], wh[7]]),
      Jh = hh => (lh.setInt16(0, 256 * hh, !1), [wh[0], wh[1]]),
      Sh = hh => (lh.setInt32(0, 65536 * hh, !1), [wh[0], wh[1], wh[2], wh[3]]),
      ah = hh => (lh.setInt32(0, 2 ** 30 * hh, !1), [wh[0], wh[1], wh[2], wh[3]]),
      Nh = (hh, bh) => {
        const Bh = [];
        let xh = hh;
        do {
          let hh = 127 & xh;
          xh >>= 7, Bh.length > 0 && (hh |= 128), Bh.push(hh), void 0 !== bh && bh--
        } while (xh > 0 || bh);
        return Bh.reverse()
      },
      gh = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bh = Array(hh.length).fill(null).map(((bh, Bh) => hh.charCodeAt(Bh)));
        return bh && Bh.push(0), Bh
      },
      Fh = hh => [Sh(hh[0]), Sh(hh[1]), ah(hh[2]), Sh(hh[3]), Sh(hh[4]), ah(hh[5]), Sh(hh[6]), Sh(hh[7]), ah(hh[8])],
      sh = (hh, bh, Bh) => ({
        type: hh,
        contents: bh && new Uint8Array(bh.flat(10)),
        children: Bh
      }),
      qh = (hh, bh, Bh, xh, Vh) => sh(hh, [Ch(bh), Qh(Bh), xh ?? []], Vh),
      zh = () => sh("styp", [gh("iso5"), Lh(0), gh("iso5"), gh("iso6"), gh("mp41"), gh("cmfc"), gh("dash")]),
      ch = (hh, bh) => {
        const Bh = Math.max(0, hh.minWrittenTimestamp);
        let xh = Math.max(0, hh.maxWrittenEndTimestamp - Bh);
        return Number.isFinite(xh) || (xh = 0), qh("sidx", 1, 0, [Lh(1), Lh(nB), dh(WB(Bh, nB)), dh(0), ih(0), ih(1), Lh(2147483647 & bh), Lh(WB(xh, nB)), Lh(0)])
      },
      Dh = hh => ({
        type: "mdat",
        largeSize: hh
      }),
      jh = hh => sh("moov", void 0, [eh(hh.creationTime, hh.trackDatas), ...hh.trackDatas.map((bh => Gh(bh, hh.creationTime))), hh.isFragmented ? Jb(hh.trackDatas) : null, yb(hh)]),
      eh = (hh, bh) => {
        const Bh = Math.max(0, ...bh.map((hh => Math.max(0, WB(TB(hh), nB) + WB(hh.startTimestampOffset ?? 0, nB))))),
          xh = Math.max(0, ...bh.map((hh => hh.track.id))) + 1,
          Vh = !(0, vh.Mb)(hh) || !(0, vh.Mb)(Bh),
          kh = Vh ? dh : Lh;
        return qh("mvhd", +Vh, 0, [kh(hh), kh(hh), Lh(nB), kh(Bh), Sh(1), Jh(1), Array(10).fill(0), Fh(vh.j), Array(24).fill(0), Lh(xh)])
      },
      Gh = (hh, bh) => {
        const Bh = oB(hh),
          xh = null !== hh.startTimestampOffset && 0 !== hh.startTimestampOffset;
        return sh("trak", void 0, [yh(hh, bh), xh ? Ph(hh) : null, rh(hh, bh), void 0 !== Bh.name ? sh("udta", void 0, [sh("name", [...vh.Vc.encode(Bh.name)])]) : null])
      },
      yh = (hh, bh) => {
        const Bh = Math.max(0, WB(TB(hh), nB) + WB(hh.startTimestampOffset ?? 0, nB)),
          xh = !(0, vh.Mb)(bh) || !(0, vh.Mb)(Bh),
          Vh = xh ? dh : Lh;
        let kh;
        if ("video" === hh.type && hh.track.metadata.transformationMatrix) kh = hh.track.metadata.transformationMatrix;
        else if ("video" === hh.type) {
          const {
            rotation: bh,
            flip: Bh
          } = hh.track.metadata, xh = (0, vh.$b)((0, vh.wc)(bh ?? 0), (0, vh.Fc)(Bh ? -1 : 1, 1));
          kh = (0, vh.R)(xh, hh.info.width, hh.info.height)
        } else kh = vh.j;
        let Oh = 2;
        !1 !== hh.track.metadata.disposition?.default && (Oh |= 1);
        const Zh = "video" === hh.type ? 0 : "audio" === hh.type ? 1 : "subtitle" === hh.type ? 2 : (0, vh.E)(hh);
        return qh("tkhd", +xh, Oh, [Vh(bh), Vh(bh), Lh(hh.track.id), Lh(0), Vh(Bh), Array(8).fill(0), ih(0), ih(Zh), Jh("audio" === hh.type ? 1 : 0), ih(0), Fh(kh), Sh("video" === hh.type ? hh.info.width : 0), Sh("video" === hh.type ? hh.info.height : 0)])
      },
      Ph = hh => {
        const bh = hh.startTimestampOffset;
        if ((0, vh.I)(null !== bh), bh > 0) {
          const Bh = WB(bh, nB),
            xh = WB(TB(hh), nB),
            Vh = !(0, vh.Mb)(Bh) || !(0, vh.Mb)(xh),
            kh = Vh ? dh : Lh,
            Oh = Vh ? Ih : ph;
          return sh("edts", void 0, [qh("elst", Vh ? 1 : 0, 0, [Lh(2), kh(Bh), Oh(-1), Sh(1), kh(xh), Oh(0), Sh(1)])])
        } {
          const Bh = WB(-bh, hh.timescale),
            xh = Math.max(0, WB(TB(hh), nB) + WB(bh, nB)),
            Vh = !(0, vh.Gb)(Bh) || !(0, vh.Mb)(xh),
            kh = Vh ? dh : Lh,
            Oh = Vh ? Ih : ph;
          return sh("edts", void 0, [qh("elst", Vh ? 1 : 0, 0, [Lh(1), kh(xh), Oh(Bh), Sh(1)])])
        }
      },
      rh = (hh, bh) => sh("mdia", void 0, [Uh(hh, bh), Eh(!0, Ah[hh.type], Mh[hh.type]), uh(hh)]),
      Uh = (hh, bh) => {
        const Bh = WB(TB(hh), hh.timescale),
          xh = !(0, vh.Mb)(bh) || !(0, vh.Mb)(Bh),
          Vh = xh ? dh : Lh;
        return qh("mdhd", +xh, 0, [Vh(bh), Vh(bh), Lh(hh.timescale), Vh(Bh), ih(OB(hh.track.metadata.languageCode ?? vh.v)), ih(0)])
      },
      Ah = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Mh = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Eh = function(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return qh("hdlr", 0, 0, [hh ? gh("mhlr") : Lh(0), gh(bh), gh(xh), Lh(0), Lh(0), gh(Bh, !0)])
      },
      uh = hh => sh("minf", void 0, [hb[hh.type](), bb(), Vb(hh)]),
      hb = {
        video: () => qh("vmhd", 0, 1, [ih(0), ih(0), ih(0), ih(0)]),
        audio: () => qh("smhd", 0, 0, [ih(0), ih(0)]),
        subtitle: () => qh("nmhd", 0, 0)
      },
      bb = () => sh("dinf", void 0, [Bb()]),
      Bb = () => qh("dref", 0, 0, [Lh(1)], [xb()]),
      xb = () => qh("url ", 0, 1),
      Vb = hh => {
        const bh = hh.compositionTimeOffsetTable.length > 1 || hh.compositionTimeOffsetTable.some((hh => 0 !== hh.sampleCompositionTimeOffset));
        return sh("stbl", void 0, [kb(hh), ib(hh), bh ? db(hh) : null, bh ? Ib(hh) : null, Qb(hh), Lb(hh), pb(hh), Yb(hh)])
      },
      kb = hh => {
        let bh;
        if ("video" === hh.type) bh = Ob(hB(hh.track.source._codec, hh.info.decoderConfig.codec), hh);
        else if ("audio" === hh.type) {
          const Bh = BB(hh.track.source._codec, hh.info.decoderConfig.codec, hh.muxer.isQuickTime);
          (0, vh.I)(Bh), bh = ob(Bh, hh)
        } else "subtitle" === hh.type && (bh = Cb(VB[hh.track.source._codec], hh));
        return (0, vh.I)(bh), qh("stsd", 0, 0, [Lh(1)], [bh])
      },
      Ob = (hh, bh) => sh(hh, [Array(6).fill(0), ih(1), ih(0), ih(0), Array(12).fill(0), ih(bh.info.width), ih(bh.info.height), Lh(4718592), Lh(4718592), Lh(0), ih(1), Ch(Kh.e.length), gh(Kh.e), Array(31 - Kh.e.length).fill(0), ih(bh.info.hasAlphaChannel ? 32 : 24), Yh(65535)], [bB[bh.track.source._codec]?.(bh) ?? null, Zb(bh), (0, vh.bb)(bh.info.decoderConfig.colorSpace) ? null : Rb(bh), vb(bh)]),
      vb = hh => 0 === hh.avgBitrate && 0 === hh.maxBitrate ? null : sh("btrt", [Lh(0), Lh(hh.maxBitrate), Lh(hh.avgBitrate)]),
      Zb = hh => hh.info.pixelAspectRatio.num === hh.info.pixelAspectRatio.den ? null : sh("pasp", [Lh(hh.info.pixelAspectRatio.num), Lh(hh.info.pixelAspectRatio.den)]),
      Rb = hh => {
        const bh = hh.info.decoderConfig.colorSpace;
        return sh("colr", [gh(hh.muxer.isQuickTime ? "nclc" : "nclx"), ih(null != bh?.primaries ? vh.d[bh.primaries] : 2), ih(null != bh?.transfer ? vh.s[bh.transfer] : 2), ih(null != bh?.matrix ? vh.k[bh.matrix] : 2), hh.muxer.isQuickTime ? [] : Ch((bh?.fullRange ? 1 : 0) << 7)])
      },
      nb = hh => {
        if (!hh.info.decoderConfig) return null;
        const bh = hh.info.decoderConfig,
          Bh = bh.codec.split("."),
          xh = Number(Bh[1]),
          Vh = Number(Bh[2]),
          kh = (Number(Bh[3]) << 4) + ((Bh[4] ? Number(Bh[4]) : 1) << 1) + (Bh[8] ? Number(Bh[8]) : Number(bh.colorSpace?.fullRange ?? 0)),
          Oh = Bh[5] ? Number(Bh[5]) : bh.colorSpace?.primaries ? vh.d[bh.colorSpace.primaries] : 1,
          Zh = Bh[6] ? Number(Bh[6]) : bh.colorSpace?.transfer ? vh.s[bh.colorSpace.transfer] : 1,
          Rh = Bh[7] ? Number(Bh[7]) : bh.colorSpace?.matrix ? vh.k[bh.colorSpace.matrix] : 1;
        return qh("vpcC", 1, 0, [Ch(xh), Ch(Vh), Ch(kh), Ch(Oh), Ch(Zh), Ch(Rh), ih(0)])
      },
      ob = (hh, bh) => {
        let Bh, xh = 0,
          kh = 16;
        const Oh = Vh.i.includes(bh.track.source._codec);
        if (Oh) {
          const hh = bh.track.source._codec,
            {
              sampleSize: Bh
            } = (0, Vh.S)(hh);
          kh = 8 * Bh, kh > 16 && (xh = 1)
        }
        if (bh.muxer.isQuickTime && (xh = 1), 0 === xh) Bh = [Array(6).fill(0), ih(1), ih(xh), ih(0), Lh(0), ih(bh.info.numberOfChannels), ih(kh), ih(0), ih(0), ih(bh.info.sampleRate < 65536 ? bh.info.sampleRate : 0), ih(0)];
        else {
          const hh = Oh ? 0 : -2;
          Bh = [Array(6).fill(0), ih(1), ih(xh), ih(0), Lh(0), ih(bh.info.numberOfChannels), ih(Math.min(kh, 16)), Yh(hh), ih(0), ih(bh.info.sampleRate < 65536 ? bh.info.sampleRate : 0), ih(0), Oh ? [Lh(1), Lh(kh / 8), Lh(bh.info.numberOfChannels * kh / 8)] : [Lh(0), Lh(0), Lh(0)], Lh(2)]
        }
        return sh(hh, Bh, [xB(bh.track.source._codec, bh.muxer.isQuickTime)?.(bh) ?? null, vb(bh)])
      },
      Wb = hh => {
        let bh;
        switch (hh.track.source._codec) {
          case "aac":
            bh = 64;
            break;
          case "mp3":
            bh = 107;
            break;
          case "vorbis":
            bh = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${hh.track.source._codec}`)
        }
        let Bh = [...Ch(bh), ...Ch(21), ...Qh(0), ...Lh(hh.maxBitrate), ...Lh(hh.avgBitrate)];
        if (hh.info.decoderConfig.description) {
          const bh = (0, vh.ad)(hh.info.decoderConfig.description);
          Bh = [...Bh, ...Ch(5), ...Nh(bh.byteLength), ...bh]
        }
        return Bh = [...ih(1), ...Ch(0), ...Ch(4), ...Nh(Bh.length), ...Bh, ...Ch(6), ...Ch(1), ...Ch(2)], Bh = [...Ch(3), ...Nh(Bh.length), ...Bh], qh("esds", 0, 0, Bh)
      },
      Tb = hh => sh("wave", void 0, [Hb(hh), tb(hh), sh("\0\0\0\0")]),
      Hb = hh => sh("frma", [gh(BB(hh.track.source._codec, hh.info.decoderConfig.codec, hh.muxer.isQuickTime))]),
      tb = hh => {
        const {
          littleEndian: bh
        } = (0, Vh.S)(hh.track.source._codec);
        return sh("enda", [ih(+bh)])
      },
      fb = hh => {
        let bh = hh.info.numberOfChannels,
          Bh = 3840,
          xh = hh.info.sampleRate,
          Vh = 0,
          kh = 0,
          Oh = new Uint8Array(0);
        const Zh = hh.info.decoderConfig?.description;
        if (Zh) {
          (0, vh.I)(Zh.byteLength >= 18);
          const hh = (0, vh.ad)(Zh),
            Rh = (0, th.rb)(hh);
          bh = Rh.outputChannelCount, Bh = Rh.preSkip, xh = Rh.inputSampleRate, Vh = Rh.outputGain, kh = Rh.channelMappingFamily, Rh.channelMappingTable && (Oh = Rh.channelMappingTable)
        }
        return sh("dOps", [Ch(0), Ch(bh), ih(Bh), Lh(xh), Yh(Vh), Ch(kh), ...Oh])
      },
      Xb = hh => {
        const bh = hh.info.decoderConfig?.description;
        (0, vh.I)(bh);
        const Bh = (0, vh.ad)(bh);
        return qh("dfLa", 0, 0, [...Bh.subarray(4)])
      },
      Kb = hh => {
        const {
          littleEndian: bh,
          sampleSize: Bh
        } = (0, Vh.S)(hh.track.source._codec);
        return qh("pcmC", 0, 0, [Ch(+bh), Ch(8 * Bh)])
      },
      mb = hh => {
        (0, vh.I)(hh.info.primingPacket);
        const bh = (0, th.hb)(hh.info.primingPacket.data);
        if (!bh) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Bh = new Uint8Array(3),
          xh = new fh.b(Bh);
        return xh.writeBits(2, bh.fscod), xh.writeBits(5, bh.bsid), xh.writeBits(3, bh.bsmod), xh.writeBits(3, bh.acmod), xh.writeBits(1, bh.lfeon), xh.writeBits(5, bh.bitRateCode), xh.writeBits(5, 0), sh("dac3", [...Bh])
      },
      wb = hh => {
        (0, vh.I)(hh.info.primingPacket);
        const bh = (0, th.nb)(hh.info.primingPacket.data);
        if (!bh) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Bh = 16;
        for (const Oh of bh.substreams) Bh += 23, Oh.numDepSub > 0 ? Bh += 9 : Bh += 1;
        const xh = Math.ceil(Bh / 8),
          Vh = new Uint8Array(xh),
          kh = new fh.b(Vh);
        kh.writeBits(13, bh.dataRate), kh.writeBits(3, bh.substreams.length - 1);
        for (const Oh of bh.substreams) kh.writeBits(2, Oh.fscod), kh.writeBits(5, Oh.bsid), kh.writeBits(1, 0), kh.writeBits(1, 0), kh.writeBits(3, Oh.bsmod), kh.writeBits(3, Oh.acmod), kh.writeBits(1, Oh.lfeon), kh.writeBits(3, 0), kh.writeBits(4, Oh.numDepSub), Oh.numDepSub > 0 ? kh.writeBits(9, Oh.chanLoc) : kh.writeBits(1, 0);
        return sh("dec3", [...Vh])
      },
      lb = hh => {
        (0, vh.I)(hh.info.primingPacket);
        const bh = (0, th.jb)(hh.info.primingPacket.data);
        if (!bh) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return sh("ddts", [...(0, th.r)(bh)])
      },
      Cb = (hh, bh) => sh(hh, [Array(6).fill(0), ih(1)], [kB[bh.track.source._codec](bh), vb(bh)]),
      ib = hh => qh("stts", 0, 0, [Lh(hh.timeToSampleTable.length), hh.timeToSampleTable.map((hh => [Lh(hh.sampleCount), Lh(hh.sampleDelta)]))]),
      Yb = hh => {
        if (hh.samples.every((hh => "key" === hh.type))) return null;
        const bh = [...hh.samples.entries()].filter((hh => {
          let [, bh] = hh;
          return "key" === bh.type
        }));
        return qh("stss", 0, 0, [Lh(bh.length), bh.map((hh => {
          let [bh] = hh;
          return Lh(bh + 1)
        }))])
      },
      Qb = hh => qh("stsc", 0, 0, [Lh(hh.compactlyCodedChunkTable.length), hh.compactlyCodedChunkTable.map((hh => [Lh(hh.firstChunk), Lh(hh.samplesPerChunk), Lh(1)]))]),
      Lb = hh => {
        if ("audio" === hh.type && hh.info.requiresPcmTransformation) {
          const {
            sampleSize: bh
          } = (0, Vh.S)(hh.track.source._codec);
          return qh("stsz", 0, 0, [Lh(bh * hh.info.numberOfChannels), Lh(hh.samples.reduce(((bh, Bh) => bh + WB(Bh.duration, hh.timescale)), 0))])
        }
        return qh("stsz", 0, 0, [Lh(0), Lh(hh.samples.length), hh.samples.map((hh => Lh(hh.size)))])
      },
      pb = hh => hh.finalizedChunks.length > 0 && (0, vh.Ub)(hh.finalizedChunks).offset >= 2 ** 32 ? qh("co64", 0, 0, [Lh(hh.finalizedChunks.length), hh.finalizedChunks.map((hh => dh(hh.offset)))]) : qh("stco", 0, 0, [Lh(hh.finalizedChunks.length), hh.finalizedChunks.map((hh => Lh(hh.offset)))]),
      db = hh => qh("ctts", 1, 0, [Lh(hh.compositionTimeOffsetTable.length), hh.compositionTimeOffsetTable.map((hh => [Lh(hh.sampleCount), ph(hh.sampleCompositionTimeOffset)]))]),
      Ib = hh => {
        let bh = 1 / 0,
          Bh = -1 / 0,
          xh = 1 / 0,
          Vh = -1 / 0;
        (0, vh.I)(hh.compositionTimeOffsetTable.length > 0), (0, vh.I)(hh.samples.length > 0);
        for (let Oh = 0; Oh < hh.compositionTimeOffsetTable.length; Oh++) {
          const xh = hh.compositionTimeOffsetTable[Oh];
          bh = Math.min(bh, xh.sampleCompositionTimeOffset), Bh = Math.max(Bh, xh.sampleCompositionTimeOffset)
        }
        for (let Oh = 0; Oh < hh.samples.length; Oh++) {
          const bh = hh.samples[Oh];
          xh = Math.min(xh, WB(bh.timestamp, hh.timescale)), Vh = Math.max(Vh, WB(bh.timestamp + bh.duration, hh.timescale))
        }
        const kh = Math.max(-bh, 0);
        return Vh >= 2 ** 31 ? null : qh("cslg", 0, 0, [ph(kh), ph(bh), ph(Bh), ph(xh), ph(Vh)])
      },
      Jb = hh => sh("mvex", void 0, hh.map(Sb)),
      Sb = hh => qh("trex", 0, 0, [Lh(hh.track.id), Lh(1), Lh(0), Lh(0), Lh(0)]),
      ab = (hh, bh) => sh("moof", void 0, [Nb(hh), ...bh.map(Fb)]),
      Nb = hh => qh("mfhd", 0, 0, [Lh(hh)]),
      gb = hh => {
        let bh = 0,
          Bh = 0;
        const xh = "delta" === hh.type;
        return Bh |= +xh, bh |= xh ? 1 : 2, bh << 24 | Bh << 16
      },
      Fb = hh => sh("traf", void 0, [sb(hh), qb(hh), zb(hh)]),
      sb = hh => {
        (0, vh.I)(hh.currentChunk);
        let bh = 0;
        bh |= 8, bh |= 16, bh |= 32, bh |= 131072;
        const Bh = hh.currentChunk.samples[1] ?? hh.currentChunk.samples[0],
          xh = {
            duration: Bh.timescaleUnitsToNextSample,
            size: Bh.size,
            flags: gb(Bh)
          };
        return qh("tfhd", 0, 131128, [Lh(hh.track.id), Lh(xh.duration), Lh(xh.size), Lh(xh.flags)])
      },
      qb = hh => ((0, vh.I)(hh.currentChunk), qh("tfdt", 1, 0, [dh(WB(hh.currentChunk.startTimestamp, hh.timescale))])),
      zb = hh => {
        (0, vh.I)(hh.currentChunk);
        const bh = hh.currentChunk.samples.map((hh => hh.timescaleUnitsToNextSample)),
          Bh = hh.currentChunk.samples.map((hh => hh.size)),
          xh = hh.currentChunk.samples.map(gb),
          Vh = hh.currentChunk.samples.map((bh => WB(bh.timestamp - bh.decodeTimestamp, hh.timescale))),
          kh = new Set(bh),
          Oh = new Set(Bh),
          Zh = new Set(xh),
          Rh = new Set(Vh),
          nh = 2 === Zh.size && xh[0] !== xh[1],
          oh = kh.size > 1,
          Wh = Oh.size > 1,
          Th = !nh && Zh.size > 1,
          Hh = Rh.size > 1 || [...Rh].some((hh => 0 !== hh));
        let th = 0;
        return th |= 1, th |= 4 * +nh, th |= 256 * +oh, th |= 512 * +Wh, th |= 1024 * +Th, th |= 2048 * +Hh, qh("trun", 1, th, [Lh(hh.currentChunk.samples.length), Lh(hh.currentChunk.offset - hh.currentChunk.moofOffset || 0), nh ? Lh(xh[0]) : [], hh.currentChunk.samples.map(((hh, kh) => [oh ? Lh(bh[kh]) : [], Wh ? Lh(Bh[kh]) : [], Th ? Lh(xh[kh]) : [], Hh ? ph(Vh[kh]) : []]))])
      },
      cb = hh => qh("tfra", 1, 0, [Lh(hh.track.id), Lh(63), Lh(hh.finalizedChunks.length), hh.finalizedChunks.map((bh => [dh(WB(bh.samples[0].timestamp, hh.timescale)), dh(bh.moofOffset), Lh(bh.trafIndex + 1), Lh(1), Lh(1)]))]),
      Db = () => qh("mfro", 0, 0, [Lh(0)]),
      jb = () => sh("vtte"),
      eb = (hh, bh, Bh, xh, Vh) => sh("vttc", void 0, [null !== Vh ? sh("vsid", [ph(Vh)]) : null, null !== Bh ? sh("iden", [...vh.Vc.encode(Bh)]) : null, null !== bh ? sh("ctim", [...vh.Vc.encode((0, Xh.g)(bh))]) : null, null !== xh ? sh("sttg", [...vh.Vc.encode(xh)]) : null, sh("payl", [...vh.Vc.encode(hh)])]),
      Gb = hh => sh("vtta", [...vh.Vc.encode(hh)]),
      yb = hh => {
        const bh = [],
          Bh = hh.format._options.metadataFormat ?? "auto",
          xh = hh.output._metadataTags;
        if ("mdir" === Bh || "auto" === Bh && !hh.isQuickTime) {
          const hh = Mb(xh);
          hh && bh.push(hh)
        } else if ("mdta" === Bh) {
          const hh = Eb(xh);
          hh && bh.push(hh)
        } else("udta" === Bh || "auto" === Bh && hh.isQuickTime) && Pb(bh, hh.output._metadataTags);
        return 0 === bh.length ? null : sh("udta", void 0, bh)
      },
      Pb = (hh, bh) => {
        for (const {
            key: Bh,
            value: xh
          }
          of(0, vh.Tb)(bh)) switch (Bh) {
          case "title":
            hh.push(rb("\xa9nam", xh));
            break;
          case "description":
            hh.push(rb("\xa9des", xh));
            break;
          case "artist":
            hh.push(rb("\xa9ART", xh));
            break;
          case "album":
            hh.push(rb("\xa9alb", xh));
            break;
          case "albumArtist":
            hh.push(rb("albr", xh));
            break;
          case "genre":
            hh.push(rb("\xa9gen", xh));
            break;
          case "date":
            hh.push(rb("\xa9day", xh.toISOString().slice(0, 10)));
            break;
          case "comment":
            hh.push(rb("\xa9cmt", xh));
            break;
          case "lyrics":
            hh.push(rb("\xa9lyr", xh));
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
            (0, vh.E)(Bh)
        }
        if (bh.raw)
          for (const Bh in bh.raw) {
            const xh = bh.raw[Bh];
            null == xh || 4 !== Bh.length || hh.some((hh => hh.type === Bh)) || ("string" === typeof xh ? hh.push(rb(Bh, xh)) : xh instanceof Uint8Array && hh.push(sh(Bh, Array.from(xh))))
          }
      },
      rb = (hh, bh) => {
        const Bh = vh.Vc.encode(bh);
        return sh(hh, [ih(Bh.length), ih(OB("und")), Array.from(Bh)])
      },
      Ub = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Ab = (hh, bh) => {
        const Bh = [];
        for (const {
            key: xh,
            value: Vh
          }
          of(0, vh.Tb)(hh)) switch (xh) {
          case "title":
            Bh.push({
              key: bh ? "title" : "\xa9nam",
              value: ub(Vh)
            });
            break;
          case "description":
            Bh.push({
              key: bh ? "description" : "\xa9des",
              value: ub(Vh)
            });
            break;
          case "artist":
            Bh.push({
              key: bh ? "artist" : "\xa9ART",
              value: ub(Vh)
            });
            break;
          case "album":
            Bh.push({
              key: bh ? "album" : "\xa9alb",
              value: ub(Vh)
            });
            break;
          case "albumArtist":
            Bh.push({
              key: bh ? "album_artist" : "aART",
              value: ub(Vh)
            });
            break;
          case "comment":
            Bh.push({
              key: bh ? "comment" : "\xa9cmt",
              value: ub(Vh)
            });
            break;
          case "genre":
            Bh.push({
              key: bh ? "genre" : "\xa9gen",
              value: ub(Vh)
            });
            break;
          case "beatsPerMinute":
            bh || Bh.push({
              key: "tmpo",
              value: sh("data", [Lh(21), Lh(0), ih(Vh)])
            });
            break;
          case "lyrics":
            Bh.push({
              key: bh ? "lyrics" : "\xa9lyr",
              value: ub(Vh)
            });
            break;
          case "date":
            Bh.push({
              key: bh ? "date" : "\xa9day",
              value: ub(Vh.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const hh of Vh) "coverFront" === hh.kind && Bh.push({
              key: "covr",
              value: sh("data", [Lh(Ub[hh.mimeType] ?? 0), Lh(0), Array.from(hh.data)])
            });
            break;
          case "trackNumber":
            if (bh) {
              const bh = void 0 !== hh.tracksTotal ? `${Vh}/${hh.tracksTotal}` : Vh.toString();
              Bh.push({
                key: "track",
                value: ub(bh)
              })
            } else Bh.push({
              key: "trkn",
              value: sh("data", [Lh(0), Lh(0), ih(0), ih(Vh), ih(hh.tracksTotal ?? 0), ih(0)])
            });
            break;
          case "discNumber":
            bh || Bh.push({
              key: "disc",
              value: sh("data", [Lh(0), Lh(0), ih(0), ih(Vh), ih(hh.discsTotal ?? 0), ih(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, vh.E)(xh)
        }
        if (hh.raw)
          for (const xh in hh.raw) {
            const Vh = hh.raw[xh];
            null == Vh || !bh && 4 !== xh.length || Bh.some((hh => hh.key === xh)) || ("string" === typeof Vh ? Bh.push({
              key: xh,
              value: ub(Vh)
            }) : Vh instanceof Uint8Array ? Bh.push({
              key: xh,
              value: sh("data", [Lh(0), Lh(0), Array.from(Vh)])
            }) : Vh instanceof Th.g && Bh.push({
              key: xh,
              value: sh("data", [Lh(Ub[Vh.mimeType] ?? 0), Lh(0), Array.from(Vh.data)])
            }))
          }
        return Bh
      },
      Mb = hh => {
        const bh = Ab(hh, !1);
        return 0 === bh.length ? null : qh("meta", 0, 0, void 0, [Eh(!1, "mdir", "", "appl"), sh("ilst", void 0, bh.map((hh => sh(hh.key, void 0, [hh.value]))))])
      },
      Eb = hh => {
        const bh = Ab(hh, !0);
        return 0 === bh.length ? null : sh("meta", void 0, [Eh(!1, "mdta", ""), qh("keys", 0, 0, [Lh(bh.length)], bh.map((hh => sh("mdta", [...vh.Vc.encode(hh.key)])))), sh("ilst", void 0, bh.map(((hh, bh) => {
          const Bh = String.fromCharCode(...Lh(bh + 1));
          return sh(Bh, void 0, [hh.value])
        })))])
      },
      ub = hh => sh("data", [Lh(1), Lh(0), ...vh.Vc.encode(hh)]),
      hB = (hh, bh) => {
        switch (hh) {
          case "avc":
            return bh.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return bh
        }
      },
      bB = {
        avc: hh => hh.info.decoderConfig && sh("avcC", [...(0, vh.ad)(hh.info.decoderConfig.description)]),
        hevc: hh => hh.info.decoderConfig && sh("hvcC", [...(0, vh.ad)(hh.info.decoderConfig.description)]),
        vp8: nb,
        vp9: nb,
        av1: hh => sh("av1C", (0, Vh.D)(hh.info.decoderConfig.codec)),
        prores: null
      },
      BB = (hh, bh, Bh) => {
        switch (hh) {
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
            return bh
        }
        if (Bh) switch (hh) {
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
        } else switch (hh) {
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
      xB = (hh, bh) => {
        switch (hh) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Wb;
          case "opus":
            return fb;
          case "flac":
            return Xb;
          case "ac3":
            return mb;
          case "eac3":
            return wb;
          case "dts":
            return lb
        }
        if (bh) switch (hh) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Tb
        } else switch (hh) {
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
            return Kb
        }
        return null
      },
      VB = {
        webvtt: "wvtt"
      },
      kB = {
        webvtt: hh => sh("vttC", [...vh.Vc.encode(hh.info.config.description)])
      },
      OB = hh => {
        (0, vh.I)(3 === hh.length);
        let bh = 0;
        for (let Bh = 0; Bh < 3; Bh++) bh <<= 5, bh += hh.charCodeAt(Bh) - 96;
        return bh
      };
    var vB = Bh(43383),
      ZB = Bh(43386);
    const RB = hh => {
        const bh = hh.filePos,
          Bh = nh(hh, 9),
          xh = new fh.b(Bh);
        if (4095 !== xh.readBits(12)) return null;
        xh.skipBits(1);
        if (0 !== xh.readBits(2)) return null;
        const Vh = xh.readBits(1),
          kh = xh.readBits(2) + 1,
          Oh = xh.readBits(4);
        if (15 === Oh) return null;
        xh.skipBits(1);
        const vh = xh.readBits(3);
        if (0 === vh) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        xh.skipBits(1), xh.skipBits(1), xh.skipBits(1), xh.skipBits(1);
        const Zh = xh.readBits(13);
        xh.skipBits(11);
        const Rh = xh.readBits(2) + 1;
        if (1 !== Rh) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let oh = null;
        return 1 === Vh ? hh.filePos -= 2 : oh = xh.readBits(16), {
          objectType: kh,
          samplingFrequencyIndex: Oh,
          channelConfiguration: vh,
          frameLength: Zh,
          numberOfAacFrames: Rh,
          crcCheck: oh,
          startPos: bh
        }
      },
      nB = 57600,
      oB = hh => {
        const bh = {},
          Bh = hh.track;
        return void 0 !== Bh.metadata.name && (bh.name = Bh.metadata.name), bh
      },
      WB = function(hh, bh) {
        const Bh = hh * bh;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Bh) : Bh
      },
      TB = hh => {
        if (0 === hh.samples.length) return 0;
        let bh = 1 / 0,
          Bh = -1 / 0;
        for (let xh = 0; xh < hh.samples.length; xh++) {
          const Vh = hh.samples[xh];
          Vh.timestamp < bh && (bh = Vh.timestamp), Vh.timestamp + Vh.duration > Bh && (Bh = Vh.timestamp + Vh.duration)
        }
        return bh === 1 / 0 ? 0 : Bh - bh
      };
    class HB extends Hh {
      constructor(hh, bh) {
        super(hh), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new ZB.d, this.auxWriter = new vB.e(this.auxTarget, !1), this.auxBoxWriter = new mh(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, vh.lc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = bh, this.formatOptions = {
          ...bh._options
        }, this.isQuickTime = bh instanceof sB, this.isCmaf = bh instanceof FB, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (bh instanceof FB ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const hh = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((hh => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : hh instanceof ZB.d)), this.boxWriter = new mh(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof ZB.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const hh = await this.output._getInitTarget(),
            bh = new vB.e(hh, !0);
          bh.start(), this.initWriter = bh, this.initBoxWriter = new mh(bh)
        }
        const bh = this.output.tracks.some((hh => hh.isVideoTrack() && "avc" === hh.source._codec));
        {
          const hh = this.initBoxWriter ?? this.boxWriter;
          if ((0, vh.I)(hh), this.formatOptions.onFtyp && hh.writer.startTrackingWrites(), hh.writeBox((hh => {
              const bh = 512;
              return hh.isQuickTime ? sh("ftyp", [gh("qt  "), Lh(bh), gh("qt  ")]) : hh.fragmented ? hh.cmaf ? sh("ftyp", [gh("iso5"), Lh(bh), gh("iso5"), gh("iso6"), gh("mp41"), gh("cmfc"), gh("dash")]) : sh("ftyp", [gh("iso5"), Lh(bh), gh("iso5"), gh("iso6"), gh("mp41")]) : sh("ftyp", [gh("isom"), Lh(bh), gh("isom"), hh.holdsAvc ? gh("avc1") : [], gh("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: bh,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: bh,
              start: Bh
            } = hh.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(bh, Bh)
          }
          this.ftypSize = hh.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Bh of this.output.tracks)
            if (void 0 === Bh.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, vh.I)(this.writer), (0, vh.I)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Dh(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Bh of this.output.tracks) Bh.isVideoTrack() && Bh.metadata.decoderConfig ? this.getVideoTrackData(Bh, Bh.metadata.primingPacket ?? null, {
          decoderConfig: Bh.metadata.decoderConfig
        }) : Bh.isAudioTrack() && Bh.metadata.decoderConfig && this.getAudioTrackData(Bh, Bh.metadata.primingPacket ?? null, {
          decoderConfig: Bh.metadata.decoderConfig
        });
        hh()
      }
      allTracksAreKnown() {
        for (const hh of this.output.tracks)
          if (!hh.source._closed && !this.trackDatas.some((bh => bh.track === hh))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const hh = this.trackDatas.map((hh => {
          if ("video" === hh.type) return hh.info.decoderConfig.codec;
          if ("audio" === hh.type) return hh.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [hh.track.source._codec]
        }));
        return (hh => {
          let bh = (hh.hasVideo ? "video/" : hh.hasAudio ? "audio/" : "application/") + (hh.isQuickTime ? "quicktime" : "mp4");
          hh.codecStrings.length > 0 && (bh += `; codecs="${[...new Set(hh.codecStrings)].join(", ")}"`);
          return bh
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((hh => "video" === hh.type)),
          hasAudio: this.trackDatas.some((hh => "audio" === hh.type)),
          codecStrings: hh
        })
      }
      getVideoTrackData(hh, bh, Bh) {
        const xh = this.trackDatas.find((bh => bh.track === hh));
        if (xh) return xh;
        (0, Vh._)(Bh, hh.source._codec), (0, vh.I)(Bh), (0, vh.I)(Bh.decoderConfig);
        const kh = {
          ...Bh.decoderConfig
        };
        (0, vh.I)(void 0 !== kh.codedWidth), (0, vh.I)(void 0 !== kh.codedHeight);
        let Oh = !1;
        if ("avc" !== hh.source._codec || kh.description) {
          if ("hevc" === hh.source._codec && !kh.description) {
            if (!bh) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const hh = (0, th.S)(bh.data);
            if (!hh) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            kh.description = (0, th.zb)(hh), Oh = !0
          }
        } else {
          if (!bh) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const hh = (0, th.M)(bh.data);
          if (!hh) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          kh.description = (0, th.vb)(hh), Oh = !0
        }
        const Zh = (0, vh.eb)(1 / (hh.metadata.frameRate ?? nB), 1e6).den,
          Rh = kh.displayAspectWidth,
          nh = kh.displayAspectHeight,
          oh = void 0 === Rh || void 0 === nh ? {
            num: 1,
            den: 1
          } : (0, vh.Sc)({
            num: Rh * kh.codedHeight,
            den: nh * kh.codedWidth
          }),
          Wh = "ap4h" === kh.codec || "ap4x" === kh.codec,
          Th = {
            muxer: this,
            track: hh,
            type: "video",
            info: {
              width: kh.codedWidth,
              height: kh.codedHeight,
              pixelAspectRatio: oh,
              decoderConfig: kh,
              requiresAnnexBTransformation: Oh,
              hasAlphaChannel: Wh
            },
            timescale: Zh,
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
            avgBitrate: hh.source._nominalBitrate ?? hh.metadata.averageBitrate ?? 0,
            maxBitrate: hh.source._nominalBitrate ?? hh.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Th), this.trackDatas.sort(((hh, bh) => hh.track.id - bh.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Th
      }
      getAudioTrackData(hh, bh, Bh) {
        const kh = this.trackDatas.find((bh => bh.track === hh));
        if (kh) return kh;
        (0, Vh.W)(Bh, hh.source._codec), (0, vh.I)(Bh), (0, vh.I)(Bh.decoderConfig);
        const Oh = {
          ...Bh.decoderConfig
        };
        let Rh = !1;
        if ("aac" === hh.source._codec && !Oh.description) {
          if (!bh) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const hh = RB(Zh.tempFromBytes(bh.data));
          if (!hh) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Bh = xh.f[hh.samplingFrequencyIndex],
            Vh = xh.c[hh.channelConfiguration];
          if (void 0 === Bh || void 0 === Vh) throw new Error("Invalid ADTS frame header.");
          Oh.description = (0, xh.j)({
            objectType: hh.objectType,
            outputSampleRate: Bh,
            outputNumberOfChannels: Vh
          }), Rh = !0
        }
        if (!bh) {
          if ("ac3" === hh.source._codec || "eac3" === hh.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === hh.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const nh = {
          muxer: this,
          track: hh,
          type: "audio",
          info: {
            numberOfChannels: Bh.decoderConfig.numberOfChannels,
            sampleRate: Bh.decoderConfig.sampleRate,
            decoderConfig: Oh,
            requiresPcmTransformation: !this.isFragmented && Vh.i.includes(hh.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Rh,
            primingPacket: bh
          },
          timescale: Oh.sampleRate,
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
          avgBitrate: hh.source._nominalBitrate ?? hh.metadata.averageBitrate ?? 0,
          maxBitrate: hh.source._nominalBitrate ?? hh.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(nh), this.trackDatas.sort(((hh, bh) => hh.track.id - bh.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), nh
      }
      getSubtitleTrackData(hh, bh) {
        const Bh = this.trackDatas.find((bh => bh.track === hh));
        if (Bh) return Bh;
        (0, Vh.Z)(bh), (0, vh.I)(bh), (0, vh.I)(bh.config);
        const xh = {
          muxer: this,
          track: hh,
          type: "subtitle",
          info: {
            config: bh.config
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
          avgBitrate: hh.source._nominalBitrate ?? hh.metadata.averageBitrate ?? 0,
          maxBitrate: hh.source._nominalBitrate ?? hh.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(xh), this.trackDatas.sort(((hh, bh) => hh.track.id - bh.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), xh
      }
      async addEncodedVideoPacket(hh, bh, Bh) {
        const xh = await this.mutex.acquire();
        try {
          const xh = this.getVideoTrackData(hh, bh, Bh);
          let Vh = bh.data;
          if (xh.info.requiresAnnexBTransformation) {
            const hh = [...(0, th.db)(Vh)].map((hh => Vh.subarray(hh.offset, hh.offset + hh.length)));
            if (0 === hh.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Vh = (0, th.z)(hh, 4)
          }
          this.validateTimestamp(xh.track, bh.timestamp, "key" === bh.type);
          const kh = this.createSampleForTrack(xh, Vh, bh.timestamp, bh.duration, bh.type);
          await this.registerSample(xh, kh)
        } finally {
          xh()
        }
      }
      async addEncodedAudioPacket(hh, bh, Bh) {
        const xh = await this.mutex.acquire();
        try {
          const xh = this.getAudioTrackData(hh, bh, Bh);
          let kh = bh.data;
          if (xh.info.requiresAdtsStripping) {
            const hh = RB(Zh.tempFromBytes(kh));
            if (!hh) throw new Error("Expected ADTS frame, didn't get one.");
            const bh = null === hh.crcCheck ? 7 : 9;
            kh = kh.subarray(bh)
          }
          this.validateTimestamp(xh.track, bh.timestamp, "key" === bh.type);
          let Oh = bh.timestamp,
            vh = bh.duration;
          if (xh.info.requiresPcmTransformation) {
            const hh = (0, Vh.S)(xh.info.decoderConfig.codec).sampleSize * xh.info.numberOfChannels;
            if (vh = kh.byteLength / hh / xh.info.sampleRate, null !== xh.info.expectedNextPcmPacketTimestamp) {
              const hh = Oh - xh.info.expectedNextPcmPacketTimestamp;
              if (hh < .01) Oh = xh.info.expectedNextPcmPacketTimestamp;
              else {
                const bh = await this.padWithSilence(xh, xh.info.expectedNextPcmPacketTimestamp, hh);
                Oh = xh.info.expectedNextPcmPacketTimestamp + bh
              }
            }
            xh.info.expectedNextPcmPacketTimestamp = Oh + vh
          }
          const Rh = this.createSampleForTrack(xh, kh, Oh, vh, bh.type);
          await this.registerSample(xh, Rh)
        } finally {
          xh()
        }
      }
      async padWithSilence(hh, bh, Bh) {
        const xh = WB(Bh, hh.timescale);
        if (Bh = xh / hh.timescale, xh > 0) {
          const {
            sampleSize: kh,
            silentValue: Oh
          } = (0, Vh.S)(hh.info.decoderConfig.codec), vh = xh * hh.info.numberOfChannels, Zh = new Uint8Array(kh * vh).fill(Oh), Rh = this.createSampleForTrack(hh, new Uint8Array(Zh.buffer), bh, Bh, "key");
          await this.registerSample(hh, Rh)
        }
        return Bh
      }
      async addSubtitleCue(hh, bh, Bh) {
        const xh = await this.mutex.acquire();
        try {
          const xh = this.getSubtitleTrackData(hh, Bh);
          this.validateTimestamp(xh.track, bh.timestamp, !0), "webvtt" === hh.source._codec && (xh.cueQueue.push(bh), await this.processWebVTTCues(xh, bh.timestamp))
        } finally {
          xh()
        }
      }
      async processWebVTTCues(hh, bh) {
        for (; hh.cueQueue.length > 0;) {
          hh.lastCueEndTimestamp ??= Math.min(0, hh.cueQueue[0].timestamp);
          const Bh = new Set([]);
          for (const Rh of hh.cueQueue)(0, vh.I)(Rh.timestamp <= bh), (0, vh.I)(hh.lastCueEndTimestamp <= Rh.timestamp + Rh.duration), Bh.add(Math.max(Rh.timestamp, hh.lastCueEndTimestamp)), Bh.add(Rh.timestamp + Rh.duration);
          const xh = [...Bh].sort(((hh, bh) => hh - bh)),
            Vh = xh[0],
            kh = xh[1] ?? Vh;
          if (bh < kh) break;
          if (hh.lastCueEndTimestamp < Vh) {
            this.auxWriter.seek(0);
            const bh = jb();
            this.auxBoxWriter.writeBox(bh);
            const Bh = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              xh = this.createSampleForTrack(hh, Bh, hh.lastCueEndTimestamp, Vh - hh.lastCueEndTimestamp, "key");
            await this.registerSample(hh, xh), hh.lastCueEndTimestamp = Vh
          }
          this.auxWriter.seek(0);
          for (let bh = 0; bh < hh.cueQueue.length; bh++) {
            const Bh = hh.cueQueue[bh];
            if (Bh.timestamp >= kh) break;
            Xh.j.lastIndex = 0;
            const xh = Xh.j.test(Bh.text),
              Oh = Bh.timestamp + Bh.duration;
            let vh = hh.cueToSourceId.get(Bh);
            if (void 0 === vh && kh < Oh && (vh = hh.nextSourceId++, hh.cueToSourceId.set(Bh, vh)), Bh.notes) {
              const hh = Gb(Bh.notes);
              this.auxBoxWriter.writeBox(hh)
            }
            const Zh = eb(Bh.text, xh ? Vh : null, Bh.identifier ?? null, Bh.settings ?? null, vh ?? null);
            this.auxBoxWriter.writeBox(Zh), Oh === kh && hh.cueQueue.splice(bh--, 1)
          }
          const Oh = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Zh = this.createSampleForTrack(hh, Oh, Vh, kh - Vh, "key");
          await this.registerSample(hh, Zh), hh.lastCueEndTimestamp = kh
        }
      }
      createSampleForTrack(hh, bh, Bh, xh, Vh) {
        return {
          timestamp: Bh,
          decodeTimestamp: Bh,
          duration: xh,
          data: bh,
          size: bh.byteLength,
          type: Vh,
          timescaleUnitsToNextSample: WB(xh, hh.timescale)
        }
      }
      processTimestamps(hh, bh) {
        if (0 === hh.timestampProcessingQueue.length) return;
        if ("audio" === hh.type && hh.info.requiresPcmTransformation) {
          (0, vh.I)(!this.isFragmented), hh.startTimestampOffset ??= hh.timestampProcessingQueue[0].timestamp;
          let bh = 0;
          for (let Bh = 0; Bh < hh.timestampProcessingQueue.length; Bh++) {
            const xh = hh.timestampProcessingQueue[Bh];
            bh += WB(xh.duration, hh.timescale)
          }
          if (0 === hh.timeToSampleTable.length) hh.timeToSampleTable.push({
            sampleCount: bh,
            sampleDelta: 1
          });
          else {
            (0, vh.Ub)(hh.timeToSampleTable).sampleCount += bh
          }
          return void(hh.timestampProcessingQueue.length = 0)
        }
        const Bh = hh.timestampProcessingQueue.map((hh => hh.timestamp)).sort(((hh, bh) => hh - bh));
        this.isFragmented ? hh.startTimestampOffset ??= Math.min(Bh[0], 0) : hh.startTimestampOffset ??= Bh[0];
        for (let xh = 0; xh < hh.timestampProcessingQueue.length; xh++) {
          const bh = hh.timestampProcessingQueue[xh];
          bh.decodeTimestamp = Bh[xh];
          const Vh = WB(bh.timestamp - bh.decodeTimestamp, hh.timescale),
            kh = WB(bh.duration, hh.timescale);
          if (null !== hh.lastTimescaleUnits) {
            (0, vh.I)(hh.lastSample);
            const Bh = WB(bh.decodeTimestamp, hh.timescale, !1),
              xh = Math.round(Bh - hh.lastTimescaleUnits);
            if ((0, vh.I)(xh >= 0), hh.lastTimescaleUnits += xh, hh.lastSample.timescaleUnitsToNextSample = xh, !this.isFragmented) {
              let bh = (0, vh.Ub)(hh.timeToSampleTable);
              if ((0, vh.I)(bh), 1 === bh.sampleCount) {
                bh.sampleDelta = xh;
                const Bh = hh.timeToSampleTable[hh.timeToSampleTable.length - 2];
                Bh && Bh.sampleDelta === xh && (Bh.sampleCount++, hh.timeToSampleTable.pop(), bh = Bh)
              } else bh.sampleDelta !== xh && (bh.sampleCount--, hh.timeToSampleTable.push(bh = {
                sampleCount: 1,
                sampleDelta: xh
              }));
              bh.sampleDelta === kh ? bh.sampleCount++ : hh.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: kh
              });
              const Bh = (0, vh.Ub)(hh.compositionTimeOffsetTable);
              (0, vh.I)(Bh), Bh.sampleCompositionTimeOffset === Vh ? Bh.sampleCount++ : hh.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Vh
              })
            }
          } else hh.lastTimescaleUnits = WB(bh.decodeTimestamp, hh.timescale, !1), this.isFragmented || (hh.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: kh
          }), hh.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Vh
          }));
          hh.lastSample = bh
        }
        if (hh.timestampProcessingQueue.length = 0, (0, vh.I)(hh.lastSample), (0, vh.I)(null !== hh.lastTimescaleUnits), void 0 !== bh && 0 === hh.lastSample.timescaleUnitsToNextSample) {
          (0, vh.I)("key" === bh.type);
          const Bh = WB(bh.timestamp, hh.timescale, !1),
            xh = Math.round(Bh - hh.lastTimescaleUnits);
          hh.lastSample.timescaleUnitsToNextSample = xh
        }
      }
      async registerSample(hh, bh) {
        "key" === bh.type && this.processTimestamps(hh, bh), hh.timestampProcessingQueue.push(bh), this.isFragmented ? (hh.sampleQueue.push(bh), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(hh, bh) : await this.addSampleToTrack(hh, bh)
      }
      async addSampleToTrack(hh, bh) {
        if (!this.isFragmented && (hh.samples.push(bh), "reserve" === this.fastStart)) {
          const bh = hh.track.metadata.maximumPacketCount;
          if ((0, vh.I)(void 0 !== bh), hh.samples.length > bh) throw new Error(`Track #${hh.track.id} has already reached the maximum packet count (${bh}). Either add less packets or increase the maximum packet count.`)
        }
        let Bh = !1;
        if (hh.currentChunk) {
          hh.currentChunk.startTimestamp = Math.min(hh.currentChunk.startTimestamp, bh.timestamp);
          const xh = bh.timestamp - hh.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Vh = this.trackDatas.every((Bh => {
              if (hh === Bh) return "key" === bh.type;
              const xh = Bh.sampleQueue[0];
              return xh ? "key" === xh.type : Bh.closed
            }));
            xh >= this.minimumFragmentDuration && Vh && bh.timestamp > this.maxWrittenTimestamp && (Bh = !0, await this.finalizeFragment())
          } else Bh = xh >= .5
        } else Bh = !0;
        Bh && (hh.currentChunk && await this.finalizeCurrentChunk(hh), hh.currentChunk = {
          startTimestamp: bh.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, vh.I)(hh.currentChunk), hh.currentChunk.samples.push(bh), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, bh.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, bh.timestamp + bh.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, bh.timestamp))
      }
      async finalizeCurrentChunk(hh) {
        if ((0, vh.I)(!this.isFragmented), (0, vh.I)(this.writer), !hh.currentChunk) return;
        hh.finalizedChunks.push(hh.currentChunk), this.finalizedChunks.push(hh.currentChunk);
        let bh = hh.currentChunk.samples.length;
        if ("audio" === hh.type && hh.info.requiresPcmTransformation && (bh = hh.currentChunk.samples.reduce(((bh, Bh) => bh + WB(Bh.duration, hh.timescale)), 0)), 0 !== hh.compactlyCodedChunkTable.length && (0, vh.Ub)(hh.compactlyCodedChunkTable).samplesPerChunk === bh || hh.compactlyCodedChunkTable.push({
            firstChunk: hh.finalizedChunks.length,
            samplesPerChunk: bh
          }), "in-memory" !== this.fastStart) {
          hh.currentChunk.offset = this.writer.getPos();
          for (const bh of hh.currentChunk.samples)(0, vh.I)(bh.data), this.writer.write(bh.data), bh.data = null;
          await this.writer.flush()
        } else hh.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, vh.I)(this.isFragmented), hh || this.allTracksAreKnown()) hh: for (;;) {
          let bh = null,
            Bh = 1 / 0;
          for (const Vh of this.trackDatas) {
            if (!hh && 0 === Vh.sampleQueue.length && !Vh.closed) break hh;
            Vh.sampleQueue.length > 0 && Vh.sampleQueue[0].timestamp < Bh && (bh = Vh, Bh = Vh.sampleQueue[0].timestamp)
          }
          if (!bh) break;
          const xh = bh.sampleQueue.shift();
          await this.addSampleToTrack(bh, xh)
        }
      }
      async finalizeFragment() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, vh.I)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const hh = this.initBoxWriter ?? this.boxWriter;
          (0, vh.I)(hh), this.formatOptions.onMoov && hh.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const bh = jh(this);
          if (hh.writeBox(bh), this.formatOptions.onMoov) {
            const {
              data: bh,
              start: Bh
            } = hh.writer.stopTrackingWrites();
            this.formatOptions.onMoov(bh, Bh)
          }
          if (this.isCmaf) {
            (0, vh.I)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new mh(this.writer);
            const hh = this.boxWriter.measureBox(zh()),
              bh = this.boxWriter.measureBox(ch(this, 0));
            this.segmentHeaderSize = hh + bh, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, vh.I)(this.writer), (0, vh.I)(this.boxWriter);
        const bh = this.trackDatas.filter((hh => hh.currentChunk));
        if (0 === bh.length) return void(hh && await this.writer.flush());
        const Bh = this.nextFragmentNumber++,
          xh = ab(Bh, bh),
          Vh = this.writer.getPos(),
          kh = Vh + this.boxWriter.measureBox(xh);
        let Oh = kh + 8,
          Zh = 1 / 0;
        for (let Th = 0; Th < bh.length; Th++) {
          const hh = bh[Th];
          (0, vh.I)(hh.currentChunk), (0, vh.I)(null !== hh.startTimestampOffset), hh.currentChunk.offset = Oh, hh.currentChunk.moofOffset = Vh, hh.currentChunk.trafIndex = Th, hh.currentChunk.startTimestamp -= hh.startTimestampOffset;
          for (const bh of hh.currentChunk.samples) Oh += bh.size, bh.timestamp -= hh.startTimestampOffset, bh.decodeTimestamp -= hh.startTimestampOffset;
          Zh = Math.min(Zh, hh.currentChunk.startTimestamp)
        }
        const Rh = Oh - kh,
          nh = Rh >= 2 ** 32;
        if (nh)
          for (const vh of bh) vh.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const oh = ab(Bh, bh);
        if (this.boxWriter.writeBox(oh), this.formatOptions.onMoof) {
          const {
            data: hh,
            start: bh
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(hh, bh, Zh)
        }(0, vh.I)(this.writer.getPos() === kh), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Wh = Dh(nh);
        Wh.size = Rh, this.boxWriter.writeBox(Wh), this.writer.seek(kh + (nh ? 16 : 8));
        for (const vh of bh)
          for (const hh of vh.currentChunk.samples) this.writer.write(hh.data), hh.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: hh,
            start: bh
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(hh, bh)
        }
        for (const vh of bh) vh.finalizedChunks.push(vh.currentChunk), this.finalizedChunks.push(vh.currentChunk), vh.currentChunk = null;
        hh && await this.writer.flush()
      }
      async registerSampleFastStartReserve(hh, bh) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(hh, bh)) : hh.sampleQueue.push(bh)
      }
      async createFastStartReserveMdat() {
        (0, vh.I)(this.writer), (0, vh.I)(this.boxWriter), this.ensureOneEnabledTrack();
        const hh = jh(this),
          bh = this.boxWriter.measureBox(hh) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, vh.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize + bh), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Dh(!0), this.boxWriter.writeBox(this.mdat);
        for (const Bh of this.trackDatas) {
          for (const hh of Bh.sampleQueue) await this.addSampleToTrack(Bh, hh);
          Bh.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, vh.I)("reserve" === this.fastStart);
        let hh = 0;
        for (const bh of this.trackDatas) {
          const Bh = bh.track.metadata.maximumPacketCount;
          (0, vh.I)(void 0 !== Bh), hh += 8 * Math.ceil(2 / 3 * Bh), hh += 4 * Bh, hh += 8 * Math.ceil(2 / 3 * Bh), hh += 12 * Math.ceil(2 / 3 * Bh), hh += 4 * Bh, hh += 8 * Bh
        }
        return hh
      }
      async onTrackClose(hh) {
        const bh = await this.mutex.acquire(),
          Bh = this.trackDatas.find((bh => bh.track === hh));
        Bh && (Bh.closed = !0, "subtitle" === Bh.type && "webvtt" === hh.source._codec && await this.processWebVTTCues(Bh, 1 / 0), this.processTimestamps(Bh)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), bh()
      }
      ensureOneEnabledTrack() {
        for (const hh of ["video", "audio", "subtitle"]) {
          const bh = this.trackDatas.filter((bh => bh.type === hh));
          if (0 === bh.length) continue;
          if (!bh.some((hh => !1 !== hh.track.metadata.disposition?.default))) {
            const hh = bh[0];
            hh.track.metadata.disposition = {
              ...hh.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, vh.I)(this.isFragmented);
        const hh = await this.mutex.acquire();
        try {
          for (const hh of this.trackDatas) "subtitle" === hh.type && "webvtt" === hh.track.source._codec && await this.processWebVTTCues(hh, 1 / 0), this.processTimestamps(hh);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          hh()
        }
      }
      async finalize() {
        const hh = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Bh of this.trackDatas) Bh.closed = !0, "subtitle" === Bh.type && "webvtt" === Bh.track.source._codec && await this.processWebVTTCues(Bh, 1 / 0), this.processTimestamps(Bh);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Bh of this.trackDatas) {
            await this.finalizeCurrentChunk(Bh);
            const hh = TB(Bh);
            if (hh > 0) {
              let bh = 0;
              for (const hh of Bh.samples) bh += hh.size;
              Bh.avgBitrate = Math.round(8 * bh / hh)
            } else Bh.avgBitrate = 0;
            let bh = 0,
              xh = 0,
              Vh = 0;
            for (let kh = 0; kh < Bh.samples.length; kh++) {
              const hh = Bh.samples[kh];
              for (xh += hh.size; hh.decodeTimestamp - Bh.samples[bh].decodeTimestamp >= 1;) xh -= Bh.samples[bh].size, bh++;
              Vh = Math.max(Vh, xh)
            }
            if (Bh.maxBitrate = 8 * Vh, null !== Bh.startTimestampOffset)
              for (let kh = 0; kh < Bh.samples.length; kh++) {
                const hh = Bh.samples[kh];
                hh.timestamp -= Bh.startTimestampOffset, hh.decodeTimestamp -= Bh.startTimestampOffset
              }
          }
        if ((0, vh.I)(this.writer), (0, vh.I)(this.boxWriter), "in-memory" === this.fastStart) {
          let hh;
          this.mdat = Dh(!1);
          for (let Bh = 0; Bh < 2; Bh++) {
            const bh = jh(this),
              Bh = this.boxWriter.measureBox(bh);
            hh = this.boxWriter.measureBox(this.mdat);
            let xh = this.writer.getPos() + Bh + hh;
            for (const Vh of this.finalizedChunks) {
              Vh.offset = xh;
              for (const {
                  data: bh
                }
                of Vh.samples)(0, vh.I)(bh), xh += bh.byteLength, hh += bh.byteLength
            }
            if (xh < 2 ** 32) break;
            hh >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const bh = jh(this);
          if (this.boxWriter.writeBox(bh), this.formatOptions.onMoov) {
            const {
              data: hh,
              start: bh
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(hh, bh)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = hh, this.boxWriter.writeBox(this.mdat);
          for (const Bh of this.finalizedChunks)
            for (const hh of Bh.samples)(0, vh.I)(hh.data), this.writer.write(hh.data), hh.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: hh,
              start: bh
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(hh, bh)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const hh = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(zh()), this.boxWriter.writeBox(ch(this, hh))
          } else {
            const hh = this.writer.getPos(),
              Bh = (bh = this.trackDatas, sh("mfra", void 0, [...bh.map(cb), Db()]));
            this.boxWriter.writeBox(Bh);
            const xh = this.writer.getPos() - hh;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(xh)
          }
        else {
          (0, vh.I)(this.mdat);
          const hh = this.boxWriter.offsets.get(this.mdat);
          (0, vh.I)(void 0 !== hh);
          const bh = this.writer.getPos() - hh;
          if (this.mdat.size = bh, this.mdat.largeSize = bh >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: hh,
              start: bh
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(hh, bh)
          }
          const Bh = jh(this);
          if ("reserve" === this.fastStart) {
            (0, vh.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Bh);
            const hh = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: hh
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Bh);
          if (this.formatOptions.onMoov) {
            const {
              data: hh,
              start: bh
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(hh, bh)
          }
        }
        var bh;
        hh()
      }
    }
    class tB {
      constructor(hh) {
        this.value = hh
      }
    }
    class fB {
      constructor(hh) {
        this.value = hh
      }
    }
    class XB {
      constructor(hh) {
        this.value = hh
      }
    }
    class KB {
      constructor(hh) {
        this.value = hh
      }
    }
    var mB;
    ! function(hh) {
      hh[hh.EBML = 440786851] = "EBML", hh[hh.EBMLVersion = 17030] = "EBMLVersion", hh[hh.EBMLReadVersion = 17143] = "EBMLReadVersion", hh[hh.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", hh[hh.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", hh[hh.DocType = 17026] = "DocType", hh[hh.DocTypeVersion = 17031] = "DocTypeVersion", hh[hh.DocTypeReadVersion = 17029] = "DocTypeReadVersion", hh[hh.Void = 236] = "Void", hh[hh.Segment = 408125543] = "Segment", hh[hh.SeekHead = 290298740] = "SeekHead", hh[hh.Seek = 19899] = "Seek", hh[hh.SeekID = 21419] = "SeekID", hh[hh.SeekPosition = 21420] = "SeekPosition", hh[hh.Duration = 17545] = "Duration", hh[hh.Info = 357149030] = "Info", hh[hh.TimestampScale = 2807729] = "TimestampScale", hh[hh.MuxingApp = 19840] = "MuxingApp", hh[hh.WritingApp = 22337] = "WritingApp", hh[hh.Tracks = 374648427] = "Tracks", hh[hh.TrackEntry = 174] = "TrackEntry", hh[hh.TrackNumber = 215] = "TrackNumber", hh[hh.TrackUID = 29637] = "TrackUID", hh[hh.TrackType = 131] = "TrackType", hh[hh.FlagEnabled = 185] = "FlagEnabled", hh[hh.FlagDefault = 136] = "FlagDefault", hh[hh.FlagForced = 21930] = "FlagForced", hh[hh.FlagOriginal = 21934] = "FlagOriginal", hh[hh.FlagHearingImpaired = 21931] = "FlagHearingImpaired", hh[hh.FlagVisualImpaired = 21932] = "FlagVisualImpaired", hh[hh.FlagCommentary = 21935] = "FlagCommentary", hh[hh.FlagLacing = 156] = "FlagLacing", hh[hh.Name = 21358] = "Name", hh[hh.Language = 2274716] = "Language", hh[hh.LanguageBCP47 = 2274717] = "LanguageBCP47", hh[hh.CodecID = 134] = "CodecID", hh[hh.CodecPrivate = 25506] = "CodecPrivate", hh[hh.CodecDelay = 22186] = "CodecDelay", hh[hh.SeekPreRoll = 22203] = "SeekPreRoll", hh[hh.DefaultDuration = 2352003] = "DefaultDuration", hh[hh.Video = 224] = "Video", hh[hh.PixelWidth = 176] = "PixelWidth", hh[hh.PixelHeight = 186] = "PixelHeight", hh[hh.DisplayWidth = 21680] = "DisplayWidth", hh[hh.DisplayHeight = 21690] = "DisplayHeight", hh[hh.DisplayUnit = 21682] = "DisplayUnit", hh[hh.AlphaMode = 21440] = "AlphaMode", hh[hh.Audio = 225] = "Audio", hh[hh.SamplingFrequency = 181] = "SamplingFrequency", hh[hh.Channels = 159] = "Channels", hh[hh.BitDepth = 25188] = "BitDepth", hh[hh.SimpleBlock = 163] = "SimpleBlock", hh[hh.BlockGroup = 160] = "BlockGroup", hh[hh.Block = 161] = "Block", hh[hh.BlockAdditions = 30113] = "BlockAdditions", hh[hh.BlockMore = 166] = "BlockMore", hh[hh.BlockAdditional = 165] = "BlockAdditional", hh[hh.BlockAddID = 238] = "BlockAddID", hh[hh.BlockDuration = 155] = "BlockDuration", hh[hh.ReferenceBlock = 251] = "ReferenceBlock", hh[hh.Cluster = 524531317] = "Cluster", hh[hh.Timestamp = 231] = "Timestamp", hh[hh.Cues = 475249515] = "Cues", hh[hh.CuePoint = 187] = "CuePoint", hh[hh.CueTime = 179] = "CueTime", hh[hh.CueTrackPositions = 183] = "CueTrackPositions", hh[hh.CueTrack = 247] = "CueTrack", hh[hh.CueClusterPosition = 241] = "CueClusterPosition", hh[hh.Colour = 21936] = "Colour", hh[hh.MatrixCoefficients = 21937] = "MatrixCoefficients", hh[hh.TransferCharacteristics = 21946] = "TransferCharacteristics", hh[hh.Primaries = 21947] = "Primaries", hh[hh.Range = 21945] = "Range", hh[hh.Projection = 30320] = "Projection", hh[hh.ProjectionType = 30321] = "ProjectionType", hh[hh.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", hh[hh.ProjectionPosePitch = 30324] = "ProjectionPosePitch", hh[hh.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", hh[hh.Attachments = 423732329] = "Attachments", hh[hh.AttachedFile = 24999] = "AttachedFile", hh[hh.FileDescription = 18046] = "FileDescription", hh[hh.FileName = 18030] = "FileName", hh[hh.FileMediaType = 18016] = "FileMediaType", hh[hh.FileData = 18012] = "FileData", hh[hh.FileUID = 18094] = "FileUID", hh[hh.Chapters = 272869232] = "Chapters", hh[hh.Tags = 307544935] = "Tags", hh[hh.Tag = 29555] = "Tag", hh[hh.Targets = 25536] = "Targets", hh[hh.TargetTypeValue = 26826] = "TargetTypeValue", hh[hh.TargetType = 25546] = "TargetType", hh[hh.TagTrackUID = 25541] = "TagTrackUID", hh[hh.TagEditionUID = 25545] = "TagEditionUID", hh[hh.TagChapterUID = 25540] = "TagChapterUID", hh[hh.TagAttachmentUID = 25542] = "TagAttachmentUID", hh[hh.SimpleTag = 26568] = "SimpleTag", hh[hh.TagName = 17827] = "TagName", hh[hh.TagLanguage = 17530] = "TagLanguage", hh[hh.TagString = 17543] = "TagString", hh[hh.TagBinary = 17541] = "TagBinary", hh[hh.ContentEncodings = 28032] = "ContentEncodings", hh[hh.ContentEncoding = 25152] = "ContentEncoding", hh[hh.ContentEncodingOrder = 20529] = "ContentEncodingOrder", hh[hh.ContentEncodingScope = 20530] = "ContentEncodingScope", hh[hh.ContentCompression = 20532] = "ContentCompression", hh[hh.ContentCompAlgo = 16980] = "ContentCompAlgo", hh[hh.ContentCompSettings = 16981] = "ContentCompSettings", hh[hh.ContentEncryption = 20533] = "ContentEncryption"
    }(mB || (mB = {}));
    mB.EBML, mB.Segment, mB.SeekHead, mB.Info, mB.Cluster, mB.Tracks, mB.Cues, mB.Attachments, mB.Chapters, mB.Tags;
    const wB = hh => hh < 256 ? 1 : hh < 65536 ? 2 : hh < 1 << 24 ? 3 : hh < 2 ** 32 ? 4 : hh < 2 ** 40 ? 5 : 6,
      lB = hh => hh < 256n ? 1 : hh < 65536n ? 2 : hh < 1n << 24n ? 3 : hh < 1n << 32n ? 4 : hh < 1n << 40n ? 5 : hh < 1n << 48n ? 6 : hh < 1n << 56n ? 7 : 8,
      CB = hh => hh >= -64 && hh < 64 ? 1 : hh >= -8192 && hh < 8192 ? 2 : hh >= -1048576 && hh < 1 << 20 ? 3 : hh >= -(1 << 27) && hh < 1 << 27 ? 4 : hh >= -(2 ** 34) && hh < 2 ** 34 ? 5 : 6;
    class iB {
      constructor(hh) {
        this.writer = hh, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(hh) {
        this.helperView.setUint8(0, hh), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(hh) {
        this.helperView.setFloat32(0, hh, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(hh) {
        this.helperView.setFloat64(0, hh, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wB(hh),
          Bh = 0;
        switch (bh) {
          case 6:
            this.helperView.setUint8(Bh++, hh / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Bh++, hh / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Bh++, hh >> 24);
          case 3:
            this.helperView.setUint8(Bh++, hh >> 16);
          case 2:
            this.helperView.setUint8(Bh++, hh >> 8);
          case 1:
            this.helperView.setUint8(Bh++, hh);
            break;
          default:
            throw new Error("Bad unsigned int size " + bh)
        }
        this.writer.write(this.helper.subarray(0, Bh))
      }
      writeUnsignedBigInt(hh) {
        let bh = 0;
        for (let Bh = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lB(hh)) - 1; Bh >= 0; Bh--) this.helperView.setUint8(bh++, Number(hh >> BigInt(8 * Bh) & 0xffn));
        this.writer.write(this.helper.subarray(0, bh))
      }
      writeSignedInt(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CB(hh);
        hh < 0 && (hh += 2 ** (8 * bh)), this.writeUnsignedInt(hh, bh)
      }
      writeVarInt(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (hh => {
            if (hh < 127) return 1;
            if (hh < 16383) return 2;
            if (hh < 2097151) return 3;
            if (hh < 268435455) return 4;
            if (hh < 2 ** 35 - 1) return 5;
            if (hh < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + hh)
          })(hh),
          Bh = 0;
        switch (bh) {
          case 1:
            this.helperView.setUint8(Bh++, 128 | hh);
            break;
          case 2:
            this.helperView.setUint8(Bh++, 64 | hh >> 8), this.helperView.setUint8(Bh++, hh);
            break;
          case 3:
            this.helperView.setUint8(Bh++, 32 | hh >> 16), this.helperView.setUint8(Bh++, hh >> 8), this.helperView.setUint8(Bh++, hh);
            break;
          case 4:
            this.helperView.setUint8(Bh++, 16 | hh >> 24), this.helperView.setUint8(Bh++, hh >> 16), this.helperView.setUint8(Bh++, hh >> 8), this.helperView.setUint8(Bh++, hh);
            break;
          case 5:
            this.helperView.setUint8(Bh++, 8 | hh / 2 ** 32 & 7), this.helperView.setUint8(Bh++, hh >> 24), this.helperView.setUint8(Bh++, hh >> 16), this.helperView.setUint8(Bh++, hh >> 8), this.helperView.setUint8(Bh++, hh);
            break;
          case 6:
            this.helperView.setUint8(Bh++, 4 | hh / 2 ** 40 & 3), this.helperView.setUint8(Bh++, hh / 2 ** 32 | 0), this.helperView.setUint8(Bh++, hh >> 24), this.helperView.setUint8(Bh++, hh >> 16), this.helperView.setUint8(Bh++, hh >> 8), this.helperView.setUint8(Bh++, hh);
            break;
          default:
            throw new Error("Bad EBML varint size " + bh)
        }
        this.writer.write(this.helper.subarray(0, Bh))
      }
      writeAsciiString(hh) {
        this.writer.write(new Uint8Array(hh.split("").map((hh => hh.charCodeAt(0)))))
      }
      writeEBML(hh) {
        if (null !== hh)
          if (hh instanceof Uint8Array) this.writer.write(hh);
          else if (Array.isArray(hh))
          for (const bh of hh) this.writeEBML(bh);
        else if (this.offsets.set(hh, this.writer.getPos()), this.writeUnsignedInt(hh.id), Array.isArray(hh.data)) {
          const bh = this.writer.getPos(),
            Bh = -1 === hh.size ? 1 : hh.size ?? 4; - 1 === hh.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Bh);
          const xh = this.writer.getPos();
          if (this.dataOffsets.set(hh, xh), this.writeEBML(hh.data), -1 !== hh.size) {
            const hh = this.writer.getPos() - xh,
              Vh = this.writer.getPos();
            this.writer.seek(bh), this.writeVarInt(hh, Bh), this.writer.seek(Vh)
          }
        } else if ("number" === typeof hh.data) {
          const bh = hh.size ?? wB(hh.data);
          this.writeVarInt(bh), this.writeUnsignedInt(hh.data, bh)
        } else if ("bigint" === typeof hh.data) {
          const bh = hh.size ?? lB(hh.data);
          this.writeVarInt(bh), this.writeUnsignedBigInt(hh.data, bh)
        } else if ("string" === typeof hh.data) this.writeVarInt(hh.data.length), this.writeAsciiString(hh.data);
        else if (hh.data instanceof Uint8Array) this.writeVarInt(hh.data.byteLength, hh.size), this.writer.write(hh.data);
        else if (hh.data instanceof tB) this.writeVarInt(4), this.writeFloat32(hh.data.value);
        else if (hh.data instanceof fB) this.writeVarInt(8), this.writeFloat64(hh.data.value);
        else if (hh.data instanceof XB) {
          const bh = hh.size ?? CB(hh.data.value);
          this.writeVarInt(bh), this.writeSignedInt(hh.data.value, bh)
        } else if (hh.data instanceof KB) {
          const bh = vh.Vc.encode(hh.data.value);
          this.writeVarInt(bh.length), this.writer.write(bh)
        } else(0, vh.E)(hh.data)
      }
    }
    const YB = {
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
    const QB = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class LB extends Hh {
      constructor(hh, bh) {
        super(hh), this.trackDatas = [], this.allTracksKnown = (0, vh.lc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = bh
      }
      async start() {
        const hh = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new iB(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const bh of this.output.tracks) bh.isVideoTrack() && bh.metadata.decoderConfig ? this.getVideoTrackData(bh, bh.metadata.primingPacket ?? null, {
          decoderConfig: bh.metadata.decoderConfig
        }) : bh.isAudioTrack() && bh.metadata.decoderConfig && this.getAudioTrackData(bh, bh.metadata.primingPacket ?? null, {
          decoderConfig: bh.metadata.decoderConfig
        });
        hh()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const hh = {
          id: mB.EBML,
          data: [{
            id: mB.EBMLVersion,
            data: 1
          }, {
            id: mB.EBMLReadVersion,
            data: 1
          }, {
            id: mB.EBMLMaxIDLength,
            data: 4
          }, {
            id: mB.EBMLMaxSizeLength,
            data: 8
          }, {
            id: mB.DocType,
            data: this.format instanceof zB ? "webm" : "matroska"
          }, {
            id: mB.DocTypeVersion,
            data: 4
          }, {
            id: mB.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(hh), this.format._options.onEbmlHeader) {
          const {
            data: hh,
            start: bh
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(hh, bh)
        }
      }
      maybeCreateSeekHead(hh) {
        if (this.format._options.appendOnly) return;
        const bh = new Uint8Array([28, 83, 187, 107]),
          Bh = new Uint8Array([21, 73, 169, 102]),
          xh = new Uint8Array([22, 84, 174, 107]),
          Vh = new Uint8Array([25, 65, 164, 105]),
          kh = new Uint8Array([18, 84, 195, 103]),
          Oh = {
            id: mB.SeekHead,
            data: [{
              id: mB.Seek,
              data: [{
                id: mB.SeekID,
                data: Bh
              }, {
                id: mB.SeekPosition,
                size: 5,
                data: hh ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: mB.Seek,
              data: [{
                id: mB.SeekID,
                data: xh
              }, {
                id: mB.SeekPosition,
                size: 5,
                data: hh ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: mB.Seek,
              data: [{
                id: mB.SeekID,
                data: Vh
              }, {
                id: mB.SeekPosition,
                size: 5,
                data: hh ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: mB.Seek,
              data: [{
                id: mB.SeekID,
                data: kh
              }, {
                id: mB.SeekPosition,
                size: 5,
                data: hh ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: mB.Seek,
              data: [{
                id: mB.SeekID,
                data: bh
              }, {
                id: mB.SeekPosition,
                size: 5,
                data: hh ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Oh
      }
      createSegmentInfo() {
        const hh = {
          id: mB.Duration,
          data: new fB(0)
        };
        this.segmentDuration = hh;
        const bh = {
          id: mB.Info,
          data: [{
            id: mB.TimestampScale,
            data: 1e6
          }, {
            id: mB.MuxingApp,
            data: Kh.e
          }, {
            id: mB.WritingApp,
            data: Kh.e
          }, this.format._options.appendOnly ? null : hh]
        };
        this.segmentInfo = bh
      }
      createTracks() {
        const hh = {
          id: mB.Tracks,
          data: []
        };
        this.tracksElement = hh;
        for (const bh of this.trackDatas) {
          let Bh = YB[bh.track.source._codec];
          (0, vh.I)(Bh), "audio" === bh.type && "dts" === bh.track.source._codec && ("dtse" === bh.info.decoderConfig.codec ? Bh = "A_DTS/EXPRESS" : "dtsl" === bh.info.decoderConfig.codec && (Bh = "A_DTS/LOSSLESS"));
          let xh = 0;
          if ("audio" === bh.type && "opus" === bh.track.source._codec) {
            xh = 8e7;
            const hh = bh.info.decoderConfig.description;
            if (hh) {
              const bh = (0, vh.ad)(hh),
                Bh = (0, th.rb)(bh);
              xh = Math.round(Bh.preSkip / Vh.h * 1e9)
            }
          }
          hh.data.push({
            id: mB.TrackEntry,
            data: [{
              id: mB.TrackNumber,
              data: bh.track.id
            }, {
              id: mB.TrackUID,
              data: bh.track.id
            }, {
              id: mB.TrackType,
              data: QB[bh.type]
            }, !1 === bh.track.metadata.disposition?.default ? {
              id: mB.FlagDefault,
              data: 0
            } : null, bh.track.metadata.disposition?.forced ? {
              id: mB.FlagForced,
              data: 1
            } : null, bh.track.metadata.disposition?.hearingImpaired ? {
              id: mB.FlagHearingImpaired,
              data: 1
            } : null, bh.track.metadata.disposition?.visuallyImpaired ? {
              id: mB.FlagVisualImpaired,
              data: 1
            } : null, bh.track.metadata.disposition?.original ? {
              id: mB.FlagOriginal,
              data: 1
            } : null, bh.track.metadata.disposition?.commentary ? {
              id: mB.FlagCommentary,
              data: 1
            } : null, {
              id: mB.FlagLacing,
              data: 0
            }, {
              id: mB.Language,
              data: bh.track.metadata.languageCode ?? vh.v
            }, {
              id: mB.CodecID,
              data: Bh
            }, bh.codecPrivate ? {
              id: mB.CodecPrivate,
              data: (0, vh.ad)(bh.codecPrivate)
            } : null, xh > 0 ? {
              id: mB.SeekPreRoll,
              data: xh
            } : null, void 0 !== bh.track.metadata.name ? {
              id: mB.Name,
              data: new KB(bh.track.metadata.name)
            } : null, "video" === bh.type ? this.videoSpecificTrackInfo(bh) : null, "audio" === bh.type ? this.audioSpecificTrackInfo(bh) : null, "subtitle" === bh.type ? this.subtitleSpecificTrackInfo(bh) : null]
          })
        }
      }
      videoSpecificTrackInfo(hh) {
        const {
          frameRate: bh,
          transformationMatrix: Bh
        } = hh.track.metadata, xh = [bh ? {
          id: mB.DefaultDuration,
          data: 1e9 / bh
        } : null];
        let Vh, kh, Oh;
        if (Bh) {
          Vh = (0, vh.fb)(Bh);
          const hh = (0, vh.$b)((0, vh.wc)(-Vh), Bh);
          kh = Math.sign(hh[0]), Oh = Math.sign(hh[4]), -1 === Oh && (Oh = 1, kh = -kh, Vh = (0, vh.dc)(Vh + 180))
        } else Vh = hh.track.metadata.rotation ?? 0, kh = hh.track.metadata.flip ? -1 : 1, Oh = 1;
        const Zh = Vh ? (0, vh.dc)(-1 === kh ? Vh : -Vh) : 0,
          Rh = Math.round(Math.acos(kh) * vh.m),
          nh = Math.round(Math.acos(Oh) * vh.m),
          oh = !!hh.info.aspectRatio && hh.info.aspectRatio.num * hh.info.height !== hh.info.aspectRatio.den * hh.info.width,
          Wh = hh.info.decoderConfig.colorSpace,
          Th = {
            id: mB.Video,
            data: [{
              id: mB.PixelWidth,
              data: hh.info.width
            }, {
              id: mB.PixelHeight,
              data: hh.info.height
            }, oh ? {
              id: mB.DisplayWidth,
              data: hh.info.aspectRatio.num
            } : null, oh ? {
              id: mB.DisplayHeight,
              data: hh.info.aspectRatio.den
            } : null, oh ? {
              id: mB.DisplayUnit,
              data: 3
            } : null, hh.info.alphaMode ? {
              id: mB.AlphaMode,
              data: 1
            } : null, (0, vh.bb)(Wh) ? null : {
              id: mB.Colour,
              data: [{
                id: mB.MatrixCoefficients,
                data: null != Wh?.matrix ? vh.k[Wh.matrix] : 2
              }, {
                id: mB.TransferCharacteristics,
                data: null != Wh?.transfer ? vh.s[Wh.transfer] : 2
              }, {
                id: mB.Primaries,
                data: null != Wh?.primaries ? vh.d[Wh.primaries] : 2
              }, {
                id: mB.Range,
                data: null != Wh?.fullRange ? Wh.fullRange ? 2 : 1 : 0
              }]
            }, Zh || Rh || nh ? {
              id: mB.Projection,
              data: [{
                id: mB.ProjectionType,
                data: 0
              }, Rh ? {
                id: mB.ProjectionPoseYaw,
                data: new tB(Rh)
              } : null, nh ? {
                id: mB.ProjectionPosePitch,
                data: new tB(nh)
              } : null, Zh ? {
                id: mB.ProjectionPoseRoll,
                data: new tB((Zh + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return xh.push(Th), xh
      }
      audioSpecificTrackInfo(hh) {
        const bh = Vh.i.includes(hh.track.source._codec) ? (0, Vh.S)(hh.track.source._codec) : null;
        return [{
          id: mB.Audio,
          data: [{
            id: mB.SamplingFrequency,
            data: new tB(hh.info.sampleRate)
          }, {
            id: mB.Channels,
            data: hh.info.numberOfChannels
          }, bh ? {
            id: mB.BitDepth,
            data: 8 * bh.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(hh) {
        return []
      }
      maybeCreateTags() {
        const hh = [],
          bh = (bh, Bh) => {
            hh.push({
              id: mB.SimpleTag,
              data: [{
                id: mB.TagName,
                data: new KB(bh)
              }, "string" === typeof Bh ? {
                id: mB.TagString,
                data: new KB(Bh)
              } : {
                id: mB.TagBinary,
                data: Bh
              }]
            })
          },
          Bh = this.output._metadataTags,
          xh = new Set;
        for (const {
            key: Vh,
            value: kh
          }
          of(0, vh.Tb)(Bh)) switch (Vh) {
          case "title":
            bh("TITLE", kh), xh.add("TITLE");
            break;
          case "description":
            bh("DESCRIPTION", kh), xh.add("DESCRIPTION");
            break;
          case "artist":
            bh("ARTIST", kh), xh.add("ARTIST");
            break;
          case "album":
            bh("ALBUM", kh), xh.add("ALBUM");
            break;
          case "albumArtist":
            bh("ALBUM_ARTIST", kh), xh.add("ALBUM_ARTIST");
            break;
          case "genre":
            bh("GENRE", kh), xh.add("GENRE");
            break;
          case "beatsPerMinute":
            bh("BPM", kh.toString()), xh.add("BPM");
            break;
          case "comment":
            bh("COMMENT", kh), xh.add("COMMENT");
            break;
          case "lyrics":
            bh("LYRICS", kh), xh.add("LYRICS");
            break;
          case "date":
            bh("DATE", kh.toISOString().slice(0, 10)), xh.add("DATE");
            break;
          case "trackNumber":
            bh("PART_NUMBER", void 0 !== Bh.tracksTotal ? `${kh}/${Bh.tracksTotal}` : kh.toString()), xh.add("PART_NUMBER");
            break;
          case "discNumber":
            bh("DISC", void 0 !== Bh.discsTotal ? `${kh}/${Bh.discsTotal}` : kh.toString()), xh.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, vh.E)(Vh)
        }
        if (Bh.raw)
          for (const Vh in Bh.raw) {
            const hh = Bh.raw[Vh];
            null == hh || xh.has(Vh) || ("string" === typeof hh || hh instanceof Uint8Array) && bh(Vh, hh)
          }
        0 !== hh.length && (this.tagsElement = {
          id: mB.Tags,
          data: [{
            id: mB.Tag,
            data: [{
              id: mB.Targets,
              data: [{
                id: mB.TargetTypeValue,
                data: 50
              }, {
                id: mB.TargetType,
                data: "MOVIE"
              }]
            }, ...hh]
          }]
        })
      }
      maybeCreateAttachments() {
        const hh = this.output._metadataTags,
          bh = [],
          Bh = new Set,
          xh = hh.images ?? [];
        for (const Vh of xh) {
          let hh, xh = Vh.name;
          if (void 0 === xh) {
            xh = ("coverFront" === Vh.kind ? "cover" : "coverBack" === Vh.kind ? "back" : "image") + ((0, vh.ob)(Vh.mimeType) ?? "")
          }
          for (;;) {
            hh = 0n;
            for (let bh = 0; bh < 8; bh++) hh <<= 8n, hh |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== hh && !Bh.has(hh)) break
          }
          Bh.add(hh), bh.push({
            id: mB.AttachedFile,
            data: [void 0 !== Vh.description ? {
              id: mB.FileDescription,
              data: new KB(Vh.description)
            } : null, {
              id: mB.FileName,
              data: new KB(xh)
            }, {
              id: mB.FileMediaType,
              data: Vh.mimeType
            }, {
              id: mB.FileData,
              data: Vh.data
            }, {
              id: mB.FileUID,
              data: hh
            }]
          })
        }
        for (const [Vh, kh] of Object.entries(hh.raw ?? {})) {
          if (!(kh instanceof Th.b)) continue;
          /^\d+$/.test(Vh) && (xh.find((hh => hh.mimeType === kh.mimeType && (0, vh.cd)(hh.data, kh.data))) || bh.push({
            id: mB.AttachedFile,
            data: [void 0 !== kh.description ? {
              id: mB.FileDescription,
              data: new KB(kh.description)
            } : null, {
              id: mB.FileName,
              data: new KB(kh.name ?? "")
            }, {
              id: mB.FileMediaType,
              data: kh.mimeType ?? ""
            }, {
              id: mB.FileData,
              data: kh.data
            }, {
              id: mB.FileUID,
              data: BigInt(Vh)
            }]
          }))
        }
        0 !== bh.length && (this.attachmentsElement = {
          id: mB.Attachments,
          data: bh
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const hh = {
          id: mB.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = hh, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(hh), this.format._options.onSegmentHeader) {
          const {
            data: hh,
            start: bh
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(hh, bh)
        }
      }
      createCues() {
        this.cues = {
          id: mB.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, vh.I)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const hh of this.output.tracks)
          if (!hh.source._closed && !this.trackDatas.some((bh => bh.track === hh))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const hh = this.trackDatas.map((hh => {
          if ("video" === hh.type) return hh.info.decoderConfig.codec;
          if ("audio" === hh.type) return hh.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [hh.track.source._codec]
        }));
        return (hh => {
          let bh = (hh.hasVideo ? "video/" : hh.hasAudio ? "audio/" : "application/") + (hh.isWebM ? "webm" : "x-matroska");
          hh.codecStrings.length > 0 && (bh += `; codecs="${[...new Set(hh.codecStrings.filter(Boolean))].join(", ")}"`);
          return bh
        })({
          isWebM: this.format instanceof zB,
          hasVideo: this.trackDatas.some((hh => "video" === hh.type)),
          hasAudio: this.trackDatas.some((hh => "audio" === hh.type)),
          codecStrings: hh
        })
      }
      getVideoTrackData(hh, bh, Bh) {
        const xh = this.trackDatas.find((bh => bh.track === hh));
        if (xh) return xh;
        (0, Vh._)(Bh, hh.source._codec), (0, vh.I)(Bh), (0, vh.I)(Bh.decoderConfig), (0, vh.I)(void 0 !== Bh.decoderConfig.codedWidth), (0, vh.I)(void 0 !== Bh.decoderConfig.codedHeight);
        const kh = Bh.decoderConfig.displayAspectWidth,
          Oh = Bh.decoderConfig.displayAspectHeight,
          Zh = void 0 === kh || void 0 === Oh ? null : (0, vh.Sc)({
            num: kh,
            den: Oh
          }),
          Rh = {
            track: hh,
            type: "video",
            info: {
              width: Bh.decoderConfig.codedWidth,
              height: Bh.decoderConfig.codedHeight,
              aspectRatio: Zh,
              decoderConfig: Bh.decoderConfig,
              alphaMode: hh.metadata.canBeTransparent || (bh ? !!bh.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Bh.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === hh.source._codec ? Rh.codecPrivate = new Uint8Array((0, Vh.G)(Rh.info.decoderConfig.codec)) : "av1" === hh.source._codec ? Rh.codecPrivate = new Uint8Array((0, Vh.D)(Rh.info.decoderConfig.codec)) : "prores" === hh.source._codec && (Rh.codecPrivate = vh.Vc.encode(Bh.decoderConfig.codec)), this.trackDatas.push(Rh), this.trackDatas.sort(((hh, bh) => hh.track.id - bh.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Rh
      }
      getAudioTrackData(hh, bh, Bh) {
        const kh = this.trackDatas.find((bh => bh.track === hh));
        if (kh) return kh;
        (0, Vh.W)(Bh, hh.source._codec), (0, vh.I)(Bh), (0, vh.I)(Bh.decoderConfig);
        const Oh = {
          ...Bh.decoderConfig
        };
        let Rh = !1;
        if ("aac" === hh.source._codec && !Oh.description) {
          if (!bh) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const hh = RB(Zh.tempFromBytes(bh.data));
          if (!hh) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Bh = xh.f[hh.samplingFrequencyIndex],
            Vh = xh.c[hh.channelConfiguration];
          if (void 0 === Bh || void 0 === Vh) throw new Error("Invalid ADTS frame header.");
          Oh.description = (0, xh.j)({
            objectType: hh.objectType,
            outputSampleRate: Bh,
            outputNumberOfChannels: Vh
          }), Rh = !0
        }
        const nh = {
          track: hh,
          type: "audio",
          info: {
            numberOfChannels: Bh.decoderConfig.numberOfChannels,
            sampleRate: Bh.decoderConfig.sampleRate,
            decoderConfig: Oh,
            requiresAdtsStripping: Rh
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Oh.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(nh), this.trackDatas.sort(((hh, bh) => hh.track.id - bh.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), nh
      }
      getSubtitleTrackData(hh, bh) {
        const Bh = this.trackDatas.find((bh => bh.track === hh));
        if (Bh) return Bh;
        (0, Vh.Z)(bh), (0, vh.I)(bh), (0, vh.I)(bh.config);
        const xh = {
          track: hh,
          type: "subtitle",
          info: {
            config: bh.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: vh.Vc.encode(bh.config.description),
          closed: !1
        };
        return this.trackDatas.push(xh), this.trackDatas.sort(((hh, bh) => hh.track.id - bh.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), xh
      }
      async addEncodedVideoPacket(hh, bh, Bh) {
        const xh = await this.mutex.acquire();
        try {
          const xh = this.getVideoTrackData(hh, bh, Bh);
          xh.info.alphaMode ??= !!bh.sideData.alpha;
          let Vh = bh.data;
          if ("prores" === hh.source._codec) {
            if (Vh.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Vh = Vh.subarray(8)
          }
          const kh = "key" === bh.type;
          this.validateTimestamp(xh.track, bh.timestamp, kh);
          let Oh = bh.timestamp,
            Zh = bh.duration;
          void 0 !== hh.metadata.frameRate && (Oh = (0, vh.yc)(Oh, hh.metadata.frameRate), Zh = (0, vh.yc)(Zh, hh.metadata.frameRate));
          const Rh = xh.info.alphaMode ? bh.sideData.alpha ?? null : null,
            nh = this.createInternalChunk(Vh, Oh, Zh, bh.type, Rh);
          "vp9" === hh.source._codec && this.fixVP9ColorSpace(xh, nh), xh.chunkQueue.push(nh), await this.interleaveChunks()
        } finally {
          xh()
        }
      }
      async addEncodedAudioPacket(hh, bh, Bh) {
        const xh = await this.mutex.acquire();
        try {
          const xh = this.getAudioTrackData(hh, bh, Bh);
          let Vh = bh.data;
          if (xh.info.requiresAdtsStripping) {
            const hh = RB(Zh.tempFromBytes(Vh));
            if (!hh) throw new Error("Expected ADTS frame, didn't get one.");
            const bh = null === hh.crcCheck ? 7 : 9;
            Vh = Vh.subarray(bh)
          }
          const kh = "key" === bh.type;
          this.validateTimestamp(xh.track, bh.timestamp, kh);
          const Oh = this.createInternalChunk(Vh, bh.timestamp, bh.duration, bh.type);
          xh.chunkQueue.push(Oh), await this.interleaveChunks()
        } finally {
          xh()
        }
      }
      async addSubtitleCue(hh, bh, Bh) {
        const xh = await this.mutex.acquire();
        try {
          const xh = this.getSubtitleTrackData(hh, Bh);
          this.validateTimestamp(xh.track, bh.timestamp, !0);
          let Vh = bh.text;
          const kh = Math.round(1e3 * bh.timestamp);
          Xh.j.lastIndex = 0, Vh = Vh.replace(Xh.j, (hh => {
            const bh = (0, Xh.n)(hh.slice(1, -1)) - kh;
            return `<${(0,Xh.g)(bh)}>`
          }));
          const Oh = vh.Vc.encode(Vh),
            Zh = `${bh.settings??""}\n${bh.identifier??""}\n${bh.notes??""}`,
            Rh = this.createInternalChunk(Oh, bh.timestamp, bh.duration, "key", Zh.trim() ? vh.Vc.encode(Zh) : null);
          xh.chunkQueue.push(Rh), await this.interleaveChunks()
        } finally {
          xh()
        }
      }
      async interleaveChunks() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (hh || this.allTracksAreKnown()) {
          hh: for (;;) {
            let bh = null,
              Bh = 1 / 0;
            for (const Vh of this.trackDatas) {
              if (!hh && 0 === Vh.chunkQueue.length && !Vh.closed) break hh;
              Vh.chunkQueue.length > 0 && Vh.chunkQueue[0].timestamp < Bh && (bh = Vh, Bh = Vh.chunkQueue[0].timestamp)
            }
            if (!bh) break;
            const xh = bh.chunkQueue.shift();
            this.writeBlock(bh, xh)
          }
          hh || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(hh, bh) {
        if ("key" !== bh.type) return;
        if (!hh.info.decoderConfig.colorSpace || !hh.info.decoderConfig.colorSpace.matrix) return;
        const Bh = new fh.b(bh.data);
        Bh.skipBits(2);
        const xh = Bh.readBits(1),
          Vh = (Bh.readBits(1) << 1) + xh;
        3 === Vh && Bh.skipBits(1);
        if (Bh.readBits(1)) return;
        if (0 !== Bh.readBits(1)) return;
        Bh.skipBits(2);
        if (4817730 !== Bh.readBits(24)) return;
        Vh >= 2 && Bh.skipBits(1);
        const kh = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [hh.info.decoderConfig.colorSpace.matrix];
        (0, vh.ld)(bh.data, Bh.pos, Bh.pos + 3, kh)
      }
      createInternalChunk(hh, bh, Bh, xh) {
        return {
          data: hh,
          type: xh,
          timestamp: bh,
          duration: Bh,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(hh, bh) {
        this.segment || this.createSegment();
        const Bh = Math.round(1e3 * bh.timestamp),
          xh = this.trackDatas.every((Bh => {
            if (hh === Bh) return "key" === bh.type;
            const xh = Bh.chunkQueue[0];
            return xh ? "key" === xh.type : Bh.closed
          }));
        let Vh = !1;
        if (this.currentCluster) {
          (0, vh.I)(null !== this.currentClusterStartMsTimestamp), (0, vh.I)(null !== this.currentClusterMaxMsTimestamp);
          const hh = Bh - this.currentClusterStartMsTimestamp;
          Vh = xh && Bh > this.currentClusterMaxMsTimestamp && hh >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || hh > 32767
        } else Vh = !0;
        Vh && this.createNewCluster(Bh);
        const kh = Bh - this.currentClusterStartMsTimestamp;
        if (kh < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const hh = this.format instanceof zB ? "WebM" : "Matroska";
            Oh.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${hh}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Zh = new Uint8Array(4),
          Rh = new DataView(Zh.buffer);
        Rh.setUint8(0, 128 | hh.track.id), Rh.setInt16(1, kh, !1);
        const nh = Math.round(1e3 * bh.duration);
        if (!!bh.additions || "subtitle" === hh.type) {
          const xh = {
            id: mB.BlockGroup,
            data: [{
              id: mB.Block,
              data: [Zh, bh.data]
            }, "delta" === bh.type ? {
              id: mB.ReferenceBlock,
              data: new XB(hh.lastWrittenMsTimestamp - Bh)
            } : null, bh.additions ? {
              id: mB.BlockAdditions,
              data: [{
                id: mB.BlockMore,
                data: [{
                  id: mB.BlockAddID,
                  data: 1
                }, {
                  id: mB.BlockAdditional,
                  data: bh.additions
                }]
              }]
            } : null, nh > 0 ? {
              id: mB.BlockDuration,
              data: nh
            } : null]
          };
          this.ebmlWriter.writeEBML(xh)
        } else {
          Rh.setUint8(3, Number("key" === bh.type) << 7);
          const hh = {
            id: mB.SimpleBlock,
            data: [Zh, bh.data]
          };
          this.ebmlWriter.writeEBML(hh)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Bh), this.endTimestamp = Math.max(this.endTimestamp, Bh + nh), hh.lastWrittenMsTimestamp = Bh, this.trackDatasInCurrentCluster.has(hh) || this.trackDatasInCurrentCluster.set(hh, {
          firstMsTimestamp: Bh
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Bh)
      }
      createNewCluster(hh) {
        hh = Math.max(0, hh), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: mB.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: mB.Timestamp,
            data: hh
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = hh, this.currentClusterMaxMsTimestamp = hh, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, vh.I)(this.currentCluster), !this.format._options.appendOnly) {
          const hh = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            bh = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(hh, 5), this.writer.seek(bh)
        }
        if (this.format._options.onCluster) {
          (0, vh.I)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: hh,
            start: bh
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(hh, bh, this.currentClusterStartMsTimestamp / 1e3)
        }
        const hh = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          bh = new Map;
        for (const [xh, {
            firstMsTimestamp: Vh
          }] of this.trackDatasInCurrentCluster) bh.has(Vh) || bh.set(Vh, []), bh.get(Vh).push(xh);
        const Bh = [...bh.entries()].sort(((hh, bh) => hh[0] - bh[0]));
        for (const [xh, Vh] of Bh)(0, vh.I)(this.cues), this.cues.data.push({
          id: mB.CuePoint,
          data: [{
            id: mB.CueTime,
            data: Math.max(0, xh)
          }, ...Vh.map((bh => ({
            id: mB.CueTrackPositions,
            data: [{
              id: mB.CueTrack,
              data: bh.track.id
            }, {
              id: mB.CueClusterPosition,
              data: hh
            }]
          })))]
        })
      }
      async onTrackClose(hh) {
        const bh = await this.mutex.acquire(),
          Bh = this.trackDatas.find((bh => bh.track === hh));
        Bh && (Bh.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), bh()
      }
      async finalize() {
        const hh = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const bh of this.trackDatas) bh.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, vh.I)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const hh = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(hh, 6);
          const bh = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new fB(bh), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, vh.I)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        hh()
      }
    }
    const pB = new Uint32Array(256);
    for (let cB = 0; cB < 256; cB++) {
      let hh = cB << 24;
      for (let bh = 0; bh < 8; bh++) hh = 2147483648 & hh ? hh << 1 ^ 79764919 : hh << 1;
      pB[cB] = hh >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const dB = new Uint32Array(256);
    for (let cB = 0; cB < 256; cB++) {
      let hh = cB << 24;
      for (let bh = 0; bh < 8; bh++) hh = 2147483648 & hh ? hh << 1 ^ 79764919 : hh << 1;
      dB[cB] = hh >>> 0 & 4294967295
    }
    const IB = hh => {
        let bh = 4294967295;
        for (let Bh = 0; Bh < hh.length; Bh++) {
          const xh = hh[Bh];
          bh = (bh << 8 ^ dB[bh >>> 24 ^ xh]) >>> 0
        }
        return bh
      },
      JB = new Uint8Array(16);
    {
      const hh = (0, vh.Yc)(JB);
      JB[0] = 0, hh.setUint16(1, 45069, !1), hh.setUint16(3, 1, !1), JB[5] = 193, JB[6] = 0, JB[7] = 0, hh.setUint16(8, 1, !1), hh.setUint16(10, 61440, !1), hh.setUint32(12, IB(JB.subarray(0, 12)), !1)
    }
    var SB;
    Bh(43396);
    ! function(hh) {
      hh[hh.PCM = 1] = "PCM", hh[hh.IEEE_FLOAT = 3] = "IEEE_FLOAT", hh[hh.ALAW = 6] = "ALAW", hh[hh.MULAW = 7] = "MULAW", hh[hh.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(SB || (SB = {}));
    Bh(43398), Bh(43409), Bh(43323);
    class aB {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((hh => Vh.p.includes(hh)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((hh => Vh.d.includes(hh)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((hh => Vh.m.includes(hh)))
      }
      _codecUnsupportedHint(hh) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class NB extends aB {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!hh || "object" !== typeof hh) throw new TypeError("options must be an object.");
        if (void 0 !== hh.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(hh.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== hh.minimumFragmentDuration && (!(0, vh.Hb)(hh.minimumFragmentDuration) || hh.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== hh.onFtyp && "function" !== typeof hh.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== hh.onMoov && "function" !== typeof hh.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== hh.onMdat && "function" !== typeof hh.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== hh.onMoof && "function" !== typeof hh.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== hh.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(hh.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = hh
      }
      getSupportedTrackCounts() {
        const hh = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: hh
          },
          audio: {
            min: 0,
            max: hh
          },
          subtitle: {
            min: 0,
            max: hh
          },
          total: {
            min: 0,
            max: hh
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
      _createMuxer(hh) {
        return new HB(hh, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class gB extends NB {
      constructor(hh) {
        super(hh)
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
        return [...Vh.p, ...Vh.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Vh.m]
      }
      _codecUnsupportedHint(hh) {
        return (new sB).getSupportedCodecs().includes(hh) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class FB extends NB {
      constructor(hh) {
        super(hh)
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
        return [...Vh.p, ...Vh.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Vh.m]
      }
    }
    class sB extends NB {
      constructor(hh) {
        super(hh)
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
        return [...Vh.p, ...Vh.d]
      }
      _codecUnsupportedHint(hh) {
        return (new gB).getSupportedCodecs().includes(hh) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class qB extends aB {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!hh || "object" !== typeof hh) throw new TypeError("options must be an object.");
        if (void 0 !== hh.appendOnly && "boolean" !== typeof hh.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== hh.minimumClusterDuration && (!(0, vh.Hb)(hh.minimumClusterDuration) || hh.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== hh.onEbmlHeader && "function" !== typeof hh.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== hh.onSegmentHeader && "function" !== typeof hh.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== hh.onCluster && "function" !== typeof hh.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = hh
      }
      _createMuxer(hh) {
        return new LB(hh, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const hh = 127;
        return {
          video: {
            min: 0,
            max: hh
          },
          audio: {
            min: 0,
            max: hh
          },
          subtitle: {
            min: 0,
            max: hh
          },
          total: {
            min: 0,
            max: hh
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
        return [...Vh.p, ...Vh.g, ...Vh.i.filter((hh => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(hh))), ...Vh.m]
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
    class zB extends qB {
      constructor(hh) {
        super(hh)
      }
      getSupportedCodecs() {
        return [...Vh.p.filter((hh => ["vp8", "vp9", "av1"].includes(hh))), ...Vh.d.filter((hh => ["opus", "vorbis"].includes(hh))), ...Vh.m]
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
      _codecUnsupportedHint(hh) {
        return (new qB).getSupportedCodecs().includes(hh) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43323: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => mh
    });
    var xh = Bh(43326),
      Vh = Bh(43328),
      kh = Bh(43336),
      Oh = Bh(43409),
      vh = Bh(43386),
      Zh = Bh(43383),
      Rh = Bh(43374),
      nh = Bh(43396),
      oh = Bh(43360);
    const Wh = ["video", "audio", "subtitle"];
    class Th {
      constructor(hh, bh, Bh, xh, Vh) {
        this.id = hh, this.output = bh, this.type = Bh, this.source = xh, this.metadata = Vh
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
      canBePairedWith(hh) {
        if (!(hh instanceof Th)) throw new TypeError("other must be an OutputTrack.");
        if (this === hh) return !1;
        const bh = (0, xh.Wc)(this.metadata.group),
          Bh = (0, xh.Wc)(hh.metadata.group);
        for (const xh of bh) {
          if (this.type !== hh.type && Bh.some((hh => xh === hh))) return !0;
          if (Bh.some((hh => xh._pairedGroups.has(hh)))) return !0
        }
        return !1
      }
    }
    class Hh extends Th {
      constructor(hh, bh, Bh, xh) {
        super(hh, bh, "video", Bh, xh)
      }
    }
    class th extends Th {
      constructor(hh, bh, Bh, xh) {
        super(hh, bh, "audio", Bh, xh)
      }
    }
    class fh extends Th {
      constructor(hh, bh, Bh, xh) {
        super(hh, bh, "subtitle", Bh, xh)
      }
    }
    class Xh {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(hh) {
        if (!(hh instanceof Xh)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === hh) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(hh), hh._pairedGroups.add(this)
      }
    }
    const Kh = hh => {
      if (!hh || "object" !== typeof hh) throw new TypeError("metadata must be an object.");
      if (void 0 !== hh.languageCode && !(0, xh.zb)(hh.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== hh.name && "string" !== typeof hh.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== hh.disposition && (0, Vh.l)(hh.disposition), void 0 !== hh.maximumPacketCount && (!Number.isInteger(hh.maximumPacketCount) || hh.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== hh.bitrate && (!Number.isFinite(hh.bitrate) || hh.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== hh.averageBitrate && (!Number.isFinite(hh.averageBitrate) || hh.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== hh.group && !(hh.group instanceof Xh) && (!Array.isArray(hh.group) || hh.group.some((hh => !(hh instanceof Xh))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class mh extends xh.g {
      get target() {
        const hh = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(hh);
        const bh = this._getRootTarget();
        if ((0, xh.Jb)(bh)) throw new TypeError(hh);
        return bh
      }
      constructor(hh) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Xh, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new xh.c, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !hh || "object" !== typeof hh) throw new TypeError("options must be an object.");
        if (!(hh.format instanceof kh.h)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(hh.target instanceof vh.g || hh.target instanceof vh.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (hh.target instanceof vh.g && this._rememberTarget(hh.target), void 0 !== hh.initTarget && !(hh.initTarget instanceof vh.g) && "function" !== typeof hh.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== hh.onFinalize && "function" !== typeof hh.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = hh.format, this._target = hh.target, this._onFinalize = hh.onFinalize ?? null, this._initTarget = hh.initTarget ?? null, this._initTarget instanceof vh.g && this._rememberTarget(this._initTarget), this._muxer = hh.format._createMuxer(this)
      }
      _getTargetValidated(hh) {
        (0, xh.I)(this._target instanceof vh.f);
        const bh = this._target.getTarget(hh),
          Bh = hh => {
            if (!(hh instanceof vh.g)) throw new TypeError("getTarget must return a Target.");
            return hh
          };
        return (0, xh.Jb)(bh) ? bh.then(Bh) : Bh(bh)
      }
      async _getTarget(hh) {
        (0, xh.I)(this._target instanceof vh.f);
        const bh = await this._getTargetValidated(hh);
        return this._emit("target", {
          target: bh,
          request: hh,
          isRoot: hh.isRoot
        }), "canceled" === this.state ? await bh._close() : this._rememberTarget(bh), bh
      }
      _rememberTarget(hh) {
        this._unfinalizedTargets.add(hh), hh.on("finalized", (() => this._unfinalizedTargets.delete(hh)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, xh.I)(null !== this._initTarget), this._initTarget instanceof vh.g) return this._initTarget;
        const hh = await this._initTarget();
        return "canceled" === this.state ? await hh._close() : this._rememberTarget(hh), hh
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof vh.g) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const hh = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          bh = this._getTargetValidated(hh),
          Bh = bh => ("canceled" === this.state ? bh._close() : this._rememberTarget(bh), this._emit("target", {
            target: bh,
            request: hh,
            isRoot: !0
          }), this._rootTarget = bh, bh);
        return (0, xh.Jb)(bh) ? this._rootTargetPromise = bh.then(Bh) : Bh(bh)
      }
      _getRootWriter(hh) {
        return this._rootWriterPromise ??= (async () => {
          const bh = await this._getRootTarget(),
            Bh = new Zh.e(bh, "boolean" === typeof hh ? hh : hh(bh));
          return Bh.start(), Bh
        })()
      }
      addVideoTrack(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(hh instanceof Oh.j)) throw new TypeError("source must be a VideoSource.");
        if (Kh(bh), void 0 !== bh.rotation && ![0, 90, 180, 270].includes(bh.rotation)) throw new TypeError(`Invalid video rotation: ${bh.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== bh.flip && "boolean" !== typeof bh.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== bh.transformationMatrix && (!Array.isArray(bh.transformationMatrix) || 9 !== bh.transformationMatrix.length || !bh.transformationMatrix.every((hh => Number.isFinite(hh))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== bh.frameRate && (!Number.isFinite(bh.frameRate) || bh.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${bh.frameRate}. Must be a positive number.`);
        if (void 0 !== bh.hasOnlyKeyPackets && "boolean" !== typeof bh.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== bh.canBeTransparent && "boolean" !== typeof bh.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== bh.decoderConfig && (0, oh._)({
            decoderConfig: bh.decoderConfig
          }, hh._codec), void 0 !== bh.primingPacket) {
          if (!(bh.primingPacket instanceof nh.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === bh.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Bh = {
          ...bh
        };
        return Bh.group ??= this.defaultTrackGroup, this._addTrack(new Hh(this.tracks.length + 1, this, hh, Bh))
      }
      addAudioTrack(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(hh instanceof Oh.b)) throw new TypeError("source must be an AudioSource.");
        if (Kh(bh), void 0 !== bh.decoderConfig && (0, oh.W)({
            decoderConfig: bh.decoderConfig
          }, hh._codec), void 0 !== bh.primingPacket) {
          if (!(bh.primingPacket instanceof nh.e)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === bh.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Bh = {
          ...bh
        };
        return Bh.group ??= this.defaultTrackGroup, this._addTrack(new th(this.tracks.length + 1, this, hh, Bh))
      }
      addSubtitleTrack(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(hh instanceof Oh.i)) throw new TypeError("source must be a SubtitleSource.");
        Kh(bh);
        const Bh = {
          ...bh
        };
        return Bh.group ??= this.defaultTrackGroup, this._addTrack(new fh(this.tracks.length + 1, this, hh, Bh))
      }
      setMetadataTags(hh) {
        if ((0, Vh.k)(hh), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = hh
      }
      _addTrack(hh) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (hh.source._connectedTrack) throw new Error("Source is already used for a track.");
        const bh = this.format.getSupportedTrackCounts(),
          Bh = this.tracks.reduce(((bh, Bh) => bh + (Bh.type === hh.type ? 1 : 0)), 0),
          xh = bh[hh.type].max;
        if (Bh === xh) throw new Error(0 === xh ? `${this.format._name} does not support ${hh.type} tracks.` : `${this.format._name} does not support more than ${xh} ${hh.type} track` + (1 === xh ? "" : "s") + ".");
        const Vh = bh.total.max;
        if (this.tracks.length === Vh) throw new Error(`${this.format._name} does not support more than ${Vh} tracks` + (1 === Vh ? "" : "s") + " in total.");
        if (hh.isVideoTrack()) {
          const bh = this.format.getSupportedVideoCodecs();
          if (0 === bh.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(hh.source._codec));
          if (!bh.includes(hh.source._codec)) throw new Error(`Codec '${hh.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${bh.map((hh=>`'${hh}'`)).join(", ")}.` + this.format._codecUnsupportedHint(hh.source._codec))
        } else if (hh.isAudioTrack()) {
          const bh = this.format.getSupportedAudioCodecs();
          if (0 === bh.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(hh.source._codec));
          if (!bh.includes(hh.source._codec)) throw new Error(`Codec '${hh.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${bh.map((hh=>`'${hh}'`)).join(", ")}.` + this.format._codecUnsupportedHint(hh.source._codec))
        } else if (hh.isSubtitleTrack()) {
          const bh = this.format.getSupportedSubtitleCodecs();
          if (0 === bh.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(hh.source._codec));
          if (!bh.includes(hh.source._codec)) throw new Error(`Codec '${hh.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${bh.map((hh=>`'${hh}'`)).join(", ")}.` + this.format._codecUnsupportedHint(hh.source._codec))
        }
        return this.tracks.push(hh), hh.source._connectedTrack = hh, hh
      }
      hasEnoughTracks() {
        const hh = this.format.getSupportedTrackCounts();
        for (const Bh of Wh) {
          if (this.tracks.reduce(((hh, bh) => hh + (bh.type === Bh ? 1 : 0)), 0) < hh[Bh].min) return !1
        }
        const bh = hh.total.min;
        return !(this.tracks.length < bh)
      }
      async start() {
        const hh = this.format.getSupportedTrackCounts();
        for (const Bh of Wh) {
          const bh = this.tracks.reduce(((hh, bh) => hh + (bh.type === Bh ? 1 : 0)), 0),
            xh = hh[Bh].min;
          if (bh < xh) throw new Error(xh === hh[Bh].max ? `${this.format._name} requires exactly ${xh} ${Bh} track${1===xh?"":"s"}.` : `${this.format._name} requires at least ${xh} ${Bh} track${1===xh?"":"s"}.`)
        }
        const bh = hh.total.min;
        if (this.tracks.length < bh) throw new Error(bh === hh.total.max ? `${this.format._name} requires exactly ${bh} track` + (1 === bh ? "" : "s") + "." : `${this.format._name} requires at least ${bh} track` + (1 === bh ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Rh.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const hh = this._mutex.acquire();
          try {
            await this._muxer.start();
            const hh = this.tracks.map((hh => hh.source._start()));
            await Promise.all(hh)
          } finally {
            (await hh)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const hh = await this._mutex.acquire();
          try {
            const hh = this.tracks.map((hh => hh.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(hh), await Promise.all([...this._unfinalizedTargets].map((hh => hh._close()))), this._unfinalizedTargets.clear()
          } finally {
            hh()
          }
        })() : void("finalized" === this.state && Rh.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Rh.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const hh = await this._mutex.acquire();
          try {
            const hh = this.tracks.map((hh => hh.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(hh), await this._muxer.finalize(), this._rootWriterPromise) {
              const hh = await this._rootWriterPromise;
              hh.finalized || (await hh.flush(), await hh.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (bh) {
            throw this.state = "canceled", bh
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((hh => hh._close().catch((() => {}))))), this._unfinalizedTargets.clear(), hh()
          }
        })()
      }
    }
  },
  43396: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      i: () => Vh
    });
    var xh = Bh(43326);
    const Vh = new Uint8Array(0);
    class kh {
      constructor(hh, bh, Bh, xh) {
        let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Oh = arguments.length > 5 ? arguments[5] : void 0,
          vh = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = hh, this.type = bh, this.timestamp = Bh, this.duration = xh, this.sequenceNumber = kh, hh === Vh && void 0 === Oh) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Oh && (Oh = hh.byteLength), !(hh instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== bh && "delta" !== bh) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Bh)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(xh) || xh < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(kh)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Oh) || Oh < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== vh && ("object" !== typeof vh || !vh)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== vh?.alpha && !(vh.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== vh?.alphaByteLength && (!Number.isInteger(vh.alphaByteLength) || vh.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Oh, this.sideData = vh ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Vh
      }
      get microsecondTimestamp() {
        return Math.trunc(xh.o * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(xh.o * this.duration)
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
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: hh,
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
      static fromEncodedChunk(hh, bh) {
        if (!(hh instanceof EncodedVideoChunk || hh instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Bh = new Uint8Array(hh.byteLength);
        return hh.copyTo(Bh), new kh(Bh, hh.type, hh.timestamp / 1e6, (hh.duration ?? 0) / 1e6, void 0, void 0, bh)
      }
      clone(hh) {
        if (void 0 !== hh && ("object" !== typeof hh || null === hh)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== hh?.data && !(hh.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== hh?.type && "key" !== hh.type && "delta" !== hh.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== hh?.timestamp && !Number.isFinite(hh.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== hh?.duration && !Number.isFinite(hh.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== hh?.sequenceNumber && !Number.isFinite(hh.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== hh?.sideData && ("object" !== typeof hh.sideData || null === hh.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new kh(hh?.data ?? this.data, hh?.type ?? this.type, hh?.timestamp ?? this.timestamp, hh?.duration ?? this.duration, hh?.sequenceNumber ?? this.sequenceNumber, this.byteLength, hh?.sideData ?? this.sideData)
      }
    }
  },
  43403: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Sh,
      i: () => Th,
      k: () => ch,
      m: () => qh,
      o: () => lh
    });
    var xh = Bh(43326),
      Vh = Bh(43374),
      kh = function(hh, bh, Bh) {
        if (null !== bh && void 0 !== bh) {
          if ("object" !== typeof bh && "function" !== typeof bh) throw new TypeError("Object expected.");
          var xh, Vh;
          if (Bh) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            xh = bh[Symbol.asyncDispose]
          }
          if (void 0 === xh) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            xh = bh[Symbol.dispose], Bh && (Vh = xh)
          }
          if ("function" !== typeof xh) throw new TypeError("Object not disposable.");
          Vh && (xh = function() {
            try {
              Vh.call(this)
            } catch (hh) {
              return Promise.reject(hh)
            }
          }), hh.stack.push({
            value: bh,
            dispose: xh,
            async: Bh
          })
        } else Bh && hh.stack.push({
          async: !0
        });
        return bh
      },
      Oh = function(hh) {
        return function(bh) {
          function Bh(Bh) {
            bh.error = bh.hasError ? new hh(Bh, bh.error, "An error was suppressed during disposal.") : Bh, bh.hasError = !0
          }
          var xh, Vh = 0;
          return function hh() {
            for (; xh = bh.stack.pop();) try {
              if (!xh.async && 1 === Vh) return Vh = 0, bh.stack.push(xh), Promise.resolve().then(hh);
              if (xh.dispose) {
                var kh = xh.dispose.call(xh.value);
                if (xh.async) return Vh |= 2, Promise.resolve(kh).then(hh, (function(bh) {
                  return Bh(bh), hh()
                }))
              } else Vh |= 1
            } catch (Oh) {
              Bh(Oh)
            }
            if (1 === Vh) return bh.hasError ? Promise.reject(bh.error) : Promise.resolve();
            if (bh.hasError) throw bh.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(hh, bh, Bh) {
        var xh = new Error(Bh);
        return xh.name = "SuppressedError", xh.error = hh, xh.suppressed = bh, xh
      });
    (0, xh.gc)();
    let vh = -1 / 0,
      Zh = -1 / 0,
      Rh = null;
    "undefined" !== typeof FinalizationRegistry && (Rh = new FinalizationRegistry((hh => {
      const bh = performance.now();
      "video" === hh.type ? (bh - vh >= 1e3 && (Vh.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), vh = bh), "undefined" !== typeof VideoFrame && hh.data instanceof VideoFrame && hh.data.close()) : (bh - Zh >= 1e3 && (Vh.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Zh = bh), "undefined" !== typeof AudioData && hh.data instanceof AudioData && hh.data.close())
    })));
    class nh {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const oh = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Wh = new Set(oh);
    class Th {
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
        return Math.trunc(xh.o * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(xh.o * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(hh, bh) {
        if (this._closed = !1, hh instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && hh instanceof SharedArrayBuffer || ArrayBuffer.isView(hh)) {
          if (!bh || "object" !== typeof bh) throw new TypeError("init must be an object.");
          if (void 0 === bh.format || !Wh.has(bh.format)) throw new TypeError("init.format must be one of: " + oh.join(", "));
          if (!Number.isInteger(bh.codedWidth) || bh.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(bh.codedHeight) || bh.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== bh.rotation && ![0, 90, 180, 270].includes(bh.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== bh.flip && "boolean" !== typeof bh.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(bh.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== bh.duration && (!Number.isFinite(bh.duration) || bh.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== bh.layout) {
            if (!Array.isArray(bh.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const hh of bh.layout) {
              if (!hh || "object" !== typeof hh || Array.isArray(hh)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(hh.offset) || hh.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(hh.stride) || hh.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== bh.visibleRect && (0, xh.ed)(bh.visibleRect, "init.visibleRect"), void 0 !== bh.displayWidth && (!Number.isInteger(bh.displayWidth) || bh.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== bh.displayHeight && (!Number.isInteger(bh.displayHeight) || bh.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== bh.displayWidth !== (void 0 !== bh.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = bh.format, this.rotation = bh.rotation ?? 0, this.flip = bh.flip ?? !1, this.timestamp = bh.timestamp, this.duration = bh.duration ?? 0;
          const Bh = bh.layout ?? ih(bh.format, bh.codedWidth, bh.codedHeight);
          let Vh = bh.colorSpace ?? null;
          null === Vh && (Vh = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: bh.visibleRect?.left ?? 0,
            top: bh.visibleRect?.top ?? 0,
            width: bh.visibleRect?.width ?? bh.codedWidth,
            height: bh.visibleRect?.height ?? bh.codedHeight
          }, void 0 !== bh.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? bh.displayWidth : bh.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? bh.displayHeight : bh.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = bh._doNotCopy ? (0, xh.ad)(hh) : (0, xh.ad)(hh).slice(), this._layout = Bh, this.colorSpace = new Kh(Vh)
        } else if ("undefined" !== typeof VideoFrame && hh instanceof VideoFrame) {
          if (void 0 !== bh?.rotation && ![0, 90, 180, 270].includes(bh.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== bh?.flip && "boolean" !== typeof bh.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== bh?.timestamp && !Number.isFinite(bh?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== bh?.duration && (!Number.isFinite(bh.duration) || bh.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== bh?.visibleRect && (0, xh.ed)(bh.visibleRect, "init.visibleRect"), this._data = hh, this._layout = null, this.format = hh.format, this.visibleRect = {
            left: hh.visibleRect?.x ?? 0,
            top: hh.visibleRect?.y ?? 0,
            width: hh.visibleRect?.width ?? hh.codedWidth,
            height: hh.visibleRect?.height ?? hh.codedHeight
          }, this.rotation = bh?.rotation ?? 0, this.flip = bh?.flip ?? !1, this.squarePixelWidth = hh.displayWidth, this.squarePixelHeight = hh.displayHeight, this.timestamp = bh?.timestamp ?? hh.timestamp / 1e6, this.duration = bh?.duration ?? (hh.duration ?? 0) / 1e6, this.colorSpace = new Kh(hh.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && hh instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && hh instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && hh instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && hh instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && hh instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && hh instanceof OffscreenCanvas) {
          if (!bh || "object" !== typeof bh) throw new TypeError("init must be an object.");
          if (void 0 !== bh.rotation && ![0, 90, 180, 270].includes(bh.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== bh.flip && "boolean" !== typeof bh.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(bh.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== bh.duration && (!Number.isFinite(bh.duration) || bh.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== bh.visibleRect && (0, xh.ed)(bh.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Th(new VideoFrame(hh, {
            timestamp: Math.trunc(bh.timestamp * xh.o),
            duration: Math.trunc((bh.duration ?? 0) * xh.o) || void 0,
            visibleRect: bh.visibleRect && {
              x: bh.visibleRect.left,
              y: bh.visibleRect.top,
              width: bh.visibleRect.width,
              height: bh.visibleRect.height
            }
          }), bh);
          let Bh = 0,
            Vh = 0;
          if ("naturalWidth" in hh ? (Bh = hh.naturalWidth, Vh = hh.naturalHeight) : "videoWidth" in hh ? (Bh = hh.videoWidth, Vh = hh.videoHeight) : "width" in hh && (Bh = Number(hh.width), Vh = Number(hh.height)), !Bh || !Vh) throw new TypeError("Could not determine dimensions.");
          const kh = bh.visibleRect ?? {
              left: 0,
              top: 0,
              width: Bh,
              height: Vh
            },
            Oh = new OffscreenCanvas(kh.width, kh.height),
            vh = Oh.getContext("2d", {
              alpha: (0, xh.xb)(),
              willReadFrequently: !0
            });
          if (!vh) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          vh.drawImage(hh, -kh.left, -kh.top), this._data = Oh, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: kh.width,
            height: kh.height
          }, this.squarePixelWidth = kh.width, this.squarePixelHeight = kh.height, this.rotation = bh.rotation ?? 0, this.flip = bh.flip ?? !1, this.timestamp = bh.timestamp, this.duration = bh.duration ?? 0, this.colorSpace = new Kh({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(hh instanceof nh)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!bh || "object" !== typeof bh) throw new TypeError("init must be an object.");
          if (void 0 !== bh.rotation && ![0, 90, 180, 270].includes(bh.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== bh.flip && "boolean" !== typeof bh.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(bh.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== bh.duration && (!Number.isFinite(bh.duration) || bh.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = hh, hh._referenceCount++, this.format = hh.getFormat(), null !== this.format && !oh.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: hh.getCodedWidth(),
              height: hh.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = hh.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = hh.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = bh.rotation ?? 0, this.flip = bh.flip ?? !1, this.timestamp = bh.timestamp, this.duration = bh.duration ?? 0, this.colorSpace = hh.getColorSpace()
        }
        this.encodeOptions = bh?.encodeOptions ?? {}, this.pixelAspectRatio = (0, xh.Sc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Rh?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, xh.I)(null !== this._data), this._data instanceof nh ? new Th(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : mh(this._data) ? new Th(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, xh.I)(this._layout), new Th(this._data, {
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
        })) : new Th(this._data, {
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
        this._closed || (Rh?.unregister(this), this._data instanceof nh ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : mh(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Ch(hh), this._closed) throw new Error("VideoSample is closed.");
        if (null == (hh.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (mh(this._data)) return this._data.allocationSize(hh);
        return Qh(this, hh).allocationSize
      }
      async copyTo(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, xh.pb)(hh)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Ch(bh), this._closed) throw new Error("VideoSample is closed.");
        if (null == (bh.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, xh.I)(null !== this._data), mh(this._data)) return this._data.copyTo(hh, bh);
        if (bh.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(bh.format)) {
          if (!(this._data instanceof nh)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Bh = this.toVideoFrame(),
              xh = await Bh.copyTo(hh, bh);
            return Bh.close(), xh
          } {
            const Bh = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const xh = kh(Bh, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, bh.colorSpace ?? "srgb"), !1);
              if (!(xh instanceof Th)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(xh.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${xh.format}' instead.`);
              return await xh.copyTo(hh, bh)
            } catch (Wh) {
              Bh.error = Wh, Bh.hasError = !0
            } finally {
              Oh(Bh)
            }
          }
        }
        const Bh = Qh(this, bh);
        (0, xh.I)(this.format);
        const Vh = (0, xh.ad)(hh);
        if (Vh.byteLength < Bh.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Bh.allocationSize}, Available: ${Vh.byteLength}`);
        const vh = Yh(this.format);
        let Zh;
        if (this._data instanceof nh) {
          let hh = this._data.getDataPlanes();
          if ((0, xh.Jb)(hh) && (hh = await hh), !Array.isArray(hh) || hh.some((hh => !(hh.data instanceof Uint8Array) || !Number.isInteger(hh.stride) || hh.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Zh = hh
        } else if (this._data instanceof Uint8Array)(0, xh.I)(this._layout), (0, xh.I)(this._layout.length === vh.length), Zh = this._layout.map(((hh, bh) => {
          const Bh = Math.ceil(this.codedHeight / vh[bh].heightDivisor);
          return {
            data: this._data.subarray(hh.offset, hh.offset + hh.stride * Bh),
            stride: hh.stride
          }
        }));
        else {
          const hh = this._data.getContext("2d");
          (0, xh.I)(hh);
          const bh = hh.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Zh = [{
            data: (0, xh.ad)(bh.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Rh = [],
          oh = vh.length;
        for (let xh = 0; xh < oh; xh++) {
          const hh = Bh.computedLayouts[xh],
            bh = Zh[xh].stride,
            kh = Zh[xh].data;
          let Oh = hh.sourceTop * bh;
          Oh += hh.sourceLeftBytes;
          let vh = hh.destinationOffset;
          const nh = hh.sourceWidthBytes,
            oh = {
              offset: vh,
              stride: hh.destinationStride
            };
          for (let Bh = 0; Bh < hh.sourceHeight; Bh++) {
            if (Oh + nh > kh.byteLength) throw new Error("Source buffer OOB read.");
            if (vh + nh > Vh.byteLength) throw new Error("Destination buffer OOB write.");
            const Bh = kh.subarray(Oh, Oh + nh);
            Vh.set(Bh, vh), Oh += bh, vh += hh.destinationStride
          }
          Rh.push(oh)
        }
        if (void 0 !== bh.format) {
          const hh = this.format.startsWith("RGB") !== bh.format.startsWith("RGB"),
            xh = this.format.includes("X") && bh.format.includes("A");
          if (hh || xh)
            for (let bh = 0; bh < Bh.allocationSize; bh += 4) {
              if (hh) {
                const hh = Vh[bh],
                  Bh = Vh[bh + 2];
                Vh[bh] = Bh, Vh[bh + 2] = hh
              }
              xh && (Vh[bh + 3] = 255)
            }
        }
        return Rh
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, xh.I)(null !== this._data), this._data instanceof nh) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const hh = this._data.getDataPlanes();
          if ((0, xh.Jb)(hh)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const bh = hh.reduce(((hh, bh) => hh + bh.data.byteLength), 0),
            Bh = new Uint8Array(bh);
          let Vh = 0;
          const kh = [];
          for (const xh of hh) Bh.set(xh.data, Vh), kh.push(Vh), Vh += xh.data.byteLength;
          return new VideoFrame(Bh, {
            format: this.format,
            layout: hh.map(((hh, bh) => ({
              offset: kh[bh],
              stride: hh.stride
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
        return mh(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, xh.I)(this._layout), new VideoFrame(this._data, {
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
      draw(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        let Rh = 0,
          nh = 0,
          oh = this.displayWidth,
          Wh = this.displayHeight,
          Th = 0,
          Hh = 0,
          th = this.displayWidth,
          fh = this.displayHeight;
        if (void 0 !== kh ? (Rh = bh, nh = Bh, oh = xh, Wh = Vh, Th = kh, Hh = Oh, void 0 !== vh ? (th = vh, fh = Zh) : (th = oh, fh = Wh)) : (Th = bh, Hh = Bh, void 0 !== xh && (th = xh, fh = Vh)), !("undefined" !== typeof CanvasRenderingContext2D && hh instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && hh instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Rh)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(nh)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(oh) || oh < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Wh) || Wh < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Th)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Hh)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(th) || th < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(fh) || fh < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Rh,
          sy: nh,
          sWidth: oh,
          sHeight: Wh
        } = this._unmapSourceRegion(Rh, nh, oh, Wh, this.rotation, this.flip));
        const Xh = this.toCanvasImageSource();
        hh.save();
        const Kh = Th + th / 2,
          mh = Hh + fh / 2;
        hh.translate(Kh, mh), this.flip && hh.scale(-1, 1), hh.rotate(this.rotation * Math.PI / 180);
        const wh = this.rotation % 180 === 0 ? 1 : th / fh;
        hh.scale(1 / wh, wh), hh.drawImage(Xh, Rh, nh, oh, Wh, -th / 2, -fh / 2, th, fh), hh.restore()
      }
      drawWithFit(hh, bh) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && hh instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && hh instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!bh || "object" !== typeof bh) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(bh.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== bh.rotation && ![0, 90, 180, 270].includes(bh.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== bh.flip && "boolean" !== typeof bh.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== bh.crop && lh(bh.crop, "options.");
        const Bh = hh.canvas.width,
          xh = hh.canvas.height,
          Vh = bh.rotation ?? this.rotation,
          kh = bh.flip ?? this.flip,
          [Oh, vh] = Vh % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Zh, Rh, nh, oh, Wh = bh.crop;
        Wh && (Wh = wh(Wh, Oh, vh));
        const {
          sx: Th,
          sy: Hh,
          sWidth: th,
          sHeight: fh
        } = this._unmapSourceRegion(bh.crop?.left ?? 0, bh.crop?.top ?? 0, bh.crop?.width ?? Oh, bh.crop?.height ?? vh, Vh, kh);
        if ("fill" === bh.fit) Zh = 0, Rh = 0, nh = Bh, oh = xh;
        else {
          const [hh, Vh] = bh.crop ? [bh.crop.width, bh.crop.height] : [Oh, vh], kh = "contain" === bh.fit ? Math.min(Bh / hh, xh / Vh) : Math.max(Bh / hh, xh / Vh);
          nh = hh * kh, oh = Vh * kh, Zh = (Bh - nh) / 2, Rh = (xh - oh) / 2
        }
        hh.save();
        const Xh = Vh % 180 === 0 ? 1 : nh / oh;
        hh.translate(Bh / 2, xh / 2), kh && hh.scale(-1, 1), hh.rotate(Vh * Math.PI / 180), hh.scale(1 / Xh, Xh), hh.translate(-Bh / 2, -xh / 2), hh.drawImage(this.toCanvasImageSource(), Th, Hh, th, fh, Zh, Rh, nh, oh), hh.restore()
      }
      _unmapSourceRegion(hh, bh, Bh, xh, Vh, kh) {
        if (kh) {
          hh = (Vh % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - hh - Bh
        }
        return 90 === Vh ? [hh, bh, Bh, xh] = [bh, this.squarePixelHeight - hh - Bh, xh, Bh] : 180 === Vh ? [hh, bh] = [this.squarePixelWidth - hh - Bh, this.squarePixelHeight - bh - xh] : 270 === Vh && ([hh, bh, Bh, xh] = [this.squarePixelWidth - bh - xh, hh, xh, Bh]), {
          sx: hh,
          sy: bh,
          sWidth: Bh,
          sHeight: xh
        }
      }
      _drawWithFitAndMipmapping(hh, bh, Bh) {
        const xh = hh.width,
          Vh = hh.height,
          [kh, Oh] = Bh.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          vh = Bh.crop ? Bh.crop.width : kh,
          Zh = Bh.crop ? Bh.crop.height : Oh;
        let Rh = 0;
        2 * xh < vh && 2 * Vh < Zh && (Rh = Math.floor(Math.log2(Math.min(vh / xh, Zh / Vh))));
        const nh = xh * 2 ** Rh,
          oh = Vh * 2 ** Rh,
          {
            canvas: Wh,
            context: Th,
            isNew: Hh
          } = Rh > 0 ? Xh(nh, oh) : {
            canvas: hh,
            context: bh,
            isNew: Bh.targetIsFresh
          };
        Th.imageSmoothingQuality = "high", Bh.fillBlack ? (Th.fillStyle = "black", Th.fillRect(0, 0, nh, oh)) : Hh || Th.clearRect(0, 0, nh, oh), this.drawWithFit(Th, {
          fit: Bh.fit,
          rotation: Bh.rotation,
          flip: Bh.flip,
          crop: Bh.crop
        }), Th.globalCompositeOperation = "copy";
        for (let th = Rh; th > 1; th--) {
          const hh = xh * 2 ** th,
            bh = Vh * 2 ** th;
          Th.drawImage(Wh, 0, 0, hh, bh, 0, 0, hh / 2, bh / 2)
        }
        Th.globalCompositeOperation = "source-over", Rh > 0 && (bh.imageSmoothingQuality = "high", bh.globalCompositeOperation = "copy", bh.drawImage(Wh, 0, 0, 2 * xh, 2 * Vh, 0, 0, xh, Vh), bh.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, xh.I)(null !== this._data), this._data instanceof nh || this._data instanceof Uint8Array) {
          const hh = this.toVideoFrame();
          return queueMicrotask((() => hh.close())), hh
        }
        return this._data
      }
      async transform(hh) {
        if (!hh || "object" !== typeof hh) throw new TypeError("options must be an object.");
        if (void 0 !== hh.width && (!Number.isInteger(hh.width) || hh.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== hh.height && (!Number.isInteger(hh.height) || hh.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== hh.roundDimensionsTo && (!Number.isInteger(hh.roundDimensionsTo) || hh.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== hh.fit && !["fill", "contain", "cover"].includes(hh.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== hh.width && void 0 !== hh.height && void 0 === hh.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== hh.rotate && ![0, 90, 180, 270].includes(hh.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== hh.flip && "boolean" !== typeof hh.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== hh.crop && lh(hh.crop, "options."), void 0 !== hh.alpha && !["keep", "discard"].includes(hh.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: bh,
          flip: Bh
        } = (0, xh.db)(this.rotation, this.flip, hh.rotate ?? 0, hh.flip ?? !1), [Vh, kh] = bh % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Oh = hh.crop;
        Oh && (Oh = wh(Oh, Vh, kh));
        const vh = Oh ? Oh.width : Vh,
          Zh = Oh ? Oh.height : kh,
          Rh = vh / Zh;
        let nh, oh;
        void 0 !== hh.width && void 0 === hh.height ? (nh = hh.width, oh = nh / Rh) : void 0 === hh.width && void 0 !== hh.height ? (oh = hh.height, nh = oh * Rh) : void 0 !== hh.width && void 0 !== hh.height ? (nh = hh.width, oh = hh.height) : (nh = vh, oh = Zh), nh = (0, xh.Cc)(nh, hh.roundDimensionsTo ?? 1), oh = (0, xh.Cc)(oh, hh.roundDimensionsTo ?? 1);
        const Wh = {
          width: nh,
          height: oh,
          fit: hh.fit ?? "fill",
          rotation: bh,
          flip: Bh,
          crop: Oh ?? {
            left: 0,
            top: 0,
            width: Vh,
            height: kh
          },
          alpha: hh.alpha ?? "keep"
        };
        for (const Th of Hh) {
          let hh = Th(this, Wh);
          if ((0, xh.Jb)(hh) && (hh = await hh), null !== hh) return hh
        }
        const {
          canvas: th,
          context: fh,
          isNew: Kh
        } = Xh(Wh.width, Wh.height);
        return this._drawWithFitAndMipmapping(th, fh, {
          fit: Wh.fit,
          rotation: Wh.rotation,
          flip: Wh.flip,
          crop: Wh.crop,
          targetIsFresh: Kh,
          fillBlack: "discard" === Wh.alpha
        }), new Th(th, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(hh) {
        if (![0, 90, 180, 270].includes(hh)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = hh
      }
      setFlip(hh) {
        if ("boolean" !== typeof hh) throw new TypeError("newFlip must be a boolean.");
        this.flip = hh
      }
      setTimestamp(hh) {
        if (!Number.isFinite(hh)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = hh
      }
      setDuration(hh) {
        if (!Number.isFinite(hh) || hh < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = hh
      }
      setEncodeOptions(hh) {
        if (!hh || "object" !== typeof hh) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = hh
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Hh = [],
      th = [];
    let fh = 0;
    const Xh = (hh, bh) => {
      for (const xh of th)
        if (xh.canvas.width === hh && xh.canvas.height === bh) return xh.age = fh++, {
          canvas: xh.canvas,
          context: xh.context,
          isNew: !1
        };
      let Bh;
      if ("undefined" !== typeof OffscreenCanvas) Bh = new OffscreenCanvas(hh, bh);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Bh = document.createElement("canvas"), Bh.width = hh, Bh.height = bh
      }
      const Vh = Bh.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Vh) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return th.length >= 3 && th.splice((0, xh.C)(th, (hh => hh.age)), 1), th.push({
        canvas: Bh,
        context: Vh,
        age: fh++
      }), {
        canvas: Bh,
        context: Vh,
        isNew: !0
      }
    };
    class Kh {
      constructor(hh) {
        if (void 0 !== hh) {
          if (!hh || "object" !== typeof hh) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const bh = Object.keys(xh.d);
          if (null != hh.primaries && !bh.includes(hh.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${bh.join(", ")}.`);
          const Bh = Object.keys(xh.s);
          if (null != hh.transfer && !Bh.includes(hh.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Bh.join(", ")}.`);
          const Vh = Object.keys(xh.k);
          if (null != hh.matrix && !Vh.includes(hh.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Vh.join(", ")}.`);
          if (null != hh.fullRange && "boolean" !== typeof hh.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = hh?.primaries ?? null, this.transfer = hh?.transfer ?? null, this.matrix = hh?.matrix ?? null, this.fullRange = hh?.fullRange ?? null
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
    const mh = hh => "undefined" !== typeof VideoFrame && hh instanceof VideoFrame,
      wh = (hh, bh, Bh) => {
        const Vh = Math.min(hh.left, bh),
          kh = Math.min(hh.top, Bh),
          Oh = Math.min(hh.width, bh - Vh),
          vh = Math.min(hh.height, Bh - kh);
        return (0, xh.I)(Oh >= 0), (0, xh.I)(vh >= 0), {
          left: Vh,
          top: kh,
          width: Oh,
          height: vh
        }
      },
      lh = (hh, bh) => {
        if (!hh || "object" !== typeof hh) throw new TypeError(bh + "crop, when provided, must be an object.");
        if (!Number.isInteger(hh.left) || hh.left < 0) throw new TypeError(bh + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(hh.top) || hh.top < 0) throw new TypeError(bh + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(hh.width) || hh.width < 0) throw new TypeError(bh + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(hh.height) || hh.height < 0) throw new TypeError(bh + "crop.height must be a non-negative integer.")
      },
      Ch = hh => {
        if (!hh || "object" !== typeof hh) throw new TypeError("options must be an object.");
        if (void 0 !== hh.colorSpace && !["display-p3", "srgb"].includes(hh.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== hh.format && "string" !== typeof hh.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== hh.layout) {
          if (!Array.isArray(hh.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const bh of hh.layout) {
            if (!bh || "object" !== typeof bh) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(bh.offset) || bh.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(bh.stride) || bh.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== hh.rect) {
          if (!hh.rect || "object" !== typeof hh.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== hh.rect.x && (!Number.isInteger(hh.rect.x) || hh.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== hh.rect.y && (!Number.isInteger(hh.rect.y) || hh.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== hh.rect.width && (!Number.isInteger(hh.rect.width) || hh.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== hh.rect.height && (!Number.isInteger(hh.rect.height) || hh.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      ih = (hh, bh, Bh) => {
        const xh = Yh(hh),
          Vh = [];
        let kh = 0;
        for (const Oh of xh) {
          const hh = Math.ceil(bh / Oh.widthDivisor),
            xh = Math.ceil(Bh / Oh.heightDivisor),
            vh = hh * Oh.sampleBytes,
            Zh = vh * xh;
          Vh.push({
            offset: kh,
            stride: vh
          }), kh += Zh
        }
        return Vh
      },
      Yh = hh => {
        const bh = (hh, bh, Bh, xh, Vh) => {
          const kh = [{
            sampleBytes: hh,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: bh,
            widthDivisor: Bh,
            heightDivisor: xh
          }, {
            sampleBytes: bh,
            widthDivisor: Bh,
            heightDivisor: xh
          }];
          return Vh && kh.push({
            sampleBytes: hh,
            widthDivisor: 1,
            heightDivisor: 1
          }), kh
        };
        switch (hh) {
          case "I420":
            return bh(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return bh(2, 2, 2, 2, !1);
          case "I420A":
            return bh(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return bh(2, 2, 2, 2, !0);
          case "I422":
            return bh(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return bh(2, 2, 2, 1, !1);
          case "I422A":
            return bh(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return bh(2, 2, 2, 1, !0);
          case "I444":
            return bh(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return bh(2, 2, 1, 1, !1);
          case "I444A":
            return bh(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return bh(2, 2, 1, 1, !0);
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
            (0, xh.E)(hh), (0, xh.I)(!1)
        }
      },
      Qh = (hh, bh) => {
        const Bh = {
            left: 0,
            top: 0,
            width: hh.codedWidth,
            height: hh.codedHeight
          },
          xh = bh.rect,
          Vh = Lh(Bh, xh, hh.codedWidth, hh.codedHeight, hh.format),
          kh = bh.layout;
        let Oh;
        if (bh.format && bh.format !== hh.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(bh.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Oh = bh.format
        } else Oh = hh.format;
        return dh(Vh, Oh, kh)
      },
      Lh = (hh, bh, Bh, xh, Vh) => {
        const kh = {
          ...hh
        };
        if (void 0 !== bh) {
          if (0 === bh.width || 0 === bh.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((bh.x || 0) + (bh.width || 0) > Bh) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((bh.y || 0) + (bh.height || 0) > xh) throw new TypeError("visibleRect exceeds codedHeight.");
          kh.x = bh.x || 0, kh.y = bh.y || 0, kh.width = bh.width || 0, kh.height = bh.height || 0
        }
        if (!ph(Vh, kh)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return kh
      },
      ph = (hh, bh) => {
        if (null === hh) return !0;
        const Bh = Yh(hh);
        for (let xh = 0; xh < Bh.length; xh++) {
          const hh = Bh[xh],
            Vh = hh.widthDivisor,
            kh = hh.heightDivisor;
          if ((bh.x || 0) % Vh !== 0) return !1;
          if ((bh.y || 0) % kh !== 0) return !1
        }
        return !0
      },
      dh = (hh, bh, Bh) => {
        const xh = Yh(bh),
          Vh = xh.length;
        if (void 0 !== Bh && Bh.length !== Vh) throw new TypeError(`Layout must have ${Vh} planes.`);
        let kh = 0;
        const Oh = [],
          vh = [];
        for (let Zh = 0; Zh < Vh; Zh++) {
          const bh = xh[Zh],
            Vh = bh.sampleBytes,
            Rh = bh.widthDivisor,
            nh = bh.heightDivisor,
            oh = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (oh.sourceTop = Math.ceil(Math.trunc(hh.y || 0) / nh), oh.sourceHeight = Math.ceil(Math.trunc(hh.height || 0) / nh), oh.sourceLeftBytes = Math.floor(Math.trunc(hh.x || 0) / Rh) * Vh, oh.sourceWidthBytes = Math.floor(Math.trunc(hh.width || 0) / Rh) * Vh, void 0 !== Bh) {
            const hh = Bh[Zh];
            if (hh.stride < oh.sourceWidthBytes) throw new TypeError(`Stride for plane ${Zh} is too small.`);
            oh.destinationOffset = hh.offset, oh.destinationStride = hh.stride
          } else oh.destinationOffset = kh, oh.destinationStride = oh.sourceWidthBytes;
          const Wh = oh.destinationStride * oh.sourceHeight + oh.destinationOffset;
          if (Wh > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          vh.push(Wh), kh = Math.max(kh, Wh);
          for (let hh = 0; hh < Zh; hh++) {
            const bh = Oh[hh];
            if (!(vh[Zh] <= bh.destinationOffset || vh[hh] <= oh.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Oh.push(oh)
        }
        return {
          allocationSize: kh,
          computedLayouts: Oh
        }
      },
      Ih = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Jh {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Sh {
      get microsecondTimestamp() {
        return Math.trunc(xh.o * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(xh.o * this.duration)
      }
      constructor(hh) {
        if (this._closed = !1, sh(hh)) {
          if (null === hh.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = hh, this.format = hh.format, this.sampleRate = hh.sampleRate, this.numberOfFrames = hh.numberOfFrames, this.numberOfChannels = hh.numberOfChannels, this.timestamp = hh.timestamp / 1e6, this.duration = hh.numberOfFrames / hh.sampleRate
        } else if (hh instanceof Jh) {
          if (this._data = hh, hh._referenceCount++, this.format = hh.getFormat(), !Ih.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = hh.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = hh.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = hh.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = hh.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!hh || "object" !== typeof hh) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Ih.has(hh.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(hh.sampleRate) || hh.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(hh.numberOfChannels) || 0 === hh.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(hh?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const bh = hh.data.byteLength / (ah(hh.format) * hh.numberOfChannels);
          if (!Number.isInteger(bh)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Bh;
          if (this.format = hh.format, this.sampleRate = hh.sampleRate, this.numberOfFrames = bh, this.numberOfChannels = hh.numberOfChannels, this.timestamp = hh.timestamp, this.duration = bh / hh.sampleRate, hh.data instanceof ArrayBuffer) Bh = new Uint8Array(hh.data);
          else {
            if (!ArrayBuffer.isView(hh.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Bh = new Uint8Array(hh.data.buffer, hh.data.byteOffset, hh.data.byteLength)
          }
          const xh = this.numberOfFrames * this.numberOfChannels * ah(this.format);
          if (Bh.byteLength < xh) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Bh
        }
        Rh?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(hh) {
        if (!hh || "object" !== typeof hh) throw new TypeError("options must be an object.");
        if (!Number.isInteger(hh.planeIndex) || hh.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== hh.format && !Ih.has(hh.format)) throw new TypeError("Invalid format.");
        if (void 0 !== hh.frameOffset && (!Number.isInteger(hh.frameOffset) || hh.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== hh.frameCount && (!Number.isInteger(hh.frameCount) || hh.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const bh = hh.format ?? this.format,
          Bh = hh.frameOffset ?? 0;
        if (Bh >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const xh = void 0 !== hh.frameCount ? hh.frameCount : this.numberOfFrames - Bh;
        if (xh > this.numberOfFrames - Bh) throw new RangeError("frameCount out of range");
        const Vh = ah(bh),
          kh = Nh(bh);
        if (kh && hh.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!kh && 0 !== hh.planeIndex) throw new RangeError("planeIndex out of range");
        return (kh ? xh : xh * this.numberOfChannels) * Vh
      }
      copyTo(hh, bh) {
        if (!(0, xh.pb)(hh)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!bh || "object" !== typeof bh) throw new TypeError("options must be an object.");
        if (!Number.isInteger(bh.planeIndex) || bh.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== bh.format && !Ih.has(bh.format)) throw new TypeError("Invalid format.");
        if (void 0 !== bh.frameOffset && (!Number.isInteger(bh.frameOffset) || bh.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== bh.frameCount && (!Number.isInteger(bh.frameCount) || bh.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Bh,
          frameCount: Vh,
          frameOffset: kh
        } = bh;
        let {
          planeIndex: Oh
        } = bh, vh = this.format;
        const Zh = Bh ?? this.format;
        if (!Zh) throw new Error("Destination format not determined");
        const Rh = this.numberOfFrames,
          nh = this.numberOfChannels,
          oh = kh ?? 0;
        if (oh >= Rh) throw new RangeError("frameOffset out of range");
        const Wh = void 0 !== Vh ? Vh : Rh - oh;
        if (Wh > Rh - oh) throw new RangeError("frameCount out of range");
        const Th = ah(Zh),
          Hh = Nh(Zh);
        if (Hh && Oh >= nh) throw new RangeError("planeIndex out of range");
        if (!Hh && 0 !== Oh) throw new RangeError("planeIndex out of range");
        const th = (Hh ? Wh : Wh * nh) * Th;
        if (hh.byteLength < th) throw new RangeError("Destination buffer is too small");
        const fh = (0, xh.Yc)(hh),
          Xh = Fh(Zh);
        if (sh(this._data)) {
          if ((0, xh.Ob)() && nh > 2 && Zh !== vh) return void zh(this._data, fh, vh, Zh, nh, Oh, oh, Wh);
          try {
            return void this._data.copyTo(hh, {
              planeIndex: Oh,
              frameOffset: oh,
              frameCount: Wh,
              format: Zh
            })
          } catch (ih) {
            if ("f32-planar" === Zh) throw ih;
            vh = "f32-planar"
          }
        }
        const Kh = gh(vh),
          mh = ah(vh),
          wh = Nh(vh);
        let lh;
        if (this._data instanceof Jh) {
          const hh = hh => {
            const bh = this._data.getDataPlane(hh);
            if (!(bh instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Bh = Rh * mh * (wh ? 1 : nh);
            if (bh.byteLength !== Bh) throw new TypeError(`Data plane ${hh} has invalid size. Expected exactly ${Bh} bytes, got ${bh.byteLength} bytes.`);
            return bh
          };
          if (wh)
            if (Hh) lh = hh(Oh), Oh = 0;
            else {
              lh = new Uint8Array(Rh * mh * nh);
              for (let bh = 0; bh < nh; bh++) {
                const Bh = hh(bh);
                lh.set(Bh, bh * Rh * mh)
              }
            }
          else lh = hh(0)
        } else if (this._data instanceof Uint8Array) lh = this._data;
        else if ((0, xh.I)("f32-planar" === vh), Hh) lh = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Oh
        })), this._data.copyTo(lh, {
          format: "f32-planar",
          planeIndex: Oh
        }), Oh = 0;
        else {
          lh = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * nh);
          for (let hh = 0; hh < nh; hh++) this._data.copyTo(lh.subarray(hh * Rh * mh, (hh + 1) * Rh * mh), {
            format: "f32-planar",
            planeIndex: hh
          })
        }
        const Ch = (0, xh.Yc)(lh);
        for (let xh = 0; xh < Wh; xh++)
          if (Hh) {
            let hh;
            hh = wh ? (Oh * Rh + (xh + oh)) * mh : ((xh + oh) * nh + Oh) * mh;
            Xh(fh, xh * Th, Kh(Ch, hh))
          } else
            for (let hh = 0; hh < nh; hh++) {
              let bh;
              bh = wh ? (hh * Rh + (xh + oh)) * mh : ((xh + oh) * nh + hh) * mh;
              Xh(fh, (xh * nh + hh) * Th, Kh(Ch, bh))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Jh) {
          const hh = new Sh(this._data);
          return hh.setTimestamp(this.timestamp), hh
        }
        if (sh(this._data)) {
          const hh = new Sh(this._data.clone());
          return hh.setTimestamp(this.timestamp), hh
        }
        return new Sh({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(hh) || hh < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(bh) || bh < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (hh > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (bh > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (bh < hh) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Bh = bh - hh,
          xh = ah(this.format);
        let Vh;
        if (Nh(this.format)) {
          const bh = Bh * xh;
          if (Vh = new Uint8Array(bh * this.numberOfChannels), Bh > 0)
            for (let xh = 0; xh < this.numberOfChannels; xh++) this.copyTo(Vh.subarray(xh * bh, (xh + 1) * bh), {
              planeIndex: xh,
              format: this.format,
              frameOffset: hh,
              frameCount: Bh
            })
        } else Vh = new Uint8Array(Bh * this.numberOfChannels * xh), Bh > 0 && this.copyTo(Vh, {
          planeIndex: 0,
          format: this.format,
          frameOffset: hh,
          frameCount: Bh
        });
        return new Sh({
          data: Vh,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + hh / this.sampleRate
        })
      }
      close() {
        this._closed || (Rh?.unregister(this), this._data instanceof Jh ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : sh(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Jh ? this._createAudioDataFromData() : sh(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (Nh(this.format)) {
          const hh = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            bh = new ArrayBuffer(hh * this.numberOfChannels);
          for (let Bh = 0; Bh < this.numberOfChannels; Bh++) this.copyTo(new Uint8Array(bh, Bh * hh, hh), {
            planeIndex: Bh,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: bh
          })
        } {
          const hh = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(hh, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: hh
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const hh = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          bh = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Bh = 0; Bh < this.numberOfChannels; Bh++) this.copyTo(bh, {
          planeIndex: Bh,
          format: "f32-planar"
        }), hh.copyToChannel(bh, Bh);
        return hh
      }
      setTimestamp(hh) {
        if (!Number.isFinite(hh)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = hh
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(hh, bh) {
        if (!(hh instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Bh = hh.numberOfChannels,
          xh = hh.sampleRate,
          Vh = hh.length,
          kh = Math.floor(24e4 / Bh);
        let Oh = 0,
          vh = Vh;
        for (; vh > 0;) {
          const Vh = Math.min(kh, vh),
            Zh = new Float32Array(Bh * Vh);
          for (let bh = 0; bh < Bh; bh++) hh.copyFromChannel(Zh.subarray(bh * Vh, (bh + 1) * Vh), bh, Oh);
          yield new Sh({
            format: "f32-planar",
            sampleRate: xh,
            numberOfFrames: Vh,
            numberOfChannels: Bh,
            timestamp: bh + Oh / xh,
            data: Zh
          }), Oh += Vh, vh -= Vh
        }
      }
      static fromAudioBuffer(hh, bh) {
        if (!(hh instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Bh = hh.numberOfChannels,
          xh = hh.sampleRate,
          Vh = hh.length,
          kh = Math.floor(24e4 / Bh);
        let Oh = 0,
          vh = Vh;
        const Zh = [];
        for (; vh > 0;) {
          const Vh = Math.min(kh, vh),
            Rh = new Float32Array(Bh * Vh);
          for (let bh = 0; bh < Bh; bh++) hh.copyFromChannel(Rh.subarray(bh * Vh, (bh + 1) * Vh), bh, Oh);
          const nh = new Sh({
            format: "f32-planar",
            sampleRate: xh,
            numberOfFrames: Vh,
            numberOfChannels: Bh,
            timestamp: bh + Oh / xh,
            data: Rh
          });
          Zh.push(nh), Oh += Vh, vh -= Vh
        }
        return Zh
      }
    }
    const ah = hh => {
        switch (hh) {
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
      Nh = hh => {
        switch (hh) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      gh = hh => {
        switch (hh) {
          case "u8":
          case "u8-planar":
            return (hh, bh) => (hh.getUint8(bh) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (hh, bh) => hh.getInt16(bh, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (hh, bh) => hh.getInt32(bh, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (hh, bh) => hh.getFloat32(bh, !0)
        }
      },
      Fh = hh => {
        switch (hh) {
          case "u8":
          case "u8-planar":
            return (hh, bh, Bh) => hh.setUint8(bh, (0, xh.V)(Math.round(128 * Bh) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (hh, bh, Bh) => hh.setInt16(bh, (0, xh.V)(Math.round(32768 * Bh), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (hh, bh, Bh) => hh.setInt32(bh, (0, xh.V)(Math.round(2147483648 * Bh), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (hh, bh, Bh) => hh.setFloat32(bh, Bh, !0)
        }
      },
      sh = hh => "undefined" !== typeof AudioData && hh instanceof AudioData,
      qh = hh => {
        switch (hh) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return hh
        }
      },
      zh = (hh, bh, Bh, Vh, kh, Oh, vh, Zh) => {
        const Rh = gh(Bh),
          nh = Fh(Vh),
          oh = ah(Bh),
          Wh = ah(Vh),
          Th = Nh(Bh);
        if (Nh(Vh))
          if (Th) {
            const Vh = new ArrayBuffer(Zh * oh),
              kh = (0, xh.Yc)(Vh);
            hh.copyTo(Vh, {
              planeIndex: Oh,
              frameOffset: vh,
              frameCount: Zh,
              format: Bh
            });
            for (let hh = 0; hh < Zh; hh++) {
              nh(bh, hh * Wh, Rh(kh, hh * oh))
            }
          } else {
            const Vh = new ArrayBuffer(Zh * kh * oh),
              Th = (0, xh.Yc)(Vh);
            hh.copyTo(Vh, {
              planeIndex: 0,
              frameOffset: vh,
              frameCount: Zh,
              format: Bh
            });
            for (let hh = 0; hh < Zh; hh++) {
              nh(bh, hh * Wh, Rh(Th, (hh * kh + Oh) * oh))
            }
          }
        else if (Th) {
          const Vh = new ArrayBuffer(Zh * oh),
            Oh = (0, xh.Yc)(Vh);
          for (let xh = 0; xh < kh; xh++) {
            hh.copyTo(Vh, {
              planeIndex: xh,
              frameOffset: vh,
              frameCount: Zh,
              format: Bh
            });
            for (let hh = 0; hh < Zh; hh++) {
              nh(bh, (hh * kh + xh) * Wh, Rh(Oh, hh * oh))
            }
          }
        } else {
          const Vh = new ArrayBuffer(Zh * kh * oh),
            Oh = (0, xh.Yc)(Vh);
          hh.copyTo(Vh, {
            planeIndex: 0,
            frameOffset: vh,
            frameCount: Zh,
            format: Bh
          });
          for (let hh = 0; hh < Zh; hh++)
            for (let Bh = 0; Bh < kh; Bh++) {
              const xh = hh * kh + Bh;
              nh(bh, xh * Wh, Rh(Oh, xh * oh))
            }
        }
      },
      ch = (hh, bh) => {
        const Bh = hh.allocationSize({
            format: bh,
            planeIndex: 0
          }),
          xh = new ArrayBuffer(Bh);
        return hh.copyTo(xh, {
          format: bh,
          planeIndex: 0
        }), new Sh({
          data: xh,
          format: bh,
          numberOfChannels: hh.numberOfChannels,
          sampleRate: hh.sampleRate,
          timestamp: hh.timestamp,
          duration: hh.duration
        })
      }
  },
  43381: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      g: () => Rh,
      j: () => kh,
      n: () => Zh
    });
    const xh = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Vh = /^WEBVTT(.|\n)*?\n{2}/,
      kh = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Oh {
      constructor(hh) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = hh
      }
      parse(hh) {
        let bh;
        if (hh = hh.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), xh.lastIndex = 0, !this.preambleText) {
          if (!Vh.test(hh)) throw new Error("WebVTT preamble incorrect.");
          bh = xh.exec(hh);
          const Bh = hh.slice(0, bh?.index ?? hh.length).trimEnd();
          if (!Bh) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Bh, bh && (hh = hh.slice(bh.index), xh.lastIndex = 0)
        }
        for (; bh = xh.exec(hh);) {
          const Bh = hh.slice(0, bh.index),
            Vh = bh[1],
            kh = bh.index + bh[0].length,
            Oh = hh.indexOf("\n", kh) + 1,
            vh = hh.slice(kh, Oh).trim();
          let Rh = hh.indexOf("\n\n", kh); - 1 === Rh && (Rh = hh.length);
          const nh = Zh(bh[2]),
            oh = Zh(bh[3]) - nh,
            Wh = hh.slice(Oh, Rh).trim();
          hh = hh.slice(Rh).trimStart(), xh.lastIndex = 0;
          const Th = {
              timestamp: nh / 1e3,
              duration: oh / 1e3,
              text: Wh,
              identifier: Vh,
              settings: vh,
              notes: Bh
            },
            Hh = {};
          this.preambleEmitted || (Hh.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Th, Hh)
        }
      }
    }
    const vh = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Zh = hh => {
        const bh = vh.exec(hh);
        if (!bh) throw new Error("Expected match.");
        return 36e5 * Number(bh[1] || "0") + 6e4 * Number(bh[2]) + 1e3 * Number(bh[3]) + Number(bh[4])
      },
      Rh = hh => {
        const bh = Math.floor(hh / 36e5),
          Bh = Math.floor(hh % 36e5 / 6e4),
          xh = Math.floor(hh % 6e4 / 1e3),
          Vh = hh % 1e3;
        return bh.toString().padStart(2, "0") + ":" + Bh.toString().padStart(2, "0") + ":" + xh.toString().padStart(2, "0") + "." + Vh.toString().padStart(3, "0")
      }
  },
  43386: (hh, bh, Bh) => {
    var xh;
    Bh.d(bh, {
      d: () => Rh,
      e: () => nh,
      f: () => Wh,
      g: () => Oh
    });
    var Vh = Bh(43391),
      kh = Bh(43326);
    "undefined" !== typeof(xh || (xh = Bh.t(Vh, 2))) && (xh || (xh = Bh.t(Vh, 2)));
    class Oh extends kh.g {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(hh) {
        !1 !== this._monotonicity && (this._monotonicity = hh)
      }
      _dispatchWrite(hh, bh) {
        this.onwrite?.(hh, bh), this._emit("write", {
          start: hh,
          end: bh
        })
      }
      slice(hh) {
        if (!Number.isInteger(hh) || hh < 0) throw new TypeError("offset must be a non-negative integer.");
        return new oh(this, hh)
      }
    }
    const vh = 65536,
      Zh = 2 ** 32;
    class Rh extends Oh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !hh || "object" !== typeof hh) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== hh.onFinalize && "function" !== typeof hh.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = hh, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(vh, {
            maxByteLength: Zh
          })
        } catch {
          this._buffer = new ArrayBuffer(vh), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(vh);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(hh) {
        let bh = this._buffer.byteLength;
        for (; bh < hh;) bh *= 2;
        if (bh !== this._buffer.byteLength) {
          if (bh > Zh) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(bh);
          else {
            const hh = new ArrayBuffer(bh),
              Bh = new Uint8Array(hh);
            Bh.set(this._bytes, 0), this._buffer = hh, this._bytes = Bh
          }
        }
      }
      _start() {}
      _write(hh, bh) {
        this._ensureSize(bh + hh.byteLength), this._bytes.set(hh, bh), this._maxPos = Math.max(this._maxPos, bh + hh.byteLength), this._dispatchWrite(bh, bh + hh.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(hh, bh) {
        return this._bytes.slice(hh, bh)
      }
    }
    class nh extends Oh {
      _start() {}
      _write(hh, bh) {
        this._dispatchWrite(bh, bh + hh.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class oh extends Oh {
      constructor(hh, bh) {
        super(), this._baseTarget = hh, this._offset = bh
      }
      _start() {}
      _write(hh, bh) {
        this._baseTarget._write(hh, this._offset + bh), this._dispatchWrite(bh, bh + hh.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(hh) {
        super._setMonotonicity(hh), this._baseTarget._setMonotonicity(hh)
      }
    }
    class Wh {
      constructor(hh, bh) {
        if (this.rootPath = hh, this.getTarget = bh, "string" !== typeof hh) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof bh) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43378: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = "Mediabunny v1.61.3"
  },
  43383: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(43326);
    class Vh {
      constructor(hh, bh) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, hh._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = hh, hh._setMonotonicity(bh), hh._writerAcquired = !0
      }
      start() {
        (0, xh.I)(!this.started), this.target._start(), this.started = !0
      }
      write(hh) {
        (0, xh.I)(this.started && !this.finalized), this.maybeTrackWrites(hh), this.target._write(hh, this.pos), this.pos += hh.byteLength
      }
      seek(hh) {
        this.pos = hh
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, xh.I)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, xh.I)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(hh) {
        if (!this.trackedWrites) return;
        let bh = this.getPos();
        if (bh < this.trackedStart) {
          if (bh + hh.byteLength <= this.trackedStart) return;
          hh = hh.subarray(this.trackedStart - bh), bh = 0
        }
        const Bh = bh + hh.byteLength - this.trackedStart;
        let xh = this.trackedWrites.byteLength;
        for (; xh < Bh;) xh *= 2;
        if (xh !== this.trackedWrites.byteLength) {
          const hh = new Uint8Array(xh);
          hh.set(this.trackedWrites, 0), this.trackedWrites = hh
        }
        this.trackedWrites.set(hh, bh - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, bh + hh.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const hh = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, hh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);