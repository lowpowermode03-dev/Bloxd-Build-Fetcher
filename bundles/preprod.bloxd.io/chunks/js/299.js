/*! For license information please see 4rici8.299.096770ac.chunk.js.LICENSE.txt */
export const id = 299;
export const ids = [299];
export const modules = {
  42734: (ii, ui, Ui) => {
    function ei() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Ri(ii) {
      return ii instanceof Uint8Array && (!ei() || !Buffer.isBuffer(ii))
    }

    function Wi(ii) {
      return ii instanceof ArrayBuffer
    }

    function mi(ii) {
      return !!ei() && Buffer.isBuffer(ii)
    }
    var li = Ui(42741).c,
      Gi = Ui(42747).c,
      Ii = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ui.c = function(ii) {
      if (!Ri(ii) && !Wi(ii) && !mi(ii)) throw new TypeError(Ii);
      var ui = !1,
        Ui = !1;
      Ri(ii) ? ui = !0 : Wi(ii) && (Ui = !0, ii = new Uint8Array(ii));
      var ei, li, vi, Si = new Gi(ii),
        Pi = Si.maxCompressedLength();
      if (ui ? (ei = new Uint8Array(Pi), vi = Si.compressToBuffer(ei)) : Ui ? (ei = new ArrayBuffer(Pi), li = new Uint8Array(ei), vi = Si.compressToBuffer(li)) : (ei = Buffer.alloc(Pi), vi = Si.compressToBuffer(ei)), !ei.slice) {
        var Di = new Uint8Array(Array.prototype.slice.call(ei, 0, vi));
        if (ui) return Di;
        if (Ui) return Di.buffer;
        throw new Error("Not implemented")
      }
      return ei.slice(0, vi)
    }
  },
  42747: (ii, ui) => {
    var Ui = new Array(15);

    function ei(ii, ui) {
      return 506832829 * ii >>> ui
    }

    function Ri(ii, ui) {
      return ii[ui] + (ii[ui + 1] << 8) + (ii[ui + 2] << 16) + (ii[ui + 3] << 24)
    }

    function Wi(ii, ui, Ui) {
      return ii[ui] === ii[Ui] && ii[ui + 1] === ii[Ui + 1] && ii[ui + 2] === ii[Ui + 2] && ii[ui + 3] === ii[Ui + 3]
    }

    function mi(ii, ui, Ui, ei, Ri) {
      return Ui <= 60 ? (ei[Ri] = Ui - 1 << 2, Ri += 1) : Ui < 256 ? (ei[Ri] = 240, ei[Ri + 1] = Ui - 1, Ri += 2) : (ei[Ri] = 244, ei[Ri + 1] = Ui - 1 & 255, ei[Ri + 2] = Ui - 1 >>> 8, Ri += 3),
        function(ii, ui, Ui, ei, Ri) {
          var Wi;
          for (Wi = 0; Wi < Ri; Wi++) Ui[ei + Wi] = ii[ui + Wi]
        }(ii, ui, ei, Ri, Ui), Ri + Ui
    }

    function li(ii, ui, Ui, ei) {
      return ei < 12 && Ui < 2048 ? (ii[ui] = 1 + (ei - 4 << 2) + (Ui >>> 8 << 5), ii[ui + 1] = 255 & Ui, ui + 2) : (ii[ui] = 2 + (ei - 1 << 2), ii[ui + 1] = 255 & Ui, ii[ui + 2] = Ui >>> 8, ui + 3)
    }

    function Gi(ii, ui, Ui, ei) {
      for (; ei >= 68;) ui = li(ii, ui, Ui, 64), ei -= 64;
      return ei > 64 && (ui = li(ii, ui, Ui, 60), ei -= 60), li(ii, ui, Ui, ei)
    }

    function Ii(ii, ui, li, Ii, vi) {
      for (var Si = 1; 1 << Si <= li && Si <= 14;) Si += 1;
      var Pi = 32 - (Si -= 1);
      "undefined" === typeof Ui[Si] && (Ui[Si] = new Uint16Array(1 << Si));
      var Di, Zi = Ui[Si];
      for (Di = 0; Di < Zi.length; Di++) Zi[Di] = 0;
      var Xi, Qi, zi, Yi, di, si, Oi, ti, Ti, qi, gi = ui + li,
        ri = ui,
        ki = ui,
        ji = !0;
      if (li >= 15)
        for (Xi = gi - 15, zi = ei(Ri(ii, ui += 1), Pi); ji;) {
          si = 32, Yi = ui;
          do {
            if (Qi = zi, Oi = si >>> 5, si += 1, Yi = (ui = Yi) + Oi, ui > Xi) {
              ji = !1;
              break
            }
            zi = ei(Ri(ii, Yi), Pi), di = ri + Zi[Qi], Zi[Qi] = ui - ri
          } while (!Wi(ii, ui, di));
          if (!ji) break;
          vi = mi(ii, ki, ui - ki, Ii, vi);
          do {
            for (ti = ui, Ti = 4; ui + Ti < gi && ii[ui + Ti] === ii[di + Ti];) Ti += 1;
            if (ui += Ti, vi = Gi(Ii, vi, ti - di, Ti), ki = ui, ui >= Xi) {
              ji = !1;
              break
            }
            Zi[ei(Ri(ii, ui - 1), Pi)] = ui - 1 - ri, di = ri + Zi[qi = ei(Ri(ii, ui), Pi)], Zi[qi] = ui - ri
          } while (Wi(ii, ui, di));
          if (!ji) break;
          zi = ei(Ri(ii, ui += 1), Pi)
        }
      return ki < gi && (vi = mi(ii, ki, gi - ki, Ii, vi)), vi
    }

    function vi(ii) {
      this.array = ii
    }
    vi.prototype.maxCompressedLength = function() {
      var ii = this.array.length;
      return 32 + ii + Math.floor(ii / 6)
    }, vi.prototype.compressToBuffer = function(ii) {
      var ui, Ui = this.array,
        ei = Ui.length,
        Ri = 0,
        Wi = 0;
      for (Wi = function(ii, ui, Ui) {
          do {
            ui[Ui] = 127 & ii, (ii >>>= 7) > 0 && (ui[Ui] += 128), Ui += 1
          } while (ii > 0);
          return Ui
        }(ei, ii, Wi); Ri < ei;) Wi = Ii(Ui, Ri, ui = Math.min(ei - Ri, 65536), ii, Wi), Ri += ui;
      return Wi
    }, ui.c = vi
  },
  42741: (ii, ui) => {
    var Ui = [0, 255, 65535, 16777215, 4294967295];

    function ei(ii, ui, Ui, ei, Ri) {
      var Wi;
      for (Wi = 0; Wi < Ri; Wi++) Ui[ei + Wi] = ii[ui + Wi]
    }

    function Ri(ii, ui, Ui, ei) {
      var Ri;
      for (Ri = 0; Ri < ei; Ri++) ii[ui + Ri] = ii[ui - Ui + Ri]
    }

    function Wi(ii) {
      this.array = ii, this.pos = 0
    }
    Wi.prototype.readUncompressedLength = function() {
      for (var ii, ui, Ui = 0, ei = 0; ei < 32 && this.pos < this.array.length;) {
        if (ii = this.array[this.pos], this.pos += 1, (ui = 127 & ii) << ei >>> ei !== ui) return -1;
        if (Ui |= ui << ei, ii < 128) return Ui;
        ei += 7
      }
      return -1
    }, Wi.prototype.uncompressToBuffer = function(ii) {
      for (var ui, Wi, mi, li, Gi = this.array, Ii = Gi.length, vi = this.pos, Si = 0; vi < Gi.length;)
        if (ui = Gi[vi], vi += 1, 0 === (3 & ui)) {
          if ((Wi = 1 + (ui >>> 2)) > 60) {
            if (vi + 3 >= Ii) return !1;
            mi = Wi - 60, Wi = 1 + ((Wi = Gi[vi] + (Gi[vi + 1] << 8) + (Gi[vi + 2] << 16) + (Gi[vi + 3] << 24)) & Ui[mi]), vi += mi
          }
          if (vi + Wi > Ii) return !1;
          ei(Gi, vi, ii, Si, Wi), vi += Wi, Si += Wi
        } else {
          switch (3 & ui) {
            case 1:
              Wi = 4 + (ui >>> 2 & 7), li = Gi[vi] + (ui >>> 5 << 8), vi += 1;
              break;
            case 2:
              if (vi + 1 >= Ii) return !1;
              Wi = 1 + (ui >>> 2), li = Gi[vi] + (Gi[vi + 1] << 8), vi += 2;
              break;
            case 3:
              if (vi + 3 >= Ii) return !1;
              Wi = 1 + (ui >>> 2), li = Gi[vi] + (Gi[vi + 1] << 8) + (Gi[vi + 2] << 16) + (Gi[vi + 3] << 24), vi += 4
          }
          if (0 === li || li > Si) return !1;
          Ri(ii, Si, li, Wi), Si += Wi
        } return !0
    }, ui.c = Wi
  },
  41539: ii => {
    ii.exports = function(ii, ui, Ui, ei) {
      var Ri = self || window;
      try {
        try {
          var Wi;
          try {
            Wi = new Ri.Blob([ii])
          } catch (Ii) {
            (Wi = new(Ri.BlobBuilder || Ri.WebKitBlobBuilder || Ri.MozBlobBuilder || Ri.MSBlobBuilder)).append(ii), Wi = Wi.getBlob()
          }
          var mi = Ri.URL || Ri.webkitURL,
            li = mi.createObjectURL(Wi),
            Gi = new Ri[ui](li, Ui);
          return mi.revokeObjectURL(li), Gi
        } catch (Ii) {
          return new Ri[ui]("data:application/javascript,".concat(encodeURIComponent(ii)), Ui)
        }
      } catch (Ii) {
        if (!ei) throw Error("Inline worker is not supported");
        return new Ri[ui](ei, Ui)
      }
    }
  },
  42871: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      f: () => Ri,
      h: () => Ii,
      j: () => Di,
      l: () => mi,
      m: () => Zi
    });
    var ei = Ui(42877);
    const Ri = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Wi = [-1, 1, 2, 3, 4, 5, 6, 8],
      mi = ii => {
        if (!ii || ii.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const ui = new ei.d(ii),
          Ui = li(ui),
          {
            frequencyIndex: Ri,
            sampleRate: mi
          } = Gi(ui),
          Ii = ui.readBits(4);
        let vi = null;
        Ii >= 1 && Ii <= 7 && (vi = Wi[Ii]);
        let Si = Ui,
          Pi = !1,
          Di = mi;
        if (5 === Ui || 29 === Ui) Pi = 29 === Ui, Di = Gi(ui).sampleRate, Si = li(ui), 22 === Si && ui.skipBits(4);
        else
          for (; ui.getBitsLeft() > 15;) {
            const ii = ui.pos;
            if (695 === ui.readBits(11)) {
              5 === li(ui) && ui.readBits(1) && (Di = Gi(ui).sampleRate, ui.getBitsLeft() > 11 && 1352 === ui.readBits(11) && (Pi = !!ui.readBits(1)));
              break
            }
            ui.pos = ii + 1
          }
        return null !== vi && vi > 1 && (Pi = !1), {
          objectType: Ui,
          coreObjectType: Si,
          frequencyIndex: Ri,
          channelConfiguration: Ii,
          outputSampleRate: Di,
          outputNumberOfChannels: Pi && 1 === vi ? 2 : vi
        }
      },
      li = ii => {
        const ui = ii.readBits(5);
        return 31 === ui ? 32 + ii.readBits(6) : ui
      },
      Gi = ii => {
        const ui = ii.readBits(4);
        return 15 === ui ? {
          frequencyIndex: ui,
          sampleRate: ii.readBits(24)
        } : {
          frequencyIndex: ui,
          sampleRate: ui < Ri.length ? Ri[ui] : null
        }
      },
      Ii = ii => {
        const ui = 5 === ii.objectType || 29 === ii.objectType,
          Ui = 29 === ii.objectType,
          Ri = ui ? ii.outputSampleRate / 2 : ii.outputSampleRate,
          mi = Ui ? 1 : ii.outputNumberOfChannels,
          li = Wi.indexOf(mi);
        if (-1 === li) throw new TypeError(`Unsupported number of channels: ${ii.outputNumberOfChannels}`);
        let Gi = 16;
        ii.objectType >= 32 && (Gi += 6), 15 === Pi(Ri) && (Gi += 24), ui && (Gi += 9, 15 === Pi(ii.outputSampleRate) && (Gi += 24));
        const Ii = Math.ceil(Gi / 8),
          Di = new Uint8Array(Ii),
          Zi = new ei.d(Di);
        return vi(Zi, ii.objectType), Si(Zi, Ri), Zi.writeBits(4, li), ui && (Si(Zi, ii.outputSampleRate), vi(Zi, 2)), Zi.writeBits(3, 0), Di
      },
      vi = (ii, ui) => {
        ui < 32 ? ii.writeBits(5, ui) : (ii.writeBits(5, 31), ii.writeBits(6, ui - 32))
      },
      Si = (ii, ui) => {
        const Ui = Pi(ui);
        ii.writeBits(4, Ui), 15 === Ui && ii.writeBits(24, ui)
      },
      Pi = ii => {
        const ui = Ri.indexOf(ii);
        return -1 === ui ? 15 : ui
      },
      Di = ii => {
        const ui = new Uint8Array(7),
          Ui = new ei.d(ui),
          {
            coreObjectType: Ri,
            frequencyIndex: Wi,
            channelConfiguration: mi
          } = ii,
          li = Ri - 1;
        return Ui.writeBits(12, 4095), Ui.writeBits(1, 0), Ui.writeBits(2, 0), Ui.writeBits(1, 1), Ui.writeBits(2, li), Ui.writeBits(4, Wi), Ui.writeBits(1, 0), Ui.writeBits(3, mi), Ui.writeBits(1, 0), Ui.writeBits(1, 0), Ui.writeBits(1, 0), Ui.writeBits(1, 0), Ui.skipBits(13), Ui.writeBits(11, 2047), Ui.writeBits(2, 0), {
          header: ui,
          bitstream: Ui
        }
      },
      Zi = (ii, ui) => {
        ii.pos = 30, ii.writeBits(13, ui)
      }
  },
  42877: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    class ei {
      constructor(ii) {
        this.bytes = ii, this.pos = 0
      }
      seekToByte(ii) {
        this.pos = 8 * ii
      }
      readBit() {
        const ii = Math.floor(this.pos / 8),
          ui = this.bytes[ii] ?? 0,
          Ui = 7 - (7 & this.pos),
          ei = (ui & 1 << Ui) >> Ui;
        return this.pos++, ei
      }
      readBits(ii) {
        if (1 === ii) return this.readBit();
        let ui = 0;
        for (let Ui = 0; Ui < ii; Ui++) ui <<= 1, ui |= this.readBit();
        return ui
      }
      writeBits(ii, ui) {
        const Ui = this.pos + ii;
        for (let ei = this.pos; ei < Ui; ei++) {
          const ii = Math.floor(ei / 8);
          let Ri = this.bytes[ii];
          const Wi = 7 - (7 & ei);
          Ri &= ~(1 << Wi), Ri |= (ui & 1 << Ui - ei - 1) >> Ui - ei - 1 << Wi, this.bytes[ii] = Ri
        }
        this.pos = Ui
      }
      copyBits(ii, ui) {
        let Ui = 0;
        for (; Ui < ii - 7; Ui += 8) this.writeBits(8, ui.readBits(8));
        const ei = ii - Ui;
        ei > 0 && this.writeBits(ei, ui.readBits(ei))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const ii = this.pos / 8,
          ui = this.bytes[ii] ?? 0;
        return this.pos += 8, ui
      }
      skipBits(ii) {
        this.pos += ii
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const ii = new ei(this.bytes);
        return ii.pos = this.pos, ii
      }
    }
  },
  42893: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => uu,
      d: () => Gi,
      f: () => Uu,
      g: () => Li,
      i: () => Ii,
      l: () => Ai,
      n: () => Qu,
      p: () => zi,
      q: () => Yi,
      u: () => Ci,
      w: () => Oi,
      x: () => Ki,
      y: () => Bi,
      F: () => ai,
      C: () => di,
      H: () => ki,
      K: () => Zi,
      N: () => ri,
      P: () => Fi,
      T: () => Pi,
      W: () => Di,
      Z: () => iu,
      bb: () => Du,
      db: () => Ru,
      gb: () => wi,
      jb: () => Mi,
      nb: () => Ji,
      rb: () => si,
      tb: () => yi
    });
    var ei = Ui(42885),
      Ri = Ui(42853),
      Wi = Ui(42896);
    const mi = [48e3, 44100, 32e3],
      li = [24e3, 22050, 16e3];
    var Gi, Ii, vi = Ui(42877),
      Si = Ui(42904);
    ! function(ii) {
      ii[ii.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", ii[ii.SLICE_DPA = 2] = "SLICE_DPA", ii[ii.SLICE_DPB = 3] = "SLICE_DPB", ii[ii.SLICE_DPC = 4] = "SLICE_DPC", ii[ii.IDR = 5] = "IDR", ii[ii.SEI = 6] = "SEI", ii[ii.SPS = 7] = "SPS", ii[ii.PPS = 8] = "PPS", ii[ii.AUD = 9] = "AUD", ii[ii.SPS_EXT = 13] = "SPS_EXT"
    }(Gi || (Gi = {})),
    function(ii) {
      ii[ii.RASL_N = 8] = "RASL_N", ii[ii.RASL_R = 9] = "RASL_R", ii[ii.BLA_W_LP = 16] = "BLA_W_LP", ii[ii.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", ii[ii.VPS_NUT = 32] = "VPS_NUT", ii[ii.SPS_NUT = 33] = "SPS_NUT", ii[ii.PPS_NUT = 34] = "PPS_NUT", ii[ii.AUD_NUT = 35] = "AUD_NUT", ii[ii.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", ii[ii.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Ii || (Ii = {}));
    const Pi = function*(ii) {
        let ui = 0,
          Ui = -1;
        for (; ui < ii.length - 2;) {
          const ei = ii.indexOf(0, ui);
          if (-1 === ei || ei >= ii.length - 2) break;
          ui = ei;
          let Ri = 0;
          ui + 3 < ii.length && 0 === ii[ui + 1] && 0 === ii[ui + 2] && 1 === ii[ui + 3] ? Ri = 4 : 0 === ii[ui + 1] && 1 === ii[ui + 2] && (Ri = 3), 0 !== Ri ? (-1 !== Ui && ui > Ui && (yield {
            offset: Ui,
            length: ui - Ui
          }), Ui = ui + Ri, ui = Ui) : ui++
        } - 1 !== Ui && Ui < ii.length && (yield {
          offset: Ui,
          length: ii.length - Ui
        })
      },
      Di = function*(ii, ui) {
        let Ui = 0;
        const ei = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
        for (; Ui + ui <= ii.length;) {
          let ii;
          1 === ui ? ii = ei.getUint8(Ui) : 2 === ui ? ii = ei.getUint16(Ui, !1) : 3 === ui ? ii = (0, Ri.wb)(ei, Ui, !1) : ((0, Ri.I)(4 === ui), ii = ei.getUint32(Ui, !1)), Ui += ui, yield {
            offset: Ui,
            length: ii
          }, Ui += ii
        }
      },
      Zi = ii => 31 & ii,
      Xi = ii => {
        const ui = [],
          Ui = ii.length;
        for (let ei = 0; ei < Ui; ei++) ei + 2 < Ui && 0 === ii[ei] && 0 === ii[ei + 1] && 3 === ii[ei + 2] ? (ui.push(0, 0), ei += 2) : ui.push(ii[ei]);
        return new Uint8Array(ui)
      },
      Qi = new Uint8Array([0, 0, 0, 1]),
      zi = ii => {
        const ui = ii.reduce(((ii, ui) => ii + Qi.byteLength + ui.byteLength), 0),
          Ui = new Uint8Array(ui);
        let ei = 0;
        for (const Ri of ii) Ui.set(Qi, ei), ei += Qi.byteLength, Ui.set(Ri, ei), ei += Ri.byteLength;
        return Ui
      },
      Yi = (ii, ui) => {
        const Ui = ii.reduce(((ii, Ui) => ii + ui + Ui.byteLength), 0),
          ei = new Uint8Array(Ui);
        let Wi = 0;
        for (const mi of ii) {
          const ii = new DataView(ei.buffer, ei.byteOffset, ei.byteLength);
          switch (ui) {
            case 1:
              ii.setUint8(Wi, mi.byteLength);
              break;
            case 2:
              ii.setUint16(Wi, mi.byteLength, !1);
              break;
            case 3:
              (0, Ri.cd)(ii, Wi, mi.byteLength, !1);
              break;
            case 4:
              ii.setUint32(Wi, mi.byteLength, !1)
          }
          Wi += ui, ei.set(mi, Wi), Wi += mi.byteLength
        }
        return ei
      },
      di = ii => {
        try {
          const ui = [],
            Ui = [],
            ei = [];
          for (const Ri of Pi(ii)) {
            const Wi = ii.subarray(Ri.offset, Ri.offset + Ri.length),
              mi = Zi(Wi[0]);
            mi === Gi.SPS ? ui.push(Wi) : mi === Gi.PPS ? Ui.push(Wi) : mi === Gi.SPS_EXT && ei.push(Wi)
          }
          if (0 === ui.length) return null;
          if (0 === Ui.length) return null;
          const Wi = ui[0],
            mi = Ti(Wi);
          (0, Ri.I)(null !== mi);
          const li = 100 === mi.profileIdc || 110 === mi.profileIdc || 122 === mi.profileIdc || 144 === mi.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: mi.profileIdc,
            profileCompatibility: mi.constraintFlags,
            avcLevelIndication: mi.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: ui,
            pictureParameterSets: Ui,
            chromaFormat: li ? mi.chromaFormatIdc : null,
            bitDepthLumaMinus8: li ? mi.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: li ? mi.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: li ? ei : null
          }
        } catch (ui) {
          return Wi.e._error("Error building AVC Decoder Configuration Record:", ui), null
        }
      },
      si = ii => {
        const ui = [];
        ui.push(ii.configurationVersion), ui.push(ii.avcProfileIndication), ui.push(ii.profileCompatibility), ui.push(ii.avcLevelIndication), ui.push(252 | 3 & ii.lengthSizeMinusOne), ui.push(224 | 31 & ii.sequenceParameterSets.length);
        for (const Ui of ii.sequenceParameterSets) {
          const ii = Ui.byteLength;
          ui.push(ii >> 8), ui.push(255 & ii);
          for (let ei = 0; ei < ii; ei++) ui.push(Ui[ei])
        }
        ui.push(ii.pictureParameterSets.length);
        for (const Ui of ii.pictureParameterSets) {
          const ii = Ui.byteLength;
          ui.push(ii >> 8), ui.push(255 & ii);
          for (let ei = 0; ei < ii; ei++) ui.push(Ui[ei])
        }
        if ((100 === ii.avcProfileIndication || 110 === ii.avcProfileIndication || 122 === ii.avcProfileIndication || 144 === ii.avcProfileIndication) && null !== ii.chromaFormat) {
          (0, Ri.I)(null !== ii.bitDepthLumaMinus8), (0, Ri.I)(null !== ii.bitDepthChromaMinus8), (0, Ri.I)(null !== ii.sequenceParameterSetExt), ui.push(252 | 3 & ii.chromaFormat), ui.push(248 | 7 & ii.bitDepthLumaMinus8), ui.push(248 | 7 & ii.bitDepthChromaMinus8), ui.push(ii.sequenceParameterSetExt.length);
          for (const Ui of ii.sequenceParameterSetExt) {
            const ii = Ui.byteLength;
            ui.push(ii >> 8), ui.push(255 & ii);
            for (let ei = 0; ei < ii; ei++) ui.push(Ui[ei])
          }
        }
        return new Uint8Array(ui)
      },
      Oi = ii => {
        try {
          const ui = (0, Ri.nd)(ii);
          let Ui = 0;
          const ei = ui.getUint8(Ui++),
            Wi = ui.getUint8(Ui++),
            mi = ui.getUint8(Ui++),
            li = ui.getUint8(Ui++),
            Gi = 3 & ui.getUint8(Ui++),
            Ii = 31 & ui.getUint8(Ui++),
            vi = [];
          for (let Ri = 0; Ri < Ii; Ri++) {
            const ei = ui.getUint16(Ui, !1);
            Ui += 2, vi.push(ii.subarray(Ui, Ui + ei)), Ui += ei
          }
          const Si = ui.getUint8(Ui++),
            Pi = [];
          for (let Ri = 0; Ri < Si; Ri++) {
            const ei = ui.getUint16(Ui, !1);
            Ui += 2, Pi.push(ii.subarray(Ui, Ui + ei)), Ui += ei
          }
          const Di = {
            configurationVersion: ei,
            avcProfileIndication: Wi,
            profileCompatibility: mi,
            avcLevelIndication: li,
            lengthSizeMinusOne: Gi,
            sequenceParameterSets: vi,
            pictureParameterSets: Pi,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Wi || 110 === Wi || 122 === Wi || 144 === Wi) && Ui + 4 <= ii.length) {
            const ei = 3 & ui.getUint8(Ui++),
              Ri = 7 & ui.getUint8(Ui++),
              Wi = 7 & ui.getUint8(Ui++),
              mi = ui.getUint8(Ui++);
            Di.chromaFormat = ei, Di.bitDepthLumaMinus8 = Ri, Di.bitDepthChromaMinus8 = Wi;
            const li = [];
            for (let Gi = 0; Gi < mi; Gi++) {
              const ei = ui.getUint16(Ui, !1);
              Ui += 2, li.push(ii.subarray(Ui, Ui + ei)), Ui += ei
            }
            Di.sequenceParameterSetExt = li
          }
          return Di
        } catch (ui) {
          return Wi.e._error("Error deserializing AVC Decoder Configuration Record:", ui), null
        }
      },
      ti = {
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
      Ti = ii => {
        try {
          const ui = Xi(ii),
            Ui = new vi.d(ui);
          Ui.skipBits(1), Ui.skipBits(2);
          if (7 !== Ui.readBits(5)) return null;
          const Wi = Ui.readAlignedByte(),
            mi = Ui.readAlignedByte(),
            li = Ui.readAlignedByte();
          (0, Ri.Hc)(Ui);
          let Gi = 1,
            Ii = 0,
            Si = 0,
            Pi = 0;
          if (100 === Wi || 110 === Wi || 122 === Wi || 244 === Wi || 44 === Wi || 83 === Wi || 86 === Wi || 118 === Wi || 128 === Wi) {
            Gi = (0, Ri.Hc)(Ui), 3 === Gi && (Pi = Ui.readBits(1)), Ii = (0, Ri.Hc)(Ui), Si = (0, Ri.Hc)(Ui), Ui.skipBits(1);
            if (Ui.readBits(1))
              for (let ii = 0; ii < (3 !== Gi ? 8 : 12); ii++) {
                if (Ui.readBits(1)) {
                  const ui = ii < 6 ? 16 : 64;
                  let ei = 8,
                    Wi = 8;
                  for (let ii = 0; ii < ui; ii++) {
                    if (0 !== Wi) {
                      Wi = (ei + (0, Ri.Ic)(Ui) + 256) % 256
                    }
                    ei = 0 === Wi ? ei : Wi
                  }
                }
              }
          }(0, Ri.Hc)(Ui);
          const Di = (0, Ri.Hc)(Ui);
          if (0 === Di)(0, Ri.Hc)(Ui);
          else if (1 === Di) {
            Ui.skipBits(1), (0, Ri.Ic)(Ui), (0, Ri.Ic)(Ui);
            const ii = (0, Ri.Hc)(Ui);
            for (let ui = 0; ui < ii; ui++)(0, Ri.Ic)(Ui)
          }(0, Ri.Hc)(Ui), Ui.skipBits(1);
          const Zi = (0, Ri.Hc)(Ui),
            Qi = (0, Ri.Hc)(Ui),
            zi = 16 * (Zi + 1),
            Yi = 16 * (Qi + 1);
          let di = zi,
            si = Yi;
          const Oi = Ui.readBits(1);
          Oi || Ui.skipBits(1), Ui.skipBits(1);
          if (Ui.readBits(1)) {
            const ii = (0, Ri.Hc)(Ui),
              ui = (0, Ri.Hc)(Ui),
              ei = (0, Ri.Hc)(Ui),
              Wi = (0, Ri.Hc)(Ui);
            let mi, li;
            if (0 === (0 === Pi ? Gi : 0)) mi = 1, li = 2 - Oi;
            else {
              mi = 3 === Gi ? 1 : 2, li = (1 === Gi ? 2 : 1) * (2 - Oi)
            }
            di -= mi * (ii + ui), si -= li * (ei + Wi)
          }
          let Ti = 2,
            gi = 2,
            ri = 2,
            ki = 0,
            ji = {
              num: 1,
              den: 1
            },
            ni = null,
            Vi = null,
            Hi = null,
            Ei = null;
          const fi = Ui.pos;
          if (Ui.readBits(1)) {
            if (Ui.readBits(1)) {
              const ii = Ui.readBits(8);
              if (255 === ii) ji = {
                num: Ui.readBits(16),
                den: Ui.readBits(16)
              };
              else {
                const ui = ti[ii];
                ui && (ji = ui)
              }
            }
            Ui.readBits(1) && Ui.skipBits(1);
            if (Ui.readBits(1)) {
              Ui.skipBits(3), ki = Ui.readBits(1);
              Ui.readBits(1) && (Ti = Ui.readBits(8), gi = Ui.readBits(8), ri = Ui.readBits(8))
            }
            Ui.readBits(1) && ((0, Ri.Hc)(Ui), (0, Ri.Hc)(Ui));
            Ui.readBits(1) && (Ui.skipBits(32), Ui.skipBits(32), Ui.skipBits(1));
            const ii = Ui.readBits(1);
            ii && qi(Ui);
            const ui = Ui.readBits(1);
            ui && qi(Ui), (ii || ui) && Ui.skipBits(1), Ui.skipBits(1), Hi = Ui.pos, Ei = Ui.readBits(1), Ei && (Ui.skipBits(1), (0, Ri.Hc)(Ui), (0, Ri.Hc)(Ui), (0, Ri.Hc)(Ui), (0, Ri.Hc)(Ui), ni = (0, Ri.Hc)(Ui), Vi = (0, Ri.Hc)(Ui))
          }
          if (null === ni) {
            (0, Ri.I)(null === Vi);
            if (44 !== Wi && 86 !== Wi && 100 !== Wi && 110 !== Wi && 122 !== Wi && 244 !== Wi || !(16 & mi)) {
              const ii = Zi + 1,
                ui = (2 - Oi) * (Qi + 1),
                Ui = ei.d.find((ii => ii.level >= li)) ?? (0, Ri.nc)(ei.d),
                Wi = Math.min(Math.floor(Ui.maxDpbMbs / (ii * ui)), 16);
              ni = Wi, Vi = Wi
            } else ni = 0, Vi = 0
          }
          return (0, Ri.I)(null !== Vi), {
            emulationUnpreventedBytes: ui,
            profileIdc: Wi,
            constraintFlags: mi,
            levelIdc: li,
            frameMbsOnlyFlag: Oi,
            chromaFormatIdc: Gi,
            bitDepthLumaMinus8: Ii,
            bitDepthChromaMinus8: Si,
            codedWidth: zi,
            codedHeight: Yi,
            displayWidth: di,
            displayHeight: si,
            pixelAspectRatio: ji,
            colourPrimaries: Ti,
            matrixCoefficients: ri,
            transferCharacteristics: gi,
            fullRangeFlag: ki,
            numReorderFrames: ni,
            maxDecFrameBuffering: Vi,
            vuiParametersFlagBitOffset: fi,
            bitstreamRestrictionFlagBitOffset: Hi,
            bitstreamRestrictionFlag: Ei
          }
        } catch (ui) {
          return Wi.e._error("Error parsing AVC SPS:", ui), null
        }
      },
      qi = ii => {
        const ui = (0, Ri.Hc)(ii);
        ii.skipBits(4), ii.skipBits(4);
        for (let Ui = 0; Ui <= ui; Ui++)(0, Ri.Hc)(ii), (0, Ri.Hc)(ii), ii.skipBits(1);
        ii.skipBits(5), ii.skipBits(5), ii.skipBits(5), ii.skipBits(5)
      },
      gi = (ii, ui) => {
        if (ui.description) {
          const Ui = 3 & (0, Ri.od)(ui.description)[21];
          return Di(ii, Ui + 1)
        }
        return Pi(ii)
      },
      ri = ii => ii >> 1 & 63,
      ki = ii => {
        try {
          const ui = [],
            Ui = [],
            ei = [],
            mi = [];
          for (const Ri of Pi(ii)) {
            const Wi = ii.subarray(Ri.offset, Ri.offset + Ri.length),
              li = ri(Wi[0]);
            li === Ii.VPS_NUT ? ui.push(Wi) : li === Ii.SPS_NUT ? Ui.push(Wi) : li === Ii.PPS_NUT ? ei.push(Wi) : li !== Ii.PREFIX_SEI_NUT && li !== Ii.SUFFIX_SEI_NUT || mi.push(Wi)
          }
          if (0 === Ui.length || 0 === ei.length) return null;
          const li = (ii => {
            try {
              const ui = new vi.d(Xi(ii));
              ui.skipBits(16), ui.readBits(4);
              const Ui = ui.readBits(3),
                ei = ui.readBits(1),
                {
                  general_profile_space: Wi,
                  general_tier_flag: mi,
                  general_profile_idc: li,
                  general_profile_compatibility_flags: Gi,
                  general_constraint_indicator_flags: Ii,
                  general_level_idc: Si
                } = ji(ui, Ui);
              (0, Ri.Hc)(ui);
              const Pi = (0, Ri.Hc)(ui);
              let Di = 0;
              3 === Pi && (Di = ui.readBits(1));
              const Zi = (0, Ri.Hc)(ui),
                Qi = (0, Ri.Hc)(ui);
              let zi = Zi,
                Yi = Qi;
              if (ui.readBits(1)) {
                const ii = (0, Ri.Hc)(ui),
                  Ui = (0, Ri.Hc)(ui),
                  ei = (0, Ri.Hc)(ui),
                  Wi = (0, Ri.Hc)(ui);
                let mi = 1,
                  li = 1;
                const Gi = 0 === Di ? Pi : 0;
                1 === Gi ? (mi = 2, li = 2) : 2 === Gi && (mi = 2, li = 1), zi -= (ii + Ui) * mi, Yi -= (ei + Wi) * li
              }
              const di = (0, Ri.Hc)(ui),
                si = (0, Ri.Hc)(ui);
              (0, Ri.Hc)(ui);
              const Oi = ui.readBits(1);
              let ti = 0;
              for (let ii = Oi ? 0 : Ui; ii <= Ui; ii++)(0, Ri.Hc)(ui), ti = (0, Ri.Hc)(ui), (0, Ri.Hc)(ui);
              (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), ui.readBits(1) && ui.readBits(1) && ni(ui), ui.skipBits(1), ui.skipBits(1), ui.readBits(1) && (ui.skipBits(4), ui.skipBits(4), (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), ui.skipBits(1));
              const Ti = (0, Ri.Hc)(ui);
              if (Vi(ui, Ti), ui.readBits(1)) {
                const ii = (0, Ri.Hc)(ui);
                for (let Ui = 0; Ui < ii; Ui++)(0, Ri.Hc)(ui), ui.skipBits(1)
              }
              ui.skipBits(1), ui.skipBits(1);
              let qi = 2,
                gi = 2,
                ri = 2,
                ki = 0,
                Hi = 0,
                fi = {
                  num: 1,
                  den: 1
                };
              if (ui.readBits(1)) {
                const ii = Ei(ui, Ui);
                fi = ii.pixelAspectRatio, qi = ii.colourPrimaries, gi = ii.transferCharacteristics, ri = ii.matrixCoefficients, ki = ii.fullRangeFlag, Hi = ii.minSpatialSegmentationIdc
              }
              return {
                displayWidth: zi,
                displayHeight: Yi,
                pixelAspectRatio: fi,
                colourPrimaries: qi,
                transferCharacteristics: gi,
                matrixCoefficients: ri,
                fullRangeFlag: ki,
                maxDecFrameBuffering: ti + 1,
                spsMaxSubLayersMinus1: Ui,
                spsTemporalIdNestingFlag: ei,
                generalProfileSpace: Wi,
                generalTierFlag: mi,
                generalProfileIdc: li,
                generalProfileCompatibilityFlags: Gi,
                generalConstraintIndicatorFlags: Ii,
                generalLevelIdc: Si,
                chromaFormatIdc: Pi,
                bitDepthLumaMinus8: di,
                bitDepthChromaMinus8: si,
                minSpatialSegmentationIdc: Hi
              }
            } catch (ui) {
              return Wi.e._error("Error parsing HEVC SPS:", ui), null
            }
          })(Ui[0]);
          if (!li) return null;
          let Gi = 0;
          if (ei.length > 0) {
            const ii = ei[0],
              ui = new vi.d(Xi(ii));
            ui.skipBits(16), (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), ui.skipBits(1), ui.skipBits(1), ui.skipBits(3), ui.skipBits(1), ui.skipBits(1), (0, Ri.Hc)(ui), (0, Ri.Hc)(ui), (0, Ri.Ic)(ui), ui.skipBits(1), ui.skipBits(1), ui.readBits(1) && (0, Ri.Hc)(ui), (0, Ri.Ic)(ui), (0, Ri.Ic)(ui), ui.skipBits(1), ui.skipBits(1), ui.skipBits(1), ui.skipBits(1);
            const Ui = ui.readBits(1),
              Wi = ui.readBits(1);
            Gi = Ui || Wi ? Ui && !Wi ? 2 : !Ui && Wi ? 3 : 0 : 0
          }
          const Si = [...ui.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ii.VPS_NUT,
            nalUnits: ui
          }] : [], ...Ui.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ii.SPS_NUT,
            nalUnits: Ui
          }] : [], ...ei.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ii.PPS_NUT,
            nalUnits: ei
          }] : [], ...mi.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ri(mi[0][0]),
            nalUnits: mi
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: li.generalProfileSpace,
            generalTierFlag: li.generalTierFlag,
            generalProfileIdc: li.generalProfileIdc,
            generalProfileCompatibilityFlags: li.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: li.generalConstraintIndicatorFlags,
            generalLevelIdc: li.generalLevelIdc,
            minSpatialSegmentationIdc: li.minSpatialSegmentationIdc,
            parallelismType: Gi,
            chromaFormatIdc: li.chromaFormatIdc,
            bitDepthLumaMinus8: li.bitDepthLumaMinus8,
            bitDepthChromaMinus8: li.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: li.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: li.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: Si
          }
        } catch (ui) {
          return Wi.e._error("Error building HEVC Decoder Configuration Record:", ui), null
        }
      },
      ji = (ii, ui) => {
        const Ui = ii.readBits(2),
          ei = ii.readBits(1),
          Ri = ii.readBits(5);
        let Wi = 0;
        for (let vi = 0; vi < 32; vi++) Wi = Wi << 1 | ii.readBits(1);
        const mi = new Uint8Array(6);
        for (let vi = 0; vi < 6; vi++) mi[vi] = ii.readBits(8);
        const li = ii.readBits(8),
          Gi = [],
          Ii = [];
        for (let vi = 0; vi < ui; vi++) Gi.push(ii.readBits(1)), Ii.push(ii.readBits(1));
        if (ui > 0)
          for (let vi = ui; vi < 8; vi++) ii.skipBits(2);
        for (let vi = 0; vi < ui; vi++) Gi[vi] && ii.skipBits(88), Ii[vi] && ii.skipBits(8);
        return {
          general_profile_space: Ui,
          general_tier_flag: ei,
          general_profile_idc: Ri,
          general_profile_compatibility_flags: Wi,
          general_constraint_indicator_flags: mi,
          general_level_idc: li
        }
      },
      ni = ii => {
        for (let ui = 0; ui < 4; ui++)
          for (let Ui = 0; Ui < (3 === ui ? 2 : 6); Ui++) {
            if (ii.readBits(1)) {
              const Ui = Math.min(64, 1 << 4 + (ui << 1));
              ui > 1 && (0, Ri.Ic)(ii);
              for (let ui = 0; ui < Ui; ui++)(0, Ri.Ic)(ii)
            } else(0, Ri.Hc)(ii)
          }
      },
      Vi = (ii, ui) => {
        const Ui = [];
        for (let ei = 0; ei < ui; ei++) Ui[ei] = Hi(ii, ei, ui, Ui)
      },
      Hi = (ii, ui, Ui, ei) => {
        let Wi = 0,
          mi = 0,
          li = 0;
        if (0 !== ui && (mi = ii.readBits(1)), mi) {
          if (ui === Ui) {
            li = ui - ((0, Ri.Hc)(ii) + 1)
          } else li = ui - 1;
          ii.readBits(1), (0, Ri.Hc)(ii);
          const mi = ei[li] ?? 0;
          for (let ui = 0; ui <= mi; ui++) {
            ii.readBits(1) || ii.readBits(1)
          }
          Wi = ei[li]
        } else {
          const ui = (0, Ri.Hc)(ii),
            Ui = (0, Ri.Hc)(ii);
          for (let ei = 0; ei < ui; ei++)(0, Ri.Hc)(ii), ii.readBits(1);
          for (let ei = 0; ei < Ui; ei++)(0, Ri.Hc)(ii), ii.readBits(1);
          Wi = ui + Ui
        }
        return Wi
      },
      Ei = (ii, ui) => {
        let Ui = 2,
          ei = 2,
          Wi = 2,
          mi = 0,
          li = 0,
          Gi = {
            num: 1,
            den: 1
          };
        if (ii.readBits(1)) {
          const ui = ii.readBits(8);
          if (255 === ui) Gi = {
            num: ii.readBits(16),
            den: ii.readBits(16)
          };
          else {
            const ii = ti[ui];
            ii && (Gi = ii)
          }
        }
        return ii.readBits(1) && ii.readBits(1), ii.readBits(1) && (ii.readBits(3), mi = ii.readBits(1), ii.readBits(1) && (Ui = ii.readBits(8), ei = ii.readBits(8), Wi = ii.readBits(8))), ii.readBits(1) && ((0, Ri.Hc)(ii), (0, Ri.Hc)(ii)), ii.readBits(1), ii.readBits(1), ii.readBits(1), ii.readBits(1) && ((0, Ri.Hc)(ii), (0, Ri.Hc)(ii), (0, Ri.Hc)(ii), (0, Ri.Hc)(ii)), ii.readBits(1) && (ii.readBits(32), ii.readBits(32), ii.readBits(1) && (0, Ri.Hc)(ii), ii.readBits(1) && fi(ii, !0, ui)), ii.readBits(1) && (ii.readBits(1), ii.readBits(1), ii.readBits(1), li = (0, Ri.Hc)(ii), (0, Ri.Hc)(ii), (0, Ri.Hc)(ii), (0, Ri.Hc)(ii), (0, Ri.Hc)(ii)), {
          pixelAspectRatio: Gi,
          colourPrimaries: Ui,
          transferCharacteristics: ei,
          matrixCoefficients: Wi,
          fullRangeFlag: mi,
          minSpatialSegmentationIdc: li
        }
      },
      fi = (ii, ui, Ui) => {
        let ei = !1,
          Wi = !1,
          mi = !1;
        ui && (ei = 1 === ii.readBits(1), Wi = 1 === ii.readBits(1), (ei || Wi) && (mi = 1 === ii.readBits(1), mi && (ii.readBits(8), ii.readBits(5), ii.readBits(1), ii.readBits(5)), ii.readBits(4), ii.readBits(4), mi && ii.readBits(4), ii.readBits(5), ii.readBits(5), ii.readBits(5)));
        for (let li = 0; li <= Ui; li++) {
          let ui = !0;
          1 === ii.readBits(1) || (ui = 1 === ii.readBits(1));
          let Ui = !1;
          ui ? (0, Ri.Hc)(ii) : Ui = 1 === ii.readBits(1);
          let li = 1;
          if (!Ui) {
            li = (0, Ri.Hc)(ii) + 1
          }
          ei && Ni(ii, li, mi), Wi && Ni(ii, li, mi)
        }
      },
      Ni = (ii, ui, Ui) => {
        for (let ei = 0; ei < ui; ei++)(0, Ri.Hc)(ii), (0, Ri.Hc)(ii), Ui && ((0, Ri.Hc)(ii), (0, Ri.Hc)(ii)), ii.readBits(1)
      },
      yi = ii => {
        const ui = [];
        ui.push(ii.configurationVersion), ui.push((3 & ii.generalProfileSpace) << 6 | (1 & ii.generalTierFlag) << 5 | 31 & ii.generalProfileIdc), ui.push(ii.generalProfileCompatibilityFlags >>> 24 & 255), ui.push(ii.generalProfileCompatibilityFlags >>> 16 & 255), ui.push(ii.generalProfileCompatibilityFlags >>> 8 & 255), ui.push(255 & ii.generalProfileCompatibilityFlags), ui.push(...ii.generalConstraintIndicatorFlags), ui.push(255 & ii.generalLevelIdc), ui.push(240 | ii.minSpatialSegmentationIdc >> 8 & 15), ui.push(255 & ii.minSpatialSegmentationIdc), ui.push(252 | 3 & ii.parallelismType), ui.push(252 | 3 & ii.chromaFormatIdc), ui.push(248 | 7 & ii.bitDepthLumaMinus8), ui.push(248 | 7 & ii.bitDepthChromaMinus8), ui.push(ii.avgFrameRate >> 8 & 255), ui.push(255 & ii.avgFrameRate), ui.push((3 & ii.constantFrameRate) << 6 | (7 & ii.numTemporalLayers) << 3 | (1 & ii.temporalIdNested) << 2 | 3 & ii.lengthSizeMinusOne), ui.push(255 & ii.arrays.length);
        for (const Ui of ii.arrays) {
          ui.push((1 & Ui.arrayCompleteness) << 7 | 63 & Ui.nalUnitType), ui.push(Ui.nalUnits.length >> 8 & 255), ui.push(255 & Ui.nalUnits.length);
          for (const ii of Ui.nalUnits) {
            ui.push(ii.length >> 8 & 255), ui.push(255 & ii.length);
            for (let Ui = 0; Ui < ii.length; Ui++) ui.push(ii[Ui])
          }
        }
        return new Uint8Array(ui)
      },
      Ki = ii => {
        try {
          const ui = (0, Ri.nd)(ii);
          let Ui = 0;
          const ei = ui.getUint8(Ui++),
            Wi = ui.getUint8(Ui++),
            mi = Wi >> 6 & 3,
            li = Wi >> 5 & 1,
            Gi = 31 & Wi,
            Ii = ui.getUint32(Ui, !1);
          Ui += 4;
          const vi = ii.subarray(Ui, Ui + 6);
          Ui += 6;
          const Si = ui.getUint8(Ui++),
            Pi = (15 & ui.getUint8(Ui++)) << 8 | ui.getUint8(Ui++),
            Di = 3 & ui.getUint8(Ui++),
            Zi = 3 & ui.getUint8(Ui++),
            Xi = 7 & ui.getUint8(Ui++),
            Qi = 7 & ui.getUint8(Ui++),
            zi = ui.getUint16(Ui, !1);
          Ui += 2;
          const Yi = ui.getUint8(Ui++),
            di = Yi >> 6 & 3,
            si = Yi >> 3 & 7,
            Oi = Yi >> 2 & 1,
            ti = 3 & Yi,
            Ti = ui.getUint8(Ui++),
            qi = [];
          for (let Ri = 0; Ri < Ti; Ri++) {
            const ei = ui.getUint8(Ui++),
              Ri = ei >> 7 & 1,
              Wi = 63 & ei,
              mi = ui.getUint16(Ui, !1);
            Ui += 2;
            const li = [];
            for (let Gi = 0; Gi < mi; Gi++) {
              const ei = ui.getUint16(Ui, !1);
              Ui += 2, li.push(ii.subarray(Ui, Ui + ei)), Ui += ei
            }
            qi.push({
              arrayCompleteness: Ri,
              nalUnitType: Wi,
              nalUnits: li
            })
          }
          return {
            configurationVersion: ei,
            generalProfileSpace: mi,
            generalTierFlag: li,
            generalProfileIdc: Gi,
            generalProfileCompatibilityFlags: Ii,
            generalConstraintIndicatorFlags: vi,
            generalLevelIdc: Si,
            minSpatialSegmentationIdc: Pi,
            parallelismType: Di,
            chromaFormatIdc: Zi,
            bitDepthLumaMinus8: Xi,
            bitDepthChromaMinus8: Qi,
            avgFrameRate: zi,
            constantFrameRate: di,
            numTemporalLayers: si,
            temporalIdNested: Oi,
            lengthSizeMinusOne: ti,
            arrays: qi
          }
        } catch (ui) {
          return Wi.e._error("Error deserializing HEVC Decoder Configuration Record:", ui), null
        }
      };
    var ci;
    ! function(ii) {
      ii[ii.audAllowed = 0] = "audAllowed", ii[ii.beforeFirstVcl = 1] = "beforeFirstVcl", ii[ii.afterFirstVcl = 2] = "afterFirstVcl", ii[ii.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", ii[ii.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(ci || (ci = {}));
    const oi = {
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
      Fi = ii => {
        const ui = new vi.d(ii);
        if (2 !== ui.readBits(2)) return null;
        const Ui = ui.readBits(1),
          Wi = (ui.readBits(1) << 1) + Ui;
        3 === Wi && ui.skipBits(1);
        if (1 === ui.readBits(1)) return null;
        if (0 !== ui.readBits(1)) return null;
        ui.skipBits(2);
        if (4817730 !== ui.readBits(24)) return null;
        let mi = 8;
        if (Wi >= 2) {
          mi = ui.readBits(1) ? 12 : 10
        }
        const li = ui.readBits(3);
        let Gi = 0,
          Ii = 0;
        if (7 !== li) {
          if (Ii = ui.readBits(1), 1 === Wi || 3 === Wi) {
            const ii = ui.readBits(1),
              Ui = ui.readBits(1);
            Gi = ii || Ui ? ii && !Ui ? 2 : 1 : 3, ui.skipBits(1)
          } else Gi = 1
        } else Gi = 3, Ii = 1;
        const Si = (ui.readBits(16) + 1) * (ui.readBits(16) + 1);
        let Pi = (0, Ri.nc)(ei.t).level;
        for (const Ri of ei.t)
          if (Si <= Ri.maxPictureSize) {
            Pi = Ri.level;
            break
          } const Di = oi[li];
        return {
          profile: Wi,
          level: Pi,
          bitDepth: mi,
          chromaSubsampling: Gi,
          videoFullRangeFlag: Ii,
          colourPrimaries: Di?.colourPrimaries ?? 2,
          transferCharacteristics: Di?.transferCharacteristics ?? 2,
          matrixCoefficients: Di?.matrixCoefficients ?? 2
        }
      },
      xi = function*(ii) {
        const ui = new vi.d(ii),
          Ui = () => {
            let ii = 0;
            for (let Ui = 0; Ui < 8; Ui++) {
              const ei = ui.readAlignedByte();
              if (ii += (127 & ei) * 2 ** (7 * Ui), !(128 & ei)) break;
              if (7 === Ui && 128 & ei) return null
            }
            return ii > 2 ** 32 - 1 ? null : ii
          };
        for (; ui.getBitsLeft() >= 8;) {
          ui.skipBits(1);
          const ei = ui.readBits(4),
            Wi = ui.readBits(1),
            mi = ui.readBits(1);
          let li;
          if (ui.skipBits(1), Wi && ui.skipBits(8), mi) {
            const ii = Ui();
            if (null === ii) return;
            li = ii
          } else li = Math.floor(ui.getBitsLeft() / 8);
          (0, Ri.I)(ui.pos % 8 === 0), yield {
            type: ei,
            data: ii.subarray(ui.pos / 8, ui.pos / 8 + li)
          }, ui.skipBits(8 * li)
        }
      },
      ai = ii => {
        for (const {
            type: ui,
            data: Ui
          }
          of xi(ii)) {
          if (1 !== ui) continue;
          const ii = new vi.d(Ui),
            ei = ii.readBits(3),
            Ri = (ii.readBits(1), ii.readBits(1));
          let Wi = 0,
            mi = 0,
            li = 0;
          if (Ri) Wi = ii.readBits(5);
          else {
            let ui = 0;
            if (ii.readBits(1)) {
              ii.skipBits(32), ii.skipBits(32);
              if (ii.readBits(1)) {
                let ui = 0;
                for (; ui < 32 && !ii.readBits(1);) ui++;
                ui < 32 && ii.skipBits(ui)
              }
              ui = ii.readBits(1), ui && (li = ii.readBits(5), ii.skipBits(32), ii.skipBits(5), ii.skipBits(5))
            }
            const Ui = ii.readBits(1),
              ei = ii.readBits(5);
            for (let Ri = 0; Ri <= ei; Ri++) {
              ii.skipBits(12);
              const ei = ii.readBits(5);
              if (0 === Ri && (Wi = ei), ei > 7) {
                const ui = ii.readBits(1);
                0 === Ri && (mi = ui)
              }
              if (ui) {
                if (ii.readBits(1)) {
                  const ui = li + 1;
                  ii.skipBits(ui), ii.skipBits(ui), ii.skipBits(1)
                }
              }
              if (Ui) {
                ii.readBits(1) && ii.skipBits(4)
              }
            }
          }
          const Gi = ii.readBits(4),
            Ii = ii.readBits(4),
            Si = Gi + 1;
          ii.skipBits(Si);
          const Pi = Ii + 1;
          ii.skipBits(Pi);
          let Di = 0;
          if (Di = Ri ? 0 : ii.readBits(1), Di && (ii.skipBits(4), ii.skipBits(3)), ii.skipBits(1), ii.skipBits(1), ii.skipBits(1), !Ri) {
            ii.skipBits(1), ii.skipBits(1), ii.skipBits(1), ii.skipBits(1);
            const ui = ii.readBits(1);
            ui && (ii.skipBits(1), ii.skipBits(1));
            let Ui = 0;
            if (Ui = ii.readBits(1) ? 2 : ii.readBits(1), Ui > 0) {
              ii.readBits(1) || ii.skipBits(1)
            }
            ui && ii.skipBits(3)
          }
          ii.skipBits(1), ii.skipBits(1), ii.skipBits(1);
          const Zi = ii.readBits(1);
          let Xi = 8;
          if (2 === ei && Zi) {
            Xi = ii.readBits(1) ? 12 : 10
          } else ei <= 2 && (Xi = Zi ? 10 : 8);
          let Qi = 0;
          1 !== ei && (Qi = ii.readBits(1));
          let zi = 2,
            Yi = 2,
            di = 2;
          ii.readBits(1) && (zi = ii.readBits(8), Yi = ii.readBits(8), di = ii.readBits(8));
          let si = 0,
            Oi = 1,
            ti = 1,
            Ti = 0;
          return Qi ? si = ii.readBits(1) : 1 === zi && 13 === Yi && 0 === di ? (si = 1, Oi = 0, ti = 0) : (si = ii.readBits(1), 0 === ei ? (Oi = 1, ti = 1) : 1 === ei ? (Oi = 0, ti = 0) : 12 === Xi ? (Oi = ii.readBits(1), ti = Oi ? ii.readBits(1) : 0) : (Oi = 1, ti = 0), Oi && ti && (Ti = ii.readBits(2))), {
            profile: ei,
            level: Wi,
            tier: mi,
            bitDepth: Xi,
            monochrome: Qi,
            chromaSubsamplingX: Oi,
            chromaSubsamplingY: ti,
            chromaSamplePosition: Ti,
            videoFullRangeFlag: si,
            colourPrimaries: zi,
            transferCharacteristics: Yi,
            matrixCoefficients: di
          }
        }
        return null
      },
      Ai = ii => 2 !== ii.colourPrimaries || 2 !== ii.transferCharacteristics || 2 !== ii.matrixCoefficients,
      Mi = ii => {
        const ui = (0, Ri.nd)(ii),
          Ui = ui.getUint8(9),
          ei = ui.getUint16(10, !0),
          Wi = ui.getUint32(12, !0),
          mi = ui.getInt16(16, !0),
          li = ui.getUint8(18);
        let Gi = null;
        return li && (Gi = ii.subarray(19, 21 + Ui)), {
          outputChannelCount: Ui,
          preSkip: ei,
          inputSampleRate: Wi,
          outputGain: mi,
          channelMappingFamily: li,
          channelMappingTable: Gi
        }
      },
      bi = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Ji = ii => {
        const ui = ii[0] >> 3,
          Ui = 3 & ii[0];
        let ei;
        return ei = 0 === Ui ? 1 : 1 === Ui || 2 === Ui ? 2 : 63 & ii[1], {
          durationInSamples: bi[ui] * ei
        }
      },
      wi = ii => {
        if (ii.length < 7) throw new Error("Setup header is too short.");
        if (5 !== ii[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...ii.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const ui = ii.length,
          Ui = new Uint8Array(ui);
        for (let vi = 0; vi < ui; vi++) Ui[vi] = ii[ui - 1 - vi];
        const ei = new vi.d(Ui);
        let Ri = 0;
        for (; ei.getBitsLeft() > 97;)
          if (1 === ei.readBits(1)) {
            Ri = ei.pos;
            break
          } if (0 === Ri) throw new Error("Invalid Setup header: framing bit not found.");
        let Wi = 0,
          mi = !1,
          li = 0;
        for (; ei.getBitsLeft() >= 97;) {
          const ii = ei.pos,
            ui = ei.readBits(8),
            Ui = ei.readBits(16),
            Ri = ei.readBits(16);
          if (ui > 63 || 0 !== Ui || 0 !== Ri) {
            ei.pos = ii;
            break
          }
          if (ei.skipBits(1), Wi++, Wi > 64) break;
          ei.clone().readBits(6) + 1 === Wi && (mi = !0, li = Wi)
        }
        if (!mi) throw new Error("Invalid Setup header: mode header not found.");
        if (li > 63) throw new Error(`Unsupported mode count: ${li}.`);
        const Gi = li;
        ei.pos = 0, ei.skipBits(Ri);
        const Ii = Array(Gi).fill(0);
        for (let vi = Gi - 1; vi >= 0; vi--) ei.skipBits(40), Ii[vi] = ei.readBits(1);
        return {
          modeBlockflags: Ii
        }
      },
      Bi = (ii, ui, Ui) => {
        switch (ii) {
          case "avc":
            for (const ii of ((ii, ui) => {
                if (ui.description) {
                  const Ui = 3 & (0, Ri.od)(ui.description)[4];
                  return Di(ii, Ui + 1)
                }
                return Pi(ii)
              })(Ui, ui)) {
              const ui = Ui[ii.offset],
                ei = Zi(ui);
              if (ei >= Gi.NON_IDR_SLICE && ei <= Gi.SLICE_DPC) return "delta";
              if (ei === Gi.IDR) return "key";
              if (ei === Gi.SEI && !(0, Ri.Ib)()) {
                const ui = Ui.subarray(ii.offset, ii.offset + ii.length),
                  ei = Xi(ui);
                let Wi = 1;
                do {
                  let ii = 0;
                  for (;;) {
                    const ui = ei[Wi++];
                    if (void 0 === ui) break;
                    if (ii += ui, ui < 255) break
                  }
                  let ui = 0;
                  for (;;) {
                    const ii = ei[Wi++];
                    if (void 0 === ii) break;
                    if (ui += ii, ii < 255) break
                  }
                  if (ii === 6) {
                    const ii = new vi.d(ei);
                    ii.pos = 8 * Wi;
                    const ui = (0, Ri.Hc)(ii),
                      Ui = ii.readBits(1);
                    if (0 === ui && 1 === Ui) return "key"
                  }
                  Wi += ui
                } while (Wi < ei.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const ii of gi(Ui, ui)) {
              const ui = ri(Ui[ii.offset]);
              if (ui < Ii.BLA_W_LP) return "delta";
              if (ui <= Ii.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Ui[0]) ? "key" : "delta";
          case "vp9": {
            const ii = new vi.d(Ui);
            if (2 !== ii.readBits(2)) return null;
            const ui = ii.readBits(1);
            3 === (ii.readBits(1) << 1) + ui && ii.skipBits(1);
            if (ii.readBits(1)) return null;
            return 0 === ii.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let ii = !1;
            for (const {
                type: ui,
                data: ei
              }
              of xi(Ui))
              if (1 === ui) {
                const ui = new vi.d(ei);
                ui.skipBits(4), ii = !!ui.readBits(1)
              } else if (3 === ui || 6 === ui || 7 === ui) {
              if (ii) return "key";
              const ui = new vi.d(ei);
              if (ui.readBits(1)) return null;
              return 0 === ui.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Ri.F)(ii), (0, Ri.I)(!1)
        }
      };
    var Li;
    ! function(ii) {
      ii[ii.STREAMINFO = 0] = "STREAMINFO", ii[ii.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", ii[ii.PICTURE = 6] = "PICTURE"
    }(Li || (Li = {}));
    const Ci = (ii, ui, Ui) => {
        const ei = [ii],
          Wi = Ri.id.encode(Si.c);
        let mi = new Uint8Array(4 + Wi.length),
          li = new DataView(mi.buffer);
        li.setUint32(0, Wi.length, !0), mi.set(Wi, 4), ei.push(mi);
        const Gi = [],
          Ii = (ii, ui) => {
            const Ui = `${ii}=${ui}`,
              Wi = Ri.id.encode(Ui);
            mi = new Uint8Array(4 + Wi.length), li = new DataView(mi.buffer), li.setUint32(0, Wi.length, !0), mi.set(Wi, 4), ei.push(mi), Gi.push(ii)
          };
        for (const {
            key: Si,
            value: Xi
          }
          of(0, Ri.jc)(ui)) switch (Si) {
          case "title":
            Ii("TITLE", Xi);
            break;
          case "description":
            Ii("DESCRIPTION", Xi);
            break;
          case "artist":
            Ii("ARTIST", Xi);
            break;
          case "album":
            Ii("ALBUM", Xi);
            break;
          case "albumArtist":
            Ii("ALBUMARTIST", Xi);
            break;
          case "genre":
            Ii("GENRE", Xi);
            break;
          case "date":
            Ii("DATE", Xi.toISOString().slice(0, 10));
            break;
          case "comment":
            Ii("COMMENT", Xi);
            break;
          case "lyrics":
            Ii("LYRICS", Xi);
            break;
          case "trackNumber":
            Ii("TRACKNUMBER", Xi.toString());
            break;
          case "tracksTotal":
            Ii("TRACKTOTAL", Xi.toString());
            break;
          case "discNumber":
            Ii("DISCNUMBER", Xi.toString());
            break;
          case "discsTotal":
            Ii("DISCTOTAL", Xi.toString());
            break;
          case "beatsPerMinute":
            Ii("BPM", Xi.toString());
            break;
          case "images":
            if (!Ui) break;
            for (const ii of Xi) {
              const ui = "coverFront" === ii.kind ? 3 : "coverBack" === ii.kind ? 4 : 0,
                Ui = new Uint8Array(ii.mimeType.length);
              for (let Ri = 0; Ri < ii.mimeType.length; Ri++) Ui[Ri] = ii.mimeType.charCodeAt(Ri);
              const ei = Ri.id.encode(ii.description ?? ""),
                Wi = new Uint8Array(8 + Ui.length + 4 + ei.length + 16 + 4 + ii.data.length),
                mi = (0, Ri.nd)(Wi);
              mi.setUint32(0, ui, !1), mi.setUint32(4, Ui.length, !1), Wi.set(Ui, 8), mi.setUint32(8 + Ui.length, ei.length, !1), Wi.set(ei, 12 + Ui.length), mi.setUint32(28 + Ui.length + ei.length, ii.data.length, !1), Wi.set(ii.data, 32 + Ui.length + ei.length);
              Ii("METADATA_BLOCK_PICTURE", (0, Ri.N)(Wi))
            }
            break;
          case "raw":
            break;
          default:
            (0, Ri.F)(Si)
        }
        if (ui.raw)
          for (const Ri in ui.raw) {
            const ii = ui.raw[Ri] ?? ui.raw[Ri.toLowerCase()];
            if ("vendor" !== Ri && null != ii && !Gi.includes(Ri))
              if ("string" === typeof ii) Ii(Ri, ii);
              else if (Array.isArray(ii)) {
              if (ii.every((ii => "string" === typeof ii)))
                for (const ui of ii) Ii(Ri, ui)
            }
          }
        const vi = new Uint8Array(4);
        (0, Ri.nd)(vi).setUint32(0, Gi.length, !0), ei.splice(2, 0, vi);
        const Pi = ei.reduce(((ii, ui) => ii + ui.length), 0),
          Di = new Uint8Array(Pi);
        let Zi = 0;
        for (const Ri of ei) Di.set(Ri, Zi), Zi += Ri.length;
        return Di
      },
      iu = ii => {
        if (ii.length < 7) return null;
        if (11 !== ii[0] || 119 !== ii[1]) return null;
        const ui = new vi.d(ii);
        ui.skipBits(16), ui.skipBits(16);
        const Ui = ui.readBits(2);
        if (3 === Ui) return null;
        const ei = ui.readBits(6),
          Ri = ui.readBits(5);
        if (Ri > 8) return null;
        const Wi = ui.readBits(3),
          mi = ui.readBits(3);
        0 !== (1 & mi) && 1 !== mi && ui.skipBits(2), 0 !== (4 & mi) && ui.skipBits(2), 2 === mi && ui.skipBits(2);
        return {
          fscod: Ui,
          bsid: Ri,
          bsmod: Wi,
          acmod: mi,
          lfeon: ui.readBits(1),
          bitRateCode: Math.floor(ei / 2)
        }
      },
      uu = new Uint8Array([5, 4, 65, 67, 45, 51]),
      Uu = new Uint8Array([5, 4, 69, 65, 67, 51]),
      eu = [1, 2, 3, 6],
      Ru = ii => {
        if (ii.length < 6) return null;
        if (11 !== ii[0] || 119 !== ii[1]) return null;
        const ui = new vi.d(ii);
        ui.skipBits(16);
        const Ui = ui.readBits(2);
        if (ui.skipBits(3), 0 !== Ui && 2 !== Ui) return null;
        const ei = ui.readBits(11),
          Ri = ui.readBits(2);
        let Wi, Gi = 0;
        3 === Ri ? (Gi = ui.readBits(2), Wi = 3) : Wi = ui.readBits(2);
        const Ii = ui.readBits(3),
          Si = ui.readBits(1),
          Pi = ui.readBits(5);
        if (Pi < 11 || Pi > 16) return null;
        const Di = eu[Wi];
        let Zi;
        Zi = Ri < 3 ? mi[Ri] / 1e3 : li[Gi] / 1e3;
        return {
          dataRate: Math.round((ei + 1) * Zi / (16 * Di)),
          substreams: [{
            fscod: Ri,
            fscod2: Gi,
            bsid: Pi,
            bsmod: 0,
            acmod: Ii,
            lfeon: Si,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Wu = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      mu = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      lu = [16, 16, 20, 20, 0, 24, 24, 0],
      Gu = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Iu = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      vu = [32e3, 44100, 48e3, 0],
      Su = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      Pu = [512, 1024, 2048, 4096],
      Du = ii => {
        const ui = Zu(ii),
          Ui = (0, Ri.nd)(ii);
        let ei = ui ? 4 * Math.ceil(ui.frameSize / 4) : 0,
          Wi = null;
        for (; ei + 4 <= ii.length && 1683496997 === Ui.getUint32(ei);) {
          const ui = Xu(ii.subarray(ei));
          if (!ui) break;
          Wi ??= ui, ei += ui.frameSize
        }
        if (ui) return {
          frameSize: Wi ? ei : ui.frameSize,
          sampleRate: ui.sampleRate,
          numberOfChannels: ui.numberOfChannels,
          sampleCount: ui.sampleCount,
          channelLayout: ui.channelLayout,
          pcmResolution: ui.pcmResolution,
          bitRate: ui.bitRate,
          core: ui,
          hasExtensions: null !== Wi
        };
        if (!Wi?.asset) return null;
        const {
          asset: mi
        } = Wi;
        return {
          frameSize: ei,
          sampleRate: mi.sampleRate,
          numberOfChannels: mi.numberOfChannels,
          sampleCount: mi.sampleCount,
          channelLayout: mi.channelLayout,
          pcmResolution: mi.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Zu = ii => {
        if (ii.length < 18) return null;
        if (127 !== ii[0] || 254 !== ii[1] || 128 !== ii[2] || 1 !== ii[3]) return null;
        const ui = new vi.d(ii);
        if (ui.skipBits(32), ui.skipBits(1), 31 !== ui.readBits(5)) return null;
        const Ui = ui.readBits(1),
          ei = ui.readBits(7) + 1;
        if (ei % 8 !== 0) return null;
        const Ri = ui.readBits(14) + 1;
        if (Ri < 96) return null;
        const Wi = ui.readBits(6);
        if (Wi >= Gu.length) return null;
        const mi = Wu[ui.readBits(4)];
        if (0 === mi) return null;
        const li = mu[ui.readBits(5)];
        if (0 !== ui.readBits(1)) return null;
        ui.skipBits(4), ui.skipBits(5);
        const Gi = ui.readBits(2);
        if (3 === Gi) return null;
        ui.skipBits(1), Ui && ui.skipBits(16), ui.skipBits(7);
        const Ii = lu[ui.readBits(3)];
        if (0 === Ii) return null;
        const Si = 0 !== Gi;
        return {
          frameSize: Ri,
          sampleRate: mi,
          numberOfChannels: Gu[Wi] + (Si ? 1 : 0),
          sampleCount: 32 * ei,
          channelLayout: Iu[Wi] | (Si ? 8 : 0),
          amode: Wi,
          lfePresent: Si,
          bitRate: li,
          pcmResolution: Ii
        }
      },
      Xu = ii => {
        if (ii.length < 10) return null;
        if (100 !== ii[0] || 88 !== ii[1] || 32 !== ii[2] || 37 !== ii[3]) return null;
        const ui = new vi.d(ii);
        ui.skipBits(32), ui.skipBits(8);
        const Ui = ui.readBits(2),
          ei = ui.readBits(1),
          Wi = 8 + 4 * ei,
          mi = 16 + 4 * ei;
        ui.skipBits(Wi);
        const li = ui.readBits(mi) + 1,
          Gi = {
            frameSize: li,
            asset: null
          };
        if (!ui.readBits(1)) return Gi;
        const Ii = vu[ui.readBits(2)],
          Si = 512 * (ui.readBits(3) + 1);
        ui.readBits(1) && ui.skipBits(36);
        const Pi = ui.readBits(3) + 1,
          Di = ui.readBits(3) + 1,
          Zi = [];
        for (let Ri = 0; Ri < Pi; Ri++) Zi.push(ui.readBits(Ui + 1));
        for (const vi of Zi) ui.skipBits(8 * (0, Ri.Fc)(vi));
        if (ui.readBits(1)) {
          ui.skipBits(2);
          const ii = ui.readBits(2) + 1 << 2,
            Ui = ui.readBits(2) + 1;
          ui.skipBits(Ui * ii)
        }
        for (let Ri = 0; Ri < Di; Ri++) ui.skipBits(mi);
        ui.skipBits(9), ui.skipBits(3), ui.readBits(1) && ui.skipBits(4), ui.readBits(1) && ui.skipBits(24), ui.readBits(1) && ui.skipBits(8 * (ui.readBits(10) + 1));
        const Xi = ui.readBits(5) + 1,
          Qi = Su[ui.readBits(4)],
          zi = ui.readBits(8) + 1;
        let Yi = 0;
        if (ui.readBits(1) && (zi > 2 && ui.skipBits(1), zi > 6 && ui.skipBits(1), ui.readBits(1))) {
          const ii = ui.readBits(2) + 1 << 2;
          Yi = ui.readBits(ii)
        }
        return 0 === Ii || ui.getBitsLeft() < 0 ? Gi : {
          frameSize: li,
          asset: {
            sampleRate: Qi,
            numberOfChannels: zi,
            sampleCount: Math.round(Si * Qi / Ii),
            channelLayout: Yi,
            pcmResolution: Xi
          }
        }
      },
      Qu = ii => {
        const ui = new Uint8Array(20),
          Ui = (0, Ri.nd)(ui);
        Ui.setUint32(0, ii.sampleRate), Ui.setUint32(4, ii.bitRate), Ui.setUint32(8, ii.bitRate), ui[12] = ii.pcmResolution;
        const ei = ii.core && !ii.hasExtensions ? 1 : 0,
          Wi = new vi.d(ui);
        return Wi.seekToByte(13), Wi.writeBits(2, Math.max(Pu.indexOf(ii.sampleCount), 0)), Wi.writeBits(5, ei), Wi.writeBits(1, ii.core?.lfePresent ? 1 : 0), Wi.writeBits(6, ii.core?.amode ?? 0), Wi.writeBits(14, ii.core ? ii.core.frameSize - 1 : 0), Wi.writeBits(1, 0), Wi.writeBits(3, 0), Wi.writeBits(16, ii.channelLayout), Wi.writeBits(1, 0), Wi.writeBits(1, 0), Wi.writeBits(1, 0), Wi.writeBits(5, 0), ui
      }
  },
  42885: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Oi,
      D: () => si,
      H: () => ni,
      L: () => ji,
      N: () => ki,
      Q: () => ri,
      U: () => ci,
      Y: () => oi,
      _: () => yi,
      c: () => Gi,
      d: () => vi,
      e: () => li,
      h: () => qi,
      j: () => mi,
      n: () => Ii,
      q: () => Wi,
      t: () => Pi,
      x: () => Ti,
      y: () => di,
      z: () => ti
    });
    var ei = Ui(42893),
      Ri = Ui(42853);
    const Wi = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      mi = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      li = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Gi = [...li, ...mi],
      Ii = ["webvtt"],
      vi = [{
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
      Si = [{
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
      Pi = [{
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
      Di = [{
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
      Zi = ".01.01.01.01.00",
      Xi = ".0.110.01.01.01.0",
      Qi = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      zi = ["dtsc", "dtsh", "dtsl", "dtse"],
      Yi = [{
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
      di = (ii, ui, Ui, ei, Wi) => {
        if ("avc" === ii) {
          const ii = 100,
            Wi = Math.ceil(ui / 16) * Math.ceil(Ui / 16),
            mi = vi.find((ii => Wi <= ii.maxMacroblocks && ei <= ii.maxBitrate)) ?? (0, Ri.nc)(vi),
            li = mi ? mi.level : 0;
          return `avc1.${ii.toString(16).padStart(2,"0")}${"00"}${li.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === ii) {
          const ii = "",
            Wi = 1,
            mi = "6",
            li = ui * Ui,
            Gi = Si.find((ii => li <= ii.maxPictureSize && ei <= ii.maxBitrate)) ?? (0, Ri.nc)(Si),
            Ii = "B0";
          return `hev1.${ii}${Wi}.${mi}.${Gi.tier}${Gi.level}.${Ii}`
        }
        if ("vp8" === ii) return "vp8";
        if ("vp9" === ii) {
          const ii = ui * Ui,
            Wi = "08";
          return `vp09.${"00"}.${(Pi.find((ui=>ii<=ui.maxPictureSize&&ei<=ui.maxBitrate))??(0,Ri.nc)(Pi)).level.toString().padStart(2,"0")}.${Wi}`
        }
        if ("av1" === ii) {
          const ii = 0,
            Wi = ui * Ui,
            mi = Di.find((ii => Wi <= ii.maxPictureSize && ei <= ii.maxBitrate)) ?? (0, Ri.nc)(Di),
            li = "08";
          return `av01.${ii}.${mi.level.toString().padStart(2,"0")}${mi.tier}.${li}`
        }
        if ("prores" === ii) {
          const ii = 2073600,
            Ri = Math.pow(ui * Ui / ii, .95),
            mi = Yi.filter((ii => ii.alpha === Wi));
          let li = mi[0].fourCc,
            Gi = 1 / 0;
          for (const {
              fourCc: ui,
              bitrate: Ui
            }
            of mi) {
            const ii = Math.abs(Ui * Ri - ei);
            ii < Gi && (Gi = ii, li = ui)
          }
          return li
        }
        throw (0, Ri.F)(ii), new TypeError(`Unhandled codec '${String(ii)}'.`)
      },
      si = ii => {
        const ui = ii.split(".");
        return [1, 1, Number(ui[1]), 2, 1, Number(ui[2]), 3, 1, Number(ui[3]), 4, 1, ui[4] ? Number(ui[4]) : 1]
      },
      Oi = ii => {
        const ui = ii.split("."),
          Ui = Number(ui[1]),
          ei = ui[2],
          Ri = (Ui << 5) + Number(ei.slice(0, -1)),
          Wi = "H" === ei.slice(-1) ? 1 : 0,
          mi = Number(ui[3]);
        return [129, Ri, (Wi << 7) + ((8 === mi ? 0 : 1) << 6) + ((12 === mi ? 1 : 0) << 5) + ((ui[4] ? Number(ui[4]) : 0) << 4) + ((ui[5] ? Number(ui[5][0]) : 1) << 3) + ((ui[5] ? Number(ui[5][1]) : 1) << 2) + (ui[5] ? Number(ui[5][2]) : 0), 0]
      },
      ti = ii => {
        const {
          codec: ui,
          codecDescription: Ui,
          colorSpace: Wi,
          avcCodecInfo: mi,
          hevcCodecInfo: li,
          vp9CodecInfo: Gi,
          av1CodecInfo: Ii,
          proresFormat: vi
        } = ii;
        if ("avc" === ui) {
          if ((0, Ri.I)(null !== ii.avcType), mi) {
            const ui = new Uint8Array([mi.avcProfileIndication, mi.profileCompatibility, mi.avcLevelIndication]);
            return `avc${ii.avcType}.${(0,Ri.Q)(ui)}`
          }
          if (!Ui || Ui.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${ii.avcType}.${(0,Ri.Q)(Ui.subarray(1,4))}`
        }
        if ("hevc" === ui) {
          let ii, ui, ei, Wi, mi, Gi;
          if (li) ii = li.generalProfileSpace, ui = li.generalProfileIdc, ei = (0, Ri.Jc)(li.generalProfileCompatibilityFlags), Wi = li.generalTierFlag, mi = li.generalLevelIdc, Gi = [...li.generalConstraintIndicatorFlags];
          else {
            if (!Ui || Ui.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const li = (0, Ri.nd)(Ui),
              Ii = li.getUint8(1);
            ii = Ii >> 6 & 3, ui = 31 & Ii, ei = (0, Ri.Jc)(li.getUint32(2)), Wi = Ii >> 5 & 1, mi = li.getUint8(12), Gi = [];
            for (let ii = 0; ii < 6; ii++) Gi.push(li.getUint8(6 + ii))
          }
          let Ii = "hev1.";
          for (Ii += ["", "A", "B", "C"][ii] + ui, Ii += ".", Ii += ei.toString(16).toUpperCase(), Ii += ".", Ii += 0 === Wi ? "L" : "H", Ii += mi; Gi.length > 0 && 0 === Gi[Gi.length - 1];) Gi.pop();
          return Gi.length > 0 && (Ii += ".", Ii += Gi.map((ii => ii.toString(16).toUpperCase())).join(".")), Ii
        }
        if ("vp8" === ui) return "vp8";
        if ("vp9" === ui) {
          if (!Gi) {
            const ui = ii.width * ii.height;
            let Ui = (0, Ri.nc)(Pi).level;
            for (const ii of Pi)
              if (ui <= ii.maxPictureSize) {
                Ui = ii.level;
                break
              } return `vp09.00.${Ui.toString().padStart(2,"0")}.08`
          }
          let ui = `vp09.${Gi.profile.toString().padStart(2,"0")}.${Gi.level.toString().padStart(2,"0")}.${Gi.bitDepth.toString().padStart(2,"0")}.${Gi.chromaSubsampling.toString().padStart(2,"0")}`;
          return ui += `.${Gi.colourPrimaries.toString().padStart(2,"0")}.${Gi.transferCharacteristics.toString().padStart(2,"0")}.${Gi.matrixCoefficients.toString().padStart(2,"0")}.${Gi.videoFullRangeFlag.toString().padStart(2,"0")}`, ui.endsWith(Zi) && (ui = ui.slice(0, -15)), ui
        }
        if ("av1" === ui) {
          if (!Ii) {
            const ui = ii.width * ii.height;
            let Ui = (0, Ri.nc)(Pi).level;
            for (const ii of Pi)
              if (ui <= ii.maxPictureSize) {
                Ui = ii.level;
                break
              } return `av01.0.${Ui.toString().padStart(2,"0")}M.08`
          }
          const ui = Ii.profile,
            Ui = Ii.level.toString().padStart(2, "0"),
            mi = Ii.tier ? "H" : "M",
            li = Ii.bitDepth.toString().padStart(2, "0"),
            Gi = Ii.monochrome ? "1" : "0",
            vi = 100 * Ii.chromaSubsamplingX + 10 * Ii.chromaSubsamplingY + 1 * (Ii.chromaSubsamplingX && Ii.chromaSubsamplingY ? Ii.chromaSamplePosition : 0);
          let Si, Di, Zi, Qi;
          (0, ei.l)(Ii) ? (Si = Ii.colourPrimaries, Di = Ii.transferCharacteristics, Zi = Ii.matrixCoefficients, Qi = Ii.videoFullRangeFlag) : (Si = Wi?.primaries ? Ri.c[Wi.primaries] : 1, Di = Wi?.transfer ? Ri.t[Wi.transfer] : 1, Zi = Wi?.matrix ? Ri.p[Wi.matrix] : 1, Qi = Wi?.fullRange ? 1 : 0);
          let zi = `av01.${ui}.${Ui}${mi}.${li}`;
          return zi += `.${Gi}.${vi.toString().padStart(3,"0")}`, zi += `.${Si.toString().padStart(2,"0")}`, zi += `.${Di.toString().padStart(2,"0")}`, zi += `.${Zi.toString().padStart(2,"0")}`, zi += `.${Qi}`, zi.endsWith(Xi) && (zi = zi.slice(0, -17)), zi
        }
        if ("prores" === ui) return vi ?? "apch";
        throw null !== ui && (0, Ri.F)(ui), new TypeError(`Unhandled codec '${ui}'.`)
      },
      Ti = (ii, ui, Ui) => {
        if ("aac" === ii) return ui >= 2 && Ui <= 24e3 ? "mp4a.40.29" : Ui <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === ii) return "mp3";
        if ("opus" === ii) return "opus";
        if ("vorbis" === ii) return "vorbis";
        if ("flac" === ii) return "flac";
        if ("ac3" === ii) return "ac-3";
        if ("eac3" === ii) return "ec-3";
        if ("dts" === ii) return "dtsc";
        if (mi.includes(ii)) return ii;
        throw new TypeError(`Unhandled codec '${ii}'.`)
      },
      qi = 48e3,
      gi = /^pcm-([usf])(\d+)(be)?$/,
      ri = ii => {
        if ((0, Ri.I)(mi.includes(ii)), "ulaw" === ii) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === ii) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const ui = gi.exec(ii);
        let Ui;
        (0, Ri.I)(ui), Ui = "u" === ui[1] ? "unsigned" : "s" === ui[1] ? "signed" : "float";
        return {
          dataType: Ui,
          sampleSize: Number(ui[2]) / 8,
          littleEndian: "be" !== ui[3],
          silentValue: "pcm-u8" === ii ? 128 : 0
        }
      },
      ki = ii => ii.startsWith("avc1") || ii.startsWith("avc3") ? "avc" : ii.startsWith("hev1") || ii.startsWith("hvc1") ? "hevc" : "vp8" === ii ? "vp8" : ii.startsWith("vp09") ? "vp9" : ii.startsWith("av01") ? "av1" : Qi.includes(ii) ? "prores" : "mp3" === ii || "mp4a.69" === ii || "mp4a.6B" === ii || "mp4a.6b" === ii || "mp4a.40.34" === ii ? "mp3" : ii.startsWith("mp4a.40.") || "mp4a.67" === ii ? "aac" : "opus" === ii || "Opus" === ii ? "opus" : "vorbis" === ii ? "vorbis" : "flac" === ii ? "flac" : "ac-3" === ii || "ac3" === ii ? "ac3" : "ec-3" === ii || "eac3" === ii ? "eac3" : zi.includes(ii) ? "dts" : "ulaw" === ii ? "ulaw" : "alaw" === ii ? "alaw" : gi.test(ii) ? ii : "webvtt" === ii ? "webvtt" : null,
      ji = ii => "avc" === ii ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === ii ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      ni = ii => "aac" === ii ? {
        aac: {
          format: "aac"
        }
      } : "opus" === ii ? {
        opus: {
          format: "opus"
        }
      } : {},
      Vi = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Qi],
      Hi = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      Ei = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      fi = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Ni = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      yi = (ii, ui) => {
        if (!ii) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof ii) throw new TypeError("Video chunk metadata must be an object.");
        if (!ii.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ii.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ii.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Vi.some((ui => ii.decoderConfig.codec.startsWith(ui)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ii.decoderConfig.codedWidth) || ii.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(ii.decoderConfig.codedHeight) || ii.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== ii.decoderConfig.displayAspectWidth && (!Number.isInteger(ii.decoderConfig.displayAspectWidth) || ii.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== ii.decoderConfig.displayAspectHeight && (!Number.isInteger(ii.decoderConfig.displayAspectHeight) || ii.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== ii.decoderConfig.displayAspectWidth !== (void 0 !== ii.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== ii.decoderConfig.description && !(0, Ri.Eb)(ii.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== ii.decoderConfig.colorSpace) {
          const {
            colorSpace: ui
          } = ii.decoderConfig;
          if ("object" !== typeof ui) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Ui = Object.keys(Ri.c);
          if (null != ui.primaries && !Ui.includes(ui.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ui.join(", ")}.`);
          const ei = Object.keys(Ri.t);
          if (null != ui.transfer && !ei.includes(ui.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${ei.join(", ")}.`);
          const Wi = Object.keys(Ri.p);
          if (null != ui.matrix && !Wi.includes(ui.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Wi.join(", ")}.`);
          if (null != ui.fullRange && "boolean" !== typeof ui.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (ii.decoderConfig.codec.startsWith("avc1") || ii.decoderConfig.codec.startsWith("avc3")) {
          if (!Hi.test(ii.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (ii.decoderConfig.codec.startsWith("hev1") || ii.decoderConfig.codec.startsWith("hvc1")) {
          if (!Ei.test(ii.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (ii.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== ii.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (ii.decoderConfig.codec.startsWith("vp09")) {
          if (!fi.test(ii.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (ii.decoderConfig.codec.startsWith("av01")) {
          if (!Ni.test(ii.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Qi.some((ui => ii.decoderConfig.codec.startsWith(ui))) && !Qi.some((ui => ii.decoderConfig.codec === ui))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Qi.join(", ")}.`);
        if (null !== ui && ki(ii.decoderConfig.codec) !== ui) throw new TypeError(`Video chunk metadata decoder configuration codec string '${ii.decoderConfig.codec}' does not fit to the track codec '${ui}'.`)
      },
      Ki = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      ci = (ii, ui) => {
        if (!ii) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof ii) throw new TypeError("Audio chunk metadata must be an object.");
        if (!ii.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof ii.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof ii.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Ki.some((ui => ii.decoderConfig.codec.startsWith(ui)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(ii.decoderConfig.sampleRate) || ii.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(ii.decoderConfig.numberOfChannels) || ii.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== ii.decoderConfig.description && !(0, Ri.Eb)(ii.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (ii.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== ii.decoderConfig.codec && "mp4a.6B" !== ii.decoderConfig.codec && "mp4a.6b" !== ii.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(ii.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (ii.decoderConfig.codec.startsWith("mp3") || ii.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== ii.decoderConfig.codec && "mp4a.69" !== ii.decoderConfig.codec && "mp4a.6B" !== ii.decoderConfig.codec && "mp4a.6b" !== ii.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (ii.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== ii.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (ii.decoderConfig.description && ii.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (ii.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== ii.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!ii.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (ii.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== ii.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const ui = 42;
          if (!ii.decoderConfig.description || ii.decoderConfig.description.byteLength < ui) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (ii.decoderConfig.codec.startsWith("ac-3") || ii.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== ii.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (ii.decoderConfig.codec.startsWith("ec-3") || ii.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== ii.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (ii.decoderConfig.codec.startsWith("dts")) {
          if (!zi.includes(ii.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${zi.join(", ")}.`)
        } else if ((ii.decoderConfig.codec.startsWith("pcm") || ii.decoderConfig.codec.startsWith("ulaw") || ii.decoderConfig.codec.startsWith("alaw")) && !mi.includes(ii.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${mi.join(", ")}).`);
        if (null !== ui && ki(ii.decoderConfig.codec) !== ui) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${ii.decoderConfig.codec}' does not fit to the track codec '${ui}'.`)
      },
      oi = ii => {
        if (!ii) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof ii) throw new TypeError("Subtitle metadata must be an object.");
        if (!ii.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof ii.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof ii.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42933: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      d: () => Si,
      f: () => zi,
      h: () => Gi,
      i: () => Yi,
      k: () => Ii,
      n: () => mi
    });
    var ei = Ui(42885),
      Ri = Ui(42853),
      Wi = Ui(42941);
    new Map, new Map;
    const mi = ii => {
        if (!ii || "object" !== typeof ii) throw new TypeError("Encoding config must be an object.");
        if (!ei.q.includes(ii.codec)) throw new TypeError(`Invalid video codec '${ii.codec}'. Must be one of: ${ei.q.join(", ")}.`);
        const ui = ii.bitrate;
        if (void 0 === ii.quality && void 0 === ui) throw new TypeError("config.quality must be provided.");
        if (void 0 !== ii.quality && void 0 !== ui) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ii.quality && !(ii.quality instanceof Pi)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ui && !(ui instanceof Pi) && (!Number.isInteger(ui) || ui <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ii.keyFrameInterval && (!Number.isFinite(ii.keyFrameInterval) || ii.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== ii.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ii.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== ii.transform) {
          if ("object" !== typeof ii.transform || !ii.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ii.transform.width && (!Number.isInteger(ii.transform.width) || ii.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== ii.transform.height && (!Number.isInteger(ii.transform.height) || ii.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== ii.transform.fit && !["fill", "contain", "cover"].includes(ii.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== ii.transform.width && void 0 !== ii.transform.height && void 0 === ii.transform.fit && !["fill", "contain", "cover"].includes(ii.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== ii.transform.fit && ["fill", "contain", "cover"].includes(ii.sizeChangeBehavior) && ii.transform.fit !== ii.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== ii.transform.rotate && ![0, 90, 180, 270].includes(ii.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== ii.transform.flip && "boolean" !== typeof ii.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== ii.transform.crop && (0, Wi.r)(ii.transform.crop, "config.transform."), void 0 !== ii.transform.process && "function" !== typeof ii.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== ii.transform.frameRate && (!Number.isFinite(ii.transform.frameRate) || ii.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== ii.transform.force && "boolean" !== typeof ii.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== ii.onEncodedPacket && "function" !== typeof ii.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ii.onEncoderConfig && "function" !== typeof ii.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ii.onEncodedSample && "function" !== typeof ii.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        li(ii.codec, ii)
      },
      li = (ii, ui) => {
        if (!ui || "object" !== typeof ui) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== ui.alpha && !["discard", "keep"].includes(ui.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Ui = ui.bitrateMode;
        if (void 0 !== Ui && !["constant", "variable"].includes(Ui)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ui.latencyMode && !["quality", "realtime"].includes(ui.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== ui.fullCodecString && "string" !== typeof ui.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ui.fullCodecString && (0, ei.N)(ui.fullCodecString) !== ii) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ii}).`);
        if (void 0 !== ui.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(ui.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== ui.scalabilityMode && "string" !== typeof ui.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== ui.contentHint && "string" !== typeof ui.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Gi = ii => {
        const ui = ii.bitrateMode,
          Ui = ii.quality._toVideoRateControl(ii.codec, ii.width, ii.height, ui),
          Wi = (ui, Ui, Ri) => ({
            codec: ii.fullCodecString ?? (0, ei.y)(ii.codec, ii.width, ii.height, Ri, "keep" === ii.alpha),
            width: ii.width,
            height: ii.height,
            displayWidth: ii.squarePixelWidth,
            displayHeight: ii.squarePixelHeight,
            bitrate: ui,
            bitrateMode: Ui,
            alpha: ii.alpha ?? "discard",
            framerate: ii.framerate,
            latencyMode: ii.latencyMode,
            hardwareAcceleration: ii.hardwareAcceleration,
            scalabilityMode: ii.scalabilityMode,
            contentHint: ii.contentHint,
            ...(0, ei.L)(ii.codec)
          }),
          mi = [];
        return null !== Ui.quantizer && mi.push({
          config: Wi(void 0, "quantizer", Ui.bitrate),
          quantizer: Ui.quantizer
        }), "quantizer" !== Ui.bitrateMode && mi.push({
          config: Wi(Ui.bitrate, Ui.bitrateMode, Ui.bitrate),
          quantizer: null
        }), (0, Ri.I)(mi.length > 0), mi
      },
      Ii = ii => {
        if (!ii || "object" !== typeof ii) throw new TypeError("Encoding config must be an object.");
        if (!ei.c.includes(ii.codec)) throw new TypeError(`Invalid audio codec '${ii.codec}'. Must be one of: ${ei.c.join(", ")}.`);
        const ui = ii.bitrate;
        if (void 0 === ii.quality && void 0 === ui && !ei.j.includes(ii.codec) && "flac" !== ii.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== ii.quality && void 0 !== ui) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== ii.quality && !(ii.quality instanceof Pi)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== ui && !(ui instanceof Pi) && (!Number.isInteger(ui) || ui <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== ii.transform) {
          if ("object" !== typeof ii.transform || !ii.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== ii.transform.numberOfChannels && (!Number.isInteger(ii.transform.numberOfChannels) || ii.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== ii.transform.sampleRate && (!Number.isInteger(ii.transform.sampleRate) || ii.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== ii.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(ii.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== ii.transform.process && "function" !== typeof ii.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== ii.onEncodedPacket && "function" !== typeof ii.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== ii.onEncoderConfig && "function" !== typeof ii.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== ii.onEncodedSample && "function" !== typeof ii.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        vi(ii.codec, ii)
      },
      vi = (ii, ui) => {
        if (!ui || "object" !== typeof ui) throw new TypeError("Encoding options must be an object.");
        const Ui = ui.bitrateMode;
        if (void 0 !== Ui && !["constant", "variable"].includes(Ui)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== ui.fullCodecString && "string" !== typeof ui.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== ui.fullCodecString && (0, ei.N)(ui.fullCodecString) !== ii) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${ii}).`)
      },
      Si = ii => {
        const ui = ii.bitrateMode;
        return {
          codec: ii.fullCodecString ?? (0, ei.x)(ii.codec, ii.numberOfChannels, ii.sampleRate),
          numberOfChannels: ii.numberOfChannels,
          sampleRate: ii.sampleRate,
          bitrate: ii.quality?._toAudioBitrate(ii.codec),
          bitrateMode: ii.quality?._bitrateMode ?? ui,
          ...(0, ei.H)(ii.codec)
        }
      };
    class Pi {
      constructor(ii) {
        if ("number" !== typeof ii && "string" !== typeof ii || (ii = {
            quality: ii
          }), !ii || "object" !== typeof ii) throw new TypeError("options must be an object.");
        if (void 0 !== ii.bitrateMode && !["constant", "variable"].includes(ii.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in ii) {
          if ("string" === typeof ii.quality ? !(ii.quality in Di) : "number" !== typeof ii.quality || Number.isNaN(ii.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== ii.preferBitrate && "boolean" !== typeof ii.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in ii || "quantizer" in ii) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof ii.quality ? Di[ii.quality] : ii.quality, this._preferBitrate = ii.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== ii.bitrate && (!Number.isInteger(ii.bitrate) || ii.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== ii.quantizer && (!Number.isInteger(ii.quantizer) || ii.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === ii.bitrate && void 0 === ii.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in ii) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = ii.bitrate, this._quantizer = ii.quantizer
        }
        this._bitrateMode = ii.bitrateMode
      }
      _toVideoRateControl(ii, ui, Ui, ei) {
        const Wi = Zi[ii];
        let mi, li = null,
          Gi = this._bitrateMode ?? ei ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Wi)
            if (this._quantizer < Wi.min || this._quantizer > Wi.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${ii}'; must be between ${Wi.min} and ${Wi.max}.`)
            } else li = this._quantizer, void 0 === this._bitrate && (Gi = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${ii}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Wi && !this._preferBitrate && ((0, Ri.I)(void 0 !== this._quality), li = (0, Ri.W)(Math.round((0, Ri.qc)(Wi.worst, Wi.best, this._quality)), Wi.min, Wi.max));
        if (void 0 !== this._bitrate) mi = this._bitrate;
        else {
          let ei = this._quality;
          void 0 === ei && ((0, Ri.I)(null !== li && Wi), ei = (0, Ri.W)((li - Wi.worst) / (Wi.best - Wi.worst), 0, 1)), mi = Qi(ii, ui, Ui, Xi(ei))
        }
        return {
          quantizer: li,
          bitrate: mi,
          bitrateMode: Gi
        }
      }
      _toVideoBitrate(ii, ui, Ui) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Ri.I)(void 0 !== this._quality), Qi(ii, ui, Ui, Xi(this._quality)))
      }
      _toAudioBitrate(ii) {
        if (ei.j.includes(ii) || "flac" === ii) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const ui = Xi(this._quality),
          Ui = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [ii];
        if (!Ui) throw new Error(`Unhandled codec: ${ii}`);
        let Ri = Ui * ui;
        if ("aac" === ii) {
          Ri = [96e3, 128e3, 16e4, 192e3].reduce(((ii, ui) => Math.abs(ui - Ri) < Math.abs(ii - Ri) ? ui : ii))
        } else if ("opus" === ii || "vorbis" === ii) Ri = Math.max(6e3, Ri);
        else if ("mp3" === ii) {
          Ri = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((ii, ui) => Math.abs(ui - Ri) < Math.abs(ii - Ri) ? ui : ii))
        }
        return 1e3 * Math.round(Ri / 1e3)
      }
    }
    const Di = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Zi = {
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
      Xi = ii => .3 * Math.exp(2.5538 * ii),
      Qi = (ii, ui, Ui, ei) => {
        const Ri = ui * Ui,
          Wi = 3e6,
          mi = Wi * Math.pow(Ri / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [ii] * ei;
        return 1e3 * Math.ceil(mi / 1e3)
      },
      zi = (ii, ui) => "avc" === ii ? {
        avc: {
          quantizer: ui
        }
      } : "hevc" === ii ? {
        hevc: {
          quantizer: ui
        }
      } : "vp9" === ii ? {
        vp9: {
          quantizer: ui
        }
      } : "av1" === ii ? {
        av1: {
          quantizer: ui
        }
      } : void(0, Ri.I)(!1),
      Yi = (ii, ui) => void 0 !== ii ? ii : void 0 !== ui ? ui instanceof Pi ? ui : new Pi({
        bitrate: ui
      }) : void 0
  },
  42896: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei, Ri = Ui(42853);
    ! function(ii) {
      ii[ii.Silent = 0] = "Silent", ii[ii.Errors = 1] = "Errors", ii[ii.Warnings = 2] = "Warnings", ii[ii.Info = 3] = "Info"
    }(ei || (ei = {}));
    class Wi {
      constructor() {}
      static get level() {
        return Wi._level
      }
      static set level(ii) {
        if (ii !== ei.Silent && ii !== ei.Errors && ii !== ei.Warnings && ii !== ei.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Wi._level = ii
      }
      static get _emitter() {
        return Wi._emitterInstance ??= new Ri.j
      }
      static on(ii, ui, Ui) {
        return Wi._emitter.on(ii, ui, Ui)
      }
      static _error() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        Wi._emitter._emit("error", ui), Wi._level >= ei.Errors && console.error(...ui)
      }
      static _warn() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        Wi._emitter._emit("warn", ui), Wi._level >= ei.Warnings && console.warn(...ui)
      }
      static _info() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        Wi._emitter._emit("info", ui), Wi._level >= ei.Info && console.info(...ui)
      }
    }
    Wi._level = ei.Info, Wi._emitterInstance = null
  },
  42948: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      c: () => vi,
      g: () => Gi,
      k: () => Si,
      l: () => mi
    });
    Ui(42871);
    var ei = Ui(42885);
    Ui(42853), Ui(42908);
    var Ri = Ui(42925);
    Ui(42941), Ui(42933);
    Ui(42893), Ui(42896), "function" === typeof SuppressedError && SuppressedError;
    class Wi {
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
      async _flushAndClose(ii) {}
      close() {
        if (this._closingPromise) return;
        const ii = this._connectedTrack;
        if (!ii) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === ii.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== ii.output.state && "finalized" !== ii.output.state && ii.output._muxer.onTrackClose(ii)
        })()
      }
      async _flushOrWaitForOngoingClose(ii) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(ii), this._closed = !0
        })()
      }
    }
    class mi extends Wi {
      constructor(ii) {
        if (super(), !ei.q.includes(ii)) throw new TypeError(`Invalid video codec '${ii}'. Must be one of: ${ei.q.join(", ")}.`);
        this._codec = ii
      }
    }
    const li = (ii, ui) => {
      if (ii.metadata.hasOnlyKeyPackets && "key" !== ui.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Gi extends mi {
      constructor(ii) {
        super(ii)
      }
      add(ii, ui) {
        if (!(ii instanceof Ri.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ii.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ui && (!ui || "object" !== typeof ui)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), li(this._connectedTrack, ii), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, ii, ui)
      }
    }
    class Ii extends Wi {
      constructor(ii) {
        if (super(), !ei.c.includes(ii)) throw new TypeError(`Invalid audio codec '${ii}'. Must be one of: ${ei.c.join(", ")}.`);
        this._codec = ii
      }
    }
    class vi extends Ii {
      constructor(ii) {
        super(ii)
      }
      add(ii, ui) {
        if (!(ii instanceof Ri.b)) throw new TypeError("packet must be an EncodedPacket.");
        if (ii.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== ui && (!ui || "object" !== typeof ui)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, ii, ui)
      }
    }
    class Si extends Wi {
      constructor(ii) {
        if (super(), !ei.n.includes(ii)) throw new TypeError(`Invalid subtitle codec '${ii}'. Must be one of: ${ei.n.join(", ")}.`);
        this._codec = ii
      }
    }
  },
  42859: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      f: () => Gi,
      j: () => Ri,
      n: () => li,
      p: () => mi,
      s: () => Ii
    });
    var ei = Ui(42853);
    class Ri {
      constructor(ii, ui) {
        if (this.data = ii, this.mimeType = ui, !(ii instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof ui) throw new TypeError("mimeType must be a string.")
      }
    }
    class Wi {
      constructor(ii, ui, Ui, ei) {
        if (this.data = ii, this.mimeType = ui, this.name = Ui, this.description = ei, !(ii instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== ui && "string" !== typeof ui) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Ui && "string" !== typeof Ui) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== ei && "string" !== typeof ei) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const mi = ii => {
        if (!ii || "object" !== typeof ii) throw new TypeError("tags must be an object.");
        if (void 0 !== ii.title && "string" !== typeof ii.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== ii.description && "string" !== typeof ii.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== ii.artist && "string" !== typeof ii.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== ii.album && "string" !== typeof ii.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== ii.albumArtist && "string" !== typeof ii.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== ii.trackNumber && (!Number.isInteger(ii.trackNumber) || ii.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== ii.tracksTotal && (!Number.isInteger(ii.tracksTotal) || ii.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== ii.discNumber && (!Number.isInteger(ii.discNumber) || ii.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== ii.discsTotal && (!Number.isInteger(ii.discsTotal) || ii.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== ii.genre && "string" !== typeof ii.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== ii.date && (!(ii.date instanceof Date) || Number.isNaN(ii.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== ii.beatsPerMinute && (!Number.isInteger(ii.beatsPerMinute) || ii.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== ii.lyrics && "string" !== typeof ii.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== ii.images) {
          if (!Array.isArray(ii.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const ui of ii.images) {
            if (!ui || "object" !== typeof ui) throw new TypeError("Each image in tags.images must be an object.");
            if (!(ui.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof ui.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(ui.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== ii.comment && "string" !== typeof ii.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== ii.raw) {
          if (!ii.raw || "object" !== typeof ii.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const ui of Object.values(ii.raw))
            if (null !== ui && "string" !== typeof ui && (!Array.isArray(ui) || !ui.every((ii => "string" === typeof ii))) && !(ui instanceof Uint8Array) && !(ui instanceof Ri) && !(ui instanceof Wi) && !(0, ei.Yb)(ui)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      li = ii => void 0 === ii.title && void 0 === ii.description && void 0 === ii.artist && void 0 === ii.album && void 0 === ii.albumArtist && void 0 === ii.trackNumber && void 0 === ii.tracksTotal && void 0 === ii.discNumber && void 0 === ii.discsTotal && void 0 === ii.genre && void 0 === ii.beatsPerMinute && void 0 === ii.date && void 0 === ii.lyrics && (!ii.images || 0 === ii.images.length) && void 0 === ii.comment && (void 0 === ii.raw || 0 === Object.keys(ii.raw).length),
      Gi = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Ii = ii => {
        if (!ii || "object" !== typeof ii) throw new TypeError("disposition must be an object.");
        if (void 0 !== ii.default && "boolean" !== typeof ii.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== ii.primary && "boolean" !== typeof ii.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== ii.forced && "boolean" !== typeof ii.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== ii.original && "boolean" !== typeof ii.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== ii.commentary && "boolean" !== typeof ii.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== ii.hearingImpaired && "boolean" !== typeof ii.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== ii.visuallyImpaired && "boolean" !== typeof ii.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42853: (ii, ui, Ui) => {
    function ei(ii) {
      if (!ii) throw new Error("Assertion failed.")
    }
    Ui.d(ui, {
      $c: () => bi,
      A: () => ku,
      Ac: () => mi,
      Ad: () => Oi,
      Db: () => Ou,
      E: () => ru,
      Eb: () => fi,
      Ec: () => qu,
      F: () => xi,
      Fc: () => eu,
      Gc: () => oi,
      Hc: () => di,
      I: () => ei,
      Ib: () => Zu,
      Ic: () => si,
      Jc: () => Ki,
      Kb: () => Qu,
      M: () => ci,
      N: () => tu,
      Nc: () => Si,
      Ob: () => Pu,
      Pc: () => iu,
      Q: () => yi,
      Qb: () => Wu,
      Qc: () => Ci,
      S: () => Gi,
      Sb: () => ji,
      Tb: () => Yi,
      Uc: () => Di,
      Vb: () => hu,
      Vc: () => cu,
      W: () => Ji,
      Yb: () => Au,
      Yc: () => Mi,
      _: () => ou,
      _b: () => Yu,
      b: () => Ni,
      bb: () => du,
      c: () => ni,
      cc: () => zi,
      cd: () => Ai,
      dd: () => ju,
      eb: () => Ei,
      f: () => Gu,
      gc: () => vu,
      gd: () => ri,
      hb: () => Xi,
      hc: () => gu,
      id: () => ki,
      j: () => au,
      jb: () => lu,
      jc: () => su,
      l: () => li,
      lb: () => Ii,
      ld: () => xu,
      nc: () => Qi,
      nd: () => Ti,
      od: () => ti,
      p: () => Hi,
      pb: () => Fi,
      q: () => Wi,
      qc: () => wi,
      qd: () => Tu,
      rc: () => Xu,
      s: () => mu,
      t: () => Vi,
      tb: () => uu,
      tc: () => Bi,
      td: () => nu,
      u: () => gi,
      w: () => Li,
      wb: () => ai,
      wc: () => Zi,
      xd: () => Fu,
      zb: () => Uu
    });
    const Ri = Math.PI / 180,
      Wi = 180 / Math.PI,
      mi = ii => {
        const ui = (ii % 360 + 360) % 360;
        if (0 === ui || 90 === ui || 180 === ui || 270 === ui) return ui;
        throw new Error(`Invalid rotation ${ii}.`)
      },
      li = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Gi = (ii, ui, Ui) => {
        const [ei, Ri, , Wi, mi] = ii, li = Math.abs(ei) * ui + Math.abs(Wi) * Ui, Gi = Math.abs(Ri) * ui + Math.abs(mi) * Ui;
        return Zi(Zi(Pi(-ui / 2, -Ui / 2), ii), Pi(li / 2, Gi / 2))
      },
      Ii = ii => {
        const [ui, Ui] = ii, ei = Math.atan2(Ui, vi(ii) ? -ui : ui);
        return mi(Ci(ei * Wi, 90))
      },
      vi = ii => {
        const [ui, Ui, , ei, Ri] = ii;
        return ui * Ri - Ui * ei < 0
      },
      Si = ii => {
        const ui = ii * Ri,
          Ui = Math.round(Math.cos(ui)),
          ei = Math.round(Math.sin(ui));
        return [Ui, ei, 0, -ei, Ui, 0, 0, 0, 1]
      },
      Pi = (ii, ui) => [1, 0, 0, 0, 1, 0, ii, ui, 1],
      Di = (ii, ui) => [ii, 0, 0, 0, ui, 0, 0, 0, 1],
      Zi = (ii, ui) => {
        const Ui = new Array(9);
        for (let ei = 0; ei < 3; ei++)
          for (let Ri = 0; Ri < 3; Ri++) Ui[3 * ei + Ri] = ii[3 * ei] * ui[Ri] + ii[3 * ei + 1] * ui[3 + Ri] + ii[3 * ei + 2] * ui[6 + Ri];
        return Ui
      },
      Xi = (ii, ui, Ui, ei) => ({
        rotation: mi(ii + (ui ? -Ui : Ui)),
        flip: ui !== ei
      }),
      Qi = ii => ii && ii[ii.length - 1],
      zi = ii => ii >= 0 && ii < 2 ** 32,
      Yi = ii => ii >= -(2 ** 31) && ii < 2 ** 31,
      di = ii => {
        let ui = 0;
        for (; 0 === ii.readBits(1) && ui < 32;) ui++;
        if (ui >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << ui) - 1 + ii.readBits(ui)
      },
      si = ii => {
        const ui = di(ii);
        return 0 === (1 & ui) ? -(ui >> 1) : ui + 1 >> 1
      },
      Oi = (ii, ui, Ui, ei) => {
        for (let Ri = ui; Ri < Ui; Ri++) {
          const ui = Math.floor(Ri / 8);
          let Wi = ii[ui];
          const mi = 7 - (7 & Ri);
          Wi &= ~(1 << mi), Wi |= (ei & 1 << Ui - Ri - 1) >> Ui - Ri - 1 << mi, ii[ui] = Wi
        }
      },
      ti = ii => ii.constructor === Uint8Array ? ii : ArrayBuffer.isView(ii) ? new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength) : new Uint8Array(ii),
      Ti = ii => ii.constructor === DataView ? ii : ArrayBuffer.isView(ii) ? new DataView(ii.buffer, ii.byteOffset, ii.byteLength) : new DataView(ii),
      qi = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const ui = new Uint8Array(3 * ii.length);
          let Ui = 0;
          for (let ei = 0; ei < ii.length; ei++) {
            let Ri = ii.charCodeAt(ei);
            if (Ri < 128) ui[Ui++] = Ri;
            else if (Ri < 2048) ui[Ui++] = 192 | Ri >> 6, ui[Ui++] = 128 | 63 & Ri;
            else if (Ri < 55296 || Ri > 57343) ui[Ui++] = 224 | Ri >> 12, ui[Ui++] = 128 | Ri >> 6 & 63, ui[Ui++] = 128 | 63 & Ri;
            else {
              const Wi = ei + 1 < ii.length ? ii.charCodeAt(ei + 1) : 0;
              Ri < 56320 && Wi >= 56320 && Wi <= 57343 ? (Ri = 65536 + (Ri - 55296 << 10) + (Wi - 56320), ei++, ui[Ui++] = 240 | Ri >> 18, ui[Ui++] = 128 | Ri >> 12 & 63, ui[Ui++] = 128 | Ri >> 6 & 63, ui[Ui++] = 128 | 63 & Ri) : (ui[Ui++] = 239, ui[Ui++] = 191, ui[Ui++] = 189)
            }
          }
          return ui.slice(0, Ui)
        }
      },
      gi = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const ui = ii.trim().toLowerCase();
          if ("utf-8" === ui || "utf8" === ui || "unicode-1-1-utf-8" === ui) this.encoding = "utf-8";
          else if ("utf-16le" === ui || "utf-16" === ui) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== ui) throw new RangeError(`The encoding label provided ('${ii}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(ii) {
          const ui = ii ? ti(ii) : new Uint8Array(0),
            Ui = [];
          if ("utf-8" === this.encoding) {
            let ii = ui.length >= 3 && 239 === ui[0] && 187 === ui[1] && 191 === ui[2] ? 3 : 0;
            for (; ii < ui.length;) {
              const ei = ui[ii];
              if (ei < 128) {
                Ui.push(ei), ii++;
                continue
              }
              let Ri, Wi;
              if (ei >= 194 && ei < 224) Ri = 1, Wi = 31 & ei;
              else if (ei >= 224 && ei < 240) Ri = 2, Wi = 15 & ei;
              else {
                if (!(ei >= 240 && ei < 245)) {
                  Ui.push(65533), ii++;
                  continue
                }
                Ri = 3, Wi = 7 & ei
              }
              let mi = 224 === ei ? 160 : 240 === ei ? 144 : 128,
                li = 237 === ei ? 159 : 244 === ei ? 143 : 191,
                Gi = 1;
              for (; Gi <= Ri; Gi++) {
                const Ui = ii + Gi < ui.length ? ui[ii + Gi] : 0;
                if (Ui < mi || Ui > li) break;
                Wi = Wi << 6 | 63 & Ui, mi = 128, li = 191
              }
              ii += Gi, Gi <= Ri ? Ui.push(65533) : Wi >= 65536 ? (Wi -= 65536, Ui.push(55296 | Wi >> 10, 56320 | 1023 & Wi)) : Ui.push(Wi)
            }
          } else {
            const ii = "utf-16le" === this.encoding,
              ei = ii ? 255 : 254,
              Ri = ii ? 254 : 255;
            let Wi = ui.length >= 2 && ui[0] === ei && ui[1] === Ri ? 2 : 0;
            for (; Wi + 1 < ui.length;) {
              const ei = ii ? ui[Wi] | ui[Wi + 1] << 8 : ui[Wi] << 8 | ui[Wi + 1];
              if (Wi += 2, ei >= 55296 && ei <= 56319) {
                const Ri = Wi + 1 < ui.length ? ii ? ui[Wi] | ui[Wi + 1] << 8 : ui[Wi] << 8 | ui[Wi + 1] : -1;
                Ri >= 56320 && Ri <= 57343 ? (Ui.push(ei, Ri), Wi += 2) : Ui.push(65533)
              } else ei >= 56320 && ei <= 57343 ? Ui.push(65533) : Ui.push(ei)
            }
            Wi < ui.length && Ui.push(65533)
          }
          let ei = "";
          for (let Ri = 0; Ri < Ui.length; Ri += 8192) ei += String.fromCharCode(...Ui.slice(Ri, Ri + 8192));
          return ei
        }
      },
      ri = new gi,
      ki = new qi,
      ji = ii => {
        for (let ui = 0; ui < ii.length; ui++) {
          if (ii.charCodeAt(ui) > 255) return !1
        }
        return !0
      },
      ni = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Vi = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Hi = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      Ei = ii => !ii || null == ii.primaries && null == ii.transfer && null == ii.matrix && null == ii.fullRange,
      fi = ii => ii instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ii instanceof SharedArrayBuffer || ArrayBuffer.isView(ii);
    class Ni {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let ii;
        const ui = new Promise((ui => {
            let Ui = !1;
            ii = () => {
              Ui || (ui(), this.pending--, Ui = !0)
            }
          })),
          Ui = this.currentPromise;
        return this.currentPromise = ui, this.pending++, await Ui, ii
      }
    }
    const yi = ii => [...ii].map((ii => ii.toString(16).padStart(2, "0"))).join(""),
      Ki = ii => (ii = (ii = (ii = (ii = (ii = ii >> 1 & 1431655765 | (1431655765 & ii) << 1) >> 2 & 858993459 | (858993459 & ii) << 2) >> 4 & 252645135 | (252645135 & ii) << 4) >> 8 & 16711935 | (16711935 & ii) << 8) >> 16 & 65535 | (65535 & ii) << 16) >>> 0,
      ci = (ii, ui, Ui) => {
        let ei = 0,
          Ri = ii.length - 1,
          Wi = -1;
        for (; ei <= Ri;) {
          const mi = ei + (Ri - ei + 1) / 2 | 0;
          Ui(ii[mi]) <= ui ? (Wi = mi, ei = mi + 1) : Ri = mi - 1
        }
        return Wi
      },
      oi = () => {
        let ii, ui;
        return {
          promise: new Promise(((Ui, ei) => {
            ii = Ui, ui = ei
          })),
          resolve: ii,
          reject: ui
        }
      },
      Fi = (ii, ui) => {
        for (let Ui = ii.length - 1; Ui >= 0; Ui--)
          if (ui(ii[Ui])) return Ui;
        return -1
      },
      xi = ii => {
        throw new Error(`Unexpected value: ${ii}`)
      },
      ai = (ii, ui, Ui) => {
        const ei = ii.getUint8(ui),
          Ri = ii.getUint8(ui + 1),
          Wi = ii.getUint8(ui + 2);
        return Ui ? ei | Ri << 8 | Wi << 16 : ei << 16 | Ri << 8 | Wi
      },
      Ai = (ii, ui, Ui, ei) => {
        Ui >>>= 0, Ui &= 16777215, ei ? (ii.setUint8(ui, 255 & Ui), ii.setUint8(ui + 1, Ui >>> 8 & 255), ii.setUint8(ui + 2, Ui >>> 16 & 255)) : (ii.setUint8(ui, Ui >>> 16 & 255), ii.setUint8(ui + 1, Ui >>> 8 & 255), ii.setUint8(ui + 2, 255 & Ui))
      },
      Mi = (ii, ui, Ui, ei) => {
        (Ui = Ji(Ui, -8388608, 8388607)) < 0 && (Ui = Ui + 16777216 & 16777215), Ai(ii, ui, Ui, ei)
      },
      bi = (ii, ui, Ui, ei) => {
        ei ? (ii.setUint32(ui + 0, Ui, !0), ii.setInt32(ui + 4, Math.floor(Ui / 2 ** 32), !0)) : (ii.setInt32(ui + 0, Math.floor(Ui / 2 ** 32), !0), ii.setUint32(ui + 4, Ui, !0))
      },
      Ji = (ii, ui, Ui) => Math.max(ui, Math.min(Ui, ii)),
      wi = (ii, ui, Ui) => ii + (ui - ii) * Ui,
      Bi = (ii, ui) => ii - Math.floor(ii / ui) * ui,
      Li = "und",
      Ci = (ii, ui) => Math.round(ii / ui) * ui,
      iu = (ii, ui) => Math.round(ii * ui) / ui,
      uu = (ii, ui) => Math.floor(ii * ui) / ui,
      Uu = ii => {
        let ui = 0;
        for (; ii;) ui++, ii >>= 1;
        return ui
      },
      eu = ii => {
        let ui = 0;
        for (; 0 !== ii;) ii &= ii - 1, ui++;
        return ui
      },
      Ru = /^[a-z]{3}$/,
      Wu = ii => Ru.test(ii),
      mu = 1e6 * (1 + Number.EPSILON),
      lu = (ii, ui) => {
        const Ui = ii < 0 ? -1 : 1;
        let ei = 0,
          Ri = 1,
          Wi = 1,
          mi = 0,
          li = ii = Math.abs(ii);
        for (;;) {
          const ii = Math.floor(li),
            Gi = ii * Wi + ei,
            Ii = ii * mi + Ri;
          if (Ii > ui) return {
            num: Ui * Wi,
            den: mi
          };
          if (ei = Wi, Ri = mi, Wi = Gi, mi = Ii, li = 1 / (li - ii), !isFinite(li)) break
        }
        return {
          num: Ui * Wi,
          den: mi
        }
      };
    class Gu {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(ii) {
        return this.currentPromise = this.currentPromise.then(ii)
      }
    }
    let Iu = null;
    const vu = () => null !== Iu ? Iu : Iu = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Su = null;
    const Pu = () => null !== Su ? Su : Su = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Du = null;
    const Zu = () => null !== Du ? Du : Du = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Xu = ii => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ii} is not available in this environment.` : `${ii} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Qu = ii => ii instanceof DOMException && "QuotaExceededError" === ii.name && /reclaimed/i.test(ii.message),
      zu = (async () => {})().constructor,
      Yu = ii => ii instanceof zu || ii instanceof Promise || "function" === typeof ii?.then,
      du = (ii, ui) => -1 !== ii ? ii : ui,
      su = function*(ii) {
        for (const ui in ii) {
          const Ui = ii[ui];
          void 0 !== Ui && (yield {
            key: ui,
            value: Ui
          })
        }
      },
      Ou = ii => {
        switch (ii.toLowerCase()) {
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
      tu = ii => {
        let ui = "";
        for (let Ui = 0; Ui < ii.length; Ui++) ui += String.fromCharCode(ii[Ui]);
        return btoa(ui)
      },
      Tu = (ii, ui) => {
        if (ii.length !== ui.length) return !1;
        for (let Ui = 0; Ui < ii.length; Ui++)
          if (ii[Ui] !== ui[Ui]) return !1;
        return !0
      },
      qu = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      hu = ii => "number" === typeof ii && !Number.isNaN(ii),
      gu = (ii, ui) => {
        if (ui.includes("://")) return ui;
        if (ii.includes("://")) {
          const ui = ii.indexOf("?"); - 1 !== ui && (ii = ii.slice(0, ui))
        }
        let Ui;
        if (ui.startsWith("/")) {
          const ei = ii.indexOf("://");
          if (-1 === ei) Ui = ui;
          else {
            const Ri = ii.indexOf("/", ei + 3);
            Ui = -1 === Ri ? ii + ui : ii.slice(0, Ri) + ui
          }
        } else {
          const ei = ii.lastIndexOf("/");
          Ui = -1 === ei ? ui : ii.slice(0, ei + 1) + ui
        }
        let ei = "";
        const Ri = Ui.indexOf("://");
        if (-1 !== Ri) {
          const ii = Ui.indexOf("/", Ri + 3); - 1 !== ii && (ei = Ui.slice(0, ii), Ui = Ui.slice(ii))
        }
        const Wi = Ui.split("/"),
          mi = [];
        for (const li of Wi) ".." === li ? mi.pop() : "." !== li && mi.push(li);
        return ei + mi.join("/")
      },
      ru = (ii, ui) => {
        let Ui = -1,
          ei = 1 / 0;
        for (let Ri = 0; Ri < ii.length; Ri++) {
          const Wi = ui(ii[Ri]);
          Wi < ei && (ei = Wi, Ui = Ri)
        }
        return Ui
      },
      ku = (ii, ui) => {
        let Ui = -1,
          ei = -1 / 0;
        for (let Ri = 0; Ri < ii.length; Ri++) {
          const Wi = ui(ii[Ri]);
          Wi > ei && (ei = Wi, Ui = Ri)
        }
        return Ui
      },
      ju = ii => {
        ei(Number.isInteger(ii.num)), ei(Number.isInteger(ii.den)), ei(0 !== ii.den);
        let ui = Math.abs(ii.num),
          Ui = Math.abs(ii.den);
        for (; 0 !== Ui;) {
          const ii = ui % Ui;
          ui = Ui, Ui = ii
        }
        const Ri = ui || 1;
        return {
          num: ii.num / Ri,
          den: ii.den / Ri
        }
      },
      nu = (ii, ui) => {
        if ("object" !== typeof ii || !ii) throw new TypeError(`${ui} must be an object.`);
        if (!Number.isInteger(ii.left) || ii.left < 0) throw new TypeError(`${ui}.left must be a non-negative integer.`);
        if (!Number.isInteger(ii.top) || ii.top < 0) throw new TypeError(`${ui}.top must be a non-negative integer.`);
        if (!Number.isInteger(ii.width) || ii.width < 0) throw new TypeError(`${ui}.width must be a non-negative integer.`);
        if (!Number.isInteger(ii.height) || ii.height < 0) throw new TypeError(`${ui}.height must be a non-negative integer.`)
      };
    let Vu, Hu = 1;
    const Eu = new Map,
      fu = new Map,
      Nu = () => "undefined" === typeof window,
      yu = () => {
        const ii = new Map,
          ui = new Map;
        self.onmessage = Ui => {
          const ei = Ui.data;
          switch (ei.type) {
            case "set-timeout": {
              const ui = setTimeout((() => {
                ii.delete(ei.timerId), self.postMessage({
                  type: "fire",
                  timerId: ei.timerId
                })
              }), ei.delay);
              ii.set(ei.timerId, ui)
            }
            break;
            case "set-interval": {
              const ii = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: ei.timerId
                })
              }), ei.delay);
              ui.set(ei.timerId, ii)
            }
            break;
            case "clear-timeout": {
              const ui = ii.get(ei.timerId);
              void 0 !== ui && (clearTimeout(ui), ii.delete(ei.timerId))
            }
            break;
            case "clear-interval": {
              const ii = ui.get(ei.timerId);
              void 0 !== ii && (clearInterval(ii), ui.delete(ei.timerId))
            }
          }
        }
      },
      Ku = () => {
        if (Vu) return Vu;
        const ii = `(${yu.toString()})();`,
          ui = URL.createObjectURL(new Blob([ii], {
            type: "text/javascript"
          }));
        return Vu = new Worker(ui), URL.revokeObjectURL(ui), Vu.onmessage = ii => {
          const ui = ii.data,
            Ui = Eu.get(ui.timerId);
          if (Ui) return Eu.delete(ui.timerId), void Ui();
          const ei = fu.get(ui.timerId);
          ei && ei()
        }, Vu
      },
      cu = (ii, ui) => {
        if (Nu()) return {
          id: setInterval(ii, ui)
        };
        const Ui = Hu++;
        return fu.set(Ui, (() => {
          ii()
        })), Ku().postMessage({
          type: "set-interval",
          timerId: Ui,
          delay: ui
        }), {
          id: Ui
        }
      },
      ou = ii => {
        Nu() ? clearInterval(ii.id) : (ei("number" === typeof ii.id), fu.delete(ii.id), Ku().postMessage({
          type: "clear-interval",
          timerId: ii.id
        }))
      },
      Fu = ii => new Promise((ui => setTimeout(ui, ii))),
      xu = ii => Array.isArray(ii) ? ii : [ii];
    class au {
      constructor() {
        this._listeners = new Map
      }
      on(ii, ui, Ui) {
        this._listeners.has(ii) || this._listeners.set(ii, new Set);
        const ei = {
          fn: ui,
          once: Ui?.once ?? !1
        };
        return this._listeners.get(ii).add(ei), () => {
          this._listeners.get(ii)?.delete(ei)
        }
      }
      _emit() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        const [ei, Ri] = ui, Wi = this._listeners.get(ei);
        if (Wi)
          for (const li of Wi) {
            try {
              li.fn(Ri)
            } catch (mi) {
              console.error(mi)
            }
            li.once && Wi.delete(li)
          }
      }
    }
    const Au = ii => null !== ii && "object" === typeof ii && Object.getPrototypeOf(ii) === Object.prototype && Object.values(ii).every((ii => "string" === typeof ii))
  },
  42863: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => KU,
      f: () => cU,
      i: () => yU,
      j: () => fU,
      k: () => FU
    });
    var ei = Ui(42871),
      Ri = Ui(42885);
    var Wi;
    ! function(ii) {
      ii[ii.FrameCount = 1] = "FrameCount", ii[ii.FileSize = 2] = "FileSize", ii[ii.Toc = 4] = "Toc"
    }(Wi || (Wi = {}));
    var mi = Ui(42896),
      li = Ui(42853);
    class Gi {
      constructor(ii, ui, Ui, ei, Ri) {
        this.bytes = ii, this.view = ui, this.offset = Ui, this.start = ei, this.end = Ri, this.bufferPos = ei - Ui
      }
      static tempFromBytes(ii) {
        return new Gi(ii, (0, li.nd)(ii), 0, 0, ii.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(ii) {
        this.bufferPos = ii - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(ii) {
        this.bufferPos += ii
      }
      slice(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - ii;
        if (ii < this.start || ii + ui > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Gi(this.bytes, this.view, this.offset, ii, ii + ui)
      }
    }
    const Ii = (ii, ui) => {
        if (ii.filePos < ii.start || ii.filePos + ui > ii.end) throw new RangeError(`Tried reading [${ii.filePos}, ${ii.filePos+ui}), but slice is [${ii.start}, ${ii.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      vi = (ii, ui) => {
        Ii(ii, ui);
        const Ui = ii.bytes.subarray(ii.bufferPos, ii.bufferPos + ui);
        return ii.bufferPos += ui, Ui
      };
    var Si, Pi;
    ! function(ii) {
      ii[ii.Unsynchronisation = 128] = "Unsynchronisation", ii[ii.ExtendedHeader = 64] = "ExtendedHeader", ii[ii.ExperimentalIndicator = 32] = "ExperimentalIndicator", ii[ii.Footer = 16] = "Footer"
    }(Si || (Si = {})),
    function(ii) {
      ii[ii.ISO_8859_1 = 0] = "ISO_8859_1", ii[ii.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", ii[ii.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", ii[ii.UTF_8 = 3] = "UTF_8"
    }(Pi || (Pi = {}));
    var Di = Ui(42859);
    class Zi {
      constructor(ii) {
        this.mutex = new li.b, this.trackTimestampInfo = new WeakMap, this.output = ii
      }
      onTrackClose(ii) {}
      validateTimestamp(ii, ui, Ui) {
        let ei = this.trackTimestampInfo.get(ii);
        if (ei) {
          if (Ui && (ei.maxTimestampBeforeLastKeyPacket = ei.maxTimestamp), null !== ei.maxTimestampBeforeLastKeyPacket && ui < ei.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ui}s, but largest timestamp is ${ei.maxTimestampBeforeLastKeyPacket}s.`);
          ei.maxTimestamp = Math.max(ei.maxTimestamp, ui)
        } else {
          if (!Ui) throw new Error("First packet must be a key packet.");
          ei = {
            maxTimestamp: ui,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(ii, ei)
        }
      }
    }
    var Xi = Ui(42893),
      Qi = Ui(42877);
    var zi = Ui(42908),
      Yi = Ui(42904);
    class di {
      constructor(ii) {
        this.writer = ii, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(ii) {
        this.helperView.setUint32(0, ii, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(ii) {
        this.helperView.setUint32(0, Math.floor(ii / 2 ** 32), !1), this.helperView.setUint32(4, ii, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(ii) {
        for (let ui = 0; ui < ii.length; ui++) this.helperView.setUint8(ui % 8, ii.charCodeAt(ui)), ui % 8 === 7 && this.writer.write(this.helper);
        ii.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, ii.length % 8))
      }
      writeBox(ii) {
        if (this.offsets.set(ii, this.writer.getPos()), ii.contents && !ii.children) this.writeBoxHeader(ii, ii.size ?? ii.contents.byteLength + 8), this.writer.write(ii.contents);
        else {
          const ui = this.writer.getPos();
          if (this.writeBoxHeader(ii, 0), ii.contents && this.writer.write(ii.contents), ii.children)
            for (const Ri of ii.children) Ri && this.writeBox(Ri);
          const Ui = this.writer.getPos(),
            ei = ii.size ?? Ui - ui;
          this.writer.seek(ui), this.writeBoxHeader(ii, ei), this.writer.seek(Ui)
        }
      }
      writeBoxHeader(ii, ui) {
        this.writeU32(ii.largeSize ? 1 : ui), this.writeAscii(ii.type), ii.largeSize && this.writeU64(ui)
      }
      measureBoxHeader(ii) {
        return 8 + (ii.largeSize ? 8 : 0)
      }
      patchBox(ii) {
        const ui = this.offsets.get(ii);
        (0, li.I)(void 0 !== ui);
        const Ui = this.writer.getPos();
        this.writer.seek(ui), this.writeBox(ii), this.writer.seek(Ui)
      }
      measureBox(ii) {
        if (ii.contents && !ii.children) {
          return this.measureBoxHeader(ii) + ii.contents.byteLength
        } {
          let ui = this.measureBoxHeader(ii);
          if (ii.contents && (ui += ii.contents.byteLength), ii.children)
            for (const Ui of ii.children) Ui && (ui += this.measureBox(Ui));
          return ui
        }
      }
    }
    const si = new Uint8Array(8),
      Oi = new DataView(si.buffer),
      ti = ii => [(ii % 256 + 256) % 256],
      Ti = ii => (Oi.setUint16(0, ii, !1), [si[0], si[1]]),
      qi = ii => (Oi.setInt16(0, ii, !1), [si[0], si[1]]),
      gi = ii => (Oi.setUint32(0, ii, !1), [si[1], si[2], si[3]]),
      ri = ii => (Oi.setUint32(0, ii, !1), [si[0], si[1], si[2], si[3]]),
      ki = ii => (Oi.setInt32(0, ii, !1), [si[0], si[1], si[2], si[3]]),
      ji = ii => (Oi.setUint32(0, Math.floor(ii / 2 ** 32), !1), Oi.setUint32(4, ii, !1), [si[0], si[1], si[2], si[3], si[4], si[5], si[6], si[7]]),
      ni = ii => (Oi.setInt32(0, Math.floor(ii / 2 ** 32), !1), Oi.setUint32(4, ii, !1), [si[0], si[1], si[2], si[3], si[4], si[5], si[6], si[7]]),
      Vi = ii => (Oi.setInt16(0, 256 * ii, !1), [si[0], si[1]]),
      Hi = ii => (Oi.setInt32(0, 65536 * ii, !1), [si[0], si[1], si[2], si[3]]),
      Ei = ii => (Oi.setInt32(0, 2 ** 30 * ii, !1), [si[0], si[1], si[2], si[3]]),
      fi = (ii, ui) => {
        const Ui = [];
        let ei = ii;
        do {
          let ii = 127 & ei;
          ei >>= 7, Ui.length > 0 && (ii |= 128), Ui.push(ii), void 0 !== ui && ui--
        } while (ei > 0 || ui);
        return Ui.reverse()
      },
      Ni = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ui = Array(ii.length).fill(null).map(((ui, Ui) => ii.charCodeAt(Ui)));
        return ui && Ui.push(0), Ui
      },
      yi = ii => [Hi(ii[0]), Hi(ii[1]), Ei(ii[2]), Hi(ii[3]), Hi(ii[4]), Ei(ii[5]), Hi(ii[6]), Hi(ii[7]), Ei(ii[8])],
      Ki = (ii, ui, Ui) => ({
        type: ii,
        contents: ui && new Uint8Array(ui.flat(10)),
        children: Ui
      }),
      ci = (ii, ui, Ui, ei, Ri) => Ki(ii, [ti(ui), gi(Ui), ei ?? []], Ri),
      oi = () => Ki("styp", [Ni("iso5"), ri(0), Ni("iso5"), Ni("iso6"), Ni("mp41"), Ni("cmfc"), Ni("dash")]),
      Fi = (ii, ui) => {
        const Ui = Math.max(0, ii.minWrittenTimestamp);
        let ei = Math.max(0, ii.maxWrittenEndTimestamp - Ui);
        return Number.isFinite(ei) || (ei = 0), ci("sidx", 1, 0, [ri(1), ri(PU), ji(ZU(Ui, PU)), ji(0), Ti(0), Ti(1), ri(2147483647 & ui), ri(ZU(ei, PU)), ri(0)])
      },
      xi = ii => ({
        type: "mdat",
        largeSize: ii
      }),
      ai = ii => Ki("moov", void 0, [Ai(ii.creationTime, ii.trackDatas), ...ii.trackDatas.map((ui => Mi(ui, ii.creationTime))), ii.isFragmented ? Hu(ii.trackDatas) : null, Ju(ii)]),
      Ai = (ii, ui) => {
        const Ui = Math.max(0, ...ui.map((ii => Math.max(0, ZU(XU(ii), PU) + ZU(ii.startTimestampOffset ?? 0, PU))))),
          ei = Math.max(0, ...ui.map((ii => ii.track.id))) + 1,
          Ri = !(0, li.cc)(ii) || !(0, li.cc)(Ui),
          Wi = Ri ? ji : ri;
        return ci("mvhd", +Ri, 0, [Wi(ii), Wi(ii), ri(PU), Wi(Ui), Hi(1), Vi(1), Array(10).fill(0), yi(li.l), Array(24).fill(0), ri(ei)])
      },
      Mi = (ii, ui) => {
        const Ui = DU(ii),
          ei = null !== ii.startTimestampOffset && 0 !== ii.startTimestampOffset;
        return Ki("trak", void 0, [bi(ii, ui), ei ? Ji(ii) : null, wi(ii, ui), void 0 !== Ui.name ? Ki("udta", void 0, [Ki("name", [...li.id.encode(Ui.name)])]) : null])
      },
      bi = (ii, ui) => {
        const Ui = Math.max(0, ZU(XU(ii), PU) + ZU(ii.startTimestampOffset ?? 0, PU)),
          ei = !(0, li.cc)(ui) || !(0, li.cc)(Ui),
          Ri = ei ? ji : ri;
        let Wi;
        if ("video" === ii.type && ii.track.metadata.transformationMatrix) Wi = ii.track.metadata.transformationMatrix;
        else if ("video" === ii.type) {
          const {
            rotation: ui,
            flip: Ui
          } = ii.track.metadata, ei = (0, li.wc)((0, li.Nc)(ui ?? 0), (0, li.Uc)(Ui ? -1 : 1, 1));
          Wi = (0, li.S)(ei, ii.info.width, ii.info.height)
        } else Wi = li.l;
        let mi = 2;
        !1 !== ii.track.metadata.disposition?.default && (mi |= 1);
        const Gi = "video" === ii.type ? 0 : "audio" === ii.type ? 1 : "subtitle" === ii.type ? 2 : (0, li.F)(ii);
        return ci("tkhd", +ei, mi, [Ri(ui), Ri(ui), ri(ii.track.id), ri(0), Ri(Ui), Array(8).fill(0), Ti(0), Ti(Gi), Vi("audio" === ii.type ? 1 : 0), Ti(0), yi(Wi), Hi("video" === ii.type ? ii.info.width : 0), Hi("video" === ii.type ? ii.info.height : 0)])
      },
      Ji = ii => {
        const ui = ii.startTimestampOffset;
        if ((0, li.I)(null !== ui), ui > 0) {
          const Ui = ZU(ui, PU),
            ei = ZU(XU(ii), PU),
            Ri = !(0, li.cc)(Ui) || !(0, li.cc)(ei),
            Wi = Ri ? ji : ri,
            mi = Ri ? ni : ki;
          return Ki("edts", void 0, [ci("elst", Ri ? 1 : 0, 0, [ri(2), Wi(Ui), mi(-1), Hi(1), Wi(ei), mi(0), Hi(1)])])
        } {
          const Ui = ZU(-ui, ii.timescale),
            ei = Math.max(0, ZU(XU(ii), PU) + ZU(ui, PU)),
            Ri = !(0, li.Tb)(Ui) || !(0, li.cc)(ei),
            Wi = Ri ? ji : ri,
            mi = Ri ? ni : ki;
          return Ki("edts", void 0, [ci("elst", Ri ? 1 : 0, 0, [ri(1), Wi(ei), mi(Ui), Hi(1)])])
        }
      },
      wi = (ii, ui) => Ki("mdia", void 0, [Bi(ii, ui), iu(!0, Li[ii.type], Ci[ii.type]), uu(ii)]),
      Bi = (ii, ui) => {
        const Ui = ZU(XU(ii), ii.timescale),
          ei = !(0, li.cc)(ui) || !(0, li.cc)(Ui),
          Ri = ei ? ji : ri;
        return ci("mdhd", +ei, 0, [Ri(ui), Ri(ui), ri(ii.timescale), Ri(Ui), Ti(GU(ii.track.metadata.languageCode ?? li.w)), Ti(0)])
      },
      Li = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Ci = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      iu = function(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return ci("hdlr", 0, 0, [ii ? Ni("mhlr") : ri(0), Ni(ui), Ni(ei), ri(0), ri(0), Ni(Ui, !0)])
      },
      uu = ii => Ki("minf", void 0, [Uu[ii.type](), eu(), mu(ii)]),
      Uu = {
        video: () => ci("vmhd", 0, 1, [Ti(0), Ti(0), Ti(0), Ti(0)]),
        audio: () => ci("smhd", 0, 0, [Ti(0), Ti(0)]),
        subtitle: () => ci("nmhd", 0, 0)
      },
      eu = () => Ki("dinf", void 0, [Ru()]),
      Ru = () => ci("dref", 0, 0, [ri(1)], [Wu()]),
      Wu = () => ci("url ", 0, 1),
      mu = ii => {
        const ui = ii.compositionTimeOffsetTable.length > 1 || ii.compositionTimeOffsetTable.some((ii => 0 !== ii.sampleCompositionTimeOffset));
        return Ki("stbl", void 0, [lu(ii), hu(ii), ui ? nu(ii) : null, ui ? Vu(ii) : null, ru(ii), ku(ii), ju(ii), gu(ii)])
      },
      lu = ii => {
        let ui;
        if ("video" === ii.type) ui = Gu(UU(ii.track.source._codec, ii.info.decoderConfig.codec), ii);
        else if ("audio" === ii.type) {
          const Ui = RU(ii.track.source._codec, ii.info.decoderConfig.codec, ii.muxer.isQuickTime);
          (0, li.I)(Ui), ui = Du(Ui, ii)
        } else "subtitle" === ii.type && (ui = qu(mU[ii.track.source._codec], ii));
        return (0, li.I)(ui), ci("stsd", 0, 0, [ri(1)], [ui])
      },
      Gu = (ii, ui) => Ki(ii, [Array(6).fill(0), Ti(1), Ti(0), Ti(0), Array(12).fill(0), Ti(ui.info.width), Ti(ui.info.height), ri(4718592), ri(4718592), ri(0), Ti(1), ti(Yi.c.length), Ni(Yi.c), Array(31 - Yi.c.length).fill(0), Ti(ui.info.hasAlphaChannel ? 32 : 24), qi(65535)], [eU[ui.track.source._codec]?.(ui) ?? null, vu(ui), (0, li.eb)(ui.info.decoderConfig.colorSpace) ? null : Su(ui), Iu(ui)]),
      Iu = ii => 0 === ii.avgBitrate && 0 === ii.maxBitrate ? null : Ki("btrt", [ri(0), ri(ii.maxBitrate), ri(ii.avgBitrate)]),
      vu = ii => ii.info.pixelAspectRatio.num === ii.info.pixelAspectRatio.den ? null : Ki("pasp", [ri(ii.info.pixelAspectRatio.num), ri(ii.info.pixelAspectRatio.den)]),
      Su = ii => {
        const ui = ii.info.decoderConfig.colorSpace;
        return Ki("colr", [Ni(ii.muxer.isQuickTime ? "nclc" : "nclx"), Ti(null != ui?.primaries ? li.c[ui.primaries] : 2), Ti(null != ui?.transfer ? li.t[ui.transfer] : 2), Ti(null != ui?.matrix ? li.p[ui.matrix] : 2), ii.muxer.isQuickTime ? [] : ti((ui?.fullRange ? 1 : 0) << 7)])
      },
      Pu = ii => {
        if (!ii.info.decoderConfig) return null;
        const ui = ii.info.decoderConfig,
          Ui = ui.codec.split("."),
          ei = Number(Ui[1]),
          Ri = Number(Ui[2]),
          Wi = (Number(Ui[3]) << 4) + ((Ui[4] ? Number(Ui[4]) : 1) << 1) + (Ui[8] ? Number(Ui[8]) : Number(ui.colorSpace?.fullRange ?? 0)),
          mi = Ui[5] ? Number(Ui[5]) : ui.colorSpace?.primaries ? li.c[ui.colorSpace.primaries] : 1,
          Gi = Ui[6] ? Number(Ui[6]) : ui.colorSpace?.transfer ? li.t[ui.colorSpace.transfer] : 1,
          Ii = Ui[7] ? Number(Ui[7]) : ui.colorSpace?.matrix ? li.p[ui.colorSpace.matrix] : 1;
        return ci("vpcC", 1, 0, [ti(ei), ti(Ri), ti(Wi), ti(mi), ti(Gi), ti(Ii), Ti(0)])
      },
      Du = (ii, ui) => {
        let Ui, ei = 0,
          Wi = 16;
        const mi = Ri.j.includes(ui.track.source._codec);
        if (mi) {
          const ii = ui.track.source._codec,
            {
              sampleSize: Ui
            } = (0, Ri.Q)(ii);
          Wi = 8 * Ui, Wi > 16 && (ei = 1)
        }
        if (ui.muxer.isQuickTime && (ei = 1), 0 === ei) Ui = [Array(6).fill(0), Ti(1), Ti(ei), Ti(0), ri(0), Ti(ui.info.numberOfChannels), Ti(Wi), Ti(0), Ti(0), Ti(ui.info.sampleRate < 65536 ? ui.info.sampleRate : 0), Ti(0)];
        else {
          const ii = mi ? 0 : -2;
          Ui = [Array(6).fill(0), Ti(1), Ti(ei), Ti(0), ri(0), Ti(ui.info.numberOfChannels), Ti(Math.min(Wi, 16)), qi(ii), Ti(0), Ti(ui.info.sampleRate < 65536 ? ui.info.sampleRate : 0), Ti(0), mi ? [ri(1), ri(Wi / 8), ri(ui.info.numberOfChannels * Wi / 8)] : [ri(0), ri(0), ri(0)], ri(2)]
        }
        return Ki(ii, Ui, [WU(ui.track.source._codec, ui.muxer.isQuickTime)?.(ui) ?? null, Iu(ui)])
      },
      Zu = ii => {
        let ui;
        switch (ii.track.source._codec) {
          case "aac":
            ui = 64;
            break;
          case "mp3":
            ui = 107;
            break;
          case "vorbis":
            ui = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${ii.track.source._codec}`)
        }
        let Ui = [...ti(ui), ...ti(21), ...gi(0), ...ri(ii.maxBitrate), ...ri(ii.avgBitrate)];
        if (ii.info.decoderConfig.description) {
          const ui = (0, li.od)(ii.info.decoderConfig.description);
          Ui = [...Ui, ...ti(5), ...fi(ui.byteLength), ...ui]
        }
        return Ui = [...Ti(1), ...ti(0), ...ti(4), ...fi(Ui.length), ...Ui, ...ti(6), ...ti(1), ...ti(2)], Ui = [...ti(3), ...fi(Ui.length), ...Ui], ci("esds", 0, 0, Ui)
      },
      Xu = ii => Ki("wave", void 0, [Qu(ii), zu(ii), Ki("\0\0\0\0")]),
      Qu = ii => Ki("frma", [Ni(RU(ii.track.source._codec, ii.info.decoderConfig.codec, ii.muxer.isQuickTime))]),
      zu = ii => {
        const {
          littleEndian: ui
        } = (0, Ri.Q)(ii.track.source._codec);
        return Ki("enda", [Ti(+ui)])
      },
      Yu = ii => {
        let ui = ii.info.numberOfChannels,
          Ui = 3840,
          ei = ii.info.sampleRate,
          Ri = 0,
          Wi = 0,
          mi = new Uint8Array(0);
        const Gi = ii.info.decoderConfig?.description;
        if (Gi) {
          (0, li.I)(Gi.byteLength >= 18);
          const ii = (0, li.od)(Gi),
            Ii = (0, Xi.jb)(ii);
          ui = Ii.outputChannelCount, Ui = Ii.preSkip, ei = Ii.inputSampleRate, Ri = Ii.outputGain, Wi = Ii.channelMappingFamily, Ii.channelMappingTable && (mi = Ii.channelMappingTable)
        }
        return Ki("dOps", [ti(0), ti(ui), Ti(Ui), ri(ei), qi(Ri), ti(Wi), ...mi])
      },
      du = ii => {
        const ui = ii.info.decoderConfig?.description;
        (0, li.I)(ui);
        const Ui = (0, li.od)(ui);
        return ci("dfLa", 0, 0, [...Ui.subarray(4)])
      },
      su = ii => {
        const {
          littleEndian: ui,
          sampleSize: Ui
        } = (0, Ri.Q)(ii.track.source._codec);
        return ci("pcmC", 0, 0, [ti(+ui), ti(8 * Ui)])
      },
      Ou = ii => {
        (0, li.I)(ii.info.primingPacket);
        const ui = (0, Xi.Z)(ii.info.primingPacket.data);
        if (!ui) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Ui = new Uint8Array(3),
          ei = new Qi.d(Ui);
        return ei.writeBits(2, ui.fscod), ei.writeBits(5, ui.bsid), ei.writeBits(3, ui.bsmod), ei.writeBits(3, ui.acmod), ei.writeBits(1, ui.lfeon), ei.writeBits(5, ui.bitRateCode), ei.writeBits(5, 0), Ki("dac3", [...Ui])
      },
      tu = ii => {
        (0, li.I)(ii.info.primingPacket);
        const ui = (0, Xi.db)(ii.info.primingPacket.data);
        if (!ui) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Ui = 16;
        for (const mi of ui.substreams) Ui += 23, mi.numDepSub > 0 ? Ui += 9 : Ui += 1;
        const ei = Math.ceil(Ui / 8),
          Ri = new Uint8Array(ei),
          Wi = new Qi.d(Ri);
        Wi.writeBits(13, ui.dataRate), Wi.writeBits(3, ui.substreams.length - 1);
        for (const mi of ui.substreams) Wi.writeBits(2, mi.fscod), Wi.writeBits(5, mi.bsid), Wi.writeBits(1, 0), Wi.writeBits(1, 0), Wi.writeBits(3, mi.bsmod), Wi.writeBits(3, mi.acmod), Wi.writeBits(1, mi.lfeon), Wi.writeBits(3, 0), Wi.writeBits(4, mi.numDepSub), mi.numDepSub > 0 ? Wi.writeBits(9, mi.chanLoc) : Wi.writeBits(1, 0);
        return Ki("dec3", [...Ri])
      },
      Tu = ii => {
        (0, li.I)(ii.info.primingPacket);
        const ui = (0, Xi.bb)(ii.info.primingPacket.data);
        if (!ui) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Ki("ddts", [...(0, Xi.n)(ui)])
      },
      qu = (ii, ui) => Ki(ii, [Array(6).fill(0), Ti(1)], [lU[ui.track.source._codec](ui), Iu(ui)]),
      hu = ii => ci("stts", 0, 0, [ri(ii.timeToSampleTable.length), ii.timeToSampleTable.map((ii => [ri(ii.sampleCount), ri(ii.sampleDelta)]))]),
      gu = ii => {
        if (ii.samples.every((ii => "key" === ii.type))) return null;
        const ui = [...ii.samples.entries()].filter((ii => {
          let [, ui] = ii;
          return "key" === ui.type
        }));
        return ci("stss", 0, 0, [ri(ui.length), ui.map((ii => {
          let [ui] = ii;
          return ri(ui + 1)
        }))])
      },
      ru = ii => ci("stsc", 0, 0, [ri(ii.compactlyCodedChunkTable.length), ii.compactlyCodedChunkTable.map((ii => [ri(ii.firstChunk), ri(ii.samplesPerChunk), ri(1)]))]),
      ku = ii => {
        if ("audio" === ii.type && ii.info.requiresPcmTransformation) {
          const {
            sampleSize: ui
          } = (0, Ri.Q)(ii.track.source._codec);
          return ci("stsz", 0, 0, [ri(ui * ii.info.numberOfChannels), ri(ii.samples.reduce(((ui, Ui) => ui + ZU(Ui.duration, ii.timescale)), 0))])
        }
        return ci("stsz", 0, 0, [ri(0), ri(ii.samples.length), ii.samples.map((ii => ri(ii.size)))])
      },
      ju = ii => ii.finalizedChunks.length > 0 && (0, li.nc)(ii.finalizedChunks).offset >= 2 ** 32 ? ci("co64", 0, 0, [ri(ii.finalizedChunks.length), ii.finalizedChunks.map((ii => ji(ii.offset)))]) : ci("stco", 0, 0, [ri(ii.finalizedChunks.length), ii.finalizedChunks.map((ii => ri(ii.offset)))]),
      nu = ii => ci("ctts", 1, 0, [ri(ii.compositionTimeOffsetTable.length), ii.compositionTimeOffsetTable.map((ii => [ri(ii.sampleCount), ki(ii.sampleCompositionTimeOffset)]))]),
      Vu = ii => {
        let ui = 1 / 0,
          Ui = -1 / 0,
          ei = 1 / 0,
          Ri = -1 / 0;
        (0, li.I)(ii.compositionTimeOffsetTable.length > 0), (0, li.I)(ii.samples.length > 0);
        for (let mi = 0; mi < ii.compositionTimeOffsetTable.length; mi++) {
          const ei = ii.compositionTimeOffsetTable[mi];
          ui = Math.min(ui, ei.sampleCompositionTimeOffset), Ui = Math.max(Ui, ei.sampleCompositionTimeOffset)
        }
        for (let mi = 0; mi < ii.samples.length; mi++) {
          const ui = ii.samples[mi];
          ei = Math.min(ei, ZU(ui.timestamp, ii.timescale)), Ri = Math.max(Ri, ZU(ui.timestamp + ui.duration, ii.timescale))
        }
        const Wi = Math.max(-ui, 0);
        return Ri >= 2 ** 31 ? null : ci("cslg", 0, 0, [ki(Wi), ki(ui), ki(Ui), ki(ei), ki(Ri)])
      },
      Hu = ii => Ki("mvex", void 0, ii.map(Eu)),
      Eu = ii => ci("trex", 0, 0, [ri(ii.track.id), ri(1), ri(0), ri(0), ri(0)]),
      fu = (ii, ui) => Ki("moof", void 0, [Nu(ii), ...ui.map(Ku)]),
      Nu = ii => ci("mfhd", 0, 0, [ri(ii)]),
      yu = ii => {
        let ui = 0,
          Ui = 0;
        const ei = "delta" === ii.type;
        return Ui |= +ei, ui |= ei ? 1 : 2, ui << 24 | Ui << 16
      },
      Ku = ii => Ki("traf", void 0, [cu(ii), ou(ii), Fu(ii)]),
      cu = ii => {
        (0, li.I)(ii.currentChunk);
        let ui = 0;
        ui |= 8, ui |= 16, ui |= 32, ui |= 131072;
        const Ui = ii.currentChunk.samples[1] ?? ii.currentChunk.samples[0],
          ei = {
            duration: Ui.timescaleUnitsToNextSample,
            size: Ui.size,
            flags: yu(Ui)
          };
        return ci("tfhd", 0, 131128, [ri(ii.track.id), ri(ei.duration), ri(ei.size), ri(ei.flags)])
      },
      ou = ii => ((0, li.I)(ii.currentChunk), ci("tfdt", 1, 0, [ji(ZU(ii.currentChunk.startTimestamp, ii.timescale))])),
      Fu = ii => {
        (0, li.I)(ii.currentChunk);
        const ui = ii.currentChunk.samples.map((ii => ii.timescaleUnitsToNextSample)),
          Ui = ii.currentChunk.samples.map((ii => ii.size)),
          ei = ii.currentChunk.samples.map(yu),
          Ri = ii.currentChunk.samples.map((ui => ZU(ui.timestamp - ui.decodeTimestamp, ii.timescale))),
          Wi = new Set(ui),
          mi = new Set(Ui),
          Gi = new Set(ei),
          Ii = new Set(Ri),
          vi = 2 === Gi.size && ei[0] !== ei[1],
          Si = Wi.size > 1,
          Pi = mi.size > 1,
          Di = !vi && Gi.size > 1,
          Zi = Ii.size > 1 || [...Ii].some((ii => 0 !== ii));
        let Xi = 0;
        return Xi |= 1, Xi |= 4 * +vi, Xi |= 256 * +Si, Xi |= 512 * +Pi, Xi |= 1024 * +Di, Xi |= 2048 * +Zi, ci("trun", 1, Xi, [ri(ii.currentChunk.samples.length), ri(ii.currentChunk.offset - ii.currentChunk.moofOffset || 0), vi ? ri(ei[0]) : [], ii.currentChunk.samples.map(((ii, Wi) => [Si ? ri(ui[Wi]) : [], Pi ? ri(Ui[Wi]) : [], Di ? ri(ei[Wi]) : [], Zi ? ki(Ri[Wi]) : []]))])
      },
      xu = ii => ci("tfra", 1, 0, [ri(ii.track.id), ri(63), ri(ii.finalizedChunks.length), ii.finalizedChunks.map((ui => [ji(ZU(ui.samples[0].timestamp, ii.timescale)), ji(ui.moofOffset), ri(ui.trafIndex + 1), ri(1), ri(1)]))]),
      au = () => ci("mfro", 0, 0, [ri(0)]),
      Au = () => Ki("vtte"),
      Mu = (ii, ui, Ui, ei, Ri) => Ki("vttc", void 0, [null !== Ri ? Ki("vsid", [ki(Ri)]) : null, null !== Ui ? Ki("iden", [...li.id.encode(Ui)]) : null, null !== ui ? Ki("ctim", [...li.id.encode((0, zi.f)(ui))]) : null, null !== ei ? Ki("sttg", [...li.id.encode(ei)]) : null, Ki("payl", [...li.id.encode(ii)])]),
      bu = ii => Ki("vtta", [...li.id.encode(ii)]),
      Ju = ii => {
        const ui = [],
          Ui = ii.format._options.metadataFormat ?? "auto",
          ei = ii.output._metadataTags;
        if ("mdir" === Ui || "auto" === Ui && !ii.isQuickTime) {
          const ii = Cu(ei);
          ii && ui.push(ii)
        } else if ("mdta" === Ui) {
          const ii = iU(ei);
          ii && ui.push(ii)
        } else("udta" === Ui || "auto" === Ui && ii.isQuickTime) && wu(ui, ii.output._metadataTags);
        return 0 === ui.length ? null : Ki("udta", void 0, ui)
      },
      wu = (ii, ui) => {
        for (const {
            key: Ui,
            value: ei
          }
          of(0, li.jc)(ui)) switch (Ui) {
          case "title":
            ii.push(Bu("\xa9nam", ei));
            break;
          case "description":
            ii.push(Bu("\xa9des", ei));
            break;
          case "artist":
            ii.push(Bu("\xa9ART", ei));
            break;
          case "album":
            ii.push(Bu("\xa9alb", ei));
            break;
          case "albumArtist":
            ii.push(Bu("albr", ei));
            break;
          case "genre":
            ii.push(Bu("\xa9gen", ei));
            break;
          case "date":
            ii.push(Bu("\xa9day", ei.toISOString().slice(0, 10)));
            break;
          case "comment":
            ii.push(Bu("\xa9cmt", ei));
            break;
          case "lyrics":
            ii.push(Bu("\xa9lyr", ei));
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
            (0, li.F)(Ui)
        }
        if (ui.raw)
          for (const Ui in ui.raw) {
            const ei = ui.raw[Ui];
            null == ei || 4 !== Ui.length || ii.some((ii => ii.type === Ui)) || ("string" === typeof ei ? ii.push(Bu(Ui, ei)) : ei instanceof Uint8Array && ii.push(Ki(Ui, Array.from(ei))))
          }
      },
      Bu = (ii, ui) => {
        const Ui = li.id.encode(ui);
        return Ki(ii, [Ti(Ui.length), Ti(GU("und")), Array.from(Ui)])
      },
      pu = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Lu = (ii, ui) => {
        const Ui = [];
        for (const {
            key: ei,
            value: Ri
          }
          of(0, li.jc)(ii)) switch (ei) {
          case "title":
            Ui.push({
              key: ui ? "title" : "\xa9nam",
              value: uU(Ri)
            });
            break;
          case "description":
            Ui.push({
              key: ui ? "description" : "\xa9des",
              value: uU(Ri)
            });
            break;
          case "artist":
            Ui.push({
              key: ui ? "artist" : "\xa9ART",
              value: uU(Ri)
            });
            break;
          case "album":
            Ui.push({
              key: ui ? "album" : "\xa9alb",
              value: uU(Ri)
            });
            break;
          case "albumArtist":
            Ui.push({
              key: ui ? "album_artist" : "aART",
              value: uU(Ri)
            });
            break;
          case "comment":
            Ui.push({
              key: ui ? "comment" : "\xa9cmt",
              value: uU(Ri)
            });
            break;
          case "genre":
            Ui.push({
              key: ui ? "genre" : "\xa9gen",
              value: uU(Ri)
            });
            break;
          case "beatsPerMinute":
            ui || Ui.push({
              key: "tmpo",
              value: Ki("data", [ri(21), ri(0), Ti(Ri)])
            });
            break;
          case "lyrics":
            Ui.push({
              key: ui ? "lyrics" : "\xa9lyr",
              value: uU(Ri)
            });
            break;
          case "date":
            Ui.push({
              key: ui ? "date" : "\xa9day",
              value: uU(Ri.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const ii of Ri) "coverFront" === ii.kind && Ui.push({
              key: "covr",
              value: Ki("data", [ri(pu[ii.mimeType] ?? 0), ri(0), Array.from(ii.data)])
            });
            break;
          case "trackNumber":
            if (ui) {
              const ui = void 0 !== ii.tracksTotal ? `${Ri}/${ii.tracksTotal}` : Ri.toString();
              Ui.push({
                key: "track",
                value: uU(ui)
              })
            } else Ui.push({
              key: "trkn",
              value: Ki("data", [ri(0), ri(0), Ti(0), Ti(Ri), Ti(ii.tracksTotal ?? 0), Ti(0)])
            });
            break;
          case "discNumber":
            ui || Ui.push({
              key: "disc",
              value: Ki("data", [ri(0), ri(0), Ti(0), Ti(Ri), Ti(ii.discsTotal ?? 0), Ti(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, li.F)(ei)
        }
        if (ii.raw)
          for (const ei in ii.raw) {
            const Ri = ii.raw[ei];
            null == Ri || !ui && 4 !== ei.length || Ui.some((ii => ii.key === ei)) || ("string" === typeof Ri ? Ui.push({
              key: ei,
              value: uU(Ri)
            }) : Ri instanceof Uint8Array ? Ui.push({
              key: ei,
              value: Ki("data", [ri(0), ri(0), Array.from(Ri)])
            }) : Ri instanceof Di.j && Ui.push({
              key: ei,
              value: Ki("data", [ri(pu[Ri.mimeType] ?? 0), ri(0), Array.from(Ri.data)])
            }))
          }
        return Ui
      },
      Cu = ii => {
        const ui = Lu(ii, !1);
        return 0 === ui.length ? null : ci("meta", 0, 0, void 0, [iu(!1, "mdir", "", "appl"), Ki("ilst", void 0, ui.map((ii => Ki(ii.key, void 0, [ii.value]))))])
      },
      iU = ii => {
        const ui = Lu(ii, !0);
        return 0 === ui.length ? null : Ki("meta", void 0, [iu(!1, "mdta", ""), ci("keys", 0, 0, [ri(ui.length)], ui.map((ii => Ki("mdta", [...li.id.encode(ii.key)])))), Ki("ilst", void 0, ui.map(((ii, ui) => {
          const Ui = String.fromCharCode(...ri(ui + 1));
          return Ki(Ui, void 0, [ii.value])
        })))])
      },
      uU = ii => Ki("data", [ri(1), ri(0), ...li.id.encode(ii)]),
      UU = (ii, ui) => {
        switch (ii) {
          case "avc":
            return ui.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return ui
        }
      },
      eU = {
        avc: ii => ii.info.decoderConfig && Ki("avcC", [...(0, li.od)(ii.info.decoderConfig.description)]),
        hevc: ii => ii.info.decoderConfig && Ki("hvcC", [...(0, li.od)(ii.info.decoderConfig.description)]),
        vp8: Pu,
        vp9: Pu,
        av1: ii => Ki("av1C", (0, Ri.C)(ii.info.decoderConfig.codec)),
        prores: null
      },
      RU = (ii, ui, Ui) => {
        switch (ii) {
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
            return ui
        }
        if (Ui) switch (ii) {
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
        } else switch (ii) {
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
      WU = (ii, ui) => {
        switch (ii) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Zu;
          case "opus":
            return Yu;
          case "flac":
            return du;
          case "ac3":
            return Ou;
          case "eac3":
            return tu;
          case "dts":
            return Tu
        }
        if (ui) switch (ii) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Xu
        } else switch (ii) {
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
            return su
        }
        return null
      },
      mU = {
        webvtt: "wvtt"
      },
      lU = {
        webvtt: ii => Ki("vttC", [...li.id.encode(ii.info.config.description)])
      },
      GU = ii => {
        (0, li.I)(3 === ii.length);
        let ui = 0;
        for (let Ui = 0; Ui < 3; Ui++) ui <<= 5, ui += ii.charCodeAt(Ui) - 96;
        return ui
      };
    var IU = Ui(42915),
      vU = Ui(42918);
    const SU = ii => {
        const ui = ii.filePos,
          Ui = vi(ii, 9),
          ei = new Qi.d(Ui);
        if (4095 !== ei.readBits(12)) return null;
        ei.skipBits(1);
        if (0 !== ei.readBits(2)) return null;
        const Ri = ei.readBits(1),
          Wi = ei.readBits(2) + 1,
          mi = ei.readBits(4);
        if (15 === mi) return null;
        ei.skipBits(1);
        const li = ei.readBits(3);
        if (0 === li) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        ei.skipBits(1), ei.skipBits(1), ei.skipBits(1), ei.skipBits(1);
        const Gi = ei.readBits(13);
        ei.skipBits(11);
        const Ii = ei.readBits(2) + 1;
        if (1 !== Ii) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let Si = null;
        return 1 === Ri ? ii.filePos -= 2 : Si = ei.readBits(16), {
          objectType: Wi,
          samplingFrequencyIndex: mi,
          channelConfiguration: li,
          frameLength: Gi,
          numberOfAacFrames: Ii,
          crcCheck: Si,
          startPos: ui
        }
      },
      PU = 57600,
      DU = ii => {
        const ui = {},
          Ui = ii.track;
        return void 0 !== Ui.metadata.name && (ui.name = Ui.metadata.name), ui
      },
      ZU = function(ii, ui) {
        const Ui = ii * ui;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Ui) : Ui
      },
      XU = ii => {
        if (0 === ii.samples.length) return 0;
        let ui = 1 / 0,
          Ui = -1 / 0;
        for (let ei = 0; ei < ii.samples.length; ei++) {
          const Ri = ii.samples[ei];
          Ri.timestamp < ui && (ui = Ri.timestamp), Ri.timestamp + Ri.duration > Ui && (Ui = Ri.timestamp + Ri.duration)
        }
        return ui === 1 / 0 ? 0 : Ui - ui
      };
    class QU extends Zi {
      constructor(ii, ui) {
        super(ii), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new vU.c, this.auxWriter = new IU.b(this.auxTarget, !1), this.auxBoxWriter = new di(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, li.Gc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = ui, this.formatOptions = {
          ...ui._options
        }, this.isQuickTime = ui instanceof cU, this.isCmaf = ui instanceof KU, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (ui instanceof KU ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const ii = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((ii => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : ii instanceof vU.c)), this.boxWriter = new di(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof vU.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const ii = await this.output._getInitTarget(),
            ui = new IU.b(ii, !0);
          ui.start(), this.initWriter = ui, this.initBoxWriter = new di(ui)
        }
        const ui = this.output.tracks.some((ii => ii.isVideoTrack() && "avc" === ii.source._codec));
        {
          const ii = this.initBoxWriter ?? this.boxWriter;
          if ((0, li.I)(ii), this.formatOptions.onFtyp && ii.writer.startTrackingWrites(), ii.writeBox((ii => {
              const ui = 512;
              return ii.isQuickTime ? Ki("ftyp", [Ni("qt  "), ri(ui), Ni("qt  ")]) : ii.fragmented ? ii.cmaf ? Ki("ftyp", [Ni("iso5"), ri(ui), Ni("iso5"), Ni("iso6"), Ni("mp41"), Ni("cmfc"), Ni("dash")]) : Ki("ftyp", [Ni("iso5"), ri(ui), Ni("iso5"), Ni("iso6"), Ni("mp41")]) : Ki("ftyp", [Ni("isom"), ri(ui), Ni("isom"), ii.holdsAvc ? Ni("avc1") : [], Ni("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: ui,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: ui,
              start: Ui
            } = ii.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(ui, Ui)
          }
          this.ftypSize = ii.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Ui of this.output.tracks)
            if (void 0 === Ui.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, li.I)(this.writer), (0, li.I)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = xi(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Ui of this.output.tracks) Ui.isVideoTrack() && Ui.metadata.decoderConfig ? this.getVideoTrackData(Ui, Ui.metadata.primingPacket ?? null, {
          decoderConfig: Ui.metadata.decoderConfig
        }) : Ui.isAudioTrack() && Ui.metadata.decoderConfig && this.getAudioTrackData(Ui, Ui.metadata.primingPacket ?? null, {
          decoderConfig: Ui.metadata.decoderConfig
        });
        ii()
      }
      allTracksAreKnown() {
        for (const ii of this.output.tracks)
          if (!ii.source._closed && !this.trackDatas.some((ui => ui.track === ii))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ii = this.trackDatas.map((ii => {
          if ("video" === ii.type) return ii.info.decoderConfig.codec;
          if ("audio" === ii.type) return ii.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ii.track.source._codec]
        }));
        return (ii => {
          let ui = (ii.hasVideo ? "video/" : ii.hasAudio ? "audio/" : "application/") + (ii.isQuickTime ? "quicktime" : "mp4");
          ii.codecStrings.length > 0 && (ui += `; codecs="${[...new Set(ii.codecStrings)].join(", ")}"`);
          return ui
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((ii => "video" === ii.type)),
          hasAudio: this.trackDatas.some((ii => "audio" === ii.type)),
          codecStrings: ii
        })
      }
      getVideoTrackData(ii, ui, Ui) {
        const ei = this.trackDatas.find((ui => ui.track === ii));
        if (ei) return ei;
        (0, Ri._)(Ui, ii.source._codec), (0, li.I)(Ui), (0, li.I)(Ui.decoderConfig);
        const Wi = {
          ...Ui.decoderConfig
        };
        (0, li.I)(void 0 !== Wi.codedWidth), (0, li.I)(void 0 !== Wi.codedHeight);
        let mi = !1;
        if ("avc" !== ii.source._codec || Wi.description) {
          if ("hevc" === ii.source._codec && !Wi.description) {
            if (!ui) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const ii = (0, Xi.H)(ui.data);
            if (!ii) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Wi.description = (0, Xi.tb)(ii), mi = !0
          }
        } else {
          if (!ui) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const ii = (0, Xi.C)(ui.data);
          if (!ii) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Wi.description = (0, Xi.rb)(ii), mi = !0
        }
        const Gi = (0, li.jb)(1 / (ii.metadata.frameRate ?? PU), 1e6).den,
          Ii = Wi.displayAspectWidth,
          vi = Wi.displayAspectHeight,
          Si = void 0 === Ii || void 0 === vi ? {
            num: 1,
            den: 1
          } : (0, li.dd)({
            num: Ii * Wi.codedHeight,
            den: vi * Wi.codedWidth
          }),
          Pi = "ap4h" === Wi.codec || "ap4x" === Wi.codec,
          Di = {
            muxer: this,
            track: ii,
            type: "video",
            info: {
              width: Wi.codedWidth,
              height: Wi.codedHeight,
              pixelAspectRatio: Si,
              decoderConfig: Wi,
              requiresAnnexBTransformation: mi,
              hasAlphaChannel: Pi
            },
            timescale: Gi,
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
            avgBitrate: ii.source._nominalBitrate ?? ii.metadata.averageBitrate ?? 0,
            maxBitrate: ii.source._nominalBitrate ?? ii.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Di), this.trackDatas.sort(((ii, ui) => ii.track.id - ui.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Di
      }
      getAudioTrackData(ii, ui, Ui) {
        const Wi = this.trackDatas.find((ui => ui.track === ii));
        if (Wi) return Wi;
        (0, Ri.U)(Ui, ii.source._codec), (0, li.I)(Ui), (0, li.I)(Ui.decoderConfig);
        const mi = {
          ...Ui.decoderConfig
        };
        let Ii = !1;
        if ("aac" === ii.source._codec && !mi.description) {
          if (!ui) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ii = SU(Gi.tempFromBytes(ui.data));
          if (!ii) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ui = ei.f[ii.samplingFrequencyIndex],
            Ri = ei.b[ii.channelConfiguration];
          if (void 0 === Ui || void 0 === Ri) throw new Error("Invalid ADTS frame header.");
          mi.description = (0, ei.h)({
            objectType: ii.objectType,
            outputSampleRate: Ui,
            outputNumberOfChannels: Ri
          }), Ii = !0
        }
        if (!ui) {
          if ("ac3" === ii.source._codec || "eac3" === ii.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === ii.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const vi = {
          muxer: this,
          track: ii,
          type: "audio",
          info: {
            numberOfChannels: Ui.decoderConfig.numberOfChannels,
            sampleRate: Ui.decoderConfig.sampleRate,
            decoderConfig: mi,
            requiresPcmTransformation: !this.isFragmented && Ri.j.includes(ii.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Ii,
            primingPacket: ui
          },
          timescale: mi.sampleRate,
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
          avgBitrate: ii.source._nominalBitrate ?? ii.metadata.averageBitrate ?? 0,
          maxBitrate: ii.source._nominalBitrate ?? ii.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(vi), this.trackDatas.sort(((ii, ui) => ii.track.id - ui.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), vi
      }
      getSubtitleTrackData(ii, ui) {
        const Ui = this.trackDatas.find((ui => ui.track === ii));
        if (Ui) return Ui;
        (0, Ri.Y)(ui), (0, li.I)(ui), (0, li.I)(ui.config);
        const ei = {
          muxer: this,
          track: ii,
          type: "subtitle",
          info: {
            config: ui.config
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
          avgBitrate: ii.source._nominalBitrate ?? ii.metadata.averageBitrate ?? 0,
          maxBitrate: ii.source._nominalBitrate ?? ii.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(ei), this.trackDatas.sort(((ii, ui) => ii.track.id - ui.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ei
      }
      async addEncodedVideoPacket(ii, ui, Ui) {
        const ei = await this.mutex.acquire();
        try {
          const ei = this.getVideoTrackData(ii, ui, Ui);
          let Ri = ui.data;
          if (ei.info.requiresAnnexBTransformation) {
            const ii = [...(0, Xi.T)(Ri)].map((ii => Ri.subarray(ii.offset, ii.offset + ii.length)));
            if (0 === ii.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Ri = (0, Xi.q)(ii, 4)
          }
          this.validateTimestamp(ei.track, ui.timestamp, "key" === ui.type);
          const Wi = this.createSampleForTrack(ei, Ri, ui.timestamp, ui.duration, ui.type);
          await this.registerSample(ei, Wi)
        } finally {
          ei()
        }
      }
      async addEncodedAudioPacket(ii, ui, Ui) {
        const ei = await this.mutex.acquire();
        try {
          const ei = this.getAudioTrackData(ii, ui, Ui);
          let Wi = ui.data;
          if (ei.info.requiresAdtsStripping) {
            const ii = SU(Gi.tempFromBytes(Wi));
            if (!ii) throw new Error("Expected ADTS frame, didn't get one.");
            const ui = null === ii.crcCheck ? 7 : 9;
            Wi = Wi.subarray(ui)
          }
          this.validateTimestamp(ei.track, ui.timestamp, "key" === ui.type);
          let mi = ui.timestamp,
            li = ui.duration;
          if (ei.info.requiresPcmTransformation) {
            const ii = (0, Ri.Q)(ei.info.decoderConfig.codec).sampleSize * ei.info.numberOfChannels;
            if (li = Wi.byteLength / ii / ei.info.sampleRate, null !== ei.info.expectedNextPcmPacketTimestamp) {
              const ii = mi - ei.info.expectedNextPcmPacketTimestamp;
              if (ii < .01) mi = ei.info.expectedNextPcmPacketTimestamp;
              else {
                const ui = await this.padWithSilence(ei, ei.info.expectedNextPcmPacketTimestamp, ii);
                mi = ei.info.expectedNextPcmPacketTimestamp + ui
              }
            }
            ei.info.expectedNextPcmPacketTimestamp = mi + li
          }
          const Ii = this.createSampleForTrack(ei, Wi, mi, li, ui.type);
          await this.registerSample(ei, Ii)
        } finally {
          ei()
        }
      }
      async padWithSilence(ii, ui, Ui) {
        const ei = ZU(Ui, ii.timescale);
        if (Ui = ei / ii.timescale, ei > 0) {
          const {
            sampleSize: Wi,
            silentValue: mi
          } = (0, Ri.Q)(ii.info.decoderConfig.codec), li = ei * ii.info.numberOfChannels, Gi = new Uint8Array(Wi * li).fill(mi), Ii = this.createSampleForTrack(ii, new Uint8Array(Gi.buffer), ui, Ui, "key");
          await this.registerSample(ii, Ii)
        }
        return Ui
      }
      async addSubtitleCue(ii, ui, Ui) {
        const ei = await this.mutex.acquire();
        try {
          const ei = this.getSubtitleTrackData(ii, Ui);
          this.validateTimestamp(ei.track, ui.timestamp, !0), "webvtt" === ii.source._codec && (ei.cueQueue.push(ui), await this.processWebVTTCues(ei, ui.timestamp))
        } finally {
          ei()
        }
      }
      async processWebVTTCues(ii, ui) {
        for (; ii.cueQueue.length > 0;) {
          ii.lastCueEndTimestamp ??= Math.min(0, ii.cueQueue[0].timestamp);
          const Ui = new Set([]);
          for (const Ii of ii.cueQueue)(0, li.I)(Ii.timestamp <= ui), (0, li.I)(ii.lastCueEndTimestamp <= Ii.timestamp + Ii.duration), Ui.add(Math.max(Ii.timestamp, ii.lastCueEndTimestamp)), Ui.add(Ii.timestamp + Ii.duration);
          const ei = [...Ui].sort(((ii, ui) => ii - ui)),
            Ri = ei[0],
            Wi = ei[1] ?? Ri;
          if (ui < Wi) break;
          if (ii.lastCueEndTimestamp < Ri) {
            this.auxWriter.seek(0);
            const ui = Au();
            this.auxBoxWriter.writeBox(ui);
            const Ui = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              ei = this.createSampleForTrack(ii, Ui, ii.lastCueEndTimestamp, Ri - ii.lastCueEndTimestamp, "key");
            await this.registerSample(ii, ei), ii.lastCueEndTimestamp = Ri
          }
          this.auxWriter.seek(0);
          for (let ui = 0; ui < ii.cueQueue.length; ui++) {
            const Ui = ii.cueQueue[ui];
            if (Ui.timestamp >= Wi) break;
            zi.g.lastIndex = 0;
            const ei = zi.g.test(Ui.text),
              mi = Ui.timestamp + Ui.duration;
            let li = ii.cueToSourceId.get(Ui);
            if (void 0 === li && Wi < mi && (li = ii.nextSourceId++, ii.cueToSourceId.set(Ui, li)), Ui.notes) {
              const ii = bu(Ui.notes);
              this.auxBoxWriter.writeBox(ii)
            }
            const Gi = Mu(Ui.text, ei ? Ri : null, Ui.identifier ?? null, Ui.settings ?? null, li ?? null);
            this.auxBoxWriter.writeBox(Gi), mi === Wi && ii.cueQueue.splice(ui--, 1)
          }
          const mi = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Gi = this.createSampleForTrack(ii, mi, Ri, Wi - Ri, "key");
          await this.registerSample(ii, Gi), ii.lastCueEndTimestamp = Wi
        }
      }
      createSampleForTrack(ii, ui, Ui, ei, Ri) {
        return {
          timestamp: Ui,
          decodeTimestamp: Ui,
          duration: ei,
          data: ui,
          size: ui.byteLength,
          type: Ri,
          timescaleUnitsToNextSample: ZU(ei, ii.timescale)
        }
      }
      processTimestamps(ii, ui) {
        if (0 === ii.timestampProcessingQueue.length) return;
        if ("audio" === ii.type && ii.info.requiresPcmTransformation) {
          (0, li.I)(!this.isFragmented), ii.startTimestampOffset ??= ii.timestampProcessingQueue[0].timestamp;
          let ui = 0;
          for (let Ui = 0; Ui < ii.timestampProcessingQueue.length; Ui++) {
            const ei = ii.timestampProcessingQueue[Ui];
            ui += ZU(ei.duration, ii.timescale)
          }
          if (0 === ii.timeToSampleTable.length) ii.timeToSampleTable.push({
            sampleCount: ui,
            sampleDelta: 1
          });
          else {
            (0, li.nc)(ii.timeToSampleTable).sampleCount += ui
          }
          return void(ii.timestampProcessingQueue.length = 0)
        }
        const Ui = ii.timestampProcessingQueue.map((ii => ii.timestamp)).sort(((ii, ui) => ii - ui));
        this.isFragmented ? ii.startTimestampOffset ??= Math.min(Ui[0], 0) : ii.startTimestampOffset ??= Ui[0];
        for (let ei = 0; ei < ii.timestampProcessingQueue.length; ei++) {
          const ui = ii.timestampProcessingQueue[ei];
          ui.decodeTimestamp = Ui[ei];
          const Ri = ZU(ui.timestamp - ui.decodeTimestamp, ii.timescale),
            Wi = ZU(ui.duration, ii.timescale);
          if (null !== ii.lastTimescaleUnits) {
            (0, li.I)(ii.lastSample);
            const Ui = ZU(ui.decodeTimestamp, ii.timescale, !1),
              ei = Math.round(Ui - ii.lastTimescaleUnits);
            if ((0, li.I)(ei >= 0), ii.lastTimescaleUnits += ei, ii.lastSample.timescaleUnitsToNextSample = ei, !this.isFragmented) {
              let ui = (0, li.nc)(ii.timeToSampleTable);
              if ((0, li.I)(ui), 1 === ui.sampleCount) {
                ui.sampleDelta = ei;
                const Ui = ii.timeToSampleTable[ii.timeToSampleTable.length - 2];
                Ui && Ui.sampleDelta === ei && (Ui.sampleCount++, ii.timeToSampleTable.pop(), ui = Ui)
              } else ui.sampleDelta !== ei && (ui.sampleCount--, ii.timeToSampleTable.push(ui = {
                sampleCount: 1,
                sampleDelta: ei
              }));
              ui.sampleDelta === Wi ? ui.sampleCount++ : ii.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Wi
              });
              const Ui = (0, li.nc)(ii.compositionTimeOffsetTable);
              (0, li.I)(Ui), Ui.sampleCompositionTimeOffset === Ri ? Ui.sampleCount++ : ii.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Ri
              })
            }
          } else ii.lastTimescaleUnits = ZU(ui.decodeTimestamp, ii.timescale, !1), this.isFragmented || (ii.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Wi
          }), ii.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Ri
          }));
          ii.lastSample = ui
        }
        if (ii.timestampProcessingQueue.length = 0, (0, li.I)(ii.lastSample), (0, li.I)(null !== ii.lastTimescaleUnits), void 0 !== ui && 0 === ii.lastSample.timescaleUnitsToNextSample) {
          (0, li.I)("key" === ui.type);
          const Ui = ZU(ui.timestamp, ii.timescale, !1),
            ei = Math.round(Ui - ii.lastTimescaleUnits);
          ii.lastSample.timescaleUnitsToNextSample = ei
        }
      }
      async registerSample(ii, ui) {
        "key" === ui.type && this.processTimestamps(ii, ui), ii.timestampProcessingQueue.push(ui), this.isFragmented ? (ii.sampleQueue.push(ui), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(ii, ui) : await this.addSampleToTrack(ii, ui)
      }
      async addSampleToTrack(ii, ui) {
        if (!this.isFragmented && (ii.samples.push(ui), "reserve" === this.fastStart)) {
          const ui = ii.track.metadata.maximumPacketCount;
          if ((0, li.I)(void 0 !== ui), ii.samples.length > ui) throw new Error(`Track #${ii.track.id} has already reached the maximum packet count (${ui}). Either add less packets or increase the maximum packet count.`)
        }
        let Ui = !1;
        if (ii.currentChunk) {
          ii.currentChunk.startTimestamp = Math.min(ii.currentChunk.startTimestamp, ui.timestamp);
          const ei = ui.timestamp - ii.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Ri = this.trackDatas.every((Ui => {
              if (ii === Ui) return "key" === ui.type;
              const ei = Ui.sampleQueue[0];
              return ei ? "key" === ei.type : Ui.closed
            }));
            ei >= this.minimumFragmentDuration && Ri && ui.timestamp > this.maxWrittenTimestamp && (Ui = !0, await this.finalizeFragment())
          } else Ui = ei >= .5
        } else Ui = !0;
        Ui && (ii.currentChunk && await this.finalizeCurrentChunk(ii), ii.currentChunk = {
          startTimestamp: ui.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, li.I)(ii.currentChunk), ii.currentChunk.samples.push(ui), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, ui.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, ui.timestamp + ui.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, ui.timestamp))
      }
      async finalizeCurrentChunk(ii) {
        if ((0, li.I)(!this.isFragmented), (0, li.I)(this.writer), !ii.currentChunk) return;
        ii.finalizedChunks.push(ii.currentChunk), this.finalizedChunks.push(ii.currentChunk);
        let ui = ii.currentChunk.samples.length;
        if ("audio" === ii.type && ii.info.requiresPcmTransformation && (ui = ii.currentChunk.samples.reduce(((ui, Ui) => ui + ZU(Ui.duration, ii.timescale)), 0)), 0 !== ii.compactlyCodedChunkTable.length && (0, li.nc)(ii.compactlyCodedChunkTable).samplesPerChunk === ui || ii.compactlyCodedChunkTable.push({
            firstChunk: ii.finalizedChunks.length,
            samplesPerChunk: ui
          }), "in-memory" !== this.fastStart) {
          ii.currentChunk.offset = this.writer.getPos();
          for (const ui of ii.currentChunk.samples)(0, li.I)(ui.data), this.writer.write(ui.data), ui.data = null;
          await this.writer.flush()
        } else ii.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, li.I)(this.isFragmented), ii || this.allTracksAreKnown()) ii: for (;;) {
          let ui = null,
            Ui = 1 / 0;
          for (const Ri of this.trackDatas) {
            if (!ii && 0 === Ri.sampleQueue.length && !Ri.closed) break ii;
            Ri.sampleQueue.length > 0 && Ri.sampleQueue[0].timestamp < Ui && (ui = Ri, Ui = Ri.sampleQueue[0].timestamp)
          }
          if (!ui) break;
          const ei = ui.sampleQueue.shift();
          await this.addSampleToTrack(ui, ei)
        }
      }
      async finalizeFragment() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, li.I)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const ii = this.initBoxWriter ?? this.boxWriter;
          (0, li.I)(ii), this.formatOptions.onMoov && ii.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const ui = ai(this);
          if (ii.writeBox(ui), this.formatOptions.onMoov) {
            const {
              data: ui,
              start: Ui
            } = ii.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ui, Ui)
          }
          if (this.isCmaf) {
            (0, li.I)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new di(this.writer);
            const ii = this.boxWriter.measureBox(oi()),
              ui = this.boxWriter.measureBox(Fi(this, 0));
            this.segmentHeaderSize = ii + ui, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, li.I)(this.writer), (0, li.I)(this.boxWriter);
        const ui = this.trackDatas.filter((ii => ii.currentChunk));
        if (0 === ui.length) return void(ii && await this.writer.flush());
        const Ui = this.nextFragmentNumber++,
          ei = fu(Ui, ui),
          Ri = this.writer.getPos(),
          Wi = Ri + this.boxWriter.measureBox(ei);
        let mi = Wi + 8,
          Gi = 1 / 0;
        for (let Di = 0; Di < ui.length; Di++) {
          const ii = ui[Di];
          (0, li.I)(ii.currentChunk), (0, li.I)(null !== ii.startTimestampOffset), ii.currentChunk.offset = mi, ii.currentChunk.moofOffset = Ri, ii.currentChunk.trafIndex = Di, ii.currentChunk.startTimestamp -= ii.startTimestampOffset;
          for (const ui of ii.currentChunk.samples) mi += ui.size, ui.timestamp -= ii.startTimestampOffset, ui.decodeTimestamp -= ii.startTimestampOffset;
          Gi = Math.min(Gi, ii.currentChunk.startTimestamp)
        }
        const Ii = mi - Wi,
          vi = Ii >= 2 ** 32;
        if (vi)
          for (const li of ui) li.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const Si = fu(Ui, ui);
        if (this.boxWriter.writeBox(Si), this.formatOptions.onMoof) {
          const {
            data: ii,
            start: ui
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(ii, ui, Gi)
        }(0, li.I)(this.writer.getPos() === Wi), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Pi = xi(vi);
        Pi.size = Ii, this.boxWriter.writeBox(Pi), this.writer.seek(Wi + (vi ? 16 : 8));
        for (const li of ui)
          for (const ii of li.currentChunk.samples) this.writer.write(ii.data), ii.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: ii,
            start: ui
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(ii, ui)
        }
        for (const li of ui) li.finalizedChunks.push(li.currentChunk), this.finalizedChunks.push(li.currentChunk), li.currentChunk = null;
        ii && await this.writer.flush()
      }
      async registerSampleFastStartReserve(ii, ui) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(ii, ui)) : ii.sampleQueue.push(ui)
      }
      async createFastStartReserveMdat() {
        (0, li.I)(this.writer), (0, li.I)(this.boxWriter), this.ensureOneEnabledTrack();
        const ii = ai(this),
          ui = this.boxWriter.measureBox(ii) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, li.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize + ui), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = xi(!0), this.boxWriter.writeBox(this.mdat);
        for (const Ui of this.trackDatas) {
          for (const ii of Ui.sampleQueue) await this.addSampleToTrack(Ui, ii);
          Ui.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, li.I)("reserve" === this.fastStart);
        let ii = 0;
        for (const ui of this.trackDatas) {
          const Ui = ui.track.metadata.maximumPacketCount;
          (0, li.I)(void 0 !== Ui), ii += 8 * Math.ceil(2 / 3 * Ui), ii += 4 * Ui, ii += 8 * Math.ceil(2 / 3 * Ui), ii += 12 * Math.ceil(2 / 3 * Ui), ii += 4 * Ui, ii += 8 * Ui
        }
        return ii
      }
      async onTrackClose(ii) {
        const ui = await this.mutex.acquire(),
          Ui = this.trackDatas.find((ui => ui.track === ii));
        Ui && (Ui.closed = !0, "subtitle" === Ui.type && "webvtt" === ii.source._codec && await this.processWebVTTCues(Ui, 1 / 0), this.processTimestamps(Ui)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), ui()
      }
      ensureOneEnabledTrack() {
        for (const ii of ["video", "audio", "subtitle"]) {
          const ui = this.trackDatas.filter((ui => ui.type === ii));
          if (0 === ui.length) continue;
          if (!ui.some((ii => !1 !== ii.track.metadata.disposition?.default))) {
            const ii = ui[0];
            ii.track.metadata.disposition = {
              ...ii.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, li.I)(this.isFragmented);
        const ii = await this.mutex.acquire();
        try {
          for (const ii of this.trackDatas) "subtitle" === ii.type && "webvtt" === ii.track.source._codec && await this.processWebVTTCues(ii, 1 / 0), this.processTimestamps(ii);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          ii()
        }
      }
      async finalize() {
        const ii = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Ui of this.trackDatas) Ui.closed = !0, "subtitle" === Ui.type && "webvtt" === Ui.track.source._codec && await this.processWebVTTCues(Ui, 1 / 0), this.processTimestamps(Ui);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Ui of this.trackDatas) {
            await this.finalizeCurrentChunk(Ui);
            const ii = XU(Ui);
            if (ii > 0) {
              let ui = 0;
              for (const ii of Ui.samples) ui += ii.size;
              Ui.avgBitrate = Math.round(8 * ui / ii)
            } else Ui.avgBitrate = 0;
            let ui = 0,
              ei = 0,
              Ri = 0;
            for (let Wi = 0; Wi < Ui.samples.length; Wi++) {
              const ii = Ui.samples[Wi];
              for (ei += ii.size; ii.decodeTimestamp - Ui.samples[ui].decodeTimestamp >= 1;) ei -= Ui.samples[ui].size, ui++;
              Ri = Math.max(Ri, ei)
            }
            if (Ui.maxBitrate = 8 * Ri, null !== Ui.startTimestampOffset)
              for (let Wi = 0; Wi < Ui.samples.length; Wi++) {
                const ii = Ui.samples[Wi];
                ii.timestamp -= Ui.startTimestampOffset, ii.decodeTimestamp -= Ui.startTimestampOffset
              }
          }
        if ((0, li.I)(this.writer), (0, li.I)(this.boxWriter), "in-memory" === this.fastStart) {
          let ii;
          this.mdat = xi(!1);
          for (let Ui = 0; Ui < 2; Ui++) {
            const ui = ai(this),
              Ui = this.boxWriter.measureBox(ui);
            ii = this.boxWriter.measureBox(this.mdat);
            let ei = this.writer.getPos() + Ui + ii;
            for (const Ri of this.finalizedChunks) {
              Ri.offset = ei;
              for (const {
                  data: ui
                }
                of Ri.samples)(0, li.I)(ui), ei += ui.byteLength, ii += ui.byteLength
            }
            if (ei < 2 ** 32) break;
            ii >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const ui = ai(this);
          if (this.boxWriter.writeBox(ui), this.formatOptions.onMoov) {
            const {
              data: ii,
              start: ui
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ii, ui)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = ii, this.boxWriter.writeBox(this.mdat);
          for (const Ui of this.finalizedChunks)
            for (const ii of Ui.samples)(0, li.I)(ii.data), this.writer.write(ii.data), ii.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: ii,
              start: ui
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ii, ui)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const ii = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(oi()), this.boxWriter.writeBox(Fi(this, ii))
          } else {
            const ii = this.writer.getPos(),
              Ui = (ui = this.trackDatas, Ki("mfra", void 0, [...ui.map(xu), au()]));
            this.boxWriter.writeBox(Ui);
            const ei = this.writer.getPos() - ii;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(ei)
          }
        else {
          (0, li.I)(this.mdat);
          const ii = this.boxWriter.offsets.get(this.mdat);
          (0, li.I)(void 0 !== ii);
          const ui = this.writer.getPos() - ii;
          if (this.mdat.size = ui, this.mdat.largeSize = ui >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: ii,
              start: ui
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(ii, ui)
          }
          const Ui = ai(this);
          if ("reserve" === this.fastStart) {
            (0, li.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ui);
            const ii = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: ii
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ui);
          if (this.formatOptions.onMoov) {
            const {
              data: ii,
              start: ui
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(ii, ui)
          }
        }
        var ui;
        ii()
      }
    }
    class zU {
      constructor(ii) {
        this.value = ii
      }
    }
    class YU {
      constructor(ii) {
        this.value = ii
      }
    }
    class dU {
      constructor(ii) {
        this.value = ii
      }
    }
    class sU {
      constructor(ii) {
        this.value = ii
      }
    }
    var OU;
    ! function(ii) {
      ii[ii.EBML = 440786851] = "EBML", ii[ii.EBMLVersion = 17030] = "EBMLVersion", ii[ii.EBMLReadVersion = 17143] = "EBMLReadVersion", ii[ii.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", ii[ii.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", ii[ii.DocType = 17026] = "DocType", ii[ii.DocTypeVersion = 17031] = "DocTypeVersion", ii[ii.DocTypeReadVersion = 17029] = "DocTypeReadVersion", ii[ii.Void = 236] = "Void", ii[ii.Segment = 408125543] = "Segment", ii[ii.SeekHead = 290298740] = "SeekHead", ii[ii.Seek = 19899] = "Seek", ii[ii.SeekID = 21419] = "SeekID", ii[ii.SeekPosition = 21420] = "SeekPosition", ii[ii.Duration = 17545] = "Duration", ii[ii.Info = 357149030] = "Info", ii[ii.TimestampScale = 2807729] = "TimestampScale", ii[ii.MuxingApp = 19840] = "MuxingApp", ii[ii.WritingApp = 22337] = "WritingApp", ii[ii.Tracks = 374648427] = "Tracks", ii[ii.TrackEntry = 174] = "TrackEntry", ii[ii.TrackNumber = 215] = "TrackNumber", ii[ii.TrackUID = 29637] = "TrackUID", ii[ii.TrackType = 131] = "TrackType", ii[ii.FlagEnabled = 185] = "FlagEnabled", ii[ii.FlagDefault = 136] = "FlagDefault", ii[ii.FlagForced = 21930] = "FlagForced", ii[ii.FlagOriginal = 21934] = "FlagOriginal", ii[ii.FlagHearingImpaired = 21931] = "FlagHearingImpaired", ii[ii.FlagVisualImpaired = 21932] = "FlagVisualImpaired", ii[ii.FlagCommentary = 21935] = "FlagCommentary", ii[ii.FlagLacing = 156] = "FlagLacing", ii[ii.Name = 21358] = "Name", ii[ii.Language = 2274716] = "Language", ii[ii.LanguageBCP47 = 2274717] = "LanguageBCP47", ii[ii.CodecID = 134] = "CodecID", ii[ii.CodecPrivate = 25506] = "CodecPrivate", ii[ii.CodecDelay = 22186] = "CodecDelay", ii[ii.SeekPreRoll = 22203] = "SeekPreRoll", ii[ii.DefaultDuration = 2352003] = "DefaultDuration", ii[ii.Video = 224] = "Video", ii[ii.PixelWidth = 176] = "PixelWidth", ii[ii.PixelHeight = 186] = "PixelHeight", ii[ii.DisplayWidth = 21680] = "DisplayWidth", ii[ii.DisplayHeight = 21690] = "DisplayHeight", ii[ii.DisplayUnit = 21682] = "DisplayUnit", ii[ii.AlphaMode = 21440] = "AlphaMode", ii[ii.Audio = 225] = "Audio", ii[ii.SamplingFrequency = 181] = "SamplingFrequency", ii[ii.Channels = 159] = "Channels", ii[ii.BitDepth = 25188] = "BitDepth", ii[ii.SimpleBlock = 163] = "SimpleBlock", ii[ii.BlockGroup = 160] = "BlockGroup", ii[ii.Block = 161] = "Block", ii[ii.BlockAdditions = 30113] = "BlockAdditions", ii[ii.BlockMore = 166] = "BlockMore", ii[ii.BlockAdditional = 165] = "BlockAdditional", ii[ii.BlockAddID = 238] = "BlockAddID", ii[ii.BlockDuration = 155] = "BlockDuration", ii[ii.ReferenceBlock = 251] = "ReferenceBlock", ii[ii.Cluster = 524531317] = "Cluster", ii[ii.Timestamp = 231] = "Timestamp", ii[ii.Cues = 475249515] = "Cues", ii[ii.CuePoint = 187] = "CuePoint", ii[ii.CueTime = 179] = "CueTime", ii[ii.CueTrackPositions = 183] = "CueTrackPositions", ii[ii.CueTrack = 247] = "CueTrack", ii[ii.CueClusterPosition = 241] = "CueClusterPosition", ii[ii.Colour = 21936] = "Colour", ii[ii.MatrixCoefficients = 21937] = "MatrixCoefficients", ii[ii.TransferCharacteristics = 21946] = "TransferCharacteristics", ii[ii.Primaries = 21947] = "Primaries", ii[ii.Range = 21945] = "Range", ii[ii.Projection = 30320] = "Projection", ii[ii.ProjectionType = 30321] = "ProjectionType", ii[ii.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", ii[ii.ProjectionPosePitch = 30324] = "ProjectionPosePitch", ii[ii.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", ii[ii.Attachments = 423732329] = "Attachments", ii[ii.AttachedFile = 24999] = "AttachedFile", ii[ii.FileDescription = 18046] = "FileDescription", ii[ii.FileName = 18030] = "FileName", ii[ii.FileMediaType = 18016] = "FileMediaType", ii[ii.FileData = 18012] = "FileData", ii[ii.FileUID = 18094] = "FileUID", ii[ii.Chapters = 272869232] = "Chapters", ii[ii.Tags = 307544935] = "Tags", ii[ii.Tag = 29555] = "Tag", ii[ii.Targets = 25536] = "Targets", ii[ii.TargetTypeValue = 26826] = "TargetTypeValue", ii[ii.TargetType = 25546] = "TargetType", ii[ii.TagTrackUID = 25541] = "TagTrackUID", ii[ii.TagEditionUID = 25545] = "TagEditionUID", ii[ii.TagChapterUID = 25540] = "TagChapterUID", ii[ii.TagAttachmentUID = 25542] = "TagAttachmentUID", ii[ii.SimpleTag = 26568] = "SimpleTag", ii[ii.TagName = 17827] = "TagName", ii[ii.TagLanguage = 17530] = "TagLanguage", ii[ii.TagString = 17543] = "TagString", ii[ii.TagBinary = 17541] = "TagBinary", ii[ii.ContentEncodings = 28032] = "ContentEncodings", ii[ii.ContentEncoding = 25152] = "ContentEncoding", ii[ii.ContentEncodingOrder = 20529] = "ContentEncodingOrder", ii[ii.ContentEncodingScope = 20530] = "ContentEncodingScope", ii[ii.ContentCompression = 20532] = "ContentCompression", ii[ii.ContentCompAlgo = 16980] = "ContentCompAlgo", ii[ii.ContentCompSettings = 16981] = "ContentCompSettings", ii[ii.ContentEncryption = 20533] = "ContentEncryption"
    }(OU || (OU = {}));
    OU.EBML, OU.Segment, OU.SeekHead, OU.Info, OU.Cluster, OU.Tracks, OU.Cues, OU.Attachments, OU.Chapters, OU.Tags;
    const tU = ii => ii < 256 ? 1 : ii < 65536 ? 2 : ii < 1 << 24 ? 3 : ii < 2 ** 32 ? 4 : ii < 2 ** 40 ? 5 : 6,
      TU = ii => ii < 256n ? 1 : ii < 65536n ? 2 : ii < 1n << 24n ? 3 : ii < 1n << 32n ? 4 : ii < 1n << 40n ? 5 : ii < 1n << 48n ? 6 : ii < 1n << 56n ? 7 : 8,
      qU = ii => ii >= -64 && ii < 64 ? 1 : ii >= -8192 && ii < 8192 ? 2 : ii >= -1048576 && ii < 1 << 20 ? 3 : ii >= -(1 << 27) && ii < 1 << 27 ? 4 : ii >= -(2 ** 34) && ii < 2 ** 34 ? 5 : 6;
    class hU {
      constructor(ii) {
        this.writer = ii, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(ii) {
        this.helperView.setUint8(0, ii), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(ii) {
        this.helperView.setFloat32(0, ii, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(ii) {
        this.helperView.setFloat64(0, ii, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU(ii),
          Ui = 0;
        switch (ui) {
          case 6:
            this.helperView.setUint8(Ui++, ii / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Ui++, ii / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Ui++, ii >> 24);
          case 3:
            this.helperView.setUint8(Ui++, ii >> 16);
          case 2:
            this.helperView.setUint8(Ui++, ii >> 8);
          case 1:
            this.helperView.setUint8(Ui++, ii);
            break;
          default:
            throw new Error("Bad unsigned int size " + ui)
        }
        this.writer.write(this.helper.subarray(0, Ui))
      }
      writeUnsignedBigInt(ii) {
        let ui = 0;
        for (let Ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TU(ii)) - 1; Ui >= 0; Ui--) this.helperView.setUint8(ui++, Number(ii >> BigInt(8 * Ui) & 0xffn));
        this.writer.write(this.helper.subarray(0, ui))
      }
      writeSignedInt(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU(ii);
        ii < 0 && (ii += 2 ** (8 * ui)), this.writeUnsignedInt(ii, ui)
      }
      writeVarInt(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (ii => {
            if (ii < 127) return 1;
            if (ii < 16383) return 2;
            if (ii < 2097151) return 3;
            if (ii < 268435455) return 4;
            if (ii < 2 ** 35 - 1) return 5;
            if (ii < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + ii)
          })(ii),
          Ui = 0;
        switch (ui) {
          case 1:
            this.helperView.setUint8(Ui++, 128 | ii);
            break;
          case 2:
            this.helperView.setUint8(Ui++, 64 | ii >> 8), this.helperView.setUint8(Ui++, ii);
            break;
          case 3:
            this.helperView.setUint8(Ui++, 32 | ii >> 16), this.helperView.setUint8(Ui++, ii >> 8), this.helperView.setUint8(Ui++, ii);
            break;
          case 4:
            this.helperView.setUint8(Ui++, 16 | ii >> 24), this.helperView.setUint8(Ui++, ii >> 16), this.helperView.setUint8(Ui++, ii >> 8), this.helperView.setUint8(Ui++, ii);
            break;
          case 5:
            this.helperView.setUint8(Ui++, 8 | ii / 2 ** 32 & 7), this.helperView.setUint8(Ui++, ii >> 24), this.helperView.setUint8(Ui++, ii >> 16), this.helperView.setUint8(Ui++, ii >> 8), this.helperView.setUint8(Ui++, ii);
            break;
          case 6:
            this.helperView.setUint8(Ui++, 4 | ii / 2 ** 40 & 3), this.helperView.setUint8(Ui++, ii / 2 ** 32 | 0), this.helperView.setUint8(Ui++, ii >> 24), this.helperView.setUint8(Ui++, ii >> 16), this.helperView.setUint8(Ui++, ii >> 8), this.helperView.setUint8(Ui++, ii);
            break;
          default:
            throw new Error("Bad EBML varint size " + ui)
        }
        this.writer.write(this.helper.subarray(0, Ui))
      }
      writeAsciiString(ii) {
        this.writer.write(new Uint8Array(ii.split("").map((ii => ii.charCodeAt(0)))))
      }
      writeEBML(ii) {
        if (null !== ii)
          if (ii instanceof Uint8Array) this.writer.write(ii);
          else if (Array.isArray(ii))
          for (const ui of ii) this.writeEBML(ui);
        else if (this.offsets.set(ii, this.writer.getPos()), this.writeUnsignedInt(ii.id), Array.isArray(ii.data)) {
          const ui = this.writer.getPos(),
            Ui = -1 === ii.size ? 1 : ii.size ?? 4; - 1 === ii.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Ui);
          const ei = this.writer.getPos();
          if (this.dataOffsets.set(ii, ei), this.writeEBML(ii.data), -1 !== ii.size) {
            const ii = this.writer.getPos() - ei,
              Ri = this.writer.getPos();
            this.writer.seek(ui), this.writeVarInt(ii, Ui), this.writer.seek(Ri)
          }
        } else if ("number" === typeof ii.data) {
          const ui = ii.size ?? tU(ii.data);
          this.writeVarInt(ui), this.writeUnsignedInt(ii.data, ui)
        } else if ("bigint" === typeof ii.data) {
          const ui = ii.size ?? TU(ii.data);
          this.writeVarInt(ui), this.writeUnsignedBigInt(ii.data, ui)
        } else if ("string" === typeof ii.data) this.writeVarInt(ii.data.length), this.writeAsciiString(ii.data);
        else if (ii.data instanceof Uint8Array) this.writeVarInt(ii.data.byteLength, ii.size), this.writer.write(ii.data);
        else if (ii.data instanceof zU) this.writeVarInt(4), this.writeFloat32(ii.data.value);
        else if (ii.data instanceof YU) this.writeVarInt(8), this.writeFloat64(ii.data.value);
        else if (ii.data instanceof dU) {
          const ui = ii.size ?? qU(ii.data.value);
          this.writeVarInt(ui), this.writeSignedInt(ii.data.value, ui)
        } else if (ii.data instanceof sU) {
          const ui = li.id.encode(ii.data.value);
          this.writeVarInt(ui.length), this.writer.write(ui)
        } else(0, li.F)(ii.data)
      }
    }
    const gU = {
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
    const rU = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class kU extends Zi {
      constructor(ii, ui) {
        super(ii), this.trackDatas = [], this.allTracksKnown = (0, li.Gc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = ui
      }
      async start() {
        const ii = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new hU(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const ui of this.output.tracks) ui.isVideoTrack() && ui.metadata.decoderConfig ? this.getVideoTrackData(ui, ui.metadata.primingPacket ?? null, {
          decoderConfig: ui.metadata.decoderConfig
        }) : ui.isAudioTrack() && ui.metadata.decoderConfig && this.getAudioTrackData(ui, ui.metadata.primingPacket ?? null, {
          decoderConfig: ui.metadata.decoderConfig
        });
        ii()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const ii = {
          id: OU.EBML,
          data: [{
            id: OU.EBMLVersion,
            data: 1
          }, {
            id: OU.EBMLReadVersion,
            data: 1
          }, {
            id: OU.EBMLMaxIDLength,
            data: 4
          }, {
            id: OU.EBMLMaxSizeLength,
            data: 8
          }, {
            id: OU.DocType,
            data: this.format instanceof FU ? "webm" : "matroska"
          }, {
            id: OU.DocTypeVersion,
            data: 4
          }, {
            id: OU.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(ii), this.format._options.onEbmlHeader) {
          const {
            data: ii,
            start: ui
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(ii, ui)
        }
      }
      maybeCreateSeekHead(ii) {
        if (this.format._options.appendOnly) return;
        const ui = new Uint8Array([28, 83, 187, 107]),
          Ui = new Uint8Array([21, 73, 169, 102]),
          ei = new Uint8Array([22, 84, 174, 107]),
          Ri = new Uint8Array([25, 65, 164, 105]),
          Wi = new Uint8Array([18, 84, 195, 103]),
          mi = {
            id: OU.SeekHead,
            data: [{
              id: OU.Seek,
              data: [{
                id: OU.SeekID,
                data: Ui
              }, {
                id: OU.SeekPosition,
                size: 5,
                data: ii ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: OU.Seek,
              data: [{
                id: OU.SeekID,
                data: ei
              }, {
                id: OU.SeekPosition,
                size: 5,
                data: ii ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: OU.Seek,
              data: [{
                id: OU.SeekID,
                data: Ri
              }, {
                id: OU.SeekPosition,
                size: 5,
                data: ii ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: OU.Seek,
              data: [{
                id: OU.SeekID,
                data: Wi
              }, {
                id: OU.SeekPosition,
                size: 5,
                data: ii ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: OU.Seek,
              data: [{
                id: OU.SeekID,
                data: ui
              }, {
                id: OU.SeekPosition,
                size: 5,
                data: ii ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = mi
      }
      createSegmentInfo() {
        const ii = {
          id: OU.Duration,
          data: new YU(0)
        };
        this.segmentDuration = ii;
        const ui = {
          id: OU.Info,
          data: [{
            id: OU.TimestampScale,
            data: 1e6
          }, {
            id: OU.MuxingApp,
            data: Yi.c
          }, {
            id: OU.WritingApp,
            data: Yi.c
          }, this.format._options.appendOnly ? null : ii]
        };
        this.segmentInfo = ui
      }
      createTracks() {
        const ii = {
          id: OU.Tracks,
          data: []
        };
        this.tracksElement = ii;
        for (const ui of this.trackDatas) {
          let Ui = gU[ui.track.source._codec];
          (0, li.I)(Ui), "audio" === ui.type && "dts" === ui.track.source._codec && ("dtse" === ui.info.decoderConfig.codec ? Ui = "A_DTS/EXPRESS" : "dtsl" === ui.info.decoderConfig.codec && (Ui = "A_DTS/LOSSLESS"));
          let ei = 0;
          if ("audio" === ui.type && "opus" === ui.track.source._codec) {
            ei = 8e7;
            const ii = ui.info.decoderConfig.description;
            if (ii) {
              const ui = (0, li.od)(ii),
                Ui = (0, Xi.jb)(ui);
              ei = Math.round(Ui.preSkip / Ri.h * 1e9)
            }
          }
          ii.data.push({
            id: OU.TrackEntry,
            data: [{
              id: OU.TrackNumber,
              data: ui.track.id
            }, {
              id: OU.TrackUID,
              data: ui.track.id
            }, {
              id: OU.TrackType,
              data: rU[ui.type]
            }, !1 === ui.track.metadata.disposition?.default ? {
              id: OU.FlagDefault,
              data: 0
            } : null, ui.track.metadata.disposition?.forced ? {
              id: OU.FlagForced,
              data: 1
            } : null, ui.track.metadata.disposition?.hearingImpaired ? {
              id: OU.FlagHearingImpaired,
              data: 1
            } : null, ui.track.metadata.disposition?.visuallyImpaired ? {
              id: OU.FlagVisualImpaired,
              data: 1
            } : null, ui.track.metadata.disposition?.original ? {
              id: OU.FlagOriginal,
              data: 1
            } : null, ui.track.metadata.disposition?.commentary ? {
              id: OU.FlagCommentary,
              data: 1
            } : null, {
              id: OU.FlagLacing,
              data: 0
            }, {
              id: OU.Language,
              data: ui.track.metadata.languageCode ?? li.w
            }, {
              id: OU.CodecID,
              data: Ui
            }, ui.codecPrivate ? {
              id: OU.CodecPrivate,
              data: (0, li.od)(ui.codecPrivate)
            } : null, ei > 0 ? {
              id: OU.SeekPreRoll,
              data: ei
            } : null, void 0 !== ui.track.metadata.name ? {
              id: OU.Name,
              data: new sU(ui.track.metadata.name)
            } : null, "video" === ui.type ? this.videoSpecificTrackInfo(ui) : null, "audio" === ui.type ? this.audioSpecificTrackInfo(ui) : null, "subtitle" === ui.type ? this.subtitleSpecificTrackInfo(ui) : null]
          })
        }
      }
      videoSpecificTrackInfo(ii) {
        const {
          frameRate: ui,
          transformationMatrix: Ui
        } = ii.track.metadata, ei = [ui ? {
          id: OU.DefaultDuration,
          data: 1e9 / ui
        } : null];
        let Ri, Wi, mi;
        if (Ui) {
          Ri = (0, li.lb)(Ui);
          const ii = (0, li.wc)((0, li.Nc)(-Ri), Ui);
          Wi = Math.sign(ii[0]), mi = Math.sign(ii[4]), -1 === mi && (mi = 1, Wi = -Wi, Ri = (0, li.Ac)(Ri + 180))
        } else Ri = ii.track.metadata.rotation ?? 0, Wi = ii.track.metadata.flip ? -1 : 1, mi = 1;
        const Gi = Ri ? (0, li.Ac)(-1 === Wi ? Ri : -Ri) : 0,
          Ii = Math.round(Math.acos(Wi) * li.q),
          vi = Math.round(Math.acos(mi) * li.q),
          Si = !!ii.info.aspectRatio && ii.info.aspectRatio.num * ii.info.height !== ii.info.aspectRatio.den * ii.info.width,
          Pi = ii.info.decoderConfig.colorSpace,
          Di = {
            id: OU.Video,
            data: [{
              id: OU.PixelWidth,
              data: ii.info.width
            }, {
              id: OU.PixelHeight,
              data: ii.info.height
            }, Si ? {
              id: OU.DisplayWidth,
              data: ii.info.aspectRatio.num
            } : null, Si ? {
              id: OU.DisplayHeight,
              data: ii.info.aspectRatio.den
            } : null, Si ? {
              id: OU.DisplayUnit,
              data: 3
            } : null, ii.info.alphaMode ? {
              id: OU.AlphaMode,
              data: 1
            } : null, (0, li.eb)(Pi) ? null : {
              id: OU.Colour,
              data: [{
                id: OU.MatrixCoefficients,
                data: null != Pi?.matrix ? li.p[Pi.matrix] : 2
              }, {
                id: OU.TransferCharacteristics,
                data: null != Pi?.transfer ? li.t[Pi.transfer] : 2
              }, {
                id: OU.Primaries,
                data: null != Pi?.primaries ? li.c[Pi.primaries] : 2
              }, {
                id: OU.Range,
                data: null != Pi?.fullRange ? Pi.fullRange ? 2 : 1 : 0
              }]
            }, Gi || Ii || vi ? {
              id: OU.Projection,
              data: [{
                id: OU.ProjectionType,
                data: 0
              }, Ii ? {
                id: OU.ProjectionPoseYaw,
                data: new zU(Ii)
              } : null, vi ? {
                id: OU.ProjectionPosePitch,
                data: new zU(vi)
              } : null, Gi ? {
                id: OU.ProjectionPoseRoll,
                data: new zU((Gi + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return ei.push(Di), ei
      }
      audioSpecificTrackInfo(ii) {
        const ui = Ri.j.includes(ii.track.source._codec) ? (0, Ri.Q)(ii.track.source._codec) : null;
        return [{
          id: OU.Audio,
          data: [{
            id: OU.SamplingFrequency,
            data: new zU(ii.info.sampleRate)
          }, {
            id: OU.Channels,
            data: ii.info.numberOfChannels
          }, ui ? {
            id: OU.BitDepth,
            data: 8 * ui.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(ii) {
        return []
      }
      maybeCreateTags() {
        const ii = [],
          ui = (ui, Ui) => {
            ii.push({
              id: OU.SimpleTag,
              data: [{
                id: OU.TagName,
                data: new sU(ui)
              }, "string" === typeof Ui ? {
                id: OU.TagString,
                data: new sU(Ui)
              } : {
                id: OU.TagBinary,
                data: Ui
              }]
            })
          },
          Ui = this.output._metadataTags,
          ei = new Set;
        for (const {
            key: Ri,
            value: Wi
          }
          of(0, li.jc)(Ui)) switch (Ri) {
          case "title":
            ui("TITLE", Wi), ei.add("TITLE");
            break;
          case "description":
            ui("DESCRIPTION", Wi), ei.add("DESCRIPTION");
            break;
          case "artist":
            ui("ARTIST", Wi), ei.add("ARTIST");
            break;
          case "album":
            ui("ALBUM", Wi), ei.add("ALBUM");
            break;
          case "albumArtist":
            ui("ALBUM_ARTIST", Wi), ei.add("ALBUM_ARTIST");
            break;
          case "genre":
            ui("GENRE", Wi), ei.add("GENRE");
            break;
          case "beatsPerMinute":
            ui("BPM", Wi.toString()), ei.add("BPM");
            break;
          case "comment":
            ui("COMMENT", Wi), ei.add("COMMENT");
            break;
          case "lyrics":
            ui("LYRICS", Wi), ei.add("LYRICS");
            break;
          case "date":
            ui("DATE", Wi.toISOString().slice(0, 10)), ei.add("DATE");
            break;
          case "trackNumber":
            ui("PART_NUMBER", void 0 !== Ui.tracksTotal ? `${Wi}/${Ui.tracksTotal}` : Wi.toString()), ei.add("PART_NUMBER");
            break;
          case "discNumber":
            ui("DISC", void 0 !== Ui.discsTotal ? `${Wi}/${Ui.discsTotal}` : Wi.toString()), ei.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, li.F)(Ri)
        }
        if (Ui.raw)
          for (const Ri in Ui.raw) {
            const ii = Ui.raw[Ri];
            null == ii || ei.has(Ri) || ("string" === typeof ii || ii instanceof Uint8Array) && ui(Ri, ii)
          }
        0 !== ii.length && (this.tagsElement = {
          id: OU.Tags,
          data: [{
            id: OU.Tag,
            data: [{
              id: OU.Targets,
              data: [{
                id: OU.TargetTypeValue,
                data: 50
              }, {
                id: OU.TargetType,
                data: "MOVIE"
              }]
            }, ...ii]
          }]
        })
      }
      maybeCreateAttachments() {
        const ii = this.output._metadataTags,
          ui = [],
          Ui = new Set,
          ei = ii.images ?? [];
        for (const Ri of ei) {
          let ii, ei = Ri.name;
          if (void 0 === ei) {
            ei = ("coverFront" === Ri.kind ? "cover" : "coverBack" === Ri.kind ? "back" : "image") + ((0, li.Db)(Ri.mimeType) ?? "")
          }
          for (;;) {
            ii = 0n;
            for (let ui = 0; ui < 8; ui++) ii <<= 8n, ii |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== ii && !Ui.has(ii)) break
          }
          Ui.add(ii), ui.push({
            id: OU.AttachedFile,
            data: [void 0 !== Ri.description ? {
              id: OU.FileDescription,
              data: new sU(Ri.description)
            } : null, {
              id: OU.FileName,
              data: new sU(ei)
            }, {
              id: OU.FileMediaType,
              data: Ri.mimeType
            }, {
              id: OU.FileData,
              data: Ri.data
            }, {
              id: OU.FileUID,
              data: ii
            }]
          })
        }
        for (const [Ri, Wi] of Object.entries(ii.raw ?? {})) {
          if (!(Wi instanceof Di.b)) continue;
          /^\d+$/.test(Ri) && (ei.find((ii => ii.mimeType === Wi.mimeType && (0, li.qd)(ii.data, Wi.data))) || ui.push({
            id: OU.AttachedFile,
            data: [void 0 !== Wi.description ? {
              id: OU.FileDescription,
              data: new sU(Wi.description)
            } : null, {
              id: OU.FileName,
              data: new sU(Wi.name ?? "")
            }, {
              id: OU.FileMediaType,
              data: Wi.mimeType ?? ""
            }, {
              id: OU.FileData,
              data: Wi.data
            }, {
              id: OU.FileUID,
              data: BigInt(Ri)
            }]
          }))
        }
        0 !== ui.length && (this.attachmentsElement = {
          id: OU.Attachments,
          data: ui
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const ii = {
          id: OU.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = ii, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(ii), this.format._options.onSegmentHeader) {
          const {
            data: ii,
            start: ui
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(ii, ui)
        }
      }
      createCues() {
        this.cues = {
          id: OU.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, li.I)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const ii of this.output.tracks)
          if (!ii.source._closed && !this.trackDatas.some((ui => ui.track === ii))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const ii = this.trackDatas.map((ii => {
          if ("video" === ii.type) return ii.info.decoderConfig.codec;
          if ("audio" === ii.type) return ii.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [ii.track.source._codec]
        }));
        return (ii => {
          let ui = (ii.hasVideo ? "video/" : ii.hasAudio ? "audio/" : "application/") + (ii.isWebM ? "webm" : "x-matroska");
          ii.codecStrings.length > 0 && (ui += `; codecs="${[...new Set(ii.codecStrings.filter(Boolean))].join(", ")}"`);
          return ui
        })({
          isWebM: this.format instanceof FU,
          hasVideo: this.trackDatas.some((ii => "video" === ii.type)),
          hasAudio: this.trackDatas.some((ii => "audio" === ii.type)),
          codecStrings: ii
        })
      }
      getVideoTrackData(ii, ui, Ui) {
        const ei = this.trackDatas.find((ui => ui.track === ii));
        if (ei) return ei;
        (0, Ri._)(Ui, ii.source._codec), (0, li.I)(Ui), (0, li.I)(Ui.decoderConfig), (0, li.I)(void 0 !== Ui.decoderConfig.codedWidth), (0, li.I)(void 0 !== Ui.decoderConfig.codedHeight);
        const Wi = Ui.decoderConfig.displayAspectWidth,
          mi = Ui.decoderConfig.displayAspectHeight,
          Gi = void 0 === Wi || void 0 === mi ? null : (0, li.dd)({
            num: Wi,
            den: mi
          }),
          Ii = {
            track: ii,
            type: "video",
            info: {
              width: Ui.decoderConfig.codedWidth,
              height: Ui.decoderConfig.codedHeight,
              aspectRatio: Gi,
              decoderConfig: Ui.decoderConfig,
              alphaMode: ii.metadata.canBeTransparent || (ui ? !!ui.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Ui.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === ii.source._codec ? Ii.codecPrivate = new Uint8Array((0, Ri.D)(Ii.info.decoderConfig.codec)) : "av1" === ii.source._codec ? Ii.codecPrivate = new Uint8Array((0, Ri.C)(Ii.info.decoderConfig.codec)) : "prores" === ii.source._codec && (Ii.codecPrivate = li.id.encode(Ui.decoderConfig.codec)), this.trackDatas.push(Ii), this.trackDatas.sort(((ii, ui) => ii.track.id - ui.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ii
      }
      getAudioTrackData(ii, ui, Ui) {
        const Wi = this.trackDatas.find((ui => ui.track === ii));
        if (Wi) return Wi;
        (0, Ri.U)(Ui, ii.source._codec), (0, li.I)(Ui), (0, li.I)(Ui.decoderConfig);
        const mi = {
          ...Ui.decoderConfig
        };
        let Ii = !1;
        if ("aac" === ii.source._codec && !mi.description) {
          if (!ui) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const ii = SU(Gi.tempFromBytes(ui.data));
          if (!ii) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ui = ei.f[ii.samplingFrequencyIndex],
            Ri = ei.b[ii.channelConfiguration];
          if (void 0 === Ui || void 0 === Ri) throw new Error("Invalid ADTS frame header.");
          mi.description = (0, ei.h)({
            objectType: ii.objectType,
            outputSampleRate: Ui,
            outputNumberOfChannels: Ri
          }), Ii = !0
        }
        const vi = {
          track: ii,
          type: "audio",
          info: {
            numberOfChannels: Ui.decoderConfig.numberOfChannels,
            sampleRate: Ui.decoderConfig.sampleRate,
            decoderConfig: mi,
            requiresAdtsStripping: Ii
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: mi.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(vi), this.trackDatas.sort(((ii, ui) => ii.track.id - ui.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), vi
      }
      getSubtitleTrackData(ii, ui) {
        const Ui = this.trackDatas.find((ui => ui.track === ii));
        if (Ui) return Ui;
        (0, Ri.Y)(ui), (0, li.I)(ui), (0, li.I)(ui.config);
        const ei = {
          track: ii,
          type: "subtitle",
          info: {
            config: ui.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: li.id.encode(ui.config.description),
          closed: !1
        };
        return this.trackDatas.push(ei), this.trackDatas.sort(((ii, ui) => ii.track.id - ui.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), ei
      }
      async addEncodedVideoPacket(ii, ui, Ui) {
        const ei = await this.mutex.acquire();
        try {
          const ei = this.getVideoTrackData(ii, ui, Ui);
          ei.info.alphaMode ??= !!ui.sideData.alpha;
          let Ri = ui.data;
          if ("prores" === ii.source._codec) {
            if (Ri.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Ri = Ri.subarray(8)
          }
          const Wi = "key" === ui.type;
          this.validateTimestamp(ei.track, ui.timestamp, Wi);
          let mi = ui.timestamp,
            Gi = ui.duration;
          void 0 !== ii.metadata.frameRate && (mi = (0, li.Pc)(mi, ii.metadata.frameRate), Gi = (0, li.Pc)(Gi, ii.metadata.frameRate));
          const Ii = ei.info.alphaMode ? ui.sideData.alpha ?? null : null,
            vi = this.createInternalChunk(Ri, mi, Gi, ui.type, Ii);
          "vp9" === ii.source._codec && this.fixVP9ColorSpace(ei, vi), ei.chunkQueue.push(vi), await this.interleaveChunks()
        } finally {
          ei()
        }
      }
      async addEncodedAudioPacket(ii, ui, Ui) {
        const ei = await this.mutex.acquire();
        try {
          const ei = this.getAudioTrackData(ii, ui, Ui);
          let Ri = ui.data;
          if (ei.info.requiresAdtsStripping) {
            const ii = SU(Gi.tempFromBytes(Ri));
            if (!ii) throw new Error("Expected ADTS frame, didn't get one.");
            const ui = null === ii.crcCheck ? 7 : 9;
            Ri = Ri.subarray(ui)
          }
          const Wi = "key" === ui.type;
          this.validateTimestamp(ei.track, ui.timestamp, Wi);
          const mi = this.createInternalChunk(Ri, ui.timestamp, ui.duration, ui.type);
          ei.chunkQueue.push(mi), await this.interleaveChunks()
        } finally {
          ei()
        }
      }
      async addSubtitleCue(ii, ui, Ui) {
        const ei = await this.mutex.acquire();
        try {
          const ei = this.getSubtitleTrackData(ii, Ui);
          this.validateTimestamp(ei.track, ui.timestamp, !0);
          let Ri = ui.text;
          const Wi = Math.round(1e3 * ui.timestamp);
          zi.g.lastIndex = 0, Ri = Ri.replace(zi.g, (ii => {
            const ui = (0, zi.k)(ii.slice(1, -1)) - Wi;
            return `<${(0,zi.f)(ui)}>`
          }));
          const mi = li.id.encode(Ri),
            Gi = `${ui.settings??""}\n${ui.identifier??""}\n${ui.notes??""}`,
            Ii = this.createInternalChunk(mi, ui.timestamp, ui.duration, "key", Gi.trim() ? li.id.encode(Gi) : null);
          ei.chunkQueue.push(Ii), await this.interleaveChunks()
        } finally {
          ei()
        }
      }
      async interleaveChunks() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (ii || this.allTracksAreKnown()) {
          ii: for (;;) {
            let ui = null,
              Ui = 1 / 0;
            for (const Ri of this.trackDatas) {
              if (!ii && 0 === Ri.chunkQueue.length && !Ri.closed) break ii;
              Ri.chunkQueue.length > 0 && Ri.chunkQueue[0].timestamp < Ui && (ui = Ri, Ui = Ri.chunkQueue[0].timestamp)
            }
            if (!ui) break;
            const ei = ui.chunkQueue.shift();
            this.writeBlock(ui, ei)
          }
          ii || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(ii, ui) {
        if ("key" !== ui.type) return;
        if (!ii.info.decoderConfig.colorSpace || !ii.info.decoderConfig.colorSpace.matrix) return;
        const Ui = new Qi.d(ui.data);
        Ui.skipBits(2);
        const ei = Ui.readBits(1),
          Ri = (Ui.readBits(1) << 1) + ei;
        3 === Ri && Ui.skipBits(1);
        if (Ui.readBits(1)) return;
        if (0 !== Ui.readBits(1)) return;
        Ui.skipBits(2);
        if (4817730 !== Ui.readBits(24)) return;
        Ri >= 2 && Ui.skipBits(1);
        const Wi = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [ii.info.decoderConfig.colorSpace.matrix];
        (0, li.Ad)(ui.data, Ui.pos, Ui.pos + 3, Wi)
      }
      createInternalChunk(ii, ui, Ui, ei) {
        return {
          data: ii,
          type: ei,
          timestamp: ui,
          duration: Ui,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(ii, ui) {
        this.segment || this.createSegment();
        const Ui = Math.round(1e3 * ui.timestamp),
          ei = this.trackDatas.every((Ui => {
            if (ii === Ui) return "key" === ui.type;
            const ei = Ui.chunkQueue[0];
            return ei ? "key" === ei.type : Ui.closed
          }));
        let Ri = !1;
        if (this.currentCluster) {
          (0, li.I)(null !== this.currentClusterStartMsTimestamp), (0, li.I)(null !== this.currentClusterMaxMsTimestamp);
          const ii = Ui - this.currentClusterStartMsTimestamp;
          Ri = ei && Ui > this.currentClusterMaxMsTimestamp && ii >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || ii > 32767
        } else Ri = !0;
        Ri && this.createNewCluster(Ui);
        const Wi = Ui - this.currentClusterStartMsTimestamp;
        if (Wi < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const ii = this.format instanceof FU ? "WebM" : "Matroska";
            mi.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${ii}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Gi = new Uint8Array(4),
          Ii = new DataView(Gi.buffer);
        Ii.setUint8(0, 128 | ii.track.id), Ii.setInt16(1, Wi, !1);
        const vi = Math.round(1e3 * ui.duration);
        if (!!ui.additions || "subtitle" === ii.type) {
          const ei = {
            id: OU.BlockGroup,
            data: [{
              id: OU.Block,
              data: [Gi, ui.data]
            }, "delta" === ui.type ? {
              id: OU.ReferenceBlock,
              data: new dU(ii.lastWrittenMsTimestamp - Ui)
            } : null, ui.additions ? {
              id: OU.BlockAdditions,
              data: [{
                id: OU.BlockMore,
                data: [{
                  id: OU.BlockAddID,
                  data: 1
                }, {
                  id: OU.BlockAdditional,
                  data: ui.additions
                }]
              }]
            } : null, vi > 0 ? {
              id: OU.BlockDuration,
              data: vi
            } : null]
          };
          this.ebmlWriter.writeEBML(ei)
        } else {
          Ii.setUint8(3, Number("key" === ui.type) << 7);
          const ii = {
            id: OU.SimpleBlock,
            data: [Gi, ui.data]
          };
          this.ebmlWriter.writeEBML(ii)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Ui), this.endTimestamp = Math.max(this.endTimestamp, Ui + vi), ii.lastWrittenMsTimestamp = Ui, this.trackDatasInCurrentCluster.has(ii) || this.trackDatasInCurrentCluster.set(ii, {
          firstMsTimestamp: Ui
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Ui)
      }
      createNewCluster(ii) {
        ii = Math.max(0, ii), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: OU.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: OU.Timestamp,
            data: ii
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = ii, this.currentClusterMaxMsTimestamp = ii, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, li.I)(this.currentCluster), !this.format._options.appendOnly) {
          const ii = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            ui = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(ii, 5), this.writer.seek(ui)
        }
        if (this.format._options.onCluster) {
          (0, li.I)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: ii,
            start: ui
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(ii, ui, this.currentClusterStartMsTimestamp / 1e3)
        }
        const ii = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          ui = new Map;
        for (const [ei, {
            firstMsTimestamp: Ri
          }] of this.trackDatasInCurrentCluster) ui.has(Ri) || ui.set(Ri, []), ui.get(Ri).push(ei);
        const Ui = [...ui.entries()].sort(((ii, ui) => ii[0] - ui[0]));
        for (const [ei, Ri] of Ui)(0, li.I)(this.cues), this.cues.data.push({
          id: OU.CuePoint,
          data: [{
            id: OU.CueTime,
            data: Math.max(0, ei)
          }, ...Ri.map((ui => ({
            id: OU.CueTrackPositions,
            data: [{
              id: OU.CueTrack,
              data: ui.track.id
            }, {
              id: OU.CueClusterPosition,
              data: ii
            }]
          })))]
        })
      }
      async onTrackClose(ii) {
        const ui = await this.mutex.acquire(),
          Ui = this.trackDatas.find((ui => ui.track === ii));
        Ui && (Ui.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), ui()
      }
      async finalize() {
        const ii = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const ui of this.trackDatas) ui.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, li.I)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const ii = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(ii, 6);
          const ui = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new YU(ui), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, li.I)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        ii()
      }
    }
    const jU = new Uint32Array(256);
    for (let xU = 0; xU < 256; xU++) {
      let ii = xU << 24;
      for (let ui = 0; ui < 8; ui++) ii = 2147483648 & ii ? ii << 1 ^ 79764919 : ii << 1;
      jU[xU] = ii >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const nU = new Uint32Array(256);
    for (let xU = 0; xU < 256; xU++) {
      let ii = xU << 24;
      for (let ui = 0; ui < 8; ui++) ii = 2147483648 & ii ? ii << 1 ^ 79764919 : ii << 1;
      nU[xU] = ii >>> 0 & 4294967295
    }
    const VU = ii => {
        let ui = 4294967295;
        for (let Ui = 0; Ui < ii.length; Ui++) {
          const ei = ii[Ui];
          ui = (ui << 8 ^ nU[ui >>> 24 ^ ei]) >>> 0
        }
        return ui
      },
      HU = new Uint8Array(16);
    {
      const ii = (0, li.nd)(HU);
      HU[0] = 0, ii.setUint16(1, 45069, !1), ii.setUint16(3, 1, !1), HU[5] = 193, HU[6] = 0, HU[7] = 0, ii.setUint16(8, 1, !1), ii.setUint16(10, 61440, !1), ii.setUint32(12, VU(HU.subarray(0, 12)), !1)
    }
    var EU;
    Ui(42925);
    ! function(ii) {
      ii[ii.PCM = 1] = "PCM", ii[ii.IEEE_FLOAT = 3] = "IEEE_FLOAT", ii[ii.ALAW = 6] = "ALAW", ii[ii.MULAW = 7] = "MULAW", ii[ii.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(EU || (EU = {}));
    Ui(42933), Ui(42948), Ui(42851);
    class fU {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((ii => Ri.q.includes(ii)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((ii => Ri.c.includes(ii)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((ii => Ri.n.includes(ii)))
      }
      _codecUnsupportedHint(ii) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class NU extends fU {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ii || "object" !== typeof ii) throw new TypeError("options must be an object.");
        if (void 0 !== ii.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(ii.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== ii.minimumFragmentDuration && (!(0, li.Vb)(ii.minimumFragmentDuration) || ii.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== ii.onFtyp && "function" !== typeof ii.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== ii.onMoov && "function" !== typeof ii.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== ii.onMdat && "function" !== typeof ii.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== ii.onMoof && "function" !== typeof ii.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== ii.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(ii.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = ii
      }
      getSupportedTrackCounts() {
        const ii = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: ii
          },
          audio: {
            min: 0,
            max: ii
          },
          subtitle: {
            min: 0,
            max: ii
          },
          total: {
            min: 0,
            max: ii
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
      _createMuxer(ii) {
        return new QU(ii, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class yU extends NU {
      constructor(ii) {
        super(ii)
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
        return [...Ri.q, ...Ri.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Ri.n]
      }
      _codecUnsupportedHint(ii) {
        return (new cU).getSupportedCodecs().includes(ii) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class KU extends NU {
      constructor(ii) {
        super(ii)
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
        return [...Ri.q, ...Ri.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Ri.n]
      }
    }
    class cU extends NU {
      constructor(ii) {
        super(ii)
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
        return [...Ri.q, ...Ri.c]
      }
      _codecUnsupportedHint(ii) {
        return (new yU).getSupportedCodecs().includes(ii) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class oU extends fU {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!ii || "object" !== typeof ii) throw new TypeError("options must be an object.");
        if (void 0 !== ii.appendOnly && "boolean" !== typeof ii.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== ii.minimumClusterDuration && (!(0, li.Vb)(ii.minimumClusterDuration) || ii.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== ii.onEbmlHeader && "function" !== typeof ii.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== ii.onSegmentHeader && "function" !== typeof ii.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== ii.onCluster && "function" !== typeof ii.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = ii
      }
      _createMuxer(ii) {
        return new kU(ii, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const ii = 127;
        return {
          video: {
            min: 0,
            max: ii
          },
          audio: {
            min: 0,
            max: ii
          },
          subtitle: {
            min: 0,
            max: ii
          },
          total: {
            min: 0,
            max: ii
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
        return [...Ri.q, ...Ri.e, ...Ri.j.filter((ii => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(ii))), ...Ri.n]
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
    class FU extends oU {
      constructor(ii) {
        super(ii)
      }
      getSupportedCodecs() {
        return [...Ri.q.filter((ii => ["vp8", "vp9", "av1"].includes(ii))), ...Ri.c.filter((ii => ["opus", "vorbis"].includes(ii))), ...Ri.n]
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
      _codecUnsupportedHint(ii) {
        return (new oU).getSupportedCodecs().includes(ii) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42851: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => di
    });
    var ei = Ui(42853),
      Ri = Ui(42859),
      Wi = Ui(42863),
      mi = Ui(42948),
      li = Ui(42918),
      Gi = Ui(42915),
      Ii = Ui(42896),
      vi = Ui(42925),
      Si = Ui(42885);
    const Pi = ["video", "audio", "subtitle"];
    class Di {
      constructor(ii, ui, Ui, ei, Ri) {
        this.id = ii, this.output = ui, this.type = Ui, this.source = ei, this.metadata = Ri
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
      canBePairedWith(ii) {
        if (!(ii instanceof Di)) throw new TypeError("other must be an OutputTrack.");
        if (this === ii) return !1;
        const ui = (0, ei.ld)(this.metadata.group),
          Ui = (0, ei.ld)(ii.metadata.group);
        for (const ei of ui) {
          if (this.type !== ii.type && Ui.some((ii => ei === ii))) return !0;
          if (Ui.some((ii => ei._pairedGroups.has(ii)))) return !0
        }
        return !1
      }
    }
    class Zi extends Di {
      constructor(ii, ui, Ui, ei) {
        super(ii, ui, "video", Ui, ei)
      }
    }
    class Xi extends Di {
      constructor(ii, ui, Ui, ei) {
        super(ii, ui, "audio", Ui, ei)
      }
    }
    class Qi extends Di {
      constructor(ii, ui, Ui, ei) {
        super(ii, ui, "subtitle", Ui, ei)
      }
    }
    class zi {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(ii) {
        if (!(ii instanceof zi)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === ii) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(ii), ii._pairedGroups.add(this)
      }
    }
    const Yi = ii => {
      if (!ii || "object" !== typeof ii) throw new TypeError("metadata must be an object.");
      if (void 0 !== ii.languageCode && !(0, ei.Qb)(ii.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== ii.name && "string" !== typeof ii.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== ii.disposition && (0, Ri.s)(ii.disposition), void 0 !== ii.maximumPacketCount && (!Number.isInteger(ii.maximumPacketCount) || ii.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== ii.bitrate && (!Number.isFinite(ii.bitrate) || ii.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== ii.averageBitrate && (!Number.isFinite(ii.averageBitrate) || ii.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== ii.group && !(ii.group instanceof zi) && (!Array.isArray(ii.group) || ii.group.some((ii => !(ii instanceof zi))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class di extends ei.j {
      get target() {
        const ii = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(ii);
        const ui = this._getRootTarget();
        if ((0, ei._b)(ui)) throw new TypeError(ii);
        return ui
      }
      constructor(ii) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new zi, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new ei.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !ii || "object" !== typeof ii) throw new TypeError("options must be an object.");
        if (!(ii.format instanceof Wi.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(ii.target instanceof li.h || ii.target instanceof li.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (ii.target instanceof li.h && this._rememberTarget(ii.target), void 0 !== ii.initTarget && !(ii.initTarget instanceof li.h) && "function" !== typeof ii.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== ii.onFinalize && "function" !== typeof ii.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = ii.format, this._target = ii.target, this._onFinalize = ii.onFinalize ?? null, this._initTarget = ii.initTarget ?? null, this._initTarget instanceof li.h && this._rememberTarget(this._initTarget), this._muxer = ii.format._createMuxer(this)
      }
      _getTargetValidated(ii) {
        (0, ei.I)(this._target instanceof li.g);
        const ui = this._target.getTarget(ii),
          Ui = ii => {
            if (!(ii instanceof li.h)) throw new TypeError("getTarget must return a Target.");
            return ii
          };
        return (0, ei._b)(ui) ? ui.then(Ui) : Ui(ui)
      }
      async _getTarget(ii) {
        (0, ei.I)(this._target instanceof li.g);
        const ui = await this._getTargetValidated(ii);
        return this._emit("target", {
          target: ui,
          request: ii,
          isRoot: ii.isRoot
        }), "canceled" === this.state ? await ui._close() : this._rememberTarget(ui), ui
      }
      _rememberTarget(ii) {
        this._unfinalizedTargets.add(ii), ii.on("finalized", (() => this._unfinalizedTargets.delete(ii)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, ei.I)(null !== this._initTarget), this._initTarget instanceof li.h) return this._initTarget;
        const ii = await this._initTarget();
        return "canceled" === this.state ? await ii._close() : this._rememberTarget(ii), ii
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof li.h) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const ii = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          ui = this._getTargetValidated(ii),
          Ui = ui => ("canceled" === this.state ? ui._close() : this._rememberTarget(ui), this._emit("target", {
            target: ui,
            request: ii,
            isRoot: !0
          }), this._rootTarget = ui, ui);
        return (0, ei._b)(ui) ? this._rootTargetPromise = ui.then(Ui) : Ui(ui)
      }
      _getRootWriter(ii) {
        return this._rootWriterPromise ??= (async () => {
          const ui = await this._getRootTarget(),
            Ui = new Gi.b(ui, "boolean" === typeof ii ? ii : ii(ui));
          return Ui.start(), Ui
        })()
      }
      addVideoTrack(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ii instanceof mi.l)) throw new TypeError("source must be a VideoSource.");
        if (Yi(ui), void 0 !== ui.rotation && ![0, 90, 180, 270].includes(ui.rotation)) throw new TypeError(`Invalid video rotation: ${ui.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== ui.flip && "boolean" !== typeof ui.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== ui.transformationMatrix && (!Array.isArray(ui.transformationMatrix) || 9 !== ui.transformationMatrix.length || !ui.transformationMatrix.every((ii => Number.isFinite(ii))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== ui.frameRate && (!Number.isFinite(ui.frameRate) || ui.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${ui.frameRate}. Must be a positive number.`);
        if (void 0 !== ui.hasOnlyKeyPackets && "boolean" !== typeof ui.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== ui.canBeTransparent && "boolean" !== typeof ui.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== ui.decoderConfig && (0, Si._)({
            decoderConfig: ui.decoderConfig
          }, ii._codec), void 0 !== ui.primingPacket) {
          if (!(ui.primingPacket instanceof vi.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ui.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ui = {
          ...ui
        };
        return Ui.group ??= this.defaultTrackGroup, this._addTrack(new Zi(this.tracks.length + 1, this, ii, Ui))
      }
      addAudioTrack(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ii instanceof mi.b)) throw new TypeError("source must be an AudioSource.");
        if (Yi(ui), void 0 !== ui.decoderConfig && (0, Si.U)({
            decoderConfig: ui.decoderConfig
          }, ii._codec), void 0 !== ui.primingPacket) {
          if (!(ui.primingPacket instanceof vi.b)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === ui.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ui = {
          ...ui
        };
        return Ui.group ??= this.defaultTrackGroup, this._addTrack(new Xi(this.tracks.length + 1, this, ii, Ui))
      }
      addSubtitleTrack(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(ii instanceof mi.k)) throw new TypeError("source must be a SubtitleSource.");
        Yi(ui);
        const Ui = {
          ...ui
        };
        return Ui.group ??= this.defaultTrackGroup, this._addTrack(new Qi(this.tracks.length + 1, this, ii, Ui))
      }
      setMetadataTags(ii) {
        if ((0, Ri.p)(ii), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = ii
      }
      _addTrack(ii) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (ii.source._connectedTrack) throw new Error("Source is already used for a track.");
        const ui = this.format.getSupportedTrackCounts(),
          Ui = this.tracks.reduce(((ui, Ui) => ui + (Ui.type === ii.type ? 1 : 0)), 0),
          ei = ui[ii.type].max;
        if (Ui === ei) throw new Error(0 === ei ? `${this.format._name} does not support ${ii.type} tracks.` : `${this.format._name} does not support more than ${ei} ${ii.type} track` + (1 === ei ? "" : "s") + ".");
        const Ri = ui.total.max;
        if (this.tracks.length === Ri) throw new Error(`${this.format._name} does not support more than ${Ri} tracks` + (1 === Ri ? "" : "s") + " in total.");
        if (ii.isVideoTrack()) {
          const ui = this.format.getSupportedVideoCodecs();
          if (0 === ui.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(ii.source._codec));
          if (!ui.includes(ii.source._codec)) throw new Error(`Codec '${ii.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${ui.map((ii=>`'${ii}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ii.source._codec))
        } else if (ii.isAudioTrack()) {
          const ui = this.format.getSupportedAudioCodecs();
          if (0 === ui.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(ii.source._codec));
          if (!ui.includes(ii.source._codec)) throw new Error(`Codec '${ii.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ui.map((ii=>`'${ii}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ii.source._codec))
        } else if (ii.isSubtitleTrack()) {
          const ui = this.format.getSupportedSubtitleCodecs();
          if (0 === ui.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(ii.source._codec));
          if (!ui.includes(ii.source._codec)) throw new Error(`Codec '${ii.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ui.map((ii=>`'${ii}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ii.source._codec))
        }
        return this.tracks.push(ii), ii.source._connectedTrack = ii, ii
      }
      hasEnoughTracks() {
        const ii = this.format.getSupportedTrackCounts();
        for (const Ui of Pi) {
          if (this.tracks.reduce(((ii, ui) => ii + (ui.type === Ui ? 1 : 0)), 0) < ii[Ui].min) return !1
        }
        const ui = ii.total.min;
        return !(this.tracks.length < ui)
      }
      async start() {
        const ii = this.format.getSupportedTrackCounts();
        for (const Ui of Pi) {
          const ui = this.tracks.reduce(((ii, ui) => ii + (ui.type === Ui ? 1 : 0)), 0),
            ei = ii[Ui].min;
          if (ui < ei) throw new Error(ei === ii[Ui].max ? `${this.format._name} requires exactly ${ei} ${Ui} track${1===ei?"":"s"}.` : `${this.format._name} requires at least ${ei} ${Ui} track${1===ei?"":"s"}.`)
        }
        const ui = ii.total.min;
        if (this.tracks.length < ui) throw new Error(ui === ii.total.max ? `${this.format._name} requires exactly ${ui} track` + (1 === ui ? "" : "s") + "." : `${this.format._name} requires at least ${ui} track` + (1 === ui ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Ii.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const ii = this._mutex.acquire();
          try {
            await this._muxer.start();
            const ii = this.tracks.map((ii => ii.source._start()));
            await Promise.all(ii)
          } finally {
            (await ii)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const ii = await this._mutex.acquire();
          try {
            const ii = this.tracks.map((ii => ii.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(ii), await Promise.all([...this._unfinalizedTargets].map((ii => ii._close()))), this._unfinalizedTargets.clear()
          } finally {
            ii()
          }
        })() : void("finalized" === this.state && Ii.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Ii.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const ii = await this._mutex.acquire();
          try {
            const ii = this.tracks.map((ii => ii.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(ii), await this._muxer.finalize(), this._rootWriterPromise) {
              const ii = await this._rootWriterPromise;
              ii.finalized || (await ii.flush(), await ii.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (ui) {
            throw this.state = "canceled", ui
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((ii => ii._close().catch((() => {}))))), this._unfinalizedTargets.clear(), ii()
          }
        })()
      }
    }
  },
  42925: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      c: () => Ri
    });
    var ei = Ui(42853);
    const Ri = new Uint8Array(0);
    class Wi {
      constructor(ii, ui, Ui, ei) {
        let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          mi = arguments.length > 5 ? arguments[5] : void 0,
          li = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = ii, this.type = ui, this.timestamp = Ui, this.duration = ei, this.sequenceNumber = Wi, ii === Ri && void 0 === mi) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === mi && (mi = ii.byteLength), !(ii instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== ui && "delta" !== ui) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Ui)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(ei) || ei < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Wi)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(mi) || mi < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== li && ("object" !== typeof li || !li)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== li?.alpha && !(li.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== li?.alphaByteLength && (!Number.isInteger(li.alphaByteLength) || li.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = mi, this.sideData = li ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Ri
      }
      get microsecondTimestamp() {
        return Math.trunc(ei.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(ei.s * this.duration)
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
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: ii,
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
      static fromEncodedChunk(ii, ui) {
        if (!(ii instanceof EncodedVideoChunk || ii instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Ui = new Uint8Array(ii.byteLength);
        return ii.copyTo(Ui), new Wi(Ui, ii.type, ii.timestamp / 1e6, (ii.duration ?? 0) / 1e6, void 0, void 0, ui)
      }
      clone(ii) {
        if (void 0 !== ii && ("object" !== typeof ii || null === ii)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== ii?.data && !(ii.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== ii?.type && "key" !== ii.type && "delta" !== ii.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== ii?.timestamp && !Number.isFinite(ii.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== ii?.duration && !Number.isFinite(ii.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== ii?.sequenceNumber && !Number.isFinite(ii.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== ii?.sideData && ("object" !== typeof ii.sideData || null === ii.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Wi(ii?.data ?? this.data, ii?.type ?? this.type, ii?.timestamp ?? this.timestamp, ii?.duration ?? this.duration, ii?.sequenceNumber ?? this.sequenceNumber, this.byteLength, ii?.sideData ?? this.sideData)
      }
    }
  },
  42941: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Hi,
      f: () => Di,
      j: () => Fi,
      n: () => ci,
      r: () => Oi
    });
    var ei = Ui(42853),
      Ri = Ui(42896),
      Wi = function(ii, ui, Ui) {
        if (null !== ui && void 0 !== ui) {
          if ("object" !== typeof ui && "function" !== typeof ui) throw new TypeError("Object expected.");
          var ei, Ri;
          if (Ui) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            ei = ui[Symbol.asyncDispose]
          }
          if (void 0 === ei) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            ei = ui[Symbol.dispose], Ui && (Ri = ei)
          }
          if ("function" !== typeof ei) throw new TypeError("Object not disposable.");
          Ri && (ei = function() {
            try {
              Ri.call(this)
            } catch (ii) {
              return Promise.reject(ii)
            }
          }), ii.stack.push({
            value: ui,
            dispose: ei,
            async: Ui
          })
        } else Ui && ii.stack.push({
          async: !0
        });
        return ui
      },
      mi = function(ii) {
        return function(ui) {
          function Ui(Ui) {
            ui.error = ui.hasError ? new ii(Ui, ui.error, "An error was suppressed during disposal.") : Ui, ui.hasError = !0
          }
          var ei, Ri = 0;
          return function ii() {
            for (; ei = ui.stack.pop();) try {
              if (!ei.async && 1 === Ri) return Ri = 0, ui.stack.push(ei), Promise.resolve().then(ii);
              if (ei.dispose) {
                var Wi = ei.dispose.call(ei.value);
                if (ei.async) return Ri |= 2, Promise.resolve(Wi).then(ii, (function(ui) {
                  return Ui(ui), ii()
                }))
              } else Ri |= 1
            } catch (mi) {
              Ui(mi)
            }
            if (1 === Ri) return ui.hasError ? Promise.reject(ui.error) : Promise.resolve();
            if (ui.hasError) throw ui.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(ii, ui, Ui) {
        var ei = new Error(Ui);
        return ei.name = "SuppressedError", ei.error = ii, ei.suppressed = ui, ei
      });
    (0, ei.Ec)();
    let li = -1 / 0,
      Gi = -1 / 0,
      Ii = null;
    "undefined" !== typeof FinalizationRegistry && (Ii = new FinalizationRegistry((ii => {
      const ui = performance.now();
      "video" === ii.type ? (ui - li >= 1e3 && (Ri.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), li = ui), "undefined" !== typeof VideoFrame && ii.data instanceof VideoFrame && ii.data.close()) : (ui - Gi >= 1e3 && (Ri.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Gi = ui), "undefined" !== typeof AudioData && ii.data instanceof AudioData && ii.data.close())
    })));
    class vi {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const Si = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Pi = new Set(Si);
    class Di {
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
        return Math.trunc(ei.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(ei.s * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(ii, ui) {
        if (this._closed = !1, ii instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && ii instanceof SharedArrayBuffer || ArrayBuffer.isView(ii)) {
          if (!ui || "object" !== typeof ui) throw new TypeError("init must be an object.");
          if (void 0 === ui.format || !Pi.has(ui.format)) throw new TypeError("init.format must be one of: " + Si.join(", "));
          if (!Number.isInteger(ui.codedWidth) || ui.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(ui.codedHeight) || ui.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== ui.rotation && ![0, 90, 180, 270].includes(ui.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ui.flip && "boolean" !== typeof ui.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ui.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ui.duration && (!Number.isFinite(ui.duration) || ui.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ui.layout) {
            if (!Array.isArray(ui.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const ii of ui.layout) {
              if (!ii || "object" !== typeof ii || Array.isArray(ii)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(ii.offset) || ii.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(ii.stride) || ii.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== ui.visibleRect && (0, ei.td)(ui.visibleRect, "init.visibleRect"), void 0 !== ui.displayWidth && (!Number.isInteger(ui.displayWidth) || ui.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== ui.displayHeight && (!Number.isInteger(ui.displayHeight) || ui.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== ui.displayWidth !== (void 0 !== ui.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = ui.format, this.rotation = ui.rotation ?? 0, this.flip = ui.flip ?? !1, this.timestamp = ui.timestamp, this.duration = ui.duration ?? 0;
          const Ui = ui.layout ?? Ti(ui.format, ui.codedWidth, ui.codedHeight);
          let Ri = ui.colorSpace ?? null;
          null === Ri && (Ri = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: ui.visibleRect?.left ?? 0,
            top: ui.visibleRect?.top ?? 0,
            width: ui.visibleRect?.width ?? ui.codedWidth,
            height: ui.visibleRect?.height ?? ui.codedHeight
          }, void 0 !== ui.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? ui.displayWidth : ui.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? ui.displayHeight : ui.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = ui._doNotCopy ? (0, ei.od)(ii) : (0, ei.od)(ii).slice(), this._layout = Ui, this.colorSpace = new Yi(Ri)
        } else if ("undefined" !== typeof VideoFrame && ii instanceof VideoFrame) {
          if (void 0 !== ui?.rotation && ![0, 90, 180, 270].includes(ui.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ui?.flip && "boolean" !== typeof ui.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== ui?.timestamp && !Number.isFinite(ui?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== ui?.duration && (!Number.isFinite(ui.duration) || ui.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== ui?.visibleRect && (0, ei.td)(ui.visibleRect, "init.visibleRect"), this._data = ii, this._layout = null, this.format = ii.format, this.visibleRect = {
            left: ii.visibleRect?.x ?? 0,
            top: ii.visibleRect?.y ?? 0,
            width: ii.visibleRect?.width ?? ii.codedWidth,
            height: ii.visibleRect?.height ?? ii.codedHeight
          }, this.rotation = ui?.rotation ?? 0, this.flip = ui?.flip ?? !1, this.squarePixelWidth = ii.displayWidth, this.squarePixelHeight = ii.displayHeight, this.timestamp = ui?.timestamp ?? ii.timestamp / 1e6, this.duration = ui?.duration ?? (ii.duration ?? 0) / 1e6, this.colorSpace = new Yi(ii.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && ii instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && ii instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && ii instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && ii instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && ii instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && ii instanceof OffscreenCanvas) {
          if (!ui || "object" !== typeof ui) throw new TypeError("init must be an object.");
          if (void 0 !== ui.rotation && ![0, 90, 180, 270].includes(ui.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ui.flip && "boolean" !== typeof ui.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ui.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ui.duration && (!Number.isFinite(ui.duration) || ui.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== ui.visibleRect && (0, ei.td)(ui.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Di(new VideoFrame(ii, {
            timestamp: Math.trunc(ui.timestamp * ei.s),
            duration: Math.trunc((ui.duration ?? 0) * ei.s) || void 0,
            visibleRect: ui.visibleRect && {
              x: ui.visibleRect.left,
              y: ui.visibleRect.top,
              width: ui.visibleRect.width,
              height: ui.visibleRect.height
            }
          }), ui);
          let Ui = 0,
            Ri = 0;
          if ("naturalWidth" in ii ? (Ui = ii.naturalWidth, Ri = ii.naturalHeight) : "videoWidth" in ii ? (Ui = ii.videoWidth, Ri = ii.videoHeight) : "width" in ii && (Ui = Number(ii.width), Ri = Number(ii.height)), !Ui || !Ri) throw new TypeError("Could not determine dimensions.");
          const Wi = ui.visibleRect ?? {
              left: 0,
              top: 0,
              width: Ui,
              height: Ri
            },
            mi = new OffscreenCanvas(Wi.width, Wi.height),
            li = mi.getContext("2d", {
              alpha: (0, ei.Ob)(),
              willReadFrequently: !0
            });
          if (!li) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          li.drawImage(ii, -Wi.left, -Wi.top), this._data = mi, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Wi.width,
            height: Wi.height
          }, this.squarePixelWidth = Wi.width, this.squarePixelHeight = Wi.height, this.rotation = ui.rotation ?? 0, this.flip = ui.flip ?? !1, this.timestamp = ui.timestamp, this.duration = ui.duration ?? 0, this.colorSpace = new Yi({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(ii instanceof vi)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!ui || "object" !== typeof ui) throw new TypeError("init must be an object.");
          if (void 0 !== ui.rotation && ![0, 90, 180, 270].includes(ui.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== ui.flip && "boolean" !== typeof ui.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(ui.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== ui.duration && (!Number.isFinite(ui.duration) || ui.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = ii, ii._referenceCount++, this.format = ii.getFormat(), null !== this.format && !Si.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: ii.getCodedWidth(),
              height: ii.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = ii.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = ii.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = ui.rotation ?? 0, this.flip = ui.flip ?? !1, this.timestamp = ui.timestamp, this.duration = ui.duration ?? 0, this.colorSpace = ii.getColorSpace()
        }
        this.encodeOptions = ui?.encodeOptions ?? {}, this.pixelAspectRatio = (0, ei.dd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Ii?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, ei.I)(null !== this._data), this._data instanceof vi ? new Di(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : di(this._data) ? new Di(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, ei.I)(this._layout), new Di(this._data, {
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
        })) : new Di(this._data, {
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
        this._closed || (Ii?.unregister(this), this._data instanceof vi ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : di(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (ti(ii), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ii.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (di(this._data)) return this._data.allocationSize(ii);
        return gi(this, ii).allocationSize
      }
      async copyTo(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, ei.Eb)(ii)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (ti(ui), this._closed) throw new Error("VideoSample is closed.");
        if (null == (ui.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, ei.I)(null !== this._data), di(this._data)) return this._data.copyTo(ii, ui);
        if (ui.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(ui.format)) {
          if (!(this._data instanceof vi)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Ui = this.toVideoFrame(),
              ei = await Ui.copyTo(ii, ui);
            return Ui.close(), ei
          } {
            const Ui = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const ei = Wi(Ui, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, ui.colorSpace ?? "srgb"), !1);
              if (!(ei instanceof Di)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ei.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${ei.format}' instead.`);
              return await ei.copyTo(ii, ui)
            } catch (Pi) {
              Ui.error = Pi, Ui.hasError = !0
            } finally {
              mi(Ui)
            }
          }
        }
        const Ui = gi(this, ui);
        (0, ei.I)(this.format);
        const Ri = (0, ei.od)(ii);
        if (Ri.byteLength < Ui.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Ui.allocationSize}, Available: ${Ri.byteLength}`);
        const li = qi(this.format);
        let Gi;
        if (this._data instanceof vi) {
          let ii = this._data.getDataPlanes();
          if ((0, ei._b)(ii) && (ii = await ii), !Array.isArray(ii) || ii.some((ii => !(ii.data instanceof Uint8Array) || !Number.isInteger(ii.stride) || ii.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Gi = ii
        } else if (this._data instanceof Uint8Array)(0, ei.I)(this._layout), (0, ei.I)(this._layout.length === li.length), Gi = this._layout.map(((ii, ui) => {
          const Ui = Math.ceil(this.codedHeight / li[ui].heightDivisor);
          return {
            data: this._data.subarray(ii.offset, ii.offset + ii.stride * Ui),
            stride: ii.stride
          }
        }));
        else {
          const ii = this._data.getContext("2d");
          (0, ei.I)(ii);
          const ui = ii.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Gi = [{
            data: (0, ei.od)(ui.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Ii = [],
          Si = li.length;
        for (let ei = 0; ei < Si; ei++) {
          const ii = Ui.computedLayouts[ei],
            ui = Gi[ei].stride,
            Wi = Gi[ei].data;
          let mi = ii.sourceTop * ui;
          mi += ii.sourceLeftBytes;
          let li = ii.destinationOffset;
          const vi = ii.sourceWidthBytes,
            Si = {
              offset: li,
              stride: ii.destinationStride
            };
          for (let Ui = 0; Ui < ii.sourceHeight; Ui++) {
            if (mi + vi > Wi.byteLength) throw new Error("Source buffer OOB read.");
            if (li + vi > Ri.byteLength) throw new Error("Destination buffer OOB write.");
            const Ui = Wi.subarray(mi, mi + vi);
            Ri.set(Ui, li), mi += ui, li += ii.destinationStride
          }
          Ii.push(Si)
        }
        if (void 0 !== ui.format) {
          const ii = this.format.startsWith("RGB") !== ui.format.startsWith("RGB"),
            ei = this.format.includes("X") && ui.format.includes("A");
          if (ii || ei)
            for (let ui = 0; ui < Ui.allocationSize; ui += 4) {
              if (ii) {
                const ii = Ri[ui],
                  Ui = Ri[ui + 2];
                Ri[ui] = Ui, Ri[ui + 2] = ii
              }
              ei && (Ri[ui + 3] = 255)
            }
        }
        return Ii
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, ei.I)(null !== this._data), this._data instanceof vi) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const ii = this._data.getDataPlanes();
          if ((0, ei._b)(ii)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const ui = ii.reduce(((ii, ui) => ii + ui.data.byteLength), 0),
            Ui = new Uint8Array(ui);
          let Ri = 0;
          const Wi = [];
          for (const ei of ii) Ui.set(ei.data, Ri), Wi.push(Ri), Ri += ei.data.byteLength;
          return new VideoFrame(Ui, {
            format: this.format,
            layout: ii.map(((ii, ui) => ({
              offset: Wi[ui],
              stride: ii.stride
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
        return di(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, ei.I)(this._layout), new VideoFrame(this._data, {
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
      draw(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        let Ii = 0,
          vi = 0,
          Si = this.displayWidth,
          Pi = this.displayHeight,
          Di = 0,
          Zi = 0,
          Xi = this.displayWidth,
          Qi = this.displayHeight;
        if (void 0 !== Wi ? (Ii = ui, vi = Ui, Si = ei, Pi = Ri, Di = Wi, Zi = mi, void 0 !== li ? (Xi = li, Qi = Gi) : (Xi = Si, Qi = Pi)) : (Di = ui, Zi = Ui, void 0 !== ei && (Xi = ei, Qi = Ri)), !("undefined" !== typeof CanvasRenderingContext2D && ii instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ii instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Ii)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(vi)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(Si) || Si < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Pi) || Pi < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Di)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Zi)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Xi) || Xi < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Qi) || Qi < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Ii,
          sy: vi,
          sWidth: Si,
          sHeight: Pi
        } = this._unmapSourceRegion(Ii, vi, Si, Pi, this.rotation, this.flip));
        const zi = this.toCanvasImageSource();
        ii.save();
        const Yi = Di + Xi / 2,
          di = Zi + Qi / 2;
        ii.translate(Yi, di), this.flip && ii.scale(-1, 1), ii.rotate(this.rotation * Math.PI / 180);
        const si = this.rotation % 180 === 0 ? 1 : Xi / Qi;
        ii.scale(1 / si, si), ii.drawImage(zi, Ii, vi, Si, Pi, -Xi / 2, -Qi / 2, Xi, Qi), ii.restore()
      }
      drawWithFit(ii, ui) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && ii instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && ii instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!ui || "object" !== typeof ui) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(ui.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== ui.rotation && ![0, 90, 180, 270].includes(ui.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== ui.flip && "boolean" !== typeof ui.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== ui.crop && Oi(ui.crop, "options.");
        const Ui = ii.canvas.width,
          ei = ii.canvas.height,
          Ri = ui.rotation ?? this.rotation,
          Wi = ui.flip ?? this.flip,
          [mi, li] = Ri % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Gi, Ii, vi, Si, Pi = ui.crop;
        Pi && (Pi = si(Pi, mi, li));
        const {
          sx: Di,
          sy: Zi,
          sWidth: Xi,
          sHeight: Qi
        } = this._unmapSourceRegion(ui.crop?.left ?? 0, ui.crop?.top ?? 0, ui.crop?.width ?? mi, ui.crop?.height ?? li, Ri, Wi);
        if ("fill" === ui.fit) Gi = 0, Ii = 0, vi = Ui, Si = ei;
        else {
          const [ii, Ri] = ui.crop ? [ui.crop.width, ui.crop.height] : [mi, li], Wi = "contain" === ui.fit ? Math.min(Ui / ii, ei / Ri) : Math.max(Ui / ii, ei / Ri);
          vi = ii * Wi, Si = Ri * Wi, Gi = (Ui - vi) / 2, Ii = (ei - Si) / 2
        }
        ii.save();
        const zi = Ri % 180 === 0 ? 1 : vi / Si;
        ii.translate(Ui / 2, ei / 2), Wi && ii.scale(-1, 1), ii.rotate(Ri * Math.PI / 180), ii.scale(1 / zi, zi), ii.translate(-Ui / 2, -ei / 2), ii.drawImage(this.toCanvasImageSource(), Di, Zi, Xi, Qi, Gi, Ii, vi, Si), ii.restore()
      }
      _unmapSourceRegion(ii, ui, Ui, ei, Ri, Wi) {
        if (Wi) {
          ii = (Ri % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - ii - Ui
        }
        return 90 === Ri ? [ii, ui, Ui, ei] = [ui, this.squarePixelHeight - ii - Ui, ei, Ui] : 180 === Ri ? [ii, ui] = [this.squarePixelWidth - ii - Ui, this.squarePixelHeight - ui - ei] : 270 === Ri && ([ii, ui, Ui, ei] = [this.squarePixelWidth - ui - ei, ii, ei, Ui]), {
          sx: ii,
          sy: ui,
          sWidth: Ui,
          sHeight: ei
        }
      }
      _drawWithFitAndMipmapping(ii, ui, Ui) {
        const ei = ii.width,
          Ri = ii.height,
          [Wi, mi] = Ui.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          li = Ui.crop ? Ui.crop.width : Wi,
          Gi = Ui.crop ? Ui.crop.height : mi;
        let Ii = 0;
        2 * ei < li && 2 * Ri < Gi && (Ii = Math.floor(Math.log2(Math.min(li / ei, Gi / Ri))));
        const vi = ei * 2 ** Ii,
          Si = Ri * 2 ** Ii,
          {
            canvas: Pi,
            context: Di,
            isNew: Zi
          } = Ii > 0 ? zi(vi, Si) : {
            canvas: ii,
            context: ui,
            isNew: Ui.targetIsFresh
          };
        Di.imageSmoothingQuality = "high", Ui.fillBlack ? (Di.fillStyle = "black", Di.fillRect(0, 0, vi, Si)) : Zi || Di.clearRect(0, 0, vi, Si), this.drawWithFit(Di, {
          fit: Ui.fit,
          rotation: Ui.rotation,
          flip: Ui.flip,
          crop: Ui.crop
        }), Di.globalCompositeOperation = "copy";
        for (let Xi = Ii; Xi > 1; Xi--) {
          const ii = ei * 2 ** Xi,
            ui = Ri * 2 ** Xi;
          Di.drawImage(Pi, 0, 0, ii, ui, 0, 0, ii / 2, ui / 2)
        }
        Di.globalCompositeOperation = "source-over", Ii > 0 && (ui.imageSmoothingQuality = "high", ui.globalCompositeOperation = "copy", ui.drawImage(Pi, 0, 0, 2 * ei, 2 * Ri, 0, 0, ei, Ri), ui.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, ei.I)(null !== this._data), this._data instanceof vi || this._data instanceof Uint8Array) {
          const ii = this.toVideoFrame();
          return queueMicrotask((() => ii.close())), ii
        }
        return this._data
      }
      async transform(ii) {
        if (!ii || "object" !== typeof ii) throw new TypeError("options must be an object.");
        if (void 0 !== ii.width && (!Number.isInteger(ii.width) || ii.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== ii.height && (!Number.isInteger(ii.height) || ii.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== ii.roundDimensionsTo && (!Number.isInteger(ii.roundDimensionsTo) || ii.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== ii.fit && !["fill", "contain", "cover"].includes(ii.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== ii.width && void 0 !== ii.height && void 0 === ii.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== ii.rotate && ![0, 90, 180, 270].includes(ii.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== ii.flip && "boolean" !== typeof ii.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== ii.crop && Oi(ii.crop, "options."), void 0 !== ii.alpha && !["keep", "discard"].includes(ii.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: ui,
          flip: Ui
        } = (0, ei.hb)(this.rotation, this.flip, ii.rotate ?? 0, ii.flip ?? !1), [Ri, Wi] = ui % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let mi = ii.crop;
        mi && (mi = si(mi, Ri, Wi));
        const li = mi ? mi.width : Ri,
          Gi = mi ? mi.height : Wi,
          Ii = li / Gi;
        let vi, Si;
        void 0 !== ii.width && void 0 === ii.height ? (vi = ii.width, Si = vi / Ii) : void 0 === ii.width && void 0 !== ii.height ? (Si = ii.height, vi = Si * Ii) : void 0 !== ii.width && void 0 !== ii.height ? (vi = ii.width, Si = ii.height) : (vi = li, Si = Gi), vi = (0, ei.Qc)(vi, ii.roundDimensionsTo ?? 1), Si = (0, ei.Qc)(Si, ii.roundDimensionsTo ?? 1);
        const Pi = {
          width: vi,
          height: Si,
          fit: ii.fit ?? "fill",
          rotation: ui,
          flip: Ui,
          crop: mi ?? {
            left: 0,
            top: 0,
            width: Ri,
            height: Wi
          },
          alpha: ii.alpha ?? "keep"
        };
        for (const Di of Zi) {
          let ii = Di(this, Pi);
          if ((0, ei._b)(ii) && (ii = await ii), null !== ii) return ii
        }
        const {
          canvas: Xi,
          context: Qi,
          isNew: Yi
        } = zi(Pi.width, Pi.height);
        return this._drawWithFitAndMipmapping(Xi, Qi, {
          fit: Pi.fit,
          rotation: Pi.rotation,
          flip: Pi.flip,
          crop: Pi.crop,
          targetIsFresh: Yi,
          fillBlack: "discard" === Pi.alpha
        }), new Di(Xi, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(ii) {
        if (![0, 90, 180, 270].includes(ii)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = ii
      }
      setFlip(ii) {
        if ("boolean" !== typeof ii) throw new TypeError("newFlip must be a boolean.");
        this.flip = ii
      }
      setTimestamp(ii) {
        if (!Number.isFinite(ii)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ii
      }
      setDuration(ii) {
        if (!Number.isFinite(ii) || ii < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = ii
      }
      setEncodeOptions(ii) {
        if (!ii || "object" !== typeof ii) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = ii
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Zi = [],
      Xi = [];
    let Qi = 0;
    const zi = (ii, ui) => {
      for (const ei of Xi)
        if (ei.canvas.width === ii && ei.canvas.height === ui) return ei.age = Qi++, {
          canvas: ei.canvas,
          context: ei.context,
          isNew: !1
        };
      let Ui;
      if ("undefined" !== typeof OffscreenCanvas) Ui = new OffscreenCanvas(ii, ui);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Ui = document.createElement("canvas"), Ui.width = ii, Ui.height = ui
      }
      const Ri = Ui.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Ri) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Xi.length >= 3 && Xi.splice((0, ei.E)(Xi, (ii => ii.age)), 1), Xi.push({
        canvas: Ui,
        context: Ri,
        age: Qi++
      }), {
        canvas: Ui,
        context: Ri,
        isNew: !0
      }
    };
    class Yi {
      constructor(ii) {
        if (void 0 !== ii) {
          if (!ii || "object" !== typeof ii) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const ui = Object.keys(ei.c);
          if (null != ii.primaries && !ui.includes(ii.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ui.join(", ")}.`);
          const Ui = Object.keys(ei.t);
          if (null != ii.transfer && !Ui.includes(ii.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Ui.join(", ")}.`);
          const Ri = Object.keys(ei.p);
          if (null != ii.matrix && !Ri.includes(ii.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Ri.join(", ")}.`);
          if (null != ii.fullRange && "boolean" !== typeof ii.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = ii?.primaries ?? null, this.transfer = ii?.transfer ?? null, this.matrix = ii?.matrix ?? null, this.fullRange = ii?.fullRange ?? null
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
    const di = ii => "undefined" !== typeof VideoFrame && ii instanceof VideoFrame,
      si = (ii, ui, Ui) => {
        const Ri = Math.min(ii.left, ui),
          Wi = Math.min(ii.top, Ui),
          mi = Math.min(ii.width, ui - Ri),
          li = Math.min(ii.height, Ui - Wi);
        return (0, ei.I)(mi >= 0), (0, ei.I)(li >= 0), {
          left: Ri,
          top: Wi,
          width: mi,
          height: li
        }
      },
      Oi = (ii, ui) => {
        if (!ii || "object" !== typeof ii) throw new TypeError(ui + "crop, when provided, must be an object.");
        if (!Number.isInteger(ii.left) || ii.left < 0) throw new TypeError(ui + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(ii.top) || ii.top < 0) throw new TypeError(ui + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(ii.width) || ii.width < 0) throw new TypeError(ui + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(ii.height) || ii.height < 0) throw new TypeError(ui + "crop.height must be a non-negative integer.")
      },
      ti = ii => {
        if (!ii || "object" !== typeof ii) throw new TypeError("options must be an object.");
        if (void 0 !== ii.colorSpace && !["display-p3", "srgb"].includes(ii.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== ii.format && "string" !== typeof ii.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== ii.layout) {
          if (!Array.isArray(ii.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const ui of ii.layout) {
            if (!ui || "object" !== typeof ui) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(ui.offset) || ui.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(ui.stride) || ui.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== ii.rect) {
          if (!ii.rect || "object" !== typeof ii.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== ii.rect.x && (!Number.isInteger(ii.rect.x) || ii.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== ii.rect.y && (!Number.isInteger(ii.rect.y) || ii.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== ii.rect.width && (!Number.isInteger(ii.rect.width) || ii.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== ii.rect.height && (!Number.isInteger(ii.rect.height) || ii.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Ti = (ii, ui, Ui) => {
        const ei = qi(ii),
          Ri = [];
        let Wi = 0;
        for (const mi of ei) {
          const ii = Math.ceil(ui / mi.widthDivisor),
            ei = Math.ceil(Ui / mi.heightDivisor),
            li = ii * mi.sampleBytes,
            Gi = li * ei;
          Ri.push({
            offset: Wi,
            stride: li
          }), Wi += Gi
        }
        return Ri
      },
      qi = ii => {
        const ui = (ii, ui, Ui, ei, Ri) => {
          const Wi = [{
            sampleBytes: ii,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: ui,
            widthDivisor: Ui,
            heightDivisor: ei
          }, {
            sampleBytes: ui,
            widthDivisor: Ui,
            heightDivisor: ei
          }];
          return Ri && Wi.push({
            sampleBytes: ii,
            widthDivisor: 1,
            heightDivisor: 1
          }), Wi
        };
        switch (ii) {
          case "I420":
            return ui(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return ui(2, 2, 2, 2, !1);
          case "I420A":
            return ui(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return ui(2, 2, 2, 2, !0);
          case "I422":
            return ui(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return ui(2, 2, 2, 1, !1);
          case "I422A":
            return ui(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return ui(2, 2, 2, 1, !0);
          case "I444":
            return ui(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return ui(2, 2, 1, 1, !1);
          case "I444A":
            return ui(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return ui(2, 2, 1, 1, !0);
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
            (0, ei.F)(ii), (0, ei.I)(!1)
        }
      },
      gi = (ii, ui) => {
        const Ui = {
            left: 0,
            top: 0,
            width: ii.codedWidth,
            height: ii.codedHeight
          },
          ei = ui.rect,
          Ri = ri(Ui, ei, ii.codedWidth, ii.codedHeight, ii.format),
          Wi = ui.layout;
        let mi;
        if (ui.format && ui.format !== ii.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ui.format)) throw new Error("NotSupportedError: Invalid destination format.");
          mi = ui.format
        } else mi = ii.format;
        return ji(Ri, mi, Wi)
      },
      ri = (ii, ui, Ui, ei, Ri) => {
        const Wi = {
          ...ii
        };
        if (void 0 !== ui) {
          if (0 === ui.width || 0 === ui.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((ui.x || 0) + (ui.width || 0) > Ui) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((ui.y || 0) + (ui.height || 0) > ei) throw new TypeError("visibleRect exceeds codedHeight.");
          Wi.x = ui.x || 0, Wi.y = ui.y || 0, Wi.width = ui.width || 0, Wi.height = ui.height || 0
        }
        if (!ki(Ri, Wi)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Wi
      },
      ki = (ii, ui) => {
        if (null === ii) return !0;
        const Ui = qi(ii);
        for (let ei = 0; ei < Ui.length; ei++) {
          const ii = Ui[ei],
            Ri = ii.widthDivisor,
            Wi = ii.heightDivisor;
          if ((ui.x || 0) % Ri !== 0) return !1;
          if ((ui.y || 0) % Wi !== 0) return !1
        }
        return !0
      },
      ji = (ii, ui, Ui) => {
        const ei = qi(ui),
          Ri = ei.length;
        if (void 0 !== Ui && Ui.length !== Ri) throw new TypeError(`Layout must have ${Ri} planes.`);
        let Wi = 0;
        const mi = [],
          li = [];
        for (let Gi = 0; Gi < Ri; Gi++) {
          const ui = ei[Gi],
            Ri = ui.sampleBytes,
            Ii = ui.widthDivisor,
            vi = ui.heightDivisor,
            Si = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (Si.sourceTop = Math.ceil(Math.trunc(ii.y || 0) / vi), Si.sourceHeight = Math.ceil(Math.trunc(ii.height || 0) / vi), Si.sourceLeftBytes = Math.floor(Math.trunc(ii.x || 0) / Ii) * Ri, Si.sourceWidthBytes = Math.floor(Math.trunc(ii.width || 0) / Ii) * Ri, void 0 !== Ui) {
            const ii = Ui[Gi];
            if (ii.stride < Si.sourceWidthBytes) throw new TypeError(`Stride for plane ${Gi} is too small.`);
            Si.destinationOffset = ii.offset, Si.destinationStride = ii.stride
          } else Si.destinationOffset = Wi, Si.destinationStride = Si.sourceWidthBytes;
          const Pi = Si.destinationStride * Si.sourceHeight + Si.destinationOffset;
          if (Pi > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          li.push(Pi), Wi = Math.max(Wi, Pi);
          for (let ii = 0; ii < Gi; ii++) {
            const ui = mi[ii];
            if (!(li[Gi] <= ui.destinationOffset || li[ii] <= Si.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          mi.push(Si)
        }
        return {
          allocationSize: Wi,
          computedLayouts: mi
        }
      },
      ni = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Vi {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Hi {
      get microsecondTimestamp() {
        return Math.trunc(ei.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(ei.s * this.duration)
      }
      constructor(ii) {
        if (this._closed = !1, Ki(ii)) {
          if (null === ii.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = ii, this.format = ii.format, this.sampleRate = ii.sampleRate, this.numberOfFrames = ii.numberOfFrames, this.numberOfChannels = ii.numberOfChannels, this.timestamp = ii.timestamp / 1e6, this.duration = ii.numberOfFrames / ii.sampleRate
        } else if (ii instanceof Vi) {
          if (this._data = ii, ii._referenceCount++, this.format = ii.getFormat(), !ni.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = ii.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = ii.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = ii.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = ii.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!ii || "object" !== typeof ii) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!ni.has(ii.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(ii.sampleRate) || ii.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(ii.numberOfChannels) || 0 === ii.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(ii?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const ui = ii.data.byteLength / (Ei(ii.format) * ii.numberOfChannels);
          if (!Number.isInteger(ui)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Ui;
          if (this.format = ii.format, this.sampleRate = ii.sampleRate, this.numberOfFrames = ui, this.numberOfChannels = ii.numberOfChannels, this.timestamp = ii.timestamp, this.duration = ui / ii.sampleRate, ii.data instanceof ArrayBuffer) Ui = new Uint8Array(ii.data);
          else {
            if (!ArrayBuffer.isView(ii.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Ui = new Uint8Array(ii.data.buffer, ii.data.byteOffset, ii.data.byteLength)
          }
          const ei = this.numberOfFrames * this.numberOfChannels * Ei(this.format);
          if (Ui.byteLength < ei) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Ui
        }
        Ii?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(ii) {
        if (!ii || "object" !== typeof ii) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ii.planeIndex) || ii.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ii.format && !ni.has(ii.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ii.frameOffset && (!Number.isInteger(ii.frameOffset) || ii.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ii.frameCount && (!Number.isInteger(ii.frameCount) || ii.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const ui = ii.format ?? this.format,
          Ui = ii.frameOffset ?? 0;
        if (Ui >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const ei = void 0 !== ii.frameCount ? ii.frameCount : this.numberOfFrames - Ui;
        if (ei > this.numberOfFrames - Ui) throw new RangeError("frameCount out of range");
        const Ri = Ei(ui),
          Wi = fi(ui);
        if (Wi && ii.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Wi && 0 !== ii.planeIndex) throw new RangeError("planeIndex out of range");
        return (Wi ? ei : ei * this.numberOfChannels) * Ri
      }
      copyTo(ii, ui) {
        if (!(0, ei.Eb)(ii)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!ui || "object" !== typeof ui) throw new TypeError("options must be an object.");
        if (!Number.isInteger(ui.planeIndex) || ui.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== ui.format && !ni.has(ui.format)) throw new TypeError("Invalid format.");
        if (void 0 !== ui.frameOffset && (!Number.isInteger(ui.frameOffset) || ui.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== ui.frameCount && (!Number.isInteger(ui.frameCount) || ui.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Ui,
          frameCount: Ri,
          frameOffset: Wi
        } = ui;
        let {
          planeIndex: mi
        } = ui, li = this.format;
        const Gi = Ui ?? this.format;
        if (!Gi) throw new Error("Destination format not determined");
        const Ii = this.numberOfFrames,
          vi = this.numberOfChannels,
          Si = Wi ?? 0;
        if (Si >= Ii) throw new RangeError("frameOffset out of range");
        const Pi = void 0 !== Ri ? Ri : Ii - Si;
        if (Pi > Ii - Si) throw new RangeError("frameCount out of range");
        const Di = Ei(Gi),
          Zi = fi(Gi);
        if (Zi && mi >= vi) throw new RangeError("planeIndex out of range");
        if (!Zi && 0 !== mi) throw new RangeError("planeIndex out of range");
        const Xi = (Zi ? Pi : Pi * vi) * Di;
        if (ii.byteLength < Xi) throw new RangeError("Destination buffer is too small");
        const Qi = (0, ei.nd)(ii),
          zi = yi(Gi);
        if (Ki(this._data)) {
          if ((0, ei.gc)() && vi > 2 && Gi !== li) return void oi(this._data, Qi, li, Gi, vi, mi, Si, Pi);
          try {
            return void this._data.copyTo(ii, {
              planeIndex: mi,
              frameOffset: Si,
              frameCount: Pi,
              format: Gi
            })
          } catch (Ti) {
            if ("f32-planar" === Gi) throw Ti;
            li = "f32-planar"
          }
        }
        const Yi = Ni(li),
          di = Ei(li),
          si = fi(li);
        let Oi;
        if (this._data instanceof Vi) {
          const ii = ii => {
            const ui = this._data.getDataPlane(ii);
            if (!(ui instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Ui = Ii * di * (si ? 1 : vi);
            if (ui.byteLength !== Ui) throw new TypeError(`Data plane ${ii} has invalid size. Expected exactly ${Ui} bytes, got ${ui.byteLength} bytes.`);
            return ui
          };
          if (si)
            if (Zi) Oi = ii(mi), mi = 0;
            else {
              Oi = new Uint8Array(Ii * di * vi);
              for (let ui = 0; ui < vi; ui++) {
                const Ui = ii(ui);
                Oi.set(Ui, ui * Ii * di)
              }
            }
          else Oi = ii(0)
        } else if (this._data instanceof Uint8Array) Oi = this._data;
        else if ((0, ei.I)("f32-planar" === li), Zi) Oi = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: mi
        })), this._data.copyTo(Oi, {
          format: "f32-planar",
          planeIndex: mi
        }), mi = 0;
        else {
          Oi = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * vi);
          for (let ii = 0; ii < vi; ii++) this._data.copyTo(Oi.subarray(ii * Ii * di, (ii + 1) * Ii * di), {
            format: "f32-planar",
            planeIndex: ii
          })
        }
        const ti = (0, ei.nd)(Oi);
        for (let ei = 0; ei < Pi; ei++)
          if (Zi) {
            let ii;
            ii = si ? (mi * Ii + (ei + Si)) * di : ((ei + Si) * vi + mi) * di;
            zi(Qi, ei * Di, Yi(ti, ii))
          } else
            for (let ii = 0; ii < vi; ii++) {
              let ui;
              ui = si ? (ii * Ii + (ei + Si)) * di : ((ei + Si) * vi + ii) * di;
              zi(Qi, (ei * vi + ii) * Di, Yi(ti, ui))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Vi) {
          const ii = new Hi(this._data);
          return ii.setTimestamp(this.timestamp), ii
        }
        if (Ki(this._data)) {
          const ii = new Hi(this._data.clone());
          return ii.setTimestamp(this.timestamp), ii
        }
        return new Hi({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(ii) || ii < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(ui) || ui < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (ii > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (ui > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (ui < ii) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Ui = ui - ii,
          ei = Ei(this.format);
        let Ri;
        if (fi(this.format)) {
          const ui = Ui * ei;
          if (Ri = new Uint8Array(ui * this.numberOfChannels), Ui > 0)
            for (let ei = 0; ei < this.numberOfChannels; ei++) this.copyTo(Ri.subarray(ei * ui, (ei + 1) * ui), {
              planeIndex: ei,
              format: this.format,
              frameOffset: ii,
              frameCount: Ui
            })
        } else Ri = new Uint8Array(Ui * this.numberOfChannels * ei), Ui > 0 && this.copyTo(Ri, {
          planeIndex: 0,
          format: this.format,
          frameOffset: ii,
          frameCount: Ui
        });
        return new Hi({
          data: Ri,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + ii / this.sampleRate
        })
      }
      close() {
        this._closed || (Ii?.unregister(this), this._data instanceof Vi ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ki(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Vi ? this._createAudioDataFromData() : Ki(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (fi(this.format)) {
          const ii = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            ui = new ArrayBuffer(ii * this.numberOfChannels);
          for (let Ui = 0; Ui < this.numberOfChannels; Ui++) this.copyTo(new Uint8Array(ui, Ui * ii, ii), {
            planeIndex: Ui,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ui
          })
        } {
          const ii = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(ii, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: ii
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const ii = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          ui = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Ui = 0; Ui < this.numberOfChannels; Ui++) this.copyTo(ui, {
          planeIndex: Ui,
          format: "f32-planar"
        }), ii.copyToChannel(ui, Ui);
        return ii
      }
      setTimestamp(ii) {
        if (!Number.isFinite(ii)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = ii
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(ii, ui) {
        if (!(ii instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ui = ii.numberOfChannels,
          ei = ii.sampleRate,
          Ri = ii.length,
          Wi = Math.floor(24e4 / Ui);
        let mi = 0,
          li = Ri;
        for (; li > 0;) {
          const Ri = Math.min(Wi, li),
            Gi = new Float32Array(Ui * Ri);
          for (let ui = 0; ui < Ui; ui++) ii.copyFromChannel(Gi.subarray(ui * Ri, (ui + 1) * Ri), ui, mi);
          yield new Hi({
            format: "f32-planar",
            sampleRate: ei,
            numberOfFrames: Ri,
            numberOfChannels: Ui,
            timestamp: ui + mi / ei,
            data: Gi
          }), mi += Ri, li -= Ri
        }
      }
      static fromAudioBuffer(ii, ui) {
        if (!(ii instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ui = ii.numberOfChannels,
          ei = ii.sampleRate,
          Ri = ii.length,
          Wi = Math.floor(24e4 / Ui);
        let mi = 0,
          li = Ri;
        const Gi = [];
        for (; li > 0;) {
          const Ri = Math.min(Wi, li),
            Ii = new Float32Array(Ui * Ri);
          for (let ui = 0; ui < Ui; ui++) ii.copyFromChannel(Ii.subarray(ui * Ri, (ui + 1) * Ri), ui, mi);
          const vi = new Hi({
            format: "f32-planar",
            sampleRate: ei,
            numberOfFrames: Ri,
            numberOfChannels: Ui,
            timestamp: ui + mi / ei,
            data: Ii
          });
          Gi.push(vi), mi += Ri, li -= Ri
        }
        return Gi
      }
    }
    const Ei = ii => {
        switch (ii) {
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
      fi = ii => {
        switch (ii) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Ni = ii => {
        switch (ii) {
          case "u8":
          case "u8-planar":
            return (ii, ui) => (ii.getUint8(ui) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (ii, ui) => ii.getInt16(ui, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (ii, ui) => ii.getInt32(ui, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (ii, ui) => ii.getFloat32(ui, !0)
        }
      },
      yi = ii => {
        switch (ii) {
          case "u8":
          case "u8-planar":
            return (ii, ui, Ui) => ii.setUint8(ui, (0, ei.W)(Math.round(128 * Ui) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (ii, ui, Ui) => ii.setInt16(ui, (0, ei.W)(Math.round(32768 * Ui), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (ii, ui, Ui) => ii.setInt32(ui, (0, ei.W)(Math.round(2147483648 * Ui), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (ii, ui, Ui) => ii.setFloat32(ui, Ui, !0)
        }
      },
      Ki = ii => "undefined" !== typeof AudioData && ii instanceof AudioData,
      ci = ii => {
        switch (ii) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return ii
        }
      },
      oi = (ii, ui, Ui, Ri, Wi, mi, li, Gi) => {
        const Ii = Ni(Ui),
          vi = yi(Ri),
          Si = Ei(Ui),
          Pi = Ei(Ri),
          Di = fi(Ui);
        if (fi(Ri))
          if (Di) {
            const Ri = new ArrayBuffer(Gi * Si),
              Wi = (0, ei.nd)(Ri);
            ii.copyTo(Ri, {
              planeIndex: mi,
              frameOffset: li,
              frameCount: Gi,
              format: Ui
            });
            for (let ii = 0; ii < Gi; ii++) {
              vi(ui, ii * Pi, Ii(Wi, ii * Si))
            }
          } else {
            const Ri = new ArrayBuffer(Gi * Wi * Si),
              Di = (0, ei.nd)(Ri);
            ii.copyTo(Ri, {
              planeIndex: 0,
              frameOffset: li,
              frameCount: Gi,
              format: Ui
            });
            for (let ii = 0; ii < Gi; ii++) {
              vi(ui, ii * Pi, Ii(Di, (ii * Wi + mi) * Si))
            }
          }
        else if (Di) {
          const Ri = new ArrayBuffer(Gi * Si),
            mi = (0, ei.nd)(Ri);
          for (let ei = 0; ei < Wi; ei++) {
            ii.copyTo(Ri, {
              planeIndex: ei,
              frameOffset: li,
              frameCount: Gi,
              format: Ui
            });
            for (let ii = 0; ii < Gi; ii++) {
              vi(ui, (ii * Wi + ei) * Pi, Ii(mi, ii * Si))
            }
          }
        } else {
          const Ri = new ArrayBuffer(Gi * Wi * Si),
            mi = (0, ei.nd)(Ri);
          ii.copyTo(Ri, {
            planeIndex: 0,
            frameOffset: li,
            frameCount: Gi,
            format: Ui
          });
          for (let ii = 0; ii < Gi; ii++)
            for (let Ui = 0; Ui < Wi; Ui++) {
              const ei = ii * Wi + Ui;
              vi(ui, ei * Pi, Ii(mi, ei * Si))
            }
        }
      },
      Fi = (ii, ui) => {
        const Ui = ii.allocationSize({
            format: ui,
            planeIndex: 0
          }),
          ei = new ArrayBuffer(Ui);
        return ii.copyTo(ei, {
          format: ui,
          planeIndex: 0
        }), new Hi({
          data: ei,
          format: ui,
          numberOfChannels: ii.numberOfChannels,
          sampleRate: ii.sampleRate,
          timestamp: ii.timestamp,
          duration: ii.duration
        })
      }
  },
  42908: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => Ii,
      g: () => Wi,
      k: () => Gi
    });
    const ei = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Ri = /^WEBVTT(.|\n)*?\n{2}/,
      Wi = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class mi {
      constructor(ii) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = ii
      }
      parse(ii) {
        let ui;
        if (ii = ii.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), ei.lastIndex = 0, !this.preambleText) {
          if (!Ri.test(ii)) throw new Error("WebVTT preamble incorrect.");
          ui = ei.exec(ii);
          const Ui = ii.slice(0, ui?.index ?? ii.length).trimEnd();
          if (!Ui) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Ui, ui && (ii = ii.slice(ui.index), ei.lastIndex = 0)
        }
        for (; ui = ei.exec(ii);) {
          const Ui = ii.slice(0, ui.index),
            Ri = ui[1],
            Wi = ui.index + ui[0].length,
            mi = ii.indexOf("\n", Wi) + 1,
            li = ii.slice(Wi, mi).trim();
          let Ii = ii.indexOf("\n\n", Wi); - 1 === Ii && (Ii = ii.length);
          const vi = Gi(ui[2]),
            Si = Gi(ui[3]) - vi,
            Pi = ii.slice(mi, Ii).trim();
          ii = ii.slice(Ii).trimStart(), ei.lastIndex = 0;
          const Di = {
              timestamp: vi / 1e3,
              duration: Si / 1e3,
              text: Pi,
              identifier: Ri,
              settings: li,
              notes: Ui
            },
            Zi = {};
          this.preambleEmitted || (Zi.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Di, Zi)
        }
      }
    }
    const li = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Gi = ii => {
        const ui = li.exec(ii);
        if (!ui) throw new Error("Expected match.");
        return 36e5 * Number(ui[1] || "0") + 6e4 * Number(ui[2]) + 1e3 * Number(ui[3]) + Number(ui[4])
      },
      Ii = ii => {
        const ui = Math.floor(ii / 36e5),
          Ui = Math.floor(ii % 36e5 / 6e4),
          ei = Math.floor(ii % 6e4 / 1e3),
          Ri = ii % 1e3;
        return ui.toString().padStart(2, "0") + ":" + Ui.toString().padStart(2, "0") + ":" + ei.toString().padStart(2, "0") + "." + Ri.toString().padStart(3, "0")
      }
  },
  42918: (ii, ui, Ui) => {
    var ei;
    Ui.d(ui, {
      c: () => Ii,
      f: () => vi,
      g: () => Pi,
      h: () => mi
    });
    var Ri = Ui(42920),
      Wi = Ui(42853);
    "undefined" !== typeof(ei || (ei = Ui.t(Ri, 2))) && (ei || (ei = Ui.t(Ri, 2)));
    class mi extends Wi.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(ii) {
        !1 !== this._monotonicity && (this._monotonicity = ii)
      }
      _dispatchWrite(ii, ui) {
        this.onwrite?.(ii, ui), this._emit("write", {
          start: ii,
          end: ui
        })
      }
      slice(ii) {
        if (!Number.isInteger(ii) || ii < 0) throw new TypeError("offset must be a non-negative integer.");
        return new Si(this, ii)
      }
    }
    const li = 65536,
      Gi = 2 ** 32;
    class Ii extends mi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !ii || "object" !== typeof ii) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== ii.onFinalize && "function" !== typeof ii.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = ii, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(li, {
            maxByteLength: Gi
          })
        } catch {
          this._buffer = new ArrayBuffer(li), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(li);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(ii) {
        let ui = this._buffer.byteLength;
        for (; ui < ii;) ui *= 2;
        if (ui !== this._buffer.byteLength) {
          if (ui > Gi) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(ui);
          else {
            const ii = new ArrayBuffer(ui),
              Ui = new Uint8Array(ii);
            Ui.set(this._bytes, 0), this._buffer = ii, this._bytes = Ui
          }
        }
      }
      _start() {}
      _write(ii, ui) {
        this._ensureSize(ui + ii.byteLength), this._bytes.set(ii, ui), this._maxPos = Math.max(this._maxPos, ui + ii.byteLength), this._dispatchWrite(ui, ui + ii.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(ii, ui) {
        return this._bytes.slice(ii, ui)
      }
    }
    class vi extends mi {
      _start() {}
      _write(ii, ui) {
        this._dispatchWrite(ui, ui + ii.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class Si extends mi {
      constructor(ii, ui) {
        super(), this._baseTarget = ii, this._offset = ui
      }
      _start() {}
      _write(ii, ui) {
        this._baseTarget._write(ii, this._offset + ui), this._dispatchWrite(ui, ui + ii.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(ii) {
        super._setMonotonicity(ii), this._baseTarget._setMonotonicity(ii)
      }
    }
    class Pi {
      constructor(ii, ui) {
        if (this.rootPath = ii, this.getTarget = ui, "string" !== typeof ii) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof ui) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42904: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    const ei = "Mediabunny v1.61.3"
  },
  42915: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(42853);
    class Ri {
      constructor(ii, ui) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ii._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = ii, ii._setMonotonicity(ui), ii._writerAcquired = !0
      }
      start() {
        (0, ei.I)(!this.started), this.target._start(), this.started = !0
      }
      write(ii) {
        (0, ei.I)(this.started && !this.finalized), this.maybeTrackWrites(ii), this.target._write(ii, this.pos), this.pos += ii.byteLength
      }
      seek(ii) {
        this.pos = ii
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, ei.I)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, ei.I)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(ii) {
        if (!this.trackedWrites) return;
        let ui = this.getPos();
        if (ui < this.trackedStart) {
          if (ui + ii.byteLength <= this.trackedStart) return;
          ii = ii.subarray(this.trackedStart - ui), ui = 0
        }
        const Ui = ui + ii.byteLength - this.trackedStart;
        let ei = this.trackedWrites.byteLength;
        for (; ei < Ui;) ei *= 2;
        if (ei !== this.trackedWrites.byteLength) {
          const ii = new Uint8Array(ei);
          ii.set(this.trackedWrites, 0), this.trackedWrites = ii
        }
        this.trackedWrites.set(ii, ui - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, ui + ii.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const ii = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, ii
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);