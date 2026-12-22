/*! For license information please see n07lhx.299.702996c2.chunk.js.LICENSE.txt */
export const id = 299;
export const ids = [299];
export const modules = {
  42779: (kk, mk, Gk) => {
    function Qk() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function hk(kk) {
      return kk instanceof Uint8Array && (!Qk() || !Buffer.isBuffer(kk))
    }

    function ck(kk) {
      return kk instanceof ArrayBuffer
    }

    function xk(kk) {
      return !!Qk() && Buffer.isBuffer(kk)
    }
    var Hk = Gk(42781).b,
      Jk = Gk(42789).e,
      dk = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    mk.e = function(kk) {
      if (!hk(kk) && !ck(kk) && !xk(kk)) throw new TypeError(dk);
      var mk = !1,
        Gk = !1;
      hk(kk) ? mk = !0 : ck(kk) && (Gk = !0, kk = new Uint8Array(kk));
      var Qk, Hk, Zk, jk = new Jk(kk),
        Mk = jk.maxCompressedLength();
      if (mk ? (Qk = new Uint8Array(Mk), Zk = jk.compressToBuffer(Qk)) : Gk ? (Qk = new ArrayBuffer(Mk), Hk = new Uint8Array(Qk), Zk = jk.compressToBuffer(Hk)) : (Qk = Buffer.alloc(Mk), Zk = jk.compressToBuffer(Qk)), !Qk.slice) {
        var nk = new Uint8Array(Array.prototype.slice.call(Qk, 0, Zk));
        if (mk) return nk;
        if (Gk) return nk.buffer;
        throw new Error("Not implemented")
      }
      return Qk.slice(0, Zk)
    }
  },
  42789: (kk, mk) => {
    var Gk = new Array(15);

    function Qk(kk, mk) {
      return 506832829 * kk >>> mk
    }

    function hk(kk, mk) {
      return kk[mk] + (kk[mk + 1] << 8) + (kk[mk + 2] << 16) + (kk[mk + 3] << 24)
    }

    function ck(kk, mk, Gk) {
      return kk[mk] === kk[Gk] && kk[mk + 1] === kk[Gk + 1] && kk[mk + 2] === kk[Gk + 2] && kk[mk + 3] === kk[Gk + 3]
    }

    function xk(kk, mk, Gk, Qk, hk) {
      return Gk <= 60 ? (Qk[hk] = Gk - 1 << 2, hk += 1) : Gk < 256 ? (Qk[hk] = 240, Qk[hk + 1] = Gk - 1, hk += 2) : (Qk[hk] = 244, Qk[hk + 1] = Gk - 1 & 255, Qk[hk + 2] = Gk - 1 >>> 8, hk += 3),
        function(kk, mk, Gk, Qk, hk) {
          var ck;
          for (ck = 0; ck < hk; ck++) Gk[Qk + ck] = kk[mk + ck]
        }(kk, mk, Qk, hk, Gk), hk + Gk
    }

    function Hk(kk, mk, Gk, Qk) {
      return Qk < 12 && Gk < 2048 ? (kk[mk] = 1 + (Qk - 4 << 2) + (Gk >>> 8 << 5), kk[mk + 1] = 255 & Gk, mk + 2) : (kk[mk] = 2 + (Qk - 1 << 2), kk[mk + 1] = 255 & Gk, kk[mk + 2] = Gk >>> 8, mk + 3)
    }

    function Jk(kk, mk, Gk, Qk) {
      for (; Qk >= 68;) mk = Hk(kk, mk, Gk, 64), Qk -= 64;
      return Qk > 64 && (mk = Hk(kk, mk, Gk, 60), Qk -= 60), Hk(kk, mk, Gk, Qk)
    }

    function dk(kk, mk, Hk, dk, Zk) {
      for (var jk = 1; 1 << jk <= Hk && jk <= 14;) jk += 1;
      var Mk = 32 - (jk -= 1);
      "undefined" === typeof Gk[jk] && (Gk[jk] = new Uint16Array(1 << jk));
      var nk, ek = Gk[jk];
      for (nk = 0; nk < ek.length; nk++) ek[nk] = 0;
      var Xk, Uk, gk, lk, pk, qk, Ck, Rk, Pk, Lk, ik = mk + Hk,
        Ik = mk,
        Tk = mk,
        vk = !0;
      if (Hk >= 15)
        for (Xk = ik - 15, gk = Qk(hk(kk, mk += 1), Mk); vk;) {
          qk = 32, lk = mk;
          do {
            if (Uk = gk, Ck = qk >>> 5, qk += 1, lk = (mk = lk) + Ck, mk > Xk) {
              vk = !1;
              break
            }
            gk = Qk(hk(kk, lk), Mk), pk = Ik + ek[Uk], ek[Uk] = mk - Ik
          } while (!ck(kk, mk, pk));
          if (!vk) break;
          Zk = xk(kk, Tk, mk - Tk, dk, Zk);
          do {
            for (Rk = mk, Pk = 4; mk + Pk < ik && kk[mk + Pk] === kk[pk + Pk];) Pk += 1;
            if (mk += Pk, Zk = Jk(dk, Zk, Rk - pk, Pk), Tk = mk, mk >= Xk) {
              vk = !1;
              break
            }
            ek[Qk(hk(kk, mk - 1), Mk)] = mk - 1 - Ik, pk = Ik + ek[Lk = Qk(hk(kk, mk), Mk)], ek[Lk] = mk - Ik
          } while (ck(kk, mk, pk));
          if (!vk) break;
          gk = Qk(hk(kk, mk += 1), Mk)
        }
      return Tk < ik && (Zk = xk(kk, Tk, ik - Tk, dk, Zk)), Zk
    }

    function Zk(kk) {
      this.array = kk
    }
    Zk.prototype.maxCompressedLength = function() {
      var kk = this.array.length;
      return 32 + kk + Math.floor(kk / 6)
    }, Zk.prototype.compressToBuffer = function(kk) {
      var mk, Gk = this.array,
        Qk = Gk.length,
        hk = 0,
        ck = 0;
      for (ck = function(kk, mk, Gk) {
          do {
            mk[Gk] = 127 & kk, (kk >>>= 7) > 0 && (mk[Gk] += 128), Gk += 1
          } while (kk > 0);
          return Gk
        }(Qk, kk, ck); hk < Qk;) ck = dk(Gk, hk, mk = Math.min(Qk - hk, 65536), kk, ck), hk += mk;
      return ck
    }, mk.e = Zk
  },
  42781: (kk, mk) => {
    var Gk = [0, 255, 65535, 16777215, 4294967295];

    function Qk(kk, mk, Gk, Qk, hk) {
      var ck;
      for (ck = 0; ck < hk; ck++) Gk[Qk + ck] = kk[mk + ck]
    }

    function hk(kk, mk, Gk, Qk) {
      var hk;
      for (hk = 0; hk < Qk; hk++) kk[mk + hk] = kk[mk - Gk + hk]
    }

    function ck(kk) {
      this.array = kk, this.pos = 0
    }
    ck.prototype.readUncompressedLength = function() {
      for (var kk, mk, Gk = 0, Qk = 0; Qk < 32 && this.pos < this.array.length;) {
        if (kk = this.array[this.pos], this.pos += 1, (mk = 127 & kk) << Qk >>> Qk !== mk) return -1;
        if (Gk |= mk << Qk, kk < 128) return Gk;
        Qk += 7
      }
      return -1
    }, ck.prototype.uncompressToBuffer = function(kk) {
      for (var mk, ck, xk, Hk, Jk = this.array, dk = Jk.length, Zk = this.pos, jk = 0; Zk < Jk.length;)
        if (mk = Jk[Zk], Zk += 1, 0 === (3 & mk)) {
          if ((ck = 1 + (mk >>> 2)) > 60) {
            if (Zk + 3 >= dk) return !1;
            xk = ck - 60, ck = 1 + ((ck = Jk[Zk] + (Jk[Zk + 1] << 8) + (Jk[Zk + 2] << 16) + (Jk[Zk + 3] << 24)) & Gk[xk]), Zk += xk
          }
          if (Zk + ck > dk) return !1;
          Qk(Jk, Zk, kk, jk, ck), Zk += ck, jk += ck
        } else {
          switch (3 & mk) {
            case 1:
              ck = 4 + (mk >>> 2 & 7), Hk = Jk[Zk] + (mk >>> 5 << 8), Zk += 1;
              break;
            case 2:
              if (Zk + 1 >= dk) return !1;
              ck = 1 + (mk >>> 2), Hk = Jk[Zk] + (Jk[Zk + 1] << 8), Zk += 2;
              break;
            case 3:
              if (Zk + 3 >= dk) return !1;
              ck = 1 + (mk >>> 2), Hk = Jk[Zk] + (Jk[Zk + 1] << 8) + (Jk[Zk + 2] << 16) + (Jk[Zk + 3] << 24), Zk += 4
          }
          if (0 === Hk || Hk > jk) return !1;
          hk(kk, jk, Hk, ck), jk += ck
        } return !0
    }, mk.b = ck
  },
  41397: kk => {
    kk.exports = function(kk, mk, Gk, Qk) {
      var hk = self || window;
      try {
        try {
          var ck;
          try {
            ck = new hk.Blob([kk])
          } catch (dk) {
            (ck = new(hk.BlobBuilder || hk.WebKitBlobBuilder || hk.MozBlobBuilder || hk.MSBlobBuilder)).append(kk), ck = ck.getBlob()
          }
          var xk = hk.URL || hk.webkitURL,
            Hk = xk.createObjectURL(ck),
            Jk = new hk[mk](Hk, Gk);
          return xk.revokeObjectURL(Hk), Jk
        } catch (dk) {
          return new hk[mk]("data:application/javascript,".concat(encodeURIComponent(kk)), Gk)
        }
      } catch (dk) {
        if (!Qk) throw Error("Inline worker is not supported");
        return new hk[mk](Qk, Gk)
      }
    }
  },
  42919: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      f: () => hk,
      h: () => dk,
      l: () => nk,
      o: () => xk,
      r: () => ek
    });
    var Qk = Gk(42928);
    const hk = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      ck = [-1, 1, 2, 3, 4, 5, 6, 8],
      xk = kk => {
        if (!kk || kk.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const mk = new Qk.c(kk),
          Gk = Hk(mk),
          {
            frequencyIndex: hk,
            sampleRate: xk
          } = Jk(mk),
          dk = mk.readBits(4);
        let Zk = null;
        dk >= 1 && dk <= 7 && (Zk = ck[dk]);
        let jk = Gk,
          Mk = !1,
          nk = xk;
        if (5 === Gk || 29 === Gk) Mk = 29 === Gk, nk = Jk(mk).sampleRate, jk = Hk(mk), 22 === jk && mk.skipBits(4);
        else
          for (; mk.getBitsLeft() > 15;) {
            const kk = mk.pos;
            if (695 === mk.readBits(11)) {
              5 === Hk(mk) && mk.readBits(1) && (nk = Jk(mk).sampleRate, mk.getBitsLeft() > 11 && 1352 === mk.readBits(11) && (Mk = !!mk.readBits(1)));
              break
            }
            mk.pos = kk + 1
          }
        return null !== Zk && Zk > 1 && (Mk = !1), {
          objectType: Gk,
          coreObjectType: jk,
          frequencyIndex: hk,
          channelConfiguration: dk,
          outputSampleRate: nk,
          outputNumberOfChannels: Mk && 1 === Zk ? 2 : Zk
        }
      },
      Hk = kk => {
        const mk = kk.readBits(5);
        return 31 === mk ? 32 + kk.readBits(6) : mk
      },
      Jk = kk => {
        const mk = kk.readBits(4);
        return 15 === mk ? {
          frequencyIndex: mk,
          sampleRate: kk.readBits(24)
        } : {
          frequencyIndex: mk,
          sampleRate: mk < hk.length ? hk[mk] : null
        }
      },
      dk = kk => {
        const mk = 5 === kk.objectType || 29 === kk.objectType,
          Gk = 29 === kk.objectType,
          hk = mk ? kk.outputSampleRate / 2 : kk.outputSampleRate,
          xk = Gk ? 1 : kk.outputNumberOfChannels,
          Hk = ck.indexOf(xk);
        if (-1 === Hk) throw new TypeError(`Unsupported number of channels: ${kk.outputNumberOfChannels}`);
        let Jk = 16;
        kk.objectType >= 32 && (Jk += 6), 15 === Mk(hk) && (Jk += 24), mk && (Jk += 9, 15 === Mk(kk.outputSampleRate) && (Jk += 24));
        const dk = Math.ceil(Jk / 8),
          nk = new Uint8Array(dk),
          ek = new Qk.c(nk);
        return Zk(ek, kk.objectType), jk(ek, hk), ek.writeBits(4, Hk), mk && (jk(ek, kk.outputSampleRate), Zk(ek, 2)), ek.writeBits(3, 0), nk
      },
      Zk = (kk, mk) => {
        mk < 32 ? kk.writeBits(5, mk) : (kk.writeBits(5, 31), kk.writeBits(6, mk - 32))
      },
      jk = (kk, mk) => {
        const Gk = Mk(mk);
        kk.writeBits(4, Gk), 15 === Gk && kk.writeBits(24, mk)
      },
      Mk = kk => {
        const mk = hk.indexOf(kk);
        return -1 === mk ? 15 : mk
      },
      nk = kk => {
        const mk = new Uint8Array(7),
          Gk = new Qk.c(mk),
          {
            coreObjectType: hk,
            frequencyIndex: ck,
            channelConfiguration: xk
          } = kk,
          Hk = hk - 1;
        return Gk.writeBits(12, 4095), Gk.writeBits(1, 0), Gk.writeBits(2, 0), Gk.writeBits(1, 1), Gk.writeBits(2, Hk), Gk.writeBits(4, ck), Gk.writeBits(1, 0), Gk.writeBits(3, xk), Gk.writeBits(1, 0), Gk.writeBits(1, 0), Gk.writeBits(1, 0), Gk.writeBits(1, 0), Gk.skipBits(13), Gk.writeBits(11, 2047), Gk.writeBits(2, 0), {
          header: mk,
          bitstream: Gk
        }
      },
      ek = (kk, mk) => {
        kk.pos = 30, kk.writeBits(13, mk)
      }
  },
  42928: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk
    });
    class Qk {
      constructor(kk) {
        this.bytes = kk, this.pos = 0
      }
      seekToByte(kk) {
        this.pos = 8 * kk
      }
      readBit() {
        const kk = Math.floor(this.pos / 8),
          mk = this.bytes[kk] ?? 0,
          Gk = 7 - (7 & this.pos),
          Qk = (mk & 1 << Gk) >> Gk;
        return this.pos++, Qk
      }
      readBits(kk) {
        if (1 === kk) return this.readBit();
        let mk = 0;
        for (let Gk = 0; Gk < kk; Gk++) mk <<= 1, mk |= this.readBit();
        return mk
      }
      writeBits(kk, mk) {
        const Gk = this.pos + kk;
        for (let Qk = this.pos; Qk < Gk; Qk++) {
          const kk = Math.floor(Qk / 8);
          let hk = this.bytes[kk];
          const ck = 7 - (7 & Qk);
          hk &= ~(1 << ck), hk |= (mk & 1 << Gk - Qk - 1) >> Gk - Qk - 1 << ck, this.bytes[kk] = hk
        }
        this.pos = Gk
      }
      copyBits(kk, mk) {
        let Gk = 0;
        for (; Gk < kk - 7; Gk += 8) this.writeBits(8, mk.readBits(8));
        const Qk = kk - Gk;
        Qk > 0 && this.writeBits(Qk, mk.readBits(Qk))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const kk = this.pos / 8,
          mk = this.bytes[kk] ?? 0;
        return this.pos += 8, mk
      }
      skipBits(kk) {
        this.pos += kk
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const kk = new Qk(this.bytes);
        return kk.pos = this.pos, kk
      }
    }
  },
  42934: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => km,
      f: () => Jk,
      j: () => mm,
      m: () => fk,
      p: () => dk,
      r: () => Wk,
      v: () => Xm,
      y: () => gk,
      A: () => lk,
      E: () => rk,
      I: () => Ck,
      M: () => Ok,
      Q: () => Fk,
      T: () => Nk,
      S: () => pk,
      W: () => Tk,
      _: () => ek,
      cb: () => Ik,
      eb: () => tk,
      hb: () => Mk,
      jb: () => nk,
      mb: () => sk,
      qb: () => Mm,
      ub: () => Qm,
      xb: () => yk,
      yb: () => Vk,
      zb: () => Ak,
      Ab: () => qk,
      Bb: () => Yk
    });
    var Qk = Gk(42930),
      hk = Gk(42900),
      ck = Gk(42942);
    const xk = [48e3, 44100, 32e3],
      Hk = [24e3, 22050, 16e3];
    var Jk, dk, Zk = Gk(42928),
      jk = Gk(42951);
    ! function(kk) {
      kk[kk.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", kk[kk.SLICE_DPA = 2] = "SLICE_DPA", kk[kk.SLICE_DPB = 3] = "SLICE_DPB", kk[kk.SLICE_DPC = 4] = "SLICE_DPC", kk[kk.IDR = 5] = "IDR", kk[kk.SEI = 6] = "SEI", kk[kk.SPS = 7] = "SPS", kk[kk.PPS = 8] = "PPS", kk[kk.AUD = 9] = "AUD", kk[kk.SPS_EXT = 13] = "SPS_EXT"
    }(Jk || (Jk = {})),
    function(kk) {
      kk[kk.RASL_N = 8] = "RASL_N", kk[kk.RASL_R = 9] = "RASL_R", kk[kk.BLA_W_LP = 16] = "BLA_W_LP", kk[kk.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", kk[kk.VPS_NUT = 32] = "VPS_NUT", kk[kk.SPS_NUT = 33] = "SPS_NUT", kk[kk.PPS_NUT = 34] = "PPS_NUT", kk[kk.AUD_NUT = 35] = "AUD_NUT", kk[kk.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", kk[kk.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(dk || (dk = {}));
    const Mk = function*(kk) {
        let mk = 0,
          Gk = -1;
        for (; mk < kk.length - 2;) {
          const Qk = kk.indexOf(0, mk);
          if (-1 === Qk || Qk >= kk.length - 2) break;
          mk = Qk;
          let hk = 0;
          mk + 3 < kk.length && 0 === kk[mk + 1] && 0 === kk[mk + 2] && 1 === kk[mk + 3] ? hk = 4 : 0 === kk[mk + 1] && 1 === kk[mk + 2] && (hk = 3), 0 !== hk ? (-1 !== Gk && mk > Gk && (yield {
            offset: Gk,
            length: mk - Gk
          }), Gk = mk + hk, mk = Gk) : mk++
        } - 1 !== Gk && Gk < kk.length && (yield {
          offset: Gk,
          length: kk.length - Gk
        })
      },
      nk = function*(kk, mk) {
        let Gk = 0;
        const Qk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
        for (; Gk + mk <= kk.length;) {
          let kk;
          1 === mk ? kk = Qk.getUint8(Gk) : 2 === mk ? kk = Qk.getUint16(Gk, !1) : 3 === mk ? kk = (0, hk.sb)(Qk, Gk, !1) : ((0, hk.L)(4 === mk), kk = Qk.getUint32(Gk, !1)), Gk += mk, yield {
            offset: Gk,
            length: kk
          }, Gk += kk
        }
      },
      ek = kk => 31 & kk,
      Xk = kk => {
        const mk = [],
          Gk = kk.length;
        for (let Qk = 0; Qk < Gk; Qk++) Qk + 2 < Gk && 0 === kk[Qk] && 0 === kk[Qk + 1] && 3 === kk[Qk + 2] ? (mk.push(0, 0), Qk += 2) : mk.push(kk[Qk]);
        return new Uint8Array(mk)
      },
      Uk = new Uint8Array([0, 0, 0, 1]),
      gk = kk => {
        const mk = kk.reduce(((kk, mk) => kk + Uk.byteLength + mk.byteLength), 0),
          Gk = new Uint8Array(mk);
        let Qk = 0;
        for (const hk of kk) Gk.set(Uk, Qk), Qk += Uk.byteLength, Gk.set(hk, Qk), Qk += hk.byteLength;
        return Gk
      },
      lk = (kk, mk) => {
        const Gk = kk.reduce(((kk, Gk) => kk + mk + Gk.byteLength), 0),
          Qk = new Uint8Array(Gk);
        let ck = 0;
        for (const xk of kk) {
          const kk = new DataView(Qk.buffer, Qk.byteOffset, Qk.byteLength);
          switch (mk) {
            case 1:
              kk.setUint8(ck, xk.byteLength);
              break;
            case 2:
              kk.setUint16(ck, xk.byteLength, !1);
              break;
            case 3:
              (0, hk.Uc)(kk, ck, xk.byteLength, !1);
              break;
            case 4:
              kk.setUint32(ck, xk.byteLength, !1)
          }
          ck += mk, Qk.set(xk, ck), ck += xk.byteLength
        }
        return Qk
      },
      pk = kk => {
        try {
          const mk = [],
            Gk = [],
            Qk = [];
          for (const hk of Mk(kk)) {
            const ck = kk.subarray(hk.offset, hk.offset + hk.length),
              xk = ek(ck[0]);
            xk === Jk.SPS ? mk.push(ck) : xk === Jk.PPS ? Gk.push(ck) : xk === Jk.SPS_EXT && Qk.push(ck)
          }
          if (0 === mk.length) return null;
          if (0 === Gk.length) return null;
          const ck = mk[0],
            xk = Pk(ck);
          (0, hk.L)(null !== xk);
          const Hk = 100 === xk.profileIdc || 110 === xk.profileIdc || 122 === xk.profileIdc || 144 === xk.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: xk.profileIdc,
            profileCompatibility: xk.constraintFlags,
            avcLevelIndication: xk.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: mk,
            pictureParameterSets: Gk,
            chromaFormat: Hk ? xk.chromaFormatIdc : null,
            bitDepthLumaMinus8: Hk ? xk.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Hk ? xk.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Hk ? Qk : null
          }
        } catch (mk) {
          return ck.e._error("Error building AVC Decoder Configuration Record:", mk), null
        }
      },
      qk = kk => {
        const mk = [];
        mk.push(kk.configurationVersion), mk.push(kk.avcProfileIndication), mk.push(kk.profileCompatibility), mk.push(kk.avcLevelIndication), mk.push(252 | 3 & kk.lengthSizeMinusOne), mk.push(224 | 31 & kk.sequenceParameterSets.length);
        for (const Gk of kk.sequenceParameterSets) {
          const kk = Gk.byteLength;
          mk.push(kk >> 8), mk.push(255 & kk);
          for (let Qk = 0; Qk < kk; Qk++) mk.push(Gk[Qk])
        }
        mk.push(kk.pictureParameterSets.length);
        for (const Gk of kk.pictureParameterSets) {
          const kk = Gk.byteLength;
          mk.push(kk >> 8), mk.push(255 & kk);
          for (let Qk = 0; Qk < kk; Qk++) mk.push(Gk[Qk])
        }
        if ((100 === kk.avcProfileIndication || 110 === kk.avcProfileIndication || 122 === kk.avcProfileIndication || 144 === kk.avcProfileIndication) && null !== kk.chromaFormat) {
          (0, hk.L)(null !== kk.bitDepthLumaMinus8), (0, hk.L)(null !== kk.bitDepthChromaMinus8), (0, hk.L)(null !== kk.sequenceParameterSetExt), mk.push(252 | 3 & kk.chromaFormat), mk.push(248 | 7 & kk.bitDepthLumaMinus8), mk.push(248 | 7 & kk.bitDepthChromaMinus8), mk.push(kk.sequenceParameterSetExt.length);
          for (const Gk of kk.sequenceParameterSetExt) {
            const kk = Gk.byteLength;
            mk.push(kk >> 8), mk.push(255 & kk);
            for (let Qk = 0; Qk < kk; Qk++) mk.push(Gk[Qk])
          }
        }
        return new Uint8Array(mk)
      },
      Ck = kk => {
        try {
          const mk = (0, hk.hd)(kk);
          let Gk = 0;
          const Qk = mk.getUint8(Gk++),
            ck = mk.getUint8(Gk++),
            xk = mk.getUint8(Gk++),
            Hk = mk.getUint8(Gk++),
            Jk = 3 & mk.getUint8(Gk++),
            dk = 31 & mk.getUint8(Gk++),
            Zk = [];
          for (let hk = 0; hk < dk; hk++) {
            const Qk = mk.getUint16(Gk, !1);
            Gk += 2, Zk.push(kk.subarray(Gk, Gk + Qk)), Gk += Qk
          }
          const jk = mk.getUint8(Gk++),
            Mk = [];
          for (let hk = 0; hk < jk; hk++) {
            const Qk = mk.getUint16(Gk, !1);
            Gk += 2, Mk.push(kk.subarray(Gk, Gk + Qk)), Gk += Qk
          }
          const nk = {
            configurationVersion: Qk,
            avcProfileIndication: ck,
            profileCompatibility: xk,
            avcLevelIndication: Hk,
            lengthSizeMinusOne: Jk,
            sequenceParameterSets: Zk,
            pictureParameterSets: Mk,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === ck || 110 === ck || 122 === ck || 144 === ck) && Gk + 4 <= kk.length) {
            const Qk = 3 & mk.getUint8(Gk++),
              hk = 7 & mk.getUint8(Gk++),
              ck = 7 & mk.getUint8(Gk++),
              xk = mk.getUint8(Gk++);
            nk.chromaFormat = Qk, nk.bitDepthLumaMinus8 = hk, nk.bitDepthChromaMinus8 = ck;
            const Hk = [];
            for (let Jk = 0; Jk < xk; Jk++) {
              const Qk = mk.getUint16(Gk, !1);
              Gk += 2, Hk.push(kk.subarray(Gk, Gk + Qk)), Gk += Qk
            }
            nk.sequenceParameterSetExt = Hk
          }
          return nk
        } catch (mk) {
          return ck.e._error("Error deserializing AVC Decoder Configuration Record:", mk), null
        }
      },
      Rk = {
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
      Pk = kk => {
        try {
          const mk = Xk(kk),
            Gk = new Zk.c(mk);
          Gk.skipBits(1), Gk.skipBits(2);
          if (7 !== Gk.readBits(5)) return null;
          const ck = Gk.readAlignedByte(),
            xk = Gk.readAlignedByte(),
            Hk = Gk.readAlignedByte();
          (0, hk.rc)(Gk);
          let Jk = 1,
            dk = 0,
            jk = 0,
            Mk = 0;
          if (100 === ck || 110 === ck || 122 === ck || 244 === ck || 44 === ck || 83 === ck || 86 === ck || 118 === ck || 128 === ck) {
            Jk = (0, hk.rc)(Gk), 3 === Jk && (Mk = Gk.readBits(1)), dk = (0, hk.rc)(Gk), jk = (0, hk.rc)(Gk), Gk.skipBits(1);
            if (Gk.readBits(1))
              for (let kk = 0; kk < (3 !== Jk ? 8 : 12); kk++) {
                if (Gk.readBits(1)) {
                  const mk = kk < 6 ? 16 : 64;
                  let Qk = 8,
                    ck = 8;
                  for (let kk = 0; kk < mk; kk++) {
                    if (0 !== ck) {
                      ck = (Qk + (0, hk.tc)(Gk) + 256) % 256
                    }
                    Qk = 0 === ck ? Qk : ck
                  }
                }
              }
          }(0, hk.rc)(Gk);
          const nk = (0, hk.rc)(Gk);
          if (0 === nk)(0, hk.rc)(Gk);
          else if (1 === nk) {
            Gk.skipBits(1), (0, hk.tc)(Gk), (0, hk.tc)(Gk);
            const kk = (0, hk.rc)(Gk);
            for (let mk = 0; mk < kk; mk++)(0, hk.tc)(Gk)
          }(0, hk.rc)(Gk), Gk.skipBits(1);
          const ek = (0, hk.rc)(Gk),
            Uk = (0, hk.rc)(Gk),
            gk = 16 * (ek + 1),
            lk = 16 * (Uk + 1);
          let pk = gk,
            qk = lk;
          const Ck = Gk.readBits(1);
          Ck || Gk.skipBits(1), Gk.skipBits(1);
          if (Gk.readBits(1)) {
            const kk = (0, hk.rc)(Gk),
              mk = (0, hk.rc)(Gk),
              Qk = (0, hk.rc)(Gk),
              ck = (0, hk.rc)(Gk);
            let xk, Hk;
            if (0 === (0 === Mk ? Jk : 0)) xk = 1, Hk = 2 - Ck;
            else {
              xk = 3 === Jk ? 1 : 2, Hk = (1 === Jk ? 2 : 1) * (2 - Ck)
            }
            pk -= xk * (kk + mk), qk -= Hk * (Qk + ck)
          }
          let Pk = 2,
            ik = 2,
            Ik = 2,
            Tk = 0,
            vk = {
              num: 1,
              den: 1
            },
            Sk = null,
            uk = null,
            Dk = null,
            ak = null;
          const wk = Gk.pos;
          if (Gk.readBits(1)) {
            if (Gk.readBits(1)) {
              const kk = Gk.readBits(8);
              if (255 === kk) vk = {
                num: Gk.readBits(16),
                den: Gk.readBits(16)
              };
              else {
                const mk = Rk[kk];
                mk && (vk = mk)
              }
            }
            Gk.readBits(1) && Gk.skipBits(1);
            if (Gk.readBits(1)) {
              Gk.skipBits(3), Tk = Gk.readBits(1);
              Gk.readBits(1) && (Pk = Gk.readBits(8), ik = Gk.readBits(8), Ik = Gk.readBits(8))
            }
            Gk.readBits(1) && ((0, hk.rc)(Gk), (0, hk.rc)(Gk));
            Gk.readBits(1) && (Gk.skipBits(32), Gk.skipBits(32), Gk.skipBits(1));
            const kk = Gk.readBits(1);
            kk && Lk(Gk);
            const mk = Gk.readBits(1);
            mk && Lk(Gk), (kk || mk) && Gk.skipBits(1), Gk.skipBits(1), Dk = Gk.pos, ak = Gk.readBits(1), ak && (Gk.skipBits(1), (0, hk.rc)(Gk), (0, hk.rc)(Gk), (0, hk.rc)(Gk), (0, hk.rc)(Gk), Sk = (0, hk.rc)(Gk), uk = (0, hk.rc)(Gk))
          }
          if (null === Sk) {
            (0, hk.L)(null === uk);
            if (44 !== ck && 86 !== ck && 100 !== ck && 110 !== ck && 122 !== ck && 244 !== ck || !(16 & xk)) {
              const kk = ek + 1,
                mk = (2 - Ck) * (Uk + 1),
                Gk = Qk.f.find((kk => kk.level >= Hk)) ?? (0, hk.Zb)(Qk.f),
                ck = Math.min(Math.floor(Gk.maxDpbMbs / (kk * mk)), 16);
              Sk = ck, uk = ck
            } else Sk = 0, uk = 0
          }
          return (0, hk.L)(null !== uk), {
            emulationUnpreventedBytes: mk,
            profileIdc: ck,
            constraintFlags: xk,
            levelIdc: Hk,
            frameMbsOnlyFlag: Ck,
            chromaFormatIdc: Jk,
            bitDepthLumaMinus8: dk,
            bitDepthChromaMinus8: jk,
            codedWidth: gk,
            codedHeight: lk,
            displayWidth: pk,
            displayHeight: qk,
            pixelAspectRatio: vk,
            colourPrimaries: Pk,
            matrixCoefficients: Ik,
            transferCharacteristics: ik,
            fullRangeFlag: Tk,
            numReorderFrames: Sk,
            maxDecFrameBuffering: uk,
            vuiParametersFlagBitOffset: wk,
            bitstreamRestrictionFlagBitOffset: Dk,
            bitstreamRestrictionFlag: ak
          }
        } catch (mk) {
          return ck.e._error("Error parsing AVC SPS:", mk), null
        }
      },
      Lk = kk => {
        const mk = (0, hk.rc)(kk);
        kk.skipBits(4), kk.skipBits(4);
        for (let Gk = 0; Gk <= mk; Gk++)(0, hk.rc)(kk), (0, hk.rc)(kk), kk.skipBits(1);
        kk.skipBits(5), kk.skipBits(5), kk.skipBits(5), kk.skipBits(5)
      },
      ik = (kk, mk) => {
        if (mk.description) {
          const Gk = 3 & (0, hk.kd)(mk.description)[21];
          return nk(kk, Gk + 1)
        }
        return Mk(kk)
      },
      Ik = kk => kk >> 1 & 63,
      Tk = kk => {
        try {
          const mk = [],
            Gk = [],
            Qk = [],
            xk = [];
          for (const hk of Mk(kk)) {
            const ck = kk.subarray(hk.offset, hk.offset + hk.length),
              Hk = Ik(ck[0]);
            Hk === dk.VPS_NUT ? mk.push(ck) : Hk === dk.SPS_NUT ? Gk.push(ck) : Hk === dk.PPS_NUT ? Qk.push(ck) : Hk !== dk.PREFIX_SEI_NUT && Hk !== dk.SUFFIX_SEI_NUT || xk.push(ck)
          }
          if (0 === Gk.length || 0 === Qk.length) return null;
          const Hk = (kk => {
            try {
              const mk = new Zk.c(Xk(kk));
              mk.skipBits(16), mk.readBits(4);
              const Gk = mk.readBits(3),
                Qk = mk.readBits(1),
                {
                  general_profile_space: ck,
                  general_tier_flag: xk,
                  general_profile_idc: Hk,
                  general_profile_compatibility_flags: Jk,
                  general_constraint_indicator_flags: dk,
                  general_level_idc: jk
                } = vk(mk, Gk);
              (0, hk.rc)(mk);
              const Mk = (0, hk.rc)(mk);
              let nk = 0;
              3 === Mk && (nk = mk.readBits(1));
              const ek = (0, hk.rc)(mk),
                Uk = (0, hk.rc)(mk);
              let gk = ek,
                lk = Uk;
              if (mk.readBits(1)) {
                const kk = (0, hk.rc)(mk),
                  Gk = (0, hk.rc)(mk),
                  Qk = (0, hk.rc)(mk),
                  ck = (0, hk.rc)(mk);
                let xk = 1,
                  Hk = 1;
                const Jk = 0 === nk ? Mk : 0;
                1 === Jk ? (xk = 2, Hk = 2) : 2 === Jk && (xk = 2, Hk = 1), gk -= (kk + Gk) * xk, lk -= (Qk + ck) * Hk
              }
              const pk = (0, hk.rc)(mk),
                qk = (0, hk.rc)(mk);
              (0, hk.rc)(mk);
              const Ck = mk.readBits(1);
              let Rk = 0;
              for (let kk = Ck ? 0 : Gk; kk <= Gk; kk++)(0, hk.rc)(mk), Rk = (0, hk.rc)(mk), (0, hk.rc)(mk);
              (0, hk.rc)(mk), (0, hk.rc)(mk), (0, hk.rc)(mk), (0, hk.rc)(mk), (0, hk.rc)(mk), (0, hk.rc)(mk), mk.readBits(1) && mk.readBits(1) && Sk(mk), mk.skipBits(1), mk.skipBits(1), mk.readBits(1) && (mk.skipBits(4), mk.skipBits(4), (0, hk.rc)(mk), (0, hk.rc)(mk), mk.skipBits(1));
              const Pk = (0, hk.rc)(mk);
              if (uk(mk, Pk), mk.readBits(1)) {
                const kk = (0, hk.rc)(mk);
                for (let Gk = 0; Gk < kk; Gk++)(0, hk.rc)(mk), mk.skipBits(1)
              }
              mk.skipBits(1), mk.skipBits(1);
              let Lk = 2,
                ik = 2,
                Ik = 2,
                Tk = 0,
                Dk = 0,
                wk = {
                  num: 1,
                  den: 1
                };
              if (mk.readBits(1)) {
                const kk = ak(mk, Gk);
                wk = kk.pixelAspectRatio, Lk = kk.colourPrimaries, ik = kk.transferCharacteristics, Ik = kk.matrixCoefficients, Tk = kk.fullRangeFlag, Dk = kk.minSpatialSegmentationIdc
              }
              return {
                displayWidth: gk,
                displayHeight: lk,
                pixelAspectRatio: wk,
                colourPrimaries: Lk,
                transferCharacteristics: ik,
                matrixCoefficients: Ik,
                fullRangeFlag: Tk,
                maxDecFrameBuffering: Rk + 1,
                spsMaxSubLayersMinus1: Gk,
                spsTemporalIdNestingFlag: Qk,
                generalProfileSpace: ck,
                generalTierFlag: xk,
                generalProfileIdc: Hk,
                generalProfileCompatibilityFlags: Jk,
                generalConstraintIndicatorFlags: dk,
                generalLevelIdc: jk,
                chromaFormatIdc: Mk,
                bitDepthLumaMinus8: pk,
                bitDepthChromaMinus8: qk,
                minSpatialSegmentationIdc: Dk
              }
            } catch (mk) {
              return ck.e._error("Error parsing HEVC SPS:", mk), null
            }
          })(Gk[0]);
          if (!Hk) return null;
          let Jk = 0;
          if (Qk.length > 0) {
            const kk = Qk[0],
              mk = new Zk.c(Xk(kk));
            mk.skipBits(16), (0, hk.rc)(mk), (0, hk.rc)(mk), mk.skipBits(1), mk.skipBits(1), mk.skipBits(3), mk.skipBits(1), mk.skipBits(1), (0, hk.rc)(mk), (0, hk.rc)(mk), (0, hk.tc)(mk), mk.skipBits(1), mk.skipBits(1), mk.readBits(1) && (0, hk.rc)(mk), (0, hk.tc)(mk), (0, hk.tc)(mk), mk.skipBits(1), mk.skipBits(1), mk.skipBits(1), mk.skipBits(1);
            const Gk = mk.readBits(1),
              ck = mk.readBits(1);
            Jk = Gk || ck ? Gk && !ck ? 2 : !Gk && ck ? 3 : 0 : 0
          }
          const jk = [...mk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: dk.VPS_NUT,
            nalUnits: mk
          }] : [], ...Gk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: dk.SPS_NUT,
            nalUnits: Gk
          }] : [], ...Qk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: dk.PPS_NUT,
            nalUnits: Qk
          }] : [], ...xk.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Ik(xk[0][0]),
            nalUnits: xk
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Hk.generalProfileSpace,
            generalTierFlag: Hk.generalTierFlag,
            generalProfileIdc: Hk.generalProfileIdc,
            generalProfileCompatibilityFlags: Hk.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Hk.generalConstraintIndicatorFlags,
            generalLevelIdc: Hk.generalLevelIdc,
            minSpatialSegmentationIdc: Hk.minSpatialSegmentationIdc,
            parallelismType: Jk,
            chromaFormatIdc: Hk.chromaFormatIdc,
            bitDepthLumaMinus8: Hk.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Hk.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Hk.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Hk.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: jk
          }
        } catch (mk) {
          return ck.e._error("Error building HEVC Decoder Configuration Record:", mk), null
        }
      },
      vk = (kk, mk) => {
        const Gk = kk.readBits(2),
          Qk = kk.readBits(1),
          hk = kk.readBits(5);
        let ck = 0;
        for (let Zk = 0; Zk < 32; Zk++) ck = ck << 1 | kk.readBits(1);
        const xk = new Uint8Array(6);
        for (let Zk = 0; Zk < 6; Zk++) xk[Zk] = kk.readBits(8);
        const Hk = kk.readBits(8),
          Jk = [],
          dk = [];
        for (let Zk = 0; Zk < mk; Zk++) Jk.push(kk.readBits(1)), dk.push(kk.readBits(1));
        if (mk > 0)
          for (let Zk = mk; Zk < 8; Zk++) kk.skipBits(2);
        for (let Zk = 0; Zk < mk; Zk++) Jk[Zk] && kk.skipBits(88), dk[Zk] && kk.skipBits(8);
        return {
          general_profile_space: Gk,
          general_tier_flag: Qk,
          general_profile_idc: hk,
          general_profile_compatibility_flags: ck,
          general_constraint_indicator_flags: xk,
          general_level_idc: Hk
        }
      },
      Sk = kk => {
        for (let mk = 0; mk < 4; mk++)
          for (let Gk = 0; Gk < (3 === mk ? 2 : 6); Gk++) {
            if (kk.readBits(1)) {
              const Gk = Math.min(64, 1 << 4 + (mk << 1));
              mk > 1 && (0, hk.tc)(kk);
              for (let mk = 0; mk < Gk; mk++)(0, hk.tc)(kk)
            } else(0, hk.rc)(kk)
          }
      },
      uk = (kk, mk) => {
        const Gk = [];
        for (let Qk = 0; Qk < mk; Qk++) Gk[Qk] = Dk(kk, Qk, mk, Gk)
      },
      Dk = (kk, mk, Gk, Qk) => {
        let ck = 0,
          xk = 0,
          Hk = 0;
        if (0 !== mk && (xk = kk.readBits(1)), xk) {
          if (mk === Gk) {
            Hk = mk - ((0, hk.rc)(kk) + 1)
          } else Hk = mk - 1;
          kk.readBits(1), (0, hk.rc)(kk);
          const xk = Qk[Hk] ?? 0;
          for (let mk = 0; mk <= xk; mk++) {
            kk.readBits(1) || kk.readBits(1)
          }
          ck = Qk[Hk]
        } else {
          const mk = (0, hk.rc)(kk),
            Gk = (0, hk.rc)(kk);
          for (let Qk = 0; Qk < mk; Qk++)(0, hk.rc)(kk), kk.readBits(1);
          for (let Qk = 0; Qk < Gk; Qk++)(0, hk.rc)(kk), kk.readBits(1);
          ck = mk + Gk
        }
        return ck
      },
      ak = (kk, mk) => {
        let Gk = 2,
          Qk = 2,
          ck = 2,
          xk = 0,
          Hk = 0,
          Jk = {
            num: 1,
            den: 1
          };
        if (kk.readBits(1)) {
          const mk = kk.readBits(8);
          if (255 === mk) Jk = {
            num: kk.readBits(16),
            den: kk.readBits(16)
          };
          else {
            const kk = Rk[mk];
            kk && (Jk = kk)
          }
        }
        return kk.readBits(1) && kk.readBits(1), kk.readBits(1) && (kk.readBits(3), xk = kk.readBits(1), kk.readBits(1) && (Gk = kk.readBits(8), Qk = kk.readBits(8), ck = kk.readBits(8))), kk.readBits(1) && ((0, hk.rc)(kk), (0, hk.rc)(kk)), kk.readBits(1), kk.readBits(1), kk.readBits(1), kk.readBits(1) && ((0, hk.rc)(kk), (0, hk.rc)(kk), (0, hk.rc)(kk), (0, hk.rc)(kk)), kk.readBits(1) && (kk.readBits(32), kk.readBits(32), kk.readBits(1) && (0, hk.rc)(kk), kk.readBits(1) && wk(kk, !0, mk)), kk.readBits(1) && (kk.readBits(1), kk.readBits(1), kk.readBits(1), Hk = (0, hk.rc)(kk), (0, hk.rc)(kk), (0, hk.rc)(kk), (0, hk.rc)(kk), (0, hk.rc)(kk)), {
          pixelAspectRatio: Jk,
          colourPrimaries: Gk,
          transferCharacteristics: Qk,
          matrixCoefficients: ck,
          fullRangeFlag: xk,
          minSpatialSegmentationIdc: Hk
        }
      },
      wk = (kk, mk, Gk) => {
        let Qk = !1,
          ck = !1,
          xk = !1;
        mk && (Qk = 1 === kk.readBits(1), ck = 1 === kk.readBits(1), (Qk || ck) && (xk = 1 === kk.readBits(1), xk && (kk.readBits(8), kk.readBits(5), kk.readBits(1), kk.readBits(5)), kk.readBits(4), kk.readBits(4), xk && kk.readBits(4), kk.readBits(5), kk.readBits(5), kk.readBits(5)));
        for (let Hk = 0; Hk <= Gk; Hk++) {
          let mk = !0;
          1 === kk.readBits(1) || (mk = 1 === kk.readBits(1));
          let Gk = !1;
          mk ? (0, hk.rc)(kk) : Gk = 1 === kk.readBits(1);
          let Hk = 1;
          if (!Gk) {
            Hk = (0, hk.rc)(kk) + 1
          }
          Qk && Ek(kk, Hk, xk), ck && Ek(kk, Hk, xk)
        }
      },
      Ek = (kk, mk, Gk) => {
        for (let Qk = 0; Qk < mk; Qk++)(0, hk.rc)(kk), (0, hk.rc)(kk), Gk && ((0, hk.rc)(kk), (0, hk.rc)(kk)), kk.readBits(1)
      },
      Yk = kk => {
        const mk = [];
        mk.push(kk.configurationVersion), mk.push((3 & kk.generalProfileSpace) << 6 | (1 & kk.generalTierFlag) << 5 | 31 & kk.generalProfileIdc), mk.push(kk.generalProfileCompatibilityFlags >>> 24 & 255), mk.push(kk.generalProfileCompatibilityFlags >>> 16 & 255), mk.push(kk.generalProfileCompatibilityFlags >>> 8 & 255), mk.push(255 & kk.generalProfileCompatibilityFlags), mk.push(...kk.generalConstraintIndicatorFlags), mk.push(255 & kk.generalLevelIdc), mk.push(240 | kk.minSpatialSegmentationIdc >> 8 & 15), mk.push(255 & kk.minSpatialSegmentationIdc), mk.push(252 | 3 & kk.parallelismType), mk.push(252 | 3 & kk.chromaFormatIdc), mk.push(248 | 7 & kk.bitDepthLumaMinus8), mk.push(248 | 7 & kk.bitDepthChromaMinus8), mk.push(kk.avgFrameRate >> 8 & 255), mk.push(255 & kk.avgFrameRate), mk.push((3 & kk.constantFrameRate) << 6 | (7 & kk.numTemporalLayers) << 3 | (1 & kk.temporalIdNested) << 2 | 3 & kk.lengthSizeMinusOne), mk.push(255 & kk.arrays.length);
        for (const Gk of kk.arrays) {
          mk.push((1 & Gk.arrayCompleteness) << 7 | 63 & Gk.nalUnitType), mk.push(Gk.nalUnits.length >> 8 & 255), mk.push(255 & Gk.nalUnits.length);
          for (const kk of Gk.nalUnits) {
            mk.push(kk.length >> 8 & 255), mk.push(255 & kk.length);
            for (let Gk = 0; Gk < kk.length; Gk++) mk.push(kk[Gk])
          }
        }
        return new Uint8Array(mk)
      },
      Ok = kk => {
        try {
          const mk = (0, hk.hd)(kk);
          let Gk = 0;
          const Qk = mk.getUint8(Gk++),
            ck = mk.getUint8(Gk++),
            xk = ck >> 6 & 3,
            Hk = ck >> 5 & 1,
            Jk = 31 & ck,
            dk = mk.getUint32(Gk, !1);
          Gk += 4;
          const Zk = kk.subarray(Gk, Gk + 6);
          Gk += 6;
          const jk = mk.getUint8(Gk++),
            Mk = (15 & mk.getUint8(Gk++)) << 8 | mk.getUint8(Gk++),
            nk = 3 & mk.getUint8(Gk++),
            ek = 3 & mk.getUint8(Gk++),
            Xk = 7 & mk.getUint8(Gk++),
            Uk = 7 & mk.getUint8(Gk++),
            gk = mk.getUint16(Gk, !1);
          Gk += 2;
          const lk = mk.getUint8(Gk++),
            pk = lk >> 6 & 3,
            qk = lk >> 3 & 7,
            Ck = lk >> 2 & 1,
            Rk = 3 & lk,
            Pk = mk.getUint8(Gk++),
            Lk = [];
          for (let hk = 0; hk < Pk; hk++) {
            const Qk = mk.getUint8(Gk++),
              hk = Qk >> 7 & 1,
              ck = 63 & Qk,
              xk = mk.getUint16(Gk, !1);
            Gk += 2;
            const Hk = [];
            for (let Jk = 0; Jk < xk; Jk++) {
              const Qk = mk.getUint16(Gk, !1);
              Gk += 2, Hk.push(kk.subarray(Gk, Gk + Qk)), Gk += Qk
            }
            Lk.push({
              arrayCompleteness: hk,
              nalUnitType: ck,
              nalUnits: Hk
            })
          }
          return {
            configurationVersion: Qk,
            generalProfileSpace: xk,
            generalTierFlag: Hk,
            generalProfileIdc: Jk,
            generalProfileCompatibilityFlags: dk,
            generalConstraintIndicatorFlags: Zk,
            generalLevelIdc: jk,
            minSpatialSegmentationIdc: Mk,
            parallelismType: nk,
            chromaFormatIdc: ek,
            bitDepthLumaMinus8: Xk,
            bitDepthChromaMinus8: Uk,
            avgFrameRate: gk,
            constantFrameRate: pk,
            numTemporalLayers: qk,
            temporalIdNested: Ck,
            lengthSizeMinusOne: Rk,
            arrays: Lk
          }
        } catch (mk) {
          return ck.e._error("Error deserializing HEVC Decoder Configuration Record:", mk), null
        }
      };
    var Kk;
    ! function(kk) {
      kk[kk.audAllowed = 0] = "audAllowed", kk[kk.beforeFirstVcl = 1] = "beforeFirstVcl", kk[kk.afterFirstVcl = 2] = "afterFirstVcl", kk[kk.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", kk[kk.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(Kk || (Kk = {}));
    const bk = {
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
      tk = kk => {
        const mk = new Zk.c(kk);
        if (2 !== mk.readBits(2)) return null;
        const Gk = mk.readBits(1),
          ck = (mk.readBits(1) << 1) + Gk;
        3 === ck && mk.skipBits(1);
        if (1 === mk.readBits(1)) return null;
        if (0 !== mk.readBits(1)) return null;
        mk.skipBits(2);
        if (4817730 !== mk.readBits(24)) return null;
        let xk = 8;
        if (ck >= 2) {
          xk = mk.readBits(1) ? 12 : 10
        }
        const Hk = mk.readBits(3);
        let Jk = 0,
          dk = 0;
        if (7 !== Hk) {
          if (dk = mk.readBits(1), 1 === ck || 3 === ck) {
            const kk = mk.readBits(1),
              Gk = mk.readBits(1);
            Jk = kk || Gk ? kk && !Gk ? 2 : 1 : 3, mk.skipBits(1)
          } else Jk = 1
        } else Jk = 3, dk = 1;
        const jk = (mk.readBits(16) + 1) * (mk.readBits(16) + 1);
        let Mk = (0, hk.Zb)(Qk.s).level;
        for (const hk of Qk.s)
          if (jk <= hk.maxPictureSize) {
            Mk = hk.level;
            break
          } const nk = bk[Hk];
        return {
          profile: ck,
          level: Mk,
          bitDepth: xk,
          chromaSubsampling: Jk,
          videoFullRangeFlag: dk,
          colourPrimaries: nk?.colourPrimaries ?? 2,
          transferCharacteristics: nk?.transferCharacteristics ?? 2,
          matrixCoefficients: nk?.matrixCoefficients ?? 2
        }
      },
      Bk = function*(kk) {
        const mk = new Zk.c(kk),
          Gk = () => {
            let kk = 0;
            for (let Gk = 0; Gk < 8; Gk++) {
              const Qk = mk.readAlignedByte();
              if (kk += (127 & Qk) * 2 ** (7 * Gk), !(128 & Qk)) break;
              if (7 === Gk && 128 & Qk) return null
            }
            return kk > 2 ** 32 - 1 ? null : kk
          };
        for (; mk.getBitsLeft() >= 8;) {
          mk.skipBits(1);
          const Qk = mk.readBits(4),
            ck = mk.readBits(1),
            xk = mk.readBits(1);
          let Hk;
          if (mk.skipBits(1), ck && mk.skipBits(8), xk) {
            const kk = Gk();
            if (null === kk) return;
            Hk = kk
          } else Hk = Math.floor(mk.getBitsLeft() / 8);
          (0, hk.L)(mk.pos % 8 === 0), yield {
            type: Qk,
            data: kk.subarray(mk.pos / 8, mk.pos / 8 + Hk)
          }, mk.skipBits(8 * Hk)
        }
      },
      Nk = kk => {
        for (const {
            type: mk,
            data: Gk
          }
          of Bk(kk)) {
          if (1 !== mk) continue;
          const kk = new Zk.c(Gk),
            Qk = kk.readBits(3),
            hk = (kk.readBits(1), kk.readBits(1));
          let ck = 0,
            xk = 0,
            Hk = 0;
          if (hk) ck = kk.readBits(5);
          else {
            let mk = 0;
            if (kk.readBits(1)) {
              kk.skipBits(32), kk.skipBits(32);
              if (kk.readBits(1)) {
                let mk = 0;
                for (; mk < 32 && !kk.readBits(1);) mk++;
                mk < 32 && kk.skipBits(mk)
              }
              mk = kk.readBits(1), mk && (Hk = kk.readBits(5), kk.skipBits(32), kk.skipBits(5), kk.skipBits(5))
            }
            const Gk = kk.readBits(1),
              Qk = kk.readBits(5);
            for (let hk = 0; hk <= Qk; hk++) {
              kk.skipBits(12);
              const Qk = kk.readBits(5);
              if (0 === hk && (ck = Qk), Qk > 7) {
                const mk = kk.readBits(1);
                0 === hk && (xk = mk)
              }
              if (mk) {
                if (kk.readBits(1)) {
                  const mk = Hk + 1;
                  kk.skipBits(mk), kk.skipBits(mk), kk.skipBits(1)
                }
              }
              if (Gk) {
                kk.readBits(1) && kk.skipBits(4)
              }
            }
          }
          const Jk = kk.readBits(4),
            dk = kk.readBits(4),
            jk = Jk + 1;
          kk.skipBits(jk);
          const Mk = dk + 1;
          kk.skipBits(Mk);
          let nk = 0;
          if (nk = hk ? 0 : kk.readBits(1), nk && (kk.skipBits(4), kk.skipBits(3)), kk.skipBits(1), kk.skipBits(1), kk.skipBits(1), !hk) {
            kk.skipBits(1), kk.skipBits(1), kk.skipBits(1), kk.skipBits(1);
            const mk = kk.readBits(1);
            mk && (kk.skipBits(1), kk.skipBits(1));
            let Gk = 0;
            if (Gk = kk.readBits(1) ? 2 : kk.readBits(1), Gk > 0) {
              kk.readBits(1) || kk.skipBits(1)
            }
            mk && kk.skipBits(3)
          }
          kk.skipBits(1), kk.skipBits(1), kk.skipBits(1);
          const ek = kk.readBits(1);
          let Xk = 8;
          if (2 === Qk && ek) {
            Xk = kk.readBits(1) ? 12 : 10
          } else Qk <= 2 && (Xk = ek ? 10 : 8);
          let Uk = 0;
          1 !== Qk && (Uk = kk.readBits(1));
          let gk = 2,
            lk = 2,
            pk = 2;
          kk.readBits(1) && (gk = kk.readBits(8), lk = kk.readBits(8), pk = kk.readBits(8));
          let qk = 0,
            Ck = 1,
            Rk = 1,
            Pk = 0;
          return Uk ? qk = kk.readBits(1) : 1 === gk && 13 === lk && 0 === pk ? (qk = 1, Ck = 0, Rk = 0) : (qk = kk.readBits(1), 0 === Qk ? (Ck = 1, Rk = 1) : 1 === Qk ? (Ck = 0, Rk = 0) : 12 === Xk ? (Ck = kk.readBits(1), Rk = Ck ? kk.readBits(1) : 0) : (Ck = 1, Rk = 0), Ck && Rk && (Pk = kk.readBits(2))), {
            profile: Qk,
            level: ck,
            tier: xk,
            bitDepth: Xk,
            monochrome: Uk,
            chromaSubsamplingX: Ck,
            chromaSubsamplingY: Rk,
            chromaSamplePosition: Pk,
            videoFullRangeFlag: qk,
            colourPrimaries: gk,
            transferCharacteristics: lk,
            matrixCoefficients: pk
          }
        }
        return null
      },
      Wk = kk => 2 !== kk.colourPrimaries || 2 !== kk.transferCharacteristics || 2 !== kk.matrixCoefficients,
      Vk = kk => {
        const mk = (0, hk.hd)(kk),
          Gk = mk.getUint8(9),
          Qk = mk.getUint16(10, !0),
          ck = mk.getUint32(12, !0),
          xk = mk.getInt16(16, !0),
          Hk = mk.getUint8(18);
        let Jk = null;
        return Hk && (Jk = kk.subarray(19, 21 + Gk)), {
          outputChannelCount: Gk,
          preSkip: Qk,
          inputSampleRate: ck,
          outputGain: xk,
          channelMappingFamily: Hk,
          channelMappingTable: Jk
        }
      },
      zk = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Ak = kk => {
        const mk = kk[0] >> 3,
          Gk = 3 & kk[0];
        let Qk;
        return Qk = 0 === Gk ? 1 : 1 === Gk || 2 === Gk ? 2 : 63 & kk[1], {
          durationInSamples: zk[mk] * Qk
        }
      },
      yk = kk => {
        if (kk.length < 7) throw new Error("Setup header is too short.");
        if (5 !== kk[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...kk.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const mk = kk.length,
          Gk = new Uint8Array(mk);
        for (let Zk = 0; Zk < mk; Zk++) Gk[Zk] = kk[mk - 1 - Zk];
        const Qk = new Zk.c(Gk);
        let hk = 0;
        for (; Qk.getBitsLeft() > 97;)
          if (1 === Qk.readBits(1)) {
            hk = Qk.pos;
            break
          } if (0 === hk) throw new Error("Invalid Setup header: framing bit not found.");
        let ck = 0,
          xk = !1,
          Hk = 0;
        for (; Qk.getBitsLeft() >= 97;) {
          const kk = Qk.pos,
            mk = Qk.readBits(8),
            Gk = Qk.readBits(16),
            hk = Qk.readBits(16);
          if (mk > 63 || 0 !== Gk || 0 !== hk) {
            Qk.pos = kk;
            break
          }
          if (Qk.skipBits(1), ck++, ck > 64) break;
          Qk.clone().readBits(6) + 1 === ck && (xk = !0, Hk = ck)
        }
        if (!xk) throw new Error("Invalid Setup header: mode header not found.");
        if (Hk > 63) throw new Error(`Unsupported mode count: ${Hk}.`);
        const Jk = Hk;
        Qk.pos = 0, Qk.skipBits(hk);
        const dk = Array(Jk).fill(0);
        for (let Zk = Jk - 1; Zk >= 0; Zk--) Qk.skipBits(40), dk[Zk] = Qk.readBits(1);
        return {
          modeBlockflags: dk
        }
      },
      Fk = (kk, mk, Gk) => {
        switch (kk) {
          case "avc":
            for (const kk of ((kk, mk) => {
                if (mk.description) {
                  const Gk = 3 & (0, hk.kd)(mk.description)[4];
                  return nk(kk, Gk + 1)
                }
                return Mk(kk)
              })(Gk, mk)) {
              const mk = Gk[kk.offset],
                Qk = ek(mk);
              if (Qk >= Jk.NON_IDR_SLICE && Qk <= Jk.SLICE_DPC) return "delta";
              if (Qk === Jk.IDR) return "key";
              if (Qk === Jk.SEI && !(0, hk.yb)()) {
                const mk = Gk.subarray(kk.offset, kk.offset + kk.length),
                  Qk = Xk(mk);
                let ck = 1;
                do {
                  let kk = 0;
                  for (;;) {
                    const mk = Qk[ck++];
                    if (void 0 === mk) break;
                    if (kk += mk, mk < 255) break
                  }
                  let mk = 0;
                  for (;;) {
                    const kk = Qk[ck++];
                    if (void 0 === kk) break;
                    if (mk += kk, kk < 255) break
                  }
                  if (kk === 6) {
                    const kk = new Zk.c(Qk);
                    kk.pos = 8 * ck;
                    const mk = (0, hk.rc)(kk),
                      Gk = kk.readBits(1);
                    if (0 === mk && 1 === Gk) return "key"
                  }
                  ck += mk
                } while (ck < Qk.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const kk of ik(Gk, mk)) {
              const mk = Ik(Gk[kk.offset]);
              if (mk < dk.BLA_W_LP) return "delta";
              if (mk <= dk.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Gk[0]) ? "key" : "delta";
          case "vp9": {
            const kk = new Zk.c(Gk);
            if (2 !== kk.readBits(2)) return null;
            const mk = kk.readBits(1);
            3 === (kk.readBits(1) << 1) + mk && kk.skipBits(1);
            if (kk.readBits(1)) return null;
            return 0 === kk.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let kk = !1;
            for (const {
                type: mk,
                data: Qk
              }
              of Bk(Gk))
              if (1 === mk) {
                const mk = new Zk.c(Qk);
                mk.skipBits(4), kk = !!mk.readBits(1)
              } else if (3 === mk || 6 === mk || 7 === mk) {
              if (kk) return "key";
              const mk = new Zk.c(Qk);
              if (mk.readBits(1)) return null;
              return 0 === mk.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, hk.K)(kk), (0, hk.L)(!1)
        }
      };
    var fk;
    ! function(kk) {
      kk[kk.STREAMINFO = 0] = "STREAMINFO", kk[kk.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", kk[kk.PICTURE = 6] = "PICTURE"
    }(fk || (fk = {}));
    const rk = (kk, mk, Gk) => {
        const Qk = [kk],
          ck = hk.ad.encode(jk.c);
        let xk = new Uint8Array(4 + ck.length),
          Hk = new DataView(xk.buffer);
        Hk.setUint32(0, ck.length, !0), xk.set(ck, 4), Qk.push(xk);
        const Jk = [],
          dk = (kk, mk) => {
            const Gk = `${kk}=${mk}`,
              ck = hk.ad.encode(Gk);
            xk = new Uint8Array(4 + ck.length), Hk = new DataView(xk.buffer), Hk.setUint32(0, ck.length, !0), xk.set(ck, 4), Qk.push(xk), Jk.push(kk)
          };
        for (const {
            key: jk,
            value: Xk
          }
          of(0, hk.Vb)(mk)) switch (jk) {
          case "title":
            dk("TITLE", Xk);
            break;
          case "description":
            dk("DESCRIPTION", Xk);
            break;
          case "artist":
            dk("ARTIST", Xk);
            break;
          case "album":
            dk("ALBUM", Xk);
            break;
          case "albumArtist":
            dk("ALBUMARTIST", Xk);
            break;
          case "genre":
            dk("GENRE", Xk);
            break;
          case "date":
            dk("DATE", Xk.toISOString().slice(0, 10));
            break;
          case "comment":
            dk("COMMENT", Xk);
            break;
          case "lyrics":
            dk("LYRICS", Xk);
            break;
          case "trackNumber":
            dk("TRACKNUMBER", Xk.toString());
            break;
          case "tracksTotal":
            dk("TRACKTOTAL", Xk.toString());
            break;
          case "discNumber":
            dk("DISCNUMBER", Xk.toString());
            break;
          case "discsTotal":
            dk("DISCTOTAL", Xk.toString());
            break;
          case "beatsPerMinute":
            dk("BPM", Xk.toString());
            break;
          case "images":
            if (!Gk) break;
            for (const kk of Xk) {
              const mk = "coverFront" === kk.kind ? 3 : "coverBack" === kk.kind ? 4 : 0,
                Gk = new Uint8Array(kk.mimeType.length);
              for (let hk = 0; hk < kk.mimeType.length; hk++) Gk[hk] = kk.mimeType.charCodeAt(hk);
              const Qk = hk.ad.encode(kk.description ?? ""),
                ck = new Uint8Array(8 + Gk.length + 4 + Qk.length + 16 + 4 + kk.data.length),
                xk = (0, hk.hd)(ck);
              xk.setUint32(0, mk, !1), xk.setUint32(4, Gk.length, !1), ck.set(Gk, 8), xk.setUint32(8 + Gk.length, Qk.length, !1), ck.set(Qk, 12 + Gk.length), xk.setUint32(28 + Gk.length + Qk.length, kk.data.length, !1), ck.set(kk.data, 32 + Gk.length + Qk.length);
              dk("METADATA_BLOCK_PICTURE", (0, hk.T)(ck))
            }
            break;
          case "raw":
            break;
          default:
            (0, hk.K)(jk)
        }
        if (mk.raw)
          for (const hk in mk.raw) {
            const kk = mk.raw[hk] ?? mk.raw[hk.toLowerCase()];
            if ("vendor" !== hk && null != kk && !Jk.includes(hk))
              if ("string" === typeof kk) dk(hk, kk);
              else if (Array.isArray(kk)) {
              if (kk.every((kk => "string" === typeof kk)))
                for (const mk of kk) dk(hk, mk)
            }
          }
        const Zk = new Uint8Array(4);
        (0, hk.hd)(Zk).setUint32(0, Jk.length, !0), Qk.splice(2, 0, Zk);
        const Mk = Qk.reduce(((kk, mk) => kk + mk.length), 0),
          nk = new Uint8Array(Mk);
        let ek = 0;
        for (const hk of Qk) nk.set(hk, ek), ek += hk.length;
        return nk
      },
      sk = kk => {
        if (kk.length < 7) return null;
        if (11 !== kk[0] || 119 !== kk[1]) return null;
        const mk = new Zk.c(kk);
        mk.skipBits(16), mk.skipBits(16);
        const Gk = mk.readBits(2);
        if (3 === Gk) return null;
        const Qk = mk.readBits(6),
          hk = mk.readBits(5);
        if (hk > 8) return null;
        const ck = mk.readBits(3),
          xk = mk.readBits(3);
        0 !== (1 & xk) && 1 !== xk && mk.skipBits(2), 0 !== (4 & xk) && mk.skipBits(2), 2 === xk && mk.skipBits(2);
        return {
          fscod: Gk,
          bsid: hk,
          bsmod: ck,
          acmod: xk,
          lfeon: mk.readBits(1),
          bitRateCode: Math.floor(Qk / 2)
        }
      },
      km = new Uint8Array([5, 4, 65, 67, 45, 51]),
      mm = new Uint8Array([5, 4, 69, 65, 67, 51]),
      Gm = [1, 2, 3, 6],
      Qm = kk => {
        if (kk.length < 6) return null;
        if (11 !== kk[0] || 119 !== kk[1]) return null;
        const mk = new Zk.c(kk);
        mk.skipBits(16);
        const Gk = mk.readBits(2);
        if (mk.skipBits(3), 0 !== Gk && 2 !== Gk) return null;
        const Qk = mk.readBits(11),
          hk = mk.readBits(2);
        let ck, Jk = 0;
        3 === hk ? (Jk = mk.readBits(2), ck = 3) : ck = mk.readBits(2);
        const dk = mk.readBits(3),
          jk = mk.readBits(1),
          Mk = mk.readBits(5);
        if (Mk < 11 || Mk > 16) return null;
        const nk = Gm[ck];
        let ek;
        ek = hk < 3 ? xk[hk] / 1e3 : Hk[Jk] / 1e3;
        return {
          dataRate: Math.round((Qk + 1) * ek / (16 * nk)),
          substreams: [{
            fscod: hk,
            fscod2: Jk,
            bsid: Mk,
            bsmod: 0,
            acmod: dk,
            lfeon: jk,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      hm = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      cm = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      xm = [16, 16, 20, 20, 0, 24, 24, 0],
      Hm = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Jm = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      dm = [32e3, 44100, 48e3, 0],
      Zm = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      jm = [512, 1024, 2048, 4096],
      Mm = kk => {
        const mk = nm(kk),
          Gk = (0, hk.hd)(kk);
        let Qk = mk ? 4 * Math.ceil(mk.frameSize / 4) : 0,
          ck = null;
        for (; Qk + 4 <= kk.length && 1683496997 === Gk.getUint32(Qk);) {
          const mk = em(kk.subarray(Qk));
          if (!mk) break;
          ck ??= mk, Qk += mk.frameSize
        }
        if (mk) return {
          frameSize: ck ? Qk : mk.frameSize,
          sampleRate: mk.sampleRate,
          numberOfChannels: mk.numberOfChannels,
          sampleCount: mk.sampleCount,
          channelLayout: mk.channelLayout,
          pcmResolution: mk.pcmResolution,
          bitRate: mk.bitRate,
          core: mk,
          hasExtensions: null !== ck
        };
        if (!ck?.asset) return null;
        const {
          asset: xk
        } = ck;
        return {
          frameSize: Qk,
          sampleRate: xk.sampleRate,
          numberOfChannels: xk.numberOfChannels,
          sampleCount: xk.sampleCount,
          channelLayout: xk.channelLayout,
          pcmResolution: xk.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      nm = kk => {
        if (kk.length < 18) return null;
        if (127 !== kk[0] || 254 !== kk[1] || 128 !== kk[2] || 1 !== kk[3]) return null;
        const mk = new Zk.c(kk);
        if (mk.skipBits(32), mk.skipBits(1), 31 !== mk.readBits(5)) return null;
        const Gk = mk.readBits(1),
          Qk = mk.readBits(7) + 1;
        if (Qk % 8 !== 0) return null;
        const hk = mk.readBits(14) + 1;
        if (hk < 96) return null;
        const ck = mk.readBits(6);
        if (ck >= Hm.length) return null;
        const xk = hm[mk.readBits(4)];
        if (0 === xk) return null;
        const Hk = cm[mk.readBits(5)];
        if (0 !== mk.readBits(1)) return null;
        mk.skipBits(4), mk.skipBits(5);
        const Jk = mk.readBits(2);
        if (3 === Jk) return null;
        mk.skipBits(1), Gk && mk.skipBits(16), mk.skipBits(7);
        const dk = xm[mk.readBits(3)];
        if (0 === dk) return null;
        const jk = 0 !== Jk;
        return {
          frameSize: hk,
          sampleRate: xk,
          numberOfChannels: Hm[ck] + (jk ? 1 : 0),
          sampleCount: 32 * Qk,
          channelLayout: Jm[ck] | (jk ? 8 : 0),
          amode: ck,
          lfePresent: jk,
          bitRate: Hk,
          pcmResolution: dk
        }
      },
      em = kk => {
        if (kk.length < 10) return null;
        if (100 !== kk[0] || 88 !== kk[1] || 32 !== kk[2] || 37 !== kk[3]) return null;
        const mk = new Zk.c(kk);
        mk.skipBits(32), mk.skipBits(8);
        const Gk = mk.readBits(2),
          Qk = mk.readBits(1),
          ck = 8 + 4 * Qk,
          xk = 16 + 4 * Qk;
        mk.skipBits(ck);
        const Hk = mk.readBits(xk) + 1,
          Jk = {
            frameSize: Hk,
            asset: null
          };
        if (!mk.readBits(1)) return Jk;
        const dk = dm[mk.readBits(2)],
          jk = 512 * (mk.readBits(3) + 1);
        mk.readBits(1) && mk.skipBits(36);
        const Mk = mk.readBits(3) + 1,
          nk = mk.readBits(3) + 1,
          ek = [];
        for (let hk = 0; hk < Mk; hk++) ek.push(mk.readBits(Gk + 1));
        for (const Zk of ek) mk.skipBits(8 * (0, hk.nc)(Zk));
        if (mk.readBits(1)) {
          mk.skipBits(2);
          const kk = mk.readBits(2) + 1 << 2,
            Gk = mk.readBits(2) + 1;
          mk.skipBits(Gk * kk)
        }
        for (let hk = 0; hk < nk; hk++) mk.skipBits(xk);
        mk.skipBits(9), mk.skipBits(3), mk.readBits(1) && mk.skipBits(4), mk.readBits(1) && mk.skipBits(24), mk.readBits(1) && mk.skipBits(8 * (mk.readBits(10) + 1));
        const Xk = mk.readBits(5) + 1,
          Uk = Zm[mk.readBits(4)],
          gk = mk.readBits(8) + 1;
        let lk = 0;
        if (mk.readBits(1) && (gk > 2 && mk.skipBits(1), gk > 6 && mk.skipBits(1), mk.readBits(1))) {
          const kk = mk.readBits(2) + 1 << 2;
          lk = mk.readBits(kk)
        }
        return 0 === dk || mk.getBitsLeft() < 0 ? Jk : {
          frameSize: Hk,
          asset: {
            sampleRate: Uk,
            numberOfChannels: gk,
            sampleCount: Math.round(jk * Uk / dk),
            channelLayout: lk,
            pcmResolution: Xk
          }
        }
      },
      Xm = kk => {
        const mk = new Uint8Array(20),
          Gk = (0, hk.hd)(mk);
        Gk.setUint32(0, kk.sampleRate), Gk.setUint32(4, kk.bitRate), Gk.setUint32(8, kk.bitRate), mk[12] = kk.pcmResolution;
        const Qk = kk.core && !kk.hasExtensions ? 1 : 0,
          ck = new Zk.c(mk);
        return ck.seekToByte(13), ck.writeBits(2, Math.max(jm.indexOf(kk.sampleCount), 0)), ck.writeBits(5, Qk), ck.writeBits(1, kk.core?.lfePresent ? 1 : 0), ck.writeBits(6, kk.core?.amode ?? 0), ck.writeBits(14, kk.core ? kk.core.frameSize - 1 : 0), ck.writeBits(1, 0), ck.writeBits(3, 0), ck.writeBits(16, kk.channelLayout), ck.writeBits(1, 0), ck.writeBits(1, 0), ck.writeBits(1, 0), ck.writeBits(5, 0), mk
      }
  },
  42930: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => Rk,
      C: () => Ck,
      F: () => qk,
      I: () => Sk,
      M: () => vk,
      N: () => Tk,
      O: () => Ik,
      Q: () => Kk,
      T: () => bk,
      U: () => Yk,
      c: () => Jk,
      f: () => Zk,
      i: () => Hk,
      l: () => Lk,
      m: () => xk,
      n: () => dk,
      r: () => ck,
      s: () => Mk,
      w: () => Pk,
      z: () => pk
    });
    var Qk = Gk(42934),
      hk = Gk(42900);
    const ck = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      xk = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Hk = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Jk = [...Hk, ...xk],
      dk = ["webvtt"],
      Zk = [{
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
      jk = [{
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
      Mk = [{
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
      nk = [{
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
      ek = ".01.01.01.01.00",
      Xk = ".0.110.01.01.01.0",
      Uk = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      gk = ["dtsc", "dtsh", "dtsl", "dtse"],
      lk = [{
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
      pk = (kk, mk, Gk, Qk, ck) => {
        if ("avc" === kk) {
          const kk = 100,
            ck = Math.ceil(mk / 16) * Math.ceil(Gk / 16),
            xk = Zk.find((kk => ck <= kk.maxMacroblocks && Qk <= kk.maxBitrate)) ?? (0, hk.Zb)(Zk),
            Hk = xk ? xk.level : 0;
          return `avc1.${kk.toString(16).padStart(2,"0")}${"00"}${Hk.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === kk) {
          const kk = "",
            ck = 1,
            xk = "6",
            Hk = mk * Gk,
            Jk = jk.find((kk => Hk <= kk.maxPictureSize && Qk <= kk.maxBitrate)) ?? (0, hk.Zb)(jk),
            dk = "B0";
          return `hev1.${kk}${ck}.${xk}.${Jk.tier}${Jk.level}.${dk}`
        }
        if ("vp8" === kk) return "vp8";
        if ("vp9" === kk) {
          const kk = mk * Gk,
            ck = "08";
          return `vp09.${"00"}.${(Mk.find((mk=>kk<=mk.maxPictureSize&&Qk<=mk.maxBitrate))??(0,hk.Zb)(Mk)).level.toString().padStart(2,"0")}.${ck}`
        }
        if ("av1" === kk) {
          const kk = 0,
            ck = mk * Gk,
            xk = nk.find((kk => ck <= kk.maxPictureSize && Qk <= kk.maxBitrate)) ?? (0, hk.Zb)(nk),
            Hk = "08";
          return `av01.${kk}.${xk.level.toString().padStart(2,"0")}${xk.tier}.${Hk}`
        }
        if ("prores" === kk) {
          const kk = 2073600,
            hk = Math.pow(mk * Gk / kk, .95),
            xk = lk.filter((kk => kk.alpha === ck));
          let Hk = xk[0].fourCc,
            Jk = 1 / 0;
          for (const {
              fourCc: mk,
              bitrate: Gk
            }
            of xk) {
            const kk = Math.abs(Gk * hk - Qk);
            kk < Jk && (Jk = kk, Hk = mk)
          }
          return Hk
        }
        throw (0, hk.K)(kk), new TypeError(`Unhandled codec '${String(kk)}'.`)
      },
      qk = kk => {
        const mk = kk.split(".");
        return [1, 1, Number(mk[1]), 2, 1, Number(mk[2]), 3, 1, Number(mk[3]), 4, 1, mk[4] ? Number(mk[4]) : 1]
      },
      Ck = kk => {
        const mk = kk.split("."),
          Gk = Number(mk[1]),
          Qk = mk[2],
          hk = (Gk << 5) + Number(Qk.slice(0, -1)),
          ck = "H" === Qk.slice(-1) ? 1 : 0,
          xk = Number(mk[3]);
        return [129, hk, (ck << 7) + ((8 === xk ? 0 : 1) << 6) + ((12 === xk ? 1 : 0) << 5) + ((mk[4] ? Number(mk[4]) : 0) << 4) + ((mk[5] ? Number(mk[5][0]) : 1) << 3) + ((mk[5] ? Number(mk[5][1]) : 1) << 2) + (mk[5] ? Number(mk[5][2]) : 0), 0]
      },
      Rk = kk => {
        const {
          codec: mk,
          codecDescription: Gk,
          colorSpace: ck,
          avcCodecInfo: xk,
          hevcCodecInfo: Hk,
          vp9CodecInfo: Jk,
          av1CodecInfo: dk,
          proresFormat: Zk
        } = kk;
        if ("avc" === mk) {
          if ((0, hk.L)(null !== kk.avcType), xk) {
            const mk = new Uint8Array([xk.avcProfileIndication, xk.profileCompatibility, xk.avcLevelIndication]);
            return `avc${kk.avcType}.${(0,hk.X)(mk)}`
          }
          if (!Gk || Gk.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${kk.avcType}.${(0,hk.X)(Gk.subarray(1,4))}`
        }
        if ("hevc" === mk) {
          let kk, mk, Qk, ck, xk, Jk;
          if (Hk) kk = Hk.generalProfileSpace, mk = Hk.generalProfileIdc, Qk = (0, hk.wc)(Hk.generalProfileCompatibilityFlags), ck = Hk.generalTierFlag, xk = Hk.generalLevelIdc, Jk = [...Hk.generalConstraintIndicatorFlags];
          else {
            if (!Gk || Gk.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Hk = (0, hk.hd)(Gk),
              dk = Hk.getUint8(1);
            kk = dk >> 6 & 3, mk = 31 & dk, Qk = (0, hk.wc)(Hk.getUint32(2)), ck = dk >> 5 & 1, xk = Hk.getUint8(12), Jk = [];
            for (let kk = 0; kk < 6; kk++) Jk.push(Hk.getUint8(6 + kk))
          }
          let dk = "hev1.";
          for (dk += ["", "A", "B", "C"][kk] + mk, dk += ".", dk += Qk.toString(16).toUpperCase(), dk += ".", dk += 0 === ck ? "L" : "H", dk += xk; Jk.length > 0 && 0 === Jk[Jk.length - 1];) Jk.pop();
          return Jk.length > 0 && (dk += ".", dk += Jk.map((kk => kk.toString(16).toUpperCase())).join(".")), dk
        }
        if ("vp8" === mk) return "vp8";
        if ("vp9" === mk) {
          if (!Jk) {
            const mk = kk.width * kk.height;
            let Gk = (0, hk.Zb)(Mk).level;
            for (const kk of Mk)
              if (mk <= kk.maxPictureSize) {
                Gk = kk.level;
                break
              } return `vp09.00.${Gk.toString().padStart(2,"0")}.08`
          }
          let mk = `vp09.${Jk.profile.toString().padStart(2,"0")}.${Jk.level.toString().padStart(2,"0")}.${Jk.bitDepth.toString().padStart(2,"0")}.${Jk.chromaSubsampling.toString().padStart(2,"0")}`;
          return mk += `.${Jk.colourPrimaries.toString().padStart(2,"0")}.${Jk.transferCharacteristics.toString().padStart(2,"0")}.${Jk.matrixCoefficients.toString().padStart(2,"0")}.${Jk.videoFullRangeFlag.toString().padStart(2,"0")}`, mk.endsWith(ek) && (mk = mk.slice(0, -15)), mk
        }
        if ("av1" === mk) {
          if (!dk) {
            const mk = kk.width * kk.height;
            let Gk = (0, hk.Zb)(Mk).level;
            for (const kk of Mk)
              if (mk <= kk.maxPictureSize) {
                Gk = kk.level;
                break
              } return `av01.0.${Gk.toString().padStart(2,"0")}M.08`
          }
          const mk = dk.profile,
            Gk = dk.level.toString().padStart(2, "0"),
            xk = dk.tier ? "H" : "M",
            Hk = dk.bitDepth.toString().padStart(2, "0"),
            Jk = dk.monochrome ? "1" : "0",
            Zk = 100 * dk.chromaSubsamplingX + 10 * dk.chromaSubsamplingY + 1 * (dk.chromaSubsamplingX && dk.chromaSubsamplingY ? dk.chromaSamplePosition : 0);
          let jk, nk, ek, Uk;
          (0, Qk.r)(dk) ? (jk = dk.colourPrimaries, nk = dk.transferCharacteristics, ek = dk.matrixCoefficients, Uk = dk.videoFullRangeFlag) : (jk = ck?.primaries ? hk.g[ck.primaries] : 1, nk = ck?.transfer ? hk.x[ck.transfer] : 1, ek = ck?.matrix ? hk.q[ck.matrix] : 1, Uk = ck?.fullRange ? 1 : 0);
          let gk = `av01.${mk}.${Gk}${xk}.${Hk}`;
          return gk += `.${Jk}.${Zk.toString().padStart(3,"0")}`, gk += `.${jk.toString().padStart(2,"0")}`, gk += `.${nk.toString().padStart(2,"0")}`, gk += `.${ek.toString().padStart(2,"0")}`, gk += `.${Uk}`, gk.endsWith(Xk) && (gk = gk.slice(0, -17)), gk
        }
        if ("prores" === mk) return Zk ?? "apch";
        throw null !== mk && (0, hk.K)(mk), new TypeError(`Unhandled codec '${mk}'.`)
      },
      Pk = (kk, mk, Gk) => {
        if ("aac" === kk) return mk >= 2 && Gk <= 24e3 ? "mp4a.40.29" : Gk <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === kk) return "mp3";
        if ("opus" === kk) return "opus";
        if ("vorbis" === kk) return "vorbis";
        if ("flac" === kk) return "flac";
        if ("ac3" === kk) return "ac-3";
        if ("eac3" === kk) return "ec-3";
        if ("dts" === kk) return "dtsc";
        if (xk.includes(kk)) return kk;
        throw new TypeError(`Unhandled codec '${kk}'.`)
      },
      Lk = 48e3,
      ik = /^pcm-([usf])(\d+)(be)?$/,
      Ik = kk => {
        if ((0, hk.L)(xk.includes(kk)), "ulaw" === kk) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === kk) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const mk = ik.exec(kk);
        let Gk;
        (0, hk.L)(mk), Gk = "u" === mk[1] ? "unsigned" : "s" === mk[1] ? "signed" : "float";
        return {
          dataType: Gk,
          sampleSize: Number(mk[2]) / 8,
          littleEndian: "be" !== mk[3],
          silentValue: "pcm-u8" === kk ? 128 : 0
        }
      },
      Tk = kk => kk.startsWith("avc1") || kk.startsWith("avc3") ? "avc" : kk.startsWith("hev1") || kk.startsWith("hvc1") ? "hevc" : "vp8" === kk ? "vp8" : kk.startsWith("vp09") ? "vp9" : kk.startsWith("av01") ? "av1" : Uk.includes(kk) ? "prores" : "mp3" === kk || "mp4a.69" === kk || "mp4a.6B" === kk || "mp4a.6b" === kk || "mp4a.40.34" === kk ? "mp3" : kk.startsWith("mp4a.40.") || "mp4a.67" === kk ? "aac" : "opus" === kk || "Opus" === kk ? "opus" : "vorbis" === kk ? "vorbis" : "flac" === kk ? "flac" : "ac-3" === kk || "ac3" === kk ? "ac3" : "ec-3" === kk || "eac3" === kk ? "eac3" : gk.includes(kk) ? "dts" : "ulaw" === kk ? "ulaw" : "alaw" === kk ? "alaw" : ik.test(kk) ? kk : "webvtt" === kk ? "webvtt" : null,
      vk = kk => "avc" === kk ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === kk ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Sk = kk => "aac" === kk ? {
        aac: {
          format: "aac"
        }
      } : "opus" === kk ? {
        opus: {
          format: "opus"
        }
      } : {},
      uk = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Uk],
      Dk = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      ak = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      wk = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Ek = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Yk = (kk, mk) => {
        if (!kk) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Video chunk metadata must be an object.");
        if (!kk.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof kk.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof kk.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!uk.some((mk => kk.decoderConfig.codec.startsWith(mk)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(kk.decoderConfig.codedWidth) || kk.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(kk.decoderConfig.codedHeight) || kk.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== kk.decoderConfig.displayAspectWidth && (!Number.isInteger(kk.decoderConfig.displayAspectWidth) || kk.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== kk.decoderConfig.displayAspectHeight && (!Number.isInteger(kk.decoderConfig.displayAspectHeight) || kk.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== kk.decoderConfig.displayAspectWidth !== (void 0 !== kk.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== kk.decoderConfig.description && !(0, hk.xb)(kk.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== kk.decoderConfig.colorSpace) {
          const {
            colorSpace: mk
          } = kk.decoderConfig;
          if ("object" !== typeof mk) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Gk = Object.keys(hk.g);
          if (null != mk.primaries && !Gk.includes(mk.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Gk.join(", ")}.`);
          const Qk = Object.keys(hk.x);
          if (null != mk.transfer && !Qk.includes(mk.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Qk.join(", ")}.`);
          const ck = Object.keys(hk.q);
          if (null != mk.matrix && !ck.includes(mk.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${ck.join(", ")}.`);
          if (null != mk.fullRange && "boolean" !== typeof mk.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (kk.decoderConfig.codec.startsWith("avc1") || kk.decoderConfig.codec.startsWith("avc3")) {
          if (!Dk.test(kk.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (kk.decoderConfig.codec.startsWith("hev1") || kk.decoderConfig.codec.startsWith("hvc1")) {
          if (!ak.test(kk.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (kk.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== kk.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (kk.decoderConfig.codec.startsWith("vp09")) {
          if (!wk.test(kk.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (kk.decoderConfig.codec.startsWith("av01")) {
          if (!Ek.test(kk.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Uk.some((mk => kk.decoderConfig.codec.startsWith(mk))) && !Uk.some((mk => kk.decoderConfig.codec === mk))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Uk.join(", ")}.`);
        if (null !== mk && Tk(kk.decoderConfig.codec) !== mk) throw new TypeError(`Video chunk metadata decoder configuration codec string '${kk.decoderConfig.codec}' does not fit to the track codec '${mk}'.`)
      },
      Ok = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      Kk = (kk, mk) => {
        if (!kk) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Audio chunk metadata must be an object.");
        if (!kk.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof kk.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof kk.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Ok.some((mk => kk.decoderConfig.codec.startsWith(mk)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(kk.decoderConfig.sampleRate) || kk.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(kk.decoderConfig.numberOfChannels) || kk.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== kk.decoderConfig.description && !(0, hk.xb)(kk.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (kk.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== kk.decoderConfig.codec && "mp4a.6B" !== kk.decoderConfig.codec && "mp4a.6b" !== kk.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(kk.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (kk.decoderConfig.codec.startsWith("mp3") || kk.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== kk.decoderConfig.codec && "mp4a.69" !== kk.decoderConfig.codec && "mp4a.6B" !== kk.decoderConfig.codec && "mp4a.6b" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (kk.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (kk.decoderConfig.description && kk.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (kk.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!kk.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (kk.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const mk = 42;
          if (!kk.decoderConfig.description || kk.decoderConfig.description.byteLength < mk) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (kk.decoderConfig.codec.startsWith("ac-3") || kk.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (kk.decoderConfig.codec.startsWith("ec-3") || kk.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== kk.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (kk.decoderConfig.codec.startsWith("dts")) {
          if (!gk.includes(kk.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${gk.join(", ")}.`)
        } else if ((kk.decoderConfig.codec.startsWith("pcm") || kk.decoderConfig.codec.startsWith("ulaw") || kk.decoderConfig.codec.startsWith("alaw")) && !xk.includes(kk.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${xk.join(", ")}).`);
        if (null !== mk && Tk(kk.decoderConfig.codec) !== mk) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${kk.decoderConfig.codec}' does not fit to the track codec '${mk}'.`)
      },
      bk = kk => {
        if (!kk) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof kk) throw new TypeError("Subtitle metadata must be an object.");
        if (!kk.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof kk.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof kk.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42988: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      h: () => jk,
      k: () => gk,
      m: () => Jk,
      q: () => lk,
      u: () => dk,
      y: () => xk
    });
    var Qk = Gk(42930),
      hk = Gk(42900),
      ck = Gk(42997);
    new Map, new Map;
    const xk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("Encoding config must be an object.");
        if (!Qk.r.includes(kk.codec)) throw new TypeError(`Invalid video codec '${kk.codec}'. Must be one of: ${Qk.r.join(", ")}.`);
        const mk = kk.bitrate;
        if (void 0 === kk.quality && void 0 === mk) throw new TypeError("config.quality must be provided.");
        if (void 0 !== kk.quality && void 0 !== mk) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== kk.quality && !(kk.quality instanceof Mk)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== mk && !(mk instanceof Mk) && (!Number.isInteger(mk) || mk <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== kk.keyFrameInterval && (!Number.isFinite(kk.keyFrameInterval) || kk.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== kk.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(kk.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== kk.transform) {
          if ("object" !== typeof kk.transform || !kk.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== kk.transform.width && (!Number.isInteger(kk.transform.width) || kk.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.height && (!Number.isInteger(kk.transform.height) || kk.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.fit && !["fill", "contain", "cover"].includes(kk.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== kk.transform.width && void 0 !== kk.transform.height && void 0 === kk.transform.fit && !["fill", "contain", "cover"].includes(kk.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== kk.transform.fit && ["fill", "contain", "cover"].includes(kk.sizeChangeBehavior) && kk.transform.fit !== kk.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== kk.transform.rotate && ![0, 90, 180, 270].includes(kk.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== kk.transform.flip && "boolean" !== typeof kk.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== kk.transform.crop && (0, ck.r)(kk.transform.crop, "config.transform."), void 0 !== kk.transform.process && "function" !== typeof kk.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== kk.transform.frameRate && (!Number.isFinite(kk.transform.frameRate) || kk.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== kk.transform.force && "boolean" !== typeof kk.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== kk.onEncodedPacket && "function" !== typeof kk.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== kk.onEncoderConfig && "function" !== typeof kk.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== kk.onEncodedSample && "function" !== typeof kk.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Hk(kk.codec, kk)
      },
      Hk = (kk, mk) => {
        if (!mk || "object" !== typeof mk) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== mk.alpha && !["discard", "keep"].includes(mk.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Gk = mk.bitrateMode;
        if (void 0 !== Gk && !["constant", "variable"].includes(Gk)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== mk.latencyMode && !["quality", "realtime"].includes(mk.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== mk.fullCodecString && "string" !== typeof mk.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== mk.fullCodecString && (0, Qk.N)(mk.fullCodecString) !== kk) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${kk}).`);
        if (void 0 !== mk.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(mk.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== mk.scalabilityMode && "string" !== typeof mk.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== mk.contentHint && "string" !== typeof mk.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Jk = kk => {
        const mk = kk.bitrateMode,
          Gk = kk.quality._toVideoRateControl(kk.codec, kk.width, kk.height, mk),
          ck = (mk, Gk, hk) => ({
            codec: kk.fullCodecString ?? (0, Qk.z)(kk.codec, kk.width, kk.height, hk, "keep" === kk.alpha),
            width: kk.width,
            height: kk.height,
            displayWidth: kk.squarePixelWidth,
            displayHeight: kk.squarePixelHeight,
            bitrate: mk,
            bitrateMode: Gk,
            alpha: kk.alpha ?? "discard",
            framerate: kk.framerate,
            latencyMode: kk.latencyMode,
            hardwareAcceleration: kk.hardwareAcceleration,
            scalabilityMode: kk.scalabilityMode,
            contentHint: kk.contentHint,
            ...(0, Qk.M)(kk.codec)
          }),
          xk = [];
        return null !== Gk.quantizer && xk.push({
          config: ck(void 0, "quantizer", Gk.bitrate),
          quantizer: Gk.quantizer
        }), "quantizer" !== Gk.bitrateMode && xk.push({
          config: ck(Gk.bitrate, Gk.bitrateMode, Gk.bitrate),
          quantizer: null
        }), (0, hk.L)(xk.length > 0), xk
      },
      dk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("Encoding config must be an object.");
        if (!Qk.c.includes(kk.codec)) throw new TypeError(`Invalid audio codec '${kk.codec}'. Must be one of: ${Qk.c.join(", ")}.`);
        const mk = kk.bitrate;
        if (void 0 === kk.quality && void 0 === mk && !Qk.m.includes(kk.codec) && "flac" !== kk.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== kk.quality && void 0 !== mk) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== kk.quality && !(kk.quality instanceof Mk)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== mk && !(mk instanceof Mk) && (!Number.isInteger(mk) || mk <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== kk.transform) {
          if ("object" !== typeof kk.transform || !kk.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== kk.transform.numberOfChannels && (!Number.isInteger(kk.transform.numberOfChannels) || kk.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.sampleRate && (!Number.isInteger(kk.transform.sampleRate) || kk.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== kk.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(kk.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== kk.transform.process && "function" !== typeof kk.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== kk.onEncodedPacket && "function" !== typeof kk.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== kk.onEncoderConfig && "function" !== typeof kk.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== kk.onEncodedSample && "function" !== typeof kk.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Zk(kk.codec, kk)
      },
      Zk = (kk, mk) => {
        if (!mk || "object" !== typeof mk) throw new TypeError("Encoding options must be an object.");
        const Gk = mk.bitrateMode;
        if (void 0 !== Gk && !["constant", "variable"].includes(Gk)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== mk.fullCodecString && "string" !== typeof mk.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== mk.fullCodecString && (0, Qk.N)(mk.fullCodecString) !== kk) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${kk}).`)
      },
      jk = kk => {
        const mk = kk.bitrateMode;
        return {
          codec: kk.fullCodecString ?? (0, Qk.w)(kk.codec, kk.numberOfChannels, kk.sampleRate),
          numberOfChannels: kk.numberOfChannels,
          sampleRate: kk.sampleRate,
          bitrate: kk.quality?._toAudioBitrate(kk.codec),
          bitrateMode: kk.quality?._bitrateMode ?? mk,
          ...(0, Qk.I)(kk.codec)
        }
      };
    class Mk {
      constructor(kk) {
        if ("number" !== typeof kk && "string" !== typeof kk || (kk = {
            quality: kk
          }), !kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.bitrateMode && !["constant", "variable"].includes(kk.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in kk) {
          if ("string" === typeof kk.quality ? !(kk.quality in nk) : "number" !== typeof kk.quality || Number.isNaN(kk.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== kk.preferBitrate && "boolean" !== typeof kk.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in kk || "quantizer" in kk) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof kk.quality ? nk[kk.quality] : kk.quality, this._preferBitrate = kk.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== kk.bitrate && (!Number.isInteger(kk.bitrate) || kk.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== kk.quantizer && (!Number.isInteger(kk.quantizer) || kk.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === kk.bitrate && void 0 === kk.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in kk) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = kk.bitrate, this._quantizer = kk.quantizer
        }
        this._bitrateMode = kk.bitrateMode
      }
      _toVideoRateControl(kk, mk, Gk, Qk) {
        const ck = ek[kk];
        let xk, Hk = null,
          Jk = this._bitrateMode ?? Qk ?? "variable";
        if (void 0 !== this._quantizer) {
          if (ck)
            if (this._quantizer < ck.min || this._quantizer > ck.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${kk}'; must be between ${ck.min} and ${ck.max}.`)
            } else Hk = this._quantizer, void 0 === this._bitrate && (Jk = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${kk}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && ck && !this._preferBitrate && ((0, hk.L)(void 0 !== this._quality), Hk = (0, hk._)(Math.round((0, hk._b)(ck.worst, ck.best, this._quality)), ck.min, ck.max));
        if (void 0 !== this._bitrate) xk = this._bitrate;
        else {
          let Qk = this._quality;
          void 0 === Qk && ((0, hk.L)(null !== Hk && ck), Qk = (0, hk._)((Hk - ck.worst) / (ck.best - ck.worst), 0, 1)), xk = Uk(kk, mk, Gk, Xk(Qk))
        }
        return {
          quantizer: Hk,
          bitrate: xk,
          bitrateMode: Jk
        }
      }
      _toVideoBitrate(kk, mk, Gk) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, hk.L)(void 0 !== this._quality), Uk(kk, mk, Gk, Xk(this._quality)))
      }
      _toAudioBitrate(kk) {
        if (Qk.m.includes(kk) || "flac" === kk) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const mk = Xk(this._quality),
          Gk = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [kk];
        if (!Gk) throw new Error(`Unhandled codec: ${kk}`);
        let hk = Gk * mk;
        if ("aac" === kk) {
          hk = [96e3, 128e3, 16e4, 192e3].reduce(((kk, mk) => Math.abs(mk - hk) < Math.abs(kk - hk) ? mk : kk))
        } else if ("opus" === kk || "vorbis" === kk) hk = Math.max(6e3, hk);
        else if ("mp3" === kk) {
          hk = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((kk, mk) => Math.abs(mk - hk) < Math.abs(kk - hk) ? mk : kk))
        }
        return 1e3 * Math.round(hk / 1e3)
      }
    }
    const nk = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      ek = {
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
      Xk = kk => .3 * Math.exp(2.5538 * kk),
      Uk = (kk, mk, Gk, Qk) => {
        const hk = mk * Gk,
          ck = 3e6,
          xk = ck * Math.pow(hk / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [kk] * Qk;
        return 1e3 * Math.ceil(xk / 1e3)
      },
      gk = (kk, mk) => "avc" === kk ? {
        avc: {
          quantizer: mk
        }
      } : "hevc" === kk ? {
        hevc: {
          quantizer: mk
        }
      } : "vp9" === kk ? {
        vp9: {
          quantizer: mk
        }
      } : "av1" === kk ? {
        av1: {
          quantizer: mk
        }
      } : void(0, hk.L)(!1),
      lk = (kk, mk) => void 0 !== kk ? kk : void 0 !== mk ? mk instanceof Mk ? mk : new Mk({
        bitrate: mk
      }) : void 0
  },
  42942: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck
    });
    var Qk, hk = Gk(42900);
    ! function(kk) {
      kk[kk.Silent = 0] = "Silent", kk[kk.Errors = 1] = "Errors", kk[kk.Warnings = 2] = "Warnings", kk[kk.Info = 3] = "Info"
    }(Qk || (Qk = {}));
    class ck {
      constructor() {}
      static get level() {
        return ck._level
      }
      static set level(kk) {
        if (kk !== Qk.Silent && kk !== Qk.Errors && kk !== Qk.Warnings && kk !== Qk.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        ck._level = kk
      }
      static get _emitter() {
        return ck._emitterInstance ??= new hk.l
      }
      static on(kk, mk, Gk) {
        return ck._emitter.on(kk, mk, Gk)
      }
      static _error() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        ck._emitter._emit("error", mk), ck._level >= Qk.Errors && console.error(...mk)
      }
      static _warn() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        ck._emitter._emit("warn", mk), ck._level >= Qk.Warnings && console.warn(...mk)
      }
      static _info() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        ck._emitter._emit("info", mk), ck._level >= Qk.Info && console.info(...mk)
      }
    }
    ck._level = Qk.Info, ck._emitterInstance = null
  },
  43001: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk,
      f: () => Zk,
      g: () => Jk,
      h: () => jk,
      j: () => xk
    });
    Gk(42919);
    var Qk = Gk(42930);
    Gk(42900), Gk(42959);
    var hk = Gk(42984);
    Gk(42997), Gk(42988);
    Gk(42934), Gk(42942), "function" === typeof SuppressedError && SuppressedError;
    class ck {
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
      async _flushAndClose(kk) {}
      close() {
        if (this._closingPromise) return;
        const kk = this._connectedTrack;
        if (!kk) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === kk.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== kk.output.state && "finalized" !== kk.output.state && kk.output._muxer.onTrackClose(kk)
        })()
      }
      async _flushOrWaitForOngoingClose(kk) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(kk), this._closed = !0
        })()
      }
    }
    class xk extends ck {
      constructor(kk) {
        if (super(), !Qk.r.includes(kk)) throw new TypeError(`Invalid video codec '${kk}'. Must be one of: ${Qk.r.join(", ")}.`);
        this._codec = kk
      }
    }
    const Hk = (kk, mk) => {
      if (kk.metadata.hasOnlyKeyPackets && "key" !== mk.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Jk extends xk {
      constructor(kk) {
        super(kk)
      }
      add(kk, mk) {
        if (!(kk instanceof hk.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (kk.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== mk && (!mk || "object" !== typeof mk)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Hk(this._connectedTrack, kk), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, kk, mk)
      }
    }
    class dk extends ck {
      constructor(kk) {
        if (super(), !Qk.c.includes(kk)) throw new TypeError(`Invalid audio codec '${kk}'. Must be one of: ${Qk.c.join(", ")}.`);
        this._codec = kk
      }
    }
    class Zk extends dk {
      constructor(kk) {
        super(kk)
      }
      add(kk, mk) {
        if (!(kk instanceof hk.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (kk.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== mk && (!mk || "object" !== typeof mk)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, kk, mk)
      }
    }
    class jk extends ck {
      constructor(kk) {
        if (super(), !Qk.n.includes(kk)) throw new TypeError(`Invalid subtitle codec '${kk}'. Must be one of: ${Qk.n.join(", ")}.`);
        this._codec = kk
      }
    }
  },
  42905: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => Jk,
      j: () => hk,
      k: () => Hk,
      l: () => xk,
      p: () => dk
    });
    var Qk = Gk(42900);
    class hk {
      constructor(kk, mk) {
        if (this.data = kk, this.mimeType = mk, !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof mk) throw new TypeError("mimeType must be a string.")
      }
    }
    class ck {
      constructor(kk, mk, Gk, Qk) {
        if (this.data = kk, this.mimeType = mk, this.name = Gk, this.description = Qk, !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== mk && "string" !== typeof mk) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Gk && "string" !== typeof Gk) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Qk && "string" !== typeof Qk) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const xk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("tags must be an object.");
        if (void 0 !== kk.title && "string" !== typeof kk.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== kk.description && "string" !== typeof kk.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== kk.artist && "string" !== typeof kk.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== kk.album && "string" !== typeof kk.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== kk.albumArtist && "string" !== typeof kk.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== kk.trackNumber && (!Number.isInteger(kk.trackNumber) || kk.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== kk.tracksTotal && (!Number.isInteger(kk.tracksTotal) || kk.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== kk.discNumber && (!Number.isInteger(kk.discNumber) || kk.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== kk.discsTotal && (!Number.isInteger(kk.discsTotal) || kk.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== kk.genre && "string" !== typeof kk.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== kk.date && (!(kk.date instanceof Date) || Number.isNaN(kk.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== kk.beatsPerMinute && (!Number.isInteger(kk.beatsPerMinute) || kk.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== kk.lyrics && "string" !== typeof kk.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== kk.images) {
          if (!Array.isArray(kk.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const mk of kk.images) {
            if (!mk || "object" !== typeof mk) throw new TypeError("Each image in tags.images must be an object.");
            if (!(mk.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof mk.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(mk.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== kk.comment && "string" !== typeof kk.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== kk.raw) {
          if (!kk.raw || "object" !== typeof kk.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const mk of Object.values(kk.raw))
            if (null !== mk && "string" !== typeof mk && (!Array.isArray(mk) || !mk.every((kk => "string" === typeof kk))) && !(mk instanceof Uint8Array) && !(mk instanceof hk) && !(mk instanceof ck) && !(0, Qk.Mb)(mk)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Hk = kk => void 0 === kk.title && void 0 === kk.description && void 0 === kk.artist && void 0 === kk.album && void 0 === kk.albumArtist && void 0 === kk.trackNumber && void 0 === kk.tracksTotal && void 0 === kk.discNumber && void 0 === kk.discsTotal && void 0 === kk.genre && void 0 === kk.beatsPerMinute && void 0 === kk.date && void 0 === kk.lyrics && (!kk.images || 0 === kk.images.length) && void 0 === kk.comment && (void 0 === kk.raw || 0 === Object.keys(kk.raw).length),
      Jk = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      dk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("disposition must be an object.");
        if (void 0 !== kk.default && "boolean" !== typeof kk.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== kk.primary && "boolean" !== typeof kk.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== kk.forced && "boolean" !== typeof kk.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== kk.original && "boolean" !== typeof kk.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== kk.commentary && "boolean" !== typeof kk.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== kk.hearingImpaired && "boolean" !== typeof kk.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== kk.visuallyImpaired && "boolean" !== typeof kk.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42900: (kk, mk, Gk) => {
    function Qk(kk) {
      if (!kk) throw new Error("Assertion failed.")
    }
    Gk.d(mk, {
      Ac: () => sk,
      B: () => ik,
      Bb: () => Xm,
      D: () => fk,
      Db: () => jm,
      E: () => Im,
      Ec: () => rk,
      Fb: () => hm,
      G: () => im,
      Hb: () => vk,
      Ib: () => lk,
      Ic: () => nk,
      K: () => Bk,
      Kb: () => Pm,
      L: () => Qk,
      Mb: () => Wm,
      Mc: () => Km,
      Nb: () => gm,
      P: () => Kk,
      Qc: () => Vk,
      Rb: () => gk,
      Sc: () => zk,
      T: () => Cm,
      Tb: () => dm,
      Ub: () => Lm,
      Uc: () => Wk,
      Vb: () => pm,
      Wc: () => Tm,
      X: () => Yk,
      Y: () => Jk,
      Zb: () => Uk,
      Zc: () => Ik,
      _: () => Ak,
      _b: () => yk,
      ad: () => Tk,
      bb: () => bm,
      cc: () => em,
      d: () => Ek,
      dc: () => Fk,
      dd: () => Bm,
      eb: () => lm,
      g: () => Sk,
      gb: () => ak,
      gc: () => ek,
      hd: () => Pk,
      ib: () => Xk,
      ic: () => xk,
      j: () => Hm,
      kc: () => Rm,
      kd: () => Rk,
      l: () => Nm,
      lb: () => xm,
      n: () => Hk,
      nc: () => Gm,
      nd: () => om,
      ob: () => dk,
      pc: () => bk,
      q: () => Dk,
      qb: () => tk,
      rb: () => km,
      rc: () => pk,
      rd: () => Sm,
      s: () => ck,
      sb: () => Nk,
      sd: () => tm,
      tc: () => qk,
      ub: () => mm,
      ud: () => Ck,
      v: () => cm,
      wb: () => qm,
      wc: () => Ok,
      x: () => uk,
      xb: () => wk,
      yb: () => nm,
      zc: () => jk
    });
    const hk = Math.PI / 180,
      ck = 180 / Math.PI,
      xk = kk => {
        const mk = (kk % 360 + 360) % 360;
        if (0 === mk || 90 === mk || 180 === mk || 270 === mk) return mk;
        throw new Error(`Invalid rotation ${kk}.`)
      },
      Hk = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Jk = (kk, mk, Gk) => {
        const [Qk, hk, , ck, xk] = kk, Hk = Math.abs(Qk) * mk + Math.abs(ck) * Gk, Jk = Math.abs(hk) * mk + Math.abs(xk) * Gk;
        return ek(ek(Mk(-mk / 2, -Gk / 2), kk), Mk(Hk / 2, Jk / 2))
      },
      dk = kk => {
        const [mk, Gk] = kk, Qk = Math.atan2(Gk, Zk(kk) ? -mk : mk);
        return xk(rk(Qk * ck, 90))
      },
      Zk = kk => {
        const [mk, Gk, , Qk, hk] = kk;
        return mk * hk - Gk * Qk < 0
      },
      jk = kk => {
        const mk = kk * hk,
          Gk = Math.round(Math.cos(mk)),
          Qk = Math.round(Math.sin(mk));
        return [Gk, Qk, 0, -Qk, Gk, 0, 0, 0, 1]
      },
      Mk = (kk, mk) => [1, 0, 0, 0, 1, 0, kk, mk, 1],
      nk = (kk, mk) => [kk, 0, 0, 0, mk, 0, 0, 0, 1],
      ek = (kk, mk) => {
        const Gk = new Array(9);
        for (let Qk = 0; Qk < 3; Qk++)
          for (let hk = 0; hk < 3; hk++) Gk[3 * Qk + hk] = kk[3 * Qk] * mk[hk] + kk[3 * Qk + 1] * mk[3 + hk] + kk[3 * Qk + 2] * mk[6 + hk];
        return Gk
      },
      Xk = (kk, mk, Gk, Qk) => ({
        rotation: xk(kk + (mk ? -Gk : Gk)),
        flip: mk !== Qk
      }),
      Uk = kk => kk && kk[kk.length - 1],
      gk = kk => kk >= 0 && kk < 2 ** 32,
      lk = kk => kk >= -(2 ** 31) && kk < 2 ** 31,
      pk = kk => {
        let mk = 0;
        for (; 0 === kk.readBits(1) && mk < 32;) mk++;
        if (mk >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << mk) - 1 + kk.readBits(mk)
      },
      qk = kk => {
        const mk = pk(kk);
        return 0 === (1 & mk) ? -(mk >> 1) : mk + 1 >> 1
      },
      Ck = (kk, mk, Gk, Qk) => {
        for (let hk = mk; hk < Gk; hk++) {
          const mk = Math.floor(hk / 8);
          let ck = kk[mk];
          const xk = 7 - (7 & hk);
          ck &= ~(1 << xk), ck |= (Qk & 1 << Gk - hk - 1) >> Gk - hk - 1 << xk, kk[mk] = ck
        }
      },
      Rk = kk => kk.constructor === Uint8Array ? kk : ArrayBuffer.isView(kk) ? new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength) : new Uint8Array(kk),
      Pk = kk => kk.constructor === DataView ? kk : ArrayBuffer.isView(kk) ? new DataView(kk.buffer, kk.byteOffset, kk.byteLength) : new DataView(kk),
      Lk = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const mk = new Uint8Array(3 * kk.length);
          let Gk = 0;
          for (let Qk = 0; Qk < kk.length; Qk++) {
            let hk = kk.charCodeAt(Qk);
            if (hk < 128) mk[Gk++] = hk;
            else if (hk < 2048) mk[Gk++] = 192 | hk >> 6, mk[Gk++] = 128 | 63 & hk;
            else if (hk < 55296 || hk > 57343) mk[Gk++] = 224 | hk >> 12, mk[Gk++] = 128 | hk >> 6 & 63, mk[Gk++] = 128 | 63 & hk;
            else {
              const ck = Qk + 1 < kk.length ? kk.charCodeAt(Qk + 1) : 0;
              hk < 56320 && ck >= 56320 && ck <= 57343 ? (hk = 65536 + (hk - 55296 << 10) + (ck - 56320), Qk++, mk[Gk++] = 240 | hk >> 18, mk[Gk++] = 128 | hk >> 12 & 63, mk[Gk++] = 128 | hk >> 6 & 63, mk[Gk++] = 128 | 63 & hk) : (mk[Gk++] = 239, mk[Gk++] = 191, mk[Gk++] = 189)
            }
          }
          return mk.slice(0, Gk)
        }
      },
      ik = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const mk = kk.trim().toLowerCase();
          if ("utf-8" === mk || "utf8" === mk || "unicode-1-1-utf-8" === mk) this.encoding = "utf-8";
          else if ("utf-16le" === mk || "utf-16" === mk) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== mk) throw new RangeError(`The encoding label provided ('${kk}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(kk) {
          const mk = kk ? Rk(kk) : new Uint8Array(0),
            Gk = [];
          if ("utf-8" === this.encoding) {
            let kk = mk.length >= 3 && 239 === mk[0] && 187 === mk[1] && 191 === mk[2] ? 3 : 0;
            for (; kk < mk.length;) {
              const Qk = mk[kk];
              if (Qk < 128) {
                Gk.push(Qk), kk++;
                continue
              }
              let hk, ck;
              if (Qk >= 194 && Qk < 224) hk = 1, ck = 31 & Qk;
              else if (Qk >= 224 && Qk < 240) hk = 2, ck = 15 & Qk;
              else {
                if (!(Qk >= 240 && Qk < 245)) {
                  Gk.push(65533), kk++;
                  continue
                }
                hk = 3, ck = 7 & Qk
              }
              let xk = 224 === Qk ? 160 : 240 === Qk ? 144 : 128,
                Hk = 237 === Qk ? 159 : 244 === Qk ? 143 : 191,
                Jk = 1;
              for (; Jk <= hk; Jk++) {
                const Gk = kk + Jk < mk.length ? mk[kk + Jk] : 0;
                if (Gk < xk || Gk > Hk) break;
                ck = ck << 6 | 63 & Gk, xk = 128, Hk = 191
              }
              kk += Jk, Jk <= hk ? Gk.push(65533) : ck >= 65536 ? (ck -= 65536, Gk.push(55296 | ck >> 10, 56320 | 1023 & ck)) : Gk.push(ck)
            }
          } else {
            const kk = "utf-16le" === this.encoding,
              Qk = kk ? 255 : 254,
              hk = kk ? 254 : 255;
            let ck = mk.length >= 2 && mk[0] === Qk && mk[1] === hk ? 2 : 0;
            for (; ck + 1 < mk.length;) {
              const Qk = kk ? mk[ck] | mk[ck + 1] << 8 : mk[ck] << 8 | mk[ck + 1];
              if (ck += 2, Qk >= 55296 && Qk <= 56319) {
                const hk = ck + 1 < mk.length ? kk ? mk[ck] | mk[ck + 1] << 8 : mk[ck] << 8 | mk[ck + 1] : -1;
                hk >= 56320 && hk <= 57343 ? (Gk.push(Qk, hk), ck += 2) : Gk.push(65533)
              } else Qk >= 56320 && Qk <= 57343 ? Gk.push(65533) : Gk.push(Qk)
            }
            ck < mk.length && Gk.push(65533)
          }
          let Qk = "";
          for (let hk = 0; hk < Gk.length; hk += 8192) Qk += String.fromCharCode(...Gk.slice(hk, hk + 8192));
          return Qk
        }
      },
      Ik = new ik,
      Tk = new Lk,
      vk = kk => {
        for (let mk = 0; mk < kk.length; mk++) {
          if (kk.charCodeAt(mk) > 255) return !1
        }
        return !0
      },
      Sk = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      uk = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Dk = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      ak = kk => !kk || null == kk.primaries && null == kk.transfer && null == kk.matrix && null == kk.fullRange,
      wk = kk => kk instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && kk instanceof SharedArrayBuffer || ArrayBuffer.isView(kk);
    class Ek {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let kk;
        const mk = new Promise((mk => {
            let Gk = !1;
            kk = () => {
              Gk || (mk(), this.pending--, Gk = !0)
            }
          })),
          Gk = this.currentPromise;
        return this.currentPromise = mk, this.pending++, await Gk, kk
      }
    }
    const Yk = kk => [...kk].map((kk => kk.toString(16).padStart(2, "0"))).join(""),
      Ok = kk => (kk = (kk = (kk = (kk = (kk = kk >> 1 & 1431655765 | (1431655765 & kk) << 1) >> 2 & 858993459 | (858993459 & kk) << 2) >> 4 & 252645135 | (252645135 & kk) << 4) >> 8 & 16711935 | (16711935 & kk) << 8) >> 16 & 65535 | (65535 & kk) << 16) >>> 0,
      Kk = (kk, mk, Gk) => {
        let Qk = 0,
          hk = kk.length - 1,
          ck = -1;
        for (; Qk <= hk;) {
          const xk = Qk + (hk - Qk + 1) / 2 | 0;
          Gk(kk[xk]) <= mk ? (ck = xk, Qk = xk + 1) : hk = xk - 1
        }
        return ck
      },
      bk = () => {
        let kk, mk;
        return {
          promise: new Promise(((Gk, Qk) => {
            kk = Gk, mk = Qk
          })),
          resolve: kk,
          reject: mk
        }
      },
      tk = (kk, mk) => {
        for (let Gk = kk.length - 1; Gk >= 0; Gk--)
          if (mk(kk[Gk])) return Gk;
        return -1
      },
      Bk = kk => {
        throw new Error(`Unexpected value: ${kk}`)
      },
      Nk = (kk, mk, Gk) => {
        const Qk = kk.getUint8(mk),
          hk = kk.getUint8(mk + 1),
          ck = kk.getUint8(mk + 2);
        return Gk ? Qk | hk << 8 | ck << 16 : Qk << 16 | hk << 8 | ck
      },
      Wk = (kk, mk, Gk, Qk) => {
        Gk >>>= 0, Gk &= 16777215, Qk ? (kk.setUint8(mk, 255 & Gk), kk.setUint8(mk + 1, Gk >>> 8 & 255), kk.setUint8(mk + 2, Gk >>> 16 & 255)) : (kk.setUint8(mk, Gk >>> 16 & 255), kk.setUint8(mk + 1, Gk >>> 8 & 255), kk.setUint8(mk + 2, 255 & Gk))
      },
      Vk = (kk, mk, Gk, Qk) => {
        (Gk = Ak(Gk, -8388608, 8388607)) < 0 && (Gk = Gk + 16777216 & 16777215), Wk(kk, mk, Gk, Qk)
      },
      zk = (kk, mk, Gk, Qk) => {
        Qk ? (kk.setUint32(mk + 0, Gk, !0), kk.setInt32(mk + 4, Math.floor(Gk / 2 ** 32), !0)) : (kk.setInt32(mk + 0, Math.floor(Gk / 2 ** 32), !0), kk.setUint32(mk + 4, Gk, !0))
      },
      Ak = (kk, mk, Gk) => Math.max(mk, Math.min(Gk, kk)),
      yk = (kk, mk, Gk) => kk + (mk - kk) * Gk,
      Fk = (kk, mk) => kk - Math.floor(kk / mk) * mk,
      fk = "und",
      rk = (kk, mk) => Math.round(kk / mk) * mk,
      sk = (kk, mk) => Math.round(kk * mk) / mk,
      km = (kk, mk) => Math.floor(kk * mk) / mk,
      mm = kk => {
        let mk = 0;
        for (; kk;) mk++, kk >>= 1;
        return mk
      },
      Gm = kk => {
        let mk = 0;
        for (; 0 !== kk;) kk &= kk - 1, mk++;
        return mk
      },
      Qm = /^[a-z]{3}$/,
      hm = kk => Qm.test(kk),
      cm = 1e6 * (1 + Number.EPSILON),
      xm = (kk, mk) => {
        const Gk = kk < 0 ? -1 : 1;
        let Qk = 0,
          hk = 1,
          ck = 1,
          xk = 0,
          Hk = kk = Math.abs(kk);
        for (;;) {
          const kk = Math.floor(Hk),
            Jk = kk * ck + Qk,
            dk = kk * xk + hk;
          if (dk > mk) return {
            num: Gk * ck,
            den: xk
          };
          if (Qk = ck, hk = xk, ck = Jk, xk = dk, Hk = 1 / (Hk - kk), !isFinite(Hk)) break
        }
        return {
          num: Gk * ck,
          den: xk
        }
      };
    class Hm {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(kk) {
        return this.currentPromise = this.currentPromise.then(kk)
      }
    }
    let Jm = null;
    const dm = () => null !== Jm ? Jm : Jm = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let Zm = null;
    const jm = () => null !== Zm ? Zm : Zm = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let Mm = null;
    const nm = () => null !== Mm ? Mm : Mm = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const em = kk => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${kk} is not available in this environment.` : `${kk} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      Xm = kk => kk instanceof DOMException && "QuotaExceededError" === kk.name && /reclaimed/i.test(kk.message),
      Um = (async () => {})().constructor,
      gm = kk => kk instanceof Um || kk instanceof Promise || "function" === typeof kk?.then,
      lm = (kk, mk) => -1 !== kk ? kk : mk,
      pm = function*(kk) {
        for (const mk in kk) {
          const Gk = kk[mk];
          void 0 !== Gk && (yield {
            key: mk,
            value: Gk
          })
        }
      },
      qm = kk => {
        switch (kk.toLowerCase()) {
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
      Cm = kk => {
        let mk = "";
        for (let Gk = 0; Gk < kk.length; Gk++) mk += String.fromCharCode(kk[Gk]);
        return btoa(mk)
      },
      om = (kk, mk) => {
        if (kk.length !== mk.length) return !1;
        for (let Gk = 0; Gk < kk.length; Gk++)
          if (kk[Gk] !== mk[Gk]) return !1;
        return !0
      },
      Rm = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Pm = kk => "number" === typeof kk && !Number.isNaN(kk),
      Lm = (kk, mk) => {
        if (mk.includes("://")) return mk;
        if (kk.includes("://")) {
          const mk = kk.indexOf("?"); - 1 !== mk && (kk = kk.slice(0, mk))
        }
        let Gk;
        if (mk.startsWith("/")) {
          const Qk = kk.indexOf("://");
          if (-1 === Qk) Gk = mk;
          else {
            const hk = kk.indexOf("/", Qk + 3);
            Gk = -1 === hk ? kk + mk : kk.slice(0, hk) + mk
          }
        } else {
          const Qk = kk.lastIndexOf("/");
          Gk = -1 === Qk ? mk : kk.slice(0, Qk + 1) + mk
        }
        let Qk = "";
        const hk = Gk.indexOf("://");
        if (-1 !== hk) {
          const kk = Gk.indexOf("/", hk + 3); - 1 !== kk && (Qk = Gk.slice(0, kk), Gk = Gk.slice(kk))
        }
        const ck = Gk.split("/"),
          xk = [];
        for (const Hk of ck) ".." === Hk ? xk.pop() : "." !== Hk && xk.push(Hk);
        return Qk + xk.join("/")
      },
      im = (kk, mk) => {
        let Gk = -1,
          Qk = 1 / 0;
        for (let hk = 0; hk < kk.length; hk++) {
          const ck = mk(kk[hk]);
          ck < Qk && (Qk = ck, Gk = hk)
        }
        return Gk
      },
      Im = (kk, mk) => {
        let Gk = -1,
          Qk = -1 / 0;
        for (let hk = 0; hk < kk.length; hk++) {
          const ck = mk(kk[hk]);
          ck > Qk && (Qk = ck, Gk = hk)
        }
        return Gk
      },
      Tm = kk => {
        Qk(Number.isInteger(kk.num)), Qk(Number.isInteger(kk.den)), Qk(0 !== kk.den);
        let mk = Math.abs(kk.num),
          Gk = Math.abs(kk.den);
        for (; 0 !== Gk;) {
          const kk = mk % Gk;
          mk = Gk, Gk = kk
        }
        const hk = mk || 1;
        return {
          num: kk.num / hk,
          den: kk.den / hk
        }
      },
      Sm = (kk, mk) => {
        if ("object" !== typeof kk || !kk) throw new TypeError(`${mk} must be an object.`);
        if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(`${mk}.left must be a non-negative integer.`);
        if (!Number.isInteger(kk.top) || kk.top < 0) throw new TypeError(`${mk}.top must be a non-negative integer.`);
        if (!Number.isInteger(kk.width) || kk.width < 0) throw new TypeError(`${mk}.width must be a non-negative integer.`);
        if (!Number.isInteger(kk.height) || kk.height < 0) throw new TypeError(`${mk}.height must be a non-negative integer.`)
      };
    let um, Dm = 1;
    const am = new Map,
      wm = new Map,
      Em = () => "undefined" === typeof window,
      Ym = () => {
        const kk = new Map,
          mk = new Map;
        self.onmessage = Gk => {
          const Qk = Gk.data;
          switch (Qk.type) {
            case "set-timeout": {
              const mk = setTimeout((() => {
                kk.delete(Qk.timerId), self.postMessage({
                  type: "fire",
                  timerId: Qk.timerId
                })
              }), Qk.delay);
              kk.set(Qk.timerId, mk)
            }
            break;
            case "set-interval": {
              const kk = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Qk.timerId
                })
              }), Qk.delay);
              mk.set(Qk.timerId, kk)
            }
            break;
            case "clear-timeout": {
              const mk = kk.get(Qk.timerId);
              void 0 !== mk && (clearTimeout(mk), kk.delete(Qk.timerId))
            }
            break;
            case "clear-interval": {
              const kk = mk.get(Qk.timerId);
              void 0 !== kk && (clearInterval(kk), mk.delete(Qk.timerId))
            }
          }
        }
      },
      Om = () => {
        if (um) return um;
        const kk = `(${Ym.toString()})();`,
          mk = URL.createObjectURL(new Blob([kk], {
            type: "text/javascript"
          }));
        return um = new Worker(mk), URL.revokeObjectURL(mk), um.onmessage = kk => {
          const mk = kk.data,
            Gk = am.get(mk.timerId);
          if (Gk) return am.delete(mk.timerId), void Gk();
          const Qk = wm.get(mk.timerId);
          Qk && Qk()
        }, um
      },
      Km = (kk, mk) => {
        if (Em()) return {
          id: setInterval(kk, mk)
        };
        const Gk = Dm++;
        return wm.set(Gk, (() => {
          kk()
        })), Om().postMessage({
          type: "set-interval",
          timerId: Gk,
          delay: mk
        }), {
          id: Gk
        }
      },
      bm = kk => {
        Em() ? clearInterval(kk.id) : (Qk("number" === typeof kk.id), wm.delete(kk.id), Om().postMessage({
          type: "clear-interval",
          timerId: kk.id
        }))
      },
      tm = kk => new Promise((mk => setTimeout(mk, kk))),
      Bm = kk => Array.isArray(kk) ? kk : [kk];
    class Nm {
      constructor() {
        this._listeners = new Map
      }
      on(kk, mk, Gk) {
        this._listeners.has(kk) || this._listeners.set(kk, new Set);
        const Qk = {
          wj: mk,
          once: Gk?.once ?? !1
        };
        return this._listeners.get(kk).add(Qk), () => {
          this._listeners.get(kk)?.delete(Qk)
        }
      }
      _emit() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        const [Qk, hk] = mk, ck = this._listeners.get(Qk);
        if (ck)
          for (const Hk of ck) {
            try {
              Hk.wj(hk)
            } catch (xk) {
              console.error(xk)
            }
            Hk.once && ck.delete(Hk)
          }
      }
    }
    const Wm = kk => null !== kk && "object" === typeof kk && Object.getPrototypeOf(kk) === Object.prototype && Object.values(kk).every((kk => "string" === typeof kk))
  },
  42912: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => OG,
      g: () => KG,
      h: () => YG,
      j: () => wG,
      k: () => tG
    });
    var Qk = Gk(42919),
      hk = Gk(42930);
    var ck;
    ! function(kk) {
      kk[kk.FrameCount = 1] = "FrameCount", kk[kk.FileSize = 2] = "FileSize", kk[kk.Toc = 4] = "Toc"
    }(ck || (ck = {}));
    var xk = Gk(42942),
      Hk = Gk(42900);
    class Jk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.bytes = kk, this.view = mk, this.offset = Gk, this.start = Qk, this.end = hk, this.bufferPos = Qk - Gk
      }
      static tempFromBytes(kk) {
        return new Jk(kk, (0, Hk.hd)(kk), 0, 0, kk.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(kk) {
        this.bufferPos = kk - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(kk) {
        this.bufferPos += kk
      }
      slice(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - kk;
        if (kk < this.start || kk + mk > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Jk(this.bytes, this.view, this.offset, kk, kk + mk)
      }
    }
    const dk = (kk, mk) => {
        if (kk.filePos < kk.start || kk.filePos + mk > kk.end) throw new RangeError(`Tried reading [${kk.filePos}, ${kk.filePos+mk}), but slice is [${kk.start}, ${kk.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Zk = (kk, mk) => {
        dk(kk, mk);
        const Gk = kk.bytes.subarray(kk.bufferPos, kk.bufferPos + mk);
        return kk.bufferPos += mk, Gk
      };
    var jk, Mk;
    ! function(kk) {
      kk[kk.Unsynchronisation = 128] = "Unsynchronisation", kk[kk.ExtendedHeader = 64] = "ExtendedHeader", kk[kk.ExperimentalIndicator = 32] = "ExperimentalIndicator", kk[kk.Footer = 16] = "Footer"
    }(jk || (jk = {})),
    function(kk) {
      kk[kk.ISO_8859_1 = 0] = "ISO_8859_1", kk[kk.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", kk[kk.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", kk[kk.UTF_8 = 3] = "UTF_8"
    }(Mk || (Mk = {}));
    var nk = Gk(42905);
    class ek {
      constructor(kk) {
        this.mutex = new Hk.d, this.trackTimestampInfo = new WeakMap, this.output = kk
      }
      onTrackClose(kk) {}
      validateTimestamp(kk, mk, Gk) {
        let Qk = this.trackTimestampInfo.get(kk);
        if (Qk) {
          if (Gk && (Qk.maxTimestampBeforeLastKeyPacket = Qk.maxTimestamp), null !== Qk.maxTimestampBeforeLastKeyPacket && mk < Qk.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${mk}s, but largest timestamp is ${Qk.maxTimestampBeforeLastKeyPacket}s.`);
          Qk.maxTimestamp = Math.max(Qk.maxTimestamp, mk)
        } else {
          if (!Gk) throw new Error("First packet must be a key packet.");
          Qk = {
            maxTimestamp: mk,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(kk, Qk)
        }
      }
    }
    var Xk = Gk(42934),
      Uk = Gk(42928);
    var gk = Gk(42959),
      lk = Gk(42951);
    class pk {
      constructor(kk) {
        this.writer = kk, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(kk) {
        this.helperView.setUint32(0, kk, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(kk) {
        this.helperView.setUint32(0, Math.floor(kk / 2 ** 32), !1), this.helperView.setUint32(4, kk, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(kk) {
        for (let mk = 0; mk < kk.length; mk++) this.helperView.setUint8(mk % 8, kk.charCodeAt(mk)), mk % 8 === 7 && this.writer.write(this.helper);
        kk.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, kk.length % 8))
      }
      writeBox(kk) {
        if (this.offsets.set(kk, this.writer.getPos()), kk.contents && !kk.children) this.writeBoxHeader(kk, kk.size ?? kk.contents.byteLength + 8), this.writer.write(kk.contents);
        else {
          const mk = this.writer.getPos();
          if (this.writeBoxHeader(kk, 0), kk.contents && this.writer.write(kk.contents), kk.children)
            for (const hk of kk.children) hk && this.writeBox(hk);
          const Gk = this.writer.getPos(),
            Qk = kk.size ?? Gk - mk;
          this.writer.seek(mk), this.writeBoxHeader(kk, Qk), this.writer.seek(Gk)
        }
      }
      writeBoxHeader(kk, mk) {
        this.writeU32(kk.largeSize ? 1 : mk), this.writeAscii(kk.type), kk.largeSize && this.writeU64(mk)
      }
      measureBoxHeader(kk) {
        return 8 + (kk.largeSize ? 8 : 0)
      }
      patchBox(kk) {
        const mk = this.offsets.get(kk);
        (0, Hk.L)(void 0 !== mk);
        const Gk = this.writer.getPos();
        this.writer.seek(mk), this.writeBox(kk), this.writer.seek(Gk)
      }
      measureBox(kk) {
        if (kk.contents && !kk.children) {
          return this.measureBoxHeader(kk) + kk.contents.byteLength
        } {
          let mk = this.measureBoxHeader(kk);
          if (kk.contents && (mk += kk.contents.byteLength), kk.children)
            for (const Gk of kk.children) Gk && (mk += this.measureBox(Gk));
          return mk
        }
      }
    }
    const qk = new Uint8Array(8),
      Ck = new DataView(qk.buffer),
      Rk = kk => [(kk % 256 + 256) % 256],
      Pk = kk => (Ck.setUint16(0, kk, !1), [qk[0], qk[1]]),
      Lk = kk => (Ck.setInt16(0, kk, !1), [qk[0], qk[1]]),
      ik = kk => (Ck.setUint32(0, kk, !1), [qk[1], qk[2], qk[3]]),
      Ik = kk => (Ck.setUint32(0, kk, !1), [qk[0], qk[1], qk[2], qk[3]]),
      Tk = kk => (Ck.setInt32(0, kk, !1), [qk[0], qk[1], qk[2], qk[3]]),
      vk = kk => (Ck.setUint32(0, Math.floor(kk / 2 ** 32), !1), Ck.setUint32(4, kk, !1), [qk[0], qk[1], qk[2], qk[3], qk[4], qk[5], qk[6], qk[7]]),
      Sk = kk => (Ck.setInt32(0, Math.floor(kk / 2 ** 32), !1), Ck.setUint32(4, kk, !1), [qk[0], qk[1], qk[2], qk[3], qk[4], qk[5], qk[6], qk[7]]),
      uk = kk => (Ck.setInt16(0, 256 * kk, !1), [qk[0], qk[1]]),
      Dk = kk => (Ck.setInt32(0, 65536 * kk, !1), [qk[0], qk[1], qk[2], qk[3]]),
      ak = kk => (Ck.setInt32(0, 2 ** 30 * kk, !1), [qk[0], qk[1], qk[2], qk[3]]),
      wk = (kk, mk) => {
        const Gk = [];
        let Qk = kk;
        do {
          let kk = 127 & Qk;
          Qk >>= 7, Gk.length > 0 && (kk |= 128), Gk.push(kk), void 0 !== mk && mk--
        } while (Qk > 0 || mk);
        return Gk.reverse()
      },
      Ek = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gk = Array(kk.length).fill(null).map(((mk, Gk) => kk.charCodeAt(Gk)));
        return mk && Gk.push(0), Gk
      },
      Yk = kk => [Dk(kk[0]), Dk(kk[1]), ak(kk[2]), Dk(kk[3]), Dk(kk[4]), ak(kk[5]), Dk(kk[6]), Dk(kk[7]), ak(kk[8])],
      Ok = (kk, mk, Gk) => ({
        type: kk,
        contents: mk && new Uint8Array(mk.flat(10)),
        children: Gk
      }),
      Kk = (kk, mk, Gk, Qk, hk) => Ok(kk, [Rk(mk), ik(Gk), Qk ?? []], hk),
      bk = () => Ok("styp", [Ek("iso5"), Ik(0), Ek("iso5"), Ek("iso6"), Ek("mp41"), Ek("cmfc"), Ek("dash")]),
      tk = (kk, mk) => {
        const Gk = Math.max(0, kk.minWrittenTimestamp);
        let Qk = Math.max(0, kk.maxWrittenEndTimestamp - Gk);
        return Number.isFinite(Qk) || (Qk = 0), Kk("sidx", 1, 0, [Ik(1), Ik(MG), vk(eG(Gk, MG)), vk(0), Pk(0), Pk(1), Ik(2147483647 & mk), Ik(eG(Qk, MG)), Ik(0)])
      },
      Bk = kk => ({
        type: "mdat",
        largeSize: kk
      }),
      Nk = kk => Ok("moov", void 0, [Wk(kk.creationTime, kk.trackDatas), ...kk.trackDatas.map((mk => Vk(mk, kk.creationTime))), kk.isFragmented ? Dm(kk.trackDatas) : null, Am(kk)]),
      Wk = (kk, mk) => {
        const Gk = Math.max(0, ...mk.map((kk => Math.max(0, eG(XG(kk), MG) + eG(kk.startTimestampOffset ?? 0, MG))))),
          Qk = Math.max(0, ...mk.map((kk => kk.track.id))) + 1,
          hk = !(0, Hk.Rb)(kk) || !(0, Hk.Rb)(Gk),
          ck = hk ? vk : Ik;
        return Kk("mvhd", +hk, 0, [ck(kk), ck(kk), Ik(MG), ck(Gk), Dk(1), uk(1), Array(10).fill(0), Yk(Hk.n), Array(24).fill(0), Ik(Qk)])
      },
      Vk = (kk, mk) => {
        const Gk = nG(kk),
          Qk = null !== kk.startTimestampOffset && 0 !== kk.startTimestampOffset;
        return Ok("trak", void 0, [zk(kk, mk), Qk ? Ak(kk) : null, yk(kk, mk), void 0 !== Gk.name ? Ok("udta", void 0, [Ok("name", [...Hk.ad.encode(Gk.name)])]) : null])
      },
      zk = (kk, mk) => {
        const Gk = Math.max(0, eG(XG(kk), MG) + eG(kk.startTimestampOffset ?? 0, MG)),
          Qk = !(0, Hk.Rb)(mk) || !(0, Hk.Rb)(Gk),
          hk = Qk ? vk : Ik;
        let ck;
        if ("video" === kk.type && kk.track.metadata.transformationMatrix) ck = kk.track.metadata.transformationMatrix;
        else if ("video" === kk.type) {
          const {
            rotation: mk,
            flip: Gk
          } = kk.track.metadata, Qk = (0, Hk.gc)((0, Hk.zc)(mk ?? 0), (0, Hk.Ic)(Gk ? -1 : 1, 1));
          ck = (0, Hk.Y)(Qk, kk.info.width, kk.info.height)
        } else ck = Hk.n;
        let xk = 2;
        !1 !== kk.track.metadata.disposition?.default && (xk |= 1);
        const Jk = "video" === kk.type ? 0 : "audio" === kk.type ? 1 : "subtitle" === kk.type ? 2 : (0, Hk.K)(kk);
        return Kk("tkhd", +Qk, xk, [hk(mk), hk(mk), Ik(kk.track.id), Ik(0), hk(Gk), Array(8).fill(0), Pk(0), Pk(Jk), uk("audio" === kk.type ? 1 : 0), Pk(0), Yk(ck), Dk("video" === kk.type ? kk.info.width : 0), Dk("video" === kk.type ? kk.info.height : 0)])
      },
      Ak = kk => {
        const mk = kk.startTimestampOffset;
        if ((0, Hk.L)(null !== mk), mk > 0) {
          const Gk = eG(mk, MG),
            Qk = eG(XG(kk), MG),
            hk = !(0, Hk.Rb)(Gk) || !(0, Hk.Rb)(Qk),
            ck = hk ? vk : Ik,
            xk = hk ? Sk : Tk;
          return Ok("edts", void 0, [Kk("elst", hk ? 1 : 0, 0, [Ik(2), ck(Gk), xk(-1), Dk(1), ck(Qk), xk(0), Dk(1)])])
        } {
          const Gk = eG(-mk, kk.timescale),
            Qk = Math.max(0, eG(XG(kk), MG) + eG(mk, MG)),
            hk = !(0, Hk.Ib)(Gk) || !(0, Hk.Rb)(Qk),
            ck = hk ? vk : Ik,
            xk = hk ? Sk : Tk;
          return Ok("edts", void 0, [Kk("elst", hk ? 1 : 0, 0, [Ik(1), ck(Qk), xk(Gk), Dk(1)])])
        }
      },
      yk = (kk, mk) => Ok("mdia", void 0, [Fk(kk, mk), sk(!0, fk[kk.type], rk[kk.type]), km(kk)]),
      Fk = (kk, mk) => {
        const Gk = eG(XG(kk), kk.timescale),
          Qk = !(0, Hk.Rb)(mk) || !(0, Hk.Rb)(Gk),
          hk = Qk ? vk : Ik;
        return Kk("mdhd", +Qk, 0, [hk(mk), hk(mk), Ik(kk.timescale), hk(Gk), Pk(JG(kk.track.metadata.languageCode ?? Hk.D)), Pk(0)])
      },
      fk = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      rk = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      sk = function(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return Kk("hdlr", 0, 0, [kk ? Ek("mhlr") : Ik(0), Ek(mk), Ek(Qk), Ik(0), Ik(0), Ek(Gk, !0)])
      },
      km = kk => Ok("minf", void 0, [mm[kk.type](), Gm(), cm(kk)]),
      mm = {
        video: () => Kk("vmhd", 0, 1, [Pk(0), Pk(0), Pk(0), Pk(0)]),
        audio: () => Kk("smhd", 0, 0, [Pk(0), Pk(0)]),
        subtitle: () => Kk("nmhd", 0, 0)
      },
      Gm = () => Ok("dinf", void 0, [Qm()]),
      Qm = () => Kk("dref", 0, 0, [Ik(1)], [hm()]),
      hm = () => Kk("url ", 0, 1),
      cm = kk => {
        const mk = kk.compositionTimeOffsetTable.length > 1 || kk.compositionTimeOffsetTable.some((kk => 0 !== kk.sampleCompositionTimeOffset));
        return Ok("stbl", void 0, [xm(kk), Pm(kk), mk ? Sm(kk) : null, mk ? um(kk) : null, im(kk), Im(kk), Tm(kk), Lm(kk)])
      },
      xm = kk => {
        let mk;
        if ("video" === kk.type) mk = Hm(GG(kk.track.source._codec, kk.info.decoderConfig.codec), kk);
        else if ("audio" === kk.type) {
          const Gk = hG(kk.track.source._codec, kk.info.decoderConfig.codec, kk.muxer.isQuickTime);
          (0, Hk.L)(Gk), mk = Mm(Gk, kk)
        } else "subtitle" === kk.type && (mk = Rm(xG[kk.track.source._codec], kk));
        return (0, Hk.L)(mk), Kk("stsd", 0, 0, [Ik(1)], [mk])
      },
      Hm = (kk, mk) => Ok(kk, [Array(6).fill(0), Pk(1), Pk(0), Pk(0), Array(12).fill(0), Pk(mk.info.width), Pk(mk.info.height), Ik(4718592), Ik(4718592), Ik(0), Pk(1), Rk(lk.c.length), Ek(lk.c), Array(31 - lk.c.length).fill(0), Pk(mk.info.hasAlphaChannel ? 32 : 24), Lk(65535)], [QG[mk.track.source._codec]?.(mk) ?? null, dm(mk), (0, Hk.gb)(mk.info.decoderConfig.colorSpace) ? null : Zm(mk), Jm(mk)]),
      Jm = kk => 0 === kk.avgBitrate && 0 === kk.maxBitrate ? null : Ok("btrt", [Ik(0), Ik(kk.maxBitrate), Ik(kk.avgBitrate)]),
      dm = kk => kk.info.pixelAspectRatio.num === kk.info.pixelAspectRatio.den ? null : Ok("pasp", [Ik(kk.info.pixelAspectRatio.num), Ik(kk.info.pixelAspectRatio.den)]),
      Zm = kk => {
        const mk = kk.info.decoderConfig.colorSpace;
        return Ok("colr", [Ek(kk.muxer.isQuickTime ? "nclc" : "nclx"), Pk(null != mk?.primaries ? Hk.g[mk.primaries] : 2), Pk(null != mk?.transfer ? Hk.x[mk.transfer] : 2), Pk(null != mk?.matrix ? Hk.q[mk.matrix] : 2), kk.muxer.isQuickTime ? [] : Rk((mk?.fullRange ? 1 : 0) << 7)])
      },
      jm = kk => {
        if (!kk.info.decoderConfig) return null;
        const mk = kk.info.decoderConfig,
          Gk = mk.codec.split("."),
          Qk = Number(Gk[1]),
          hk = Number(Gk[2]),
          ck = (Number(Gk[3]) << 4) + ((Gk[4] ? Number(Gk[4]) : 1) << 1) + (Gk[8] ? Number(Gk[8]) : Number(mk.colorSpace?.fullRange ?? 0)),
          xk = Gk[5] ? Number(Gk[5]) : mk.colorSpace?.primaries ? Hk.g[mk.colorSpace.primaries] : 1,
          Jk = Gk[6] ? Number(Gk[6]) : mk.colorSpace?.transfer ? Hk.x[mk.colorSpace.transfer] : 1,
          dk = Gk[7] ? Number(Gk[7]) : mk.colorSpace?.matrix ? Hk.q[mk.colorSpace.matrix] : 1;
        return Kk("vpcC", 1, 0, [Rk(Qk), Rk(hk), Rk(ck), Rk(xk), Rk(Jk), Rk(dk), Pk(0)])
      },
      Mm = (kk, mk) => {
        let Gk, Qk = 0,
          ck = 16;
        const xk = hk.m.includes(mk.track.source._codec);
        if (xk) {
          const kk = mk.track.source._codec,
            {
              sampleSize: Gk
            } = (0, hk.O)(kk);
          ck = 8 * Gk, ck > 16 && (Qk = 1)
        }
        if (mk.muxer.isQuickTime && (Qk = 1), 0 === Qk) Gk = [Array(6).fill(0), Pk(1), Pk(Qk), Pk(0), Ik(0), Pk(mk.info.numberOfChannels), Pk(ck), Pk(0), Pk(0), Pk(mk.info.sampleRate < 65536 ? mk.info.sampleRate : 0), Pk(0)];
        else {
          const kk = xk ? 0 : -2;
          Gk = [Array(6).fill(0), Pk(1), Pk(Qk), Pk(0), Ik(0), Pk(mk.info.numberOfChannels), Pk(Math.min(ck, 16)), Lk(kk), Pk(0), Pk(mk.info.sampleRate < 65536 ? mk.info.sampleRate : 0), Pk(0), xk ? [Ik(1), Ik(ck / 8), Ik(mk.info.numberOfChannels * ck / 8)] : [Ik(0), Ik(0), Ik(0)], Ik(2)]
        }
        return Ok(kk, Gk, [cG(mk.track.source._codec, mk.muxer.isQuickTime)?.(mk) ?? null, Jm(mk)])
      },
      nm = kk => {
        let mk;
        switch (kk.track.source._codec) {
          case "aac":
            mk = 64;
            break;
          case "mp3":
            mk = 107;
            break;
          case "vorbis":
            mk = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${kk.track.source._codec}`)
        }
        let Gk = [...Rk(mk), ...Rk(21), ...ik(0), ...Ik(kk.maxBitrate), ...Ik(kk.avgBitrate)];
        if (kk.info.decoderConfig.description) {
          const mk = (0, Hk.kd)(kk.info.decoderConfig.description);
          Gk = [...Gk, ...Rk(5), ...wk(mk.byteLength), ...mk]
        }
        return Gk = [...Pk(1), ...Rk(0), ...Rk(4), ...wk(Gk.length), ...Gk, ...Rk(6), ...Rk(1), ...Rk(2)], Gk = [...Rk(3), ...wk(Gk.length), ...Gk], Kk("esds", 0, 0, Gk)
      },
      em = kk => Ok("wave", void 0, [Xm(kk), Um(kk), Ok("\0\0\0\0")]),
      Xm = kk => Ok("frma", [Ek(hG(kk.track.source._codec, kk.info.decoderConfig.codec, kk.muxer.isQuickTime))]),
      Um = kk => {
        const {
          littleEndian: mk
        } = (0, hk.O)(kk.track.source._codec);
        return Ok("enda", [Pk(+mk)])
      },
      gm = kk => {
        let mk = kk.info.numberOfChannels,
          Gk = 3840,
          Qk = kk.info.sampleRate,
          hk = 0,
          ck = 0,
          xk = new Uint8Array(0);
        const Jk = kk.info.decoderConfig?.description;
        if (Jk) {
          (0, Hk.L)(Jk.byteLength >= 18);
          const kk = (0, Hk.kd)(Jk),
            dk = (0, Xk.yb)(kk);
          mk = dk.outputChannelCount, Gk = dk.preSkip, Qk = dk.inputSampleRate, hk = dk.outputGain, ck = dk.channelMappingFamily, dk.channelMappingTable && (xk = dk.channelMappingTable)
        }
        return Ok("dOps", [Rk(0), Rk(mk), Pk(Gk), Ik(Qk), Lk(hk), Rk(ck), ...xk])
      },
      lm = kk => {
        const mk = kk.info.decoderConfig?.description;
        (0, Hk.L)(mk);
        const Gk = (0, Hk.kd)(mk);
        return Kk("dfLa", 0, 0, [...Gk.subarray(4)])
      },
      pm = kk => {
        const {
          littleEndian: mk,
          sampleSize: Gk
        } = (0, hk.O)(kk.track.source._codec);
        return Kk("pcmC", 0, 0, [Rk(+mk), Rk(8 * Gk)])
      },
      qm = kk => {
        (0, Hk.L)(kk.info.primingPacket);
        const mk = (0, Xk.mb)(kk.info.primingPacket.data);
        if (!mk) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Gk = new Uint8Array(3),
          Qk = new Uk.c(Gk);
        return Qk.writeBits(2, mk.fscod), Qk.writeBits(5, mk.bsid), Qk.writeBits(3, mk.bsmod), Qk.writeBits(3, mk.acmod), Qk.writeBits(1, mk.lfeon), Qk.writeBits(5, mk.bitRateCode), Qk.writeBits(5, 0), Ok("dac3", [...Gk])
      },
      Cm = kk => {
        (0, Hk.L)(kk.info.primingPacket);
        const mk = (0, Xk.ub)(kk.info.primingPacket.data);
        if (!mk) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Gk = 16;
        for (const xk of mk.substreams) Gk += 23, xk.numDepSub > 0 ? Gk += 9 : Gk += 1;
        const Qk = Math.ceil(Gk / 8),
          hk = new Uint8Array(Qk),
          ck = new Uk.c(hk);
        ck.writeBits(13, mk.dataRate), ck.writeBits(3, mk.substreams.length - 1);
        for (const xk of mk.substreams) ck.writeBits(2, xk.fscod), ck.writeBits(5, xk.bsid), ck.writeBits(1, 0), ck.writeBits(1, 0), ck.writeBits(3, xk.bsmod), ck.writeBits(3, xk.acmod), ck.writeBits(1, xk.lfeon), ck.writeBits(3, 0), ck.writeBits(4, xk.numDepSub), xk.numDepSub > 0 ? ck.writeBits(9, xk.chanLoc) : ck.writeBits(1, 0);
        return Ok("dec3", [...hk])
      },
      om = kk => {
        (0, Hk.L)(kk.info.primingPacket);
        const mk = (0, Xk.qb)(kk.info.primingPacket.data);
        if (!mk) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Ok("ddts", [...(0, Xk.v)(mk)])
      },
      Rm = (kk, mk) => Ok(kk, [Array(6).fill(0), Pk(1)], [HG[mk.track.source._codec](mk), Jm(mk)]),
      Pm = kk => Kk("stts", 0, 0, [Ik(kk.timeToSampleTable.length), kk.timeToSampleTable.map((kk => [Ik(kk.sampleCount), Ik(kk.sampleDelta)]))]),
      Lm = kk => {
        if (kk.samples.every((kk => "key" === kk.type))) return null;
        const mk = [...kk.samples.entries()].filter((kk => {
          let [, mk] = kk;
          return "key" === mk.type
        }));
        return Kk("stss", 0, 0, [Ik(mk.length), mk.map((kk => {
          let [mk] = kk;
          return Ik(mk + 1)
        }))])
      },
      im = kk => Kk("stsc", 0, 0, [Ik(kk.compactlyCodedChunkTable.length), kk.compactlyCodedChunkTable.map((kk => [Ik(kk.firstChunk), Ik(kk.samplesPerChunk), Ik(1)]))]),
      Im = kk => {
        if ("audio" === kk.type && kk.info.requiresPcmTransformation) {
          const {
            sampleSize: mk
          } = (0, hk.O)(kk.track.source._codec);
          return Kk("stsz", 0, 0, [Ik(mk * kk.info.numberOfChannels), Ik(kk.samples.reduce(((mk, Gk) => mk + eG(Gk.duration, kk.timescale)), 0))])
        }
        return Kk("stsz", 0, 0, [Ik(0), Ik(kk.samples.length), kk.samples.map((kk => Ik(kk.size)))])
      },
      Tm = kk => kk.finalizedChunks.length > 0 && (0, Hk.Zb)(kk.finalizedChunks).offset >= 2 ** 32 ? Kk("co64", 0, 0, [Ik(kk.finalizedChunks.length), kk.finalizedChunks.map((kk => vk(kk.offset)))]) : Kk("stco", 0, 0, [Ik(kk.finalizedChunks.length), kk.finalizedChunks.map((kk => Ik(kk.offset)))]),
      Sm = kk => Kk("ctts", 1, 0, [Ik(kk.compositionTimeOffsetTable.length), kk.compositionTimeOffsetTable.map((kk => [Ik(kk.sampleCount), Tk(kk.sampleCompositionTimeOffset)]))]),
      um = kk => {
        let mk = 1 / 0,
          Gk = -1 / 0,
          Qk = 1 / 0,
          hk = -1 / 0;
        (0, Hk.L)(kk.compositionTimeOffsetTable.length > 0), (0, Hk.L)(kk.samples.length > 0);
        for (let xk = 0; xk < kk.compositionTimeOffsetTable.length; xk++) {
          const Qk = kk.compositionTimeOffsetTable[xk];
          mk = Math.min(mk, Qk.sampleCompositionTimeOffset), Gk = Math.max(Gk, Qk.sampleCompositionTimeOffset)
        }
        for (let xk = 0; xk < kk.samples.length; xk++) {
          const mk = kk.samples[xk];
          Qk = Math.min(Qk, eG(mk.timestamp, kk.timescale)), hk = Math.max(hk, eG(mk.timestamp + mk.duration, kk.timescale))
        }
        const ck = Math.max(-mk, 0);
        return hk >= 2 ** 31 ? null : Kk("cslg", 0, 0, [Tk(ck), Tk(mk), Tk(Gk), Tk(Qk), Tk(hk)])
      },
      Dm = kk => Ok("mvex", void 0, kk.map(am)),
      am = kk => Kk("trex", 0, 0, [Ik(kk.track.id), Ik(1), Ik(0), Ik(0), Ik(0)]),
      wm = (kk, mk) => Ok("moof", void 0, [Em(kk), ...mk.map(Om)]),
      Em = kk => Kk("mfhd", 0, 0, [Ik(kk)]),
      Ym = kk => {
        let mk = 0,
          Gk = 0;
        const Qk = "delta" === kk.type;
        return Gk |= +Qk, mk |= Qk ? 1 : 2, mk << 24 | Gk << 16
      },
      Om = kk => Ok("traf", void 0, [Km(kk), bm(kk), tm(kk)]),
      Km = kk => {
        (0, Hk.L)(kk.currentChunk);
        let mk = 0;
        mk |= 8, mk |= 16, mk |= 32, mk |= 131072;
        const Gk = kk.currentChunk.samples[1] ?? kk.currentChunk.samples[0],
          Qk = {
            duration: Gk.timescaleUnitsToNextSample,
            size: Gk.size,
            flags: Ym(Gk)
          };
        return Kk("tfhd", 0, 131128, [Ik(kk.track.id), Ik(Qk.duration), Ik(Qk.size), Ik(Qk.flags)])
      },
      bm = kk => ((0, Hk.L)(kk.currentChunk), Kk("tfdt", 1, 0, [vk(eG(kk.currentChunk.startTimestamp, kk.timescale))])),
      tm = kk => {
        (0, Hk.L)(kk.currentChunk);
        const mk = kk.currentChunk.samples.map((kk => kk.timescaleUnitsToNextSample)),
          Gk = kk.currentChunk.samples.map((kk => kk.size)),
          Qk = kk.currentChunk.samples.map(Ym),
          hk = kk.currentChunk.samples.map((mk => eG(mk.timestamp - mk.decodeTimestamp, kk.timescale))),
          ck = new Set(mk),
          xk = new Set(Gk),
          Jk = new Set(Qk),
          dk = new Set(hk),
          Zk = 2 === Jk.size && Qk[0] !== Qk[1],
          jk = ck.size > 1,
          Mk = xk.size > 1,
          nk = !Zk && Jk.size > 1,
          ek = dk.size > 1 || [...dk].some((kk => 0 !== kk));
        let Xk = 0;
        return Xk |= 1, Xk |= 4 * +Zk, Xk |= 256 * +jk, Xk |= 512 * +Mk, Xk |= 1024 * +nk, Xk |= 2048 * +ek, Kk("trun", 1, Xk, [Ik(kk.currentChunk.samples.length), Ik(kk.currentChunk.offset - kk.currentChunk.moofOffset || 0), Zk ? Ik(Qk[0]) : [], kk.currentChunk.samples.map(((kk, ck) => [jk ? Ik(mk[ck]) : [], Mk ? Ik(Gk[ck]) : [], nk ? Ik(Qk[ck]) : [], ek ? Tk(hk[ck]) : []]))])
      },
      Bm = kk => Kk("tfra", 1, 0, [Ik(kk.track.id), Ik(63), Ik(kk.finalizedChunks.length), kk.finalizedChunks.map((mk => [vk(eG(mk.samples[0].timestamp, kk.timescale)), vk(mk.moofOffset), Ik(mk.trafIndex + 1), Ik(1), Ik(1)]))]),
      Nm = () => Kk("mfro", 0, 0, [Ik(0)]),
      Wm = () => Ok("vtte"),
      Vm = (kk, mk, Gk, Qk, hk) => Ok("vttc", void 0, [null !== hk ? Ok("vsid", [Tk(hk)]) : null, null !== Gk ? Ok("iden", [...Hk.ad.encode(Gk)]) : null, null !== mk ? Ok("ctim", [...Hk.ad.encode((0, gk.f)(mk))]) : null, null !== Qk ? Ok("sttg", [...Hk.ad.encode(Qk)]) : null, Ok("payl", [...Hk.ad.encode(kk)])]),
      zm = kk => Ok("vtta", [...Hk.ad.encode(kk)]),
      Am = kk => {
        const mk = [],
          Gk = kk.format._options.metadataFormat ?? "auto",
          Qk = kk.output._metadataTags;
        if ("mdir" === Gk || "auto" === Gk && !kk.isQuickTime) {
          const kk = sm(Qk);
          kk && mk.push(kk)
        } else if ("mdta" === Gk) {
          const kk = kG(Qk);
          kk && mk.push(kk)
        } else("udta" === Gk || "auto" === Gk && kk.isQuickTime) && ym(mk, kk.output._metadataTags);
        return 0 === mk.length ? null : Ok("udta", void 0, mk)
      },
      ym = (kk, mk) => {
        for (const {
            key: Gk,
            value: Qk
          }
          of(0, Hk.Vb)(mk)) switch (Gk) {
          case "title":
            kk.push(Fm("\xa9nam", Qk));
            break;
          case "description":
            kk.push(Fm("\xa9des", Qk));
            break;
          case "artist":
            kk.push(Fm("\xa9ART", Qk));
            break;
          case "album":
            kk.push(Fm("\xa9alb", Qk));
            break;
          case "albumArtist":
            kk.push(Fm("albr", Qk));
            break;
          case "genre":
            kk.push(Fm("\xa9gen", Qk));
            break;
          case "date":
            kk.push(Fm("\xa9day", Qk.toISOString().slice(0, 10)));
            break;
          case "comment":
            kk.push(Fm("\xa9cmt", Qk));
            break;
          case "lyrics":
            kk.push(Fm("\xa9lyr", Qk));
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
            (0, Hk.K)(Gk)
        }
        if (mk.raw)
          for (const Gk in mk.raw) {
            const Qk = mk.raw[Gk];
            null == Qk || 4 !== Gk.length || kk.some((kk => kk.type === Gk)) || ("string" === typeof Qk ? kk.push(Fm(Gk, Qk)) : Qk instanceof Uint8Array && kk.push(Ok(Gk, Array.from(Qk))))
          }
      },
      Fm = (kk, mk) => {
        const Gk = Hk.ad.encode(mk);
        return Ok(kk, [Pk(Gk.length), Pk(JG("und")), Array.from(Gk)])
      },
      fm = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      rm = (kk, mk) => {
        const Gk = [];
        for (const {
            key: Qk,
            value: hk
          }
          of(0, Hk.Vb)(kk)) switch (Qk) {
          case "title":
            Gk.push({
              key: mk ? "title" : "\xa9nam",
              value: mG(hk)
            });
            break;
          case "description":
            Gk.push({
              key: mk ? "description" : "\xa9des",
              value: mG(hk)
            });
            break;
          case "artist":
            Gk.push({
              key: mk ? "artist" : "\xa9ART",
              value: mG(hk)
            });
            break;
          case "album":
            Gk.push({
              key: mk ? "album" : "\xa9alb",
              value: mG(hk)
            });
            break;
          case "albumArtist":
            Gk.push({
              key: mk ? "album_artist" : "aART",
              value: mG(hk)
            });
            break;
          case "comment":
            Gk.push({
              key: mk ? "comment" : "\xa9cmt",
              value: mG(hk)
            });
            break;
          case "genre":
            Gk.push({
              key: mk ? "genre" : "\xa9gen",
              value: mG(hk)
            });
            break;
          case "beatsPerMinute":
            mk || Gk.push({
              key: "tmpo",
              value: Ok("data", [Ik(21), Ik(0), Pk(hk)])
            });
            break;
          case "lyrics":
            Gk.push({
              key: mk ? "lyrics" : "\xa9lyr",
              value: mG(hk)
            });
            break;
          case "date":
            Gk.push({
              key: mk ? "date" : "\xa9day",
              value: mG(hk.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const kk of hk) "coverFront" === kk.kind && Gk.push({
              key: "covr",
              value: Ok("data", [Ik(fm[kk.mimeType] ?? 0), Ik(0), Array.from(kk.data)])
            });
            break;
          case "trackNumber":
            if (mk) {
              const mk = void 0 !== kk.tracksTotal ? `${hk}/${kk.tracksTotal}` : hk.toString();
              Gk.push({
                key: "track",
                value: mG(mk)
              })
            } else Gk.push({
              key: "trkn",
              value: Ok("data", [Ik(0), Ik(0), Pk(0), Pk(hk), Pk(kk.tracksTotal ?? 0), Pk(0)])
            });
            break;
          case "discNumber":
            mk || Gk.push({
              key: "disc",
              value: Ok("data", [Ik(0), Ik(0), Pk(0), Pk(hk), Pk(kk.discsTotal ?? 0), Pk(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Hk.K)(Qk)
        }
        if (kk.raw)
          for (const Qk in kk.raw) {
            const hk = kk.raw[Qk];
            null == hk || !mk && 4 !== Qk.length || Gk.some((kk => kk.key === Qk)) || ("string" === typeof hk ? Gk.push({
              key: Qk,
              value: mG(hk)
            }) : hk instanceof Uint8Array ? Gk.push({
              key: Qk,
              value: Ok("data", [Ik(0), Ik(0), Array.from(hk)])
            }) : hk instanceof nk.j && Gk.push({
              key: Qk,
              value: Ok("data", [Ik(fm[hk.mimeType] ?? 0), Ik(0), Array.from(hk.data)])
            }))
          }
        return Gk
      },
      sm = kk => {
        const mk = rm(kk, !1);
        return 0 === mk.length ? null : Kk("meta", 0, 0, void 0, [sk(!1, "mdir", "", "appl"), Ok("ilst", void 0, mk.map((kk => Ok(kk.key, void 0, [kk.value]))))])
      },
      kG = kk => {
        const mk = rm(kk, !0);
        return 0 === mk.length ? null : Ok("meta", void 0, [sk(!1, "mdta", ""), Kk("keys", 0, 0, [Ik(mk.length)], mk.map((kk => Ok("mdta", [...Hk.ad.encode(kk.key)])))), Ok("ilst", void 0, mk.map(((kk, mk) => {
          const Gk = String.fromCharCode(...Ik(mk + 1));
          return Ok(Gk, void 0, [kk.value])
        })))])
      },
      mG = kk => Ok("data", [Ik(1), Ik(0), ...Hk.ad.encode(kk)]),
      GG = (kk, mk) => {
        switch (kk) {
          case "avc":
            return mk.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return mk
        }
      },
      QG = {
        avc: kk => kk.info.decoderConfig && Ok("avcC", [...(0, Hk.kd)(kk.info.decoderConfig.description)]),
        hevc: kk => kk.info.decoderConfig && Ok("hvcC", [...(0, Hk.kd)(kk.info.decoderConfig.description)]),
        vp8: jm,
        vp9: jm,
        av1: kk => Ok("av1C", (0, hk.C)(kk.info.decoderConfig.codec)),
        prores: null
      },
      hG = (kk, mk, Gk) => {
        switch (kk) {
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
            return mk
        }
        if (Gk) switch (kk) {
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
        } else switch (kk) {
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
      cG = (kk, mk) => {
        switch (kk) {
          case "aac":
          case "mp3":
          case "vorbis":
            return nm;
          case "opus":
            return gm;
          case "flac":
            return lm;
          case "ac3":
            return qm;
          case "eac3":
            return Cm;
          case "dts":
            return om
        }
        if (mk) switch (kk) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return em
        } else switch (kk) {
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
            return pm
        }
        return null
      },
      xG = {
        webvtt: "wvtt"
      },
      HG = {
        webvtt: kk => Ok("vttC", [...Hk.ad.encode(kk.info.config.description)])
      },
      JG = kk => {
        (0, Hk.L)(3 === kk.length);
        let mk = 0;
        for (let Gk = 0; Gk < 3; Gk++) mk <<= 5, mk += kk.charCodeAt(Gk) - 96;
        return mk
      };
    var dG = Gk(42964),
      ZG = Gk(42971);
    const jG = kk => {
        const mk = kk.filePos,
          Gk = Zk(kk, 9),
          Qk = new Uk.c(Gk);
        if (4095 !== Qk.readBits(12)) return null;
        Qk.skipBits(1);
        if (0 !== Qk.readBits(2)) return null;
        const hk = Qk.readBits(1),
          ck = Qk.readBits(2) + 1,
          xk = Qk.readBits(4);
        if (15 === xk) return null;
        Qk.skipBits(1);
        const Hk = Qk.readBits(3);
        if (0 === Hk) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Qk.skipBits(1), Qk.skipBits(1), Qk.skipBits(1), Qk.skipBits(1);
        const Jk = Qk.readBits(13);
        Qk.skipBits(11);
        const dk = Qk.readBits(2) + 1;
        if (1 !== dk) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let jk = null;
        return 1 === hk ? kk.filePos -= 2 : jk = Qk.readBits(16), {
          objectType: ck,
          samplingFrequencyIndex: xk,
          channelConfiguration: Hk,
          frameLength: Jk,
          numberOfAacFrames: dk,
          crcCheck: jk,
          startPos: mk
        }
      },
      MG = 57600,
      nG = kk => {
        const mk = {},
          Gk = kk.track;
        return void 0 !== Gk.metadata.name && (mk.name = Gk.metadata.name), mk
      },
      eG = function(kk, mk) {
        const Gk = kk * mk;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Gk) : Gk
      },
      XG = kk => {
        if (0 === kk.samples.length) return 0;
        let mk = 1 / 0,
          Gk = -1 / 0;
        for (let Qk = 0; Qk < kk.samples.length; Qk++) {
          const hk = kk.samples[Qk];
          hk.timestamp < mk && (mk = hk.timestamp), hk.timestamp + hk.duration > Gk && (Gk = hk.timestamp + hk.duration)
        }
        return mk === 1 / 0 ? 0 : Gk - mk
      };
    class UG extends ek {
      constructor(kk, mk) {
        super(kk), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new ZG.c, this.auxWriter = new dG.e(this.auxTarget, !1), this.auxBoxWriter = new pk(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Hk.pc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = mk, this.formatOptions = {
          ...mk._options
        }, this.isQuickTime = mk instanceof KG, this.isCmaf = mk instanceof OG, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (mk instanceof OG ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const kk = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((kk => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : kk instanceof ZG.c)), this.boxWriter = new pk(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof ZG.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const kk = await this.output._getInitTarget(),
            mk = new dG.e(kk, !0);
          mk.start(), this.initWriter = mk, this.initBoxWriter = new pk(mk)
        }
        const mk = this.output.tracks.some((kk => kk.isVideoTrack() && "avc" === kk.source._codec));
        {
          const kk = this.initBoxWriter ?? this.boxWriter;
          if ((0, Hk.L)(kk), this.formatOptions.onFtyp && kk.writer.startTrackingWrites(), kk.writeBox((kk => {
              const mk = 512;
              return kk.isQuickTime ? Ok("ftyp", [Ek("qt  "), Ik(mk), Ek("qt  ")]) : kk.fragmented ? kk.cmaf ? Ok("ftyp", [Ek("iso5"), Ik(mk), Ek("iso5"), Ek("iso6"), Ek("mp41"), Ek("cmfc"), Ek("dash")]) : Ok("ftyp", [Ek("iso5"), Ik(mk), Ek("iso5"), Ek("iso6"), Ek("mp41")]) : Ok("ftyp", [Ek("isom"), Ik(mk), Ek("isom"), kk.holdsAvc ? Ek("avc1") : [], Ek("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: mk,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: mk,
              start: Gk
            } = kk.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(mk, Gk)
          }
          this.ftypSize = kk.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Gk of this.output.tracks)
            if (void 0 === Gk.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Hk.L)(this.writer), (0, Hk.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Bk(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Gk of this.output.tracks) Gk.isVideoTrack() && Gk.metadata.decoderConfig ? this.getVideoTrackData(Gk, Gk.metadata.primingPacket ?? null, {
          decoderConfig: Gk.metadata.decoderConfig
        }) : Gk.isAudioTrack() && Gk.metadata.decoderConfig && this.getAudioTrackData(Gk, Gk.metadata.primingPacket ?? null, {
          decoderConfig: Gk.metadata.decoderConfig
        });
        kk()
      }
      allTracksAreKnown() {
        for (const kk of this.output.tracks)
          if (!kk.source._closed && !this.trackDatas.some((mk => mk.track === kk))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const kk = this.trackDatas.map((kk => {
          if ("video" === kk.type) return kk.info.decoderConfig.codec;
          if ("audio" === kk.type) return kk.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [kk.track.source._codec]
        }));
        return (kk => {
          let mk = (kk.hasVideo ? "video/" : kk.hasAudio ? "audio/" : "application/") + (kk.isQuickTime ? "quicktime" : "mp4");
          kk.codecStrings.length > 0 && (mk += `; codecs="${[...new Set(kk.codecStrings)].join(", ")}"`);
          return mk
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((kk => "video" === kk.type)),
          hasAudio: this.trackDatas.some((kk => "audio" === kk.type)),
          codecStrings: kk
        })
      }
      getVideoTrackData(kk, mk, Gk) {
        const Qk = this.trackDatas.find((mk => mk.track === kk));
        if (Qk) return Qk;
        (0, hk.U)(Gk, kk.source._codec), (0, Hk.L)(Gk), (0, Hk.L)(Gk.decoderConfig);
        const ck = {
          ...Gk.decoderConfig
        };
        (0, Hk.L)(void 0 !== ck.codedWidth), (0, Hk.L)(void 0 !== ck.codedHeight);
        let xk = !1;
        if ("avc" !== kk.source._codec || ck.description) {
          if ("hevc" === kk.source._codec && !ck.description) {
            if (!mk) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const kk = (0, Xk.W)(mk.data);
            if (!kk) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            ck.description = (0, Xk.Bb)(kk), xk = !0
          }
        } else {
          if (!mk) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const kk = (0, Xk.S)(mk.data);
          if (!kk) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          ck.description = (0, Xk.Ab)(kk), xk = !0
        }
        const Jk = (0, Hk.lb)(1 / (kk.metadata.frameRate ?? MG), 1e6).den,
          dk = ck.displayAspectWidth,
          Zk = ck.displayAspectHeight,
          jk = void 0 === dk || void 0 === Zk ? {
            num: 1,
            den: 1
          } : (0, Hk.Wc)({
            num: dk * ck.codedHeight,
            den: Zk * ck.codedWidth
          }),
          Mk = "ap4h" === ck.codec || "ap4x" === ck.codec,
          nk = {
            muxer: this,
            track: kk,
            type: "video",
            info: {
              width: ck.codedWidth,
              height: ck.codedHeight,
              pixelAspectRatio: jk,
              decoderConfig: ck,
              requiresAnnexBTransformation: xk,
              hasAlphaChannel: Mk
            },
            timescale: Jk,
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
            avgBitrate: kk.source._nominalBitrate ?? kk.metadata.averageBitrate ?? 0,
            maxBitrate: kk.source._nominalBitrate ?? kk.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(nk), this.trackDatas.sort(((kk, mk) => kk.track.id - mk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), nk
      }
      getAudioTrackData(kk, mk, Gk) {
        const ck = this.trackDatas.find((mk => mk.track === kk));
        if (ck) return ck;
        (0, hk.Q)(Gk, kk.source._codec), (0, Hk.L)(Gk), (0, Hk.L)(Gk.decoderConfig);
        const xk = {
          ...Gk.decoderConfig
        };
        let dk = !1;
        if ("aac" === kk.source._codec && !xk.description) {
          if (!mk) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const kk = jG(Jk.tempFromBytes(mk.data));
          if (!kk) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Gk = Qk.f[kk.samplingFrequencyIndex],
            hk = Qk.d[kk.channelConfiguration];
          if (void 0 === Gk || void 0 === hk) throw new Error("Invalid ADTS frame header.");
          xk.description = (0, Qk.h)({
            objectType: kk.objectType,
            outputSampleRate: Gk,
            outputNumberOfChannels: hk
          }), dk = !0
        }
        if (!mk) {
          if ("ac3" === kk.source._codec || "eac3" === kk.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === kk.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Zk = {
          muxer: this,
          track: kk,
          type: "audio",
          info: {
            numberOfChannels: Gk.decoderConfig.numberOfChannels,
            sampleRate: Gk.decoderConfig.sampleRate,
            decoderConfig: xk,
            requiresPcmTransformation: !this.isFragmented && hk.m.includes(kk.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: dk,
            primingPacket: mk
          },
          timescale: xk.sampleRate,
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
          avgBitrate: kk.source._nominalBitrate ?? kk.metadata.averageBitrate ?? 0,
          maxBitrate: kk.source._nominalBitrate ?? kk.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Zk), this.trackDatas.sort(((kk, mk) => kk.track.id - mk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zk
      }
      getSubtitleTrackData(kk, mk) {
        const Gk = this.trackDatas.find((mk => mk.track === kk));
        if (Gk) return Gk;
        (0, hk.T)(mk), (0, Hk.L)(mk), (0, Hk.L)(mk.config);
        const Qk = {
          muxer: this,
          track: kk,
          type: "subtitle",
          info: {
            config: mk.config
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
          avgBitrate: kk.source._nominalBitrate ?? kk.metadata.averageBitrate ?? 0,
          maxBitrate: kk.source._nominalBitrate ?? kk.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Qk), this.trackDatas.sort(((kk, mk) => kk.track.id - mk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Qk
      }
      async addEncodedVideoPacket(kk, mk, Gk) {
        const Qk = await this.mutex.acquire();
        try {
          const Qk = this.getVideoTrackData(kk, mk, Gk);
          let hk = mk.data;
          if (Qk.info.requiresAnnexBTransformation) {
            const kk = [...(0, Xk.hb)(hk)].map((kk => hk.subarray(kk.offset, kk.offset + kk.length)));
            if (0 === kk.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            hk = (0, Xk.A)(kk, 4)
          }
          this.validateTimestamp(Qk.track, mk.timestamp, "key" === mk.type);
          const ck = this.createSampleForTrack(Qk, hk, mk.timestamp, mk.duration, mk.type);
          await this.registerSample(Qk, ck)
        } finally {
          Qk()
        }
      }
      async addEncodedAudioPacket(kk, mk, Gk) {
        const Qk = await this.mutex.acquire();
        try {
          const Qk = this.getAudioTrackData(kk, mk, Gk);
          let ck = mk.data;
          if (Qk.info.requiresAdtsStripping) {
            const kk = jG(Jk.tempFromBytes(ck));
            if (!kk) throw new Error("Expected ADTS frame, didn't get one.");
            const mk = null === kk.crcCheck ? 7 : 9;
            ck = ck.subarray(mk)
          }
          this.validateTimestamp(Qk.track, mk.timestamp, "key" === mk.type);
          let xk = mk.timestamp,
            Hk = mk.duration;
          if (Qk.info.requiresPcmTransformation) {
            const kk = (0, hk.O)(Qk.info.decoderConfig.codec).sampleSize * Qk.info.numberOfChannels;
            if (Hk = ck.byteLength / kk / Qk.info.sampleRate, null !== Qk.info.expectedNextPcmPacketTimestamp) {
              const kk = xk - Qk.info.expectedNextPcmPacketTimestamp;
              if (kk < .01) xk = Qk.info.expectedNextPcmPacketTimestamp;
              else {
                const mk = await this.padWithSilence(Qk, Qk.info.expectedNextPcmPacketTimestamp, kk);
                xk = Qk.info.expectedNextPcmPacketTimestamp + mk
              }
            }
            Qk.info.expectedNextPcmPacketTimestamp = xk + Hk
          }
          const dk = this.createSampleForTrack(Qk, ck, xk, Hk, mk.type);
          await this.registerSample(Qk, dk)
        } finally {
          Qk()
        }
      }
      async padWithSilence(kk, mk, Gk) {
        const Qk = eG(Gk, kk.timescale);
        if (Gk = Qk / kk.timescale, Qk > 0) {
          const {
            sampleSize: ck,
            silentValue: xk
          } = (0, hk.O)(kk.info.decoderConfig.codec), Hk = Qk * kk.info.numberOfChannels, Jk = new Uint8Array(ck * Hk).fill(xk), dk = this.createSampleForTrack(kk, new Uint8Array(Jk.buffer), mk, Gk, "key");
          await this.registerSample(kk, dk)
        }
        return Gk
      }
      async addSubtitleCue(kk, mk, Gk) {
        const Qk = await this.mutex.acquire();
        try {
          const Qk = this.getSubtitleTrackData(kk, Gk);
          this.validateTimestamp(Qk.track, mk.timestamp, !0), "webvtt" === kk.source._codec && (Qk.cueQueue.push(mk), await this.processWebVTTCues(Qk, mk.timestamp))
        } finally {
          Qk()
        }
      }
      async processWebVTTCues(kk, mk) {
        for (; kk.cueQueue.length > 0;) {
          kk.lastCueEndTimestamp ??= Math.min(0, kk.cueQueue[0].timestamp);
          const Gk = new Set([]);
          for (const dk of kk.cueQueue)(0, Hk.L)(dk.timestamp <= mk), (0, Hk.L)(kk.lastCueEndTimestamp <= dk.timestamp + dk.duration), Gk.add(Math.max(dk.timestamp, kk.lastCueEndTimestamp)), Gk.add(dk.timestamp + dk.duration);
          const Qk = [...Gk].sort(((kk, mk) => kk - mk)),
            hk = Qk[0],
            ck = Qk[1] ?? hk;
          if (mk < ck) break;
          if (kk.lastCueEndTimestamp < hk) {
            this.auxWriter.seek(0);
            const mk = Wm();
            this.auxBoxWriter.writeBox(mk);
            const Gk = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Qk = this.createSampleForTrack(kk, Gk, kk.lastCueEndTimestamp, hk - kk.lastCueEndTimestamp, "key");
            await this.registerSample(kk, Qk), kk.lastCueEndTimestamp = hk
          }
          this.auxWriter.seek(0);
          for (let mk = 0; mk < kk.cueQueue.length; mk++) {
            const Gk = kk.cueQueue[mk];
            if (Gk.timestamp >= ck) break;
            gk.g.lastIndex = 0;
            const Qk = gk.g.test(Gk.text),
              xk = Gk.timestamp + Gk.duration;
            let Hk = kk.cueToSourceId.get(Gk);
            if (void 0 === Hk && ck < xk && (Hk = kk.nextSourceId++, kk.cueToSourceId.set(Gk, Hk)), Gk.notes) {
              const kk = zm(Gk.notes);
              this.auxBoxWriter.writeBox(kk)
            }
            const Jk = Vm(Gk.text, Qk ? hk : null, Gk.identifier ?? null, Gk.settings ?? null, Hk ?? null);
            this.auxBoxWriter.writeBox(Jk), xk === ck && kk.cueQueue.splice(mk--, 1)
          }
          const xk = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Jk = this.createSampleForTrack(kk, xk, hk, ck - hk, "key");
          await this.registerSample(kk, Jk), kk.lastCueEndTimestamp = ck
        }
      }
      createSampleForTrack(kk, mk, Gk, Qk, hk) {
        return {
          timestamp: Gk,
          decodeTimestamp: Gk,
          duration: Qk,
          data: mk,
          size: mk.byteLength,
          type: hk,
          timescaleUnitsToNextSample: eG(Qk, kk.timescale)
        }
      }
      processTimestamps(kk, mk) {
        if (0 === kk.timestampProcessingQueue.length) return;
        if ("audio" === kk.type && kk.info.requiresPcmTransformation) {
          (0, Hk.L)(!this.isFragmented), kk.startTimestampOffset ??= kk.timestampProcessingQueue[0].timestamp;
          let mk = 0;
          for (let Gk = 0; Gk < kk.timestampProcessingQueue.length; Gk++) {
            const Qk = kk.timestampProcessingQueue[Gk];
            mk += eG(Qk.duration, kk.timescale)
          }
          if (0 === kk.timeToSampleTable.length) kk.timeToSampleTable.push({
            sampleCount: mk,
            sampleDelta: 1
          });
          else {
            (0, Hk.Zb)(kk.timeToSampleTable).sampleCount += mk
          }
          return void(kk.timestampProcessingQueue.length = 0)
        }
        const Gk = kk.timestampProcessingQueue.map((kk => kk.timestamp)).sort(((kk, mk) => kk - mk));
        this.isFragmented ? kk.startTimestampOffset ??= Math.min(Gk[0], 0) : kk.startTimestampOffset ??= Gk[0];
        for (let Qk = 0; Qk < kk.timestampProcessingQueue.length; Qk++) {
          const mk = kk.timestampProcessingQueue[Qk];
          mk.decodeTimestamp = Gk[Qk];
          const hk = eG(mk.timestamp - mk.decodeTimestamp, kk.timescale),
            ck = eG(mk.duration, kk.timescale);
          if (null !== kk.lastTimescaleUnits) {
            (0, Hk.L)(kk.lastSample);
            const Gk = eG(mk.decodeTimestamp, kk.timescale, !1),
              Qk = Math.round(Gk - kk.lastTimescaleUnits);
            if ((0, Hk.L)(Qk >= 0), kk.lastTimescaleUnits += Qk, kk.lastSample.timescaleUnitsToNextSample = Qk, !this.isFragmented) {
              let mk = (0, Hk.Zb)(kk.timeToSampleTable);
              if ((0, Hk.L)(mk), 1 === mk.sampleCount) {
                mk.sampleDelta = Qk;
                const Gk = kk.timeToSampleTable[kk.timeToSampleTable.length - 2];
                Gk && Gk.sampleDelta === Qk && (Gk.sampleCount++, kk.timeToSampleTable.pop(), mk = Gk)
              } else mk.sampleDelta !== Qk && (mk.sampleCount--, kk.timeToSampleTable.push(mk = {
                sampleCount: 1,
                sampleDelta: Qk
              }));
              mk.sampleDelta === ck ? mk.sampleCount++ : kk.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: ck
              });
              const Gk = (0, Hk.Zb)(kk.compositionTimeOffsetTable);
              (0, Hk.L)(Gk), Gk.sampleCompositionTimeOffset === hk ? Gk.sampleCount++ : kk.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: hk
              })
            }
          } else kk.lastTimescaleUnits = eG(mk.decodeTimestamp, kk.timescale, !1), this.isFragmented || (kk.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: ck
          }), kk.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: hk
          }));
          kk.lastSample = mk
        }
        if (kk.timestampProcessingQueue.length = 0, (0, Hk.L)(kk.lastSample), (0, Hk.L)(null !== kk.lastTimescaleUnits), void 0 !== mk && 0 === kk.lastSample.timescaleUnitsToNextSample) {
          (0, Hk.L)("key" === mk.type);
          const Gk = eG(mk.timestamp, kk.timescale, !1),
            Qk = Math.round(Gk - kk.lastTimescaleUnits);
          kk.lastSample.timescaleUnitsToNextSample = Qk
        }
      }
      async registerSample(kk, mk) {
        "key" === mk.type && this.processTimestamps(kk, mk), kk.timestampProcessingQueue.push(mk), this.isFragmented ? (kk.sampleQueue.push(mk), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(kk, mk) : await this.addSampleToTrack(kk, mk)
      }
      async addSampleToTrack(kk, mk) {
        if (!this.isFragmented && (kk.samples.push(mk), "reserve" === this.fastStart)) {
          const mk = kk.track.metadata.maximumPacketCount;
          if ((0, Hk.L)(void 0 !== mk), kk.samples.length > mk) throw new Error(`Track #${kk.track.id} has already reached the maximum packet count (${mk}). Either add less packets or increase the maximum packet count.`)
        }
        let Gk = !1;
        if (kk.currentChunk) {
          kk.currentChunk.startTimestamp = Math.min(kk.currentChunk.startTimestamp, mk.timestamp);
          const Qk = mk.timestamp - kk.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const hk = this.trackDatas.every((Gk => {
              if (kk === Gk) return "key" === mk.type;
              const Qk = Gk.sampleQueue[0];
              return Qk ? "key" === Qk.type : Gk.closed
            }));
            Qk >= this.minimumFragmentDuration && hk && mk.timestamp > this.maxWrittenTimestamp && (Gk = !0, await this.finalizeFragment())
          } else Gk = Qk >= .5
        } else Gk = !0;
        Gk && (kk.currentChunk && await this.finalizeCurrentChunk(kk), kk.currentChunk = {
          startTimestamp: mk.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Hk.L)(kk.currentChunk), kk.currentChunk.samples.push(mk), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, mk.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, mk.timestamp + mk.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, mk.timestamp))
      }
      async finalizeCurrentChunk(kk) {
        if ((0, Hk.L)(!this.isFragmented), (0, Hk.L)(this.writer), !kk.currentChunk) return;
        kk.finalizedChunks.push(kk.currentChunk), this.finalizedChunks.push(kk.currentChunk);
        let mk = kk.currentChunk.samples.length;
        if ("audio" === kk.type && kk.info.requiresPcmTransformation && (mk = kk.currentChunk.samples.reduce(((mk, Gk) => mk + eG(Gk.duration, kk.timescale)), 0)), 0 !== kk.compactlyCodedChunkTable.length && (0, Hk.Zb)(kk.compactlyCodedChunkTable).samplesPerChunk === mk || kk.compactlyCodedChunkTable.push({
            firstChunk: kk.finalizedChunks.length,
            samplesPerChunk: mk
          }), "in-memory" !== this.fastStart) {
          kk.currentChunk.offset = this.writer.getPos();
          for (const mk of kk.currentChunk.samples)(0, Hk.L)(mk.data), this.writer.write(mk.data), mk.data = null;
          await this.writer.flush()
        } else kk.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Hk.L)(this.isFragmented), kk || this.allTracksAreKnown()) kk: for (;;) {
          let mk = null,
            Gk = 1 / 0;
          for (const hk of this.trackDatas) {
            if (!kk && 0 === hk.sampleQueue.length && !hk.closed) break kk;
            hk.sampleQueue.length > 0 && hk.sampleQueue[0].timestamp < Gk && (mk = hk, Gk = hk.sampleQueue[0].timestamp)
          }
          if (!mk) break;
          const Qk = mk.sampleQueue.shift();
          await this.addSampleToTrack(mk, Qk)
        }
      }
      async finalizeFragment() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Hk.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const kk = this.initBoxWriter ?? this.boxWriter;
          (0, Hk.L)(kk), this.formatOptions.onMoov && kk.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const mk = Nk(this);
          if (kk.writeBox(mk), this.formatOptions.onMoov) {
            const {
              data: mk,
              start: Gk
            } = kk.writer.stopTrackingWrites();
            this.formatOptions.onMoov(mk, Gk)
          }
          if (this.isCmaf) {
            (0, Hk.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new pk(this.writer);
            const kk = this.boxWriter.measureBox(bk()),
              mk = this.boxWriter.measureBox(tk(this, 0));
            this.segmentHeaderSize = kk + mk, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Hk.L)(this.writer), (0, Hk.L)(this.boxWriter);
        const mk = this.trackDatas.filter((kk => kk.currentChunk));
        if (0 === mk.length) return void(kk && await this.writer.flush());
        const Gk = this.nextFragmentNumber++,
          Qk = wm(Gk, mk),
          hk = this.writer.getPos(),
          ck = hk + this.boxWriter.measureBox(Qk);
        let xk = ck + 8,
          Jk = 1 / 0;
        for (let nk = 0; nk < mk.length; nk++) {
          const kk = mk[nk];
          (0, Hk.L)(kk.currentChunk), (0, Hk.L)(null !== kk.startTimestampOffset), kk.currentChunk.offset = xk, kk.currentChunk.moofOffset = hk, kk.currentChunk.trafIndex = nk, kk.currentChunk.startTimestamp -= kk.startTimestampOffset;
          for (const mk of kk.currentChunk.samples) xk += mk.size, mk.timestamp -= kk.startTimestampOffset, mk.decodeTimestamp -= kk.startTimestampOffset;
          Jk = Math.min(Jk, kk.currentChunk.startTimestamp)
        }
        const dk = xk - ck,
          Zk = dk >= 2 ** 32;
        if (Zk)
          for (const Hk of mk) Hk.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const jk = wm(Gk, mk);
        if (this.boxWriter.writeBox(jk), this.formatOptions.onMoof) {
          const {
            data: kk,
            start: mk
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(kk, mk, Jk)
        }(0, Hk.L)(this.writer.getPos() === ck), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const Mk = Bk(Zk);
        Mk.size = dk, this.boxWriter.writeBox(Mk), this.writer.seek(ck + (Zk ? 16 : 8));
        for (const Hk of mk)
          for (const kk of Hk.currentChunk.samples) this.writer.write(kk.data), kk.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: kk,
            start: mk
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(kk, mk)
        }
        for (const Hk of mk) Hk.finalizedChunks.push(Hk.currentChunk), this.finalizedChunks.push(Hk.currentChunk), Hk.currentChunk = null;
        kk && await this.writer.flush()
      }
      async registerSampleFastStartReserve(kk, mk) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(kk, mk)) : kk.sampleQueue.push(mk)
      }
      async createFastStartReserveMdat() {
        (0, Hk.L)(this.writer), (0, Hk.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const kk = Nk(this),
          mk = this.boxWriter.measureBox(kk) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Hk.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + mk), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Bk(!0), this.boxWriter.writeBox(this.mdat);
        for (const Gk of this.trackDatas) {
          for (const kk of Gk.sampleQueue) await this.addSampleToTrack(Gk, kk);
          Gk.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Hk.L)("reserve" === this.fastStart);
        let kk = 0;
        for (const mk of this.trackDatas) {
          const Gk = mk.track.metadata.maximumPacketCount;
          (0, Hk.L)(void 0 !== Gk), kk += 8 * Math.ceil(2 / 3 * Gk), kk += 4 * Gk, kk += 8 * Math.ceil(2 / 3 * Gk), kk += 12 * Math.ceil(2 / 3 * Gk), kk += 4 * Gk, kk += 8 * Gk
        }
        return kk
      }
      async onTrackClose(kk) {
        const mk = await this.mutex.acquire(),
          Gk = this.trackDatas.find((mk => mk.track === kk));
        Gk && (Gk.closed = !0, "subtitle" === Gk.type && "webvtt" === kk.source._codec && await this.processWebVTTCues(Gk, 1 / 0), this.processTimestamps(Gk)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), mk()
      }
      ensureOneEnabledTrack() {
        for (const kk of ["video", "audio", "subtitle"]) {
          const mk = this.trackDatas.filter((mk => mk.type === kk));
          if (0 === mk.length) continue;
          if (!mk.some((kk => !1 !== kk.track.metadata.disposition?.default))) {
            const kk = mk[0];
            kk.track.metadata.disposition = {
              ...kk.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Hk.L)(this.isFragmented);
        const kk = await this.mutex.acquire();
        try {
          for (const kk of this.trackDatas) "subtitle" === kk.type && "webvtt" === kk.track.source._codec && await this.processWebVTTCues(kk, 1 / 0), this.processTimestamps(kk);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          kk()
        }
      }
      async finalize() {
        const kk = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Gk of this.trackDatas) Gk.closed = !0, "subtitle" === Gk.type && "webvtt" === Gk.track.source._codec && await this.processWebVTTCues(Gk, 1 / 0), this.processTimestamps(Gk);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Gk of this.trackDatas) {
            await this.finalizeCurrentChunk(Gk);
            const kk = XG(Gk);
            if (kk > 0) {
              let mk = 0;
              for (const kk of Gk.samples) mk += kk.size;
              Gk.avgBitrate = Math.round(8 * mk / kk)
            } else Gk.avgBitrate = 0;
            let mk = 0,
              Qk = 0,
              hk = 0;
            for (let ck = 0; ck < Gk.samples.length; ck++) {
              const kk = Gk.samples[ck];
              for (Qk += kk.size; kk.decodeTimestamp - Gk.samples[mk].decodeTimestamp >= 1;) Qk -= Gk.samples[mk].size, mk++;
              hk = Math.max(hk, Qk)
            }
            if (Gk.maxBitrate = 8 * hk, null !== Gk.startTimestampOffset)
              for (let ck = 0; ck < Gk.samples.length; ck++) {
                const kk = Gk.samples[ck];
                kk.timestamp -= Gk.startTimestampOffset, kk.decodeTimestamp -= Gk.startTimestampOffset
              }
          }
        if ((0, Hk.L)(this.writer), (0, Hk.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let kk;
          this.mdat = Bk(!1);
          for (let Gk = 0; Gk < 2; Gk++) {
            const mk = Nk(this),
              Gk = this.boxWriter.measureBox(mk);
            kk = this.boxWriter.measureBox(this.mdat);
            let Qk = this.writer.getPos() + Gk + kk;
            for (const hk of this.finalizedChunks) {
              hk.offset = Qk;
              for (const {
                  data: mk
                }
                of hk.samples)(0, Hk.L)(mk), Qk += mk.byteLength, kk += mk.byteLength
            }
            if (Qk < 2 ** 32) break;
            kk >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const mk = Nk(this);
          if (this.boxWriter.writeBox(mk), this.formatOptions.onMoov) {
            const {
              data: kk,
              start: mk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(kk, mk)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = kk, this.boxWriter.writeBox(this.mdat);
          for (const Gk of this.finalizedChunks)
            for (const kk of Gk.samples)(0, Hk.L)(kk.data), this.writer.write(kk.data), kk.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: kk,
              start: mk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(kk, mk)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const kk = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(bk()), this.boxWriter.writeBox(tk(this, kk))
          } else {
            const kk = this.writer.getPos(),
              Gk = (mk = this.trackDatas, Ok("mfra", void 0, [...mk.map(Bm), Nm()]));
            this.boxWriter.writeBox(Gk);
            const Qk = this.writer.getPos() - kk;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Qk)
          }
        else {
          (0, Hk.L)(this.mdat);
          const kk = this.boxWriter.offsets.get(this.mdat);
          (0, Hk.L)(void 0 !== kk);
          const mk = this.writer.getPos() - kk;
          if (this.mdat.size = mk, this.mdat.largeSize = mk >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: kk,
              start: mk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(kk, mk)
          }
          const Gk = Nk(this);
          if ("reserve" === this.fastStart) {
            (0, Hk.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Gk);
            const kk = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: kk
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Gk);
          if (this.formatOptions.onMoov) {
            const {
              data: kk,
              start: mk
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(kk, mk)
          }
        }
        var mk;
        kk()
      }
    }
    class gG {
      constructor(kk) {
        this.value = kk
      }
    }
    class lG {
      constructor(kk) {
        this.value = kk
      }
    }
    class pG {
      constructor(kk) {
        this.value = kk
      }
    }
    class qG {
      constructor(kk) {
        this.value = kk
      }
    }
    var CG;
    ! function(kk) {
      kk[kk.EBML = 440786851] = "EBML", kk[kk.EBMLVersion = 17030] = "EBMLVersion", kk[kk.EBMLReadVersion = 17143] = "EBMLReadVersion", kk[kk.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", kk[kk.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", kk[kk.DocType = 17026] = "DocType", kk[kk.DocTypeVersion = 17031] = "DocTypeVersion", kk[kk.DocTypeReadVersion = 17029] = "DocTypeReadVersion", kk[kk.Void = 236] = "Void", kk[kk.Segment = 408125543] = "Segment", kk[kk.SeekHead = 290298740] = "SeekHead", kk[kk.Seek = 19899] = "Seek", kk[kk.SeekID = 21419] = "SeekID", kk[kk.SeekPosition = 21420] = "SeekPosition", kk[kk.Duration = 17545] = "Duration", kk[kk.Info = 357149030] = "Info", kk[kk.TimestampScale = 2807729] = "TimestampScale", kk[kk.MuxingApp = 19840] = "MuxingApp", kk[kk.WritingApp = 22337] = "WritingApp", kk[kk.Tracks = 374648427] = "Tracks", kk[kk.TrackEntry = 174] = "TrackEntry", kk[kk.TrackNumber = 215] = "TrackNumber", kk[kk.TrackUID = 29637] = "TrackUID", kk[kk.TrackType = 131] = "TrackType", kk[kk.FlagEnabled = 185] = "FlagEnabled", kk[kk.FlagDefault = 136] = "FlagDefault", kk[kk.FlagForced = 21930] = "FlagForced", kk[kk.FlagOriginal = 21934] = "FlagOriginal", kk[kk.FlagHearingImpaired = 21931] = "FlagHearingImpaired", kk[kk.FlagVisualImpaired = 21932] = "FlagVisualImpaired", kk[kk.FlagCommentary = 21935] = "FlagCommentary", kk[kk.FlagLacing = 156] = "FlagLacing", kk[kk.Name = 21358] = "Name", kk[kk.Language = 2274716] = "Language", kk[kk.LanguageBCP47 = 2274717] = "LanguageBCP47", kk[kk.CodecID = 134] = "CodecID", kk[kk.CodecPrivate = 25506] = "CodecPrivate", kk[kk.CodecDelay = 22186] = "CodecDelay", kk[kk.SeekPreRoll = 22203] = "SeekPreRoll", kk[kk.DefaultDuration = 2352003] = "DefaultDuration", kk[kk.Video = 224] = "Video", kk[kk.PixelWidth = 176] = "PixelWidth", kk[kk.PixelHeight = 186] = "PixelHeight", kk[kk.DisplayWidth = 21680] = "DisplayWidth", kk[kk.DisplayHeight = 21690] = "DisplayHeight", kk[kk.DisplayUnit = 21682] = "DisplayUnit", kk[kk.AlphaMode = 21440] = "AlphaMode", kk[kk.Audio = 225] = "Audio", kk[kk.SamplingFrequency = 181] = "SamplingFrequency", kk[kk.Channels = 159] = "Channels", kk[kk.BitDepth = 25188] = "BitDepth", kk[kk.SimpleBlock = 163] = "SimpleBlock", kk[kk.BlockGroup = 160] = "BlockGroup", kk[kk.Block = 161] = "Block", kk[kk.BlockAdditions = 30113] = "BlockAdditions", kk[kk.BlockMore = 166] = "BlockMore", kk[kk.BlockAdditional = 165] = "BlockAdditional", kk[kk.BlockAddID = 238] = "BlockAddID", kk[kk.BlockDuration = 155] = "BlockDuration", kk[kk.ReferenceBlock = 251] = "ReferenceBlock", kk[kk.Cluster = 524531317] = "Cluster", kk[kk.Timestamp = 231] = "Timestamp", kk[kk.Cues = 475249515] = "Cues", kk[kk.CuePoint = 187] = "CuePoint", kk[kk.CueTime = 179] = "CueTime", kk[kk.CueTrackPositions = 183] = "CueTrackPositions", kk[kk.CueTrack = 247] = "CueTrack", kk[kk.CueClusterPosition = 241] = "CueClusterPosition", kk[kk.Colour = 21936] = "Colour", kk[kk.MatrixCoefficients = 21937] = "MatrixCoefficients", kk[kk.TransferCharacteristics = 21946] = "TransferCharacteristics", kk[kk.Primaries = 21947] = "Primaries", kk[kk.Range = 21945] = "Range", kk[kk.Projection = 30320] = "Projection", kk[kk.ProjectionType = 30321] = "ProjectionType", kk[kk.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", kk[kk.ProjectionPosePitch = 30324] = "ProjectionPosePitch", kk[kk.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", kk[kk.Attachments = 423732329] = "Attachments", kk[kk.AttachedFile = 24999] = "AttachedFile", kk[kk.FileDescription = 18046] = "FileDescription", kk[kk.FileName = 18030] = "FileName", kk[kk.FileMediaType = 18016] = "FileMediaType", kk[kk.FileData = 18012] = "FileData", kk[kk.FileUID = 18094] = "FileUID", kk[kk.Chapters = 272869232] = "Chapters", kk[kk.Tags = 307544935] = "Tags", kk[kk.Tag = 29555] = "Tag", kk[kk.Targets = 25536] = "Targets", kk[kk.TargetTypeValue = 26826] = "TargetTypeValue", kk[kk.TargetType = 25546] = "TargetType", kk[kk.TagTrackUID = 25541] = "TagTrackUID", kk[kk.TagEditionUID = 25545] = "TagEditionUID", kk[kk.TagChapterUID = 25540] = "TagChapterUID", kk[kk.TagAttachmentUID = 25542] = "TagAttachmentUID", kk[kk.SimpleTag = 26568] = "SimpleTag", kk[kk.TagName = 17827] = "TagName", kk[kk.TagLanguage = 17530] = "TagLanguage", kk[kk.TagString = 17543] = "TagString", kk[kk.TagBinary = 17541] = "TagBinary", kk[kk.ContentEncodings = 28032] = "ContentEncodings", kk[kk.ContentEncoding = 25152] = "ContentEncoding", kk[kk.ContentEncodingOrder = 20529] = "ContentEncodingOrder", kk[kk.ContentEncodingScope = 20530] = "ContentEncodingScope", kk[kk.ContentCompression = 20532] = "ContentCompression", kk[kk.ContentCompAlgo = 16980] = "ContentCompAlgo", kk[kk.ContentCompSettings = 16981] = "ContentCompSettings", kk[kk.ContentEncryption = 20533] = "ContentEncryption"
    }(CG || (CG = {}));
    CG.EBML, CG.Segment, CG.SeekHead, CG.Info, CG.Cluster, CG.Tracks, CG.Cues, CG.Attachments, CG.Chapters, CG.Tags;
    const oG = kk => kk < 256 ? 1 : kk < 65536 ? 2 : kk < 1 << 24 ? 3 : kk < 2 ** 32 ? 4 : kk < 2 ** 40 ? 5 : 6,
      RG = kk => kk < 256n ? 1 : kk < 65536n ? 2 : kk < 1n << 24n ? 3 : kk < 1n << 32n ? 4 : kk < 1n << 40n ? 5 : kk < 1n << 48n ? 6 : kk < 1n << 56n ? 7 : 8,
      PG = kk => kk >= -64 && kk < 64 ? 1 : kk >= -8192 && kk < 8192 ? 2 : kk >= -1048576 && kk < 1 << 20 ? 3 : kk >= -(1 << 27) && kk < 1 << 27 ? 4 : kk >= -(2 ** 34) && kk < 2 ** 34 ? 5 : 6;
    class LG {
      constructor(kk) {
        this.writer = kk, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(kk) {
        this.helperView.setUint8(0, kk), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(kk) {
        this.helperView.setFloat32(0, kk, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(kk) {
        this.helperView.setFloat64(0, kk, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oG(kk),
          Gk = 0;
        switch (mk) {
          case 6:
            this.helperView.setUint8(Gk++, kk / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Gk++, kk / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Gk++, kk >> 24);
          case 3:
            this.helperView.setUint8(Gk++, kk >> 16);
          case 2:
            this.helperView.setUint8(Gk++, kk >> 8);
          case 1:
            this.helperView.setUint8(Gk++, kk);
            break;
          default:
            throw new Error("Bad unsigned int size " + mk)
        }
        this.writer.write(this.helper.subarray(0, Gk))
      }
      writeUnsignedBigInt(kk) {
        let mk = 0;
        for (let Gk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RG(kk)) - 1; Gk >= 0; Gk--) this.helperView.setUint8(mk++, Number(kk >> BigInt(8 * Gk) & 0xffn));
        this.writer.write(this.helper.subarray(0, mk))
      }
      writeSignedInt(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PG(kk);
        kk < 0 && (kk += 2 ** (8 * mk)), this.writeUnsignedInt(kk, mk)
      }
      writeVarInt(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (kk => {
            if (kk < 127) return 1;
            if (kk < 16383) return 2;
            if (kk < 2097151) return 3;
            if (kk < 268435455) return 4;
            if (kk < 2 ** 35 - 1) return 5;
            if (kk < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + kk)
          })(kk),
          Gk = 0;
        switch (mk) {
          case 1:
            this.helperView.setUint8(Gk++, 128 | kk);
            break;
          case 2:
            this.helperView.setUint8(Gk++, 64 | kk >> 8), this.helperView.setUint8(Gk++, kk);
            break;
          case 3:
            this.helperView.setUint8(Gk++, 32 | kk >> 16), this.helperView.setUint8(Gk++, kk >> 8), this.helperView.setUint8(Gk++, kk);
            break;
          case 4:
            this.helperView.setUint8(Gk++, 16 | kk >> 24), this.helperView.setUint8(Gk++, kk >> 16), this.helperView.setUint8(Gk++, kk >> 8), this.helperView.setUint8(Gk++, kk);
            break;
          case 5:
            this.helperView.setUint8(Gk++, 8 | kk / 2 ** 32 & 7), this.helperView.setUint8(Gk++, kk >> 24), this.helperView.setUint8(Gk++, kk >> 16), this.helperView.setUint8(Gk++, kk >> 8), this.helperView.setUint8(Gk++, kk);
            break;
          case 6:
            this.helperView.setUint8(Gk++, 4 | kk / 2 ** 40 & 3), this.helperView.setUint8(Gk++, kk / 2 ** 32 | 0), this.helperView.setUint8(Gk++, kk >> 24), this.helperView.setUint8(Gk++, kk >> 16), this.helperView.setUint8(Gk++, kk >> 8), this.helperView.setUint8(Gk++, kk);
            break;
          default:
            throw new Error("Bad EBML varint size " + mk)
        }
        this.writer.write(this.helper.subarray(0, Gk))
      }
      writeAsciiString(kk) {
        this.writer.write(new Uint8Array(kk.split("").map((kk => kk.charCodeAt(0)))))
      }
      writeEBML(kk) {
        if (null !== kk)
          if (kk instanceof Uint8Array) this.writer.write(kk);
          else if (Array.isArray(kk))
          for (const mk of kk) this.writeEBML(mk);
        else if (this.offsets.set(kk, this.writer.getPos()), this.writeUnsignedInt(kk.id), Array.isArray(kk.data)) {
          const mk = this.writer.getPos(),
            Gk = -1 === kk.size ? 1 : kk.size ?? 4; - 1 === kk.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Gk);
          const Qk = this.writer.getPos();
          if (this.dataOffsets.set(kk, Qk), this.writeEBML(kk.data), -1 !== kk.size) {
            const kk = this.writer.getPos() - Qk,
              hk = this.writer.getPos();
            this.writer.seek(mk), this.writeVarInt(kk, Gk), this.writer.seek(hk)
          }
        } else if ("number" === typeof kk.data) {
          const mk = kk.size ?? oG(kk.data);
          this.writeVarInt(mk), this.writeUnsignedInt(kk.data, mk)
        } else if ("bigint" === typeof kk.data) {
          const mk = kk.size ?? RG(kk.data);
          this.writeVarInt(mk), this.writeUnsignedBigInt(kk.data, mk)
        } else if ("string" === typeof kk.data) this.writeVarInt(kk.data.length), this.writeAsciiString(kk.data);
        else if (kk.data instanceof Uint8Array) this.writeVarInt(kk.data.byteLength, kk.size), this.writer.write(kk.data);
        else if (kk.data instanceof gG) this.writeVarInt(4), this.writeFloat32(kk.data.value);
        else if (kk.data instanceof lG) this.writeVarInt(8), this.writeFloat64(kk.data.value);
        else if (kk.data instanceof pG) {
          const mk = kk.size ?? PG(kk.data.value);
          this.writeVarInt(mk), this.writeSignedInt(kk.data.value, mk)
        } else if (kk.data instanceof qG) {
          const mk = Hk.ad.encode(kk.data.value);
          this.writeVarInt(mk.length), this.writer.write(mk)
        } else(0, Hk.K)(kk.data)
      }
    }
    const iG = {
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
    const IG = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class TG extends ek {
      constructor(kk, mk) {
        super(kk), this.trackDatas = [], this.allTracksKnown = (0, Hk.pc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = mk
      }
      async start() {
        const kk = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new LG(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const mk of this.output.tracks) mk.isVideoTrack() && mk.metadata.decoderConfig ? this.getVideoTrackData(mk, mk.metadata.primingPacket ?? null, {
          decoderConfig: mk.metadata.decoderConfig
        }) : mk.isAudioTrack() && mk.metadata.decoderConfig && this.getAudioTrackData(mk, mk.metadata.primingPacket ?? null, {
          decoderConfig: mk.metadata.decoderConfig
        });
        kk()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const kk = {
          id: CG.EBML,
          data: [{
            id: CG.EBMLVersion,
            data: 1
          }, {
            id: CG.EBMLReadVersion,
            data: 1
          }, {
            id: CG.EBMLMaxIDLength,
            data: 4
          }, {
            id: CG.EBMLMaxSizeLength,
            data: 8
          }, {
            id: CG.DocType,
            data: this.format instanceof tG ? "webm" : "matroska"
          }, {
            id: CG.DocTypeVersion,
            data: 4
          }, {
            id: CG.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(kk), this.format._options.onEbmlHeader) {
          const {
            data: kk,
            start: mk
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(kk, mk)
        }
      }
      maybeCreateSeekHead(kk) {
        if (this.format._options.appendOnly) return;
        const mk = new Uint8Array([28, 83, 187, 107]),
          Gk = new Uint8Array([21, 73, 169, 102]),
          Qk = new Uint8Array([22, 84, 174, 107]),
          hk = new Uint8Array([25, 65, 164, 105]),
          ck = new Uint8Array([18, 84, 195, 103]),
          xk = {
            id: CG.SeekHead,
            data: [{
              id: CG.Seek,
              data: [{
                id: CG.SeekID,
                data: Gk
              }, {
                id: CG.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: CG.Seek,
              data: [{
                id: CG.SeekID,
                data: Qk
              }, {
                id: CG.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: CG.Seek,
              data: [{
                id: CG.SeekID,
                data: hk
              }, {
                id: CG.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: CG.Seek,
              data: [{
                id: CG.SeekID,
                data: ck
              }, {
                id: CG.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: CG.Seek,
              data: [{
                id: CG.SeekID,
                data: mk
              }, {
                id: CG.SeekPosition,
                size: 5,
                data: kk ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = xk
      }
      createSegmentInfo() {
        const kk = {
          id: CG.Duration,
          data: new lG(0)
        };
        this.segmentDuration = kk;
        const mk = {
          id: CG.Info,
          data: [{
            id: CG.TimestampScale,
            data: 1e6
          }, {
            id: CG.MuxingApp,
            data: lk.c
          }, {
            id: CG.WritingApp,
            data: lk.c
          }, this.format._options.appendOnly ? null : kk]
        };
        this.segmentInfo = mk
      }
      createTracks() {
        const kk = {
          id: CG.Tracks,
          data: []
        };
        this.tracksElement = kk;
        for (const mk of this.trackDatas) {
          let Gk = iG[mk.track.source._codec];
          (0, Hk.L)(Gk), "audio" === mk.type && "dts" === mk.track.source._codec && ("dtse" === mk.info.decoderConfig.codec ? Gk = "A_DTS/EXPRESS" : "dtsl" === mk.info.decoderConfig.codec && (Gk = "A_DTS/LOSSLESS"));
          let Qk = 0;
          if ("audio" === mk.type && "opus" === mk.track.source._codec) {
            Qk = 8e7;
            const kk = mk.info.decoderConfig.description;
            if (kk) {
              const mk = (0, Hk.kd)(kk),
                Gk = (0, Xk.yb)(mk);
              Qk = Math.round(Gk.preSkip / hk.l * 1e9)
            }
          }
          kk.data.push({
            id: CG.TrackEntry,
            data: [{
              id: CG.TrackNumber,
              data: mk.track.id
            }, {
              id: CG.TrackUID,
              data: mk.track.id
            }, {
              id: CG.TrackType,
              data: IG[mk.type]
            }, !1 === mk.track.metadata.disposition?.default ? {
              id: CG.FlagDefault,
              data: 0
            } : null, mk.track.metadata.disposition?.forced ? {
              id: CG.FlagForced,
              data: 1
            } : null, mk.track.metadata.disposition?.hearingImpaired ? {
              id: CG.FlagHearingImpaired,
              data: 1
            } : null, mk.track.metadata.disposition?.visuallyImpaired ? {
              id: CG.FlagVisualImpaired,
              data: 1
            } : null, mk.track.metadata.disposition?.original ? {
              id: CG.FlagOriginal,
              data: 1
            } : null, mk.track.metadata.disposition?.commentary ? {
              id: CG.FlagCommentary,
              data: 1
            } : null, {
              id: CG.FlagLacing,
              data: 0
            }, {
              id: CG.Language,
              data: mk.track.metadata.languageCode ?? Hk.D
            }, {
              id: CG.CodecID,
              data: Gk
            }, mk.codecPrivate ? {
              id: CG.CodecPrivate,
              data: (0, Hk.kd)(mk.codecPrivate)
            } : null, Qk > 0 ? {
              id: CG.SeekPreRoll,
              data: Qk
            } : null, void 0 !== mk.track.metadata.name ? {
              id: CG.Name,
              data: new qG(mk.track.metadata.name)
            } : null, "video" === mk.type ? this.videoSpecificTrackInfo(mk) : null, "audio" === mk.type ? this.audioSpecificTrackInfo(mk) : null, "subtitle" === mk.type ? this.subtitleSpecificTrackInfo(mk) : null]
          })
        }
      }
      videoSpecificTrackInfo(kk) {
        const {
          frameRate: mk,
          transformationMatrix: Gk
        } = kk.track.metadata, Qk = [mk ? {
          id: CG.DefaultDuration,
          data: 1e9 / mk
        } : null];
        let hk, ck, xk;
        if (Gk) {
          hk = (0, Hk.ob)(Gk);
          const kk = (0, Hk.gc)((0, Hk.zc)(-hk), Gk);
          ck = Math.sign(kk[0]), xk = Math.sign(kk[4]), -1 === xk && (xk = 1, ck = -ck, hk = (0, Hk.ic)(hk + 180))
        } else hk = kk.track.metadata.rotation ?? 0, ck = kk.track.metadata.flip ? -1 : 1, xk = 1;
        const Jk = hk ? (0, Hk.ic)(-1 === ck ? hk : -hk) : 0,
          dk = Math.round(Math.acos(ck) * Hk.s),
          Zk = Math.round(Math.acos(xk) * Hk.s),
          jk = !!kk.info.aspectRatio && kk.info.aspectRatio.num * kk.info.height !== kk.info.aspectRatio.den * kk.info.width,
          Mk = kk.info.decoderConfig.colorSpace,
          nk = {
            id: CG.Video,
            data: [{
              id: CG.PixelWidth,
              data: kk.info.width
            }, {
              id: CG.PixelHeight,
              data: kk.info.height
            }, jk ? {
              id: CG.DisplayWidth,
              data: kk.info.aspectRatio.num
            } : null, jk ? {
              id: CG.DisplayHeight,
              data: kk.info.aspectRatio.den
            } : null, jk ? {
              id: CG.DisplayUnit,
              data: 3
            } : null, kk.info.alphaMode ? {
              id: CG.AlphaMode,
              data: 1
            } : null, (0, Hk.gb)(Mk) ? null : {
              id: CG.Colour,
              data: [{
                id: CG.MatrixCoefficients,
                data: null != Mk?.matrix ? Hk.q[Mk.matrix] : 2
              }, {
                id: CG.TransferCharacteristics,
                data: null != Mk?.transfer ? Hk.x[Mk.transfer] : 2
              }, {
                id: CG.Primaries,
                data: null != Mk?.primaries ? Hk.g[Mk.primaries] : 2
              }, {
                id: CG.Range,
                data: null != Mk?.fullRange ? Mk.fullRange ? 2 : 1 : 0
              }]
            }, Jk || dk || Zk ? {
              id: CG.Projection,
              data: [{
                id: CG.ProjectionType,
                data: 0
              }, dk ? {
                id: CG.ProjectionPoseYaw,
                data: new gG(dk)
              } : null, Zk ? {
                id: CG.ProjectionPosePitch,
                data: new gG(Zk)
              } : null, Jk ? {
                id: CG.ProjectionPoseRoll,
                data: new gG((Jk + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Qk.push(nk), Qk
      }
      audioSpecificTrackInfo(kk) {
        const mk = hk.m.includes(kk.track.source._codec) ? (0, hk.O)(kk.track.source._codec) : null;
        return [{
          id: CG.Audio,
          data: [{
            id: CG.SamplingFrequency,
            data: new gG(kk.info.sampleRate)
          }, {
            id: CG.Channels,
            data: kk.info.numberOfChannels
          }, mk ? {
            id: CG.BitDepth,
            data: 8 * mk.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(kk) {
        return []
      }
      maybeCreateTags() {
        const kk = [],
          mk = (mk, Gk) => {
            kk.push({
              id: CG.SimpleTag,
              data: [{
                id: CG.TagName,
                data: new qG(mk)
              }, "string" === typeof Gk ? {
                id: CG.TagString,
                data: new qG(Gk)
              } : {
                id: CG.TagBinary,
                data: Gk
              }]
            })
          },
          Gk = this.output._metadataTags,
          Qk = new Set;
        for (const {
            key: hk,
            value: ck
          }
          of(0, Hk.Vb)(Gk)) switch (hk) {
          case "title":
            mk("TITLE", ck), Qk.add("TITLE");
            break;
          case "description":
            mk("DESCRIPTION", ck), Qk.add("DESCRIPTION");
            break;
          case "artist":
            mk("ARTIST", ck), Qk.add("ARTIST");
            break;
          case "album":
            mk("ALBUM", ck), Qk.add("ALBUM");
            break;
          case "albumArtist":
            mk("ALBUM_ARTIST", ck), Qk.add("ALBUM_ARTIST");
            break;
          case "genre":
            mk("GENRE", ck), Qk.add("GENRE");
            break;
          case "beatsPerMinute":
            mk("BPM", ck.toString()), Qk.add("BPM");
            break;
          case "comment":
            mk("COMMENT", ck), Qk.add("COMMENT");
            break;
          case "lyrics":
            mk("LYRICS", ck), Qk.add("LYRICS");
            break;
          case "date":
            mk("DATE", ck.toISOString().slice(0, 10)), Qk.add("DATE");
            break;
          case "trackNumber":
            mk("PART_NUMBER", void 0 !== Gk.tracksTotal ? `${ck}/${Gk.tracksTotal}` : ck.toString()), Qk.add("PART_NUMBER");
            break;
          case "discNumber":
            mk("DISC", void 0 !== Gk.discsTotal ? `${ck}/${Gk.discsTotal}` : ck.toString()), Qk.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Hk.K)(hk)
        }
        if (Gk.raw)
          for (const hk in Gk.raw) {
            const kk = Gk.raw[hk];
            null == kk || Qk.has(hk) || ("string" === typeof kk || kk instanceof Uint8Array) && mk(hk, kk)
          }
        0 !== kk.length && (this.tagsElement = {
          id: CG.Tags,
          data: [{
            id: CG.Tag,
            data: [{
              id: CG.Targets,
              data: [{
                id: CG.TargetTypeValue,
                data: 50
              }, {
                id: CG.TargetType,
                data: "MOVIE"
              }]
            }, ...kk]
          }]
        })
      }
      maybeCreateAttachments() {
        const kk = this.output._metadataTags,
          mk = [],
          Gk = new Set,
          Qk = kk.images ?? [];
        for (const hk of Qk) {
          let kk, Qk = hk.name;
          if (void 0 === Qk) {
            Qk = ("coverFront" === hk.kind ? "cover" : "coverBack" === hk.kind ? "back" : "image") + ((0, Hk.wb)(hk.mimeType) ?? "")
          }
          for (;;) {
            kk = 0n;
            for (let mk = 0; mk < 8; mk++) kk <<= 8n, kk |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== kk && !Gk.has(kk)) break
          }
          Gk.add(kk), mk.push({
            id: CG.AttachedFile,
            data: [void 0 !== hk.description ? {
              id: CG.FileDescription,
              data: new qG(hk.description)
            } : null, {
              id: CG.FileName,
              data: new qG(Qk)
            }, {
              id: CG.FileMediaType,
              data: hk.mimeType
            }, {
              id: CG.FileData,
              data: hk.data
            }, {
              id: CG.FileUID,
              data: kk
            }]
          })
        }
        for (const [hk, ck] of Object.entries(kk.raw ?? {})) {
          if (!(ck instanceof nk.d)) continue;
          /^\d+$/.test(hk) && (Qk.find((kk => kk.mimeType === ck.mimeType && (0, Hk.nd)(kk.data, ck.data))) || mk.push({
            id: CG.AttachedFile,
            data: [void 0 !== ck.description ? {
              id: CG.FileDescription,
              data: new qG(ck.description)
            } : null, {
              id: CG.FileName,
              data: new qG(ck.name ?? "")
            }, {
              id: CG.FileMediaType,
              data: ck.mimeType ?? ""
            }, {
              id: CG.FileData,
              data: ck.data
            }, {
              id: CG.FileUID,
              data: BigInt(hk)
            }]
          }))
        }
        0 !== mk.length && (this.attachmentsElement = {
          id: CG.Attachments,
          data: mk
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const kk = {
          id: CG.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = kk, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(kk), this.format._options.onSegmentHeader) {
          const {
            data: kk,
            start: mk
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(kk, mk)
        }
      }
      createCues() {
        this.cues = {
          id: CG.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Hk.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const kk of this.output.tracks)
          if (!kk.source._closed && !this.trackDatas.some((mk => mk.track === kk))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const kk = this.trackDatas.map((kk => {
          if ("video" === kk.type) return kk.info.decoderConfig.codec;
          if ("audio" === kk.type) return kk.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [kk.track.source._codec]
        }));
        return (kk => {
          let mk = (kk.hasVideo ? "video/" : kk.hasAudio ? "audio/" : "application/") + (kk.isWebM ? "webm" : "x-matroska");
          kk.codecStrings.length > 0 && (mk += `; codecs="${[...new Set(kk.codecStrings.filter(Boolean))].join(", ")}"`);
          return mk
        })({
          isWebM: this.format instanceof tG,
          hasVideo: this.trackDatas.some((kk => "video" === kk.type)),
          hasAudio: this.trackDatas.some((kk => "audio" === kk.type)),
          codecStrings: kk
        })
      }
      getVideoTrackData(kk, mk, Gk) {
        const Qk = this.trackDatas.find((mk => mk.track === kk));
        if (Qk) return Qk;
        (0, hk.U)(Gk, kk.source._codec), (0, Hk.L)(Gk), (0, Hk.L)(Gk.decoderConfig), (0, Hk.L)(void 0 !== Gk.decoderConfig.codedWidth), (0, Hk.L)(void 0 !== Gk.decoderConfig.codedHeight);
        const ck = Gk.decoderConfig.displayAspectWidth,
          xk = Gk.decoderConfig.displayAspectHeight,
          Jk = void 0 === ck || void 0 === xk ? null : (0, Hk.Wc)({
            num: ck,
            den: xk
          }),
          dk = {
            track: kk,
            type: "video",
            info: {
              width: Gk.decoderConfig.codedWidth,
              height: Gk.decoderConfig.codedHeight,
              aspectRatio: Jk,
              decoderConfig: Gk.decoderConfig,
              alphaMode: kk.metadata.canBeTransparent || (mk ? !!mk.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Gk.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === kk.source._codec ? dk.codecPrivate = new Uint8Array((0, hk.F)(dk.info.decoderConfig.codec)) : "av1" === kk.source._codec ? dk.codecPrivate = new Uint8Array((0, hk.C)(dk.info.decoderConfig.codec)) : "prores" === kk.source._codec && (dk.codecPrivate = Hk.ad.encode(Gk.decoderConfig.codec)), this.trackDatas.push(dk), this.trackDatas.sort(((kk, mk) => kk.track.id - mk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dk
      }
      getAudioTrackData(kk, mk, Gk) {
        const ck = this.trackDatas.find((mk => mk.track === kk));
        if (ck) return ck;
        (0, hk.Q)(Gk, kk.source._codec), (0, Hk.L)(Gk), (0, Hk.L)(Gk.decoderConfig);
        const xk = {
          ...Gk.decoderConfig
        };
        let dk = !1;
        if ("aac" === kk.source._codec && !xk.description) {
          if (!mk) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const kk = jG(Jk.tempFromBytes(mk.data));
          if (!kk) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Gk = Qk.f[kk.samplingFrequencyIndex],
            hk = Qk.d[kk.channelConfiguration];
          if (void 0 === Gk || void 0 === hk) throw new Error("Invalid ADTS frame header.");
          xk.description = (0, Qk.h)({
            objectType: kk.objectType,
            outputSampleRate: Gk,
            outputNumberOfChannels: hk
          }), dk = !0
        }
        const Zk = {
          track: kk,
          type: "audio",
          info: {
            numberOfChannels: Gk.decoderConfig.numberOfChannels,
            sampleRate: Gk.decoderConfig.sampleRate,
            decoderConfig: xk,
            requiresAdtsStripping: dk
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: xk.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Zk), this.trackDatas.sort(((kk, mk) => kk.track.id - mk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Zk
      }
      getSubtitleTrackData(kk, mk) {
        const Gk = this.trackDatas.find((mk => mk.track === kk));
        if (Gk) return Gk;
        (0, hk.T)(mk), (0, Hk.L)(mk), (0, Hk.L)(mk.config);
        const Qk = {
          track: kk,
          type: "subtitle",
          info: {
            config: mk.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Hk.ad.encode(mk.config.description),
          closed: !1
        };
        return this.trackDatas.push(Qk), this.trackDatas.sort(((kk, mk) => kk.track.id - mk.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Qk
      }
      async addEncodedVideoPacket(kk, mk, Gk) {
        const Qk = await this.mutex.acquire();
        try {
          const Qk = this.getVideoTrackData(kk, mk, Gk);
          Qk.info.alphaMode ??= !!mk.sideData.alpha;
          let hk = mk.data;
          if ("prores" === kk.source._codec) {
            if (hk.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            hk = hk.subarray(8)
          }
          const ck = "key" === mk.type;
          this.validateTimestamp(Qk.track, mk.timestamp, ck);
          let xk = mk.timestamp,
            Jk = mk.duration;
          void 0 !== kk.metadata.frameRate && (xk = (0, Hk.Ac)(xk, kk.metadata.frameRate), Jk = (0, Hk.Ac)(Jk, kk.metadata.frameRate));
          const dk = Qk.info.alphaMode ? mk.sideData.alpha ?? null : null,
            Zk = this.createInternalChunk(hk, xk, Jk, mk.type, dk);
          "vp9" === kk.source._codec && this.fixVP9ColorSpace(Qk, Zk), Qk.chunkQueue.push(Zk), await this.interleaveChunks()
        } finally {
          Qk()
        }
      }
      async addEncodedAudioPacket(kk, mk, Gk) {
        const Qk = await this.mutex.acquire();
        try {
          const Qk = this.getAudioTrackData(kk, mk, Gk);
          let hk = mk.data;
          if (Qk.info.requiresAdtsStripping) {
            const kk = jG(Jk.tempFromBytes(hk));
            if (!kk) throw new Error("Expected ADTS frame, didn't get one.");
            const mk = null === kk.crcCheck ? 7 : 9;
            hk = hk.subarray(mk)
          }
          const ck = "key" === mk.type;
          this.validateTimestamp(Qk.track, mk.timestamp, ck);
          const xk = this.createInternalChunk(hk, mk.timestamp, mk.duration, mk.type);
          Qk.chunkQueue.push(xk), await this.interleaveChunks()
        } finally {
          Qk()
        }
      }
      async addSubtitleCue(kk, mk, Gk) {
        const Qk = await this.mutex.acquire();
        try {
          const Qk = this.getSubtitleTrackData(kk, Gk);
          this.validateTimestamp(Qk.track, mk.timestamp, !0);
          let hk = mk.text;
          const ck = Math.round(1e3 * mk.timestamp);
          gk.g.lastIndex = 0, hk = hk.replace(gk.g, (kk => {
            const mk = (0, gk.j)(kk.slice(1, -1)) - ck;
            return `<${(0,gk.f)(mk)}>`
          }));
          const xk = Hk.ad.encode(hk),
            Jk = `${mk.settings??""}\n${mk.identifier??""}\n${mk.notes??""}`,
            dk = this.createInternalChunk(xk, mk.timestamp, mk.duration, "key", Jk.trim() ? Hk.ad.encode(Jk) : null);
          Qk.chunkQueue.push(dk), await this.interleaveChunks()
        } finally {
          Qk()
        }
      }
      async interleaveChunks() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (kk || this.allTracksAreKnown()) {
          kk: for (;;) {
            let mk = null,
              Gk = 1 / 0;
            for (const hk of this.trackDatas) {
              if (!kk && 0 === hk.chunkQueue.length && !hk.closed) break kk;
              hk.chunkQueue.length > 0 && hk.chunkQueue[0].timestamp < Gk && (mk = hk, Gk = hk.chunkQueue[0].timestamp)
            }
            if (!mk) break;
            const Qk = mk.chunkQueue.shift();
            this.writeBlock(mk, Qk)
          }
          kk || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(kk, mk) {
        if ("key" !== mk.type) return;
        if (!kk.info.decoderConfig.colorSpace || !kk.info.decoderConfig.colorSpace.matrix) return;
        const Gk = new Uk.c(mk.data);
        Gk.skipBits(2);
        const Qk = Gk.readBits(1),
          hk = (Gk.readBits(1) << 1) + Qk;
        3 === hk && Gk.skipBits(1);
        if (Gk.readBits(1)) return;
        if (0 !== Gk.readBits(1)) return;
        Gk.skipBits(2);
        if (4817730 !== Gk.readBits(24)) return;
        hk >= 2 && Gk.skipBits(1);
        const ck = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [kk.info.decoderConfig.colorSpace.matrix];
        (0, Hk.ud)(mk.data, Gk.pos, Gk.pos + 3, ck)
      }
      createInternalChunk(kk, mk, Gk, Qk) {
        return {
          data: kk,
          type: Qk,
          timestamp: mk,
          duration: Gk,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(kk, mk) {
        this.segment || this.createSegment();
        const Gk = Math.round(1e3 * mk.timestamp),
          Qk = this.trackDatas.every((Gk => {
            if (kk === Gk) return "key" === mk.type;
            const Qk = Gk.chunkQueue[0];
            return Qk ? "key" === Qk.type : Gk.closed
          }));
        let hk = !1;
        if (this.currentCluster) {
          (0, Hk.L)(null !== this.currentClusterStartMsTimestamp), (0, Hk.L)(null !== this.currentClusterMaxMsTimestamp);
          const kk = Gk - this.currentClusterStartMsTimestamp;
          hk = Qk && Gk > this.currentClusterMaxMsTimestamp && kk >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || kk > 32767
        } else hk = !0;
        hk && this.createNewCluster(Gk);
        const ck = Gk - this.currentClusterStartMsTimestamp;
        if (ck < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const kk = this.format instanceof tG ? "WebM" : "Matroska";
            xk.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${kk}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Jk = new Uint8Array(4),
          dk = new DataView(Jk.buffer);
        dk.setUint8(0, 128 | kk.track.id), dk.setInt16(1, ck, !1);
        const Zk = Math.round(1e3 * mk.duration);
        if (!!mk.additions || "subtitle" === kk.type) {
          const Qk = {
            id: CG.BlockGroup,
            data: [{
              id: CG.Block,
              data: [Jk, mk.data]
            }, "delta" === mk.type ? {
              id: CG.ReferenceBlock,
              data: new pG(kk.lastWrittenMsTimestamp - Gk)
            } : null, mk.additions ? {
              id: CG.BlockAdditions,
              data: [{
                id: CG.BlockMore,
                data: [{
                  id: CG.BlockAddID,
                  data: 1
                }, {
                  id: CG.BlockAdditional,
                  data: mk.additions
                }]
              }]
            } : null, Zk > 0 ? {
              id: CG.BlockDuration,
              data: Zk
            } : null]
          };
          this.ebmlWriter.writeEBML(Qk)
        } else {
          dk.setUint8(3, Number("key" === mk.type) << 7);
          const kk = {
            id: CG.SimpleBlock,
            data: [Jk, mk.data]
          };
          this.ebmlWriter.writeEBML(kk)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Gk), this.endTimestamp = Math.max(this.endTimestamp, Gk + Zk), kk.lastWrittenMsTimestamp = Gk, this.trackDatasInCurrentCluster.has(kk) || this.trackDatasInCurrentCluster.set(kk, {
          firstMsTimestamp: Gk
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Gk)
      }
      createNewCluster(kk) {
        kk = Math.max(0, kk), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: CG.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: CG.Timestamp,
            data: kk
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = kk, this.currentClusterMaxMsTimestamp = kk, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Hk.L)(this.currentCluster), !this.format._options.appendOnly) {
          const kk = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            mk = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(kk, 5), this.writer.seek(mk)
        }
        if (this.format._options.onCluster) {
          (0, Hk.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: kk,
            start: mk
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(kk, mk, this.currentClusterStartMsTimestamp / 1e3)
        }
        const kk = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          mk = new Map;
        for (const [Qk, {
            firstMsTimestamp: hk
          }] of this.trackDatasInCurrentCluster) mk.has(hk) || mk.set(hk, []), mk.get(hk).push(Qk);
        const Gk = [...mk.entries()].sort(((kk, mk) => kk[0] - mk[0]));
        for (const [Qk, hk] of Gk)(0, Hk.L)(this.cues), this.cues.data.push({
          id: CG.CuePoint,
          data: [{
            id: CG.CueTime,
            data: Math.max(0, Qk)
          }, ...hk.map((mk => ({
            id: CG.CueTrackPositions,
            data: [{
              id: CG.CueTrack,
              data: mk.track.id
            }, {
              id: CG.CueClusterPosition,
              data: kk
            }]
          })))]
        })
      }
      async onTrackClose(kk) {
        const mk = await this.mutex.acquire(),
          Gk = this.trackDatas.find((mk => mk.track === kk));
        Gk && (Gk.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), mk()
      }
      async finalize() {
        const kk = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const mk of this.trackDatas) mk.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Hk.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const kk = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(kk, 6);
          const mk = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new lG(mk), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Hk.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        kk()
      }
    }
    const vG = new Uint32Array(256);
    for (let BG = 0; BG < 256; BG++) {
      let kk = BG << 24;
      for (let mk = 0; mk < 8; mk++) kk = 2147483648 & kk ? kk << 1 ^ 79764919 : kk << 1;
      vG[BG] = kk >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const SG = new Uint32Array(256);
    for (let BG = 0; BG < 256; BG++) {
      let kk = BG << 24;
      for (let mk = 0; mk < 8; mk++) kk = 2147483648 & kk ? kk << 1 ^ 79764919 : kk << 1;
      SG[BG] = kk >>> 0 & 4294967295
    }
    const uG = kk => {
        let mk = 4294967295;
        for (let Gk = 0; Gk < kk.length; Gk++) {
          const Qk = kk[Gk];
          mk = (mk << 8 ^ SG[mk >>> 24 ^ Qk]) >>> 0
        }
        return mk
      },
      DG = new Uint8Array(16);
    {
      const kk = (0, Hk.hd)(DG);
      DG[0] = 0, kk.setUint16(1, 45069, !1), kk.setUint16(3, 1, !1), DG[5] = 193, DG[6] = 0, DG[7] = 0, kk.setUint16(8, 1, !1), kk.setUint16(10, 61440, !1), kk.setUint32(12, uG(DG.subarray(0, 12)), !1)
    }
    var aG;
    Gk(42984);
    ! function(kk) {
      kk[kk.PCM = 1] = "PCM", kk[kk.IEEE_FLOAT = 3] = "IEEE_FLOAT", kk[kk.ALAW = 6] = "ALAW", kk[kk.MULAW = 7] = "MULAW", kk[kk.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(aG || (aG = {}));
    Gk(42988), Gk(43001), Gk(42896);
    class wG {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((kk => hk.r.includes(kk)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((kk => hk.c.includes(kk)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((kk => hk.n.includes(kk)))
      }
      _codecUnsupportedHint(kk) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class EG extends wG {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(kk.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== kk.minimumFragmentDuration && (!(0, Hk.Kb)(kk.minimumFragmentDuration) || kk.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== kk.onFtyp && "function" !== typeof kk.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== kk.onMoov && "function" !== typeof kk.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== kk.onMdat && "function" !== typeof kk.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== kk.onMoof && "function" !== typeof kk.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== kk.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(kk.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = kk
      }
      getSupportedTrackCounts() {
        const kk = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: kk
          },
          audio: {
            min: 0,
            max: kk
          },
          subtitle: {
            min: 0,
            max: kk
          },
          total: {
            min: 0,
            max: kk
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
      _createMuxer(kk) {
        return new UG(kk, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class YG extends EG {
      constructor(kk) {
        super(kk)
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
        return [...hk.r, ...hk.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...hk.n]
      }
      _codecUnsupportedHint(kk) {
        return (new KG).getSupportedCodecs().includes(kk) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class OG extends EG {
      constructor(kk) {
        super(kk)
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
        return [...hk.r, ...hk.i, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...hk.n]
      }
    }
    class KG extends EG {
      constructor(kk) {
        super(kk)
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
        return [...hk.r, ...hk.c]
      }
      _codecUnsupportedHint(kk) {
        return (new YG).getSupportedCodecs().includes(kk) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class bG extends wG {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.appendOnly && "boolean" !== typeof kk.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== kk.minimumClusterDuration && (!(0, Hk.Kb)(kk.minimumClusterDuration) || kk.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== kk.onEbmlHeader && "function" !== typeof kk.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== kk.onSegmentHeader && "function" !== typeof kk.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== kk.onCluster && "function" !== typeof kk.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = kk
      }
      _createMuxer(kk) {
        return new TG(kk, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const kk = 127;
        return {
          video: {
            min: 0,
            max: kk
          },
          audio: {
            min: 0,
            max: kk
          },
          subtitle: {
            min: 0,
            max: kk
          },
          total: {
            min: 0,
            max: kk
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
        return [...hk.r, ...hk.i, ...hk.m.filter((kk => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(kk))), ...hk.n]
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
    class tG extends bG {
      constructor(kk) {
        super(kk)
      }
      getSupportedCodecs() {
        return [...hk.r.filter((kk => ["vp8", "vp9", "av1"].includes(kk))), ...hk.c.filter((kk => ["opus", "vorbis"].includes(kk))), ...hk.n]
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
      _codecUnsupportedHint(kk) {
        return (new bG).getSupportedCodecs().includes(kk) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42896: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => pk
    });
    var Qk = Gk(42900),
      hk = Gk(42905),
      ck = Gk(42912),
      xk = Gk(43001),
      Hk = Gk(42971),
      Jk = Gk(42964),
      dk = Gk(42942),
      Zk = Gk(42984),
      jk = Gk(42930);
    const Mk = ["video", "audio", "subtitle"];
    class nk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.id = kk, this.output = mk, this.type = Gk, this.source = Qk, this.metadata = hk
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
      canBePairedWith(kk) {
        if (!(kk instanceof nk)) throw new TypeError("other must be an OutputTrack.");
        if (this === kk) return !1;
        const mk = (0, Qk.dd)(this.metadata.group),
          Gk = (0, Qk.dd)(kk.metadata.group);
        for (const Qk of mk) {
          if (this.type !== kk.type && Gk.some((kk => Qk === kk))) return !0;
          if (Gk.some((kk => Qk._pairedGroups.has(kk)))) return !0
        }
        return !1
      }
    }
    class ek extends nk {
      constructor(kk, mk, Gk, Qk) {
        super(kk, mk, "video", Gk, Qk)
      }
    }
    class Xk extends nk {
      constructor(kk, mk, Gk, Qk) {
        super(kk, mk, "audio", Gk, Qk)
      }
    }
    class Uk extends nk {
      constructor(kk, mk, Gk, Qk) {
        super(kk, mk, "subtitle", Gk, Qk)
      }
    }
    class gk {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(kk) {
        if (!(kk instanceof gk)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === kk) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(kk), kk._pairedGroups.add(this)
      }
    }
    const lk = kk => {
      if (!kk || "object" !== typeof kk) throw new TypeError("metadata must be an object.");
      if (void 0 !== kk.languageCode && !(0, Qk.Fb)(kk.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== kk.name && "string" !== typeof kk.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== kk.disposition && (0, hk.p)(kk.disposition), void 0 !== kk.maximumPacketCount && (!Number.isInteger(kk.maximumPacketCount) || kk.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== kk.bitrate && (!Number.isFinite(kk.bitrate) || kk.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== kk.averageBitrate && (!Number.isFinite(kk.averageBitrate) || kk.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== kk.group && !(kk.group instanceof gk) && (!Array.isArray(kk.group) || kk.group.some((kk => !(kk instanceof gk))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class pk extends Qk.l {
      get target() {
        const kk = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(kk);
        const mk = this._getRootTarget();
        if ((0, Qk.Nb)(mk)) throw new TypeError(kk);
        return mk
      }
      constructor(kk) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new gk, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Qk.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (!(kk.format instanceof ck.j)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(kk.target instanceof Hk.n || kk.target instanceof Hk.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (kk.target instanceof Hk.n && this._rememberTarget(kk.target), void 0 !== kk.initTarget && !(kk.initTarget instanceof Hk.n) && "function" !== typeof kk.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = kk.format, this.mM = kk.target, this._onFinalize = kk.onFinalize ?? null, this._initTarget = kk.initTarget ?? null, this._initTarget instanceof Hk.n && this._rememberTarget(this._initTarget), this._muxer = kk.format._createMuxer(this)
      }
      _getTargetValidated(kk) {
        (0, Qk.L)(this.mM instanceof Hk.j);
        const mk = this.mM.getTarget(kk),
          Gk = kk => {
            if (!(kk instanceof Hk.n)) throw new TypeError("getTarget must return a Target.");
            return kk
          };
        return (0, Qk.Nb)(mk) ? mk.then(Gk) : Gk(mk)
      }
      async _getTarget(kk) {
        (0, Qk.L)(this.mM instanceof Hk.j);
        const mk = await this._getTargetValidated(kk);
        return this._emit("target", {
          target: mk,
          request: kk,
          isRoot: kk.isRoot
        }), "canceled" === this.state ? await mk._close() : this._rememberTarget(mk), mk
      }
      _rememberTarget(kk) {
        this._unfinalizedTargets.add(kk), kk.on("finalized", (() => this._unfinalizedTargets.delete(kk)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Qk.L)(null !== this._initTarget), this._initTarget instanceof Hk.n) return this._initTarget;
        const kk = await this._initTarget();
        return "canceled" === this.state ? await kk._close() : this._rememberTarget(kk), kk
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.mM instanceof Hk.n) return this._emit("target", {
          target: this.mM,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.mM, this.mM;
        const kk = {
            path: this.mM.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          mk = this._getTargetValidated(kk),
          Gk = mk => ("canceled" === this.state ? mk._close() : this._rememberTarget(mk), this._emit("target", {
            target: mk,
            request: kk,
            isRoot: !0
          }), this._rootTarget = mk, mk);
        return (0, Qk.Nb)(mk) ? this._rootTargetPromise = mk.then(Gk) : Gk(mk)
      }
      _getRootWriter(kk) {
        return this._rootWriterPromise ??= (async () => {
          const mk = await this._getRootTarget(),
            Gk = new Jk.e(mk, "boolean" === typeof kk ? kk : kk(mk));
          return Gk.start(), Gk
        })()
      }
      addVideoTrack(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof xk.j)) throw new TypeError("source must be a VideoSource.");
        if (lk(mk), void 0 !== mk.rotation && ![0, 90, 180, 270].includes(mk.rotation)) throw new TypeError(`Invalid video rotation: ${mk.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== mk.flip && "boolean" !== typeof mk.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== mk.transformationMatrix && (!Array.isArray(mk.transformationMatrix) || 9 !== mk.transformationMatrix.length || !mk.transformationMatrix.every((kk => Number.isFinite(kk))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== mk.frameRate && (!Number.isFinite(mk.frameRate) || mk.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${mk.frameRate}. Must be a positive number.`);
        if (void 0 !== mk.hasOnlyKeyPackets && "boolean" !== typeof mk.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== mk.canBeTransparent && "boolean" !== typeof mk.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== mk.decoderConfig && (0, jk.U)({
            decoderConfig: mk.decoderConfig
          }, kk._codec), void 0 !== mk.primingPacket) {
          if (!(mk.primingPacket instanceof Zk.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === mk.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Gk = {
          ...mk
        };
        return Gk.group ??= this.defaultTrackGroup, this._addTrack(new ek(this.tracks.length + 1, this, kk, Gk))
      }
      addAudioTrack(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof xk.d)) throw new TypeError("source must be an AudioSource.");
        if (lk(mk), void 0 !== mk.decoderConfig && (0, jk.Q)({
            decoderConfig: mk.decoderConfig
          }, kk._codec), void 0 !== mk.primingPacket) {
          if (!(mk.primingPacket instanceof Zk.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === mk.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Gk = {
          ...mk
        };
        return Gk.group ??= this.defaultTrackGroup, this._addTrack(new Xk(this.tracks.length + 1, this, kk, Gk))
      }
      addSubtitleTrack(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(kk instanceof xk.h)) throw new TypeError("source must be a SubtitleSource.");
        lk(mk);
        const Gk = {
          ...mk
        };
        return Gk.group ??= this.defaultTrackGroup, this._addTrack(new Uk(this.tracks.length + 1, this, kk, Gk))
      }
      setMetadataTags(kk) {
        if ((0, hk.l)(kk), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = kk
      }
      _addTrack(kk) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (kk.source._connectedTrack) throw new Error("Source is already used for a track.");
        const mk = this.format.getSupportedTrackCounts(),
          Gk = this.tracks.reduce(((mk, Gk) => mk + (Gk.type === kk.type ? 1 : 0)), 0),
          Qk = mk[kk.type].max;
        if (Gk === Qk) throw new Error(0 === Qk ? `${this.format._name} does not support ${kk.type} tracks.` : `${this.format._name} does not support more than ${Qk} ${kk.type} track` + (1 === Qk ? "" : "s") + ".");
        const hk = mk.total.max;
        if (this.tracks.length === hk) throw new Error(`${this.format._name} does not support more than ${hk} tracks` + (1 === hk ? "" : "s") + " in total.");
        if (kk.isVideoTrack()) {
          const mk = this.format.getSupportedVideoCodecs();
          if (0 === mk.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!mk.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${mk.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        } else if (kk.isAudioTrack()) {
          const mk = this.format.getSupportedAudioCodecs();
          if (0 === mk.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!mk.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${mk.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        } else if (kk.isSubtitleTrack()) {
          const mk = this.format.getSupportedSubtitleCodecs();
          if (0 === mk.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(kk.source._codec));
          if (!mk.includes(kk.source._codec)) throw new Error(`Codec '${kk.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${mk.map((kk=>`'${kk}'`)).join(", ")}.` + this.format._codecUnsupportedHint(kk.source._codec))
        }
        return this.tracks.push(kk), kk.source._connectedTrack = kk, kk
      }
      hasEnoughTracks() {
        const kk = this.format.getSupportedTrackCounts();
        for (const Gk of Mk) {
          if (this.tracks.reduce(((kk, mk) => kk + (mk.type === Gk ? 1 : 0)), 0) < kk[Gk].min) return !1
        }
        const mk = kk.total.min;
        return !(this.tracks.length < mk)
      }
      async start() {
        const kk = this.format.getSupportedTrackCounts();
        for (const Gk of Mk) {
          const mk = this.tracks.reduce(((kk, mk) => kk + (mk.type === Gk ? 1 : 0)), 0),
            Qk = kk[Gk].min;
          if (mk < Qk) throw new Error(Qk === kk[Gk].max ? `${this.format._name} requires exactly ${Qk} ${Gk} track${1===Qk?"":"s"}.` : `${this.format._name} requires at least ${Qk} ${Gk} track${1===Qk?"":"s"}.`)
        }
        const mk = kk.total.min;
        if (this.tracks.length < mk) throw new Error(mk === kk.total.max ? `${this.format._name} requires exactly ${mk} track` + (1 === mk ? "" : "s") + "." : `${this.format._name} requires at least ${mk} track` + (1 === mk ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (dk.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const kk = this._mutex.acquire();
          try {
            await this._muxer.start();
            const kk = this.tracks.map((kk => kk.source._start()));
            await Promise.all(kk)
          } finally {
            (await kk)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const kk = await this._mutex.acquire();
          try {
            const kk = this.tracks.map((kk => kk.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(kk), await Promise.all([...this._unfinalizedTargets].map((kk => kk._close()))), this._unfinalizedTargets.clear()
          } finally {
            kk()
          }
        })() : void("finalized" === this.state && dk.e._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (dk.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const kk = await this._mutex.acquire();
          try {
            const kk = this.tracks.map((kk => kk.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(kk), await this._muxer.finalize(), this._rootWriterPromise) {
              const kk = await this._rootWriterPromise;
              kk.finalized || (await kk.flush(), await kk.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (mk) {
            throw this.state = "canceled", mk
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((kk => kk._close().catch((() => {}))))), this._unfinalizedTargets.clear(), kk()
          }
        })()
      }
    }
  },
  42984: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => hk
    });
    var Qk = Gk(42900);
    const hk = new Uint8Array(0);
    class ck {
      constructor(kk, mk, Gk, Qk) {
        let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          xk = arguments.length > 5 ? arguments[5] : void 0,
          Hk = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = kk, this.type = mk, this.timestamp = Gk, this.duration = Qk, this.sequenceNumber = ck, kk === hk && void 0 === xk) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === xk && (xk = kk.byteLength), !(kk instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== mk && "delta" !== mk) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Gk)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Qk) || Qk < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(ck)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(xk) || xk < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Hk && ("object" !== typeof Hk || !Hk)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Hk?.alpha && !(Hk.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Hk?.alphaByteLength && (!Number.isInteger(Hk.alphaByteLength) || Hk.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = xk, this.sideData = Hk ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === hk
      }
      get microsecondTimestamp() {
        return Math.trunc(Qk.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Qk.v * this.duration)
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: kk,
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
      static fromEncodedChunk(kk, mk) {
        if (!(kk instanceof EncodedVideoChunk || kk instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Gk = new Uint8Array(kk.byteLength);
        return kk.copyTo(Gk), new ck(Gk, kk.type, kk.timestamp / 1e6, (kk.duration ?? 0) / 1e6, void 0, void 0, mk)
      }
      clone(kk) {
        if (void 0 !== kk && ("object" !== typeof kk || null === kk)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== kk?.data && !(kk.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== kk?.type && "key" !== kk.type && "delta" !== kk.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== kk?.timestamp && !Number.isFinite(kk.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== kk?.duration && !Number.isFinite(kk.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== kk?.sequenceNumber && !Number.isFinite(kk.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== kk?.sideData && ("object" !== typeof kk.sideData || null === kk.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new ck(kk?.data ?? this.data, kk?.type ?? this.type, kk?.timestamp ?? this.timestamp, kk?.duration ?? this.duration, kk?.sequenceNumber ?? this.sequenceNumber, this.byteLength, kk?.sideData ?? this.sideData)
      }
    }
  },
  42997: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Dk,
      i: () => nk,
      m: () => tk,
      n: () => Kk,
      r: () => Ck
    });
    var Qk = Gk(42900),
      hk = Gk(42942),
      ck = function(kk, mk, Gk) {
        if (null !== mk && void 0 !== mk) {
          if ("object" !== typeof mk && "function" !== typeof mk) throw new TypeError("Object expected.");
          var Qk, hk;
          if (Gk) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Qk = mk[Symbol.asyncDispose]
          }
          if (void 0 === Qk) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Qk = mk[Symbol.dispose], Gk && (hk = Qk)
          }
          if ("function" !== typeof Qk) throw new TypeError("Object not disposable.");
          hk && (Qk = function() {
            try {
              hk.call(this)
            } catch (kk) {
              return Promise.reject(kk)
            }
          }), kk.stack.push({
            value: mk,
            dispose: Qk,
            async: Gk
          })
        } else Gk && kk.stack.push({
          async: !0
        });
        return mk
      },
      xk = function(kk) {
        return function(mk) {
          function Gk(Gk) {
            mk.error = mk.hasError ? new kk(Gk, mk.error, "An error was suppressed during disposal.") : Gk, mk.hasError = !0
          }
          var Qk, hk = 0;
          return function kk() {
            for (; Qk = mk.stack.pop();) try {
              if (!Qk.async && 1 === hk) return hk = 0, mk.stack.push(Qk), Promise.resolve().then(kk);
              if (Qk.dispose) {
                var ck = Qk.dispose.call(Qk.value);
                if (Qk.async) return hk |= 2, Promise.resolve(ck).then(kk, (function(mk) {
                  return Gk(mk), kk()
                }))
              } else hk |= 1
            } catch (xk) {
              Gk(xk)
            }
            if (1 === hk) return mk.hasError ? Promise.reject(mk.error) : Promise.resolve();
            if (mk.hasError) throw mk.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(kk, mk, Gk) {
        var Qk = new Error(Gk);
        return Qk.name = "SuppressedError", Qk.error = kk, Qk.suppressed = mk, Qk
      });
    (0, Qk.kc)();
    let Hk = -1 / 0,
      Jk = -1 / 0,
      dk = null;
    "undefined" !== typeof FinalizationRegistry && (dk = new FinalizationRegistry((kk => {
      const mk = performance.now();
      "video" === kk.type ? (mk - Hk >= 1e3 && (hk.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Hk = mk), "undefined" !== typeof VideoFrame && kk.data instanceof VideoFrame && kk.data.close()) : (mk - Jk >= 1e3 && (hk.e._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Jk = mk), "undefined" !== typeof AudioData && kk.data instanceof AudioData && kk.data.close())
    })));
    class Zk {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const jk = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      Mk = new Set(jk);
    class nk {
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
        return Math.trunc(Qk.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Qk.v * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(kk, mk) {
        if (this._closed = !1, kk instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && kk instanceof SharedArrayBuffer || ArrayBuffer.isView(kk)) {
          if (!mk || "object" !== typeof mk) throw new TypeError("init must be an object.");
          if (void 0 === mk.format || !Mk.has(mk.format)) throw new TypeError("init.format must be one of: " + jk.join(", "));
          if (!Number.isInteger(mk.codedWidth) || mk.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(mk.codedHeight) || mk.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== mk.rotation && ![0, 90, 180, 270].includes(mk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mk.flip && "boolean" !== typeof mk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(mk.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== mk.duration && (!Number.isFinite(mk.duration) || mk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== mk.layout) {
            if (!Array.isArray(mk.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const kk of mk.layout) {
              if (!kk || "object" !== typeof kk || Array.isArray(kk)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(kk.offset) || kk.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(kk.stride) || kk.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== mk.visibleRect && (0, Qk.rd)(mk.visibleRect, "init.visibleRect"), void 0 !== mk.displayWidth && (!Number.isInteger(mk.displayWidth) || mk.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== mk.displayHeight && (!Number.isInteger(mk.displayHeight) || mk.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== mk.displayWidth !== (void 0 !== mk.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = mk.format, this.rotation = mk.rotation ?? 0, this.flip = mk.flip ?? !1, this.timestamp = mk.timestamp, this.duration = mk.duration ?? 0;
          const Gk = mk.layout ?? Pk(mk.format, mk.codedWidth, mk.codedHeight);
          let hk = mk.colorSpace ?? null;
          null === hk && (hk = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: mk.visibleRect?.left ?? 0,
            top: mk.visibleRect?.top ?? 0,
            width: mk.visibleRect?.width ?? mk.codedWidth,
            height: mk.visibleRect?.height ?? mk.codedHeight
          }, void 0 !== mk.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? mk.displayWidth : mk.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? mk.displayHeight : mk.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = mk._doNotCopy ? (0, Qk.kd)(kk) : (0, Qk.kd)(kk).slice(), this._layout = Gk, this.colorSpace = new lk(hk)
        } else if ("undefined" !== typeof VideoFrame && kk instanceof VideoFrame) {
          if (void 0 !== mk?.rotation && ![0, 90, 180, 270].includes(mk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mk?.flip && "boolean" !== typeof mk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== mk?.timestamp && !Number.isFinite(mk?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== mk?.duration && (!Number.isFinite(mk.duration) || mk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== mk?.visibleRect && (0, Qk.rd)(mk.visibleRect, "init.visibleRect"), this._data = kk, this._layout = null, this.format = kk.format, this.visibleRect = {
            left: kk.visibleRect?.x ?? 0,
            top: kk.visibleRect?.y ?? 0,
            width: kk.visibleRect?.width ?? kk.codedWidth,
            height: kk.visibleRect?.height ?? kk.codedHeight
          }, this.rotation = mk?.rotation ?? 0, this.flip = mk?.flip ?? !1, this.squarePixelWidth = kk.displayWidth, this.squarePixelHeight = kk.displayHeight, this.timestamp = mk?.timestamp ?? kk.timestamp / 1e6, this.duration = mk?.duration ?? (kk.duration ?? 0) / 1e6, this.colorSpace = new lk(kk.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && kk instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && kk instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && kk instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && kk instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && kk instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && kk instanceof OffscreenCanvas) {
          if (!mk || "object" !== typeof mk) throw new TypeError("init must be an object.");
          if (void 0 !== mk.rotation && ![0, 90, 180, 270].includes(mk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mk.flip && "boolean" !== typeof mk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(mk.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== mk.duration && (!Number.isFinite(mk.duration) || mk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== mk.visibleRect && (0, Qk.rd)(mk.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new nk(new VideoFrame(kk, {
            timestamp: Math.trunc(mk.timestamp * Qk.v),
            duration: Math.trunc((mk.duration ?? 0) * Qk.v) || void 0,
            visibleRect: mk.visibleRect && {
              x: mk.visibleRect.left,
              y: mk.visibleRect.top,
              width: mk.visibleRect.width,
              height: mk.visibleRect.height
            }
          }), mk);
          let Gk = 0,
            hk = 0;
          if ("naturalWidth" in kk ? (Gk = kk.naturalWidth, hk = kk.naturalHeight) : "videoWidth" in kk ? (Gk = kk.videoWidth, hk = kk.videoHeight) : "width" in kk && (Gk = Number(kk.width), hk = Number(kk.height)), !Gk || !hk) throw new TypeError("Could not determine dimensions.");
          const ck = mk.visibleRect ?? {
              left: 0,
              top: 0,
              width: Gk,
              height: hk
            },
            xk = new OffscreenCanvas(ck.width, ck.height),
            Hk = xk.getContext("2d", {
              alpha: (0, Qk.Db)(),
              willReadFrequently: !0
            });
          if (!Hk) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Hk.drawImage(kk, -ck.left, -ck.top), this._data = xk, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: ck.width,
            height: ck.height
          }, this.squarePixelWidth = ck.width, this.squarePixelHeight = ck.height, this.rotation = mk.rotation ?? 0, this.flip = mk.flip ?? !1, this.timestamp = mk.timestamp, this.duration = mk.duration ?? 0, this.colorSpace = new lk({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(kk instanceof Zk)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!mk || "object" !== typeof mk) throw new TypeError("init must be an object.");
          if (void 0 !== mk.rotation && ![0, 90, 180, 270].includes(mk.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== mk.flip && "boolean" !== typeof mk.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(mk.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== mk.duration && (!Number.isFinite(mk.duration) || mk.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), null !== this.format && !jk.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: kk.getCodedWidth(),
              height: kk.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = kk.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = kk.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = mk.rotation ?? 0, this.flip = mk.flip ?? !1, this.timestamp = mk.timestamp, this.duration = mk.duration ?? 0, this.colorSpace = kk.getColorSpace()
        }
        this.encodeOptions = mk?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Qk.Wc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), dk?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Qk.L)(null !== this._data), this._data instanceof Zk ? new nk(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : pk(this._data) ? new nk(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Qk.L)(this._layout), new nk(this._data, {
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
        })) : new nk(this._data, {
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
        this._closed || (dk?.unregister(this), this._data instanceof Zk ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : pk(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Rk(kk), this._closed) throw new Error("VideoSample is closed.");
        if (null == (kk.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (pk(this._data)) return this._data.allocationSize(kk);
        return ik(this, kk).allocationSize
      }
      async copyTo(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Qk.xb)(kk)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Rk(mk), this._closed) throw new Error("VideoSample is closed.");
        if (null == (mk.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Qk.L)(null !== this._data), pk(this._data)) return this._data.copyTo(kk, mk);
        if (mk.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(mk.format)) {
          if (!(this._data instanceof Zk)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Gk = this.toVideoFrame(),
              Qk = await Gk.copyTo(kk, mk);
            return Gk.close(), Qk
          } {
            const Gk = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Qk = ck(Gk, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, mk.colorSpace ?? "srgb"), !1);
              if (!(Qk instanceof nk)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Qk.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Qk.format}' instead.`);
              return await Qk.copyTo(kk, mk)
            } catch (Mk) {
              Gk.error = Mk, Gk.hasError = !0
            } finally {
              xk(Gk)
            }
          }
        }
        const Gk = ik(this, mk);
        (0, Qk.L)(this.format);
        const hk = (0, Qk.kd)(kk);
        if (hk.byteLength < Gk.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Gk.allocationSize}, Available: ${hk.byteLength}`);
        const Hk = Lk(this.format);
        let Jk;
        if (this._data instanceof Zk) {
          let kk = this._data.getDataPlanes();
          if ((0, Qk.Nb)(kk) && (kk = await kk), !Array.isArray(kk) || kk.some((kk => !(kk.data instanceof Uint8Array) || !Number.isInteger(kk.stride) || kk.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Jk = kk
        } else if (this._data instanceof Uint8Array)(0, Qk.L)(this._layout), (0, Qk.L)(this._layout.length === Hk.length), Jk = this._layout.map(((kk, mk) => {
          const Gk = Math.ceil(this.codedHeight / Hk[mk].heightDivisor);
          return {
            data: this._data.subarray(kk.offset, kk.offset + kk.stride * Gk),
            stride: kk.stride
          }
        }));
        else {
          const kk = this._data.getContext("2d");
          (0, Qk.L)(kk);
          const mk = kk.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Jk = [{
            data: (0, Qk.kd)(mk.data),
            stride: 4 * this.codedWidth
          }]
        }
        const dk = [],
          jk = Hk.length;
        for (let Qk = 0; Qk < jk; Qk++) {
          const kk = Gk.computedLayouts[Qk],
            mk = Jk[Qk].stride,
            ck = Jk[Qk].data;
          let xk = kk.sourceTop * mk;
          xk += kk.sourceLeftBytes;
          let Hk = kk.destinationOffset;
          const Zk = kk.sourceWidthBytes,
            jk = {
              offset: Hk,
              stride: kk.destinationStride
            };
          for (let Gk = 0; Gk < kk.sourceHeight; Gk++) {
            if (xk + Zk > ck.byteLength) throw new Error("Source buffer OOB read.");
            if (Hk + Zk > hk.byteLength) throw new Error("Destination buffer OOB write.");
            const Gk = ck.subarray(xk, xk + Zk);
            hk.set(Gk, Hk), xk += mk, Hk += kk.destinationStride
          }
          dk.push(jk)
        }
        if (void 0 !== mk.format) {
          const kk = this.format.startsWith("RGB") !== mk.format.startsWith("RGB"),
            Qk = this.format.includes("X") && mk.format.includes("A");
          if (kk || Qk)
            for (let mk = 0; mk < Gk.allocationSize; mk += 4) {
              if (kk) {
                const kk = hk[mk],
                  Gk = hk[mk + 2];
                hk[mk] = Gk, hk[mk + 2] = kk
              }
              Qk && (hk[mk + 3] = 255)
            }
        }
        return dk
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Qk.L)(null !== this._data), this._data instanceof Zk) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const kk = this._data.getDataPlanes();
          if ((0, Qk.Nb)(kk)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const mk = kk.reduce(((kk, mk) => kk + mk.data.byteLength), 0),
            Gk = new Uint8Array(mk);
          let hk = 0;
          const ck = [];
          for (const Qk of kk) Gk.set(Qk.data, hk), ck.push(hk), hk += Qk.data.byteLength;
          return new VideoFrame(Gk, {
            format: this.format,
            layout: kk.map(((kk, mk) => ({
              offset: ck[mk],
              stride: kk.stride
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
        return pk(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Qk.L)(this._layout), new VideoFrame(this._data, {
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
      draw(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        let dk = 0,
          Zk = 0,
          jk = this.displayWidth,
          Mk = this.displayHeight,
          nk = 0,
          ek = 0,
          Xk = this.displayWidth,
          Uk = this.displayHeight;
        if (void 0 !== ck ? (dk = mk, Zk = Gk, jk = Qk, Mk = hk, nk = ck, ek = xk, void 0 !== Hk ? (Xk = Hk, Uk = Jk) : (Xk = jk, Uk = Mk)) : (nk = mk, ek = Gk, void 0 !== Qk && (Xk = Qk, Uk = hk)), !("undefined" !== typeof CanvasRenderingContext2D && kk instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && kk instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(dk)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Zk)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(jk) || jk < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(Mk) || Mk < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(nk)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(ek)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(Xk) || Xk < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Uk) || Uk < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: dk,
          sy: Zk,
          sWidth: jk,
          sHeight: Mk
        } = this._unmapSourceRegion(dk, Zk, jk, Mk, this.rotation, this.flip));
        const gk = this.toCanvasImageSource();
        kk.save();
        const lk = nk + Xk / 2,
          pk = ek + Uk / 2;
        kk.translate(lk, pk), this.flip && kk.scale(-1, 1), kk.rotate(this.rotation * Math.PI / 180);
        const qk = this.rotation % 180 === 0 ? 1 : Xk / Uk;
        kk.scale(1 / qk, qk), kk.drawImage(gk, dk, Zk, jk, Mk, -Xk / 2, -Uk / 2, Xk, Uk), kk.restore()
      }
      drawWithFit(kk, mk) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && kk instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && kk instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!mk || "object" !== typeof mk) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(mk.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== mk.rotation && ![0, 90, 180, 270].includes(mk.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== mk.flip && "boolean" !== typeof mk.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== mk.crop && Ck(mk.crop, "options.");
        const Gk = kk.canvas.width,
          Qk = kk.canvas.height,
          hk = mk.rotation ?? this.rotation,
          ck = mk.flip ?? this.flip,
          [xk, Hk] = hk % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Jk, dk, Zk, jk, Mk = mk.crop;
        Mk && (Mk = qk(Mk, xk, Hk));
        const {
          sx: nk,
          sy: ek,
          sWidth: Xk,
          sHeight: Uk
        } = this._unmapSourceRegion(mk.crop?.left ?? 0, mk.crop?.top ?? 0, mk.crop?.width ?? xk, mk.crop?.height ?? Hk, hk, ck);
        if ("fill" === mk.fit) Jk = 0, dk = 0, Zk = Gk, jk = Qk;
        else {
          const [kk, hk] = mk.crop ? [mk.crop.width, mk.crop.height] : [xk, Hk], ck = "contain" === mk.fit ? Math.min(Gk / kk, Qk / hk) : Math.max(Gk / kk, Qk / hk);
          Zk = kk * ck, jk = hk * ck, Jk = (Gk - Zk) / 2, dk = (Qk - jk) / 2
        }
        kk.save();
        const gk = hk % 180 === 0 ? 1 : Zk / jk;
        kk.translate(Gk / 2, Qk / 2), ck && kk.scale(-1, 1), kk.rotate(hk * Math.PI / 180), kk.scale(1 / gk, gk), kk.translate(-Gk / 2, -Qk / 2), kk.drawImage(this.toCanvasImageSource(), nk, ek, Xk, Uk, Jk, dk, Zk, jk), kk.restore()
      }
      _unmapSourceRegion(kk, mk, Gk, Qk, hk, ck) {
        if (ck) {
          kk = (hk % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - kk - Gk
        }
        return 90 === hk ? [kk, mk, Gk, Qk] = [mk, this.squarePixelHeight - kk - Gk, Qk, Gk] : 180 === hk ? [kk, mk] = [this.squarePixelWidth - kk - Gk, this.squarePixelHeight - mk - Qk] : 270 === hk && ([kk, mk, Gk, Qk] = [this.squarePixelWidth - mk - Qk, kk, Qk, Gk]), {
          sx: kk,
          sy: mk,
          sWidth: Gk,
          sHeight: Qk
        }
      }
      _drawWithFitAndMipmapping(kk, mk, Gk) {
        const Qk = kk.width,
          hk = kk.height,
          [ck, xk] = Gk.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Hk = Gk.crop ? Gk.crop.width : ck,
          Jk = Gk.crop ? Gk.crop.height : xk;
        let dk = 0;
        2 * Qk < Hk && 2 * hk < Jk && (dk = Math.floor(Math.log2(Math.min(Hk / Qk, Jk / hk))));
        const Zk = Qk * 2 ** dk,
          jk = hk * 2 ** dk,
          {
            canvas: Mk,
            context: nk,
            isNew: ek
          } = dk > 0 ? gk(Zk, jk) : {
            canvas: kk,
            context: mk,
            isNew: Gk.targetIsFresh
          };
        nk.imageSmoothingQuality = "high", Gk.fillBlack ? (nk.fillStyle = "black", nk.fillRect(0, 0, Zk, jk)) : ek || nk.clearRect(0, 0, Zk, jk), this.drawWithFit(nk, {
          fit: Gk.fit,
          rotation: Gk.rotation,
          flip: Gk.flip,
          crop: Gk.crop
        }), nk.globalCompositeOperation = "copy";
        for (let Xk = dk; Xk > 1; Xk--) {
          const kk = Qk * 2 ** Xk,
            mk = hk * 2 ** Xk;
          nk.drawImage(Mk, 0, 0, kk, mk, 0, 0, kk / 2, mk / 2)
        }
        nk.globalCompositeOperation = "source-over", dk > 0 && (mk.imageSmoothingQuality = "high", mk.globalCompositeOperation = "copy", mk.drawImage(Mk, 0, 0, 2 * Qk, 2 * hk, 0, 0, Qk, hk), mk.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Qk.L)(null !== this._data), this._data instanceof Zk || this._data instanceof Uint8Array) {
          const kk = this.toVideoFrame();
          return queueMicrotask((() => kk.close())), kk
        }
        return this._data
      }
      async transform(kk) {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.width && (!Number.isInteger(kk.width) || kk.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== kk.height && (!Number.isInteger(kk.height) || kk.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== kk.roundDimensionsTo && (!Number.isInteger(kk.roundDimensionsTo) || kk.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== kk.fit && !["fill", "contain", "cover"].includes(kk.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== kk.width && void 0 !== kk.height && void 0 === kk.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== kk.rotate && ![0, 90, 180, 270].includes(kk.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== kk.flip && "boolean" !== typeof kk.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== kk.crop && Ck(kk.crop, "options."), void 0 !== kk.alpha && !["keep", "discard"].includes(kk.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: mk,
          flip: Gk
        } = (0, Qk.ib)(this.rotation, this.flip, kk.rotate ?? 0, kk.flip ?? !1), [hk, ck] = mk % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let xk = kk.crop;
        xk && (xk = qk(xk, hk, ck));
        const Hk = xk ? xk.width : hk,
          Jk = xk ? xk.height : ck,
          dk = Hk / Jk;
        let Zk, jk;
        void 0 !== kk.width && void 0 === kk.height ? (Zk = kk.width, jk = Zk / dk) : void 0 === kk.width && void 0 !== kk.height ? (jk = kk.height, Zk = jk * dk) : void 0 !== kk.width && void 0 !== kk.height ? (Zk = kk.width, jk = kk.height) : (Zk = Hk, jk = Jk), Zk = (0, Qk.Ec)(Zk, kk.roundDimensionsTo ?? 1), jk = (0, Qk.Ec)(jk, kk.roundDimensionsTo ?? 1);
        const Mk = {
          width: Zk,
          height: jk,
          fit: kk.fit ?? "fill",
          rotation: mk,
          flip: Gk,
          crop: xk ?? {
            left: 0,
            top: 0,
            width: hk,
            height: ck
          },
          alpha: kk.alpha ?? "keep"
        };
        for (const nk of ek) {
          let kk = nk(this, Mk);
          if ((0, Qk.Nb)(kk) && (kk = await kk), null !== kk) return kk
        }
        const {
          canvas: Xk,
          context: Uk,
          isNew: lk
        } = gk(Mk.width, Mk.height);
        return this._drawWithFitAndMipmapping(Xk, Uk, {
          fit: Mk.fit,
          rotation: Mk.rotation,
          flip: Mk.flip,
          crop: Mk.crop,
          targetIsFresh: lk,
          fillBlack: "discard" === Mk.alpha
        }), new nk(Xk, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(kk) {
        if (![0, 90, 180, 270].includes(kk)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = kk
      }
      setFlip(kk) {
        if ("boolean" !== typeof kk) throw new TypeError("newFlip must be a boolean.");
        this.flip = kk
      }
      setTimestamp(kk) {
        if (!Number.isFinite(kk)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = kk
      }
      setDuration(kk) {
        if (!Number.isFinite(kk) || kk < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = kk
      }
      setEncodeOptions(kk) {
        if (!kk || "object" !== typeof kk) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = kk
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const ek = [],
      Xk = [];
    let Uk = 0;
    const gk = (kk, mk) => {
      for (const Qk of Xk)
        if (Qk.canvas.width === kk && Qk.canvas.height === mk) return Qk.age = Uk++, {
          canvas: Qk.canvas,
          context: Qk.context,
          isNew: !1
        };
      let Gk;
      if ("undefined" !== typeof OffscreenCanvas) Gk = new OffscreenCanvas(kk, mk);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Gk = document.createElement("canvas"), Gk.width = kk, Gk.height = mk
      }
      const hk = Gk.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!hk) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return Xk.length >= 3 && Xk.splice((0, Qk.G)(Xk, (kk => kk.age)), 1), Xk.push({
        canvas: Gk,
        context: hk,
        age: Uk++
      }), {
        canvas: Gk,
        context: hk,
        isNew: !0
      }
    };
    class lk {
      constructor(kk) {
        if (void 0 !== kk) {
          if (!kk || "object" !== typeof kk) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const mk = Object.keys(Qk.g);
          if (null != kk.primaries && !mk.includes(kk.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${mk.join(", ")}.`);
          const Gk = Object.keys(Qk.x);
          if (null != kk.transfer && !Gk.includes(kk.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Gk.join(", ")}.`);
          const hk = Object.keys(Qk.q);
          if (null != kk.matrix && !hk.includes(kk.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${hk.join(", ")}.`);
          if (null != kk.fullRange && "boolean" !== typeof kk.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = kk?.primaries ?? null, this.transfer = kk?.transfer ?? null, this.matrix = kk?.matrix ?? null, this.fullRange = kk?.fullRange ?? null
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
    const pk = kk => "undefined" !== typeof VideoFrame && kk instanceof VideoFrame,
      qk = (kk, mk, Gk) => {
        const hk = Math.min(kk.left, mk),
          ck = Math.min(kk.top, Gk),
          xk = Math.min(kk.width, mk - hk),
          Hk = Math.min(kk.height, Gk - ck);
        return (0, Qk.L)(xk >= 0), (0, Qk.L)(Hk >= 0), {
          left: hk,
          top: ck,
          width: xk,
          height: Hk
        }
      },
      Ck = (kk, mk) => {
        if (!kk || "object" !== typeof kk) throw new TypeError(mk + "crop, when provided, must be an object.");
        if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(mk + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(kk.top) || kk.top < 0) throw new TypeError(mk + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(kk.width) || kk.width < 0) throw new TypeError(mk + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(kk.height) || kk.height < 0) throw new TypeError(mk + "crop.height must be a non-negative integer.")
      },
      Rk = kk => {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (void 0 !== kk.colorSpace && !["display-p3", "srgb"].includes(kk.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== kk.format && "string" !== typeof kk.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== kk.layout) {
          if (!Array.isArray(kk.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const mk of kk.layout) {
            if (!mk || "object" !== typeof mk) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(mk.offset) || mk.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(mk.stride) || mk.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== kk.rect) {
          if (!kk.rect || "object" !== typeof kk.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== kk.rect.x && (!Number.isInteger(kk.rect.x) || kk.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== kk.rect.y && (!Number.isInteger(kk.rect.y) || kk.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== kk.rect.width && (!Number.isInteger(kk.rect.width) || kk.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== kk.rect.height && (!Number.isInteger(kk.rect.height) || kk.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      Pk = (kk, mk, Gk) => {
        const Qk = Lk(kk),
          hk = [];
        let ck = 0;
        for (const xk of Qk) {
          const kk = Math.ceil(mk / xk.widthDivisor),
            Qk = Math.ceil(Gk / xk.heightDivisor),
            Hk = kk * xk.sampleBytes,
            Jk = Hk * Qk;
          hk.push({
            offset: ck,
            stride: Hk
          }), ck += Jk
        }
        return hk
      },
      Lk = kk => {
        const mk = (kk, mk, Gk, Qk, hk) => {
          const ck = [{
            sampleBytes: kk,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: mk,
            widthDivisor: Gk,
            heightDivisor: Qk
          }, {
            sampleBytes: mk,
            widthDivisor: Gk,
            heightDivisor: Qk
          }];
          return hk && ck.push({
            sampleBytes: kk,
            widthDivisor: 1,
            heightDivisor: 1
          }), ck
        };
        switch (kk) {
          case "I420":
            return mk(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return mk(2, 2, 2, 2, !1);
          case "I420A":
            return mk(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return mk(2, 2, 2, 2, !0);
          case "I422":
            return mk(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return mk(2, 2, 2, 1, !1);
          case "I422A":
            return mk(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return mk(2, 2, 2, 1, !0);
          case "I444":
            return mk(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return mk(2, 2, 1, 1, !1);
          case "I444A":
            return mk(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return mk(2, 2, 1, 1, !0);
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
            (0, Qk.K)(kk), (0, Qk.L)(!1)
        }
      },
      ik = (kk, mk) => {
        const Gk = {
            left: 0,
            top: 0,
            width: kk.codedWidth,
            height: kk.codedHeight
          },
          Qk = mk.rect,
          hk = Ik(Gk, Qk, kk.codedWidth, kk.codedHeight, kk.format),
          ck = mk.layout;
        let xk;
        if (mk.format && mk.format !== kk.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(mk.format)) throw new Error("NotSupportedError: Invalid destination format.");
          xk = mk.format
        } else xk = kk.format;
        return vk(hk, xk, ck)
      },
      Ik = (kk, mk, Gk, Qk, hk) => {
        const ck = {
          ...kk
        };
        if (void 0 !== mk) {
          if (0 === mk.width || 0 === mk.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((mk.x || 0) + (mk.width || 0) > Gk) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((mk.y || 0) + (mk.height || 0) > Qk) throw new TypeError("visibleRect exceeds codedHeight.");
          ck.x = mk.x || 0, ck.y = mk.y || 0, ck.width = mk.width || 0, ck.height = mk.height || 0
        }
        if (!Tk(hk, ck)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return ck
      },
      Tk = (kk, mk) => {
        if (null === kk) return !0;
        const Gk = Lk(kk);
        for (let Qk = 0; Qk < Gk.length; Qk++) {
          const kk = Gk[Qk],
            hk = kk.widthDivisor,
            ck = kk.heightDivisor;
          if ((mk.x || 0) % hk !== 0) return !1;
          if ((mk.y || 0) % ck !== 0) return !1
        }
        return !0
      },
      vk = (kk, mk, Gk) => {
        const Qk = Lk(mk),
          hk = Qk.length;
        if (void 0 !== Gk && Gk.length !== hk) throw new TypeError(`Layout must have ${hk} planes.`);
        let ck = 0;
        const xk = [],
          Hk = [];
        for (let Jk = 0; Jk < hk; Jk++) {
          const mk = Qk[Jk],
            hk = mk.sampleBytes,
            dk = mk.widthDivisor,
            Zk = mk.heightDivisor,
            jk = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (jk.sourceTop = Math.ceil(Math.trunc(kk.y || 0) / Zk), jk.sourceHeight = Math.ceil(Math.trunc(kk.height || 0) / Zk), jk.sourceLeftBytes = Math.floor(Math.trunc(kk.x || 0) / dk) * hk, jk.sourceWidthBytes = Math.floor(Math.trunc(kk.width || 0) / dk) * hk, void 0 !== Gk) {
            const kk = Gk[Jk];
            if (kk.stride < jk.sourceWidthBytes) throw new TypeError(`Stride for plane ${Jk} is too small.`);
            jk.destinationOffset = kk.offset, jk.destinationStride = kk.stride
          } else jk.destinationOffset = ck, jk.destinationStride = jk.sourceWidthBytes;
          const Mk = jk.destinationStride * jk.sourceHeight + jk.destinationOffset;
          if (Mk > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Hk.push(Mk), ck = Math.max(ck, Mk);
          for (let kk = 0; kk < Jk; kk++) {
            const mk = xk[kk];
            if (!(Hk[Jk] <= mk.destinationOffset || Hk[kk] <= jk.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          xk.push(jk)
        }
        return {
          allocationSize: ck,
          computedLayouts: xk
        }
      },
      Sk = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class uk {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Dk {
      get microsecondTimestamp() {
        return Math.trunc(Qk.v * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Qk.v * this.duration)
      }
      constructor(kk) {
        if (this._closed = !1, Ok(kk)) {
          if (null === kk.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = kk, this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = kk.numberOfFrames, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp / 1e6, this.duration = kk.numberOfFrames / kk.sampleRate
        } else if (kk instanceof uk) {
          if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), !Sk.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = kk.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = kk.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = kk.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = kk.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!kk || "object" !== typeof kk) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Sk.has(kk.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(kk.sampleRate) || kk.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(kk.numberOfChannels) || 0 === kk.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(kk?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const mk = kk.data.byteLength / (ak(kk.format) * kk.numberOfChannels);
          if (!Number.isInteger(mk)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Gk;
          if (this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = mk, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp, this.duration = mk / kk.sampleRate, kk.data instanceof ArrayBuffer) Gk = new Uint8Array(kk.data);
          else {
            if (!ArrayBuffer.isView(kk.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Gk = new Uint8Array(kk.data.buffer, kk.data.byteOffset, kk.data.byteLength)
          }
          const Qk = this.numberOfFrames * this.numberOfChannels * ak(this.format);
          if (Gk.byteLength < Qk) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Gk
        }
        dk?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(kk) {
        if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
        if (!Number.isInteger(kk.planeIndex) || kk.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== kk.format && !Sk.has(kk.format)) throw new TypeError("Invalid format.");
        if (void 0 !== kk.frameOffset && (!Number.isInteger(kk.frameOffset) || kk.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== kk.frameCount && (!Number.isInteger(kk.frameCount) || kk.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const mk = kk.format ?? this.format,
          Gk = kk.frameOffset ?? 0;
        if (Gk >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Qk = void 0 !== kk.frameCount ? kk.frameCount : this.numberOfFrames - Gk;
        if (Qk > this.numberOfFrames - Gk) throw new RangeError("frameCount out of range");
        const hk = ak(mk),
          ck = wk(mk);
        if (ck && kk.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!ck && 0 !== kk.planeIndex) throw new RangeError("planeIndex out of range");
        return (ck ? Qk : Qk * this.numberOfChannels) * hk
      }
      copyTo(kk, mk) {
        if (!(0, Qk.xb)(kk)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!mk || "object" !== typeof mk) throw new TypeError("options must be an object.");
        if (!Number.isInteger(mk.planeIndex) || mk.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== mk.format && !Sk.has(mk.format)) throw new TypeError("Invalid format.");
        if (void 0 !== mk.frameOffset && (!Number.isInteger(mk.frameOffset) || mk.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== mk.frameCount && (!Number.isInteger(mk.frameCount) || mk.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Gk,
          frameCount: hk,
          frameOffset: ck
        } = mk;
        let {
          planeIndex: xk
        } = mk, Hk = this.format;
        const Jk = Gk ?? this.format;
        if (!Jk) throw new Error("Destination format not determined");
        const dk = this.numberOfFrames,
          Zk = this.numberOfChannels,
          jk = ck ?? 0;
        if (jk >= dk) throw new RangeError("frameOffset out of range");
        const Mk = void 0 !== hk ? hk : dk - jk;
        if (Mk > dk - jk) throw new RangeError("frameCount out of range");
        const nk = ak(Jk),
          ek = wk(Jk);
        if (ek && xk >= Zk) throw new RangeError("planeIndex out of range");
        if (!ek && 0 !== xk) throw new RangeError("planeIndex out of range");
        const Xk = (ek ? Mk : Mk * Zk) * nk;
        if (kk.byteLength < Xk) throw new RangeError("Destination buffer is too small");
        const Uk = (0, Qk.hd)(kk),
          gk = Yk(Jk);
        if (Ok(this._data)) {
          if ((0, Qk.Tb)() && Zk > 2 && Jk !== Hk) return void bk(this._data, Uk, Hk, Jk, Zk, xk, jk, Mk);
          try {
            return void this._data.copyTo(kk, {
              planeIndex: xk,
              frameOffset: jk,
              frameCount: Mk,
              format: Jk
            })
          } catch (Pk) {
            if ("f32-planar" === Jk) throw Pk;
            Hk = "f32-planar"
          }
        }
        const lk = Ek(Hk),
          pk = ak(Hk),
          qk = wk(Hk);
        let Ck;
        if (this._data instanceof uk) {
          const kk = kk => {
            const mk = this._data.getDataPlane(kk);
            if (!(mk instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Gk = dk * pk * (qk ? 1 : Zk);
            if (mk.byteLength !== Gk) throw new TypeError(`Data plane ${kk} has invalid size. Expected exactly ${Gk} bytes, got ${mk.byteLength} bytes.`);
            return mk
          };
          if (qk)
            if (ek) Ck = kk(xk), xk = 0;
            else {
              Ck = new Uint8Array(dk * pk * Zk);
              for (let mk = 0; mk < Zk; mk++) {
                const Gk = kk(mk);
                Ck.set(Gk, mk * dk * pk)
              }
            }
          else Ck = kk(0)
        } else if (this._data instanceof Uint8Array) Ck = this._data;
        else if ((0, Qk.L)("f32-planar" === Hk), ek) Ck = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: xk
        })), this._data.copyTo(Ck, {
          format: "f32-planar",
          planeIndex: xk
        }), xk = 0;
        else {
          Ck = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Zk);
          for (let kk = 0; kk < Zk; kk++) this._data.copyTo(Ck.subarray(kk * dk * pk, (kk + 1) * dk * pk), {
            format: "f32-planar",
            planeIndex: kk
          })
        }
        const Rk = (0, Qk.hd)(Ck);
        for (let Qk = 0; Qk < Mk; Qk++)
          if (ek) {
            let kk;
            kk = qk ? (xk * dk + (Qk + jk)) * pk : ((Qk + jk) * Zk + xk) * pk;
            gk(Uk, Qk * nk, lk(Rk, kk))
          } else
            for (let kk = 0; kk < Zk; kk++) {
              let mk;
              mk = qk ? (kk * dk + (Qk + jk)) * pk : ((Qk + jk) * Zk + kk) * pk;
              gk(Uk, (Qk * Zk + kk) * nk, lk(Rk, mk))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof uk) {
          const kk = new Dk(this._data);
          return kk.setTimestamp(this.timestamp), kk
        }
        if (Ok(this._data)) {
          const kk = new Dk(this._data.clone());
          return kk.setTimestamp(this.timestamp), kk
        }
        return new Dk({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(kk) || kk < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(mk) || mk < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (kk > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (mk > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (mk < kk) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Gk = mk - kk,
          Qk = ak(this.format);
        let hk;
        if (wk(this.format)) {
          const mk = Gk * Qk;
          if (hk = new Uint8Array(mk * this.numberOfChannels), Gk > 0)
            for (let Qk = 0; Qk < this.numberOfChannels; Qk++) this.copyTo(hk.subarray(Qk * mk, (Qk + 1) * mk), {
              planeIndex: Qk,
              format: this.format,
              frameOffset: kk,
              frameCount: Gk
            })
        } else hk = new Uint8Array(Gk * this.numberOfChannels * Qk), Gk > 0 && this.copyTo(hk, {
          planeIndex: 0,
          format: this.format,
          frameOffset: kk,
          frameCount: Gk
        });
        return new Dk({
          data: hk,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + kk / this.sampleRate
        })
      }
      close() {
        this._closed || (dk?.unregister(this), this._data instanceof uk ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Ok(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof uk ? this._createAudioDataFromData() : Ok(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (wk(this.format)) {
          const kk = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            mk = new ArrayBuffer(kk * this.numberOfChannels);
          for (let Gk = 0; Gk < this.numberOfChannels; Gk++) this.copyTo(new Uint8Array(mk, Gk * kk, kk), {
            planeIndex: Gk,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: mk
          })
        } {
          const kk = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(kk, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: kk
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const kk = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          mk = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Gk = 0; Gk < this.numberOfChannels; Gk++) this.copyTo(mk, {
          planeIndex: Gk,
          format: "f32-planar"
        }), kk.copyToChannel(mk, Gk);
        return kk
      }
      setTimestamp(kk) {
        if (!Number.isFinite(kk)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = kk
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(kk, mk) {
        if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Gk = kk.numberOfChannels,
          Qk = kk.sampleRate,
          hk = kk.length,
          ck = Math.floor(24e4 / Gk);
        let xk = 0,
          Hk = hk;
        for (; Hk > 0;) {
          const hk = Math.min(ck, Hk),
            Jk = new Float32Array(Gk * hk);
          for (let mk = 0; mk < Gk; mk++) kk.copyFromChannel(Jk.subarray(mk * hk, (mk + 1) * hk), mk, xk);
          yield new Dk({
            format: "f32-planar",
            sampleRate: Qk,
            numberOfFrames: hk,
            numberOfChannels: Gk,
            timestamp: mk + xk / Qk,
            data: Jk
          }), xk += hk, Hk -= hk
        }
      }
      static fromAudioBuffer(kk, mk) {
        if (!(kk instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Gk = kk.numberOfChannels,
          Qk = kk.sampleRate,
          hk = kk.length,
          ck = Math.floor(24e4 / Gk);
        let xk = 0,
          Hk = hk;
        const Jk = [];
        for (; Hk > 0;) {
          const hk = Math.min(ck, Hk),
            dk = new Float32Array(Gk * hk);
          for (let mk = 0; mk < Gk; mk++) kk.copyFromChannel(dk.subarray(mk * hk, (mk + 1) * hk), mk, xk);
          const Zk = new Dk({
            format: "f32-planar",
            sampleRate: Qk,
            numberOfFrames: hk,
            numberOfChannels: Gk,
            timestamp: mk + xk / Qk,
            data: dk
          });
          Jk.push(Zk), xk += hk, Hk -= hk
        }
        return Jk
      }
    }
    const ak = kk => {
        switch (kk) {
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
      wk = kk => {
        switch (kk) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Ek = kk => {
        switch (kk) {
          case "u8":
          case "u8-planar":
            return (kk, mk) => (kk.getUint8(mk) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (kk, mk) => kk.getInt16(mk, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (kk, mk) => kk.getInt32(mk, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (kk, mk) => kk.getFloat32(mk, !0)
        }
      },
      Yk = kk => {
        switch (kk) {
          case "u8":
          case "u8-planar":
            return (kk, mk, Gk) => kk.setUint8(mk, (0, Qk._)(Math.round(128 * Gk) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (kk, mk, Gk) => kk.setInt16(mk, (0, Qk._)(Math.round(32768 * Gk), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (kk, mk, Gk) => kk.setInt32(mk, (0, Qk._)(Math.round(2147483648 * Gk), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (kk, mk, Gk) => kk.setFloat32(mk, Gk, !0)
        }
      },
      Ok = kk => "undefined" !== typeof AudioData && kk instanceof AudioData,
      Kk = kk => {
        switch (kk) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return kk
        }
      },
      bk = (kk, mk, Gk, hk, ck, xk, Hk, Jk) => {
        const dk = Ek(Gk),
          Zk = Yk(hk),
          jk = ak(Gk),
          Mk = ak(hk),
          nk = wk(Gk);
        if (wk(hk))
          if (nk) {
            const hk = new ArrayBuffer(Jk * jk),
              ck = (0, Qk.hd)(hk);
            kk.copyTo(hk, {
              planeIndex: xk,
              frameOffset: Hk,
              frameCount: Jk,
              format: Gk
            });
            for (let kk = 0; kk < Jk; kk++) {
              Zk(mk, kk * Mk, dk(ck, kk * jk))
            }
          } else {
            const hk = new ArrayBuffer(Jk * ck * jk),
              nk = (0, Qk.hd)(hk);
            kk.copyTo(hk, {
              planeIndex: 0,
              frameOffset: Hk,
              frameCount: Jk,
              format: Gk
            });
            for (let kk = 0; kk < Jk; kk++) {
              Zk(mk, kk * Mk, dk(nk, (kk * ck + xk) * jk))
            }
          }
        else if (nk) {
          const hk = new ArrayBuffer(Jk * jk),
            xk = (0, Qk.hd)(hk);
          for (let Qk = 0; Qk < ck; Qk++) {
            kk.copyTo(hk, {
              planeIndex: Qk,
              frameOffset: Hk,
              frameCount: Jk,
              format: Gk
            });
            for (let kk = 0; kk < Jk; kk++) {
              Zk(mk, (kk * ck + Qk) * Mk, dk(xk, kk * jk))
            }
          }
        } else {
          const hk = new ArrayBuffer(Jk * ck * jk),
            xk = (0, Qk.hd)(hk);
          kk.copyTo(hk, {
            planeIndex: 0,
            frameOffset: Hk,
            frameCount: Jk,
            format: Gk
          });
          for (let kk = 0; kk < Jk; kk++)
            for (let Gk = 0; Gk < ck; Gk++) {
              const Qk = kk * ck + Gk;
              Zk(mk, Qk * Mk, dk(xk, Qk * jk))
            }
        }
      },
      tk = (kk, mk) => {
        const Gk = kk.allocationSize({
            format: mk,
            planeIndex: 0
          }),
          Qk = new ArrayBuffer(Gk);
        return kk.copyTo(Qk, {
          format: mk,
          planeIndex: 0
        }), new Dk({
          data: Qk,
          format: mk,
          numberOfChannels: kk.numberOfChannels,
          sampleRate: kk.sampleRate,
          timestamp: kk.timestamp,
          duration: kk.duration
        })
      }
  },
  42959: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      f: () => dk,
      g: () => ck,
      j: () => Jk
    });
    const Qk = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      hk = /^WEBVTT(.|\n)*?\n{2}/,
      ck = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class xk {
      constructor(kk) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = kk
      }
      parse(kk) {
        let mk;
        if (kk = kk.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Qk.lastIndex = 0, !this.preambleText) {
          if (!hk.test(kk)) throw new Error("WebVTT preamble incorrect.");
          mk = Qk.exec(kk);
          const Gk = kk.slice(0, mk?.index ?? kk.length).trimEnd();
          if (!Gk) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Gk, mk && (kk = kk.slice(mk.index), Qk.lastIndex = 0)
        }
        for (; mk = Qk.exec(kk);) {
          const Gk = kk.slice(0, mk.index),
            hk = mk[1],
            ck = mk.index + mk[0].length,
            xk = kk.indexOf("\n", ck) + 1,
            Hk = kk.slice(ck, xk).trim();
          let dk = kk.indexOf("\n\n", ck); - 1 === dk && (dk = kk.length);
          const Zk = Jk(mk[2]),
            jk = Jk(mk[3]) - Zk,
            Mk = kk.slice(xk, dk).trim();
          kk = kk.slice(dk).trimStart(), Qk.lastIndex = 0;
          const nk = {
              timestamp: Zk / 1e3,
              duration: jk / 1e3,
              text: Mk,
              identifier: hk,
              settings: Hk,
              notes: Gk
            },
            ek = {};
          this.preambleEmitted || (ek.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(nk, ek)
        }
      }
    }
    const Hk = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Jk = kk => {
        const mk = Hk.exec(kk);
        if (!mk) throw new Error("Expected match.");
        return 36e5 * Number(mk[1] || "0") + 6e4 * Number(mk[2]) + 1e3 * Number(mk[3]) + Number(mk[4])
      },
      dk = kk => {
        const mk = Math.floor(kk / 36e5),
          Gk = Math.floor(kk % 36e5 / 6e4),
          Qk = Math.floor(kk % 6e4 / 1e3),
          hk = kk % 1e3;
        return mk.toString().padStart(2, "0") + ":" + Gk.toString().padStart(2, "0") + ":" + Qk.toString().padStart(2, "0") + "." + hk.toString().padStart(3, "0")
      }
  },
  42971: (kk, mk, Gk) => {
    var Qk;
    Gk.d(mk, {
      c: () => dk,
      f: () => Zk,
      j: () => Mk,
      n: () => xk
    });
    var hk = Gk(42978),
      ck = Gk(42900);
    "undefined" !== typeof(Qk || (Qk = Gk.t(hk, 2))) && (Qk || (Qk = Gk.t(hk, 2)));
    class xk extends ck.l {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(kk) {
        !1 !== this._monotonicity && (this._monotonicity = kk)
      }
      _dispatchWrite(kk, mk) {
        this.onwrite?.(kk, mk), this._emit("write", {
          start: kk,
          end: mk
        })
      }
      slice(kk) {
        if (!Number.isInteger(kk) || kk < 0) throw new TypeError("offset must be a non-negative integer.");
        return new jk(this, kk)
      }
    }
    const Hk = 65536,
      Jk = 2 ** 32;
    class dk extends xk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !kk || "object" !== typeof kk) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = kk, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Hk, {
            maxByteLength: Jk
          })
        } catch {
          this._buffer = new ArrayBuffer(Hk), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Hk);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(kk) {
        let mk = this._buffer.byteLength;
        for (; mk < kk;) mk *= 2;
        if (mk !== this._buffer.byteLength) {
          if (mk > Jk) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(mk);
          else {
            const kk = new ArrayBuffer(mk),
              Gk = new Uint8Array(kk);
            Gk.set(this._bytes, 0), this._buffer = kk, this._bytes = Gk
          }
        }
      }
      _start() {}
      _write(kk, mk) {
        this._ensureSize(mk + kk.byteLength), this._bytes.set(kk, mk), this._maxPos = Math.max(this._maxPos, mk + kk.byteLength), this._dispatchWrite(mk, mk + kk.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(kk, mk) {
        return this._bytes.slice(kk, mk)
      }
    }
    class Zk extends xk {
      _start() {}
      _write(kk, mk) {
        this._dispatchWrite(mk, mk + kk.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class jk extends xk {
      constructor(kk, mk) {
        super(), this._baseTarget = kk, this._offset = mk
      }
      _start() {}
      _write(kk, mk) {
        this._baseTarget._write(kk, this._offset + mk), this._dispatchWrite(mk, mk + kk.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(kk) {
        super._setMonotonicity(kk), this._baseTarget._setMonotonicity(kk)
      }
    }
    class Mk {
      constructor(kk, mk) {
        if (this.rootPath = kk, this.getTarget = mk, "string" !== typeof kk) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof mk) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42951: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk
    });
    const Qk = "Mediabunny v1.61.3"
  },
  42964: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(42900);
    class hk {
      constructor(kk, mk) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, kk._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = kk, kk._setMonotonicity(mk), kk._writerAcquired = !0
      }
      start() {
        (0, Qk.L)(!this.started), this.target._start(), this.started = !0
      }
      write(kk) {
        (0, Qk.L)(this.started && !this.finalized), this.maybeTrackWrites(kk), this.target._write(kk, this.pos), this.pos += kk.byteLength
      }
      seek(kk) {
        this.pos = kk
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Qk.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Qk.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(kk) {
        if (!this.trackedWrites) return;
        let mk = this.getPos();
        if (mk < this.trackedStart) {
          if (mk + kk.byteLength <= this.trackedStart) return;
          kk = kk.subarray(this.trackedStart - mk), mk = 0
        }
        const Gk = mk + kk.byteLength - this.trackedStart;
        let Qk = this.trackedWrites.byteLength;
        for (; Qk < Gk;) Qk *= 2;
        if (Qk !== this.trackedWrites.byteLength) {
          const kk = new Uint8Array(Qk);
          kk.set(this.trackedWrites, 0), this.trackedWrites = kk
        }
        this.trackedWrites.set(kk, mk - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, mk + kk.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const kk = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, kk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);