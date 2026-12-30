/*! For license information please see damc28.302.37d79fe6.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  43239: (ww, dw, xw) => {
    function sw() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Kw(ww) {
      return ww instanceof Uint8Array && (!sw() || !Buffer.isBuffer(ww))
    }

    function ow(ww) {
      return ww instanceof ArrayBuffer
    }

    function vw(ww) {
      return !!sw() && Buffer.isBuffer(ww)
    }
    var Ow = xw(43241).c,
      Ww = xw(43246).b,
      Sw = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    dw.d = function(ww) {
      if (!Kw(ww) && !ow(ww) && !vw(ww)) throw new TypeError(Sw);
      var dw = !1,
        xw = !1;
      Kw(ww) ? dw = !0 : ow(ww) && (xw = !0, ww = new Uint8Array(ww));
      var sw, Ow, Cw, Hw = new Ww(ww),
        bw = Hw.maxCompressedLength();
      if (dw ? (sw = new Uint8Array(bw), Cw = Hw.compressToBuffer(sw)) : xw ? (sw = new ArrayBuffer(bw), Ow = new Uint8Array(sw), Cw = Hw.compressToBuffer(Ow)) : (sw = Buffer.alloc(bw), Cw = Hw.compressToBuffer(sw)), !sw.slice) {
        var mw = new Uint8Array(Array.prototype.slice.call(sw, 0, Cw));
        if (dw) return mw;
        if (xw) return mw.buffer;
        throw new Error("Not implemented")
      }
      return sw.slice(0, Cw)
    }
  },
  43246: (ww, dw) => {
    var xw = new Array(15);

    function sw(ww, dw) {
      return 506832829 * ww >>> dw
    }

    function Kw(ww, dw) {
      return ww[dw] + (ww[dw + 1] << 8) + (ww[dw + 2] << 16) + (ww[dw + 3] << 24)
    }

    function ow(ww, dw, xw) {
      return ww[dw] === ww[xw] && ww[dw + 1] === ww[xw + 1] && ww[dw + 2] === ww[xw + 2] && ww[dw + 3] === ww[xw + 3]
    }

    function vw(ww, dw, xw, sw, Kw) {
      return xw <= 60 ? (sw[Kw] = xw - 1 << 2, Kw += 1) : xw < 256 ? (sw[Kw] = 240, sw[Kw + 1] = xw - 1, Kw += 2) : (sw[Kw] = 244, sw[Kw + 1] = xw - 1 & 255, sw[Kw + 2] = xw - 1 >>> 8, Kw += 3),
        function(ww, dw, xw, sw, Kw) {
          var ow;
          for (ow = 0; ow < Kw; ow++) xw[sw + ow] = ww[dw + ow]
        }(ww, dw, sw, Kw, xw), Kw + xw
    }

    function Ow(ww, dw, xw, sw) {
      return sw < 12 && xw < 2048 ? (ww[dw] = 1 + (sw - 4 << 2) + (xw >>> 8 << 5), ww[dw + 1] = 255 & xw, dw + 2) : (ww[dw] = 2 + (sw - 1 << 2), ww[dw + 1] = 255 & xw, ww[dw + 2] = xw >>> 8, dw + 3)
    }

    function Ww(ww, dw, xw, sw) {
      for (; sw >= 68;) dw = Ow(ww, dw, xw, 64), sw -= 64;
      return sw > 64 && (dw = Ow(ww, dw, xw, 60), sw -= 60), Ow(ww, dw, xw, sw)
    }

    function Sw(ww, dw, Ow, Sw, Cw) {
      for (var Hw = 1; 1 << Hw <= Ow && Hw <= 14;) Hw += 1;
      var bw = 32 - (Hw -= 1);
      "undefined" === typeof xw[Hw] && (xw[Hw] = new Uint16Array(1 << Hw));
      var mw, Dw = xw[Hw];
      for (mw = 0; mw < Dw.length; mw++) Dw[mw] = 0;
      var Yw, tw, Mw, nw, Vw, Iw, Nw, Pw, yw, Ew, fw = dw + Ow,
        Jw = dw,
        pw = dw,
        Tw = !0;
      if (Ow >= 15)
        for (Yw = fw - 15, Mw = sw(Kw(ww, dw += 1), bw); Tw;) {
          Iw = 32, nw = dw;
          do {
            if (tw = Mw, Nw = Iw >>> 5, Iw += 1, nw = (dw = nw) + Nw, dw > Yw) {
              Tw = !1;
              break
            }
            Mw = sw(Kw(ww, nw), bw), Vw = Jw + Dw[tw], Dw[tw] = dw - Jw
          } while (!ow(ww, dw, Vw));
          if (!Tw) break;
          Cw = vw(ww, pw, dw - pw, Sw, Cw);
          do {
            for (Pw = dw, yw = 4; dw + yw < fw && ww[dw + yw] === ww[Vw + yw];) yw += 1;
            if (dw += yw, Cw = Ww(Sw, Cw, Pw - Vw, yw), pw = dw, dw >= Yw) {
              Tw = !1;
              break
            }
            Dw[sw(Kw(ww, dw - 1), bw)] = dw - 1 - Jw, Vw = Jw + Dw[Ew = sw(Kw(ww, dw), bw)], Dw[Ew] = dw - Jw
          } while (ow(ww, dw, Vw));
          if (!Tw) break;
          Mw = sw(Kw(ww, dw += 1), bw)
        }
      return pw < fw && (Cw = vw(ww, pw, fw - pw, Sw, Cw)), Cw
    }

    function Cw(ww) {
      this.array = ww
    }
    Cw.prototype.maxCompressedLength = function() {
      var ww = this.array.length;
      return 32 + ww + Math.floor(ww / 6)
    }, Cw.prototype.compressToBuffer = function(ww) {
      var dw, xw = this.array,
        sw = xw.length,
        Kw = 0,
        ow = 0;
      for (ow = function(ww, dw, xw) {
          do {
            dw[xw] = 127 & ww, (ww >>>= 7) > 0 && (dw[xw] += 128), xw += 1
          } while (ww > 0);
          return xw
        }(sw, ww, ow); Kw < sw;) ow = Sw(xw, Kw, dw = Math.min(sw - Kw, 65536), ww, ow), Kw += dw;
      return ow
    }, dw.b = Cw
  },
  43241: (ww, dw) => {
    var xw = [0, 255, 65535, 16777215, 4294967295];

    function sw(ww, dw, xw, sw, Kw) {
      var ow;
      for (ow = 0; ow < Kw; ow++) xw[sw + ow] = ww[dw + ow]
    }

    function Kw(ww, dw, xw, sw) {
      var Kw;
      for (Kw = 0; Kw < sw; Kw++) ww[dw + Kw] = ww[dw - xw + Kw]
    }

    function ow(ww) {
      this.array = ww, this.pos = 0
    }
    ow.prototype.readUncompressedLength = function() {
      for (var ww, dw, xw = 0, sw = 0; sw < 32 && this.pos < this.array.length;) {
        if (ww = this.array[this.pos], this.pos += 1, (dw = 127 & ww) << sw >>> sw !== dw) return -1;
        if (xw |= dw << sw, ww < 128) return xw;
        sw += 7
      }
      return -1
    }, ow.prototype.uncompressToBuffer = function(ww) {
      for (var dw, ow, vw, Ow, Ww = this.array, Sw = Ww.length, Cw = this.pos, Hw = 0; Cw < Ww.length;)
        if (dw = Ww[Cw], Cw += 1, 0 === (3 & dw)) {
          if ((ow = 1 + (dw >>> 2)) > 60) {
            if (Cw + 3 >= Sw) return !1;
            vw = ow - 60, ow = 1 + ((ow = Ww[Cw] + (Ww[Cw + 1] << 8) + (Ww[Cw + 2] << 16) + (Ww[Cw + 3] << 24)) & xw[vw]), Cw += vw
          }
          if (Cw + ow > Sw) return !1;
          sw(Ww, Cw, ww, Hw, ow), Cw += ow, Hw += ow
        } else {
          switch (3 & dw) {
            case 1:
              ow = 4 + (dw >>> 2 & 7), Ow = Ww[Cw] + (dw >>> 5 << 8), Cw += 1;
              break;
            case 2:
              if (Cw + 1 >= Sw) return !1;
              ow = 1 + (dw >>> 2), Ow = Ww[Cw] + (Ww[Cw + 1] << 8), Cw += 2;
              break;
            case 3:
              if (Cw + 3 >= Sw) return !1;
              ow = 1 + (dw >>> 2), Ow = Ww[Cw] + (Ww[Cw + 1] << 8) + (Ww[Cw + 2] << 16) + (Ww[Cw + 3] << 24), Cw += 4
          }
          if (0 === Ow || Ow > Hw) return !1;
          Kw(ww, Hw, Ow, ow), Hw += ow
        } return !0
    }, dw.c = ow
  },
  42081: ww => {
    ww.exports = function(ww, dw, xw, sw) {
      var Kw = self || window;
      try {
        try {
          var ow;
          try {
            ow = new Kw.Blob([ww])
          } catch (Sw) {
            (ow = new(Kw.BlobBuilder || Kw.WebKitBlobBuilder || Kw.MozBlobBuilder || Kw.MSBlobBuilder)).append(ww), ow = ow.getBlob()
          }
          var vw = Kw.URL || Kw.webkitURL,
            Ow = vw.createObjectURL(ow),
            Ww = new Kw[dw](Ow, xw);
          return vw.revokeObjectURL(Ow), Ww
        } catch (Sw) {
          return new Kw[dw]("data:application/javascript,".concat(encodeURIComponent(ww)), xw)
        }
      } catch (Sw) {
        if (!sw) throw Error("Inline worker is not supported");
        return new Kw[dw](sw, xw)
      }
    }
  },
  43409: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      g: () => Kw,
      j: () => Sw,
      m: () => mw,
      n: () => vw,
      p: () => Dw
    });
    var sw = xw(43418);
    const Kw = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      ow = [-1, 1, 2, 3, 4, 5, 6, 8],
      vw = ww => {
        if (!ww || ww.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const dw = new sw.b(ww),
          xw = Ow(dw),
          {
            frequencyIndex: Kw,
            sampleRate: vw
          } = Ww(dw),
          Sw = dw.readBits(4);
        let Cw = null;
        Sw >= 1 && Sw <= 7 && (Cw = ow[Sw]);
        let Hw = xw,
          bw = !1,
          mw = vw;
        if (5 === xw || 29 === xw) bw = 29 === xw, mw = Ww(dw).sampleRate, Hw = Ow(dw), 22 === Hw && dw.skipBits(4);
        else
          for (; dw.getBitsLeft() > 15;) {
            const ww = dw.pos;
            if (695 === dw.readBits(11)) {
              5 === Ow(dw) && dw.readBits(1) && (mw = Ww(dw).sampleRate, dw.getBitsLeft() > 11 && 1352 === dw.readBits(11) && (bw = !!dw.readBits(1)));
              break
            }
            dw.pos = ww + 1
          }
        return null !== Cw && Cw > 1 && (bw = !1), {
          objectType: xw,
          coreObjectType: Hw,
          frequencyIndex: Kw,
          channelConfiguration: Sw,
          outputSampleRate: mw,
          outputNumberOfChannels: bw && 1 === Cw ? 2 : Cw
        }
      },
      Ow = ww => {
        const dw = ww.readBits(5);
        return 31 === dw ? 32 + ww.readBits(6) : dw
      },
      Ww = ww => {
        const dw = ww.readBits(4);
        return 15 === dw ? {
          frequencyIndex: dw,
          sampleRate: ww.readBits(24)
        } : {
          frequencyIndex: dw,
          sampleRate: dw < Kw.length ? Kw[dw] : null
        }
      },
      Sw = ww => {
        const dw = 5 === ww.objectType || 29 === ww.objectType,
          xw = 29 === ww.objectType,
          Kw = dw ? ww.outputSampleRate / 2 : ww.outputSampleRate,
          vw = xw ? 1 : ww.outputNumberOfChannels,
          Ow = ow.indexOf(vw);
        if (-1 === Ow) throw new TypeError(`Unsupported number of channels: ${ww.outputNumberOfChannels}`);
        let Ww = 16;
        ww.objectType >= 32 && (Ww += 6), 15 === bw(Kw) && (Ww += 24), dw && (Ww += 9, 15 === bw(ww.outputSampleRate) && (Ww += 24));
        const Sw = Math.ceil(Ww / 8),
          mw = new Uint8Array(Sw),
          Dw = new sw.b(mw);
        return Cw(Dw, ww.objectType), Hw(Dw, Kw), Dw.writeBits(4, Ow), dw && (Hw(Dw, ww.outputSampleRate), Cw(Dw, 2)), Dw.writeBits(3, 0), mw
      },
      Cw = (ww, dw) => {
        dw < 32 ? ww.writeBits(5, dw) : (ww.writeBits(5, 31), ww.writeBits(6, dw - 32))
      },
      Hw = (ww, dw) => {
        const xw = bw(dw);
        ww.writeBits(4, xw), 15 === xw && ww.writeBits(24, dw)
      },
      bw = ww => {
        const dw = Kw.indexOf(ww);
        return -1 === dw ? 15 : dw
      },
      mw = ww => {
        const dw = new Uint8Array(7),
          xw = new sw.b(dw),
          {
            coreObjectType: Kw,
            frequencyIndex: ow,
            channelConfiguration: vw
          } = ww,
          Ow = Kw - 1;
        return xw.writeBits(12, 4095), xw.writeBits(1, 0), xw.writeBits(2, 0), xw.writeBits(1, 1), xw.writeBits(2, Ow), xw.writeBits(4, ow), xw.writeBits(1, 0), xw.writeBits(3, vw), xw.writeBits(1, 0), xw.writeBits(1, 0), xw.writeBits(1, 0), xw.writeBits(1, 0), xw.skipBits(13), xw.writeBits(11, 2047), xw.writeBits(2, 0), {
          header: dw,
          bitstream: xw
        }
      },
      Dw = (ww, dw) => {
        ww.pos = 30, ww.writeBits(13, dw)
      }
  },
  43418: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    class sw {
      constructor(ww) {
        this.bytes = ww, this.pos = 0
      }
      seekToByte(ww) {
        this.pos = 8 * ww
      }
      readBit() {
        const ww = Math.floor(this.pos / 8),
          dw = this.bytes[ww] ?? 0,
          xw = 7 - (7 & this.pos),
          sw = (dw & 1 << xw) >> xw;
        return this.pos++, sw
      }
      readBits(ww) {
        if (1 === ww) return this.readBit();
        let dw = 0;
        for (let xw = 0; xw < ww; xw++) dw <<= 1, dw |= this.readBit();
        return dw
      }
      writeBits(ww, dw) {
        const xw = this.pos + ww;
        for (let sw = this.pos; sw < xw; sw++) {
          const ww = Math.floor(sw / 8);
          let Kw = this.bytes[ww];
          const ow = 7 - (7 & sw);
          Kw &= ~(1 << ow), Kw |= (dw & 1 << xw - sw - 1) >> xw - sw - 1 << ow, this.bytes[ww] = Kw
        }
        this.pos = xw
      }
      copyBits(ww, dw) {
        let xw = 0;
        for (; xw < ww - 7; xw += 8) this.writeBits(8, dw.readBits(8));
        const sw = ww - xw;
        sw > 0 && this.writeBits(sw, dw.readBits(sw))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ww = this.pos / 8,
          dw = this.bytes[ww] ?? 0;
        return this.pos += 8, dw
      }
      skipBits(ww) {
        this.pos += ww
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ww = new sw(this.bytes);
        return ww.pos = this.pos, ww
      }
    }
  },
  43429: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => wd,
      e: () => Ww,
      g: () => dd,
      i: () => Bw,
      m: () => Sw,
      q: () => zw,
      t: () => Yd,
      w: () => Mw,
      z: () => nw,
      D: () => Lw,
      G: () => Nw,
      K: () => uw,
      M: () => Xw,
      Q: () => Rw,
      O: () => Vw,
      R: () => pw,
      U: () => Dw,
      Y: () => Jw,
      _: () => kw,
      cb: () => bw,
      gb: () => mw,
      ib: () => gw,
      jb: () => bd,
      nb: () => sd,
      ob: () => Zw,
      rb: () => ew,
      sb: () => Fw,
      tb: () => Iw,
      ub: () => qw
    });
    var sw = xw(43426),
      Kw = xw(43392),
      ow = xw(43432);
    const vw = [48e3, 44100, 32e3],
      Ow = [24e3, 22050, 16e3];
    var Ww, Sw, Cw = xw(43418),
      Hw = xw(43434);
    ! function(ww) {
      ww[ww.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ww[ww.SLICE_DPA = 2] = "SLICE_DPA", ww[ww.SLICE_DPB = 3] = "SLICE_DPB", ww[ww.SLICE_DPC = 4] = "SLICE_DPC", ww[ww.IDR = 5] = "IDR", ww[ww.SEI = 6] = "SEI", ww[ww.SPS = 7] = "SPS", ww[ww.PPS = 8] = "PPS", ww[ww.AUD = 9] = "AUD", ww[ww.SPS_EXT = 13] = "SPS_EXT"
    }(Ww || (Ww = {})),
    function(ww) {
      ww[ww.RASL_N = 8] = "RASL_N", ww[ww.RASL_R = 9] = "RASL_R", ww[ww.BLA_W_LP = 16] = "BLA_W_LP", ww[ww.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ww[ww.VPS_NUT = 32] = "VPS_NUT", ww[ww.SPS_NUT = 33] = "SPS_NUT", ww[ww.PPS_NUT = 34] = "PPS_NUT", ww[ww.AUD_NUT = 35] = "AUD_NUT", ww[ww.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ww[ww.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Sw || (Sw = {}));
    const bw = function*(ww) {
        let dw = 0,
          xw = -1;
        for (; dw < ww.length - 2;) {
          const sw = ww.indexOf(0, dw);
          if (-1 === sw || sw >= ww.length - 2) break;
          dw = sw;
          let Kw = 0;
          dw + 3 < ww.length && 0 === ww[dw + 1] && 0 === ww[dw + 2] && 1 === ww[dw + 3] ? Kw = 4 : 0 === ww[dw + 1] && 1 === ww[dw + 2] && (Kw = 3), 0 !== Kw ? (-1 !== xw && dw > xw && (yield {
            offset: xw,
            length: dw - xw
          }), xw = dw + Kw, dw = xw) : dw++
        } - 1 !== xw && xw < ww.length && (yield {
          offset: xw,
          length: ww.length - xw
        })
      },
      mw = function*(ww, dw) {
        let xw = 0;
        const sw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
        for (; xw + dw <= ww.length;) {
          let ww;
          1 === dw ? ww = sw.getUint8(xw) : 2 === dw ? ww = sw.getUint16(xw, !1) : 3 === dw ? ww = (0, Kw.zb)(sw, xw, !1) : ((0, Kw.S)(4 === dw), ww = sw.getUint32(xw, !1)), xw += dw, yield {
            offset: xw,
            length: ww
          }, xw += ww
        }
      },
      Dw = ww => 31 & ww,
      Yw = ww => {
        const dw = [],
          xw = ww.length;
        for (let sw = 0; sw < xw; sw++) sw + 2 < xw && 0 === ww[sw] && 0 === ww[sw + 1] && 3 === ww[sw + 2] ? (dw.push(0, 0), sw += 2) : dw.push(ww[sw]);
        return new Uint8Array(dw)
      },
      tw = new Uint8Array([0, 0, 0, 1]),
      Mw = ww => {
        const dw = ww.reduce(((ww, dw) => ww + tw.byteLength + dw.byteLength), 0),
          xw = new Uint8Array(dw);
        let sw = 0;
        for (const Kw of ww) xw.set(tw, sw), sw += tw.byteLength, xw.set(Kw, sw), sw += Kw.byteLength;
        return xw
      },
      nw = (ww, dw) => {
        const xw = ww.reduce(((ww, xw) => ww + dw + xw.byteLength), 0),
          sw = new Uint8Array(xw);
        let ow = 0;
        for (const vw of ww) {
          const ww = new DataView(sw.buffer, sw.byteOffset, sw.byteLength);
          switch (dw) {
            case 1:
              ww.setUint8(ow, vw.byteLength);
              break;
            case 2:
              ww.setUint16(ow, vw.byteLength, !1);
              break;
            case 3:
              (0, Kw.id)(ww, ow, vw.byteLength, !1);
              break;
            case 4:
              ww.setUint32(ow, vw.byteLength, !1)
          }
          ow += dw, sw.set(vw, ow), ow += vw.byteLength
        }
        return sw
      },
      Vw = ww => {
        try {
          const dw = [],
            xw = [],
            sw = [];
          for (const Kw of bw(ww)) {
            const ow = ww.subarray(Kw.offset, Kw.offset + Kw.length),
              vw = Dw(ow[0]);
            vw === Ww.SPS ? dw.push(ow) : vw === Ww.PPS ? xw.push(ow) : vw === Ww.SPS_EXT && sw.push(ow)
          }
          if (0 === dw.length) return null;
          if (0 === xw.length) return null;
          const ow = dw[0],
            vw = yw(ow);
          (0, Kw.S)(null !== vw);
          const Ow = 100 === vw.profileIdc || 110 === vw.profileIdc || 122 === vw.profileIdc || 144 === vw.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: vw.profileIdc,
            profileCompatibility: vw.constraintFlags,
            avcLevelIndication: vw.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: dw,
            pictureParameterSets: xw,
            chromaFormat: Ow ? vw.chromaFormatIdc : null,
            bitDepthLumaMinus8: Ow ? vw.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Ow ? vw.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Ow ? sw : null
          }
        } catch (dw) {
          return ow.d._error("Error building AVC Decoder Configuration Record:", dw), null
        }
      },
      Iw = ww => {
        const dw = [];
        dw.push(ww.configurationVersion), dw.push(ww.avcProfileIndication), dw.push(ww.profileCompatibility), dw.push(ww.avcLevelIndication), dw.push(252 | 3 & ww.lengthSizeMinusOne), dw.push(224 | 31 & ww.sequenceParameterSets.length);
        for (const xw of ww.sequenceParameterSets) {
          const ww = xw.byteLength;
          dw.push(ww >> 8), dw.push(255 & ww);
          for (let sw = 0; sw < ww; sw++) dw.push(xw[sw])
        }
        dw.push(ww.pictureParameterSets.length);
        for (const xw of ww.pictureParameterSets) {
          const ww = xw.byteLength;
          dw.push(ww >> 8), dw.push(255 & ww);
          for (let sw = 0; sw < ww; sw++) dw.push(xw[sw])
        }
        if ((100 === ww.avcProfileIndication || 110 === ww.avcProfileIndication || 122 === ww.avcProfileIndication || 144 === ww.avcProfileIndication) && null !== ww.chromaFormat) {
          (0, Kw.S)(null !== ww.bitDepthLumaMinus8), (0, Kw.S)(null !== ww.bitDepthChromaMinus8), (0, Kw.S)(null !== ww.sequenceParameterSetExt), dw.push(252 | 3 & ww.chromaFormat), dw.push(248 | 7 & ww.bitDepthLumaMinus8), dw.push(248 | 7 & ww.bitDepthChromaMinus8), dw.push(ww.sequenceParameterSetExt.length);
          for (const xw of ww.sequenceParameterSetExt) {
            const ww = xw.byteLength;
            dw.push(ww >> 8), dw.push(255 & ww);
            for (let sw = 0; sw < ww; sw++) dw.push(xw[sw])
          }
        }
        return new Uint8Array(dw)
      },
      Nw = ww => {
        try {
          const dw = (0, Kw.qd)(ww);
          let xw = 0;
          const sw = dw.getUint8(xw++),
            ow = dw.getUint8(xw++),
            vw = dw.getUint8(xw++),
            Ow = dw.getUint8(xw++),
            Ww = 3 & dw.getUint8(xw++),
            Sw = 31 & dw.getUint8(xw++),
            Cw = [];
          for (let Kw = 0; Kw < Sw; Kw++) {
            const sw = dw.getUint16(xw, !1);
            xw += 2, Cw.push(ww.subarray(xw, xw + sw)), xw += sw
          }
          const Hw = dw.getUint8(xw++),
            bw = [];
          for (let Kw = 0; Kw < Hw; Kw++) {
            const sw = dw.getUint16(xw, !1);
            xw += 2, bw.push(ww.subarray(xw, xw + sw)), xw += sw
          }
          const mw = {
            configurationVersion: sw,
            avcProfileIndication: ow,
            profileCompatibility: vw,
            avcLevelIndication: Ow,
            lengthSizeMinusOne: Ww,
            sequenceParameterSets: Cw,
            pictureParameterSets: bw,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === ow || 110 === ow || 122 === ow || 144 === ow) && xw + 4 <= ww.length) {
            const sw = 3 & dw.getUint8(xw++),
              Kw = 7 & dw.getUint8(xw++),
              ow = 7 & dw.getUint8(xw++),
              vw = dw.getUint8(xw++);
            mw.chromaFormat = sw, mw.bitDepthLumaMinus8 = Kw, mw.bitDepthChromaMinus8 = ow;
            const Ow = [];
            for (let Ww = 0; Ww < vw; Ww++) {
              const sw = dw.getUint16(xw, !1);
              xw += 2, Ow.push(ww.subarray(xw, xw + sw)), xw += sw
            }
            mw.sequenceParameterSetExt = Ow
          }
          return mw
        } catch (dw) {
          return ow.d._error("Error deserializing AVC Decoder Configuration Record:", dw), null
        }
      },
      Pw = {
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
      yw = ww => {
        try {
          const dw = Yw(ww),
            xw = new Cw.b(dw);
          xw.skipBits(1), xw.skipBits(2);
          if (7 !== xw.readBits(5)) return null;
          const ow = xw.readAlignedByte(),
            vw = xw.readAlignedByte(),
            Ow = xw.readAlignedByte();
          (0, Kw.Gc)(xw);
          let Ww = 1,
            Sw = 0,
            Hw = 0,
            bw = 0;
          if (100 === ow || 110 === ow || 122 === ow || 244 === ow || 44 === ow || 83 === ow || 86 === ow || 118 === ow || 128 === ow) {
            Ww = (0, Kw.Gc)(xw), 3 === Ww && (bw = xw.readBits(1)), Sw = (0, Kw.Gc)(xw), Hw = (0, Kw.Gc)(xw), xw.skipBits(1);
            if (xw.readBits(1))
              for (let ww = 0; ww < (3 !== Ww ? 8 : 12); ww++) {
                if (xw.readBits(1)) {
                  const dw = ww < 6 ? 16 : 64;
                  let sw = 8,
                    ow = 8;
                  for (let ww = 0; ww < dw; ww++) {
                    if (0 !== ow) {
                      ow = (sw + (0, Kw.Hc)(xw) + 256) % 256
                    }
                    sw = 0 === ow ? sw : ow
                  }
                }
              }
          }(0, Kw.Gc)(xw);
          const mw = (0, Kw.Gc)(xw);
          if (0 === mw)(0, Kw.Gc)(xw);
          else if (1 === mw) {
            xw.skipBits(1), (0, Kw.Hc)(xw), (0, Kw.Hc)(xw);
            const ww = (0, Kw.Gc)(xw);
            for (let dw = 0; dw < ww; dw++)(0, Kw.Hc)(xw)
          }(0, Kw.Gc)(xw), xw.skipBits(1);
          const Dw = (0, Kw.Gc)(xw),
            tw = (0, Kw.Gc)(xw),
            Mw = 16 * (Dw + 1),
            nw = 16 * (tw + 1);
          let Vw = Mw,
            Iw = nw;
          const Nw = xw.readBits(1);
          Nw || xw.skipBits(1), xw.skipBits(1);
          if (xw.readBits(1)) {
            const ww = (0, Kw.Gc)(xw),
              dw = (0, Kw.Gc)(xw),
              sw = (0, Kw.Gc)(xw),
              ow = (0, Kw.Gc)(xw);
            let vw, Ow;
            if (0 === (0 === bw ? Ww : 0)) vw = 1, Ow = 2 - Nw;
            else {
              vw = 3 === Ww ? 1 : 2, Ow = (1 === Ww ? 2 : 1) * (2 - Nw)
            }
            Vw -= vw * (ww + dw), Iw -= Ow * (sw + ow)
          }
          let yw = 2,
            fw = 2,
            Jw = 2,
            pw = 0,
            Tw = {
              num: 1,
              den: 1
            },
            Uw = null,
            iw = null,
            aw = null,
            Aw = null;
          const jw = xw.pos;
          if (xw.readBits(1)) {
            if (xw.readBits(1)) {
              const ww = xw.readBits(8);
              if (255 === ww) Tw = {
                num: xw.readBits(16),
                den: xw.readBits(16)
              };
              else {
                const dw = Pw[ww];
                dw && (Tw = dw)
              }
            }
            xw.readBits(1) && xw.skipBits(1);
            if (xw.readBits(1)) {
              xw.skipBits(3), pw = xw.readBits(1);
              xw.readBits(1) && (yw = xw.readBits(8), fw = xw.readBits(8), Jw = xw.readBits(8))
            }
            xw.readBits(1) && ((0, Kw.Gc)(xw), (0, Kw.Gc)(xw));
            xw.readBits(1) && (xw.skipBits(32), xw.skipBits(32), xw.skipBits(1));
            const ww = xw.readBits(1);
            ww && Ew(xw);
            const dw = xw.readBits(1);
            dw && Ew(xw), (ww || dw) && xw.skipBits(1), xw.skipBits(1), aw = xw.pos, Aw = xw.readBits(1), Aw && (xw.skipBits(1), (0, Kw.Gc)(xw), (0, Kw.Gc)(xw), (0, Kw.Gc)(xw), (0, Kw.Gc)(xw), Uw = (0, Kw.Gc)(xw), iw = (0, Kw.Gc)(xw))
          }
          if (null === Uw) {
            (0, Kw.S)(null === iw);
            if (44 !== ow && 86 !== ow && 100 !== ow && 110 !== ow && 122 !== ow && 244 !== ow || !(16 & vw)) {
              const ww = Dw + 1,
                dw = (2 - Nw) * (tw + 1),
                xw = sw.g.find((ww => ww.level >= Ow)) ?? (0, Kw.pc)(sw.g),
                ow = Math.min(Math.floor(xw.maxDpbMbs / (ww * dw)), 16);
              Uw = ow, iw = ow
            } else Uw = 0, iw = 0
          }
          return (0, Kw.S)(null !== iw), {
            emulationUnpreventedBytes: dw,
            profileIdc: ow,
            constraintFlags: vw,
            levelIdc: Ow,
            frameMbsOnlyFlag: Nw,
            chromaFormatIdc: Ww,
            bitDepthLumaMinus8: Sw,
            bitDepthChromaMinus8: Hw,
            codedWidth: Mw,
            codedHeight: nw,
            displayWidth: Vw,
            displayHeight: Iw,
            pixelAspectRatio: Tw,
            colourPrimaries: yw,
            matrixCoefficients: Jw,
            transferCharacteristics: fw,
            fullRangeFlag: pw,
            numReorderFrames: Uw,
            maxDecFrameBuffering: iw,
            vuiParametersFlagBitOffset: jw,
            bitstreamRestrictionFlagBitOffset: aw,
            bitstreamRestrictionFlag: Aw
          }
        } catch (dw) {
          return ow.d._error("Error parsing AVC SPS:", dw), null
        }
      },
      Ew = ww => {
        const dw = (0, Kw.Gc)(ww);
        ww.skipBits(4), ww.skipBits(4);
        for (let xw = 0; xw <= dw; xw++)(0, Kw.Gc)(ww), (0, Kw.Gc)(ww), ww.skipBits(1);
        ww.skipBits(5), ww.skipBits(5), ww.skipBits(5), ww.skipBits(5)
      },
      fw = (ww, dw) => {
        if (dw.description) {
          const xw = 3 & (0, Kw.rd)(dw.description)[21];
          return mw(ww, xw + 1)
        }
        return bw(ww)
      },
      Jw = ww => ww >> 1 & 63,
      pw = ww => {
        try {
          const dw = [],
            xw = [],
            sw = [],
            vw = [];
          for (const Kw of bw(ww)) {
            const ow = ww.subarray(Kw.offset, Kw.offset + Kw.length),
              Ow = Jw(ow[0]);
            Ow === Sw.VPS_NUT ? dw.push(ow) : Ow === Sw.SPS_NUT ? xw.push(ow) : Ow === Sw.PPS_NUT ? sw.push(ow) : Ow !== Sw.PREFIX_SEI_NUT && Ow !== Sw.SUFFIX_SEI_NUT || vw.push(ow)
          }
          if (0 === xw.length || 0 === sw.length) return null;
          const Ow = (ww => {
            try {
              const dw = new Cw.b(Yw(ww));
              dw.skipBits(16), dw.readBits(4);
              const xw = dw.readBits(3),
                sw = dw.readBits(1),
                {
                  general_profile_space: ow,
                  general_tier_flag: vw,
                  general_profile_idc: Ow,
                  general_profile_compatibility_flags: Ww,
                  general_constraint_indicator_flags: Sw,
                  general_level_idc: Hw
                } = Tw(dw, xw);
              (0, Kw.Gc)(dw);
              const bw = (0, Kw.Gc)(dw);
              let mw = 0;
              3 === bw && (mw = dw.readBits(1));
              const Dw = (0, Kw.Gc)(dw),
                tw = (0, Kw.Gc)(dw);
              let Mw = Dw,
                nw = tw;
              if (dw.readBits(1)) {
                const ww = (0, Kw.Gc)(dw),
                  xw = (0, Kw.Gc)(dw),
                  sw = (0, Kw.Gc)(dw),
                  ow = (0, Kw.Gc)(dw);
                let vw = 1,
                  Ow = 1;
                const Ww = 0 === mw ? bw : 0;
                1 === Ww ? (vw = 2, Ow = 2) : 2 === Ww && (vw = 2, Ow = 1), Mw -= (ww + xw) * vw, nw -= (sw + ow) * Ow
              }
              const Vw = (0, Kw.Gc)(dw),
                Iw = (0, Kw.Gc)(dw);
              (0, Kw.Gc)(dw);
              const Nw = dw.readBits(1);
              let Pw = 0;
              for (let ww = Nw ? 0 : xw; ww <= xw; ww++)(0, Kw.Gc)(dw), Pw = (0, Kw.Gc)(dw), (0, Kw.Gc)(dw);
              (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), dw.readBits(1) && dw.readBits(1) && Uw(dw), dw.skipBits(1), dw.skipBits(1), dw.readBits(1) && (dw.skipBits(4), dw.skipBits(4), (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), dw.skipBits(1));
              const yw = (0, Kw.Gc)(dw);
              if (iw(dw, yw), dw.readBits(1)) {
                const ww = (0, Kw.Gc)(dw);
                for (let xw = 0; xw < ww; xw++)(0, Kw.Gc)(dw), dw.skipBits(1)
              }
              dw.skipBits(1), dw.skipBits(1);
              let Ew = 2,
                fw = 2,
                Jw = 2,
                pw = 0,
                aw = 0,
                jw = {
                  num: 1,
                  den: 1
                };
              if (dw.readBits(1)) {
                const ww = Aw(dw, xw);
                jw = ww.pixelAspectRatio, Ew = ww.colourPrimaries, fw = ww.transferCharacteristics, Jw = ww.matrixCoefficients, pw = ww.fullRangeFlag, aw = ww.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Mw,
                displayHeight: nw,
                pixelAspectRatio: jw,
                colourPrimaries: Ew,
                transferCharacteristics: fw,
                matrixCoefficients: Jw,
                fullRangeFlag: pw,
                maxDecFrameBuffering: Pw + 1,
                spsMaxSubLayersMinus1: xw,
                spsTemporalIdNestingFlag: sw,
                generalProfileSpace: ow,
                generalTierFlag: vw,
                generalProfileIdc: Ow,
                generalProfileCompatibilityFlags: Ww,
                generalConstraintIndicatorFlags: Sw,
                generalLevelIdc: Hw,
                chromaFormatIdc: bw,
                bitDepthLumaMinus8: Vw,
                bitDepthChromaMinus8: Iw,
                minSpatialSegmentationIdc: aw
              }
            } catch (dw) {
              return ow.d._error("Error parsing HEVC SPS:", dw), null
            }
          })(xw[0]);
          if (!Ow) return null;
          let Ww = 0;
          if (sw.length > 0) {
            const ww = sw[0],
              dw = new Cw.b(Yw(ww));
            dw.skipBits(16), (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), dw.skipBits(1), dw.skipBits(1), dw.skipBits(3), dw.skipBits(1), dw.skipBits(1), (0, Kw.Gc)(dw), (0, Kw.Gc)(dw), (0, Kw.Hc)(dw), dw.skipBits(1), dw.skipBits(1), dw.readBits(1) && (0, Kw.Gc)(dw), (0, Kw.Hc)(dw), (0, Kw.Hc)(dw), dw.skipBits(1), dw.skipBits(1), dw.skipBits(1), dw.skipBits(1);
            const xw = dw.readBits(1),
              ow = dw.readBits(1);
            Ww = xw || ow ? xw && !ow ? 2 : !xw && ow ? 3 : 0 : 0
          }
          const Hw = [...dw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sw.VPS_NUT,
            nalUnits: dw
          }] : [], ...xw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sw.SPS_NUT,
            nalUnits: xw
          }] : [], ...sw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sw.PPS_NUT,
            nalUnits: sw
          }] : [], ...vw.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Jw(vw[0][0]),
            nalUnits: vw
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Ow.generalProfileSpace,
            generalTierFlag: Ow.generalTierFlag,
            generalProfileIdc: Ow.generalProfileIdc,
            generalProfileCompatibilityFlags: Ow.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Ow.generalConstraintIndicatorFlags,
            generalLevelIdc: Ow.generalLevelIdc,
            minSpatialSegmentationIdc: Ow.minSpatialSegmentationIdc,
            parallelismType: Ww,
            chromaFormatIdc: Ow.chromaFormatIdc,
            bitDepthLumaMinus8: Ow.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Ow.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Ow.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Ow.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Hw
          }
        } catch (dw) {
          return ow.d._error("Error building HEVC Decoder Configuration Record:", dw), null
        }
      },
      Tw = (ww, dw) => {
        const xw = ww.readBits(2),
          sw = ww.readBits(1),
          Kw = ww.readBits(5);
        let ow = 0;
        for (let Cw = 0; Cw < 32; Cw++) ow = ow << 1 | ww.readBits(1);
        const vw = new Uint8Array(6);
        for (let Cw = 0; Cw < 6; Cw++) vw[Cw] = ww.readBits(8);
        const Ow = ww.readBits(8),
          Ww = [],
          Sw = [];
        for (let Cw = 0; Cw < dw; Cw++) Ww.push(ww.readBits(1)), Sw.push(ww.readBits(1));
        if (dw > 0)
          for (let Cw = dw; Cw < 8; Cw++) ww.skipBits(2);
        for (let Cw = 0; Cw < dw; Cw++) Ww[Cw] && ww.skipBits(88), Sw[Cw] && ww.skipBits(8);
        return {
          general_profile_space: xw,
          general_tier_flag: sw,
          general_profile_idc: Kw,
          general_profile_compatibility_flags: ow,
          general_constraint_indicator_flags: vw,
          general_level_idc: Ow
        }
      },
      Uw = ww => {
        for (let dw = 0; dw < 4; dw++)
          for (let xw = 0; xw < (3 === dw ? 2 : 6); xw++) {
            if (ww.readBits(1)) {
              const xw = Math.min(64, 1 << 4 + (dw << 1));
              dw > 1 && (0, Kw.Hc)(ww);
              for (let dw = 0; dw < xw; dw++)(0, Kw.Hc)(ww)
            } else(0, Kw.Gc)(ww)
          }
      },
      iw = (ww, dw) => {
        const xw = [];
        for (let sw = 0; sw < dw; sw++) xw[sw] = aw(ww, sw, dw, xw)
      },
      aw = (ww, dw, xw, sw) => {
        let ow = 0,
          vw = 0,
          Ow = 0;
        if (0 !== dw && (vw = ww.readBits(1)), vw) {
          if (dw === xw) {
            Ow = dw - ((0, Kw.Gc)(ww) + 1)
          } else Ow = dw - 1;
          ww.readBits(1), (0, Kw.Gc)(ww);
          const vw = sw[Ow] ?? 0;
          for (let dw = 0; dw <= vw; dw++) {
            ww.readBits(1) || ww.readBits(1)
          }
          ow = sw[Ow]
        } else {
          const dw = (0, Kw.Gc)(ww),
            xw = (0, Kw.Gc)(ww);
          for (let sw = 0; sw < dw; sw++)(0, Kw.Gc)(ww), ww.readBits(1);
          for (let sw = 0; sw < xw; sw++)(0, Kw.Gc)(ww), ww.readBits(1);
          ow = dw + xw
        }
        return ow
      },
      Aw = (ww, dw) => {
        let xw = 2,
          sw = 2,
          ow = 2,
          vw = 0,
          Ow = 0,
          Ww = {
            num: 1,
            den: 1
          };
        if (ww.readBits(1)) {
          const dw = ww.readBits(8);
          if (255 === dw) Ww = {
            num: ww.readBits(16),
            den: ww.readBits(16)
          };
          else {
            const ww = Pw[dw];
            ww && (Ww = ww)
          }
        }
        return ww.readBits(1) && ww.readBits(1), ww.readBits(1) && (ww.readBits(3), vw = ww.readBits(1), ww.readBits(1) && (xw = ww.readBits(8), sw = ww.readBits(8), ow = ww.readBits(8))), ww.readBits(1) && ((0, Kw.Gc)(ww), (0, Kw.Gc)(ww)), ww.readBits(1), ww.readBits(1), ww.readBits(1), ww.readBits(1) && ((0, Kw.Gc)(ww), (0, Kw.Gc)(ww), (0, Kw.Gc)(ww), (0, Kw.Gc)(ww)), ww.readBits(1) && (ww.readBits(32), ww.readBits(32), ww.readBits(1) && (0, Kw.Gc)(ww), ww.readBits(1) && jw(ww, !0, dw)), ww.readBits(1) && (ww.readBits(1), ww.readBits(1), ww.readBits(1), Ow = (0, Kw.Gc)(ww), (0, Kw.Gc)(ww), (0, Kw.Gc)(ww), (0, Kw.Gc)(ww), (0, Kw.Gc)(ww)), {
          pixelAspectRatio: Ww,
          colourPrimaries: xw,
          transferCharacteristics: sw,
          matrixCoefficients: ow,
          fullRangeFlag: vw,
          minSpatialSegmentationIdc: Ow
        }
      },
      jw = (ww, dw, xw) => {
        let sw = !1,
          ow = !1,
          vw = !1;
        dw && (sw = 1 === ww.readBits(1), ow = 1 === ww.readBits(1), (sw || ow) && (vw = 1 === ww.readBits(1), vw && (ww.readBits(8), ww.readBits(5), ww.readBits(1), ww.readBits(5)), ww.readBits(4), ww.readBits(4), vw && ww.readBits(4), ww.readBits(5), ww.readBits(5), ww.readBits(5)));
        for (let Ow = 0; Ow <= xw; Ow++) {
          let dw = !0;
          1 === ww.readBits(1) || (dw = 1 === ww.readBits(1));
          let xw = !1;
          dw ? (0, Kw.Gc)(ww) : xw = 1 === ww.readBits(1);
          let Ow = 1;
          if (!xw) {
            Ow = (0, Kw.Gc)(ww) + 1
          }
          sw && hw(ww, Ow, vw), ow && hw(ww, Ow, vw)
        }
      },
      hw = (ww, dw, xw) => {
        for (let sw = 0; sw < dw; sw++)(0, Kw.Gc)(ww), (0, Kw.Gc)(ww), xw && ((0, Kw.Gc)(ww), (0, Kw.Gc)(ww)), ww.readBits(1)
      },
      qw = ww => {
        const dw = [];
        dw.push(ww.configurationVersion), dw.push((3 & ww.generalProfileSpace) << 6 | (1 & ww.generalTierFlag) << 5 | 31 & ww.generalProfileIdc), dw.push(ww.generalProfileCompatibilityFlags >>> 24 & 255), dw.push(ww.generalProfileCompatibilityFlags >>> 16 & 255), dw.push(ww.generalProfileCompatibilityFlags >>> 8 & 255), dw.push(255 & ww.generalProfileCompatibilityFlags), dw.push(...ww.generalConstraintIndicatorFlags), dw.push(255 & ww.generalLevelIdc), dw.push(240 | ww.minSpatialSegmentationIdc >> 8 & 15), dw.push(255 & ww.minSpatialSegmentationIdc), dw.push(252 | 3 & ww.parallelismType), dw.push(252 | 3 & ww.chromaFormatIdc), dw.push(248 | 7 & ww.bitDepthLumaMinus8), dw.push(248 | 7 & ww.bitDepthChromaMinus8), dw.push(ww.avgFrameRate >> 8 & 255), dw.push(255 & ww.avgFrameRate), dw.push((3 & ww.constantFrameRate) << 6 | (7 & ww.numTemporalLayers) << 3 | (1 & ww.temporalIdNested) << 2 | 3 & ww.lengthSizeMinusOne), dw.push(255 & ww.arrays.length);
        for (const xw of ww.arrays) {
          dw.push((1 & xw.arrayCompleteness) << 7 | 63 & xw.nalUnitType), dw.push(xw.nalUnits.length >> 8 & 255), dw.push(255 & xw.nalUnits.length);
          for (const ww of xw.nalUnits) {
            dw.push(ww.length >> 8 & 255), dw.push(255 & ww.length);
            for (let xw = 0; xw < ww.length; xw++) dw.push(ww[xw])
          }
        }
        return new Uint8Array(dw)
      },
      uw = ww => {
        try {
          const dw = (0, Kw.qd)(ww);
          let xw = 0;
          const sw = dw.getUint8(xw++),
            ow = dw.getUint8(xw++),
            vw = ow >> 6 & 3,
            Ow = ow >> 5 & 1,
            Ww = 31 & ow,
            Sw = dw.getUint32(xw, !1);
          xw += 4;
          const Cw = ww.subarray(xw, xw + 6);
          xw += 6;
          const Hw = dw.getUint8(xw++),
            bw = (15 & dw.getUint8(xw++)) << 8 | dw.getUint8(xw++),
            mw = 3 & dw.getUint8(xw++),
            Dw = 3 & dw.getUint8(xw++),
            Yw = 7 & dw.getUint8(xw++),
            tw = 7 & dw.getUint8(xw++),
            Mw = dw.getUint16(xw, !1);
          xw += 2;
          const nw = dw.getUint8(xw++),
            Vw = nw >> 6 & 3,
            Iw = nw >> 3 & 7,
            Nw = nw >> 2 & 1,
            Pw = 3 & nw,
            yw = dw.getUint8(xw++),
            Ew = [];
          for (let Kw = 0; Kw < yw; Kw++) {
            const sw = dw.getUint8(xw++),
              Kw = sw >> 7 & 1,
              ow = 63 & sw,
              vw = dw.getUint16(xw, !1);
            xw += 2;
            const Ow = [];
            for (let Ww = 0; Ww < vw; Ww++) {
              const sw = dw.getUint16(xw, !1);
              xw += 2, Ow.push(ww.subarray(xw, xw + sw)), xw += sw
            }
            Ew.push({
              arrayCompleteness: Kw,
              nalUnitType: ow,
              nalUnits: Ow
            })
          }
          return {
            configurationVersion: sw,
            generalProfileSpace: vw,
            generalTierFlag: Ow,
            generalProfileIdc: Ww,
            generalProfileCompatibilityFlags: Sw,
            generalConstraintIndicatorFlags: Cw,
            generalLevelIdc: Hw,
            minSpatialSegmentationIdc: bw,
            parallelismType: mw,
            chromaFormatIdc: Dw,
            bitDepthLumaMinus8: Yw,
            bitDepthChromaMinus8: tw,
            avgFrameRate: Mw,
            constantFrameRate: Vw,
            numTemporalLayers: Iw,
            temporalIdNested: Nw,
            lengthSizeMinusOne: Pw,
            arrays: Ew
          }
        } catch (dw) {
          return ow.d._error("Error deserializing HEVC Decoder Configuration Record:", dw), null
        }
      };
    var rw;
    ! function(ww) {
      ww[ww.audAllowed = 0] = "audAllowed", ww[ww.beforeFirstVcl = 1] = "beforeFirstVcl", ww[ww.afterFirstVcl = 2] = "afterFirstVcl", ww[ww.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ww[ww.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(rw || (rw = {}));
    const lw = {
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
      kw = ww => {
        const dw = new Cw.b(ww);
        if (2 !== dw.readBits(2)) return null;
        const xw = dw.readBits(1),
          ow = (dw.readBits(1) << 1) + xw;
        3 === ow && dw.skipBits(1);
        if (1 === dw.readBits(1)) return null;
        if (0 !== dw.readBits(1)) return null;
        dw.skipBits(2);
        if (4817730 !== dw.readBits(24)) return null;
        let vw = 8;
        if (ow >= 2) {
          vw = dw.readBits(1) ? 12 : 10
        }
        const Ow = dw.readBits(3);
        let Ww = 0,
          Sw = 0;
        if (7 !== Ow) {
          if (Sw = dw.readBits(1), 1 === ow || 3 === ow) {
            const ww = dw.readBits(1),
              xw = dw.readBits(1);
            Ww = ww || xw ? ww && !xw ? 2 : 1 : 3, dw.skipBits(1)
          } else Ww = 1
        } else Ww = 3, Sw = 1;
        const Hw = (dw.readBits(16) + 1) * (dw.readBits(16) + 1);
        let bw = (0, Kw.pc)(sw.v).level;
        for (const Kw of sw.v)
          if (Hw <= Kw.maxPictureSize) {
            bw = Kw.level;
            break
          } const mw = lw[Ow];
        return {
          profile: ow,
          level: bw,
          bitDepth: vw,
          chromaSubsampling: Ww,
          videoFullRangeFlag: Sw,
          colourPrimaries: mw?.colourPrimaries ?? 2,
          transferCharacteristics: mw?.transferCharacteristics ?? 2,
          matrixCoefficients: mw?.matrixCoefficients ?? 2
        }
      },
      Qw = function*(ww) {
        const dw = new Cw.b(ww),
          xw = () => {
            let ww = 0;
            for (let xw = 0; xw < 8; xw++) {
              const sw = dw.readAlignedByte();
              if (ww += (127 & sw) * 2 ** (7 * xw), !(128 & sw)) break;
              if (7 === xw && 128 & sw) return null
            }
            return ww > 2 ** 32 - 1 ? null : ww
          };
        for (; dw.getBitsLeft() >= 8;) {
          dw.skipBits(1);
          const sw = dw.readBits(4),
            ow = dw.readBits(1),
            vw = dw.readBits(1);
          let Ow;
          if (dw.skipBits(1), ow && dw.skipBits(8), vw) {
            const ww = xw();
            if (null === ww) return;
            Ow = ww
          } else Ow = Math.floor(dw.getBitsLeft() / 8);
          (0, Kw.S)(dw.pos % 8 === 0), yield {
            type: sw,
            data: ww.subarray(dw.pos / 8, dw.pos / 8 + Ow)
          }, dw.skipBits(8 * Ow)
        }
      },
      Rw = ww => {
        for (const {
            type: dw,
            data: xw
          }
          of Qw(ww)) {
          if (1 !== dw) continue;
          const ww = new Cw.b(xw),
            sw = ww.readBits(3),
            Kw = (ww.readBits(1), ww.readBits(1));
          let ow = 0,
            vw = 0,
            Ow = 0;
          if (Kw) ow = ww.readBits(5);
          else {
            let dw = 0;
            if (ww.readBits(1)) {
              ww.skipBits(32), ww.skipBits(32);
              if (ww.readBits(1)) {
                let dw = 0;
                for (; dw < 32 && !ww.readBits(1);) dw++;
                dw < 32 && ww.skipBits(dw)
              }
              dw = ww.readBits(1), dw && (Ow = ww.readBits(5), ww.skipBits(32), ww.skipBits(5), ww.skipBits(5))
            }
            const xw = ww.readBits(1),
              sw = ww.readBits(5);
            for (let Kw = 0; Kw <= sw; Kw++) {
              ww.skipBits(12);
              const sw = ww.readBits(5);
              if (0 === Kw && (ow = sw), sw > 7) {
                const dw = ww.readBits(1);
                0 === Kw && (vw = dw)
              }
              if (dw) {
                if (ww.readBits(1)) {
                  const dw = Ow + 1;
                  ww.skipBits(dw), ww.skipBits(dw), ww.skipBits(1)
                }
              }
              if (xw) {
                ww.readBits(1) && ww.skipBits(4)
              }
            }
          }
          const Ww = ww.readBits(4),
            Sw = ww.readBits(4),
            Hw = Ww + 1;
          ww.skipBits(Hw);
          const bw = Sw + 1;
          ww.skipBits(bw);
          let mw = 0;
          if (mw = Kw ? 0 : ww.readBits(1), mw && (ww.skipBits(4), ww.skipBits(3)), ww.skipBits(1), ww.skipBits(1), ww.skipBits(1), !Kw) {
            ww.skipBits(1), ww.skipBits(1), ww.skipBits(1), ww.skipBits(1);
            const dw = ww.readBits(1);
            dw && (ww.skipBits(1), ww.skipBits(1));
            let xw = 0;
            if (xw = ww.readBits(1) ? 2 : ww.readBits(1), xw > 0) {
              ww.readBits(1) || ww.skipBits(1)
            }
            dw && ww.skipBits(3)
          }
          ww.skipBits(1), ww.skipBits(1), ww.skipBits(1);
          const Dw = ww.readBits(1);
          let Yw = 8;
          if (2 === sw && Dw) {
            Yw = ww.readBits(1) ? 12 : 10
          } else sw <= 2 && (Yw = Dw ? 10 : 8);
          let tw = 0;
          1 !== sw && (tw = ww.readBits(1));
          let Mw = 2,
            nw = 2,
            Vw = 2;
          ww.readBits(1) && (Mw = ww.readBits(8), nw = ww.readBits(8), Vw = ww.readBits(8));
          let Iw = 0,
            Nw = 1,
            Pw = 1,
            yw = 0;
          return tw ? Iw = ww.readBits(1) : 1 === Mw && 13 === nw && 0 === Vw ? (Iw = 1, Nw = 0, Pw = 0) : (Iw = ww.readBits(1), 0 === sw ? (Nw = 1, Pw = 1) : 1 === sw ? (Nw = 0, Pw = 0) : 12 === Yw ? (Nw = ww.readBits(1), Pw = Nw ? ww.readBits(1) : 0) : (Nw = 1, Pw = 0), Nw && Pw && (yw = ww.readBits(2))), {
            profile: sw,
            level: ow,
            tier: vw,
            bitDepth: Yw,
            monochrome: tw,
            chromaSubsamplingX: Nw,
            chromaSubsamplingY: Pw,
            chromaSamplePosition: yw,
            videoFullRangeFlag: Iw,
            colourPrimaries: Mw,
            transferCharacteristics: nw,
            matrixCoefficients: Vw
          }
        }
        return null
      },
      zw = ww => 2 !== ww.colourPrimaries || 2 !== ww.transferCharacteristics || 2 !== ww.matrixCoefficients,
      ew = ww => {
        const dw = (0, Kw.qd)(ww),
          xw = dw.getUint8(9),
          sw = dw.getUint16(10, !0),
          ow = dw.getUint32(12, !0),
          vw = dw.getInt16(16, !0),
          Ow = dw.getUint8(18);
        let Ww = null;
        return Ow && (Ww = ww.subarray(19, 21 + xw)), {
          outputChannelCount: xw,
          preSkip: sw,
          inputSampleRate: ow,
          outputGain: vw,
          channelMappingFamily: Ow,
          channelMappingTable: Ww
        }
      },
      Gw = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Fw = ww => {
        const dw = ww[0] >> 3,
          xw = 3 & ww[0];
        let sw;
        return sw = 0 === xw ? 1 : 1 === xw || 2 === xw ? 2 : 63 & ww[1], {
          durationInSamples: Gw[dw] * sw
        }
      },
      Zw = ww => {
        if (ww.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ww[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ww.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const dw = ww.length,
          xw = new Uint8Array(dw);
        for (let Cw = 0; Cw < dw; Cw++) xw[Cw] = ww[dw - 1 - Cw];
        const sw = new Cw.b(xw);
        let Kw = 0;
        for (; sw.getBitsLeft() > 97;)
          if (1 === sw.readBits(1)) {
            Kw = sw.pos;
            break
          } if (0 === Kw) throw new Error("Invalid Setup header: framing bit not found.");
        let ow = 0,
          vw = !1,
          Ow = 0;
        for (; sw.getBitsLeft() >= 97;) {
          const ww = sw.pos,
            dw = sw.readBits(8),
            xw = sw.readBits(16),
            Kw = sw.readBits(16);
          if (dw > 63 || 0 !== xw || 0 !== Kw) {
            sw.pos = ww;
            break
          }
          if (sw.skipBits(1), ow++, ow > 64) break;
          sw.clone().readBits(6) + 1 === ow && (vw = !0, Ow = ow)
        }
        if (!vw) throw new Error("Invalid Setup header: mode header not found.");
        if (Ow > 63) throw new Error(`Unsupported mode count: ${Ow}.`);
        const Ww = Ow;
        sw.pos = 0, sw.skipBits(Kw);
        const Sw = Array(Ww).fill(0);
        for (let Cw = Ww - 1; Cw >= 0; Cw--) sw.skipBits(40), Sw[Cw] = sw.readBits(1);
        return {
          modeBlockflags: Sw
        }
      },
      Xw = (ww, dw, xw) => {
        switch (ww) {
          case "avc":
            for (const ww of ((ww, dw) => {
                if (dw.description) {
                  const xw = 3 & (0, Kw.rd)(dw.description)[4];
                  return mw(ww, xw + 1)
                }
                return bw(ww)
              })(xw, dw)) {
              const dw = xw[ww.offset],
                sw = Dw(dw);
              if (sw >= Ww.NON_IDR_SLICE && sw <= Ww.SLICE_DPC) return "delta";
              if (sw === Ww.IDR) return "key";
              if (sw === Ww.SEI && !(0, Kw.Kb)()) {
                const dw = xw.subarray(ww.offset, ww.offset + ww.length),
                  sw = Yw(dw);
                let ow = 1;
                do {
                  let ww = 0;
                  for (;;) {
                    const dw = sw[ow++];
                    if (void 0 === dw) break;
                    if (ww += dw, dw < 255) break
                  }
                  let dw = 0;
                  for (;;) {
                    const ww = sw[ow++];
                    if (void 0 === ww) break;
                    if (dw += ww, ww < 255) break
                  }
                  if (ww === 6) {
                    const ww = new Cw.b(sw);
                    ww.pos = 8 * ow;
                    const dw = (0, Kw.Gc)(ww),
                      xw = ww.readBits(1);
                    if (0 === dw && 1 === xw) return "key"
                  }
                  ow += dw
                } while (ow < sw.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ww of fw(xw, dw)) {
              const dw = Jw(xw[ww.offset]);
              if (dw < Sw.BLA_W_LP) return "delta";
              if (dw <= Sw.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & xw[0]) ? "key" : "delta";
          case "vp9": {
            const ww = new Cw.b(xw);
            if (2 !== ww.readBits(2)) return null;
            const dw = ww.readBits(1);
            3 === (ww.readBits(1) << 1) + dw && ww.skipBits(1);
            if (ww.readBits(1)) return null;
            return 0 === ww.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ww = !1;
            for (const {
                type: dw,
                data: sw
              }
              of Qw(xw))
              if (1 === dw) {
                const dw = new Cw.b(sw);
                dw.skipBits(4), ww = !!dw.readBits(1)
              } else if (3 === dw || 6 === dw || 7 === dw) {
              if (ww) return "key";
              const dw = new Cw.b(sw);
              if (dw.readBits(1)) return null;
              return 0 === dw.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Kw.O)(ww), (0, Kw.S)(!1)
        }
      };
    var Bw;
    ! function(ww) {
      ww[ww.STREAMINFO = 0] = "STREAMINFO", ww[ww.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ww[ww.PICTURE = 6] = "PICTURE"
    }(Bw || (Bw = {}));
    const Lw = (ww, dw, xw) => {
        const sw = [ww],
          ow = Kw.ld.encode(Hw.e);
        let vw = new Uint8Array(4 + ow.length),
          Ow = new DataView(vw.buffer);
        Ow.setUint32(0, ow.length, !0), vw.set(ow, 4), sw.push(vw);
        const Ww = [],
          Sw = (ww, dw) => {
            const xw = `${ww}=${dw}`,
              ow = Kw.ld.encode(xw);
            vw = new Uint8Array(4 + ow.length), Ow = new DataView(vw.buffer), Ow.setUint32(0, ow.length, !0), vw.set(ow, 4), sw.push(vw), Ww.push(ww)
          };
        for (const {
            key: Hw,
            value: Yw
          }
          of(0, Kw.oc)(dw)) switch (Hw) {
          case "title":
            Sw("TITLE", Yw);
            break;
          case "description":
            Sw("DESCRIPTION", Yw);
            break;
          case "artist":
            Sw("ARTIST", Yw);
            break;
          case "album":
            Sw("ALBUM", Yw);
            break;
          case "albumArtist":
            Sw("ALBUMARTIST", Yw);
            break;
          case "genre":
            Sw("GENRE", Yw);
            break;
          case "date":
            Sw("DATE", Yw.toISOString().slice(0, 10));
            break;
          case "comment":
            Sw("COMMENT", Yw);
            break;
          case "lyrics":
            Sw("LYRICS", Yw);
            break;
          case "trackNumber":
            Sw("TRACKNUMBER", Yw.toString());
            break;
          case "tracksTotal":
            Sw("TRACKTOTAL", Yw.toString());
            break;
          case "discNumber":
            Sw("DISCNUMBER", Yw.toString());
            break;
          case "discsTotal":
            Sw("DISCTOTAL", Yw.toString());
            break;
          case "beatsPerMinute":
            Sw("BPM", Yw.toString());
            break;
          case "images":
            if (!xw) break;
            for (const ww of Yw) {
              const dw = "coverFront" === ww.kind ? 3 : "coverBack" === ww.kind ? 4 : 0,
                xw = new Uint8Array(ww.mimeType.length);
              for (let Kw = 0; Kw < ww.mimeType.length; Kw++) xw[Kw] = ww.mimeType.charCodeAt(Kw);
              const sw = Kw.ld.encode(ww.description ?? ""),
                ow = new Uint8Array(8 + xw.length + 4 + sw.length + 16 + 4 + ww.data.length),
                vw = (0, Kw.qd)(ow);
              vw.setUint32(0, dw, !1), vw.setUint32(4, xw.length, !1), ow.set(xw, 8), vw.setUint32(8 + xw.length, sw.length, !1), ow.set(sw, 12 + xw.length), vw.setUint32(28 + xw.length + sw.length, ww.data.length, !1), ow.set(ww.data, 32 + xw.length + sw.length);
              Sw("METADATA_BLOCK_PICTURE", (0, Kw.Z)(ow))
            }
            break;
          case "raw":
            break;
          default:
            (0, Kw.O)(Hw)
        }
        if (dw.raw)
          for (const Kw in dw.raw) {
            const ww = dw.raw[Kw] ?? dw.raw[Kw.toLowerCase()];
            if ("vendor" !== Kw && null != ww && !Ww.includes(Kw))
              if ("string" === typeof ww) Sw(Kw, ww);
              else if (Array.isArray(ww)) {
              if (ww.every((ww => "string" === typeof ww)))
                for (const dw of ww) Sw(Kw, dw)
            }
          }
        const Cw = new Uint8Array(4);
        (0, Kw.qd)(Cw).setUint32(0, Ww.length, !0), sw.splice(2, 0, Cw);
        const bw = sw.reduce(((ww, dw) => ww + dw.length), 0),
          mw = new Uint8Array(bw);
        let Dw = 0;
        for (const Kw of sw) mw.set(Kw, Dw), Dw += Kw.length;
        return mw
      },
      gw = ww => {
        if (ww.length < 7) return null;
        if (11 !== ww[0] || 119 !== ww[1]) return null;
        const dw = new Cw.b(ww);
        dw.skipBits(16), dw.skipBits(16);
        const xw = dw.readBits(2);
        if (3 === xw) return null;
        const sw = dw.readBits(6),
          Kw = dw.readBits(5);
        if (Kw > 8) return null;
        const ow = dw.readBits(3),
          vw = dw.readBits(3);
        0 !== (1 & vw) && 1 !== vw && dw.skipBits(2), 0 !== (4 & vw) && dw.skipBits(2), 2 === vw && dw.skipBits(2);
        return {
          fscod: xw,
          bsid: Kw,
          bsmod: ow,
          acmod: vw,
          lfeon: dw.readBits(1),
          bitRateCode: Math.floor(sw / 2)
        }
      },
      wd = new Uint8Array([5, 4, 65, 67, 45, 51]),
      dd = new Uint8Array([5, 4, 69, 65, 67, 51]),
      xd = [1, 2, 3, 6],
      sd = ww => {
        if (ww.length < 6) return null;
        if (11 !== ww[0] || 119 !== ww[1]) return null;
        const dw = new Cw.b(ww);
        dw.skipBits(16);
        const xw = dw.readBits(2);
        if (dw.skipBits(3), 0 !== xw && 2 !== xw) return null;
        const sw = dw.readBits(11),
          Kw = dw.readBits(2);
        let ow, Ww = 0;
        3 === Kw ? (Ww = dw.readBits(2), ow = 3) : ow = dw.readBits(2);
        const Sw = dw.readBits(3),
          Hw = dw.readBits(1),
          bw = dw.readBits(5);
        if (bw < 11 || bw > 16) return null;
        const mw = xd[ow];
        let Dw;
        Dw = Kw < 3 ? vw[Kw] / 1e3 : Ow[Ww] / 1e3;
        return {
          dataRate: Math.round((sw + 1) * Dw / (16 * mw)),
          substreams: [{
            fscod: Kw,
            fscod2: Ww,
            bsid: bw,
            bsmod: 0,
            acmod: Sw,
            lfeon: Hw,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Kd = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      od = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      vd = [16, 16, 20, 20, 0, 24, 24, 0],
      Od = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Wd = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Sd = [32e3, 44100, 48e3, 0],
      Cd = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Hd = [512, 1024, 2048, 4096],
      bd = ww => {
        const dw = md(ww),
          xw = (0, Kw.qd)(ww);
        let sw = dw ? 4 * Math.ceil(dw.frameSize / 4) : 0,
          ow = null;
        for (; sw + 4 <= ww.length && 1683496997 === xw.getUint32(sw);) {
          const dw = Dd(ww.subarray(sw));
          if (!dw) break;
          ow ??= dw, sw += dw.frameSize
        }
        if (dw) return {
          frameSize: ow ? sw : dw.frameSize,
          sampleRate: dw.sampleRate,
          numberOfChannels: dw.numberOfChannels,
          sampleCount: dw.sampleCount,
          channelLayout: dw.channelLayout,
          pcmResolution: dw.pcmResolution,
          bitRate: dw.bitRate,
          core: dw,
          hasExtensions: null !== ow
        };
        if (!ow?.asset) return null;
        const {
          asset: vw
        } = ow;
        return {
          frameSize: sw,
          sampleRate: vw.sampleRate,
          numberOfChannels: vw.numberOfChannels,
          sampleCount: vw.sampleCount,
          channelLayout: vw.channelLayout,
          pcmResolution: vw.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      md = ww => {
        if (ww.length < 18) return null;
        if (127 !== ww[0] || 254 !== ww[1] || 128 !== ww[2] || 1 !== ww[3]) return null;
        const dw = new Cw.b(ww);
        if (dw.skipBits(32), dw.skipBits(1), 31 !== dw.readBits(5)) return null;
        const xw = dw.readBits(1),
          sw = dw.readBits(7) + 1;
        if (sw % 8 !== 0) return null;
        const Kw = dw.readBits(14) + 1;
        if (Kw < 96) return null;
        const ow = dw.readBits(6);
        if (ow >= Od.length) return null;
        const vw = Kd[dw.readBits(4)];
        if (0 === vw) return null;
        const Ow = od[dw.readBits(5)];
        if (0 !== dw.readBits(1)) return null;
        dw.skipBits(4), dw.skipBits(5);
        const Ww = dw.readBits(2);
        if (3 === Ww) return null;
        dw.skipBits(1), xw && dw.skipBits(16), dw.skipBits(7);
        const Sw = vd[dw.readBits(3)];
        if (0 === Sw) return null;
        const Hw = 0 !== Ww;
        return {
          frameSize: Kw,
          sampleRate: vw,
          numberOfChannels: Od[ow] + (Hw ? 1 : 0),
          sampleCount: 32 * sw,
          channelLayout: Wd[ow] | (Hw ? 8 : 0),
          amode: ow,
          lfePresent: Hw,
          bitRate: Ow,
          pcmResolution: Sw
        }
      },
      Dd = ww => {
        if (ww.length < 10) return null;
        if (100 !== ww[0] || 88 !== ww[1] || 32 !== ww[2] || 37 !== ww[3]) return null;
        const dw = new Cw.b(ww);
        dw.skipBits(32), dw.skipBits(8);
        const xw = dw.readBits(2),
          sw = dw.readBits(1),
          ow = 8 + 4 * sw,
          vw = 16 + 4 * sw;
        dw.skipBits(ow);
        const Ow = dw.readBits(vw) + 1,
          Ww = {
            frameSize: Ow,
            asset: null
          };
        if (!dw.readBits(1)) return Ww;
        const Sw = Sd[dw.readBits(2)],
          Hw = 512 * (dw.readBits(3) + 1);
        dw.readBits(1) && dw.skipBits(36);
        const bw = dw.readBits(3) + 1,
          mw = dw.readBits(3) + 1,
          Dw = [];
        for (let Kw = 0; Kw < bw; Kw++) Dw.push(dw.readBits(xw + 1));
        for (const Cw of Dw) dw.skipBits(8 * (0, Kw.Cc)(Cw));
        if (dw.readBits(1)) {
          dw.skipBits(2);
          const ww = dw.readBits(2) + 1 << 2,
            xw = dw.readBits(2) + 1;
          dw.skipBits(xw * ww)
        }
        for (let Kw = 0; Kw < mw; Kw++) dw.skipBits(vw);
        dw.skipBits(9), dw.skipBits(3), dw.readBits(1) && dw.skipBits(4), dw.readBits(1) && dw.skipBits(24), dw.readBits(1) && dw.skipBits(8 * (dw.readBits(10) + 1));
        const Yw = dw.readBits(5) + 1,
          tw = Cd[dw.readBits(4)],
          Mw = dw.readBits(8) + 1;
        let nw = 0;
        if (dw.readBits(1) && (Mw > 2 && dw.skipBits(1), Mw > 6 && dw.skipBits(1), dw.readBits(1))) {
          const ww = dw.readBits(2) + 1 << 2;
          nw = dw.readBits(ww)
        }
        return 0 === Sw || dw.getBitsLeft() < 0 ? Ww : {
          frameSize: Ow,
          asset: {
            sampleRate: tw,
            numberOfChannels: Mw,
            sampleCount: Math.round(Hw * tw / Sw),
            channelLayout: nw,
            pcmResolution: Yw
          }
        }
      },
      Yd = ww => {
        const dw = new Uint8Array(20),
          xw = (0, Kw.qd)(dw);
        xw.setUint32(0, ww.sampleRate), xw.setUint32(4, ww.bitRate), xw.setUint32(8, ww.bitRate), dw[12] = ww.pcmResolution;
        const sw = ww.core && !ww.hasExtensions ? 1 : 0,
          ow = new Cw.b(dw);
        return ow.seekToByte(13), ow.writeBits(2, Math.max(Hd.indexOf(ww.sampleCount), 0)), ow.writeBits(5, sw), ow.writeBits(1, ww.core?.lfePresent ? 1 : 0), ow.writeBits(6, ww.core?.amode ?? 0), ow.writeBits(14, ww.core ? ww.core.frameSize - 1 : 0), ow.writeBits(1, 0), ow.writeBits(3, 0), ow.writeBits(16, ww.channelLayout), ow.writeBits(1, 0), ow.writeBits(1, 0), ow.writeBits(1, 0), ow.writeBits(5, 0), dw
      }
  },
  43426: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Vw,
      E: () => Pw,
      F: () => Nw,
      J: () => Iw,
      K: () => Uw,
      N: () => Tw,
      Q: () => pw,
      S: () => Jw,
      V: () => rw,
      X: () => lw,
      Y: () => qw,
      c: () => Ww,
      g: () => Cw,
      k: () => Ow,
      l: () => Ew,
      n: () => vw,
      p: () => Sw,
      t: () => ow,
      v: () => bw,
      x: () => yw
    });
    var sw = xw(43429),
      Kw = xw(43392);
    const ow = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      vw = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Ow = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Ww = [...Ow, ...vw],
      Sw = ["webvtt"],
      Cw = [{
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
      Hw = [{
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
      bw = [{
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
      mw = [{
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
      Dw = ".01.01.01.01.00",
      Yw = ".0.110.01.01.01.0",
      tw = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Mw = ["dtsc", "dtsh", "dtsl", "dtse"],
      nw = [{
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
      Vw = (ww, dw, xw, sw, ow) => {
        if ("avc" === ww) {
          const ww = 100,
            ow = Math.ceil(dw / 16) * Math.ceil(xw / 16),
            vw = Cw.find((ww => ow <= ww.maxMacroblocks && sw <= ww.maxBitrate)) ?? (0, Kw.pc)(Cw),
            Ow = vw ? vw.level : 0;
          return `avc1.${ww.toString(16).padStart(2,"0")}${"00"}${Ow.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ww) {
          const ww = "",
            ow = 1,
            vw = "6",
            Ow = dw * xw,
            Ww = Hw.find((ww => Ow <= ww.maxPictureSize && sw <= ww.maxBitrate)) ?? (0, Kw.pc)(Hw),
            Sw = "B0";
          return `hev1.${ww}${ow}.${vw}.${Ww.tier}${Ww.level}.${Sw}`
        }
        if ("vp8" === ww) return "vp8";
        if ("vp9" === ww) {
          const ww = dw * xw,
            ow = "08";
          return `vp09.${"00"}.${(bw.find((dw=>ww<=dw.maxPictureSize&&sw<=dw.maxBitrate))??(0,Kw.pc)(bw)).level.toString().padStart(2,"0")}.${ow}`
        }
        if ("av1" === ww) {
          const ww = 0,
            ow = dw * xw,
            vw = mw.find((ww => ow <= ww.maxPictureSize && sw <= ww.maxBitrate)) ?? (0, Kw.pc)(mw),
            Ow = "08";
          return `av01.${ww}.${vw.level.toString().padStart(2,"0")}${vw.tier}.${Ow}`
        }
        if ("prores" === ww) {
          const ww = 2073600,
            Kw = Math.pow(dw * xw / ww, .95),
            vw = nw.filter((ww => ww.alpha === ow));
          let Ow = vw[0].fourCc,
            Ww = 1 / 0;
          for (const {
              fourCc: dw,
              bitrate: xw
            }
            of vw) {
            const ww = Math.abs(xw * Kw - sw);
            ww < Ww && (Ww = ww, Ow = dw)
          }
          return Ow
        }
        throw (0, Kw.O)(ww), new TypeError(`Unhandled codec '${String(ww)}'.`)
      },
      Iw = ww => {
        const dw = ww.split(".");
        return [1, 1, Number(dw[1]), 2, 1, Number(dw[2]), 3, 1, Number(dw[3]), 4, 1, dw[4] ? Number(dw[4]) : 1]
      },
      Nw = ww => {
        const dw = ww.split("."),
          xw = Number(dw[1]),
          sw = dw[2],
          Kw = (xw << 5) + Number(sw.slice(0, -1)),
          ow = "H" === sw.slice(-1) ? 1 : 0,
          vw = Number(dw[3]);
        return [129, Kw, (ow << 7) + ((8 === vw ? 0 : 1) << 6) + ((12 === vw ? 1 : 0) << 5) + ((dw[4] ? Number(dw[4]) : 0) << 4) + ((dw[5] ? Number(dw[5][0]) : 1) << 3) + ((dw[5] ? Number(dw[5][1]) : 1) << 2) + (dw[5] ? Number(dw[5][2]) : 0), 0]
      },
      Pw = ww => {
        const {
          codec: dw,
          codecDescription: xw,
          colorSpace: ow,
          avcCodecInfo: vw,
          hevcCodecInfo: Ow,
          vp9CodecInfo: Ww,
          av1CodecInfo: Sw,
          proresFormat: Cw
        } = ww;
        if ("avc" === dw) {
          if ((0, Kw.S)(null !== ww.avcType), vw) {
            const dw = new Uint8Array([vw.avcProfileIndication, vw.profileCompatibility, vw.avcLevelIndication]);
            return `avc${ww.avcType}.${(0,Kw.bb)(dw)}`
          }
          if (!xw || xw.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ww.avcType}.${(0,Kw.bb)(xw.subarray(1,4))}`
        }
        if ("hevc" === dw) {
          let ww, dw, sw, ow, vw, Ww;
          if (Ow) ww = Ow.generalProfileSpace, dw = Ow.generalProfileIdc, sw = (0, Kw.Lc)(Ow.generalProfileCompatibilityFlags), ow = Ow.generalTierFlag, vw = Ow.generalLevelIdc, Ww = [...Ow.generalConstraintIndicatorFlags];
          else {
            if (!xw || xw.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Ow = (0, Kw.qd)(xw),
              Sw = Ow.getUint8(1);
            ww = Sw >> 6 & 3, dw = 31 & Sw, sw = (0, Kw.Lc)(Ow.getUint32(2)), ow = Sw >> 5 & 1, vw = Ow.getUint8(12), Ww = [];
            for (let ww = 0; ww < 6; ww++) Ww.push(Ow.getUint8(6 + ww))
          }
          let Sw = "hev1.";
          for (Sw += ["", "A", "B", "C"][ww] + dw, Sw += ".", Sw += sw.toString(16).toUpperCase(), Sw += ".", Sw += 0 === ow ? "L" : "H", Sw += vw; Ww.length > 0 && 0 === Ww[Ww.length - 1];) Ww.pop();
          return Ww.length > 0 && (Sw += ".", Sw += Ww.map((ww => ww.toString(16).toUpperCase())).join(".")), Sw
        }
        if ("vp8" === dw) return "vp8";
        if ("vp9" === dw) {
          if (!Ww) {
            const dw = ww.width * ww.height;
            let xw = (0, Kw.pc)(bw).level;
            for (const ww of bw)
              if (dw <= ww.maxPictureSize) {
                xw = ww.level;
                break
              } return `vp09.00.${xw.toString().padStart(2,"0")}.08`
          }
          let dw = `vp09.${Ww.profile.toString().padStart(2,"0")}.${Ww.level.toString().padStart(2,"0")}.${Ww.bitDepth.toString().padStart(2,"0")}.${Ww.chromaSubsampling.toString().padStart(2,"0")}`;
          return dw += `.${Ww.colourPrimaries.toString().padStart(2,"0")}.${Ww.transferCharacteristics.toString().padStart(2,"0")}.${Ww.matrixCoefficients.toString().padStart(2,"0")}.${Ww.videoFullRangeFlag.toString().padStart(2,"0")}`, dw.endsWith(Dw) && (dw = dw.slice(0, -15)), dw
        }
        if ("av1" === dw) {
          if (!Sw) {
            const dw = ww.width * ww.height;
            let xw = (0, Kw.pc)(bw).level;
            for (const ww of bw)
              if (dw <= ww.maxPictureSize) {
                xw = ww.level;
                break
              } return `av01.0.${xw.toString().padStart(2,"0")}M.08`
          }
          const dw = Sw.profile,
            xw = Sw.level.toString().padStart(2, "0"),
            vw = Sw.tier ? "H" : "M",
            Ow = Sw.bitDepth.toString().padStart(2, "0"),
            Ww = Sw.monochrome ? "1" : "0",
            Cw = 100 * Sw.chromaSubsamplingX + 10 * Sw.chromaSubsamplingY + 1 * (Sw.chromaSubsamplingX && Sw.chromaSubsamplingY ? Sw.chromaSamplePosition : 0);
          let Hw, mw, Dw, tw;
          (0, sw.q)(Sw) ? (Hw = Sw.colourPrimaries, mw = Sw.transferCharacteristics, Dw = Sw.matrixCoefficients, tw = Sw.videoFullRangeFlag) : (Hw = ow?.primaries ? Kw.h[ow.primaries] : 1, mw = ow?.transfer ? Kw.A[ow.transfer] : 1, Dw = ow?.matrix ? Kw.s[ow.matrix] : 1, tw = ow?.fullRange ? 1 : 0);
          let Mw = `av01.${dw}.${xw}${vw}.${Ow}`;
          return Mw += `.${Ww}.${Cw.toString().padStart(3,"0")}`, Mw += `.${Hw.toString().padStart(2,"0")}`, Mw += `.${mw.toString().padStart(2,"0")}`, Mw += `.${Dw.toString().padStart(2,"0")}`, Mw += `.${tw}`, Mw.endsWith(Yw) && (Mw = Mw.slice(0, -17)), Mw
        }
        if ("prores" === dw) return Cw ?? "apch";
        throw null !== dw && (0, Kw.O)(dw), new TypeError(`Unhandled codec '${dw}'.`)
      },
      yw = (ww, dw, xw) => {
        if ("aac" === ww) return dw >= 2 && xw <= 24e3 ? "mp4a.40.29" : xw <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ww) return "mp3";
        if ("opus" === ww) return "opus";
        if ("vorbis" === ww) return "vorbis";
        if ("flac" === ww) return "flac";
        if ("ac3" === ww) return "ac-3";
        if ("eac3" === ww) return "ec-3";
        if ("dts" === ww) return "dtsc";
        if (vw.includes(ww)) return ww;
        throw new TypeError(`Unhandled codec '${ww}'.`)
      },
      Ew = 48e3,
      fw = /^pcm-([usf])(\d+)(be)?$/,
      Jw = ww => {
        if ((0, Kw.S)(vw.includes(ww)), "ulaw" === ww) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ww) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const dw = fw.exec(ww);
        let xw;
        (0, Kw.S)(dw), xw = "u" === dw[1] ? "unsigned" : "s" === dw[1] ? "signed" : "float";
        return {
          dataType: xw,
          sampleSize: Number(dw[2]) / 8,
          littleEndian: "be" !== dw[3],
          silentValue: "pcm-u8" === ww ? 128 : 0
        }
      },
      pw = ww => ww.startsWith("avc1") || ww.startsWith("avc3") ? "avc" : ww.startsWith("hev1") || ww.startsWith("hvc1") ? "hevc" : "vp8" === ww ? "vp8" : ww.startsWith("vp09") ? "vp9" : ww.startsWith("av01") ? "av1" : tw.includes(ww) ? "prores" : "mp3" === ww || "mp4a.69" === ww || "mp4a.6B" === ww || "mp4a.6b" === ww || "mp4a.40.34" === ww ? "mp3" : ww.startsWith("mp4a.40.") || "mp4a.67" === ww ? "aac" : "opus" === ww || "Opus" === ww ? "opus" : "vorbis" === ww ? "vorbis" : "flac" === ww ? "flac" : "ac-3" === ww || "ac3" === ww ? "ac3" : "ec-3" === ww || "eac3" === ww ? "eac3" : Mw.includes(ww) ? "dts" : "ulaw" === ww ? "ulaw" : "alaw" === ww ? "alaw" : fw.test(ww) ? ww : "webvtt" === ww ? "webvtt" : null,
      Tw = ww => "avc" === ww ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ww ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Uw = ww => "aac" === ww ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ww ? {
        opus: {
          format: "opus"
        }
      } : {},
      iw = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...tw],
      aw = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Aw = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      jw = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      hw = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      qw = (ww, dw) => {
        if (!ww) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ww) throw new TypeError("Video chunk metadata must be an object.");
        if (!ww.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ww.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ww.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!iw.some((dw => ww.decoderConfig.codec.startsWith(dw)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ww.decoderConfig.codedWidth) || ww.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ww.decoderConfig.codedHeight) || ww.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ww.decoderConfig.displayAspectWidth && (!Number.isInteger(ww.decoderConfig.displayAspectWidth) || ww.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ww.decoderConfig.displayAspectHeight && (!Number.isInteger(ww.decoderConfig.displayAspectHeight) || ww.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ww.decoderConfig.displayAspectWidth !== (void 0 !== ww.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ww.decoderConfig.description && !(0, Kw.Gb)(ww.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ww.decoderConfig.colorSpace) {
          const {
            colorSpace: dw
          } = ww.decoderConfig;
          if ("object" !== typeof dw) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const xw = Object.keys(Kw.h);
          if (null != dw.primaries && !xw.includes(dw.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${xw.join(", ")}.`);
          const sw = Object.keys(Kw.A);
          if (null != dw.transfer && !sw.includes(dw.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${sw.join(", ")}.`);
          const ow = Object.keys(Kw.s);
          if (null != dw.matrix && !ow.includes(dw.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ow.join(", ")}.`);
          if (null != dw.fullRange && "boolean" !== typeof dw.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ww.decoderConfig.codec.startsWith("avc1") || ww.decoderConfig.codec.startsWith("avc3")) {
          if (!aw.test(ww.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ww.decoderConfig.codec.startsWith("hev1") || ww.decoderConfig.codec.startsWith("hvc1")) {
          if (!Aw.test(ww.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ww.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ww.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ww.decoderConfig.codec.startsWith("vp09")) {
          if (!jw.test(ww.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ww.decoderConfig.codec.startsWith("av01")) {
          if (!hw.test(ww.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (tw.some((dw => ww.decoderConfig.codec.startsWith(dw))) && !tw.some((dw => ww.decoderConfig.codec === dw))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${tw.join(", ")}.`);
        if (null !== dw && pw(ww.decoderConfig.codec) !== dw) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ww.decoderConfig.codec}' does not fit to the track codec '${dw}'.`)
      },
      uw = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      rw = (ww, dw) => {
        if (!ww) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ww) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ww.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ww.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ww.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!uw.some((dw => ww.decoderConfig.codec.startsWith(dw)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ww.decoderConfig.sampleRate) || ww.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ww.decoderConfig.numberOfChannels) || ww.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ww.decoderConfig.description && !(0, Kw.Gb)(ww.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ww.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ww.decoderConfig.codec && "mp4a.6B" !== ww.decoderConfig.codec && "mp4a.6b" !== ww.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ww.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ww.decoderConfig.codec.startsWith("mp3") || ww.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ww.decoderConfig.codec && "mp4a.69" !== ww.decoderConfig.codec && "mp4a.6B" !== ww.decoderConfig.codec && "mp4a.6b" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ww.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ww.decoderConfig.description && ww.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ww.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ww.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ww.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const dw = 42;
          if (!ww.decoderConfig.description || ww.decoderConfig.description.byteLength < dw) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ww.decoderConfig.codec.startsWith("ac-3") || ww.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ww.decoderConfig.codec.startsWith("ec-3") || ww.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ww.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ww.decoderConfig.codec.startsWith("dts")) {
          if (!Mw.includes(ww.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Mw.join(", ")}.`)
        } else if ((ww.decoderConfig.codec.startsWith("pcm") || ww.decoderConfig.codec.startsWith("ulaw") || ww.decoderConfig.codec.startsWith("alaw")) && !vw.includes(ww.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${vw.join(", ")}).`);
        if (null !== dw && pw(ww.decoderConfig.codec) !== dw) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ww.decoderConfig.codec}' does not fit to the track codec '${dw}'.`)
      },
      lw = ww => {
        if (!ww) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ww) throw new TypeError("Subtitle metadata must be an object.");
        if (!ww.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ww.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ww.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43463: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      h: () => Hw,
      i: () => Mw,
      m: () => Ww,
      p: () => nw,
      s: () => Sw,
      v: () => vw
    });
    var sw = xw(43426),
      Kw = xw(43392),
      ow = xw(43469);
    new Map, new Map;
    const vw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("Encoding config must be an object.");
        if (!sw.t.includes(ww.codec)) throw new TypeError(`Invalid video codec '${ww.codec}'. Must be one of: ${sw.t.join(", ")}.`);
        const dw = ww.bitrate;
        if (void 0 === ww.quality && void 0 === dw) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ww.quality && void 0 !== dw) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ww.quality && !(ww.quality instanceof bw)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== dw && !(dw instanceof bw) && (!Number.isInteger(dw) || dw <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ww.keyFrameInterval && (!Number.isFinite(ww.keyFrameInterval) || ww.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ww.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ww.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ww.transform) {
          if ("object" !== typeof ww.transform || !ww.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ww.transform.width && (!Number.isInteger(ww.transform.width) || ww.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.height && (!Number.isInteger(ww.transform.height) || ww.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.fit && !["fill", "contain", "cover"].includes(ww.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ww.transform.width && void 0 !== ww.transform.height && void 0 === ww.transform.fit && !["fill", "contain", "cover"].includes(ww.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ww.transform.fit && ["fill", "contain", "cover"].includes(ww.sizeChangeBehavior) && ww.transform.fit !== ww.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ww.transform.rotate && ![0, 90, 180, 270].includes(ww.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ww.transform.flip && "boolean" !== typeof ww.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ww.transform.crop && (0, ow.o)(ww.transform.crop, "config.transform."), void 0 !== ww.transform.process && "function" !== typeof ww.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ww.transform.frameRate && (!Number.isFinite(ww.transform.frameRate) || ww.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ww.transform.force && "boolean" !== typeof ww.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ww.onEncodedPacket && "function" !== typeof ww.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ww.onEncoderConfig && "function" !== typeof ww.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ww.onEncodedSample && "function" !== typeof ww.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Ow(ww.codec, ww)
      },
      Ow = (ww, dw) => {
        if (!dw || "object" !== typeof dw) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== dw.alpha && !["discard", "keep"].includes(dw.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const xw = dw.bitrateMode;
        if (void 0 !== xw && !["constant", "variable"].includes(xw)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== dw.latencyMode && !["quality", "realtime"].includes(dw.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== dw.fullCodecString && "string" !== typeof dw.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== dw.fullCodecString && (0, sw.Q)(dw.fullCodecString) !== ww) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ww}).`);
        if (void 0 !== dw.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(dw.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== dw.scalabilityMode && "string" !== typeof dw.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== dw.contentHint && "string" !== typeof dw.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Ww = ww => {
        const dw = ww.bitrateMode,
          xw = ww.quality._toVideoRateControl(ww.codec, ww.width, ww.height, dw),
          ow = (dw, xw, Kw) => ({
            codec: ww.fullCodecString ?? (0, sw.B)(ww.codec, ww.width, ww.height, Kw, "keep" === ww.alpha),
            width: ww.width,
            height: ww.height,
            displayWidth: ww.squarePixelWidth,
            displayHeight: ww.squarePixelHeight,
            bitrate: dw,
            bitrateMode: xw,
            alpha: ww.alpha ?? "discard",
            framerate: ww.framerate,
            latencyMode: ww.latencyMode,
            hardwareAcceleration: ww.hardwareAcceleration,
            scalabilityMode: ww.scalabilityMode,
            contentHint: ww.contentHint,
            ...(0, sw.N)(ww.codec)
          }),
          vw = [];
        return null !== xw.quantizer && vw.push({
          config: ow(void 0, "quantizer", xw.bitrate),
          quantizer: xw.quantizer
        }), "quantizer" !== xw.bitrateMode && vw.push({
          config: ow(xw.bitrate, xw.bitrateMode, xw.bitrate),
          quantizer: null
        }), (0, Kw.S)(vw.length > 0), vw
      },
      Sw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("Encoding config must be an object.");
        if (!sw.c.includes(ww.codec)) throw new TypeError(`Invalid audio codec '${ww.codec}'. Must be one of: ${sw.c.join(", ")}.`);
        const dw = ww.bitrate;
        if (void 0 === ww.quality && void 0 === dw && !sw.n.includes(ww.codec) && "flac" !== ww.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ww.quality && void 0 !== dw) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ww.quality && !(ww.quality instanceof bw)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== dw && !(dw instanceof bw) && (!Number.isInteger(dw) || dw <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ww.transform) {
          if ("object" !== typeof ww.transform || !ww.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ww.transform.numberOfChannels && (!Number.isInteger(ww.transform.numberOfChannels) || ww.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.sampleRate && (!Number.isInteger(ww.transform.sampleRate) || ww.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ww.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ww.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ww.transform.process && "function" !== typeof ww.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ww.onEncodedPacket && "function" !== typeof ww.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ww.onEncoderConfig && "function" !== typeof ww.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ww.onEncodedSample && "function" !== typeof ww.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Cw(ww.codec, ww)
      },
      Cw = (ww, dw) => {
        if (!dw || "object" !== typeof dw) throw new TypeError("Encoding options must be an object.");
        const xw = dw.bitrateMode;
        if (void 0 !== xw && !["constant", "variable"].includes(xw)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== dw.fullCodecString && "string" !== typeof dw.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== dw.fullCodecString && (0, sw.Q)(dw.fullCodecString) !== ww) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ww}).`)
      },
      Hw = ww => {
        const dw = ww.bitrateMode;
        return {
          codec: ww.fullCodecString ?? (0, sw.x)(ww.codec, ww.numberOfChannels, ww.sampleRate),
          numberOfChannels: ww.numberOfChannels,
          sampleRate: ww.sampleRate,
          bitrate: ww.quality?._toAudioBitrate(ww.codec),
          bitrateMode: ww.quality?._bitrateMode ?? dw,
          ...(0, sw.K)(ww.codec)
        }
      };
    class bw {
      constructor(ww) {
        if ("number" !== typeof ww && "string" !== typeof ww || (ww = {
            quality: ww
          }), !ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.bitrateMode && !["constant", "variable"].includes(ww.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ww) {
          if ("string" === typeof ww.quality ? !(ww.quality in mw) : "number" !== typeof ww.quality || Number.isNaN(ww.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ww.preferBitrate && "boolean" !== typeof ww.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ww || "quantizer" in ww) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ww.quality ? mw[ww.quality] : ww.quality, this._preferBitrate = ww.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ww.bitrate && (!Number.isInteger(ww.bitrate) || ww.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ww.quantizer && (!Number.isInteger(ww.quantizer) || ww.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ww.bitrate && void 0 === ww.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ww) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ww.bitrate, this._quantizer = ww.quantizer
        }
        this._bitrateMode = ww.bitrateMode
      }
      _toVideoRateControl(ww, dw, xw, sw) {
        const ow = Dw[ww];
        let vw, Ow = null,
          Ww = this._bitrateMode ?? sw ?? "variable";
        if (void 0 !== this._quantizer) {
          if (ow)
            if (this._quantizer < ow.min || this._quantizer > ow.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ww}'; must be between ${ow.min} and ${ow.max}.`)
            } else Ow = this._quantizer, void 0 === this._bitrate && (Ww = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ww}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && ow && !this._preferBitrate && ((0, Kw.S)(void 0 !== this._quality), Ow = (0, Kw.eb)(Math.round((0, Kw.rc)(ow.worst, ow.best, this._quality)), ow.min, ow.max));
        if (void 0 !== this._bitrate) vw = this._bitrate;
        else {
          let sw = this._quality;
          void 0 === sw && ((0, Kw.S)(null !== Ow && ow), sw = (0, Kw.eb)((Ow - ow.worst) / (ow.best - ow.worst), 0, 1)), vw = tw(ww, dw, xw, Yw(sw))
        }
        return {
          quantizer: Ow,
          bitrate: vw,
          bitrateMode: Ww
        }
      }
      _toVideoBitrate(ww, dw, xw) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Kw.S)(void 0 !== this._quality), tw(ww, dw, xw, Yw(this._quality)))
      }
      _toAudioBitrate(ww) {
        if (sw.n.includes(ww) || "flac" === ww) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const dw = Yw(this._quality),
          xw = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ww];
        if (!xw) throw new Error(`Unhandled codec: ${ww}`);
        let Kw = xw * dw;
        if ("aac" === ww) {
          Kw = [96e3, 128e3, 16e4, 192e3].reduce(((ww, dw) => Math.abs(dw - Kw) < Math.abs(ww - Kw) ? dw : ww))
        } else if ("opus" === ww || "vorbis" === ww) Kw = Math.max(6e3, Kw);
        else if ("mp3" === ww) {
          Kw = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ww, dw) => Math.abs(dw - Kw) < Math.abs(ww - Kw) ? dw : ww))
        }
        return 1e3 * Math.round(Kw / 1e3)
      }
    }
    const mw = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Dw = {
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
      Yw = ww => .3 * Math.exp(2.5538 * ww),
      tw = (ww, dw, xw, sw) => {
        const Kw = dw * xw,
          ow = 3e6,
          vw = ow * Math.pow(Kw / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ww] * sw;
        return 1e3 * Math.ceil(vw / 1e3)
      },
      Mw = (ww, dw) => "avc" === ww ? {
        avc: {
          quantizer: dw
        }
      } : "hevc" === ww ? {
        hevc: {
          quantizer: dw
        }
      } : "vp9" === ww ? {
        vp9: {
          quantizer: dw
        }
      } : "av1" === ww ? {
        av1: {
          quantizer: dw
        }
      } : void(0, Kw.S)(!1),
      nw = (ww, dw) => void 0 !== ww ? ww : void 0 !== dw ? dw instanceof bw ? dw : new bw({
        bitrate: dw
      }) : void 0
  },
  43432: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow
    });
    var sw, Kw = xw(43392);
    ! function(ww) {
      ww[ww.Silent = 0] = "Silent", ww[ww.Errors = 1] = "Errors", ww[ww.Warnings = 2] = "Warnings", ww[ww.Info = 3] = "Info"
    }(sw || (sw = {}));
    class ow {
      constructor() {}
      static get level() {
        return ow._level
      }
      static set level(ww) {
        if (ww !== sw.Silent && ww !== sw.Errors && ww !== sw.Warnings && ww !== sw.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        ow._level = ww
      }
      static get _emitter() {
        return ow._emitterInstance ??= new Kw.n
      }
      static on(ww, dw, xw) {
        return ow._emitter.on(ww, dw, xw)
      }
      static _error() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        ow._emitter._emit("error", dw), ow._level >= sw.Errors && console.error(...dw)
      }
      static _warn() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        ow._emitter._emit("warn", dw), ow._level >= sw.Warnings && console.warn(...dw)
      }
      static _info() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        ow._emitter._emit("info", dw), ow._level >= sw.Info && console.info(...dw)
      }
    }
    ow._level = sw.Info, ow._emitterInstance = null
  },
  43475: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      g: () => Cw,
      j: () => Ww,
      l: () => Hw,
      o: () => vw
    });
    xw(43409);
    var sw = xw(43426);
    xw(43392), xw(43436);
    var Kw = xw(43458);
    xw(43469), xw(43463);
    xw(43429), xw(43432), "function" === typeof SuppressedError && SuppressedError;
    class ow {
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
      async _flushAndClose(ww) {}
      close() {
        if (this._closingPromise) return;
        const ww = this._connectedTrack;
        if (!ww) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ww.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ww.output.state && "finalized" !== ww.output.state && ww.output._muxer.onTrackClose(ww)
        })()
      }
      async _flushOrWaitForOngoingClose(ww) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ww), this._closed = !0
        })()
      }
    }
    class vw extends ow {
      constructor(ww) {
        if (super(), !sw.t.includes(ww)) throw new TypeError(`Invalid video codec '${ww}'. Must be one of: ${sw.t.join(", ")}.`);
        this._codec = ww
      }
    }
    const Ow = (ww, dw) => {
      if (ww.metadata.hasOnlyKeyPackets && "key" !== dw.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Ww extends vw {
      constructor(ww) {
        super(ww)
      }
      add(ww, dw) {
        if (!(ww instanceof Kw.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ww.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== dw && (!dw || "object" !== typeof dw)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Ow(this._connectedTrack, ww), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ww, dw)
      }
    }
    class Sw extends ow {
      constructor(ww) {
        if (super(), !sw.c.includes(ww)) throw new TypeError(`Invalid audio codec '${ww}'. Must be one of: ${sw.c.join(", ")}.`);
        this._codec = ww
      }
    }
    class Cw extends Sw {
      constructor(ww) {
        super(ww)
      }
      add(ww, dw) {
        if (!(ww instanceof Kw.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ww.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== dw && (!dw || "object" !== typeof dw)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ww, dw)
      }
    }
    class Hw extends ow {
      constructor(ww) {
        if (super(), !sw.p.includes(ww)) throw new TypeError(`Invalid subtitle codec '${ww}'. Must be one of: ${sw.p.join(", ")}.`);
        this._codec = ww
      }
    }
  },
  43399: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      f: () => Ww,
      i: () => Kw,
      m: () => Ow,
      o: () => vw,
      r: () => Sw
    });
    var sw = xw(43392);
    class Kw {
      constructor(ww, dw) {
        if (this.data = ww, this.mimeType = dw, !(ww instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof dw) throw new TypeError("mimeType must be a string.")
      }
    }
    class ow {
      constructor(ww, dw, xw, sw) {
        if (this.data = ww, this.mimeType = dw, this.name = xw, this.description = sw, !(ww instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== dw && "string" !== typeof dw) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== xw && "string" !== typeof xw) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== sw && "string" !== typeof sw) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const vw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("tags must be an object.");
        if (void 0 !== ww.title && "string" !== typeof ww.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ww.description && "string" !== typeof ww.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ww.artist && "string" !== typeof ww.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ww.album && "string" !== typeof ww.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ww.albumArtist && "string" !== typeof ww.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ww.trackNumber && (!Number.isInteger(ww.trackNumber) || ww.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ww.tracksTotal && (!Number.isInteger(ww.tracksTotal) || ww.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ww.discNumber && (!Number.isInteger(ww.discNumber) || ww.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ww.discsTotal && (!Number.isInteger(ww.discsTotal) || ww.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ww.genre && "string" !== typeof ww.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ww.date && (!(ww.date instanceof Date) || Number.isNaN(ww.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ww.beatsPerMinute && (!Number.isInteger(ww.beatsPerMinute) || ww.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ww.lyrics && "string" !== typeof ww.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ww.images) {
          if (!Array.isArray(ww.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const dw of ww.images) {
            if (!dw || "object" !== typeof dw) throw new TypeError("Each image in tags.images must be an object.");
            if (!(dw.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof dw.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(dw.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ww.comment && "string" !== typeof ww.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ww.raw) {
          if (!ww.raw || "object" !== typeof ww.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const dw of Object.values(ww.raw))
            if (null !== dw && "string" !== typeof dw && (!Array.isArray(dw) || !dw.every((ww => "string" === typeof ww))) && !(dw instanceof Uint8Array) && !(dw instanceof Kw) && !(dw instanceof ow) && !(0, sw.cc)(dw)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Ow = ww => void 0 === ww.title && void 0 === ww.description && void 0 === ww.artist && void 0 === ww.album && void 0 === ww.albumArtist && void 0 === ww.trackNumber && void 0 === ww.tracksTotal && void 0 === ww.discNumber && void 0 === ww.discsTotal && void 0 === ww.genre && void 0 === ww.beatsPerMinute && void 0 === ww.date && void 0 === ww.lyrics && (!ww.images || 0 === ww.images.length) && void 0 === ww.comment && (void 0 === ww.raw || 0 === Object.keys(ww.raw).length),
      Ww = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Sw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("disposition must be an object.");
        if (void 0 !== ww.default && "boolean" !== typeof ww.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ww.primary && "boolean" !== typeof ww.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ww.forced && "boolean" !== typeof ww.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ww.original && "boolean" !== typeof ww.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ww.commentary && "boolean" !== typeof ww.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ww.hearingImpaired && "boolean" !== typeof ww.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ww.visuallyImpaired && "boolean" !== typeof ww.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  43392: (ww, dw, xw) => {
    function sw(ww) {
      if (!ww) throw new Error("Assertion failed.")
    }
    xw.d(dw, {
      A: () => iw,
      Ac: () => Pd,
      Ad: () => Nw,
      Bb: () => dd,
      Cb: () => Vd,
      Cc: () => xd,
      D: () => fw,
      E: () => Bw,
      Fc: () => lw,
      Gb: () => jw,
      Gc: () => Vw,
      Hc: () => Iw,
      I: () => Jd,
      Kb: () => md,
      L: () => fd,
      Lc: () => uw,
      O: () => Qw,
      Ob: () => Yd,
      Oc: () => Hw,
      Rb: () => Hd,
      Rc: () => gw,
      S: () => sw,
      Tb: () => Kd,
      Uc: () => Lw,
      Vb: () => Tw,
      W: () => rw,
      Wb: () => nw,
      Xc: () => mw,
      Z: () => Id,
      _b: () => yd,
      _c: () => ld,
      bb: () => qw,
      cc: () => ed,
      cd: () => ew,
      db: () => Ww,
      e: () => hw,
      eb: () => Fw,
      ed: () => Gw,
      gc: () => cd,
      h: () => Uw,
      ib: () => kd,
      ic: () => Mw,
      id: () => zw,
      jc: () => Sd,
      jd: () => pd,
      k: () => Od,
      kd: () => Jw,
      lb: () => Md,
      lc: () => Ed,
      ld: () => pw,
      mb: () => Aw,
      n: () => zd,
      nb: () => Yw,
      nd: () => Rd,
      ob: () => vd,
      oc: () => nd,
      p: () => Ow,
      pc: () => tw,
      qd: () => yw,
      rc: () => Zw,
      rd: () => Pw,
      s: () => aw,
      sb: () => Sw,
      t: () => ow,
      tb: () => kw,
      td: () => Nd,
      vc: () => Dd,
      w: () => od,
      wb: () => wd,
      wc: () => Xw,
      wd: () => Td,
      yc: () => Dw,
      yd: () => Qd,
      zb: () => Rw,
      zc: () => vw
    });
    const Kw = Math.PI / 180,
      ow = 180 / Math.PI,
      vw = ww => {
        const dw = (ww % 360 + 360) % 360;
        if (0 === dw || 90 === dw || 180 === dw || 270 === dw) return dw;
        throw new Error(`Invalid rotation ${ww}.`)
      },
      Ow = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Ww = (ww, dw, xw) => {
        const [sw, Kw, , ow, vw] = ww, Ow = Math.abs(sw) * dw + Math.abs(ow) * xw, Ww = Math.abs(Kw) * dw + Math.abs(vw) * xw;
        return Dw(Dw(bw(-dw / 2, -xw / 2), ww), bw(Ow / 2, Ww / 2))
      },
      Sw = ww => {
        const [dw, xw] = ww, sw = Math.atan2(xw, Cw(ww) ? -dw : dw);
        return vw(Lw(sw * ow, 90))
      },
      Cw = ww => {
        const [dw, xw, , sw, Kw] = ww;
        return dw * Kw - xw * sw < 0
      },
      Hw = ww => {
        const dw = ww * Kw,
          xw = Math.round(Math.cos(dw)),
          sw = Math.round(Math.sin(dw));
        return [xw, sw, 0, -sw, xw, 0, 0, 0, 1]
      },
      bw = (ww, dw) => [1, 0, 0, 0, 1, 0, ww, dw, 1],
      mw = (ww, dw) => [ww, 0, 0, 0, dw, 0, 0, 0, 1],
      Dw = (ww, dw) => {
        const xw = new Array(9);
        for (let sw = 0; sw < 3; sw++)
          for (let Kw = 0; Kw < 3; Kw++) xw[3 * sw + Kw] = ww[3 * sw] * dw[Kw] + ww[3 * sw + 1] * dw[3 + Kw] + ww[3 * sw + 2] * dw[6 + Kw];
        return xw
      },
      Yw = (ww, dw, xw, sw) => ({
        rotation: vw(ww + (dw ? -xw : xw)),
        flip: dw !== sw
      }),
      tw = ww => ww && ww[ww.length - 1],
      Mw = ww => ww >= 0 && ww < 2 ** 32,
      nw = ww => ww >= -(2 ** 31) && ww < 2 ** 31,
      Vw = ww => {
        let dw = 0;
        for (; 0 === ww.readBits(1) && dw < 32;) dw++;
        if (dw >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << dw) - 1 + ww.readBits(dw)
      },
      Iw = ww => {
        const dw = Vw(ww);
        return 0 === (1 & dw) ? -(dw >> 1) : dw + 1 >> 1
      },
      Nw = (ww, dw, xw, sw) => {
        for (let Kw = dw; Kw < xw; Kw++) {
          const dw = Math.floor(Kw / 8);
          let ow = ww[dw];
          const vw = 7 - (7 & Kw);
          ow &= ~(1 << vw), ow |= (sw & 1 << xw - Kw - 1) >> xw - Kw - 1 << vw, ww[dw] = ow
        }
      },
      Pw = ww => ww.constructor === Uint8Array ? ww : ArrayBuffer.isView(ww) ? new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength) : new Uint8Array(ww),
      yw = ww => ww.constructor === DataView ? ww : ArrayBuffer.isView(ww) ? new DataView(ww.buffer, ww.byteOffset, ww.byteLength) : new DataView(ww),
      Ew = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const dw = new Uint8Array(3 * ww.length);
          let xw = 0;
          for (let sw = 0; sw < ww.length; sw++) {
            let Kw = ww.charCodeAt(sw);
            if (Kw < 128) dw[xw++] = Kw;
            else if (Kw < 2048) dw[xw++] = 192 | Kw >> 6, dw[xw++] = 128 | 63 & Kw;
            else if (Kw < 55296 || Kw > 57343) dw[xw++] = 224 | Kw >> 12, dw[xw++] = 128 | Kw >> 6 & 63, dw[xw++] = 128 | 63 & Kw;
            else {
              const ow = sw + 1 < ww.length ? ww.charCodeAt(sw + 1) : 0;
              Kw < 56320 && ow >= 56320 && ow <= 57343 ? (Kw = 65536 + (Kw - 55296 << 10) + (ow - 56320), sw++, dw[xw++] = 240 | Kw >> 18, dw[xw++] = 128 | Kw >> 12 & 63, dw[xw++] = 128 | Kw >> 6 & 63, dw[xw++] = 128 | 63 & Kw) : (dw[xw++] = 239, dw[xw++] = 191, dw[xw++] = 189)
            }
          }
          return dw.slice(0, xw)
        }
      },
      fw = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const dw = ww.trim().toLowerCase();
          if ("utf-8" === dw || "utf8" === dw || "unicode-1-1-utf-8" === dw) this.encoding = "utf-8";
          else if ("utf-16le" === dw || "utf-16" === dw) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== dw) throw new RangeError(`The encoding label provided ('${ww}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ww) {
          const dw = ww ? Pw(ww) : new Uint8Array(0),
            xw = [];
          if ("utf-8" === this.encoding) {
            let ww = dw.length >= 3 && 239 === dw[0] && 187 === dw[1] && 191 === dw[2] ? 3 : 0;
            for (; ww < dw.length;) {
              const sw = dw[ww];
              if (sw < 128) {
                xw.push(sw), ww++;
                continue
              }
              let Kw, ow;
              if (sw >= 194 && sw < 224) Kw = 1, ow = 31 & sw;
              else if (sw >= 224 && sw < 240) Kw = 2, ow = 15 & sw;
              else {
                if (!(sw >= 240 && sw < 245)) {
                  xw.push(65533), ww++;
                  continue
                }
                Kw = 3, ow = 7 & sw
              }
              let vw = 224 === sw ? 160 : 240 === sw ? 144 : 128,
                Ow = 237 === sw ? 159 : 244 === sw ? 143 : 191,
                Ww = 1;
              for (; Ww <= Kw; Ww++) {
                const xw = ww + Ww < dw.length ? dw[ww + Ww] : 0;
                if (xw < vw || xw > Ow) break;
                ow = ow << 6 | 63 & xw, vw = 128, Ow = 191
              }
              ww += Ww, Ww <= Kw ? xw.push(65533) : ow >= 65536 ? (ow -= 65536, xw.push(55296 | ow >> 10, 56320 | 1023 & ow)) : xw.push(ow)
            }
          } else {
            const ww = "utf-16le" === this.encoding,
              sw = ww ? 255 : 254,
              Kw = ww ? 254 : 255;
            let ow = dw.length >= 2 && dw[0] === sw && dw[1] === Kw ? 2 : 0;
            for (; ow + 1 < dw.length;) {
              const sw = ww ? dw[ow] | dw[ow + 1] << 8 : dw[ow] << 8 | dw[ow + 1];
              if (ow += 2, sw >= 55296 && sw <= 56319) {
                const Kw = ow + 1 < dw.length ? ww ? dw[ow] | dw[ow + 1] << 8 : dw[ow] << 8 | dw[ow + 1] : -1;
                Kw >= 56320 && Kw <= 57343 ? (xw.push(sw, Kw), ow += 2) : xw.push(65533)
              } else sw >= 56320 && sw <= 57343 ? xw.push(65533) : xw.push(sw)
            }
            ow < dw.length && xw.push(65533)
          }
          let sw = "";
          for (let Kw = 0; Kw < xw.length; Kw += 8192) sw += String.fromCharCode(...xw.slice(Kw, Kw + 8192));
          return sw
        }
      },
      Jw = new fw,
      pw = new Ew,
      Tw = ww => {
        for (let dw = 0; dw < ww.length; dw++) {
          if (ww.charCodeAt(dw) > 255) return !1
        }
        return !0
      },
      Uw = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      iw = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      aw = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Aw = ww => !ww || null == ww.primaries && null == ww.transfer && null == ww.matrix && null == ww.fullRange,
      jw = ww => ww instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ww instanceof SharedArrayBuffer || ArrayBuffer.isView(ww);
    class hw {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ww;
        const dw = new Promise((dw => {
            let xw = !1;
            ww = () => {
              xw || (dw(), this.pending--, xw = !0)
            }
          })),
          xw = this.currentPromise;
        return this.currentPromise = dw, this.pending++, await xw, ww
      }
    }
    const qw = ww => [...ww].map((ww => ww.toString(16).padStart(2, "0"))).join(""),
      uw = ww => (ww = (ww = (ww = (ww = (ww = ww >> 1 & 1431655765 | (1431655765 & ww) << 1) >> 2 & 858993459 | (858993459 & ww) << 2) >> 4 & 252645135 | (252645135 & ww) << 4) >> 8 & 16711935 | (16711935 & ww) << 8) >> 16 & 65535 | (65535 & ww) << 16) >>> 0,
      rw = (ww, dw, xw) => {
        let sw = 0,
          Kw = ww.length - 1,
          ow = -1;
        for (; sw <= Kw;) {
          const vw = sw + (Kw - sw + 1) / 2 | 0;
          xw(ww[vw]) <= dw ? (ow = vw, sw = vw + 1) : Kw = vw - 1
        }
        return ow
      },
      lw = () => {
        let ww, dw;
        return {
          promise: new Promise(((xw, sw) => {
            ww = xw, dw = sw
          })),
          resolve: ww,
          reject: dw
        }
      },
      kw = (ww, dw) => {
        for (let xw = ww.length - 1; xw >= 0; xw--)
          if (dw(ww[xw])) return xw;
        return -1
      },
      Qw = ww => {
        throw new Error(`Unexpected value: ${ww}`)
      },
      Rw = (ww, dw, xw) => {
        const sw = ww.getUint8(dw),
          Kw = ww.getUint8(dw + 1),
          ow = ww.getUint8(dw + 2);
        return xw ? sw | Kw << 8 | ow << 16 : sw << 16 | Kw << 8 | ow
      },
      zw = (ww, dw, xw, sw) => {
        xw >>>= 0, xw &= 16777215, sw ? (ww.setUint8(dw, 255 & xw), ww.setUint8(dw + 1, xw >>> 8 & 255), ww.setUint8(dw + 2, xw >>> 16 & 255)) : (ww.setUint8(dw, xw >>> 16 & 255), ww.setUint8(dw + 1, xw >>> 8 & 255), ww.setUint8(dw + 2, 255 & xw))
      },
      ew = (ww, dw, xw, sw) => {
        (xw = Fw(xw, -8388608, 8388607)) < 0 && (xw = xw + 16777216 & 16777215), zw(ww, dw, xw, sw)
      },
      Gw = (ww, dw, xw, sw) => {
        sw ? (ww.setUint32(dw + 0, xw, !0), ww.setInt32(dw + 4, Math.floor(xw / 2 ** 32), !0)) : (ww.setInt32(dw + 0, Math.floor(xw / 2 ** 32), !0), ww.setUint32(dw + 4, xw, !0))
      },
      Fw = (ww, dw, xw) => Math.max(dw, Math.min(xw, ww)),
      Zw = (ww, dw, xw) => ww + (dw - ww) * xw,
      Xw = (ww, dw) => ww - Math.floor(ww / dw) * dw,
      Bw = "und",
      Lw = (ww, dw) => Math.round(ww / dw) * dw,
      gw = (ww, dw) => Math.round(ww * dw) / dw,
      wd = (ww, dw) => Math.floor(ww * dw) / dw,
      dd = ww => {
        let dw = 0;
        for (; ww;) dw++, ww >>= 1;
        return dw
      },
      xd = ww => {
        let dw = 0;
        for (; 0 !== ww;) ww &= ww - 1, dw++;
        return dw
      },
      sd = /^[a-z]{3}$/,
      Kd = ww => sd.test(ww),
      od = 1e6 * (1 + Number.EPSILON),
      vd = (ww, dw) => {
        const xw = ww < 0 ? -1 : 1;
        let sw = 0,
          Kw = 1,
          ow = 1,
          vw = 0,
          Ow = ww = Math.abs(ww);
        for (;;) {
          const ww = Math.floor(Ow),
            Ww = ww * ow + sw,
            Sw = ww * vw + Kw;
          if (Sw > dw) return {
            num: xw * ow,
            den: vw
          };
          if (sw = ow, Kw = vw, ow = Ww, vw = Sw, Ow = 1 / (Ow - ww), !isFinite(Ow)) break
        }
        return {
          num: xw * ow,
          den: vw
        }
      };
    class Od {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ww) {
        return this.currentPromise = this.currentPromise.then(ww)
      }
    }
    let Wd = null;
    const Sd = () => null !== Wd ? Wd : Wd = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Cd = null;
    const Hd = () => null !== Cd ? Cd : Cd = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let bd = null;
    const md = () => null !== bd ? bd : bd = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Dd = ww => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ww} is not available in this environment.` : `${ww} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Yd = ww => ww instanceof DOMException && "QuotaExceededError" === ww.name && /reclaimed/i.test(ww.message),
      td = (async () => {})().constructor,
      cd = ww => ww instanceof td || ww instanceof Promise || "function" === typeof ww?.then,
      Md = (ww, dw) => -1 !== ww ? ww : dw,
      nd = function*(ww) {
        for (const dw in ww) {
          const xw = ww[dw];
          void 0 !== xw && (yield {
            key: dw,
            value: xw
          })
        }
      },
      Vd = ww => {
        switch (ww.toLowerCase()) {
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
      Id = ww => {
        let dw = "";
        for (let xw = 0; xw < ww.length; xw++) dw += String.fromCharCode(ww[xw]);
        return btoa(dw)
      },
      Nd = (ww, dw) => {
        if (ww.length !== dw.length) return !1;
        for (let xw = 0; xw < ww.length; xw++)
          if (ww[xw] !== dw[xw]) return !1;
        return !0
      },
      Pd = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      yd = ww => "number" === typeof ww && !Number.isNaN(ww),
      Ed = (ww, dw) => {
        if (dw.includes("://")) return dw;
        if (ww.includes("://")) {
          const dw = ww.indexOf("?"); - 1 !== dw && (ww = ww.slice(0, dw))
        }
        let xw;
        if (dw.startsWith("/")) {
          const sw = ww.indexOf("://");
          if (-1 === sw) xw = dw;
          else {
            const Kw = ww.indexOf("/", sw + 3);
            xw = -1 === Kw ? ww + dw : ww.slice(0, Kw) + dw
          }
        } else {
          const sw = ww.lastIndexOf("/");
          xw = -1 === sw ? dw : ww.slice(0, sw + 1) + dw
        }
        let sw = "";
        const Kw = xw.indexOf("://");
        if (-1 !== Kw) {
          const ww = xw.indexOf("/", Kw + 3); - 1 !== ww && (sw = xw.slice(0, ww), xw = xw.slice(ww))
        }
        const ow = xw.split("/"),
          vw = [];
        for (const Ow of ow) ".." === Ow ? vw.pop() : "." !== Ow && vw.push(Ow);
        return sw + vw.join("/")
      },
      fd = (ww, dw) => {
        let xw = -1,
          sw = 1 / 0;
        for (let Kw = 0; Kw < ww.length; Kw++) {
          const ow = dw(ww[Kw]);
          ow < sw && (sw = ow, xw = Kw)
        }
        return xw
      },
      Jd = (ww, dw) => {
        let xw = -1,
          sw = -1 / 0;
        for (let Kw = 0; Kw < ww.length; Kw++) {
          const ow = dw(ww[Kw]);
          ow > sw && (sw = ow, xw = Kw)
        }
        return xw
      },
      pd = ww => {
        sw(Number.isInteger(ww.num)), sw(Number.isInteger(ww.den)), sw(0 !== ww.den);
        let dw = Math.abs(ww.num),
          xw = Math.abs(ww.den);
        for (; 0 !== xw;) {
          const ww = dw % xw;
          dw = xw, xw = ww
        }
        const Kw = dw || 1;
        return {
          num: ww.num / Kw,
          den: ww.den / Kw
        }
      },
      Td = (ww, dw) => {
        if ("object" !== typeof ww || !ww) throw new TypeError(`${dw} must be an object.`);
        if (!Number.isInteger(ww.left) || ww.left < 0) throw new TypeError(`${dw}.left must be a non-negative integer.`);
        if (!Number.isInteger(ww.top) || ww.top < 0) throw new TypeError(`${dw}.top must be a non-negative integer.`);
        if (!Number.isInteger(ww.width) || ww.width < 0) throw new TypeError(`${dw}.width must be a non-negative integer.`);
        if (!Number.isInteger(ww.height) || ww.height < 0) throw new TypeError(`${dw}.height must be a non-negative integer.`)
      };
    let Ud, Ad = 1;
    const jd = new Map,
      hd = new Map,
      qd = () => "undefined" === typeof window,
      ud = () => {
        const ww = new Map,
          dw = new Map;
        self.onmessage = xw => {
          const sw = xw.data;
          switch (sw.type) {
            case "set-timeout": {
              const dw = setTimeout((() => {
                ww.delete(sw.timerId), self.postMessage({
                  type: "fire",
                  timerId: sw.timerId
                })
              }), sw.delay);
              ww.set(sw.timerId, dw)
            }
            break;
            case "set-interval": {
              const ww = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: sw.timerId
                })
              }), sw.delay);
              dw.set(sw.timerId, ww)
            }
            break;
            case "clear-timeout": {
              const dw = ww.get(sw.timerId);
              void 0 !== dw && (clearTimeout(dw), ww.delete(sw.timerId))
            }
            break;
            case "clear-interval": {
              const ww = dw.get(sw.timerId);
              void 0 !== ww && (clearInterval(ww), dw.delete(sw.timerId))
            }
          }
        }
      },
      rd = () => {
        if (Ud) return Ud;
        const ww = `(${ud.toString()})();`,
          dw = URL.createObjectURL(new Blob([ww], {
            type: "text/javascript"
          }));
        return Ud = new Worker(dw), URL.revokeObjectURL(dw), Ud.onmessage = ww => {
          const dw = ww.data,
            xw = jd.get(dw.timerId);
          if (xw) return jd.delete(dw.timerId), void xw();
          const sw = hd.get(dw.timerId);
          sw && sw()
        }, Ud
      },
      ld = (ww, dw) => {
        if (qd()) return {
          id: setInterval(ww, dw)
        };
        const xw = Ad++;
        return hd.set(xw, (() => {
          ww()
        })), rd().postMessage({
          type: "set-interval",
          timerId: xw,
          delay: dw
        }), {
          id: xw
        }
      },
      kd = ww => {
        qd() ? clearInterval(ww.id) : (sw("number" === typeof ww.id), hd.delete(ww.id), rd().postMessage({
          type: "clear-interval",
          timerId: ww.id
        }))
      },
      Qd = ww => new Promise((dw => setTimeout(dw, ww))),
      Rd = ww => Array.isArray(ww) ? ww : [ww];
    class zd {
      constructor() {
        this._listeners = new Map
      }
      on(ww, dw, xw) {
        this._listeners.has(ww) || this._listeners.set(ww, new Set);
        const sw = {
          fn: dw,
          once: xw?.once ?? !1
        };
        return this._listeners.get(ww).add(sw), () => {
          this._listeners.get(ww)?.delete(sw)
        }
      }
      _emit() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        const [sw, Kw] = dw, ow = this._listeners.get(sw);
        if (ow)
          for (const Ow of ow) {
            try {
              Ow.fn(Kw)
            } catch (vw) {
              console.error(vw)
            }
            Ow.once && ow.delete(Ow)
          }
      }
    }
    const ed = ww => null !== ww && "object" === typeof ww && Object.getPrototypeOf(ww) === Object.prototype && Object.values(ww).every((ww => "string" === typeof ww))
  },
  43402: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => rx,
      e: () => lx,
      h: () => ux,
      k: () => hx,
      n: () => Qx
    });
    var sw = xw(43409),
      Kw = xw(43426);
    var ow;
    ! function(ww) {
      ww[ww.FrameCount = 1] = "FrameCount", ww[ww.FileSize = 2] = "FileSize", ww[ww.Toc = 4] = "Toc"
    }(ow || (ow = {}));
    var vw = xw(43432),
      Ow = xw(43392);
    class Ww {
      constructor(ww, dw, xw, sw, Kw) {
        this.bytes = ww, this.view = dw, this.offset = xw, this.start = sw, this.end = Kw, this.bufferPos = sw - xw
      }
      static tempFromBytes(ww) {
        return new Ww(ww, (0, Ow.qd)(ww), 0, 0, ww.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ww) {
        this.bufferPos = ww - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ww) {
        this.bufferPos += ww
      }
      slice(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ww;
        if (ww < this.start || ww + dw > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Ww(this.bytes, this.view, this.offset, ww, ww + dw)
      }
    }
    const Sw = (ww, dw) => {
        if (ww.filePos < ww.start || ww.filePos + dw > ww.end) throw new RangeError(`Tried reading [${ww.filePos}, ${ww.filePos+dw}), but slice is [${ww.start}, ${ww.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Cw = (ww, dw) => {
        Sw(ww, dw);
        const xw = ww.bytes.subarray(ww.bufferPos, ww.bufferPos + dw);
        return ww.bufferPos += dw, xw
      };
    var Hw, bw;
    ! function(ww) {
      ww[ww.Unsynchronisation = 128] = "Unsynchronisation", ww[ww.ExtendedHeader = 64] = "ExtendedHeader", ww[ww.ExperimentalIndicator = 32] = "ExperimentalIndicator", ww[ww.Footer = 16] = "Footer"
    }(Hw || (Hw = {})),
    function(ww) {
      ww[ww.ISO_8859_1 = 0] = "ISO_8859_1", ww[ww.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ww[ww.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ww[ww.UTF_8 = 3] = "UTF_8"
    }(bw || (bw = {}));
    var mw = xw(43399);
    class Dw {
      constructor(ww) {
        this.mutex = new Ow.e, this.trackTimestampInfo = new WeakMap, this.output = ww
      }
      onTrackClose(ww) {}
      validateTimestamp(ww, dw, xw) {
        let sw = this.trackTimestampInfo.get(ww);
        if (sw) {
          if (xw && (sw.maxTimestampBeforeLastKeyPacket = sw.maxTimestamp), null !== sw.maxTimestampBeforeLastKeyPacket && dw < sw.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${dw}s, but largest timestamp is ${sw.maxTimestampBeforeLastKeyPacket}s.`);
          sw.maxTimestamp = Math.max(sw.maxTimestamp, dw)
        } else {
          if (!xw) throw new Error("First packet must be a key packet.");
          sw = {
            maxTimestamp: dw,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ww, sw)
        }
      }
    }
    var Yw = xw(43429),
      tw = xw(43418);
    var Mw = xw(43436),
      nw = xw(43434);
    class Vw {
      constructor(ww) {
        this.writer = ww, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ww) {
        this.helperView.setUint32(0, ww, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ww) {
        this.helperView.setUint32(0, Math.floor(ww / 2 ** 32), !1), this.helperView.setUint32(4, ww, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ww) {
        for (let dw = 0; dw < ww.length; dw++) this.helperView.setUint8(dw % 8, ww.charCodeAt(dw)), dw % 8 === 7 && this.writer.write(this.helper);
        ww.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ww.length % 8))
      }
      writeBox(ww) {
        if (this.offsets.set(ww, this.writer.getPos()), ww.contents && !ww.children) this.writeBoxHeader(ww, ww.size ?? ww.contents.byteLength + 8), this.writer.write(ww.contents);
        else {
          const dw = this.writer.getPos();
          if (this.writeBoxHeader(ww, 0), ww.contents && this.writer.write(ww.contents), ww.children)
            for (const Kw of ww.children) Kw && this.writeBox(Kw);
          const xw = this.writer.getPos(),
            sw = ww.size ?? xw - dw;
          this.writer.seek(dw), this.writeBoxHeader(ww, sw), this.writer.seek(xw)
        }
      }
      writeBoxHeader(ww, dw) {
        this.writeU32(ww.largeSize ? 1 : dw), this.writeAscii(ww.type), ww.largeSize && this.writeU64(dw)
      }
      measureBoxHeader(ww) {
        return 8 + (ww.largeSize ? 8 : 0)
      }
      patchBox(ww) {
        const dw = this.offsets.get(ww);
        (0, Ow.S)(void 0 !== dw);
        const xw = this.writer.getPos();
        this.writer.seek(dw), this.writeBox(ww), this.writer.seek(xw)
      }
      measureBox(ww) {
        if (ww.contents && !ww.children) {
          return this.measureBoxHeader(ww) + ww.contents.byteLength
        } {
          let dw = this.measureBoxHeader(ww);
          if (ww.contents && (dw += ww.contents.byteLength), ww.children)
            for (const xw of ww.children) xw && (dw += this.measureBox(xw));
          return dw
        }
      }
    }
    const Iw = new Uint8Array(8),
      Nw = new DataView(Iw.buffer),
      Pw = ww => [(ww % 256 + 256) % 256],
      yw = ww => (Nw.setUint16(0, ww, !1), [Iw[0], Iw[1]]),
      Ew = ww => (Nw.setInt16(0, ww, !1), [Iw[0], Iw[1]]),
      fw = ww => (Nw.setUint32(0, ww, !1), [Iw[1], Iw[2], Iw[3]]),
      Jw = ww => (Nw.setUint32(0, ww, !1), [Iw[0], Iw[1], Iw[2], Iw[3]]),
      pw = ww => (Nw.setInt32(0, ww, !1), [Iw[0], Iw[1], Iw[2], Iw[3]]),
      Tw = ww => (Nw.setUint32(0, Math.floor(ww / 2 ** 32), !1), Nw.setUint32(4, ww, !1), [Iw[0], Iw[1], Iw[2], Iw[3], Iw[4], Iw[5], Iw[6], Iw[7]]),
      Uw = ww => (Nw.setInt32(0, Math.floor(ww / 2 ** 32), !1), Nw.setUint32(4, ww, !1), [Iw[0], Iw[1], Iw[2], Iw[3], Iw[4], Iw[5], Iw[6], Iw[7]]),
      iw = ww => (Nw.setInt16(0, 256 * ww, !1), [Iw[0], Iw[1]]),
      aw = ww => (Nw.setInt32(0, 65536 * ww, !1), [Iw[0], Iw[1], Iw[2], Iw[3]]),
      Aw = ww => (Nw.setInt32(0, 2 ** 30 * ww, !1), [Iw[0], Iw[1], Iw[2], Iw[3]]),
      jw = (ww, dw) => {
        const xw = [];
        let sw = ww;
        do {
          let ww = 127 & sw;
          sw >>= 7, xw.length > 0 && (ww |= 128), xw.push(ww), void 0 !== dw && dw--
        } while (sw > 0 || dw);
        return xw.reverse()
      },
      hw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xw = Array(ww.length).fill(null).map(((dw, xw) => ww.charCodeAt(xw)));
        return dw && xw.push(0), xw
      },
      qw = ww => [aw(ww[0]), aw(ww[1]), Aw(ww[2]), aw(ww[3]), aw(ww[4]), Aw(ww[5]), aw(ww[6]), aw(ww[7]), Aw(ww[8])],
      uw = (ww, dw, xw) => ({
        type: ww,
        contents: dw && new Uint8Array(dw.flat(10)),
        children: xw
      }),
      rw = (ww, dw, xw, sw, Kw) => uw(ww, [Pw(dw), fw(xw), sw ?? []], Kw),
      lw = () => uw("styp", [hw("iso5"), Jw(0), hw("iso5"), hw("iso6"), hw("mp41"), hw("cmfc"), hw("dash")]),
      kw = (ww, dw) => {
        const xw = Math.max(0, ww.minWrittenTimestamp);
        let sw = Math.max(0, ww.maxWrittenEndTimestamp - xw);
        return Number.isFinite(sw) || (sw = 0), rw("sidx", 1, 0, [Jw(1), Jw(mx), Tw(Yx(xw, mx)), Tw(0), yw(0), yw(1), Jw(2147483647 & dw), Jw(Yx(sw, mx)), Jw(0)])
      },
      Qw = ww => ({
        type: "mdat",
        largeSize: ww
      }),
      Rw = ww => uw("moov", void 0, [zw(ww.creationTime, ww.trackDatas), ...ww.trackDatas.map((dw => ew(dw, ww.creationTime))), ww.isFragmented ? Ad(ww.trackDatas) : null, Zd(ww)]),
      zw = (ww, dw) => {
        const xw = Math.max(0, ...dw.map((ww => Math.max(0, Yx(tx(ww), mx) + Yx(ww.startTimestampOffset ?? 0, mx))))),
          sw = Math.max(0, ...dw.map((ww => ww.track.id))) + 1,
          Kw = !(0, Ow.ic)(ww) || !(0, Ow.ic)(xw),
          ow = Kw ? Tw : Jw;
        return rw("mvhd", +Kw, 0, [ow(ww), ow(ww), Jw(mx), ow(xw), aw(1), iw(1), Array(10).fill(0), qw(Ow.p), Array(24).fill(0), Jw(sw)])
      },
      ew = (ww, dw) => {
        const xw = Dx(ww),
          sw = null !== ww.startTimestampOffset && 0 !== ww.startTimestampOffset;
        return uw("trak", void 0, [Gw(ww, dw), sw ? Fw(ww) : null, Zw(ww, dw), void 0 !== xw.name ? uw("udta", void 0, [uw("name", [...Ow.ld.encode(xw.name)])]) : null])
      },
      Gw = (ww, dw) => {
        const xw = Math.max(0, Yx(tx(ww), mx) + Yx(ww.startTimestampOffset ?? 0, mx)),
          sw = !(0, Ow.ic)(dw) || !(0, Ow.ic)(xw),
          Kw = sw ? Tw : Jw;
        let ow;
        if ("video" === ww.type && ww.track.metadata.transformationMatrix) ow = ww.track.metadata.transformationMatrix;
        else if ("video" === ww.type) {
          const {
            rotation: dw,
            flip: xw
          } = ww.track.metadata, sw = (0, Ow.yc)((0, Ow.Oc)(dw ?? 0), (0, Ow.Xc)(xw ? -1 : 1, 1));
          ow = (0, Ow.db)(sw, ww.info.width, ww.info.height)
        } else ow = Ow.p;
        let vw = 2;
        !1 !== ww.track.metadata.disposition?.default && (vw |= 1);
        const Ww = "video" === ww.type ? 0 : "audio" === ww.type ? 1 : "subtitle" === ww.type ? 2 : (0, Ow.O)(ww);
        return rw("tkhd", +sw, vw, [Kw(dw), Kw(dw), Jw(ww.track.id), Jw(0), Kw(xw), Array(8).fill(0), yw(0), yw(Ww), iw("audio" === ww.type ? 1 : 0), yw(0), qw(ow), aw("video" === ww.type ? ww.info.width : 0), aw("video" === ww.type ? ww.info.height : 0)])
      },
      Fw = ww => {
        const dw = ww.startTimestampOffset;
        if ((0, Ow.S)(null !== dw), dw > 0) {
          const xw = Yx(dw, mx),
            sw = Yx(tx(ww), mx),
            Kw = !(0, Ow.ic)(xw) || !(0, Ow.ic)(sw),
            ow = Kw ? Tw : Jw,
            vw = Kw ? Uw : pw;
          return uw("edts", void 0, [rw("elst", Kw ? 1 : 0, 0, [Jw(2), ow(xw), vw(-1), aw(1), ow(sw), vw(0), aw(1)])])
        } {
          const xw = Yx(-dw, ww.timescale),
            sw = Math.max(0, Yx(tx(ww), mx) + Yx(dw, mx)),
            Kw = !(0, Ow.Wb)(xw) || !(0, Ow.ic)(sw),
            ow = Kw ? Tw : Jw,
            vw = Kw ? Uw : pw;
          return uw("edts", void 0, [rw("elst", Kw ? 1 : 0, 0, [Jw(1), ow(sw), vw(xw), aw(1)])])
        }
      },
      Zw = (ww, dw) => uw("mdia", void 0, [Xw(ww, dw), gw(!0, Bw[ww.type], Lw[ww.type]), wd(ww)]),
      Xw = (ww, dw) => {
        const xw = Yx(tx(ww), ww.timescale),
          sw = !(0, Ow.ic)(dw) || !(0, Ow.ic)(xw),
          Kw = sw ? Tw : Jw;
        return rw("mdhd", +sw, 0, [Kw(dw), Kw(dw), Jw(ww.timescale), Kw(xw), yw(Sx(ww.track.metadata.languageCode ?? Ow.E)), yw(0)])
      },
      Bw = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Lw = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      gw = function(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return rw("hdlr", 0, 0, [ww ? hw("mhlr") : Jw(0), hw(dw), hw(sw), Jw(0), Jw(0), hw(xw, !0)])
      },
      wd = ww => uw("minf", void 0, [dd[ww.type](), xd(), od(ww)]),
      dd = {
        video: () => rw("vmhd", 0, 1, [yw(0), yw(0), yw(0), yw(0)]),
        audio: () => rw("smhd", 0, 0, [yw(0), yw(0)]),
        subtitle: () => rw("nmhd", 0, 0)
      },
      xd = () => uw("dinf", void 0, [sd()]),
      sd = () => rw("dref", 0, 0, [Jw(1)], [Kd()]),
      Kd = () => rw("url ", 0, 1),
      od = ww => {
        const dw = ww.compositionTimeOffsetTable.length > 1 || ww.compositionTimeOffsetTable.some((ww => 0 !== ww.sampleCompositionTimeOffset));
        return uw("stbl", void 0, [vd(ww), yd(ww), dw ? Td(ww) : null, dw ? Ud(ww) : null, fd(ww), Jd(ww), pd(ww), Ed(ww)])
      },
      vd = ww => {
        let dw;
        if ("video" === ww.type) dw = Od(sx(ww.track.source._codec, ww.info.decoderConfig.codec), ww);
        else if ("audio" === ww.type) {
          const xw = ox(ww.track.source._codec, ww.info.decoderConfig.codec, ww.muxer.isQuickTime);
          (0, Ow.S)(xw), dw = bd(xw, ww)
        } else "subtitle" === ww.type && (dw = Pd(Ox[ww.track.source._codec], ww));
        return (0, Ow.S)(dw), rw("stsd", 0, 0, [Jw(1)], [dw])
      },
      Od = (ww, dw) => uw(ww, [Array(6).fill(0), yw(1), yw(0), yw(0), Array(12).fill(0), yw(dw.info.width), yw(dw.info.height), Jw(4718592), Jw(4718592), Jw(0), yw(1), Pw(nw.e.length), hw(nw.e), Array(31 - nw.e.length).fill(0), yw(dw.info.hasAlphaChannel ? 32 : 24), Ew(65535)], [Kx[dw.track.source._codec]?.(dw) ?? null, Sd(dw), (0, Ow.mb)(dw.info.decoderConfig.colorSpace) ? null : Cd(dw), Wd(dw)]),
      Wd = ww => 0 === ww.avgBitrate && 0 === ww.maxBitrate ? null : uw("btrt", [Jw(0), Jw(ww.maxBitrate), Jw(ww.avgBitrate)]),
      Sd = ww => ww.info.pixelAspectRatio.num === ww.info.pixelAspectRatio.den ? null : uw("pasp", [Jw(ww.info.pixelAspectRatio.num), Jw(ww.info.pixelAspectRatio.den)]),
      Cd = ww => {
        const dw = ww.info.decoderConfig.colorSpace;
        return uw("colr", [hw(ww.muxer.isQuickTime ? "nclc" : "nclx"), yw(null != dw?.primaries ? Ow.h[dw.primaries] : 2), yw(null != dw?.transfer ? Ow.A[dw.transfer] : 2), yw(null != dw?.matrix ? Ow.s[dw.matrix] : 2), ww.muxer.isQuickTime ? [] : Pw((dw?.fullRange ? 1 : 0) << 7)])
      },
      Hd = ww => {
        if (!ww.info.decoderConfig) return null;
        const dw = ww.info.decoderConfig,
          xw = dw.codec.split("."),
          sw = Number(xw[1]),
          Kw = Number(xw[2]),
          ow = (Number(xw[3]) << 4) + ((xw[4] ? Number(xw[4]) : 1) << 1) + (xw[8] ? Number(xw[8]) : Number(dw.colorSpace?.fullRange ?? 0)),
          vw = xw[5] ? Number(xw[5]) : dw.colorSpace?.primaries ? Ow.h[dw.colorSpace.primaries] : 1,
          Ww = xw[6] ? Number(xw[6]) : dw.colorSpace?.transfer ? Ow.A[dw.colorSpace.transfer] : 1,
          Sw = xw[7] ? Number(xw[7]) : dw.colorSpace?.matrix ? Ow.s[dw.colorSpace.matrix] : 1;
        return rw("vpcC", 1, 0, [Pw(sw), Pw(Kw), Pw(ow), Pw(vw), Pw(Ww), Pw(Sw), yw(0)])
      },
      bd = (ww, dw) => {
        let xw, sw = 0,
          ow = 16;
        const vw = Kw.n.includes(dw.track.source._codec);
        if (vw) {
          const ww = dw.track.source._codec,
            {
              sampleSize: xw
            } = (0, Kw.S)(ww);
          ow = 8 * xw, ow > 16 && (sw = 1)
        }
        if (dw.muxer.isQuickTime && (sw = 1), 0 === sw) xw = [Array(6).fill(0), yw(1), yw(sw), yw(0), Jw(0), yw(dw.info.numberOfChannels), yw(ow), yw(0), yw(0), yw(dw.info.sampleRate < 65536 ? dw.info.sampleRate : 0), yw(0)];
        else {
          const ww = vw ? 0 : -2;
          xw = [Array(6).fill(0), yw(1), yw(sw), yw(0), Jw(0), yw(dw.info.numberOfChannels), yw(Math.min(ow, 16)), Ew(ww), yw(0), yw(dw.info.sampleRate < 65536 ? dw.info.sampleRate : 0), yw(0), vw ? [Jw(1), Jw(ow / 8), Jw(dw.info.numberOfChannels * ow / 8)] : [Jw(0), Jw(0), Jw(0)], Jw(2)]
        }
        return uw(ww, xw, [vx(dw.track.source._codec, dw.muxer.isQuickTime)?.(dw) ?? null, Wd(dw)])
      },
      md = ww => {
        let dw;
        switch (ww.track.source._codec) {
          case "aac":
            dw = 64;
            break;
          case "mp3":
            dw = 107;
            break;
          case "vorbis":
            dw = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ww.track.source._codec}`)
        }
        let xw = [...Pw(dw), ...Pw(21), ...fw(0), ...Jw(ww.maxBitrate), ...Jw(ww.avgBitrate)];
        if (ww.info.decoderConfig.description) {
          const dw = (0, Ow.rd)(ww.info.decoderConfig.description);
          xw = [...xw, ...Pw(5), ...jw(dw.byteLength), ...dw]
        }
        return xw = [...yw(1), ...Pw(0), ...Pw(4), ...jw(xw.length), ...xw, ...Pw(6), ...Pw(1), ...Pw(2)], xw = [...Pw(3), ...jw(xw.length), ...xw], rw("esds", 0, 0, xw)
      },
      Dd = ww => uw("wave", void 0, [Yd(ww), td(ww), uw("\0\0\0\0")]),
      Yd = ww => uw("frma", [hw(ox(ww.track.source._codec, ww.info.decoderConfig.codec, ww.muxer.isQuickTime))]),
      td = ww => {
        const {
          littleEndian: dw
        } = (0, Kw.S)(ww.track.source._codec);
        return uw("enda", [yw(+dw)])
      },
      cd = ww => {
        let dw = ww.info.numberOfChannels,
          xw = 3840,
          sw = ww.info.sampleRate,
          Kw = 0,
          ow = 0,
          vw = new Uint8Array(0);
        const Ww = ww.info.decoderConfig?.description;
        if (Ww) {
          (0, Ow.S)(Ww.byteLength >= 18);
          const ww = (0, Ow.rd)(Ww),
            Sw = (0, Yw.rb)(ww);
          dw = Sw.outputChannelCount, xw = Sw.preSkip, sw = Sw.inputSampleRate, Kw = Sw.outputGain, ow = Sw.channelMappingFamily, Sw.channelMappingTable && (vw = Sw.channelMappingTable)
        }
        return uw("dOps", [Pw(0), Pw(dw), yw(xw), Jw(sw), Ew(Kw), Pw(ow), ...vw])
      },
      Md = ww => {
        const dw = ww.info.decoderConfig?.description;
        (0, Ow.S)(dw);
        const xw = (0, Ow.rd)(dw);
        return rw("dfLa", 0, 0, [...xw.subarray(4)])
      },
      nd = ww => {
        const {
          littleEndian: dw,
          sampleSize: xw
        } = (0, Kw.S)(ww.track.source._codec);
        return rw("pcmC", 0, 0, [Pw(+dw), Pw(8 * xw)])
      },
      Vd = ww => {
        (0, Ow.S)(ww.info.primingPacket);
        const dw = (0, Yw.ib)(ww.info.primingPacket.data);
        if (!dw) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const xw = new Uint8Array(3),
          sw = new tw.b(xw);
        return sw.writeBits(2, dw.fscod), sw.writeBits(5, dw.bsid), sw.writeBits(3, dw.bsmod), sw.writeBits(3, dw.acmod), sw.writeBits(1, dw.lfeon), sw.writeBits(5, dw.bitRateCode), sw.writeBits(5, 0), uw("dac3", [...xw])
      },
      Id = ww => {
        (0, Ow.S)(ww.info.primingPacket);
        const dw = (0, Yw.nb)(ww.info.primingPacket.data);
        if (!dw) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let xw = 16;
        for (const vw of dw.substreams) xw += 23, vw.numDepSub > 0 ? xw += 9 : xw += 1;
        const sw = Math.ceil(xw / 8),
          Kw = new Uint8Array(sw),
          ow = new tw.b(Kw);
        ow.writeBits(13, dw.dataRate), ow.writeBits(3, dw.substreams.length - 1);
        for (const vw of dw.substreams) ow.writeBits(2, vw.fscod), ow.writeBits(5, vw.bsid), ow.writeBits(1, 0), ow.writeBits(1, 0), ow.writeBits(3, vw.bsmod), ow.writeBits(3, vw.acmod), ow.writeBits(1, vw.lfeon), ow.writeBits(3, 0), ow.writeBits(4, vw.numDepSub), vw.numDepSub > 0 ? ow.writeBits(9, vw.chanLoc) : ow.writeBits(1, 0);
        return uw("dec3", [...Kw])
      },
      Nd = ww => {
        (0, Ow.S)(ww.info.primingPacket);
        const dw = (0, Yw.jb)(ww.info.primingPacket.data);
        if (!dw) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return uw("ddts", [...(0, Yw.t)(dw)])
      },
      Pd = (ww, dw) => uw(ww, [Array(6).fill(0), yw(1)], [Wx[dw.track.source._codec](dw), Wd(dw)]),
      yd = ww => rw("stts", 0, 0, [Jw(ww.timeToSampleTable.length), ww.timeToSampleTable.map((ww => [Jw(ww.sampleCount), Jw(ww.sampleDelta)]))]),
      Ed = ww => {
        if (ww.samples.every((ww => "key" === ww.type))) return null;
        const dw = [...ww.samples.entries()].filter((ww => {
          let [, dw] = ww;
          return "key" === dw.type
        }));
        return rw("stss", 0, 0, [Jw(dw.length), dw.map((ww => {
          let [dw] = ww;
          return Jw(dw + 1)
        }))])
      },
      fd = ww => rw("stsc", 0, 0, [Jw(ww.compactlyCodedChunkTable.length), ww.compactlyCodedChunkTable.map((ww => [Jw(ww.firstChunk), Jw(ww.samplesPerChunk), Jw(1)]))]),
      Jd = ww => {
        if ("audio" === ww.type && ww.info.requiresPcmTransformation) {
          const {
            sampleSize: dw
          } = (0, Kw.S)(ww.track.source._codec);
          return rw("stsz", 0, 0, [Jw(dw * ww.info.numberOfChannels), Jw(ww.samples.reduce(((dw, xw) => dw + Yx(xw.duration, ww.timescale)), 0))])
        }
        return rw("stsz", 0, 0, [Jw(0), Jw(ww.samples.length), ww.samples.map((ww => Jw(ww.size)))])
      },
      pd = ww => ww.finalizedChunks.length > 0 && (0, Ow.pc)(ww.finalizedChunks).offset >= 2 ** 32 ? rw("co64", 0, 0, [Jw(ww.finalizedChunks.length), ww.finalizedChunks.map((ww => Tw(ww.offset)))]) : rw("stco", 0, 0, [Jw(ww.finalizedChunks.length), ww.finalizedChunks.map((ww => Jw(ww.offset)))]),
      Td = ww => rw("ctts", 1, 0, [Jw(ww.compositionTimeOffsetTable.length), ww.compositionTimeOffsetTable.map((ww => [Jw(ww.sampleCount), pw(ww.sampleCompositionTimeOffset)]))]),
      Ud = ww => {
        let dw = 1 / 0,
          xw = -1 / 0,
          sw = 1 / 0,
          Kw = -1 / 0;
        (0, Ow.S)(ww.compositionTimeOffsetTable.length > 0), (0, Ow.S)(ww.samples.length > 0);
        for (let vw = 0; vw < ww.compositionTimeOffsetTable.length; vw++) {
          const sw = ww.compositionTimeOffsetTable[vw];
          dw = Math.min(dw, sw.sampleCompositionTimeOffset), xw = Math.max(xw, sw.sampleCompositionTimeOffset)
        }
        for (let vw = 0; vw < ww.samples.length; vw++) {
          const dw = ww.samples[vw];
          sw = Math.min(sw, Yx(dw.timestamp, ww.timescale)), Kw = Math.max(Kw, Yx(dw.timestamp + dw.duration, ww.timescale))
        }
        const ow = Math.max(-dw, 0);
        return Kw >= 2 ** 31 ? null : rw("cslg", 0, 0, [pw(ow), pw(dw), pw(xw), pw(sw), pw(Kw)])
      },
      Ad = ww => uw("mvex", void 0, ww.map(jd)),
      jd = ww => rw("trex", 0, 0, [Jw(ww.track.id), Jw(1), Jw(0), Jw(0), Jw(0)]),
      hd = (ww, dw) => uw("moof", void 0, [qd(ww), ...dw.map(rd)]),
      qd = ww => rw("mfhd", 0, 0, [Jw(ww)]),
      ud = ww => {
        let dw = 0,
          xw = 0;
        const sw = "delta" === ww.type;
        return xw |= +sw, dw |= sw ? 1 : 2, dw << 24 | xw << 16
      },
      rd = ww => uw("traf", void 0, [ld(ww), kd(ww), Qd(ww)]),
      ld = ww => {
        (0, Ow.S)(ww.currentChunk);
        let dw = 0;
        dw |= 8, dw |= 16, dw |= 32, dw |= 131072;
        const xw = ww.currentChunk.samples[1] ?? ww.currentChunk.samples[0],
          sw = {
            duration: xw.timescaleUnitsToNextSample,
            size: xw.size,
            flags: ud(xw)
          };
        return rw("tfhd", 0, 131128, [Jw(ww.track.id), Jw(sw.duration), Jw(sw.size), Jw(sw.flags)])
      },
      kd = ww => ((0, Ow.S)(ww.currentChunk), rw("tfdt", 1, 0, [Tw(Yx(ww.currentChunk.startTimestamp, ww.timescale))])),
      Qd = ww => {
        (0, Ow.S)(ww.currentChunk);
        const dw = ww.currentChunk.samples.map((ww => ww.timescaleUnitsToNextSample)),
          xw = ww.currentChunk.samples.map((ww => ww.size)),
          sw = ww.currentChunk.samples.map(ud),
          Kw = ww.currentChunk.samples.map((dw => Yx(dw.timestamp - dw.decodeTimestamp, ww.timescale))),
          ow = new Set(dw),
          vw = new Set(xw),
          Ww = new Set(sw),
          Sw = new Set(Kw),
          Cw = 2 === Ww.size && sw[0] !== sw[1],
          Hw = ow.size > 1,
          bw = vw.size > 1,
          mw = !Cw && Ww.size > 1,
          Dw = Sw.size > 1 || [...Sw].some((ww => 0 !== ww));
        let Yw = 0;
        return Yw |= 1, Yw |= 4 * +Cw, Yw |= 256 * +Hw, Yw |= 512 * +bw, Yw |= 1024 * +mw, Yw |= 2048 * +Dw, rw("trun", 1, Yw, [Jw(ww.currentChunk.samples.length), Jw(ww.currentChunk.offset - ww.currentChunk.moofOffset || 0), Cw ? Jw(sw[0]) : [], ww.currentChunk.samples.map(((ww, ow) => [Hw ? Jw(dw[ow]) : [], bw ? Jw(xw[ow]) : [], mw ? Jw(sw[ow]) : [], Dw ? pw(Kw[ow]) : []]))])
      },
      Rd = ww => rw("tfra", 1, 0, [Jw(ww.track.id), Jw(63), Jw(ww.finalizedChunks.length), ww.finalizedChunks.map((dw => [Tw(Yx(dw.samples[0].timestamp, ww.timescale)), Tw(dw.moofOffset), Jw(dw.trafIndex + 1), Jw(1), Jw(1)]))]),
      zd = () => rw("mfro", 0, 0, [Jw(0)]),
      ed = () => uw("vtte"),
      Gd = (ww, dw, xw, sw, Kw) => uw("vttc", void 0, [null !== Kw ? uw("vsid", [pw(Kw)]) : null, null !== xw ? uw("iden", [...Ow.ld.encode(xw)]) : null, null !== dw ? uw("ctim", [...Ow.ld.encode((0, Mw.c)(dw))]) : null, null !== sw ? uw("sttg", [...Ow.ld.encode(sw)]) : null, uw("payl", [...Ow.ld.encode(ww)])]),
      Fd = ww => uw("vtta", [...Ow.ld.encode(ww)]),
      Zd = ww => {
        const dw = [],
          xw = ww.format._options.metadataFormat ?? "auto",
          sw = ww.output._metadataTags;
        if ("mdir" === xw || "auto" === xw && !ww.isQuickTime) {
          const ww = wx(sw);
          ww && dw.push(ww)
        } else if ("mdta" === xw) {
          const ww = dx(sw);
          ww && dw.push(ww)
        } else("udta" === xw || "auto" === xw && ww.isQuickTime) && Xd(dw, ww.output._metadataTags);
        return 0 === dw.length ? null : uw("udta", void 0, dw)
      },
      Xd = (ww, dw) => {
        for (const {
            key: xw,
            value: sw
          }
          of(0, Ow.oc)(dw)) switch (xw) {
          case "title":
            ww.push(Bd("\xa9nam", sw));
            break;
          case "description":
            ww.push(Bd("\xa9des", sw));
            break;
          case "artist":
            ww.push(Bd("\xa9ART", sw));
            break;
          case "album":
            ww.push(Bd("\xa9alb", sw));
            break;
          case "albumArtist":
            ww.push(Bd("albr", sw));
            break;
          case "genre":
            ww.push(Bd("\xa9gen", sw));
            break;
          case "date":
            ww.push(Bd("\xa9day", sw.toISOString().slice(0, 10)));
            break;
          case "comment":
            ww.push(Bd("\xa9cmt", sw));
            break;
          case "lyrics":
            ww.push(Bd("\xa9lyr", sw));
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
            (0, Ow.O)(xw)
        }
        if (dw.raw)
          for (const xw in dw.raw) {
            const sw = dw.raw[xw];
            null == sw || 4 !== xw.length || ww.some((ww => ww.type === xw)) || ("string" === typeof sw ? ww.push(Bd(xw, sw)) : sw instanceof Uint8Array && ww.push(uw(xw, Array.from(sw))))
          }
      },
      Bd = (ww, dw) => {
        const xw = Ow.ld.encode(dw);
        return uw(ww, [yw(xw.length), yw(Sx("und")), Array.from(xw)])
      },
      Ld = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      gd = (ww, dw) => {
        const xw = [];
        for (const {
            key: sw,
            value: Kw
          }
          of(0, Ow.oc)(ww)) switch (sw) {
          case "title":
            xw.push({
              key: dw ? "title" : "\xa9nam",
              value: xx(Kw)
            });
            break;
          case "description":
            xw.push({
              key: dw ? "description" : "\xa9des",
              value: xx(Kw)
            });
            break;
          case "artist":
            xw.push({
              key: dw ? "artist" : "\xa9ART",
              value: xx(Kw)
            });
            break;
          case "album":
            xw.push({
              key: dw ? "album" : "\xa9alb",
              value: xx(Kw)
            });
            break;
          case "albumArtist":
            xw.push({
              key: dw ? "album_artist" : "aART",
              value: xx(Kw)
            });
            break;
          case "comment":
            xw.push({
              key: dw ? "comment" : "\xa9cmt",
              value: xx(Kw)
            });
            break;
          case "genre":
            xw.push({
              key: dw ? "genre" : "\xa9gen",
              value: xx(Kw)
            });
            break;
          case "beatsPerMinute":
            dw || xw.push({
              key: "tmpo",
              value: uw("data", [Jw(21), Jw(0), yw(Kw)])
            });
            break;
          case "lyrics":
            xw.push({
              key: dw ? "lyrics" : "\xa9lyr",
              value: xx(Kw)
            });
            break;
          case "date":
            xw.push({
              key: dw ? "date" : "\xa9day",
              value: xx(Kw.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ww of Kw) "coverFront" === ww.kind && xw.push({
              key: "covr",
              value: uw("data", [Jw(Ld[ww.mimeType] ?? 0), Jw(0), Array.from(ww.data)])
            });
            break;
          case "trackNumber":
            if (dw) {
              const dw = void 0 !== ww.tracksTotal ? `${Kw}/${ww.tracksTotal}` : Kw.toString();
              xw.push({
                key: "track",
                value: xx(dw)
              })
            } else xw.push({
              key: "trkn",
              value: uw("data", [Jw(0), Jw(0), yw(0), yw(Kw), yw(ww.tracksTotal ?? 0), yw(0)])
            });
            break;
          case "discNumber":
            dw || xw.push({
              key: "disc",
              value: uw("data", [Jw(0), Jw(0), yw(0), yw(Kw), yw(ww.discsTotal ?? 0), yw(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Ow.O)(sw)
        }
        if (ww.raw)
          for (const sw in ww.raw) {
            const Kw = ww.raw[sw];
            null == Kw || !dw && 4 !== sw.length || xw.some((ww => ww.key === sw)) || ("string" === typeof Kw ? xw.push({
              key: sw,
              value: xx(Kw)
            }) : Kw instanceof Uint8Array ? xw.push({
              key: sw,
              value: uw("data", [Jw(0), Jw(0), Array.from(Kw)])
            }) : Kw instanceof mw.i && xw.push({
              key: sw,
              value: uw("data", [Jw(Ld[Kw.mimeType] ?? 0), Jw(0), Array.from(Kw.data)])
            }))
          }
        return xw
      },
      wx = ww => {
        const dw = gd(ww, !1);
        return 0 === dw.length ? null : rw("meta", 0, 0, void 0, [gw(!1, "mdir", "", "appl"), uw("ilst", void 0, dw.map((ww => uw(ww.key, void 0, [ww.value]))))])
      },
      dx = ww => {
        const dw = gd(ww, !0);
        return 0 === dw.length ? null : uw("meta", void 0, [gw(!1, "mdta", ""), rw("keys", 0, 0, [Jw(dw.length)], dw.map((ww => uw("mdta", [...Ow.ld.encode(ww.key)])))), uw("ilst", void 0, dw.map(((ww, dw) => {
          const xw = String.fromCharCode(...Jw(dw + 1));
          return uw(xw, void 0, [ww.value])
        })))])
      },
      xx = ww => uw("data", [Jw(1), Jw(0), ...Ow.ld.encode(ww)]),
      sx = (ww, dw) => {
        switch (ww) {
          case "avc":
            return dw.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return dw
        }
      },
      Kx = {
        avc: ww => ww.info.decoderConfig && uw("avcC", [...(0, Ow.rd)(ww.info.decoderConfig.description)]),
        hevc: ww => ww.info.decoderConfig && uw("hvcC", [...(0, Ow.rd)(ww.info.decoderConfig.description)]),
        vp8: Hd,
        vp9: Hd,
        av1: ww => uw("av1C", (0, Kw.F)(ww.info.decoderConfig.codec)),
        prores: null
      },
      ox = (ww, dw, xw) => {
        switch (ww) {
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
            return dw
        }
        if (xw) switch (ww) {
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
        } else switch (ww) {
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
      vx = (ww, dw) => {
        switch (ww) {
          case "aac":
          case "mp3":
          case "vorbis":
            return md;
          case "opus":
            return cd;
          case "flac":
            return Md;
          case "ac3":
            return Vd;
          case "eac3":
            return Id;
          case "dts":
            return Nd
        }
        if (dw) switch (ww) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Dd
        } else switch (ww) {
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
            return nd
        }
        return null
      },
      Ox = {
        webvtt: "wvtt"
      },
      Wx = {
        webvtt: ww => uw("vttC", [...Ow.ld.encode(ww.info.config.description)])
      },
      Sx = ww => {
        (0, Ow.S)(3 === ww.length);
        let dw = 0;
        for (let xw = 0; xw < 3; xw++) dw <<= 5, dw += ww.charCodeAt(xw) - 96;
        return dw
      };
    var Cx = xw(43441),
      Hx = xw(43449);
    const bx = ww => {
        const dw = ww.filePos,
          xw = Cw(ww, 9),
          sw = new tw.b(xw);
        if (4095 !== sw.readBits(12)) return null;
        sw.skipBits(1);
        if (0 !== sw.readBits(2)) return null;
        const Kw = sw.readBits(1),
          ow = sw.readBits(2) + 1,
          vw = sw.readBits(4);
        if (15 === vw) return null;
        sw.skipBits(1);
        const Ow = sw.readBits(3);
        if (0 === Ow) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        sw.skipBits(1), sw.skipBits(1), sw.skipBits(1), sw.skipBits(1);
        const Ww = sw.readBits(13);
        sw.skipBits(11);
        const Sw = sw.readBits(2) + 1;
        if (1 !== Sw) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Hw = null;
        return 1 === Kw ? ww.filePos -= 2 : Hw = sw.readBits(16), {
          objectType: ow,
          samplingFrequencyIndex: vw,
          channelConfiguration: Ow,
          frameLength: Ww,
          numberOfAacFrames: Sw,
          crcCheck: Hw,
          startPos: dw
        }
      },
      mx = 57600,
      Dx = ww => {
        const dw = {},
          xw = ww.track;
        return void 0 !== xw.metadata.name && (dw.name = xw.metadata.name), dw
      },
      Yx = function(ww, dw) {
        const xw = ww * dw;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(xw) : xw
      },
      tx = ww => {
        if (0 === ww.samples.length) return 0;
        let dw = 1 / 0,
          xw = -1 / 0;
        for (let sw = 0; sw < ww.samples.length; sw++) {
          const Kw = ww.samples[sw];
          Kw.timestamp < dw && (dw = Kw.timestamp), Kw.timestamp + Kw.duration > xw && (xw = Kw.timestamp + Kw.duration)
        }
        return dw === 1 / 0 ? 0 : xw - dw
      };
    class cx extends Dw {
      constructor(ww, dw) {
        super(ww), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Hx.c, this.auxWriter = new Cx.c(this.auxTarget, !1), this.auxBoxWriter = new Vw(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Ow.Fc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = dw, this.formatOptions = {
          ...dw._options
        }, this.isQuickTime = dw instanceof lx, this.isCmaf = dw instanceof rx, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (dw instanceof rx ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ww = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ww => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ww instanceof Hx.c)), this.boxWriter = new Vw(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Hx.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ww = await this.output._getInitTarget(),
            dw = new Cx.c(ww, !0);
          dw.start(), this.initWriter = dw, this.initBoxWriter = new Vw(dw)
        }
        const dw = this.output.tracks.some((ww => ww.isVideoTrack() && "avc" === ww.source._codec));
        {
          const ww = this.initBoxWriter ?? this.boxWriter;
          if ((0, Ow.S)(ww), this.formatOptions.onFtyp && ww.writer.startTrackingWrites(), ww.writeBox((ww => {
              const dw = 512;
              return ww.isQuickTime ? uw("ftyp", [hw("qt  "), Jw(dw), hw("qt  ")]) : ww.fragmented ? ww.cmaf ? uw("ftyp", [hw("iso5"), Jw(dw), hw("iso5"), hw("iso6"), hw("mp41"), hw("cmfc"), hw("dash")]) : uw("ftyp", [hw("iso5"), Jw(dw), hw("iso5"), hw("iso6"), hw("mp41")]) : uw("ftyp", [hw("isom"), Jw(dw), hw("isom"), ww.holdsAvc ? hw("avc1") : [], hw("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: dw,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: dw,
              start: xw
            } = ww.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(dw, xw)
          }
          this.ftypSize = ww.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const xw of this.output.tracks)
            if (void 0 === xw.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Qw(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const xw of this.output.tracks) xw.isVideoTrack() && xw.metadata.decoderConfig ? this.getVideoTrackData(xw, xw.metadata.primingPacket ?? null, {
          decoderConfig: xw.metadata.decoderConfig
        }) : xw.isAudioTrack() && xw.metadata.decoderConfig && this.getAudioTrackData(xw, xw.metadata.primingPacket ?? null, {
          decoderConfig: xw.metadata.decoderConfig
        });
        ww()
      }
      allTracksAreKnown() {
        for (const ww of this.output.tracks)
          if (!ww.source._closed && !this.trackDatas.some((dw => dw.track === ww))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ww = this.trackDatas.map((ww => {
          if ("video" === ww.type) return ww.info.decoderConfig.codec;
          if ("audio" === ww.type) return ww.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ww.track.source._codec]
        }));
        return (ww => {
          let dw = (ww.hasVideo ? "video/" : ww.hasAudio ? "audio/" : "application/") + (ww.isQuickTime ? "quicktime" : "mp4");
          ww.codecStrings.length > 0 && (dw += `; codecs="${[...new Set(ww.codecStrings)].join(", ")}"`);
          return dw
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ww => "video" === ww.type)),
          hasAudio: this.trackDatas.some((ww => "audio" === ww.type)),
          codecStrings: ww
        })
      }
      getVideoTrackData(ww, dw, xw) {
        const sw = this.trackDatas.find((dw => dw.track === ww));
        if (sw) return sw;
        (0, Kw.Y)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig);
        const ow = {
          ...xw.decoderConfig
        };
        (0, Ow.S)(void 0 !== ow.codedWidth), (0, Ow.S)(void 0 !== ow.codedHeight);
        let vw = !1;
        if ("avc" !== ww.source._codec || ow.description) {
          if ("hevc" === ww.source._codec && !ow.description) {
            if (!dw) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ww = (0, Yw.R)(dw.data);
            if (!ww) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            ow.description = (0, Yw.ub)(ww), vw = !0
          }
        } else {
          if (!dw) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ww = (0, Yw.O)(dw.data);
          if (!ww) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          ow.description = (0, Yw.tb)(ww), vw = !0
        }
        const Ww = (0, Ow.ob)(1 / (ww.metadata.frameRate ?? mx), 1e6).den,
          Sw = ow.displayAspectWidth,
          Cw = ow.displayAspectHeight,
          Hw = void 0 === Sw || void 0 === Cw ? {
            num: 1,
            den: 1
          } : (0, Ow.jd)({
            num: Sw * ow.codedHeight,
            den: Cw * ow.codedWidth
          }),
          bw = "ap4h" === ow.codec || "ap4x" === ow.codec,
          mw = {
            muxer: this,
            track: ww,
            type: "video",
            info: {
              width: ow.codedWidth,
              height: ow.codedHeight,
              pixelAspectRatio: Hw,
              decoderConfig: ow,
              requiresAnnexBTransformation: vw,
              hasAlphaChannel: bw
            },
            timescale: Ww,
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
            avgBitrate: ww.source._nominalBitrate ?? ww.metadata.averageBitrate ?? 0,
            maxBitrate: ww.source._nominalBitrate ?? ww.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(mw), this.trackDatas.sort(((ww, dw) => ww.track.id - dw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), mw
      }
      getAudioTrackData(ww, dw, xw) {
        const ow = this.trackDatas.find((dw => dw.track === ww));
        if (ow) return ow;
        (0, Kw.V)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig);
        const vw = {
          ...xw.decoderConfig
        };
        let Sw = !1;
        if ("aac" === ww.source._codec && !vw.description) {
          if (!dw) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ww = bx(Ww.tempFromBytes(dw.data));
          if (!ww) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const xw = sw.g[ww.samplingFrequencyIndex],
            Kw = sw.e[ww.channelConfiguration];
          if (void 0 === xw || void 0 === Kw) throw new Error("Invalid ADTS frame header.");
          vw.description = (0, sw.j)({
            objectType: ww.objectType,
            outputSampleRate: xw,
            outputNumberOfChannels: Kw
          }), Sw = !0
        }
        if (!dw) {
          if ("ac3" === ww.source._codec || "eac3" === ww.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ww.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Cw = {
          muxer: this,
          track: ww,
          type: "audio",
          info: {
            numberOfChannels: xw.decoderConfig.numberOfChannels,
            sampleRate: xw.decoderConfig.sampleRate,
            decoderConfig: vw,
            requiresPcmTransformation: !this.isFragmented && Kw.n.includes(ww.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Sw,
            primingPacket: dw
          },
          timescale: vw.sampleRate,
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
          avgBitrate: ww.source._nominalBitrate ?? ww.metadata.averageBitrate ?? 0,
          maxBitrate: ww.source._nominalBitrate ?? ww.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Cw), this.trackDatas.sort(((ww, dw) => ww.track.id - dw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Cw
      }
      getSubtitleTrackData(ww, dw) {
        const xw = this.trackDatas.find((dw => dw.track === ww));
        if (xw) return xw;
        (0, Kw.X)(dw), (0, Ow.S)(dw), (0, Ow.S)(dw.config);
        const sw = {
          muxer: this,
          track: ww,
          type: "subtitle",
          info: {
            config: dw.config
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
          avgBitrate: ww.source._nominalBitrate ?? ww.metadata.averageBitrate ?? 0,
          maxBitrate: ww.source._nominalBitrate ?? ww.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(sw), this.trackDatas.sort(((ww, dw) => ww.track.id - dw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), sw
      }
      async addEncodedVideoPacket(ww, dw, xw) {
        const sw = await this.mutex.acquire();
        try {
          const sw = this.getVideoTrackData(ww, dw, xw);
          let Kw = dw.data;
          if (sw.info.requiresAnnexBTransformation) {
            const ww = [...(0, Yw.cb)(Kw)].map((ww => Kw.subarray(ww.offset, ww.offset + ww.length)));
            if (0 === ww.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Kw = (0, Yw.z)(ww, 4)
          }
          this.validateTimestamp(sw.track, dw.timestamp, "key" === dw.type);
          const ow = this.createSampleForTrack(sw, Kw, dw.timestamp, dw.duration, dw.type);
          await this.registerSample(sw, ow)
        } finally {
          sw()
        }
      }
      async addEncodedAudioPacket(ww, dw, xw) {
        const sw = await this.mutex.acquire();
        try {
          const sw = this.getAudioTrackData(ww, dw, xw);
          let ow = dw.data;
          if (sw.info.requiresAdtsStripping) {
            const ww = bx(Ww.tempFromBytes(ow));
            if (!ww) throw new Error("Expected ADTS frame, didn't get one.");
            const dw = null === ww.crcCheck ? 7 : 9;
            ow = ow.subarray(dw)
          }
          this.validateTimestamp(sw.track, dw.timestamp, "key" === dw.type);
          let vw = dw.timestamp,
            Ow = dw.duration;
          if (sw.info.requiresPcmTransformation) {
            const ww = (0, Kw.S)(sw.info.decoderConfig.codec).sampleSize * sw.info.numberOfChannels;
            if (Ow = ow.byteLength / ww / sw.info.sampleRate, null !== sw.info.expectedNextPcmPacketTimestamp) {
              const ww = vw - sw.info.expectedNextPcmPacketTimestamp;
              if (ww < .01) vw = sw.info.expectedNextPcmPacketTimestamp;
              else {
                const dw = await this.padWithSilence(sw, sw.info.expectedNextPcmPacketTimestamp, ww);
                vw = sw.info.expectedNextPcmPacketTimestamp + dw
              }
            }
            sw.info.expectedNextPcmPacketTimestamp = vw + Ow
          }
          const Sw = this.createSampleForTrack(sw, ow, vw, Ow, dw.type);
          await this.registerSample(sw, Sw)
        } finally {
          sw()
        }
      }
      async padWithSilence(ww, dw, xw) {
        const sw = Yx(xw, ww.timescale);
        if (xw = sw / ww.timescale, sw > 0) {
          const {
            sampleSize: ow,
            silentValue: vw
          } = (0, Kw.S)(ww.info.decoderConfig.codec), Ow = sw * ww.info.numberOfChannels, Ww = new Uint8Array(ow * Ow).fill(vw), Sw = this.createSampleForTrack(ww, new Uint8Array(Ww.buffer), dw, xw, "key");
          await this.registerSample(ww, Sw)
        }
        return xw
      }
      async addSubtitleCue(ww, dw, xw) {
        const sw = await this.mutex.acquire();
        try {
          const sw = this.getSubtitleTrackData(ww, xw);
          this.validateTimestamp(sw.track, dw.timestamp, !0), "webvtt" === ww.source._codec && (sw.cueQueue.push(dw), await this.processWebVTTCues(sw, dw.timestamp))
        } finally {
          sw()
        }
      }
      async processWebVTTCues(ww, dw) {
        for (; ww.cueQueue.length > 0;) {
          ww.lastCueEndTimestamp ??= Math.min(0, ww.cueQueue[0].timestamp);
          const xw = new Set([]);
          for (const Sw of ww.cueQueue)(0, Ow.S)(Sw.timestamp <= dw), (0, Ow.S)(ww.lastCueEndTimestamp <= Sw.timestamp + Sw.duration), xw.add(Math.max(Sw.timestamp, ww.lastCueEndTimestamp)), xw.add(Sw.timestamp + Sw.duration);
          const sw = [...xw].sort(((ww, dw) => ww - dw)),
            Kw = sw[0],
            ow = sw[1] ?? Kw;
          if (dw < ow) break;
          if (ww.lastCueEndTimestamp < Kw) {
            this.auxWriter.seek(0);
            const dw = ed();
            this.auxBoxWriter.writeBox(dw);
            const xw = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              sw = this.createSampleForTrack(ww, xw, ww.lastCueEndTimestamp, Kw - ww.lastCueEndTimestamp, "key");
            await this.registerSample(ww, sw), ww.lastCueEndTimestamp = Kw
          }
          this.auxWriter.seek(0);
          for (let dw = 0; dw < ww.cueQueue.length; dw++) {
            const xw = ww.cueQueue[dw];
            if (xw.timestamp >= ow) break;
            Mw.f.lastIndex = 0;
            const sw = Mw.f.test(xw.text),
              vw = xw.timestamp + xw.duration;
            let Ow = ww.cueToSourceId.get(xw);
            if (void 0 === Ow && ow < vw && (Ow = ww.nextSourceId++, ww.cueToSourceId.set(xw, Ow)), xw.notes) {
              const ww = Fd(xw.notes);
              this.auxBoxWriter.writeBox(ww)
            }
            const Ww = Gd(xw.text, sw ? Kw : null, xw.identifier ?? null, xw.settings ?? null, Ow ?? null);
            this.auxBoxWriter.writeBox(Ww), vw === ow && ww.cueQueue.splice(dw--, 1)
          }
          const vw = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Ww = this.createSampleForTrack(ww, vw, Kw, ow - Kw, "key");
          await this.registerSample(ww, Ww), ww.lastCueEndTimestamp = ow
        }
      }
      createSampleForTrack(ww, dw, xw, sw, Kw) {
        return {
          timestamp: xw,
          decodeTimestamp: xw,
          duration: sw,
          data: dw,
          size: dw.byteLength,
          type: Kw,
          timescaleUnitsToNextSample: Yx(sw, ww.timescale)
        }
      }
      processTimestamps(ww, dw) {
        if (0 === ww.timestampProcessingQueue.length) return;
        if ("audio" === ww.type && ww.info.requiresPcmTransformation) {
          (0, Ow.S)(!this.isFragmented), ww.startTimestampOffset ??= ww.timestampProcessingQueue[0].timestamp;
          let dw = 0;
          for (let xw = 0; xw < ww.timestampProcessingQueue.length; xw++) {
            const sw = ww.timestampProcessingQueue[xw];
            dw += Yx(sw.duration, ww.timescale)
          }
          if (0 === ww.timeToSampleTable.length) ww.timeToSampleTable.push({
            sampleCount: dw,
            sampleDelta: 1
          });
          else {
            (0, Ow.pc)(ww.timeToSampleTable).sampleCount += dw
          }
          return void(ww.timestampProcessingQueue.length = 0)
        }
        const xw = ww.timestampProcessingQueue.map((ww => ww.timestamp)).sort(((ww, dw) => ww - dw));
        this.isFragmented ? ww.startTimestampOffset ??= Math.min(xw[0], 0) : ww.startTimestampOffset ??= xw[0];
        for (let sw = 0; sw < ww.timestampProcessingQueue.length; sw++) {
          const dw = ww.timestampProcessingQueue[sw];
          dw.decodeTimestamp = xw[sw];
          const Kw = Yx(dw.timestamp - dw.decodeTimestamp, ww.timescale),
            ow = Yx(dw.duration, ww.timescale);
          if (null !== ww.lastTimescaleUnits) {
            (0, Ow.S)(ww.lastSample);
            const xw = Yx(dw.decodeTimestamp, ww.timescale, !1),
              sw = Math.round(xw - ww.lastTimescaleUnits);
            if ((0, Ow.S)(sw >= 0), ww.lastTimescaleUnits += sw, ww.lastSample.timescaleUnitsToNextSample = sw, !this.isFragmented) {
              let dw = (0, Ow.pc)(ww.timeToSampleTable);
              if ((0, Ow.S)(dw), 1 === dw.sampleCount) {
                dw.sampleDelta = sw;
                const xw = ww.timeToSampleTable[ww.timeToSampleTable.length - 2];
                xw && xw.sampleDelta === sw && (xw.sampleCount++, ww.timeToSampleTable.pop(), dw = xw)
              } else dw.sampleDelta !== sw && (dw.sampleCount--, ww.timeToSampleTable.push(dw = {
                sampleCount: 1,
                sampleDelta: sw
              }));
              dw.sampleDelta === ow ? dw.sampleCount++ : ww.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: ow
              });
              const xw = (0, Ow.pc)(ww.compositionTimeOffsetTable);
              (0, Ow.S)(xw), xw.sampleCompositionTimeOffset === Kw ? xw.sampleCount++ : ww.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Kw
              })
            }
          } else ww.lastTimescaleUnits = Yx(dw.decodeTimestamp, ww.timescale, !1), this.isFragmented || (ww.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: ow
          }), ww.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Kw
          }));
          ww.lastSample = dw
        }
        if (ww.timestampProcessingQueue.length = 0, (0, Ow.S)(ww.lastSample), (0, Ow.S)(null !== ww.lastTimescaleUnits), void 0 !== dw && 0 === ww.lastSample.timescaleUnitsToNextSample) {
          (0, Ow.S)("key" === dw.type);
          const xw = Yx(dw.timestamp, ww.timescale, !1),
            sw = Math.round(xw - ww.lastTimescaleUnits);
          ww.lastSample.timescaleUnitsToNextSample = sw
        }
      }
      async registerSample(ww, dw) {
        "key" === dw.type && this.processTimestamps(ww, dw), ww.timestampProcessingQueue.push(dw), this.isFragmented ? (ww.sampleQueue.push(dw), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ww, dw) : await this.addSampleToTrack(ww, dw)
      }
      async addSampleToTrack(ww, dw) {
        if (!this.isFragmented && (ww.samples.push(dw), "reserve" === this.fastStart)) {
          const dw = ww.track.metadata.maximumPacketCount;
          if ((0, Ow.S)(void 0 !== dw), ww.samples.length > dw) throw new Error(`Track #${ww.track.id} has already reached the maximum packet count (${dw}). Either add less packets or increase the maximum packet count.`)
        }
        let xw = !1;
        if (ww.currentChunk) {
          ww.currentChunk.startTimestamp = Math.min(ww.currentChunk.startTimestamp, dw.timestamp);
          const sw = dw.timestamp - ww.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Kw = this.trackDatas.every((xw => {
              if (ww === xw) return "key" === dw.type;
              const sw = xw.sampleQueue[0];
              return sw ? "key" === sw.type : xw.closed
            }));
            sw >= this.minimumFragmentDuration && Kw && dw.timestamp > this.maxWrittenTimestamp && (xw = !0, await this.finalizeFragment())
          } else xw = sw >= .5
        } else xw = !0;
        xw && (ww.currentChunk && await this.finalizeCurrentChunk(ww), ww.currentChunk = {
          startTimestamp: dw.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Ow.S)(ww.currentChunk), ww.currentChunk.samples.push(dw), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, dw.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, dw.timestamp + dw.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, dw.timestamp))
      }
      async finalizeCurrentChunk(ww) {
        if ((0, Ow.S)(!this.isFragmented), (0, Ow.S)(this.writer), !ww.currentChunk) return;
        ww.finalizedChunks.push(ww.currentChunk), this.finalizedChunks.push(ww.currentChunk);
        let dw = ww.currentChunk.samples.length;
        if ("audio" === ww.type && ww.info.requiresPcmTransformation && (dw = ww.currentChunk.samples.reduce(((dw, xw) => dw + Yx(xw.duration, ww.timescale)), 0)), 0 !== ww.compactlyCodedChunkTable.length && (0, Ow.pc)(ww.compactlyCodedChunkTable).samplesPerChunk === dw || ww.compactlyCodedChunkTable.push({
            firstChunk: ww.finalizedChunks.length,
            samplesPerChunk: dw
          }), "in-memory" !== this.fastStart) {
          ww.currentChunk.offset = this.writer.getPos();
          for (const dw of ww.currentChunk.samples)(0, Ow.S)(dw.data), this.writer.write(dw.data), dw.data = null;
          await this.writer.flush()
        } else ww.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Ow.S)(this.isFragmented), ww || this.allTracksAreKnown()) ww: for (;;) {
          let dw = null,
            xw = 1 / 0;
          for (const Kw of this.trackDatas) {
            if (!ww && 0 === Kw.sampleQueue.length && !Kw.closed) break ww;
            Kw.sampleQueue.length > 0 && Kw.sampleQueue[0].timestamp < xw && (dw = Kw, xw = Kw.sampleQueue[0].timestamp)
          }
          if (!dw) break;
          const sw = dw.sampleQueue.shift();
          await this.addSampleToTrack(dw, sw)
        }
      }
      async finalizeFragment() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Ow.S)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ww = this.initBoxWriter ?? this.boxWriter;
          (0, Ow.S)(ww), this.formatOptions.onMoov && ww.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const dw = Rw(this);
          if (ww.writeBox(dw), this.formatOptions.onMoov) {
            const {
              data: dw,
              start: xw
            } = ww.writer.stopTrackingWrites();
            this.formatOptions.onMoov(dw, xw)
          }
          if (this.isCmaf) {
            (0, Ow.S)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Vw(this.writer);
            const ww = this.boxWriter.measureBox(lw()),
              dw = this.boxWriter.measureBox(kw(this, 0));
            this.segmentHeaderSize = ww + dw, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter);
        const dw = this.trackDatas.filter((ww => ww.currentChunk));
        if (0 === dw.length) return void(ww && await this.writer.flush());
        const xw = this.nextFragmentNumber++,
          sw = hd(xw, dw),
          Kw = this.writer.getPos(),
          ow = Kw + this.boxWriter.measureBox(sw);
        let vw = ow + 8,
          Ww = 1 / 0;
        for (let mw = 0; mw < dw.length; mw++) {
          const ww = dw[mw];
          (0, Ow.S)(ww.currentChunk), (0, Ow.S)(null !== ww.startTimestampOffset), ww.currentChunk.offset = vw, ww.currentChunk.moofOffset = Kw, ww.currentChunk.trafIndex = mw, ww.currentChunk.startTimestamp -= ww.startTimestampOffset;
          for (const dw of ww.currentChunk.samples) vw += dw.size, dw.timestamp -= ww.startTimestampOffset, dw.decodeTimestamp -= ww.startTimestampOffset;
          Ww = Math.min(Ww, ww.currentChunk.startTimestamp)
        }
        const Sw = vw - ow,
          Cw = Sw >= 2 ** 32;
        if (Cw)
          for (const Ow of dw) Ow.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Hw = hd(xw, dw);
        if (this.boxWriter.writeBox(Hw), this.formatOptions.onMoof) {
          const {
            data: ww,
            start: dw
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ww, dw, Ww)
        }(0, Ow.S)(this.writer.getPos() === ow), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const bw = Qw(Cw);
        bw.size = Sw, this.boxWriter.writeBox(bw), this.writer.seek(ow + (Cw ? 16 : 8));
        for (const Ow of dw)
          for (const ww of Ow.currentChunk.samples) this.writer.write(ww.data), ww.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ww,
            start: dw
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ww, dw)
        }
        for (const Ow of dw) Ow.finalizedChunks.push(Ow.currentChunk), this.finalizedChunks.push(Ow.currentChunk), Ow.currentChunk = null;
        ww && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ww, dw) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ww, dw)) : ww.sampleQueue.push(dw)
      }
      async createFastStartReserveMdat() {
        (0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter), this.ensureOneEnabledTrack();
        const ww = Rw(this),
          dw = this.boxWriter.measureBox(ww) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Ow.S)(null !== this.ftypSize), this.writer.seek(this.ftypSize + dw), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Qw(!0), this.boxWriter.writeBox(this.mdat);
        for (const xw of this.trackDatas) {
          for (const ww of xw.sampleQueue) await this.addSampleToTrack(xw, ww);
          xw.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Ow.S)("reserve" === this.fastStart);
        let ww = 0;
        for (const dw of this.trackDatas) {
          const xw = dw.track.metadata.maximumPacketCount;
          (0, Ow.S)(void 0 !== xw), ww += 8 * Math.ceil(2 / 3 * xw), ww += 4 * xw, ww += 8 * Math.ceil(2 / 3 * xw), ww += 12 * Math.ceil(2 / 3 * xw), ww += 4 * xw, ww += 8 * xw
        }
        return ww
      }
      async onTrackClose(ww) {
        const dw = await this.mutex.acquire(),
          xw = this.trackDatas.find((dw => dw.track === ww));
        xw && (xw.closed = !0, "subtitle" === xw.type && "webvtt" === ww.source._codec && await this.processWebVTTCues(xw, 1 / 0), this.processTimestamps(xw)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), dw()
      }
      ensureOneEnabledTrack() {
        for (const ww of ["video", "audio", "subtitle"]) {
          const dw = this.trackDatas.filter((dw => dw.type === ww));
          if (0 === dw.length) continue;
          if (!dw.some((ww => !1 !== ww.track.metadata.disposition?.default))) {
            const ww = dw[0];
            ww.track.metadata.disposition = {
              ...ww.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Ow.S)(this.isFragmented);
        const ww = await this.mutex.acquire();
        try {
          for (const ww of this.trackDatas) "subtitle" === ww.type && "webvtt" === ww.track.source._codec && await this.processWebVTTCues(ww, 1 / 0), this.processTimestamps(ww);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ww()
        }
      }
      async finalize() {
        const ww = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const xw of this.trackDatas) xw.closed = !0, "subtitle" === xw.type && "webvtt" === xw.track.source._codec && await this.processWebVTTCues(xw, 1 / 0), this.processTimestamps(xw);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const xw of this.trackDatas) {
            await this.finalizeCurrentChunk(xw);
            const ww = tx(xw);
            if (ww > 0) {
              let dw = 0;
              for (const ww of xw.samples) dw += ww.size;
              xw.avgBitrate = Math.round(8 * dw / ww)
            } else xw.avgBitrate = 0;
            let dw = 0,
              sw = 0,
              Kw = 0;
            for (let ow = 0; ow < xw.samples.length; ow++) {
              const ww = xw.samples[ow];
              for (sw += ww.size; ww.decodeTimestamp - xw.samples[dw].decodeTimestamp >= 1;) sw -= xw.samples[dw].size, dw++;
              Kw = Math.max(Kw, sw)
            }
            if (xw.maxBitrate = 8 * Kw, null !== xw.startTimestampOffset)
              for (let ow = 0; ow < xw.samples.length; ow++) {
                const ww = xw.samples[ow];
                ww.timestamp -= xw.startTimestampOffset, ww.decodeTimestamp -= xw.startTimestampOffset
              }
          }
        if ((0, Ow.S)(this.writer), (0, Ow.S)(this.boxWriter), "in-memory" === this.fastStart) {
          let ww;
          this.mdat = Qw(!1);
          for (let xw = 0; xw < 2; xw++) {
            const dw = Rw(this),
              xw = this.boxWriter.measureBox(dw);
            ww = this.boxWriter.measureBox(this.mdat);
            let sw = this.writer.getPos() + xw + ww;
            for (const Kw of this.finalizedChunks) {
              Kw.offset = sw;
              for (const {
                  data: dw
                }
                of Kw.samples)(0, Ow.S)(dw), sw += dw.byteLength, ww += dw.byteLength
            }
            if (sw < 2 ** 32) break;
            ww >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const dw = Rw(this);
          if (this.boxWriter.writeBox(dw), this.formatOptions.onMoov) {
            const {
              data: ww,
              start: dw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ww, dw)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ww, this.boxWriter.writeBox(this.mdat);
          for (const xw of this.finalizedChunks)
            for (const ww of xw.samples)(0, Ow.S)(ww.data), this.writer.write(ww.data), ww.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ww,
              start: dw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ww, dw)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ww = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(lw()), this.boxWriter.writeBox(kw(this, ww))
          } else {
            const ww = this.writer.getPos(),
              xw = (dw = this.trackDatas, uw("mfra", void 0, [...dw.map(Rd), zd()]));
            this.boxWriter.writeBox(xw);
            const sw = this.writer.getPos() - ww;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(sw)
          }
        else {
          (0, Ow.S)(this.mdat);
          const ww = this.boxWriter.offsets.get(this.mdat);
          (0, Ow.S)(void 0 !== ww);
          const dw = this.writer.getPos() - ww;
          if (this.mdat.size = dw, this.mdat.largeSize = dw >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ww,
              start: dw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ww, dw)
          }
          const xw = Rw(this);
          if ("reserve" === this.fastStart) {
            (0, Ow.S)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(xw);
            const ww = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ww
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(xw);
          if (this.formatOptions.onMoov) {
            const {
              data: ww,
              start: dw
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ww, dw)
          }
        }
        var dw;
        ww()
      }
    }
    class Mx {
      constructor(ww) {
        this.value = ww
      }
    }
    class nx {
      constructor(ww) {
        this.value = ww
      }
    }
    class Vx {
      constructor(ww) {
        this.value = ww
      }
    }
    class Ix {
      constructor(ww) {
        this.value = ww
      }
    }
    var Nx;
    ! function(ww) {
      ww[ww.EBML = 440786851] = "EBML", ww[ww.EBMLVersion = 17030] = "EBMLVersion", ww[ww.EBMLReadVersion = 17143] = "EBMLReadVersion", ww[ww.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ww[ww.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ww[ww.DocType = 17026] = "DocType", ww[ww.DocTypeVersion = 17031] = "DocTypeVersion", ww[ww.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ww[ww.Void = 236] = "Void", ww[ww.Segment = 408125543] = "Segment", ww[ww.SeekHead = 290298740] = "SeekHead", ww[ww.Seek = 19899] = "Seek", ww[ww.SeekID = 21419] = "SeekID", ww[ww.SeekPosition = 21420] = "SeekPosition", ww[ww.Duration = 17545] = "Duration", ww[ww.Info = 357149030] = "Info", ww[ww.TimestampScale = 2807729] = "TimestampScale", ww[ww.MuxingApp = 19840] = "MuxingApp", ww[ww.WritingApp = 22337] = "WritingApp", ww[ww.Tracks = 374648427] = "Tracks", ww[ww.TrackEntry = 174] = "TrackEntry", ww[ww.TrackNumber = 215] = "TrackNumber", ww[ww.TrackUID = 29637] = "TrackUID", ww[ww.TrackType = 131] = "TrackType", ww[ww.FlagEnabled = 185] = "FlagEnabled", ww[ww.FlagDefault = 136] = "FlagDefault", ww[ww.FlagForced = 21930] = "FlagForced", ww[ww.FlagOriginal = 21934] = "FlagOriginal", ww[ww.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ww[ww.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ww[ww.FlagCommentary = 21935] = "FlagCommentary", ww[ww.FlagLacing = 156] = "FlagLacing", ww[ww.Name = 21358] = "Name", ww[ww.Language = 2274716] = "Language", ww[ww.LanguageBCP47 = 2274717] = "LanguageBCP47", ww[ww.CodecID = 134] = "CodecID", ww[ww.CodecPrivate = 25506] = "CodecPrivate", ww[ww.CodecDelay = 22186] = "CodecDelay", ww[ww.SeekPreRoll = 22203] = "SeekPreRoll", ww[ww.DefaultDuration = 2352003] = "DefaultDuration", ww[ww.Video = 224] = "Video", ww[ww.PixelWidth = 176] = "PixelWidth", ww[ww.PixelHeight = 186] = "PixelHeight", ww[ww.DisplayWidth = 21680] = "DisplayWidth", ww[ww.DisplayHeight = 21690] = "DisplayHeight", ww[ww.DisplayUnit = 21682] = "DisplayUnit", ww[ww.AlphaMode = 21440] = "AlphaMode", ww[ww.Audio = 225] = "Audio", ww[ww.SamplingFrequency = 181] = "SamplingFrequency", ww[ww.Channels = 159] = "Channels", ww[ww.BitDepth = 25188] = "BitDepth", ww[ww.SimpleBlock = 163] = "SimpleBlock", ww[ww.BlockGroup = 160] = "BlockGroup", ww[ww.Block = 161] = "Block", ww[ww.BlockAdditions = 30113] = "BlockAdditions", ww[ww.BlockMore = 166] = "BlockMore", ww[ww.BlockAdditional = 165] = "BlockAdditional", ww[ww.BlockAddID = 238] = "BlockAddID", ww[ww.BlockDuration = 155] = "BlockDuration", ww[ww.ReferenceBlock = 251] = "ReferenceBlock", ww[ww.Cluster = 524531317] = "Cluster", ww[ww.Timestamp = 231] = "Timestamp", ww[ww.Cues = 475249515] = "Cues", ww[ww.CuePoint = 187] = "CuePoint", ww[ww.CueTime = 179] = "CueTime", ww[ww.CueTrackPositions = 183] = "CueTrackPositions", ww[ww.CueTrack = 247] = "CueTrack", ww[ww.CueClusterPosition = 241] = "CueClusterPosition", ww[ww.Colour = 21936] = "Colour", ww[ww.MatrixCoefficients = 21937] = "MatrixCoefficients", ww[ww.TransferCharacteristics = 21946] = "TransferCharacteristics", ww[ww.Primaries = 21947] = "Primaries", ww[ww.Range = 21945] = "Range", ww[ww.Projection = 30320] = "Projection", ww[ww.ProjectionType = 30321] = "ProjectionType", ww[ww.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ww[ww.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ww[ww.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ww[ww.Attachments = 423732329] = "Attachments", ww[ww.AttachedFile = 24999] = "AttachedFile", ww[ww.FileDescription = 18046] = "FileDescription", ww[ww.FileName = 18030] = "FileName", ww[ww.FileMediaType = 18016] = "FileMediaType", ww[ww.FileData = 18012] = "FileData", ww[ww.FileUID = 18094] = "FileUID", ww[ww.Chapters = 272869232] = "Chapters", ww[ww.Tags = 307544935] = "Tags", ww[ww.Tag = 29555] = "Tag", ww[ww.Targets = 25536] = "Targets", ww[ww.TargetTypeValue = 26826] = "TargetTypeValue", ww[ww.TargetType = 25546] = "TargetType", ww[ww.TagTrackUID = 25541] = "TagTrackUID", ww[ww.TagEditionUID = 25545] = "TagEditionUID", ww[ww.TagChapterUID = 25540] = "TagChapterUID", ww[ww.TagAttachmentUID = 25542] = "TagAttachmentUID", ww[ww.SimpleTag = 26568] = "SimpleTag", ww[ww.TagName = 17827] = "TagName", ww[ww.TagLanguage = 17530] = "TagLanguage", ww[ww.TagString = 17543] = "TagString", ww[ww.TagBinary = 17541] = "TagBinary", ww[ww.ContentEncodings = 28032] = "ContentEncodings", ww[ww.ContentEncoding = 25152] = "ContentEncoding", ww[ww.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ww[ww.ContentEncodingScope = 20530] = "ContentEncodingScope", ww[ww.ContentCompression = 20532] = "ContentCompression", ww[ww.ContentCompAlgo = 16980] = "ContentCompAlgo", ww[ww.ContentCompSettings = 16981] = "ContentCompSettings", ww[ww.ContentEncryption = 20533] = "ContentEncryption"
    }(Nx || (Nx = {}));
    Nx.EBML, Nx.Segment, Nx.SeekHead, Nx.Info, Nx.Cluster, Nx.Tracks, Nx.Cues, Nx.Attachments, Nx.Chapters, Nx.Tags;
    const Px = ww => ww < 256 ? 1 : ww < 65536 ? 2 : ww < 1 << 24 ? 3 : ww < 2 ** 32 ? 4 : ww < 2 ** 40 ? 5 : 6,
      yx = ww => ww < 256n ? 1 : ww < 65536n ? 2 : ww < 1n << 24n ? 3 : ww < 1n << 32n ? 4 : ww < 1n << 40n ? 5 : ww < 1n << 48n ? 6 : ww < 1n << 56n ? 7 : 8,
      Ex = ww => ww >= -64 && ww < 64 ? 1 : ww >= -8192 && ww < 8192 ? 2 : ww >= -1048576 && ww < 1 << 20 ? 3 : ww >= -(1 << 27) && ww < 1 << 27 ? 4 : ww >= -(2 ** 34) && ww < 2 ** 34 ? 5 : 6;
    class fx {
      constructor(ww) {
        this.writer = ww, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ww) {
        this.helperView.setUint8(0, ww), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ww) {
        this.helperView.setFloat32(0, ww, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ww) {
        this.helperView.setFloat64(0, ww, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px(ww),
          xw = 0;
        switch (dw) {
          case 6:
            this.helperView.setUint8(xw++, ww / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(xw++, ww / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(xw++, ww >> 24);
          case 3:
            this.helperView.setUint8(xw++, ww >> 16);
          case 2:
            this.helperView.setUint8(xw++, ww >> 8);
          case 1:
            this.helperView.setUint8(xw++, ww);
            break;
          default:
            throw new Error("Bad unsigned int size " + dw)
        }
        this.writer.write(this.helper.subarray(0, xw))
      }
      writeUnsignedBigInt(ww) {
        let dw = 0;
        for (let xw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yx(ww)) - 1; xw >= 0; xw--) this.helperView.setUint8(dw++, Number(ww >> BigInt(8 * xw) & 0xffn));
        this.writer.write(this.helper.subarray(0, dw))
      }
      writeSignedInt(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ex(ww);
        ww < 0 && (ww += 2 ** (8 * dw)), this.writeUnsignedInt(ww, dw)
      }
      writeVarInt(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ww => {
            if (ww < 127) return 1;
            if (ww < 16383) return 2;
            if (ww < 2097151) return 3;
            if (ww < 268435455) return 4;
            if (ww < 2 ** 35 - 1) return 5;
            if (ww < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ww)
          })(ww),
          xw = 0;
        switch (dw) {
          case 1:
            this.helperView.setUint8(xw++, 128 | ww);
            break;
          case 2:
            this.helperView.setUint8(xw++, 64 | ww >> 8), this.helperView.setUint8(xw++, ww);
            break;
          case 3:
            this.helperView.setUint8(xw++, 32 | ww >> 16), this.helperView.setUint8(xw++, ww >> 8), this.helperView.setUint8(xw++, ww);
            break;
          case 4:
            this.helperView.setUint8(xw++, 16 | ww >> 24), this.helperView.setUint8(xw++, ww >> 16), this.helperView.setUint8(xw++, ww >> 8), this.helperView.setUint8(xw++, ww);
            break;
          case 5:
            this.helperView.setUint8(xw++, 8 | ww / 2 ** 32 & 7), this.helperView.setUint8(xw++, ww >> 24), this.helperView.setUint8(xw++, ww >> 16), this.helperView.setUint8(xw++, ww >> 8), this.helperView.setUint8(xw++, ww);
            break;
          case 6:
            this.helperView.setUint8(xw++, 4 | ww / 2 ** 40 & 3), this.helperView.setUint8(xw++, ww / 2 ** 32 | 0), this.helperView.setUint8(xw++, ww >> 24), this.helperView.setUint8(xw++, ww >> 16), this.helperView.setUint8(xw++, ww >> 8), this.helperView.setUint8(xw++, ww);
            break;
          default:
            throw new Error("Bad EBML varint size " + dw)
        }
        this.writer.write(this.helper.subarray(0, xw))
      }
      writeAsciiString(ww) {
        this.writer.write(new Uint8Array(ww.split("").map((ww => ww.charCodeAt(0)))))
      }
      writeEBML(ww) {
        if (null !== ww)
          if (ww instanceof Uint8Array) this.writer.write(ww);
          else if (Array.isArray(ww))
          for (const dw of ww) this.writeEBML(dw);
        else if (this.offsets.set(ww, this.writer.getPos()), this.writeUnsignedInt(ww.id), Array.isArray(ww.data)) {
          const dw = this.writer.getPos(),
            xw = -1 === ww.size ? 1 : ww.size ?? 4; - 1 === ww.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + xw);
          const sw = this.writer.getPos();
          if (this.dataOffsets.set(ww, sw), this.writeEBML(ww.data), -1 !== ww.size) {
            const ww = this.writer.getPos() - sw,
              Kw = this.writer.getPos();
            this.writer.seek(dw), this.writeVarInt(ww, xw), this.writer.seek(Kw)
          }
        } else if ("number" === typeof ww.data) {
          const dw = ww.size ?? Px(ww.data);
          this.writeVarInt(dw), this.writeUnsignedInt(ww.data, dw)
        } else if ("bigint" === typeof ww.data) {
          const dw = ww.size ?? yx(ww.data);
          this.writeVarInt(dw), this.writeUnsignedBigInt(ww.data, dw)
        } else if ("string" === typeof ww.data) this.writeVarInt(ww.data.length), this.writeAsciiString(ww.data);
        else if (ww.data instanceof Uint8Array) this.writeVarInt(ww.data.byteLength, ww.size), this.writer.write(ww.data);
        else if (ww.data instanceof Mx) this.writeVarInt(4), this.writeFloat32(ww.data.value);
        else if (ww.data instanceof nx) this.writeVarInt(8), this.writeFloat64(ww.data.value);
        else if (ww.data instanceof Vx) {
          const dw = ww.size ?? Ex(ww.data.value);
          this.writeVarInt(dw), this.writeSignedInt(ww.data.value, dw)
        } else if (ww.data instanceof Ix) {
          const dw = Ow.ld.encode(ww.data.value);
          this.writeVarInt(dw.length), this.writer.write(dw)
        } else(0, Ow.O)(ww.data)
      }
    }
    const Jx = {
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
    const px = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Tx extends Dw {
      constructor(ww, dw) {
        super(ww), this.trackDatas = [], this.allTracksKnown = (0, Ow.Fc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = dw
      }
      async start() {
        const ww = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new fx(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const dw of this.output.tracks) dw.isVideoTrack() && dw.metadata.decoderConfig ? this.getVideoTrackData(dw, dw.metadata.primingPacket ?? null, {
          decoderConfig: dw.metadata.decoderConfig
        }) : dw.isAudioTrack() && dw.metadata.decoderConfig && this.getAudioTrackData(dw, dw.metadata.primingPacket ?? null, {
          decoderConfig: dw.metadata.decoderConfig
        });
        ww()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ww = {
          id: Nx.EBML,
          data: [{
            id: Nx.EBMLVersion,
            data: 1
          }, {
            id: Nx.EBMLReadVersion,
            data: 1
          }, {
            id: Nx.EBMLMaxIDLength,
            data: 4
          }, {
            id: Nx.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Nx.DocType,
            data: this.format instanceof Qx ? "webm" : "matroska"
          }, {
            id: Nx.DocTypeVersion,
            data: 4
          }, {
            id: Nx.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ww), this.format._options.onEbmlHeader) {
          const {
            data: ww,
            start: dw
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ww, dw)
        }
      }
      maybeCreateSeekHead(ww) {
        if (this.format._options.appendOnly) return;
        const dw = new Uint8Array([28, 83, 187, 107]),
          xw = new Uint8Array([21, 73, 169, 102]),
          sw = new Uint8Array([22, 84, 174, 107]),
          Kw = new Uint8Array([25, 65, 164, 105]),
          ow = new Uint8Array([18, 84, 195, 103]),
          vw = {
            id: Nx.SeekHead,
            data: [{
              id: Nx.Seek,
              data: [{
                id: Nx.SeekID,
                data: xw
              }, {
                id: Nx.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Nx.Seek,
              data: [{
                id: Nx.SeekID,
                data: sw
              }, {
                id: Nx.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Nx.Seek,
              data: [{
                id: Nx.SeekID,
                data: Kw
              }, {
                id: Nx.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Nx.Seek,
              data: [{
                id: Nx.SeekID,
                data: ow
              }, {
                id: Nx.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Nx.Seek,
              data: [{
                id: Nx.SeekID,
                data: dw
              }, {
                id: Nx.SeekPosition,
                size: 5,
                data: ww ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = vw
      }
      createSegmentInfo() {
        const ww = {
          id: Nx.Duration,
          data: new nx(0)
        };
        this.segmentDuration = ww;
        const dw = {
          id: Nx.Info,
          data: [{
            id: Nx.TimestampScale,
            data: 1e6
          }, {
            id: Nx.MuxingApp,
            data: nw.e
          }, {
            id: Nx.WritingApp,
            data: nw.e
          }, this.format._options.appendOnly ? null : ww]
        };
        this.segmentInfo = dw
      }
      createTracks() {
        const ww = {
          id: Nx.Tracks,
          data: []
        };
        this.tracksElement = ww;
        for (const dw of this.trackDatas) {
          let xw = Jx[dw.track.source._codec];
          (0, Ow.S)(xw), "audio" === dw.type && "dts" === dw.track.source._codec && ("dtse" === dw.info.decoderConfig.codec ? xw = "A_DTS/EXPRESS" : "dtsl" === dw.info.decoderConfig.codec && (xw = "A_DTS/LOSSLESS"));
          let sw = 0;
          if ("audio" === dw.type && "opus" === dw.track.source._codec) {
            sw = 8e7;
            const ww = dw.info.decoderConfig.description;
            if (ww) {
              const dw = (0, Ow.rd)(ww),
                xw = (0, Yw.rb)(dw);
              sw = Math.round(xw.preSkip / Kw.l * 1e9)
            }
          }
          ww.data.push({
            id: Nx.TrackEntry,
            data: [{
              id: Nx.TrackNumber,
              data: dw.track.id
            }, {
              id: Nx.TrackUID,
              data: dw.track.id
            }, {
              id: Nx.TrackType,
              data: px[dw.type]
            }, !1 === dw.track.metadata.disposition?.default ? {
              id: Nx.FlagDefault,
              data: 0
            } : null, dw.track.metadata.disposition?.forced ? {
              id: Nx.FlagForced,
              data: 1
            } : null, dw.track.metadata.disposition?.hearingImpaired ? {
              id: Nx.FlagHearingImpaired,
              data: 1
            } : null, dw.track.metadata.disposition?.visuallyImpaired ? {
              id: Nx.FlagVisualImpaired,
              data: 1
            } : null, dw.track.metadata.disposition?.original ? {
              id: Nx.FlagOriginal,
              data: 1
            } : null, dw.track.metadata.disposition?.commentary ? {
              id: Nx.FlagCommentary,
              data: 1
            } : null, {
              id: Nx.FlagLacing,
              data: 0
            }, {
              id: Nx.Language,
              data: dw.track.metadata.languageCode ?? Ow.E
            }, {
              id: Nx.CodecID,
              data: xw
            }, dw.codecPrivate ? {
              id: Nx.CodecPrivate,
              data: (0, Ow.rd)(dw.codecPrivate)
            } : null, sw > 0 ? {
              id: Nx.SeekPreRoll,
              data: sw
            } : null, void 0 !== dw.track.metadata.name ? {
              id: Nx.Name,
              data: new Ix(dw.track.metadata.name)
            } : null, "video" === dw.type ? this.videoSpecificTrackInfo(dw) : null, "audio" === dw.type ? this.audioSpecificTrackInfo(dw) : null, "subtitle" === dw.type ? this.subtitleSpecificTrackInfo(dw) : null]
          })
        }
      }
      videoSpecificTrackInfo(ww) {
        const {
          frameRate: dw,
          transformationMatrix: xw
        } = ww.track.metadata, sw = [dw ? {
          id: Nx.DefaultDuration,
          data: 1e9 / dw
        } : null];
        let Kw, ow, vw;
        if (xw) {
          Kw = (0, Ow.sb)(xw);
          const ww = (0, Ow.yc)((0, Ow.Oc)(-Kw), xw);
          ow = Math.sign(ww[0]), vw = Math.sign(ww[4]), -1 === vw && (vw = 1, ow = -ow, Kw = (0, Ow.zc)(Kw + 180))
        } else Kw = ww.track.metadata.rotation ?? 0, ow = ww.track.metadata.flip ? -1 : 1, vw = 1;
        const Ww = Kw ? (0, Ow.zc)(-1 === ow ? Kw : -Kw) : 0,
          Sw = Math.round(Math.acos(ow) * Ow.t),
          Cw = Math.round(Math.acos(vw) * Ow.t),
          Hw = !!ww.info.aspectRatio && ww.info.aspectRatio.num * ww.info.height !== ww.info.aspectRatio.den * ww.info.width,
          bw = ww.info.decoderConfig.colorSpace,
          mw = {
            id: Nx.Video,
            data: [{
              id: Nx.PixelWidth,
              data: ww.info.width
            }, {
              id: Nx.PixelHeight,
              data: ww.info.height
            }, Hw ? {
              id: Nx.DisplayWidth,
              data: ww.info.aspectRatio.num
            } : null, Hw ? {
              id: Nx.DisplayHeight,
              data: ww.info.aspectRatio.den
            } : null, Hw ? {
              id: Nx.DisplayUnit,
              data: 3
            } : null, ww.info.alphaMode ? {
              id: Nx.AlphaMode,
              data: 1
            } : null, (0, Ow.mb)(bw) ? null : {
              id: Nx.Colour,
              data: [{
                id: Nx.MatrixCoefficients,
                data: null != bw?.matrix ? Ow.s[bw.matrix] : 2
              }, {
                id: Nx.TransferCharacteristics,
                data: null != bw?.transfer ? Ow.A[bw.transfer] : 2
              }, {
                id: Nx.Primaries,
                data: null != bw?.primaries ? Ow.h[bw.primaries] : 2
              }, {
                id: Nx.Range,
                data: null != bw?.fullRange ? bw.fullRange ? 2 : 1 : 0
              }]
            }, Ww || Sw || Cw ? {
              id: Nx.Projection,
              data: [{
                id: Nx.ProjectionType,
                data: 0
              }, Sw ? {
                id: Nx.ProjectionPoseYaw,
                data: new Mx(Sw)
              } : null, Cw ? {
                id: Nx.ProjectionPosePitch,
                data: new Mx(Cw)
              } : null, Ww ? {
                id: Nx.ProjectionPoseRoll,
                data: new Mx((Ww + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return sw.push(mw), sw
      }
      audioSpecificTrackInfo(ww) {
        const dw = Kw.n.includes(ww.track.source._codec) ? (0, Kw.S)(ww.track.source._codec) : null;
        return [{
          id: Nx.Audio,
          data: [{
            id: Nx.SamplingFrequency,
            data: new Mx(ww.info.sampleRate)
          }, {
            id: Nx.Channels,
            data: ww.info.numberOfChannels
          }, dw ? {
            id: Nx.BitDepth,
            data: 8 * dw.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ww) {
        return []
      }
      maybeCreateTags() {
        const ww = [],
          dw = (dw, xw) => {
            ww.push({
              id: Nx.SimpleTag,
              data: [{
                id: Nx.TagName,
                data: new Ix(dw)
              }, "string" === typeof xw ? {
                id: Nx.TagString,
                data: new Ix(xw)
              } : {
                id: Nx.TagBinary,
                data: xw
              }]
            })
          },
          xw = this.output._metadataTags,
          sw = new Set;
        for (const {
            key: Kw,
            value: ow
          }
          of(0, Ow.oc)(xw)) switch (Kw) {
          case "title":
            dw("TITLE", ow), sw.add("TITLE");
            break;
          case "description":
            dw("DESCRIPTION", ow), sw.add("DESCRIPTION");
            break;
          case "artist":
            dw("ARTIST", ow), sw.add("ARTIST");
            break;
          case "album":
            dw("ALBUM", ow), sw.add("ALBUM");
            break;
          case "albumArtist":
            dw("ALBUM_ARTIST", ow), sw.add("ALBUM_ARTIST");
            break;
          case "genre":
            dw("GENRE", ow), sw.add("GENRE");
            break;
          case "beatsPerMinute":
            dw("BPM", ow.toString()), sw.add("BPM");
            break;
          case "comment":
            dw("COMMENT", ow), sw.add("COMMENT");
            break;
          case "lyrics":
            dw("LYRICS", ow), sw.add("LYRICS");
            break;
          case "date":
            dw("DATE", ow.toISOString().slice(0, 10)), sw.add("DATE");
            break;
          case "trackNumber":
            dw("PART_NUMBER", void 0 !== xw.tracksTotal ? `${ow}/${xw.tracksTotal}` : ow.toString()), sw.add("PART_NUMBER");
            break;
          case "discNumber":
            dw("DISC", void 0 !== xw.discsTotal ? `${ow}/${xw.discsTotal}` : ow.toString()), sw.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Ow.O)(Kw)
        }
        if (xw.raw)
          for (const Kw in xw.raw) {
            const ww = xw.raw[Kw];
            null == ww || sw.has(Kw) || ("string" === typeof ww || ww instanceof Uint8Array) && dw(Kw, ww)
          }
        0 !== ww.length && (this.tagsElement = {
          id: Nx.Tags,
          data: [{
            id: Nx.Tag,
            data: [{
              id: Nx.Targets,
              data: [{
                id: Nx.TargetTypeValue,
                data: 50
              }, {
                id: Nx.TargetType,
                data: "MOVIE"
              }]
            }, ...ww]
          }]
        })
      }
      maybeCreateAttachments() {
        const ww = this.output._metadataTags,
          dw = [],
          xw = new Set,
          sw = ww.images ?? [];
        for (const Kw of sw) {
          let ww, sw = Kw.name;
          if (void 0 === sw) {
            sw = ("coverFront" === Kw.kind ? "cover" : "coverBack" === Kw.kind ? "back" : "image") + ((0, Ow.Cb)(Kw.mimeType) ?? "")
          }
          for (;;) {
            ww = 0n;
            for (let dw = 0; dw < 8; dw++) ww <<= 8n, ww |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ww && !xw.has(ww)) break
          }
          xw.add(ww), dw.push({
            id: Nx.AttachedFile,
            data: [void 0 !== Kw.description ? {
              id: Nx.FileDescription,
              data: new Ix(Kw.description)
            } : null, {
              id: Nx.FileName,
              data: new Ix(sw)
            }, {
              id: Nx.FileMediaType,
              data: Kw.mimeType
            }, {
              id: Nx.FileData,
              data: Kw.data
            }, {
              id: Nx.FileUID,
              data: ww
            }]
          })
        }
        for (const [Kw, ow] of Object.entries(ww.raw ?? {})) {
          if (!(ow instanceof mw.e)) continue;
          /^\d+$/.test(Kw) && (sw.find((ww => ww.mimeType === ow.mimeType && (0, Ow.td)(ww.data, ow.data))) || dw.push({
            id: Nx.AttachedFile,
            data: [void 0 !== ow.description ? {
              id: Nx.FileDescription,
              data: new Ix(ow.description)
            } : null, {
              id: Nx.FileName,
              data: new Ix(ow.name ?? "")
            }, {
              id: Nx.FileMediaType,
              data: ow.mimeType ?? ""
            }, {
              id: Nx.FileData,
              data: ow.data
            }, {
              id: Nx.FileUID,
              data: BigInt(Kw)
            }]
          }))
        }
        0 !== dw.length && (this.attachmentsElement = {
          id: Nx.Attachments,
          data: dw
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ww = {
          id: Nx.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ww, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ww), this.format._options.onSegmentHeader) {
          const {
            data: ww,
            start: dw
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ww, dw)
        }
      }
      createCues() {
        this.cues = {
          id: Nx.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Ow.S)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ww of this.output.tracks)
          if (!ww.source._closed && !this.trackDatas.some((dw => dw.track === ww))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ww = this.trackDatas.map((ww => {
          if ("video" === ww.type) return ww.info.decoderConfig.codec;
          if ("audio" === ww.type) return ww.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ww.track.source._codec]
        }));
        return (ww => {
          let dw = (ww.hasVideo ? "video/" : ww.hasAudio ? "audio/" : "application/") + (ww.isWebM ? "webm" : "x-matroska");
          ww.codecStrings.length > 0 && (dw += `; codecs="${[...new Set(ww.codecStrings.filter(Boolean))].join(", ")}"`);
          return dw
        })({
          isWebM: this.format instanceof Qx,
          hasVideo: this.trackDatas.some((ww => "video" === ww.type)),
          hasAudio: this.trackDatas.some((ww => "audio" === ww.type)),
          codecStrings: ww
        })
      }
      getVideoTrackData(ww, dw, xw) {
        const sw = this.trackDatas.find((dw => dw.track === ww));
        if (sw) return sw;
        (0, Kw.Y)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig), (0, Ow.S)(void 0 !== xw.decoderConfig.codedWidth), (0, Ow.S)(void 0 !== xw.decoderConfig.codedHeight);
        const ow = xw.decoderConfig.displayAspectWidth,
          vw = xw.decoderConfig.displayAspectHeight,
          Ww = void 0 === ow || void 0 === vw ? null : (0, Ow.jd)({
            num: ow,
            den: vw
          }),
          Sw = {
            track: ww,
            type: "video",
            info: {
              width: xw.decoderConfig.codedWidth,
              height: xw.decoderConfig.codedHeight,
              aspectRatio: Ww,
              decoderConfig: xw.decoderConfig,
              alphaMode: ww.metadata.canBeTransparent || (dw ? !!dw.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: xw.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ww.source._codec ? Sw.codecPrivate = new Uint8Array((0, Kw.J)(Sw.info.decoderConfig.codec)) : "av1" === ww.source._codec ? Sw.codecPrivate = new Uint8Array((0, Kw.F)(Sw.info.decoderConfig.codec)) : "prores" === ww.source._codec && (Sw.codecPrivate = Ow.ld.encode(xw.decoderConfig.codec)), this.trackDatas.push(Sw), this.trackDatas.sort(((ww, dw) => ww.track.id - dw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Sw
      }
      getAudioTrackData(ww, dw, xw) {
        const ow = this.trackDatas.find((dw => dw.track === ww));
        if (ow) return ow;
        (0, Kw.V)(xw, ww.source._codec), (0, Ow.S)(xw), (0, Ow.S)(xw.decoderConfig);
        const vw = {
          ...xw.decoderConfig
        };
        let Sw = !1;
        if ("aac" === ww.source._codec && !vw.description) {
          if (!dw) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ww = bx(Ww.tempFromBytes(dw.data));
          if (!ww) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const xw = sw.g[ww.samplingFrequencyIndex],
            Kw = sw.e[ww.channelConfiguration];
          if (void 0 === xw || void 0 === Kw) throw new Error("Invalid ADTS frame header.");
          vw.description = (0, sw.j)({
            objectType: ww.objectType,
            outputSampleRate: xw,
            outputNumberOfChannels: Kw
          }), Sw = !0
        }
        const Cw = {
          track: ww,
          type: "audio",
          info: {
            numberOfChannels: xw.decoderConfig.numberOfChannels,
            sampleRate: xw.decoderConfig.sampleRate,
            decoderConfig: vw,
            requiresAdtsStripping: Sw
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: vw.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Cw), this.trackDatas.sort(((ww, dw) => ww.track.id - dw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Cw
      }
      getSubtitleTrackData(ww, dw) {
        const xw = this.trackDatas.find((dw => dw.track === ww));
        if (xw) return xw;
        (0, Kw.X)(dw), (0, Ow.S)(dw), (0, Ow.S)(dw.config);
        const sw = {
          track: ww,
          type: "subtitle",
          info: {
            config: dw.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Ow.ld.encode(dw.config.description),
          closed: !1
        };
        return this.trackDatas.push(sw), this.trackDatas.sort(((ww, dw) => ww.track.id - dw.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), sw
      }
      async addEncodedVideoPacket(ww, dw, xw) {
        const sw = await this.mutex.acquire();
        try {
          const sw = this.getVideoTrackData(ww, dw, xw);
          sw.info.alphaMode ??= !!dw.sideData.alpha;
          let Kw = dw.data;
          if ("prores" === ww.source._codec) {
            if (Kw.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Kw = Kw.subarray(8)
          }
          const ow = "key" === dw.type;
          this.validateTimestamp(sw.track, dw.timestamp, ow);
          let vw = dw.timestamp,
            Ww = dw.duration;
          void 0 !== ww.metadata.frameRate && (vw = (0, Ow.Rc)(vw, ww.metadata.frameRate), Ww = (0, Ow.Rc)(Ww, ww.metadata.frameRate));
          const Sw = sw.info.alphaMode ? dw.sideData.alpha ?? null : null,
            Cw = this.createInternalChunk(Kw, vw, Ww, dw.type, Sw);
          "vp9" === ww.source._codec && this.fixVP9ColorSpace(sw, Cw), sw.chunkQueue.push(Cw), await this.interleaveChunks()
        } finally {
          sw()
        }
      }
      async addEncodedAudioPacket(ww, dw, xw) {
        const sw = await this.mutex.acquire();
        try {
          const sw = this.getAudioTrackData(ww, dw, xw);
          let Kw = dw.data;
          if (sw.info.requiresAdtsStripping) {
            const ww = bx(Ww.tempFromBytes(Kw));
            if (!ww) throw new Error("Expected ADTS frame, didn't get one.");
            const dw = null === ww.crcCheck ? 7 : 9;
            Kw = Kw.subarray(dw)
          }
          const ow = "key" === dw.type;
          this.validateTimestamp(sw.track, dw.timestamp, ow);
          const vw = this.createInternalChunk(Kw, dw.timestamp, dw.duration, dw.type);
          sw.chunkQueue.push(vw), await this.interleaveChunks()
        } finally {
          sw()
        }
      }
      async addSubtitleCue(ww, dw, xw) {
        const sw = await this.mutex.acquire();
        try {
          const sw = this.getSubtitleTrackData(ww, xw);
          this.validateTimestamp(sw.track, dw.timestamp, !0);
          let Kw = dw.text;
          const ow = Math.round(1e3 * dw.timestamp);
          Mw.f.lastIndex = 0, Kw = Kw.replace(Mw.f, (ww => {
            const dw = (0, Mw.h)(ww.slice(1, -1)) - ow;
            return `<${(0,Mw.c)(dw)}>`
          }));
          const vw = Ow.ld.encode(Kw),
            Ww = `${dw.settings??""}\n${dw.identifier??""}\n${dw.notes??""}`,
            Sw = this.createInternalChunk(vw, dw.timestamp, dw.duration, "key", Ww.trim() ? Ow.ld.encode(Ww) : null);
          sw.chunkQueue.push(Sw), await this.interleaveChunks()
        } finally {
          sw()
        }
      }
      async interleaveChunks() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ww || this.allTracksAreKnown()) {
          ww: for (;;) {
            let dw = null,
              xw = 1 / 0;
            for (const Kw of this.trackDatas) {
              if (!ww && 0 === Kw.chunkQueue.length && !Kw.closed) break ww;
              Kw.chunkQueue.length > 0 && Kw.chunkQueue[0].timestamp < xw && (dw = Kw, xw = Kw.chunkQueue[0].timestamp)
            }
            if (!dw) break;
            const sw = dw.chunkQueue.shift();
            this.writeBlock(dw, sw)
          }
          ww || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ww, dw) {
        if ("key" !== dw.type) return;
        if (!ww.info.decoderConfig.colorSpace || !ww.info.decoderConfig.colorSpace.matrix) return;
        const xw = new tw.b(dw.data);
        xw.skipBits(2);
        const sw = xw.readBits(1),
          Kw = (xw.readBits(1) << 1) + sw;
        3 === Kw && xw.skipBits(1);
        if (xw.readBits(1)) return;
        if (0 !== xw.readBits(1)) return;
        xw.skipBits(2);
        if (4817730 !== xw.readBits(24)) return;
        Kw >= 2 && xw.skipBits(1);
        const ow = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ww.info.decoderConfig.colorSpace.matrix];
        (0, Ow.Ad)(dw.data, xw.pos, xw.pos + 3, ow)
      }
      createInternalChunk(ww, dw, xw, sw) {
        return {
          data: ww,
          type: sw,
          timestamp: dw,
          duration: xw,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ww, dw) {
        this.segment || this.createSegment();
        const xw = Math.round(1e3 * dw.timestamp),
          sw = this.trackDatas.every((xw => {
            if (ww === xw) return "key" === dw.type;
            const sw = xw.chunkQueue[0];
            return sw ? "key" === sw.type : xw.closed
          }));
        let Kw = !1;
        if (this.currentCluster) {
          (0, Ow.S)(null !== this.currentClusterStartMsTimestamp), (0, Ow.S)(null !== this.currentClusterMaxMsTimestamp);
          const ww = xw - this.currentClusterStartMsTimestamp;
          Kw = sw && xw > this.currentClusterMaxMsTimestamp && ww >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ww > 32767
        } else Kw = !0;
        Kw && this.createNewCluster(xw);
        const ow = xw - this.currentClusterStartMsTimestamp;
        if (ow < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ww = this.format instanceof Qx ? "WebM" : "Matroska";
            vw.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ww}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Ww = new Uint8Array(4),
          Sw = new DataView(Ww.buffer);
        Sw.setUint8(0, 128 | ww.track.id), Sw.setInt16(1, ow, !1);
        const Cw = Math.round(1e3 * dw.duration);
        if (!!dw.additions || "subtitle" === ww.type) {
          const sw = {
            id: Nx.BlockGroup,
            data: [{
              id: Nx.Block,
              data: [Ww, dw.data]
            }, "delta" === dw.type ? {
              id: Nx.ReferenceBlock,
              data: new Vx(ww.lastWrittenMsTimestamp - xw)
            } : null, dw.additions ? {
              id: Nx.BlockAdditions,
              data: [{
                id: Nx.BlockMore,
                data: [{
                  id: Nx.BlockAddID,
                  data: 1
                }, {
                  id: Nx.BlockAdditional,
                  data: dw.additions
                }]
              }]
            } : null, Cw > 0 ? {
              id: Nx.BlockDuration,
              data: Cw
            } : null]
          };
          this.ebmlWriter.writeEBML(sw)
        } else {
          Sw.setUint8(3, Number("key" === dw.type) << 7);
          const ww = {
            id: Nx.SimpleBlock,
            data: [Ww, dw.data]
          };
          this.ebmlWriter.writeEBML(ww)
        }
        this.startTimestamp = Math.min(this.startTimestamp, xw), this.endTimestamp = Math.max(this.endTimestamp, xw + Cw), ww.lastWrittenMsTimestamp = xw, this.trackDatasInCurrentCluster.has(ww) || this.trackDatasInCurrentCluster.set(ww, {
          firstMsTimestamp: xw
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, xw)
      }
      createNewCluster(ww) {
        ww = Math.max(0, ww), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Nx.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Nx.Timestamp,
            data: ww
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ww, this.currentClusterMaxMsTimestamp = ww, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Ow.S)(this.currentCluster), !this.format._options.appendOnly) {
          const ww = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            dw = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ww, 5), this.writer.seek(dw)
        }
        if (this.format._options.onCluster) {
          (0, Ow.S)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ww,
            start: dw
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ww, dw, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ww = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          dw = new Map;
        for (const [sw, {
            firstMsTimestamp: Kw
          }] of this.trackDatasInCurrentCluster) dw.has(Kw) || dw.set(Kw, []), dw.get(Kw).push(sw);
        const xw = [...dw.entries()].sort(((ww, dw) => ww[0] - dw[0]));
        for (const [sw, Kw] of xw)(0, Ow.S)(this.cues), this.cues.data.push({
          id: Nx.CuePoint,
          data: [{
            id: Nx.CueTime,
            data: Math.max(0, sw)
          }, ...Kw.map((dw => ({
            id: Nx.CueTrackPositions,
            data: [{
              id: Nx.CueTrack,
              data: dw.track.id
            }, {
              id: Nx.CueClusterPosition,
              data: ww
            }]
          })))]
        })
      }
      async onTrackClose(ww) {
        const dw = await this.mutex.acquire(),
          xw = this.trackDatas.find((dw => dw.track === ww));
        xw && (xw.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), dw()
      }
      async finalize() {
        const ww = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const dw of this.trackDatas) dw.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Ow.S)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ww = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ww, 6);
          const dw = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new nx(dw), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Ow.S)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ww()
      }
    }
    const Ux = new Uint32Array(256);
    for (let Rx = 0; Rx < 256; Rx++) {
      let ww = Rx << 24;
      for (let dw = 0; dw < 8; dw++) ww = 2147483648 & ww ? ww << 1 ^ 79764919 : ww << 1;
      Ux[Rx] = ww >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const ix = new Uint32Array(256);
    for (let Rx = 0; Rx < 256; Rx++) {
      let ww = Rx << 24;
      for (let dw = 0; dw < 8; dw++) ww = 2147483648 & ww ? ww << 1 ^ 79764919 : ww << 1;
      ix[Rx] = ww >>> 0 & 4294967295
    }
    const ax = ww => {
        let dw = 4294967295;
        for (let xw = 0; xw < ww.length; xw++) {
          const sw = ww[xw];
          dw = (dw << 8 ^ ix[dw >>> 24 ^ sw]) >>> 0
        }
        return dw
      },
      Ax = new Uint8Array(16);
    {
      const ww = (0, Ow.qd)(Ax);
      Ax[0] = 0, ww.setUint16(1, 45069, !1), ww.setUint16(3, 1, !1), Ax[5] = 193, Ax[6] = 0, Ax[7] = 0, ww.setUint16(8, 1, !1), ww.setUint16(10, 61440, !1), ww.setUint32(12, ax(Ax.subarray(0, 12)), !1)
    }
    var jx;
    xw(43458);
    ! function(ww) {
      ww[ww.PCM = 1] = "PCM", ww[ww.IEEE_FLOAT = 3] = "IEEE_FLOAT", ww[ww.ALAW = 6] = "ALAW", ww[ww.MULAW = 7] = "MULAW", ww[ww.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(jx || (jx = {}));
    xw(43463), xw(43475), xw(43385);
    class hx {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ww => Kw.t.includes(ww)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ww => Kw.c.includes(ww)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ww => Kw.p.includes(ww)))
      }
      _codecUnsupportedHint(ww) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class qx extends hx {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ww.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ww.minimumFragmentDuration && (!(0, Ow._b)(ww.minimumFragmentDuration) || ww.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ww.onFtyp && "function" !== typeof ww.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ww.onMoov && "function" !== typeof ww.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ww.onMdat && "function" !== typeof ww.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ww.onMoof && "function" !== typeof ww.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ww.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ww.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ww
      }
      getSupportedTrackCounts() {
        const ww = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ww
          },
          audio: {
            min: 0,
            max: ww
          },
          subtitle: {
            min: 0,
            max: ww
          },
          total: {
            min: 0,
            max: ww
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
      _createMuxer(ww) {
        return new cx(ww, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class ux extends qx {
      constructor(ww) {
        super(ww)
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
        return [...Kw.t, ...Kw.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Kw.p]
      }
      _codecUnsupportedHint(ww) {
        return (new lx).getSupportedCodecs().includes(ww) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class rx extends qx {
      constructor(ww) {
        super(ww)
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
        return [...Kw.t, ...Kw.k, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Kw.p]
      }
    }
    class lx extends qx {
      constructor(ww) {
        super(ww)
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
        return [...Kw.t, ...Kw.c]
      }
      _codecUnsupportedHint(ww) {
        return (new ux).getSupportedCodecs().includes(ww) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class kx extends hx {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.appendOnly && "boolean" !== typeof ww.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ww.minimumClusterDuration && (!(0, Ow._b)(ww.minimumClusterDuration) || ww.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ww.onEbmlHeader && "function" !== typeof ww.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ww.onSegmentHeader && "function" !== typeof ww.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ww.onCluster && "function" !== typeof ww.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ww
      }
      _createMuxer(ww) {
        return new Tx(ww, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ww = 127;
        return {
          video: {
            min: 0,
            max: ww
          },
          audio: {
            min: 0,
            max: ww
          },
          subtitle: {
            min: 0,
            max: ww
          },
          total: {
            min: 0,
            max: ww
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
        return [...Kw.t, ...Kw.k, ...Kw.n.filter((ww => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ww))), ...Kw.p]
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
    class Qx extends kx {
      constructor(ww) {
        super(ww)
      }
      getSupportedCodecs() {
        return [...Kw.t.filter((ww => ["vp8", "vp9", "av1"].includes(ww))), ...Kw.c.filter((ww => ["opus", "vorbis"].includes(ww))), ...Kw.p]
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
      _codecUnsupportedHint(ww) {
        return (new kx).getSupportedCodecs().includes(ww) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  43385: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Vw
    });
    var sw = xw(43392),
      Kw = xw(43399),
      ow = xw(43402),
      vw = xw(43475),
      Ow = xw(43449),
      Ww = xw(43441),
      Sw = xw(43432),
      Cw = xw(43458),
      Hw = xw(43426);
    const bw = ["video", "audio", "subtitle"];
    class mw {
      constructor(ww, dw, xw, sw, Kw) {
        this.id = ww, this.output = dw, this.type = xw, this.source = sw, this.metadata = Kw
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
      canBePairedWith(ww) {
        if (!(ww instanceof mw)) throw new TypeError("other must be an OutputTrack.");
        if (this === ww) return !1;
        const dw = (0, sw.nd)(this.metadata.group),
          xw = (0, sw.nd)(ww.metadata.group);
        for (const sw of dw) {
          if (this.type !== ww.type && xw.some((ww => sw === ww))) return !0;
          if (xw.some((ww => sw._pairedGroups.has(ww)))) return !0
        }
        return !1
      }
    }
    class Dw extends mw {
      constructor(ww, dw, xw, sw) {
        super(ww, dw, "video", xw, sw)
      }
    }
    class Yw extends mw {
      constructor(ww, dw, xw, sw) {
        super(ww, dw, "audio", xw, sw)
      }
    }
    class tw extends mw {
      constructor(ww, dw, xw, sw) {
        super(ww, dw, "subtitle", xw, sw)
      }
    }
    class Mw {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ww) {
        if (!(ww instanceof Mw)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ww) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ww), ww._pairedGroups.add(this)
      }
    }
    const nw = ww => {
      if (!ww || "object" !== typeof ww) throw new TypeError("metadata must be an object.");
      if (void 0 !== ww.languageCode && !(0, sw.Tb)(ww.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ww.name && "string" !== typeof ww.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ww.disposition && (0, Kw.r)(ww.disposition), void 0 !== ww.maximumPacketCount && (!Number.isInteger(ww.maximumPacketCount) || ww.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ww.bitrate && (!Number.isFinite(ww.bitrate) || ww.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ww.averageBitrate && (!Number.isFinite(ww.averageBitrate) || ww.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ww.group && !(ww.group instanceof Mw) && (!Array.isArray(ww.group) || ww.group.some((ww => !(ww instanceof Mw))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Vw extends sw.n {
      get target() {
        const ww = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ww);
        const dw = this._getRootTarget();
        if ((0, sw.gc)(dw)) throw new TypeError(ww);
        return dw
      }
      constructor(ww) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Mw, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new sw.e, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (!(ww.format instanceof ow.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ww.target instanceof Ow.g || ww.target instanceof Ow.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ww.target instanceof Ow.g && this._rememberTarget(ww.target), void 0 !== ww.initTarget && !(ww.initTarget instanceof Ow.g) && "function" !== typeof ww.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ww.onFinalize && "function" !== typeof ww.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ww.format, this._target = ww.target, this._onFinalize = ww.onFinalize ?? null, this._initTarget = ww.initTarget ?? null, this._initTarget instanceof Ow.g && this._rememberTarget(this._initTarget), this._muxer = ww.format._createMuxer(this)
      }
      _getTargetValidated(ww) {
        (0, sw.S)(this._target instanceof Ow.f);
        const dw = this._target.getTarget(ww),
          xw = ww => {
            if (!(ww instanceof Ow.g)) throw new TypeError("getTarget must return a Target.");
            return ww
          };
        return (0, sw.gc)(dw) ? dw.then(xw) : xw(dw)
      }
      async _getTarget(ww) {
        (0, sw.S)(this._target instanceof Ow.f);
        const dw = await this._getTargetValidated(ww);
        return this._emit("target", {
          target: dw,
          request: ww,
          isRoot: ww.isRoot
        }), "canceled" === this.state ? await dw._close() : this._rememberTarget(dw), dw
      }
      _rememberTarget(ww) {
        this._unfinalizedTargets.add(ww), ww.on("finalized", (() => this._unfinalizedTargets.delete(ww)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, sw.S)(null !== this._initTarget), this._initTarget instanceof Ow.g) return this._initTarget;
        const ww = await this._initTarget();
        return "canceled" === this.state ? await ww._close() : this._rememberTarget(ww), ww
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof Ow.g) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const ww = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          dw = this._getTargetValidated(ww),
          xw = dw => ("canceled" === this.state ? dw._close() : this._rememberTarget(dw), this._emit("target", {
            target: dw,
            request: ww,
            isRoot: !0
          }), this._rootTarget = dw, dw);
        return (0, sw.gc)(dw) ? this._rootTargetPromise = dw.then(xw) : xw(dw)
      }
      _getRootWriter(ww) {
        return this._rootWriterPromise ??= (async () => {
          const dw = await this._getRootTarget(),
            xw = new Ww.c(dw, "boolean" === typeof ww ? ww : ww(dw));
          return xw.start(), xw
        })()
      }
      addVideoTrack(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ww instanceof vw.o)) throw new TypeError("source must be a VideoSource.");
        if (nw(dw), void 0 !== dw.rotation && ![0, 90, 180, 270].includes(dw.rotation)) throw new TypeError(`Invalid video rotation: ${dw.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== dw.flip && "boolean" !== typeof dw.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== dw.transformationMatrix && (!Array.isArray(dw.transformationMatrix) || 9 !== dw.transformationMatrix.length || !dw.transformationMatrix.every((ww => Number.isFinite(ww))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== dw.frameRate && (!Number.isFinite(dw.frameRate) || dw.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${dw.frameRate}. Must be a positive number.`);
        if (void 0 !== dw.hasOnlyKeyPackets && "boolean" !== typeof dw.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== dw.canBeTransparent && "boolean" !== typeof dw.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== dw.decoderConfig && (0, Hw.Y)({
            decoderConfig: dw.decoderConfig
          }, ww._codec), void 0 !== dw.primingPacket) {
          if (!(dw.primingPacket instanceof Cw.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === dw.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const xw = {
          ...dw
        };
        return xw.group ??= this.defaultTrackGroup, this._addTrack(new Dw(this.tracks.length + 1, this, ww, xw))
      }
      addAudioTrack(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ww instanceof vw.c)) throw new TypeError("source must be an AudioSource.");
        if (nw(dw), void 0 !== dw.decoderConfig && (0, Hw.V)({
            decoderConfig: dw.decoderConfig
          }, ww._codec), void 0 !== dw.primingPacket) {
          if (!(dw.primingPacket instanceof Cw.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === dw.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const xw = {
          ...dw
        };
        return xw.group ??= this.defaultTrackGroup, this._addTrack(new Yw(this.tracks.length + 1, this, ww, xw))
      }
      addSubtitleTrack(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ww instanceof vw.l)) throw new TypeError("source must be a SubtitleSource.");
        nw(dw);
        const xw = {
          ...dw
        };
        return xw.group ??= this.defaultTrackGroup, this._addTrack(new tw(this.tracks.length + 1, this, ww, xw))
      }
      setMetadataTags(ww) {
        if ((0, Kw.o)(ww), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ww
      }
      _addTrack(ww) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ww.source._connectedTrack) throw new Error("Source is already used for a track.");
        const dw = this.format.getSupportedTrackCounts(),
          xw = this.tracks.reduce(((dw, xw) => dw + (xw.type === ww.type ? 1 : 0)), 0),
          sw = dw[ww.type].max;
        if (xw === sw) throw new Error(0 === sw ? `${this.format._name} does not support ${ww.type} tracks.` : `${this.format._name} does not support more than ${sw} ${ww.type} track` + (1 === sw ? "" : "s") + ".");
        const Kw = dw.total.max;
        if (this.tracks.length === Kw) throw new Error(`${this.format._name} does not support more than ${Kw} tracks` + (1 === Kw ? "" : "s") + " in total.");
        if (ww.isVideoTrack()) {
          const dw = this.format.getSupportedVideoCodecs();
          if (0 === dw.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ww.source._codec));
          if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
        } else if (ww.isAudioTrack()) {
          const dw = this.format.getSupportedAudioCodecs();
          if (0 === dw.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ww.source._codec));
          if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
        } else if (ww.isSubtitleTrack()) {
          const dw = this.format.getSupportedSubtitleCodecs();
          if (0 === dw.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ww.source._codec));
          if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
        }
        return this.tracks.push(ww), ww.source._connectedTrack = ww, ww
      }
      hasEnoughTracks() {
        const ww = this.format.getSupportedTrackCounts();
        for (const xw of bw) {
          if (this.tracks.reduce(((ww, dw) => ww + (dw.type === xw ? 1 : 0)), 0) < ww[xw].min) return !1
        }
        const dw = ww.total.min;
        return !(this.tracks.length < dw)
      }
      async start() {
        const ww = this.format.getSupportedTrackCounts();
        for (const xw of bw) {
          const dw = this.tracks.reduce(((ww, dw) => ww + (dw.type === xw ? 1 : 0)), 0),
            sw = ww[xw].min;
          if (dw < sw) throw new Error(sw === ww[xw].max ? `${this.format._name} requires exactly ${sw} ${xw} track${1===sw?"":"s"}.` : `${this.format._name} requires at least ${sw} ${xw} track${1===sw?"":"s"}.`)
        }
        const dw = ww.total.min;
        if (this.tracks.length < dw) throw new Error(dw === ww.total.max ? `${this.format._name} requires exactly ${dw} track` + (1 === dw ? "" : "s") + "." : `${this.format._name} requires at least ${dw} track` + (1 === dw ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Sw.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ww = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ww = this.tracks.map((ww => ww.source._start()));
            await Promise.all(ww)
          } finally {
            (await ww)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ww = await this._mutex.acquire();
          try {
            const ww = this.tracks.map((ww => ww.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ww), await Promise.all([...this._unfinalizedTargets].map((ww => ww._close()))), this._unfinalizedTargets.clear()
          } finally {
            ww()
          }
        })() : void("finalized" === this.state && Sw.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Sw.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ww = await this._mutex.acquire();
          try {
            const ww = this.tracks.map((ww => ww.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ww), await this._muxer.finalize(), this._rootWriterPromise) {
              const ww = await this._rootWriterPromise;
              ww.finalized || (await ww.flush(), await ww.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (dw) {
            throw this.state = "canceled", dw
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ww => ww._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ww()
          }
        })()
      }
    }
  },
  43458: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      d: () => Kw
    });
    var sw = xw(43392);
    const Kw = new Uint8Array(0);
    class ow {
      constructor(ww, dw, xw, sw) {
        let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          vw = arguments.length > 5 ? arguments[5] : void 0,
          Ow = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ww, this.type = dw, this.timestamp = xw, this.duration = sw, this.sequenceNumber = ow, ww === Kw && void 0 === vw) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === vw && (vw = ww.byteLength), !(ww instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== dw && "delta" !== dw) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(xw)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(sw) || sw < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(ow)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(vw) || vw < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Ow && ("object" !== typeof Ow || !Ow)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Ow?.alpha && !(Ow.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Ow?.alphaByteLength && (!Number.isInteger(Ow.alphaByteLength) || Ow.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = vw, this.sideData = Ow ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Kw
      }
      get microsecondTimestamp() {
        return Math.trunc(sw.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(sw.w * this.duration)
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
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ww,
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
      static fromEncodedChunk(ww, dw) {
        if (!(ww instanceof EncodedVideoChunk || ww instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const xw = new Uint8Array(ww.byteLength);
        return ww.copyTo(xw), new ow(xw, ww.type, ww.timestamp / 1e6, (ww.duration ?? 0) / 1e6, void 0, void 0, dw)
      }
      clone(ww) {
        if (void 0 !== ww && ("object" !== typeof ww || null === ww)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ww?.data && !(ww.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ww?.type && "key" !== ww.type && "delta" !== ww.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ww?.timestamp && !Number.isFinite(ww.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ww?.duration && !Number.isFinite(ww.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ww?.sequenceNumber && !Number.isFinite(ww.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ww?.sideData && ("object" !== typeof ww.sideData || null === ww.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new ow(ww?.data ?? this.data, ww?.type ?? this.type, ww?.timestamp ?? this.timestamp, ww?.duration ?? this.duration, ww?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ww?.sideData ?? this.sideData)
      }
    }
  },
  43469: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => aw,
      h: () => mw,
      i: () => kw,
      l: () => rw,
      o: () => Nw
    });
    var sw = xw(43392),
      Kw = xw(43432),
      ow = function(ww, dw, xw) {
        if (null !== dw && void 0 !== dw) {
          if ("object" !== typeof dw && "function" !== typeof dw) throw new TypeError("Object expected.");
          var sw, Kw;
          if (xw) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            sw = dw[Symbol.asyncDispose]
          }
          if (void 0 === sw) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            sw = dw[Symbol.dispose], xw && (Kw = sw)
          }
          if ("function" !== typeof sw) throw new TypeError("Object not disposable.");
          Kw && (sw = function() {
            try {
              Kw.call(this)
            } catch (ww) {
              return Promise.reject(ww)
            }
          }), ww.stack.push({
            value: dw,
            dispose: sw,
            async: xw
          })
        } else xw && ww.stack.push({
          async: !0
        });
        return dw
      },
      vw = function(ww) {
        return function(dw) {
          function xw(xw) {
            dw.error = dw.hasError ? new ww(xw, dw.error, "An error was suppressed during disposal.") : xw, dw.hasError = !0
          }
          var sw, Kw = 0;
          return function ww() {
            for (; sw = dw.stack.pop();) try {
              if (!sw.async && 1 === Kw) return Kw = 0, dw.stack.push(sw), Promise.resolve().then(ww);
              if (sw.dispose) {
                var ow = sw.dispose.call(sw.value);
                if (sw.async) return Kw |= 2, Promise.resolve(ow).then(ww, (function(dw) {
                  return xw(dw), ww()
                }))
              } else Kw |= 1
            } catch (vw) {
              xw(vw)
            }
            if (1 === Kw) return dw.hasError ? Promise.reject(dw.error) : Promise.resolve();
            if (dw.hasError) throw dw.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ww, dw, xw) {
        var sw = new Error(xw);
        return sw.name = "SuppressedError", sw.error = ww, sw.suppressed = dw, sw
      });
    (0, sw.Ac)();
    let Ow = -1 / 0,
      Ww = -1 / 0,
      Sw = null;
    "undefined" !== typeof FinalizationRegistry && (Sw = new FinalizationRegistry((ww => {
      const dw = performance.now();
      "video" === ww.type ? (dw - Ow >= 1e3 && (Kw.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Ow = dw), "undefined" !== typeof VideoFrame && ww.data instanceof VideoFrame && ww.data.close()) : (dw - Ww >= 1e3 && (Kw.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Ww = dw), "undefined" !== typeof AudioData && ww.data instanceof AudioData && ww.data.close())
    })));
    class Cw {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Hw = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      bw = new Set(Hw);
    class mw {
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
        return Math.trunc(sw.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(sw.w * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ww, dw) {
        if (this._closed = !1, ww instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ww instanceof SharedArrayBuffer || ArrayBuffer.isView(ww)) {
          if (!dw || "object" !== typeof dw) throw new TypeError("init must be an object.");
          if (void 0 === dw.format || !bw.has(dw.format)) throw new TypeError("init.format must be one of: " + Hw.join(", "));
          if (!Number.isInteger(dw.codedWidth) || dw.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(dw.codedHeight) || dw.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== dw.rotation && ![0, 90, 180, 270].includes(dw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== dw.flip && "boolean" !== typeof dw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(dw.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== dw.duration && (!Number.isFinite(dw.duration) || dw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== dw.layout) {
            if (!Array.isArray(dw.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ww of dw.layout) {
              if (!ww || "object" !== typeof ww || Array.isArray(ww)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ww.offset) || ww.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ww.stride) || ww.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== dw.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), void 0 !== dw.displayWidth && (!Number.isInteger(dw.displayWidth) || dw.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== dw.displayHeight && (!Number.isInteger(dw.displayHeight) || dw.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== dw.displayWidth !== (void 0 !== dw.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = dw.format, this.rotation = dw.rotation ?? 0, this.flip = dw.flip ?? !1, this.timestamp = dw.timestamp, this.duration = dw.duration ?? 0;
          const xw = dw.layout ?? yw(dw.format, dw.codedWidth, dw.codedHeight);
          let Kw = dw.colorSpace ?? null;
          null === Kw && (Kw = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: dw.visibleRect?.left ?? 0,
            top: dw.visibleRect?.top ?? 0,
            width: dw.visibleRect?.width ?? dw.codedWidth,
            height: dw.visibleRect?.height ?? dw.codedHeight
          }, void 0 !== dw.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? dw.displayWidth : dw.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? dw.displayHeight : dw.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = dw._doNotCopy ? (0, sw.rd)(ww) : (0, sw.rd)(ww).slice(), this._layout = xw, this.colorSpace = new nw(Kw)
        } else if ("undefined" !== typeof VideoFrame && ww instanceof VideoFrame) {
          if (void 0 !== dw?.rotation && ![0, 90, 180, 270].includes(dw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== dw?.flip && "boolean" !== typeof dw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== dw?.timestamp && !Number.isFinite(dw?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== dw?.duration && (!Number.isFinite(dw.duration) || dw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== dw?.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), this._data = ww, this._layout = null, this.format = ww.format, this.visibleRect = {
            left: ww.visibleRect?.x ?? 0,
            top: ww.visibleRect?.y ?? 0,
            width: ww.visibleRect?.width ?? ww.codedWidth,
            height: ww.visibleRect?.height ?? ww.codedHeight
          }, this.rotation = dw?.rotation ?? 0, this.flip = dw?.flip ?? !1, this.squarePixelWidth = ww.displayWidth, this.squarePixelHeight = ww.displayHeight, this.timestamp = dw?.timestamp ?? ww.timestamp / 1e6, this.duration = dw?.duration ?? (ww.duration ?? 0) / 1e6, this.colorSpace = new nw(ww.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ww instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ww instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ww instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ww instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ww instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ww instanceof OffscreenCanvas) {
          if (!dw || "object" !== typeof dw) throw new TypeError("init must be an object.");
          if (void 0 !== dw.rotation && ![0, 90, 180, 270].includes(dw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== dw.flip && "boolean" !== typeof dw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(dw.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== dw.duration && (!Number.isFinite(dw.duration) || dw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== dw.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new mw(new VideoFrame(ww, {
            timestamp: Math.trunc(dw.timestamp * sw.w),
            duration: Math.trunc((dw.duration ?? 0) * sw.w) || void 0,
            visibleRect: dw.visibleRect && {
              x: dw.visibleRect.left,
              y: dw.visibleRect.top,
              width: dw.visibleRect.width,
              height: dw.visibleRect.height
            }
          }), dw);
          let xw = 0,
            Kw = 0;
          if ("naturalWidth" in ww ? (xw = ww.naturalWidth, Kw = ww.naturalHeight) : "videoWidth" in ww ? (xw = ww.videoWidth, Kw = ww.videoHeight) : "width" in ww && (xw = Number(ww.width), Kw = Number(ww.height)), !xw || !Kw) throw new TypeError("Could not determine dimensions.");
          const ow = dw.visibleRect ?? {
              left: 0,
              top: 0,
              width: xw,
              height: Kw
            },
            vw = new OffscreenCanvas(ow.width, ow.height),
            Ow = vw.getContext("2d", {
              alpha: (0, sw.Rb)(),
              willReadFrequently: !0
            });
          if (!Ow) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Ow.drawImage(ww, -ow.left, -ow.top), this._data = vw, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: ow.width,
            height: ow.height
          }, this.squarePixelWidth = ow.width, this.squarePixelHeight = ow.height, this.rotation = dw.rotation ?? 0, this.flip = dw.flip ?? !1, this.timestamp = dw.timestamp, this.duration = dw.duration ?? 0, this.colorSpace = new nw({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ww instanceof Cw)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!dw || "object" !== typeof dw) throw new TypeError("init must be an object.");
          if (void 0 !== dw.rotation && ![0, 90, 180, 270].includes(dw.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== dw.flip && "boolean" !== typeof dw.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(dw.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== dw.duration && (!Number.isFinite(dw.duration) || dw.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ww, ww._referenceCount++, this.format = ww.getFormat(), null !== this.format && !Hw.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ww.getCodedWidth(),
              height: ww.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ww.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ww.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = dw.rotation ?? 0, this.flip = dw.flip ?? !1, this.timestamp = dw.timestamp, this.duration = dw.duration ?? 0, this.colorSpace = ww.getColorSpace()
        }
        this.encodeOptions = dw?.encodeOptions ?? {}, this.pixelAspectRatio = (0, sw.jd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Sw?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, sw.S)(null !== this._data), this._data instanceof Cw ? new mw(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Vw(this._data) ? new mw(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, sw.S)(this._layout), new mw(this._data, {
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
        })) : new mw(this._data, {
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
        this._closed || (Sw?.unregister(this), this._data instanceof Cw ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Vw(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Pw(ww), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ww.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Vw(this._data)) return this._data.allocationSize(ww);
        return fw(this, ww).allocationSize
      }
      async copyTo(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, sw.Gb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Pw(dw), this._closed) throw new Error("VideoSample is closed.");
        if (null == (dw.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, sw.S)(null !== this._data), Vw(this._data)) return this._data.copyTo(ww, dw);
        if (dw.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(dw.format)) {
          if (!(this._data instanceof Cw)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const xw = this.toVideoFrame(),
              sw = await xw.copyTo(ww, dw);
            return xw.close(), sw
          } {
            const xw = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const sw = ow(xw, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, dw.colorSpace ?? "srgb"), !1);
              if (!(sw instanceof mw)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(sw.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${sw.format}' instead.`);
              return await sw.copyTo(ww, dw)
            } catch (bw) {
              xw.error = bw, xw.hasError = !0
            } finally {
              vw(xw)
            }
          }
        }
        const xw = fw(this, dw);
        (0, sw.S)(this.format);
        const Kw = (0, sw.rd)(ww);
        if (Kw.byteLength < xw.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${xw.allocationSize}, Available: ${Kw.byteLength}`);
        const Ow = Ew(this.format);
        let Ww;
        if (this._data instanceof Cw) {
          let ww = this._data.getDataPlanes();
          if ((0, sw.gc)(ww) && (ww = await ww), !Array.isArray(ww) || ww.some((ww => !(ww.data instanceof Uint8Array) || !Number.isInteger(ww.stride) || ww.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Ww = ww
        } else if (this._data instanceof Uint8Array)(0, sw.S)(this._layout), (0, sw.S)(this._layout.length === Ow.length), Ww = this._layout.map(((ww, dw) => {
          const xw = Math.ceil(this.codedHeight / Ow[dw].heightDivisor);
          return {
            data: this._data.subarray(ww.offset, ww.offset + ww.stride * xw),
            stride: ww.stride
          }
        }));
        else {
          const ww = this._data.getContext("2d");
          (0, sw.S)(ww);
          const dw = ww.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Ww = [{
            data: (0, sw.rd)(dw.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Sw = [],
          Hw = Ow.length;
        for (let sw = 0; sw < Hw; sw++) {
          const ww = xw.computedLayouts[sw],
            dw = Ww[sw].stride,
            ow = Ww[sw].data;
          let vw = ww.sourceTop * dw;
          vw += ww.sourceLeftBytes;
          let Ow = ww.destinationOffset;
          const Cw = ww.sourceWidthBytes,
            Hw = {
              offset: Ow,
              stride: ww.destinationStride
            };
          for (let xw = 0; xw < ww.sourceHeight; xw++) {
            if (vw + Cw > ow.byteLength) throw new Error("Source buffer OOB read.");
            if (Ow + Cw > Kw.byteLength) throw new Error("Destination buffer OOB write.");
            const xw = ow.subarray(vw, vw + Cw);
            Kw.set(xw, Ow), vw += dw, Ow += ww.destinationStride
          }
          Sw.push(Hw)
        }
        if (void 0 !== dw.format) {
          const ww = this.format.startsWith("RGB") !== dw.format.startsWith("RGB"),
            sw = this.format.includes("X") && dw.format.includes("A");
          if (ww || sw)
            for (let dw = 0; dw < xw.allocationSize; dw += 4) {
              if (ww) {
                const ww = Kw[dw],
                  xw = Kw[dw + 2];
                Kw[dw] = xw, Kw[dw + 2] = ww
              }
              sw && (Kw[dw + 3] = 255)
            }
        }
        return Sw
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, sw.S)(null !== this._data), this._data instanceof Cw) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ww = this._data.getDataPlanes();
          if ((0, sw.gc)(ww)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const dw = ww.reduce(((ww, dw) => ww + dw.data.byteLength), 0),
            xw = new Uint8Array(dw);
          let Kw = 0;
          const ow = [];
          for (const sw of ww) xw.set(sw.data, Kw), ow.push(Kw), Kw += sw.data.byteLength;
          return new VideoFrame(xw, {
            format: this.format,
            layout: ww.map(((ww, dw) => ({
              offset: ow[dw],
              stride: ww.stride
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
        return Vw(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, sw.S)(this._layout), new VideoFrame(this._data, {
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
      draw(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        let Sw = 0,
          Cw = 0,
          Hw = this.displayWidth,
          bw = this.displayHeight,
          mw = 0,
          Dw = 0,
          Yw = this.displayWidth,
          tw = this.displayHeight;
        if (void 0 !== ow ? (Sw = dw, Cw = xw, Hw = sw, bw = Kw, mw = ow, Dw = vw, void 0 !== Ow ? (Yw = Ow, tw = Ww) : (Yw = Hw, tw = bw)) : (mw = dw, Dw = xw, void 0 !== sw && (Yw = sw, tw = Kw)), !("undefined" !== typeof CanvasRenderingContext2D && ww instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ww instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Sw)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Cw)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Hw) || Hw < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(bw) || bw < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(mw)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Dw)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Yw) || Yw < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(tw) || tw < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Sw,
          sy: Cw,
          sWidth: Hw,
          sHeight: bw
        } = this._unmapSourceRegion(Sw, Cw, Hw, bw, this.rotation, this.flip));
        const Mw = this.toCanvasImageSource();
        ww.save();
        const nw = mw + Yw / 2,
          Vw = Dw + tw / 2;
        ww.translate(nw, Vw), this.flip && ww.scale(-1, 1), ww.rotate(this.rotation * Math.PI / 180);
        const Iw = this.rotation % 180 === 0 ? 1 : Yw / tw;
        ww.scale(1 / Iw, Iw), ww.drawImage(Mw, Sw, Cw, Hw, bw, -Yw / 2, -tw / 2, Yw, tw), ww.restore()
      }
      drawWithFit(ww, dw) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ww instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ww instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!dw || "object" !== typeof dw) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(dw.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== dw.rotation && ![0, 90, 180, 270].includes(dw.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== dw.flip && "boolean" !== typeof dw.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== dw.crop && Nw(dw.crop, "options.");
        const xw = ww.canvas.width,
          sw = ww.canvas.height,
          Kw = dw.rotation ?? this.rotation,
          ow = dw.flip ?? this.flip,
          [vw, Ow] = Kw % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Ww, Sw, Cw, Hw, bw = dw.crop;
        bw && (bw = Iw(bw, vw, Ow));
        const {
          sx: mw,
          sy: Dw,
          sWidth: Yw,
          sHeight: tw
        } = this._unmapSourceRegion(dw.crop?.left ?? 0, dw.crop?.top ?? 0, dw.crop?.width ?? vw, dw.crop?.height ?? Ow, Kw, ow);
        if ("fill" === dw.fit) Ww = 0, Sw = 0, Cw = xw, Hw = sw;
        else {
          const [ww, Kw] = dw.crop ? [dw.crop.width, dw.crop.height] : [vw, Ow], ow = "contain" === dw.fit ? Math.min(xw / ww, sw / Kw) : Math.max(xw / ww, sw / Kw);
          Cw = ww * ow, Hw = Kw * ow, Ww = (xw - Cw) / 2, Sw = (sw - Hw) / 2
        }
        ww.save();
        const Mw = Kw % 180 === 0 ? 1 : Cw / Hw;
        ww.translate(xw / 2, sw / 2), ow && ww.scale(-1, 1), ww.rotate(Kw * Math.PI / 180), ww.scale(1 / Mw, Mw), ww.translate(-xw / 2, -sw / 2), ww.drawImage(this.toCanvasImageSource(), mw, Dw, Yw, tw, Ww, Sw, Cw, Hw), ww.restore()
      }
      _unmapSourceRegion(ww, dw, xw, sw, Kw, ow) {
        if (ow) {
          ww = (Kw % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ww - xw
        }
        return 90 === Kw ? [ww, dw, xw, sw] = [dw, this.squarePixelHeight - ww - xw, sw, xw] : 180 === Kw ? [ww, dw] = [this.squarePixelWidth - ww - xw, this.squarePixelHeight - dw - sw] : 270 === Kw && ([ww, dw, xw, sw] = [this.squarePixelWidth - dw - sw, ww, sw, xw]), {
          sx: ww,
          sy: dw,
          sWidth: xw,
          sHeight: sw
        }
      }
      _drawWithFitAndMipmapping(ww, dw, xw) {
        const sw = ww.width,
          Kw = ww.height,
          [ow, vw] = xw.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Ow = xw.crop ? xw.crop.width : ow,
          Ww = xw.crop ? xw.crop.height : vw;
        let Sw = 0;
        2 * sw < Ow && 2 * Kw < Ww && (Sw = Math.floor(Math.log2(Math.min(Ow / sw, Ww / Kw))));
        const Cw = sw * 2 ** Sw,
          Hw = Kw * 2 ** Sw,
          {
            canvas: bw,
            context: mw,
            isNew: Dw
          } = Sw > 0 ? Mw(Cw, Hw) : {
            canvas: ww,
            context: dw,
            isNew: xw.targetIsFresh
          };
        mw.imageSmoothingQuality = "high", xw.fillBlack ? (mw.fillStyle = "black", mw.fillRect(0, 0, Cw, Hw)) : Dw || mw.clearRect(0, 0, Cw, Hw), this.drawWithFit(mw, {
          fit: xw.fit,
          rotation: xw.rotation,
          flip: xw.flip,
          crop: xw.crop
        }), mw.globalCompositeOperation = "copy";
        for (let Yw = Sw; Yw > 1; Yw--) {
          const ww = sw * 2 ** Yw,
            dw = Kw * 2 ** Yw;
          mw.drawImage(bw, 0, 0, ww, dw, 0, 0, ww / 2, dw / 2)
        }
        mw.globalCompositeOperation = "source-over", Sw > 0 && (dw.imageSmoothingQuality = "high", dw.globalCompositeOperation = "copy", dw.drawImage(bw, 0, 0, 2 * sw, 2 * Kw, 0, 0, sw, Kw), dw.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, sw.S)(null !== this._data), this._data instanceof Cw || this._data instanceof Uint8Array) {
          const ww = this.toVideoFrame();
          return queueMicrotask((() => ww.close())), ww
        }
        return this._data
      }
      async transform(ww) {
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.width && (!Number.isInteger(ww.width) || ww.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ww.height && (!Number.isInteger(ww.height) || ww.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ww.roundDimensionsTo && (!Number.isInteger(ww.roundDimensionsTo) || ww.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ww.fit && !["fill", "contain", "cover"].includes(ww.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ww.width && void 0 !== ww.height && void 0 === ww.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ww.rotate && ![0, 90, 180, 270].includes(ww.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ww.flip && "boolean" !== typeof ww.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ww.crop && Nw(ww.crop, "options."), void 0 !== ww.alpha && !["keep", "discard"].includes(ww.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: dw,
          flip: xw
        } = (0, sw.nb)(this.rotation, this.flip, ww.rotate ?? 0, ww.flip ?? !1), [Kw, ow] = dw % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let vw = ww.crop;
        vw && (vw = Iw(vw, Kw, ow));
        const Ow = vw ? vw.width : Kw,
          Ww = vw ? vw.height : ow,
          Sw = Ow / Ww;
        let Cw, Hw;
        void 0 !== ww.width && void 0 === ww.height ? (Cw = ww.width, Hw = Cw / Sw) : void 0 === ww.width && void 0 !== ww.height ? (Hw = ww.height, Cw = Hw * Sw) : void 0 !== ww.width && void 0 !== ww.height ? (Cw = ww.width, Hw = ww.height) : (Cw = Ow, Hw = Ww), Cw = (0, sw.Uc)(Cw, ww.roundDimensionsTo ?? 1), Hw = (0, sw.Uc)(Hw, ww.roundDimensionsTo ?? 1);
        const bw = {
          width: Cw,
          height: Hw,
          fit: ww.fit ?? "fill",
          rotation: dw,
          flip: xw,
          crop: vw ?? {
            left: 0,
            top: 0,
            width: Kw,
            height: ow
          },
          alpha: ww.alpha ?? "keep"
        };
        for (const mw of Dw) {
          let ww = mw(this, bw);
          if ((0, sw.gc)(ww) && (ww = await ww), null !== ww) return ww
        }
        const {
          canvas: Yw,
          context: tw,
          isNew: nw
        } = Mw(bw.width, bw.height);
        return this._drawWithFitAndMipmapping(Yw, tw, {
          fit: bw.fit,
          rotation: bw.rotation,
          flip: bw.flip,
          crop: bw.crop,
          targetIsFresh: nw,
          fillBlack: "discard" === bw.alpha
        }), new mw(Yw, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ww) {
        if (![0, 90, 180, 270].includes(ww)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ww
      }
      setFlip(ww) {
        if ("boolean" !== typeof ww) throw new TypeError("newFlip must be a boolean.");
        this.flip = ww
      }
      setTimestamp(ww) {
        if (!Number.isFinite(ww)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ww
      }
      setDuration(ww) {
        if (!Number.isFinite(ww) || ww < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ww
      }
      setEncodeOptions(ww) {
        if (!ww || "object" !== typeof ww) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ww
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Dw = [],
      Yw = [];
    let tw = 0;
    const Mw = (ww, dw) => {
      for (const sw of Yw)
        if (sw.canvas.width === ww && sw.canvas.height === dw) return sw.age = tw++, {
          canvas: sw.canvas,
          context: sw.context,
          isNew: !1
        };
      let xw;
      if ("undefined" !== typeof OffscreenCanvas) xw = new OffscreenCanvas(ww, dw);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        xw = document.createElement("canvas"), xw.width = ww, xw.height = dw
      }
      const Kw = xw.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Kw) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Yw.length >= 3 && Yw.splice((0, sw.L)(Yw, (ww => ww.age)), 1), Yw.push({
        canvas: xw,
        context: Kw,
        age: tw++
      }), {
        canvas: xw,
        context: Kw,
        isNew: !0
      }
    };
    class nw {
      constructor(ww) {
        if (void 0 !== ww) {
          if (!ww || "object" !== typeof ww) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const dw = Object.keys(sw.h);
          if (null != ww.primaries && !dw.includes(ww.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${dw.join(", ")}.`);
          const xw = Object.keys(sw.A);
          if (null != ww.transfer && !xw.includes(ww.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${xw.join(", ")}.`);
          const Kw = Object.keys(sw.s);
          if (null != ww.matrix && !Kw.includes(ww.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Kw.join(", ")}.`);
          if (null != ww.fullRange && "boolean" !== typeof ww.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ww?.primaries ?? null, this.transfer = ww?.transfer ?? null, this.matrix = ww?.matrix ?? null, this.fullRange = ww?.fullRange ?? null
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
    const Vw = ww => "undefined" !== typeof VideoFrame && ww instanceof VideoFrame,
      Iw = (ww, dw, xw) => {
        const Kw = Math.min(ww.left, dw),
          ow = Math.min(ww.top, xw),
          vw = Math.min(ww.width, dw - Kw),
          Ow = Math.min(ww.height, xw - ow);
        return (0, sw.S)(vw >= 0), (0, sw.S)(Ow >= 0), {
          left: Kw,
          top: ow,
          width: vw,
          height: Ow
        }
      },
      Nw = (ww, dw) => {
        if (!ww || "object" !== typeof ww) throw new TypeError(dw + "crop, when provided, must be an object.");
        if (!Number.isInteger(ww.left) || ww.left < 0) throw new TypeError(dw + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ww.top) || ww.top < 0) throw new TypeError(dw + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ww.width) || ww.width < 0) throw new TypeError(dw + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ww.height) || ww.height < 0) throw new TypeError(dw + "crop.height must be a non-negative integer.")
      },
      Pw = ww => {
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (void 0 !== ww.colorSpace && !["display-p3", "srgb"].includes(ww.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ww.format && "string" !== typeof ww.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ww.layout) {
          if (!Array.isArray(ww.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const dw of ww.layout) {
            if (!dw || "object" !== typeof dw) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(dw.offset) || dw.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(dw.stride) || dw.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ww.rect) {
          if (!ww.rect || "object" !== typeof ww.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ww.rect.x && (!Number.isInteger(ww.rect.x) || ww.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ww.rect.y && (!Number.isInteger(ww.rect.y) || ww.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ww.rect.width && (!Number.isInteger(ww.rect.width) || ww.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ww.rect.height && (!Number.isInteger(ww.rect.height) || ww.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      yw = (ww, dw, xw) => {
        const sw = Ew(ww),
          Kw = [];
        let ow = 0;
        for (const vw of sw) {
          const ww = Math.ceil(dw / vw.widthDivisor),
            sw = Math.ceil(xw / vw.heightDivisor),
            Ow = ww * vw.sampleBytes,
            Ww = Ow * sw;
          Kw.push({
            offset: ow,
            stride: Ow
          }), ow += Ww
        }
        return Kw
      },
      Ew = ww => {
        const dw = (ww, dw, xw, sw, Kw) => {
          const ow = [{
            sampleBytes: ww,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: dw,
            widthDivisor: xw,
            heightDivisor: sw
          }, {
            sampleBytes: dw,
            widthDivisor: xw,
            heightDivisor: sw
          }];
          return Kw && ow.push({
            sampleBytes: ww,
            widthDivisor: 1,
            heightDivisor: 1
          }), ow
        };
        switch (ww) {
          case "I420":
            return dw(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return dw(2, 2, 2, 2, !1);
          case "I420A":
            return dw(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return dw(2, 2, 2, 2, !0);
          case "I422":
            return dw(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return dw(2, 2, 2, 1, !1);
          case "I422A":
            return dw(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return dw(2, 2, 2, 1, !0);
          case "I444":
            return dw(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return dw(2, 2, 1, 1, !1);
          case "I444A":
            return dw(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return dw(2, 2, 1, 1, !0);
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
            (0, sw.O)(ww), (0, sw.S)(!1)
        }
      },
      fw = (ww, dw) => {
        const xw = {
            left: 0,
            top: 0,
            width: ww.codedWidth,
            height: ww.codedHeight
          },
          sw = dw.rect,
          Kw = Jw(xw, sw, ww.codedWidth, ww.codedHeight, ww.format),
          ow = dw.layout;
        let vw;
        if (dw.format && dw.format !== ww.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(dw.format)) throw new Error("NotSupportedError: Invalid destination format.");
          vw = dw.format
        } else vw = ww.format;
        return Tw(Kw, vw, ow)
      },
      Jw = (ww, dw, xw, sw, Kw) => {
        const ow = {
          ...ww
        };
        if (void 0 !== dw) {
          if (0 === dw.width || 0 === dw.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((dw.x || 0) + (dw.width || 0) > xw) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((dw.y || 0) + (dw.height || 0) > sw) throw new TypeError("visibleRect exceeds codedHeight.");
          ow.x = dw.x || 0, ow.y = dw.y || 0, ow.width = dw.width || 0, ow.height = dw.height || 0
        }
        if (!pw(Kw, ow)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return ow
      },
      pw = (ww, dw) => {
        if (null === ww) return !0;
        const xw = Ew(ww);
        for (let sw = 0; sw < xw.length; sw++) {
          const ww = xw[sw],
            Kw = ww.widthDivisor,
            ow = ww.heightDivisor;
          if ((dw.x || 0) % Kw !== 0) return !1;
          if ((dw.y || 0) % ow !== 0) return !1
        }
        return !0
      },
      Tw = (ww, dw, xw) => {
        const sw = Ew(dw),
          Kw = sw.length;
        if (void 0 !== xw && xw.length !== Kw) throw new TypeError(`Layout must have ${Kw} planes.`);
        let ow = 0;
        const vw = [],
          Ow = [];
        for (let Ww = 0; Ww < Kw; Ww++) {
          const dw = sw[Ww],
            Kw = dw.sampleBytes,
            Sw = dw.widthDivisor,
            Cw = dw.heightDivisor,
            Hw = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Hw.sourceTop = Math.ceil(Math.trunc(ww.y || 0) / Cw), Hw.sourceHeight = Math.ceil(Math.trunc(ww.height || 0) / Cw), Hw.sourceLeftBytes = Math.floor(Math.trunc(ww.x || 0) / Sw) * Kw, Hw.sourceWidthBytes = Math.floor(Math.trunc(ww.width || 0) / Sw) * Kw, void 0 !== xw) {
            const ww = xw[Ww];
            if (ww.stride < Hw.sourceWidthBytes) throw new TypeError(`Stride for plane ${Ww} is too small.`);
            Hw.destinationOffset = ww.offset, Hw.destinationStride = ww.stride
          } else Hw.destinationOffset = ow, Hw.destinationStride = Hw.sourceWidthBytes;
          const bw = Hw.destinationStride * Hw.sourceHeight + Hw.destinationOffset;
          if (bw > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Ow.push(bw), ow = Math.max(ow, bw);
          for (let ww = 0; ww < Ww; ww++) {
            const dw = vw[ww];
            if (!(Ow[Ww] <= dw.destinationOffset || Ow[ww] <= Hw.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          vw.push(Hw)
        }
        return {
          allocationSize: ow,
          computedLayouts: vw
        }
      },
      Uw = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class iw {
      constructor() {
        this._referenceCount = 0
      }
    }
    class aw {
      get microsecondTimestamp() {
        return Math.trunc(sw.w * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(sw.w * this.duration)
      }
      constructor(ww) {
        if (this._closed = !1, uw(ww)) {
          if (null === ww.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ww, this.format = ww.format, this.sampleRate = ww.sampleRate, this.numberOfFrames = ww.numberOfFrames, this.numberOfChannels = ww.numberOfChannels, this.timestamp = ww.timestamp / 1e6, this.duration = ww.numberOfFrames / ww.sampleRate
        } else if (ww instanceof iw) {
          if (this._data = ww, ww._referenceCount++, this.format = ww.getFormat(), !Uw.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ww.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ww.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ww.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ww.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ww || "object" !== typeof ww) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Uw.has(ww.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ww.sampleRate) || ww.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ww.numberOfChannels) || 0 === ww.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ww?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const dw = ww.data.byteLength / (Aw(ww.format) * ww.numberOfChannels);
          if (!Number.isInteger(dw)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let xw;
          if (this.format = ww.format, this.sampleRate = ww.sampleRate, this.numberOfFrames = dw, this.numberOfChannels = ww.numberOfChannels, this.timestamp = ww.timestamp, this.duration = dw / ww.sampleRate, ww.data instanceof ArrayBuffer) xw = new Uint8Array(ww.data);
          else {
            if (!ArrayBuffer.isView(ww.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            xw = new Uint8Array(ww.data.buffer, ww.data.byteOffset, ww.data.byteLength)
          }
          const sw = this.numberOfFrames * this.numberOfChannels * Aw(this.format);
          if (xw.byteLength < sw) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = xw
        }
        Sw?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ww) {
        if (!ww || "object" !== typeof ww) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ww.planeIndex) || ww.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ww.format && !Uw.has(ww.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ww.frameOffset && (!Number.isInteger(ww.frameOffset) || ww.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ww.frameCount && (!Number.isInteger(ww.frameCount) || ww.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const dw = ww.format ?? this.format,
          xw = ww.frameOffset ?? 0;
        if (xw >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const sw = void 0 !== ww.frameCount ? ww.frameCount : this.numberOfFrames - xw;
        if (sw > this.numberOfFrames - xw) throw new RangeError("frameCount out of range");
        const Kw = Aw(dw),
          ow = jw(dw);
        if (ow && ww.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!ow && 0 !== ww.planeIndex) throw new RangeError("planeIndex out of range");
        return (ow ? sw : sw * this.numberOfChannels) * Kw
      }
      copyTo(ww, dw) {
        if (!(0, sw.Gb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!dw || "object" !== typeof dw) throw new TypeError("options must be an object.");
        if (!Number.isInteger(dw.planeIndex) || dw.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== dw.format && !Uw.has(dw.format)) throw new TypeError("Invalid format.");
        if (void 0 !== dw.frameOffset && (!Number.isInteger(dw.frameOffset) || dw.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== dw.frameCount && (!Number.isInteger(dw.frameCount) || dw.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: xw,
          frameCount: Kw,
          frameOffset: ow
        } = dw;
        let {
          planeIndex: vw
        } = dw, Ow = this.format;
        const Ww = xw ?? this.format;
        if (!Ww) throw new Error("Destination format not determined");
        const Sw = this.numberOfFrames,
          Cw = this.numberOfChannels,
          Hw = ow ?? 0;
        if (Hw >= Sw) throw new RangeError("frameOffset out of range");
        const bw = void 0 !== Kw ? Kw : Sw - Hw;
        if (bw > Sw - Hw) throw new RangeError("frameCount out of range");
        const mw = Aw(Ww),
          Dw = jw(Ww);
        if (Dw && vw >= Cw) throw new RangeError("planeIndex out of range");
        if (!Dw && 0 !== vw) throw new RangeError("planeIndex out of range");
        const Yw = (Dw ? bw : bw * Cw) * mw;
        if (ww.byteLength < Yw) throw new RangeError("Destination buffer is too small");
        const tw = (0, sw.qd)(ww),
          Mw = qw(Ww);
        if (uw(this._data)) {
          if ((0, sw.jc)() && Cw > 2 && Ww !== Ow) return void lw(this._data, tw, Ow, Ww, Cw, vw, Hw, bw);
          try {
            return void this._data.copyTo(ww, {
              planeIndex: vw,
              frameOffset: Hw,
              frameCount: bw,
              format: Ww
            })
          } catch (yw) {
            if ("f32-planar" === Ww) throw yw;
            Ow = "f32-planar"
          }
        }
        const nw = hw(Ow),
          Vw = Aw(Ow),
          Iw = jw(Ow);
        let Nw;
        if (this._data instanceof iw) {
          const ww = ww => {
            const dw = this._data.getDataPlane(ww);
            if (!(dw instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const xw = Sw * Vw * (Iw ? 1 : Cw);
            if (dw.byteLength !== xw) throw new TypeError(`Data plane ${ww} has invalid size. Expected exactly ${xw} bytes, got ${dw.byteLength} bytes.`);
            return dw
          };
          if (Iw)
            if (Dw) Nw = ww(vw), vw = 0;
            else {
              Nw = new Uint8Array(Sw * Vw * Cw);
              for (let dw = 0; dw < Cw; dw++) {
                const xw = ww(dw);
                Nw.set(xw, dw * Sw * Vw)
              }
            }
          else Nw = ww(0)
        } else if (this._data instanceof Uint8Array) Nw = this._data;
        else if ((0, sw.S)("f32-planar" === Ow), Dw) Nw = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: vw
        })), this._data.copyTo(Nw, {
          format: "f32-planar",
          planeIndex: vw
        }), vw = 0;
        else {
          Nw = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Cw);
          for (let ww = 0; ww < Cw; ww++) this._data.copyTo(Nw.subarray(ww * Sw * Vw, (ww + 1) * Sw * Vw), {
            format: "f32-planar",
            planeIndex: ww
          })
        }
        const Pw = (0, sw.qd)(Nw);
        for (let sw = 0; sw < bw; sw++)
          if (Dw) {
            let ww;
            ww = Iw ? (vw * Sw + (sw + Hw)) * Vw : ((sw + Hw) * Cw + vw) * Vw;
            Mw(tw, sw * mw, nw(Pw, ww))
          } else
            for (let ww = 0; ww < Cw; ww++) {
              let dw;
              dw = Iw ? (ww * Sw + (sw + Hw)) * Vw : ((sw + Hw) * Cw + ww) * Vw;
              Mw(tw, (sw * Cw + ww) * mw, nw(Pw, dw))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof iw) {
          const ww = new aw(this._data);
          return ww.setTimestamp(this.timestamp), ww
        }
        if (uw(this._data)) {
          const ww = new aw(this._data.clone());
          return ww.setTimestamp(this.timestamp), ww
        }
        return new aw({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ww) || ww < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(dw) || dw < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ww > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (dw > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (dw < ww) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const xw = dw - ww,
          sw = Aw(this.format);
        let Kw;
        if (jw(this.format)) {
          const dw = xw * sw;
          if (Kw = new Uint8Array(dw * this.numberOfChannels), xw > 0)
            for (let sw = 0; sw < this.numberOfChannels; sw++) this.copyTo(Kw.subarray(sw * dw, (sw + 1) * dw), {
              planeIndex: sw,
              format: this.format,
              frameOffset: ww,
              frameCount: xw
            })
        } else Kw = new Uint8Array(xw * this.numberOfChannels * sw), xw > 0 && this.copyTo(Kw, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ww,
          frameCount: xw
        });
        return new aw({
          data: Kw,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ww / this.sampleRate
        })
      }
      close() {
        this._closed || (Sw?.unregister(this), this._data instanceof iw ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : uw(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof iw ? this._createAudioDataFromData() : uw(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (jw(this.format)) {
          const ww = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            dw = new ArrayBuffer(ww * this.numberOfChannels);
          for (let xw = 0; xw < this.numberOfChannels; xw++) this.copyTo(new Uint8Array(dw, xw * ww, ww), {
            planeIndex: xw,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: dw
          })
        } {
          const ww = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ww, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ww
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ww = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          dw = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let xw = 0; xw < this.numberOfChannels; xw++) this.copyTo(dw, {
          planeIndex: xw,
          format: "f32-planar"
        }), ww.copyToChannel(dw, xw);
        return ww
      }
      setTimestamp(ww) {
        if (!Number.isFinite(ww)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ww
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ww, dw) {
        if (!(ww instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const xw = ww.numberOfChannels,
          sw = ww.sampleRate,
          Kw = ww.length,
          ow = Math.floor(24e4 / xw);
        let vw = 0,
          Ow = Kw;
        for (; Ow > 0;) {
          const Kw = Math.min(ow, Ow),
            Ww = new Float32Array(xw * Kw);
          for (let dw = 0; dw < xw; dw++) ww.copyFromChannel(Ww.subarray(dw * Kw, (dw + 1) * Kw), dw, vw);
          yield new aw({
            format: "f32-planar",
            sampleRate: sw,
            numberOfFrames: Kw,
            numberOfChannels: xw,
            timestamp: dw + vw / sw,
            data: Ww
          }), vw += Kw, Ow -= Kw
        }
      }
      static fromAudioBuffer(ww, dw) {
        if (!(ww instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const xw = ww.numberOfChannels,
          sw = ww.sampleRate,
          Kw = ww.length,
          ow = Math.floor(24e4 / xw);
        let vw = 0,
          Ow = Kw;
        const Ww = [];
        for (; Ow > 0;) {
          const Kw = Math.min(ow, Ow),
            Sw = new Float32Array(xw * Kw);
          for (let dw = 0; dw < xw; dw++) ww.copyFromChannel(Sw.subarray(dw * Kw, (dw + 1) * Kw), dw, vw);
          const Cw = new aw({
            format: "f32-planar",
            sampleRate: sw,
            numberOfFrames: Kw,
            numberOfChannels: xw,
            timestamp: dw + vw / sw,
            data: Sw
          });
          Ww.push(Cw), vw += Kw, Ow -= Kw
        }
        return Ww
      }
    }
    const Aw = ww => {
        switch (ww) {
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
      jw = ww => {
        switch (ww) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      hw = ww => {
        switch (ww) {
          case "u8":
          case "u8-planar":
            return (ww, dw) => (ww.getUint8(dw) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ww, dw) => ww.getInt16(dw, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ww, dw) => ww.getInt32(dw, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ww, dw) => ww.getFloat32(dw, !0)
        }
      },
      qw = ww => {
        switch (ww) {
          case "u8":
          case "u8-planar":
            return (ww, dw, xw) => ww.setUint8(dw, (0, sw.eb)(Math.round(128 * xw) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ww, dw, xw) => ww.setInt16(dw, (0, sw.eb)(Math.round(32768 * xw), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ww, dw, xw) => ww.setInt32(dw, (0, sw.eb)(Math.round(2147483648 * xw), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ww, dw, xw) => ww.setFloat32(dw, xw, !0)
        }
      },
      uw = ww => "undefined" !== typeof AudioData && ww instanceof AudioData,
      rw = ww => {
        switch (ww) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ww
        }
      },
      lw = (ww, dw, xw, Kw, ow, vw, Ow, Ww) => {
        const Sw = hw(xw),
          Cw = qw(Kw),
          Hw = Aw(xw),
          bw = Aw(Kw),
          mw = jw(xw);
        if (jw(Kw))
          if (mw) {
            const Kw = new ArrayBuffer(Ww * Hw),
              ow = (0, sw.qd)(Kw);
            ww.copyTo(Kw, {
              planeIndex: vw,
              frameOffset: Ow,
              frameCount: Ww,
              format: xw
            });
            for (let ww = 0; ww < Ww; ww++) {
              Cw(dw, ww * bw, Sw(ow, ww * Hw))
            }
          } else {
            const Kw = new ArrayBuffer(Ww * ow * Hw),
              mw = (0, sw.qd)(Kw);
            ww.copyTo(Kw, {
              planeIndex: 0,
              frameOffset: Ow,
              frameCount: Ww,
              format: xw
            });
            for (let ww = 0; ww < Ww; ww++) {
              Cw(dw, ww * bw, Sw(mw, (ww * ow + vw) * Hw))
            }
          }
        else if (mw) {
          const Kw = new ArrayBuffer(Ww * Hw),
            vw = (0, sw.qd)(Kw);
          for (let sw = 0; sw < ow; sw++) {
            ww.copyTo(Kw, {
              planeIndex: sw,
              frameOffset: Ow,
              frameCount: Ww,
              format: xw
            });
            for (let ww = 0; ww < Ww; ww++) {
              Cw(dw, (ww * ow + sw) * bw, Sw(vw, ww * Hw))
            }
          }
        } else {
          const Kw = new ArrayBuffer(Ww * ow * Hw),
            vw = (0, sw.qd)(Kw);
          ww.copyTo(Kw, {
            planeIndex: 0,
            frameOffset: Ow,
            frameCount: Ww,
            format: xw
          });
          for (let ww = 0; ww < Ww; ww++)
            for (let xw = 0; xw < ow; xw++) {
              const sw = ww * ow + xw;
              Cw(dw, sw * bw, Sw(vw, sw * Hw))
            }
        }
      },
      kw = (ww, dw) => {
        const xw = ww.allocationSize({
            format: dw,
            planeIndex: 0
          }),
          sw = new ArrayBuffer(xw);
        return ww.copyTo(sw, {
          format: dw,
          planeIndex: 0
        }), new aw({
          data: sw,
          format: dw,
          numberOfChannels: ww.numberOfChannels,
          sampleRate: ww.sampleRate,
          timestamp: ww.timestamp,
          duration: ww.duration
        })
      }
  },
  43436: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      c: () => Sw,
      f: () => ow,
      h: () => Ww
    });
    const sw = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Kw = /^WEBVTT(.|\n)*?\n{2}/,
      ow = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class vw {
      constructor(ww) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ww
      }
      parse(ww) {
        let dw;
        if (ww = ww.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), sw.lastIndex = 0, !this.preambleText) {
          if (!Kw.test(ww)) throw new Error("WebVTT preamble incorrect.");
          dw = sw.exec(ww);
          const xw = ww.slice(0, dw?.index ?? ww.length).trimEnd();
          if (!xw) throw new Error("No WebVTT preamble provided.");
          this.preambleText = xw, dw && (ww = ww.slice(dw.index), sw.lastIndex = 0)
        }
        for (; dw = sw.exec(ww);) {
          const xw = ww.slice(0, dw.index),
            Kw = dw[1],
            ow = dw.index + dw[0].length,
            vw = ww.indexOf("\n", ow) + 1,
            Ow = ww.slice(ow, vw).trim();
          let Sw = ww.indexOf("\n\n", ow); - 1 === Sw && (Sw = ww.length);
          const Cw = Ww(dw[2]),
            Hw = Ww(dw[3]) - Cw,
            bw = ww.slice(vw, Sw).trim();
          ww = ww.slice(Sw).trimStart(), sw.lastIndex = 0;
          const mw = {
              timestamp: Cw / 1e3,
              duration: Hw / 1e3,
              text: bw,
              identifier: Kw,
              settings: Ow,
              notes: xw
            },
            Dw = {};
          this.preambleEmitted || (Dw.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(mw, Dw)
        }
      }
    }
    const Ow = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Ww = ww => {
        const dw = Ow.exec(ww);
        if (!dw) throw new Error("Expected match.");
        return 36e5 * Number(dw[1] || "0") + 6e4 * Number(dw[2]) + 1e3 * Number(dw[3]) + Number(dw[4])
      },
      Sw = ww => {
        const dw = Math.floor(ww / 36e5),
          xw = Math.floor(ww % 36e5 / 6e4),
          sw = Math.floor(ww % 6e4 / 1e3),
          Kw = ww % 1e3;
        return dw.toString().padStart(2, "0") + ":" + xw.toString().padStart(2, "0") + ":" + sw.toString().padStart(2, "0") + "." + Kw.toString().padStart(3, "0")
      }
  },
  43449: (ww, dw, xw) => {
    var sw;
    xw.d(dw, {
      c: () => Sw,
      d: () => Cw,
      f: () => bw,
      g: () => vw
    });
    var Kw = xw(43454),
      ow = xw(43392);
    "undefined" !== typeof(sw || (sw = xw.t(Kw, 2))) && (sw || (sw = xw.t(Kw, 2)));
    class vw extends ow.n {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ww) {
        !1 !== this._monotonicity && (this._monotonicity = ww)
      }
      _dispatchWrite(ww, dw) {
        this.onwrite?.(ww, dw), this._emit("write", {
          start: ww,
          end: dw
        })
      }
      slice(ww) {
        if (!Number.isInteger(ww) || ww < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Hw(this, ww)
      }
    }
    const Ow = 65536,
      Ww = 2 ** 32;
    class Sw extends vw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ww || "object" !== typeof ww) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ww.onFinalize && "function" !== typeof ww.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ww, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Ow, {
            maxByteLength: Ww
          })
        } catch {
          this._buffer = new ArrayBuffer(Ow), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Ow);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ww) {
        let dw = this._buffer.byteLength;
        for (; dw < ww;) dw *= 2;
        if (dw !== this._buffer.byteLength) {
          if (dw > Ww) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(dw);
          else {
            const ww = new ArrayBuffer(dw),
              xw = new Uint8Array(ww);
            xw.set(this._bytes, 0), this._buffer = ww, this._bytes = xw
          }
        }
      }
      _start() {}
      _write(ww, dw) {
        this._ensureSize(dw + ww.byteLength), this._bytes.set(ww, dw), this._maxPos = Math.max(this._maxPos, dw + ww.byteLength), this._dispatchWrite(dw, dw + ww.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ww, dw) {
        return this._bytes.slice(ww, dw)
      }
    }
    class Cw extends vw {
      _start() {}
      _write(ww, dw) {
        this._dispatchWrite(dw, dw + ww.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Hw extends vw {
      constructor(ww, dw) {
        super(), this._baseTarget = ww, this._offset = dw
      }
      _start() {}
      _write(ww, dw) {
        this._baseTarget._write(ww, this._offset + dw), this._dispatchWrite(dw, dw + ww.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ww) {
        super._setMonotonicity(ww), this._baseTarget._setMonotonicity(ww)
      }
    }
    class bw {
      constructor(ww, dw) {
        if (this.rootPath = ww, this.getTarget = dw, "string" !== typeof ww) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof dw) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43434: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = "Mediabunny v1.61.3"
  },
  43441: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(43392);
    class Kw {
      constructor(ww, dw) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ww._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ww, ww._setMonotonicity(dw), ww._writerAcquired = !0
      }
      start() {
        (0, sw.S)(!this.started), this.target._start(), this.started = !0
      }
      write(ww) {
        (0, sw.S)(this.started && !this.finalized), this.maybeTrackWrites(ww), this.target._write(ww, this.pos), this.pos += ww.byteLength
      }
      seek(ww) {
        this.pos = ww
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, sw.S)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, sw.S)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ww) {
        if (!this.trackedWrites) return;
        let dw = this.getPos();
        if (dw < this.trackedStart) {
          if (dw + ww.byteLength <= this.trackedStart) return;
          ww = ww.subarray(this.trackedStart - dw), dw = 0
        }
        const xw = dw + ww.byteLength - this.trackedStart;
        let sw = this.trackedWrites.byteLength;
        for (; sw < xw;) sw *= 2;
        if (sw !== this.trackedWrites.byteLength) {
          const ww = new Uint8Array(sw);
          ww.set(this.trackedWrites, 0), this.trackedWrites = ww
        }
        this.trackedWrites.set(ww, dw - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, dw + ww.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ww = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ww
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);