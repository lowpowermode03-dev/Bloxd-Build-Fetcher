/*! For license information please see bh5xp.299.d9dbe6f5.chunk.js.LICENSE.txt */
export const id = 299;
export const ids = [299];
export const modules = {
  42814: (tt, rt, Bt) => {
    function kt() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function St(tt) {
      return tt instanceof Uint8Array && (!kt() || !Buffer.isBuffer(tt))
    }

    function Nt(tt) {
      return tt instanceof ArrayBuffer
    }

    function gt(tt) {
      return !!kt() && Buffer.isBuffer(tt)
    }
    var Lt = Bt(42817).d,
      Yt = Bt(42825).b,
      Dt = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    rt.c = function(tt) {
      if (!St(tt) && !Nt(tt) && !gt(tt)) throw new TypeError(Dt);
      var rt = !1,
        Bt = !1;
      St(tt) ? rt = !0 : Nt(tt) && (Bt = !0, tt = new Uint8Array(tt));
      var kt, Lt, dt, xt = new Yt(tt),
        nt = xt.maxCompressedLength();
      if (rt ? (kt = new Uint8Array(nt), dt = xt.compressToBuffer(kt)) : Bt ? (kt = new ArrayBuffer(nt), Lt = new Uint8Array(kt), dt = xt.compressToBuffer(Lt)) : (kt = Buffer.alloc(nt), dt = xt.compressToBuffer(kt)), !kt.slice) {
        var Ut = new Uint8Array(Array.prototype.slice.call(kt, 0, dt));
        if (rt) return Ut;
        if (Bt) return Ut.buffer;
        throw new Error("Not implemented")
      }
      return kt.slice(0, dt)
    }
  },
  42825: (tt, rt) => {
    var Bt = new Array(15);

    function kt(tt, rt) {
      return 506832829 * tt >>> rt
    }

    function St(tt, rt) {
      return tt[rt] + (tt[rt + 1] << 8) + (tt[rt + 2] << 16) + (tt[rt + 3] << 24)
    }

    function Nt(tt, rt, Bt) {
      return tt[rt] === tt[Bt] && tt[rt + 1] === tt[Bt + 1] && tt[rt + 2] === tt[Bt + 2] && tt[rt + 3] === tt[Bt + 3]
    }

    function gt(tt, rt, Bt, kt, St) {
      return Bt <= 60 ? (kt[St] = Bt - 1 << 2, St += 1) : Bt < 256 ? (kt[St] = 240, kt[St + 1] = Bt - 1, St += 2) : (kt[St] = 244, kt[St + 1] = Bt - 1 & 255, kt[St + 2] = Bt - 1 >>> 8, St += 3),
        function(tt, rt, Bt, kt, St) {
          var Nt;
          for (Nt = 0; Nt < St; Nt++) Bt[kt + Nt] = tt[rt + Nt]
        }(tt, rt, kt, St, Bt), St + Bt
    }

    function Lt(tt, rt, Bt, kt) {
      return kt < 12 && Bt < 2048 ? (tt[rt] = 1 + (kt - 4 << 2) + (Bt >>> 8 << 5), tt[rt + 1] = 255 & Bt, rt + 2) : (tt[rt] = 2 + (kt - 1 << 2), tt[rt + 1] = 255 & Bt, tt[rt + 2] = Bt >>> 8, rt + 3)
    }

    function Yt(tt, rt, Bt, kt) {
      for (; kt >= 68;) rt = Lt(tt, rt, Bt, 64), kt -= 64;
      return kt > 64 && (rt = Lt(tt, rt, Bt, 60), kt -= 60), Lt(tt, rt, Bt, kt)
    }

    function Dt(tt, rt, Lt, Dt, dt) {
      for (var xt = 1; 1 << xt <= Lt && xt <= 14;) xt += 1;
      var nt = 32 - (xt -= 1);
      "undefined" === typeof Bt[xt] && (Bt[xt] = new Uint16Array(1 << xt));
      var Ut, Mt = Bt[xt];
      for (Ut = 0; Ut < Mt.length; Ut++) Mt[Ut] = 0;
      var it, Wt, ft, Kt, Zt, Xt, Qt, wt, ht, Ot, jt = rt + Lt,
        Pt = rt,
        ct = rt,
        bt = !0;
      if (Lt >= 15)
        for (it = jt - 15, ft = kt(St(tt, rt += 1), nt); bt;) {
          Xt = 32, Kt = rt;
          do {
            if (Wt = ft, Qt = Xt >>> 5, Xt += 1, Kt = (rt = Kt) + Qt, rt > it) {
              bt = !1;
              break
            }
            ft = kt(St(tt, Kt), nt), Zt = Pt + Mt[Wt], Mt[Wt] = rt - Pt
          } while (!Nt(tt, rt, Zt));
          if (!bt) break;
          dt = gt(tt, ct, rt - ct, Dt, dt);
          do {
            for (wt = rt, ht = 4; rt + ht < jt && tt[rt + ht] === tt[Zt + ht];) ht += 1;
            if (rt += ht, dt = Yt(Dt, dt, wt - Zt, ht), ct = rt, rt >= it) {
              bt = !1;
              break
            }
            Mt[kt(St(tt, rt - 1), nt)] = rt - 1 - Pt, Zt = Pt + Mt[Ot = kt(St(tt, rt), nt)], Mt[Ot] = rt - Pt
          } while (Nt(tt, rt, Zt));
          if (!bt) break;
          ft = kt(St(tt, rt += 1), nt)
        }
      return ct < jt && (dt = gt(tt, ct, jt - ct, Dt, dt)), dt
    }

    function dt(tt) {
      this.array = tt
    }
    dt.prototype.maxCompressedLength = function() {
      var tt = this.array.length;
      return 32 + tt + Math.floor(tt / 6)
    }, dt.prototype.compressToBuffer = function(tt) {
      var rt, Bt = this.array,
        kt = Bt.length,
        St = 0,
        Nt = 0;
      for (Nt = function(tt, rt, Bt) {
          do {
            rt[Bt] = 127 & tt, (tt >>>= 7) > 0 && (rt[Bt] += 128), Bt += 1
          } while (tt > 0);
          return Bt
        }(kt, tt, Nt); St < kt;) Nt = Dt(Bt, St, rt = Math.min(kt - St, 65536), tt, Nt), St += rt;
      return Nt
    }, rt.b = dt
  },
  42817: (tt, rt) => {
    var Bt = [0, 255, 65535, 16777215, 4294967295];

    function kt(tt, rt, Bt, kt, St) {
      var Nt;
      for (Nt = 0; Nt < St; Nt++) Bt[kt + Nt] = tt[rt + Nt]
    }

    function St(tt, rt, Bt, kt) {
      var St;
      for (St = 0; St < kt; St++) tt[rt + St] = tt[rt - Bt + St]
    }

    function Nt(tt) {
      this.array = tt, this.pos = 0
    }
    Nt.prototype.readUncompressedLength = function() {
      for (var tt, rt, Bt = 0, kt = 0; kt < 32 && this.pos < this.array.length;) {
        if (tt = this.array[this.pos], this.pos += 1, (rt = 127 & tt) << kt >>> kt !== rt) return -1;
        if (Bt |= rt << kt, tt < 128) return Bt;
        kt += 7
      }
      return -1
    }, Nt.prototype.uncompressToBuffer = function(tt) {
      for (var rt, Nt, gt, Lt, Yt = this.array, Dt = Yt.length, dt = this.pos, xt = 0; dt < Yt.length;)
        if (rt = Yt[dt], dt += 1, 0 === (3 & rt)) {
          if ((Nt = 1 + (rt >>> 2)) > 60) {
            if (dt + 3 >= Dt) return !1;
            gt = Nt - 60, Nt = 1 + ((Nt = Yt[dt] + (Yt[dt + 1] << 8) + (Yt[dt + 2] << 16) + (Yt[dt + 3] << 24)) & Bt[gt]), dt += gt
          }
          if (dt + Nt > Dt) return !1;
          kt(Yt, dt, tt, xt, Nt), dt += Nt, xt += Nt
        } else {
          switch (3 & rt) {
            case 1:
              Nt = 4 + (rt >>> 2 & 7), Lt = Yt[dt] + (rt >>> 5 << 8), dt += 1;
              break;
            case 2:
              if (dt + 1 >= Dt) return !1;
              Nt = 1 + (rt >>> 2), Lt = Yt[dt] + (Yt[dt + 1] << 8), dt += 2;
              break;
            case 3:
              if (dt + 3 >= Dt) return !1;
              Nt = 1 + (rt >>> 2), Lt = Yt[dt] + (Yt[dt + 1] << 8) + (Yt[dt + 2] << 16) + (Yt[dt + 3] << 24), dt += 4
          }
          if (0 === Lt || Lt > xt) return !1;
          St(tt, xt, Lt, Nt), xt += Nt
        } return !0
    }, rt.d = Nt
  },
  41596: tt => {
    tt.exports = function(tt, rt, Bt, kt) {
      var St = self || window;
      try {
        try {
          var Nt;
          try {
            Nt = new St.Blob([tt])
          } catch (Dt) {
            (Nt = new(St.BlobBuilder || St.WebKitBlobBuilder || St.MozBlobBuilder || St.MSBlobBuilder)).append(tt), Nt = Nt.getBlob()
          }
          var gt = St.URL || St.webkitURL,
            Lt = gt.createObjectURL(Nt),
            Yt = new St[rt](Lt, Bt);
          return gt.revokeObjectURL(Lt), Yt
        } catch (Dt) {
          return new St[rt]("data:application/javascript,".concat(encodeURIComponent(tt)), Bt)
        }
      } catch (Dt) {
        if (!kt) throw Error("Inline worker is not supported");
        return new St[rt](kt, Bt)
      }
    }
  },
  42976: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => St,
      l: () => Dt,
      n: () => Ut,
      q: () => gt,
      u: () => Mt
    });
    var kt = Bt(42982);
    const St = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      Nt = [-1, 1, 2, 3, 4, 5, 6, 8],
      gt = tt => {
        if (!tt || tt.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const rt = new kt.c(tt),
          Bt = Lt(rt),
          {
            frequencyIndex: St,
            sampleRate: gt
          } = Yt(rt),
          Dt = rt.readBits(4);
        let dt = null;
        Dt >= 1 && Dt <= 7 && (dt = Nt[Dt]);
        let xt = Bt,
          nt = !1,
          Ut = gt;
        if (5 === Bt || 29 === Bt) nt = 29 === Bt, Ut = Yt(rt).sampleRate, xt = Lt(rt), 22 === xt && rt.skipBits(4);
        else
          for (; rt.getBitsLeft() > 15;) {
            const tt = rt.pos;
            if (695 === rt.readBits(11)) {
              5 === Lt(rt) && rt.readBits(1) && (Ut = Yt(rt).sampleRate, rt.getBitsLeft() > 11 && 1352 === rt.readBits(11) && (nt = !!rt.readBits(1)));
              break
            }
            rt.pos = tt + 1
          }
        return null !== dt && dt > 1 && (nt = !1), {
          objectType: Bt,
          coreObjectType: xt,
          frequencyIndex: St,
          channelConfiguration: Dt,
          outputSampleRate: Ut,
          outputNumberOfChannels: nt && 1 === dt ? 2 : dt
        }
      },
      Lt = tt => {
        const rt = tt.readBits(5);
        return 31 === rt ? 32 + tt.readBits(6) : rt
      },
      Yt = tt => {
        const rt = tt.readBits(4);
        return 15 === rt ? {
          frequencyIndex: rt,
          sampleRate: tt.readBits(24)
        } : {
          frequencyIndex: rt,
          sampleRate: rt < St.length ? St[rt] : null
        }
      },
      Dt = tt => {
        const rt = 5 === tt.objectType || 29 === tt.objectType,
          Bt = 29 === tt.objectType,
          St = rt ? tt.outputSampleRate / 2 : tt.outputSampleRate,
          gt = Bt ? 1 : tt.outputNumberOfChannels,
          Lt = Nt.indexOf(gt);
        if (-1 === Lt) throw new TypeError(`Unsupported number of channels: ${tt.outputNumberOfChannels}`);
        let Yt = 16;
        tt.objectType >= 32 && (Yt += 6), 15 === nt(St) && (Yt += 24), rt && (Yt += 9, 15 === nt(tt.outputSampleRate) && (Yt += 24));
        const Dt = Math.ceil(Yt / 8),
          Ut = new Uint8Array(Dt),
          Mt = new kt.c(Ut);
        return dt(Mt, tt.objectType), xt(Mt, St), Mt.writeBits(4, Lt), rt && (xt(Mt, tt.outputSampleRate), dt(Mt, 2)), Mt.writeBits(3, 0), Ut
      },
      dt = (tt, rt) => {
        rt < 32 ? tt.writeBits(5, rt) : (tt.writeBits(5, 31), tt.writeBits(6, rt - 32))
      },
      xt = (tt, rt) => {
        const Bt = nt(rt);
        tt.writeBits(4, Bt), 15 === Bt && tt.writeBits(24, rt)
      },
      nt = tt => {
        const rt = St.indexOf(tt);
        return -1 === rt ? 15 : rt
      },
      Ut = tt => {
        const rt = new Uint8Array(7),
          Bt = new kt.c(rt),
          {
            coreObjectType: St,
            frequencyIndex: Nt,
            channelConfiguration: gt
          } = tt,
          Lt = St - 1;
        return Bt.writeBits(12, 4095), Bt.writeBits(1, 0), Bt.writeBits(2, 0), Bt.writeBits(1, 1), Bt.writeBits(2, Lt), Bt.writeBits(4, Nt), Bt.writeBits(1, 0), Bt.writeBits(3, gt), Bt.writeBits(1, 0), Bt.writeBits(1, 0), Bt.writeBits(1, 0), Bt.writeBits(1, 0), Bt.skipBits(13), Bt.writeBits(11, 2047), Bt.writeBits(2, 0), {
          header: rt,
          bitstream: Bt
        }
      },
      Mt = (tt, rt) => {
        tt.pos = 30, tt.writeBits(13, rt)
      }
  },
  42982: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    class kt {
      constructor(tt) {
        this.bytes = tt, this.pos = 0
      }
      seekToByte(tt) {
        this.pos = 8 * tt
      }
      readBit() {
        const tt = Math.floor(this.pos / 8),
          rt = this.bytes[tt] ?? 0,
          Bt = 7 - (7 & this.pos),
          kt = (rt & 1 << Bt) >> Bt;
        return this.pos++, kt
      }
      readBits(tt) {
        if (1 === tt) return this.readBit();
        let rt = 0;
        for (let Bt = 0; Bt < tt; Bt++) rt <<= 1, rt |= this.readBit();
        return rt
      }
      writeBits(tt, rt) {
        const Bt = this.pos + tt;
        for (let kt = this.pos; kt < Bt; kt++) {
          const tt = Math.floor(kt / 8);
          let St = this.bytes[tt];
          const Nt = 7 - (7 & kt);
          St &= ~(1 << Nt), St |= (rt & 1 << Bt - kt - 1) >> Bt - kt - 1 << Nt, this.bytes[tt] = St
        }
        this.pos = Bt
      }
      copyBits(tt, rt) {
        let Bt = 0;
        for (; Bt < tt - 7; Bt += 8) this.writeBits(8, rt.readBits(8));
        const kt = tt - Bt;
        kt > 0 && this.writeBits(kt, rt.readBits(kt))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const tt = this.pos / 8,
          rt = this.bytes[tt] ?? 0;
        return this.pos += 8, rt
      }
      skipBits(tt) {
        this.pos += tt
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const tt = new kt(this.bytes);
        return tt.pos = this.pos, tt
      }
    }
  },
  43e3: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => tr,
      h: () => Yt,
      k: () => rr,
      o: () => Gt,
      q: () => Dt,
      t: () => lt,
      w: () => ir,
      z: () => ft,
      B: () => Kt,
      E: () => Rt,
      F: () => Qt,
      J: () => Tt,
      M: () => It,
      R: () => zt,
      P: () => Zt,
      S: () => ct,
      U: () => Mt,
      W: () => Pt,
      X: () => At,
      Z: () => nt,
      $: () => Ut,
      ab: () => Et,
      db: () => nr,
      eb: () => kr,
      gb: () => vt,
      hb: () => ot,
      ib: () => Ht,
      kb: () => Xt,
      nb: () => Vt
    });
    var kt = Bt(42991),
      St = Bt(42958),
      Nt = Bt(43007);
    const gt = [48e3, 44100, 32e3],
      Lt = [24e3, 22050, 16e3];
    var Yt, Dt, dt = Bt(42982),
      xt = Bt(43009);
    ! function(tt) {
      tt[tt.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", tt[tt.SLICE_DPA = 2] = "SLICE_DPA", tt[tt.SLICE_DPB = 3] = "SLICE_DPB", tt[tt.SLICE_DPC = 4] = "SLICE_DPC", tt[tt.IDR = 5] = "IDR", tt[tt.SEI = 6] = "SEI", tt[tt.SPS = 7] = "SPS", tt[tt.PPS = 8] = "PPS", tt[tt.AUD = 9] = "AUD", tt[tt.SPS_EXT = 13] = "SPS_EXT"
    }(Yt || (Yt = {})),
    function(tt) {
      tt[tt.RASL_N = 8] = "RASL_N", tt[tt.RASL_R = 9] = "RASL_R", tt[tt.BLA_W_LP = 16] = "BLA_W_LP", tt[tt.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", tt[tt.VPS_NUT = 32] = "VPS_NUT", tt[tt.SPS_NUT = 33] = "SPS_NUT", tt[tt.PPS_NUT = 34] = "PPS_NUT", tt[tt.AUD_NUT = 35] = "AUD_NUT", tt[tt.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", tt[tt.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Dt || (Dt = {}));
    const nt = function*(tt) {
        let rt = 0,
          Bt = -1;
        for (; rt < tt.length - 2;) {
          const kt = tt.indexOf(0, rt);
          if (-1 === kt || kt >= tt.length - 2) break;
          rt = kt;
          let St = 0;
          rt + 3 < tt.length && 0 === tt[rt + 1] && 0 === tt[rt + 2] && 1 === tt[rt + 3] ? St = 4 : 0 === tt[rt + 1] && 1 === tt[rt + 2] && (St = 3), 0 !== St ? (-1 !== Bt && rt > Bt && (yield {
            offset: Bt,
            length: rt - Bt
          }), Bt = rt + St, rt = Bt) : rt++
        } - 1 !== Bt && Bt < tt.length && (yield {
          offset: Bt,
          length: tt.length - Bt
        })
      },
      Ut = function*(tt, rt) {
        let Bt = 0;
        const kt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
        for (; Bt + rt <= tt.length;) {
          let tt;
          1 === rt ? tt = kt.getUint8(Bt) : 2 === rt ? tt = kt.getUint16(Bt, !1) : 3 === rt ? tt = (0, St.pb)(kt, Bt, !1) : ((0, St.L)(4 === rt), tt = kt.getUint32(Bt, !1)), Bt += rt, yield {
            offset: Bt,
            length: tt
          }, Bt += tt
        }
      },
      Mt = tt => 31 & tt,
      it = tt => {
        const rt = [],
          Bt = tt.length;
        for (let kt = 0; kt < Bt; kt++) kt + 2 < Bt && 0 === tt[kt] && 0 === tt[kt + 1] && 3 === tt[kt + 2] ? (rt.push(0, 0), kt += 2) : rt.push(tt[kt]);
        return new Uint8Array(rt)
      },
      Wt = new Uint8Array([0, 0, 0, 1]),
      ft = tt => {
        const rt = tt.reduce(((tt, rt) => tt + Wt.byteLength + rt.byteLength), 0),
          Bt = new Uint8Array(rt);
        let kt = 0;
        for (const St of tt) Bt.set(Wt, kt), kt += Wt.byteLength, Bt.set(St, kt), kt += St.byteLength;
        return Bt
      },
      Kt = (tt, rt) => {
        const Bt = tt.reduce(((tt, Bt) => tt + rt + Bt.byteLength), 0),
          kt = new Uint8Array(Bt);
        let Nt = 0;
        for (const gt of tt) {
          const tt = new DataView(kt.buffer, kt.byteOffset, kt.byteLength);
          switch (rt) {
            case 1:
              tt.setUint8(Nt, gt.byteLength);
              break;
            case 2:
              tt.setUint16(Nt, gt.byteLength, !1);
              break;
            case 3:
              (0, St.Pc)(tt, Nt, gt.byteLength, !1);
              break;
            case 4:
              tt.setUint32(Nt, gt.byteLength, !1)
          }
          Nt += rt, kt.set(gt, Nt), Nt += gt.byteLength
        }
        return kt
      },
      Zt = tt => {
        try {
          const rt = [],
            Bt = [],
            kt = [];
          for (const St of nt(tt)) {
            const Nt = tt.subarray(St.offset, St.offset + St.length),
              gt = Mt(Nt[0]);
            gt === Yt.SPS ? rt.push(Nt) : gt === Yt.PPS ? Bt.push(Nt) : gt === Yt.SPS_EXT && kt.push(Nt)
          }
          if (0 === rt.length) return null;
          if (0 === Bt.length) return null;
          const Nt = rt[0],
            gt = ht(Nt);
          (0, St.L)(null !== gt);
          const Lt = 100 === gt.profileIdc || 110 === gt.profileIdc || 122 === gt.profileIdc || 144 === gt.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: gt.profileIdc,
            profileCompatibility: gt.constraintFlags,
            avcLevelIndication: gt.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: rt,
            pictureParameterSets: Bt,
            chromaFormat: Lt ? gt.chromaFormatIdc : null,
            bitDepthLumaMinus8: Lt ? gt.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Lt ? gt.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Lt ? kt : null
          }
        } catch (rt) {
          return Nt.b._error("Error building AVC Decoder Configuration Record:", rt), null
        }
      },
      Xt = tt => {
        const rt = [];
        rt.push(tt.configurationVersion), rt.push(tt.avcProfileIndication), rt.push(tt.profileCompatibility), rt.push(tt.avcLevelIndication), rt.push(252 | 3 & tt.lengthSizeMinusOne), rt.push(224 | 31 & tt.sequenceParameterSets.length);
        for (const Bt of tt.sequenceParameterSets) {
          const tt = Bt.byteLength;
          rt.push(tt >> 8), rt.push(255 & tt);
          for (let kt = 0; kt < tt; kt++) rt.push(Bt[kt])
        }
        rt.push(tt.pictureParameterSets.length);
        for (const Bt of tt.pictureParameterSets) {
          const tt = Bt.byteLength;
          rt.push(tt >> 8), rt.push(255 & tt);
          for (let kt = 0; kt < tt; kt++) rt.push(Bt[kt])
        }
        if ((100 === tt.avcProfileIndication || 110 === tt.avcProfileIndication || 122 === tt.avcProfileIndication || 144 === tt.avcProfileIndication) && null !== tt.chromaFormat) {
          (0, St.L)(null !== tt.bitDepthLumaMinus8), (0, St.L)(null !== tt.bitDepthChromaMinus8), (0, St.L)(null !== tt.sequenceParameterSetExt), rt.push(252 | 3 & tt.chromaFormat), rt.push(248 | 7 & tt.bitDepthLumaMinus8), rt.push(248 | 7 & tt.bitDepthChromaMinus8), rt.push(tt.sequenceParameterSetExt.length);
          for (const Bt of tt.sequenceParameterSetExt) {
            const tt = Bt.byteLength;
            rt.push(tt >> 8), rt.push(255 & tt);
            for (let kt = 0; kt < tt; kt++) rt.push(Bt[kt])
          }
        }
        return new Uint8Array(rt)
      },
      Qt = tt => {
        try {
          const rt = (0, St.Vc)(tt);
          let Bt = 0;
          const kt = rt.getUint8(Bt++),
            Nt = rt.getUint8(Bt++),
            gt = rt.getUint8(Bt++),
            Lt = rt.getUint8(Bt++),
            Yt = 3 & rt.getUint8(Bt++),
            Dt = 31 & rt.getUint8(Bt++),
            dt = [];
          for (let St = 0; St < Dt; St++) {
            const kt = rt.getUint16(Bt, !1);
            Bt += 2, dt.push(tt.subarray(Bt, Bt + kt)), Bt += kt
          }
          const xt = rt.getUint8(Bt++),
            nt = [];
          for (let St = 0; St < xt; St++) {
            const kt = rt.getUint16(Bt, !1);
            Bt += 2, nt.push(tt.subarray(Bt, Bt + kt)), Bt += kt
          }
          const Ut = {
            configurationVersion: kt,
            avcProfileIndication: Nt,
            profileCompatibility: gt,
            avcLevelIndication: Lt,
            lengthSizeMinusOne: Yt,
            sequenceParameterSets: dt,
            pictureParameterSets: nt,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === Nt || 110 === Nt || 122 === Nt || 144 === Nt) && Bt + 4 <= tt.length) {
            const kt = 3 & rt.getUint8(Bt++),
              St = 7 & rt.getUint8(Bt++),
              Nt = 7 & rt.getUint8(Bt++),
              gt = rt.getUint8(Bt++);
            Ut.chromaFormat = kt, Ut.bitDepthLumaMinus8 = St, Ut.bitDepthChromaMinus8 = Nt;
            const Lt = [];
            for (let Yt = 0; Yt < gt; Yt++) {
              const kt = rt.getUint16(Bt, !1);
              Bt += 2, Lt.push(tt.subarray(Bt, Bt + kt)), Bt += kt
            }
            Ut.sequenceParameterSetExt = Lt
          }
          return Ut
        } catch (rt) {
          return Nt.b._error("Error deserializing AVC Decoder Configuration Record:", rt), null
        }
      },
      wt = {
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
      ht = tt => {
        try {
          const rt = it(tt),
            Bt = new dt.c(rt);
          Bt.skipBits(1), Bt.skipBits(2);
          if (7 !== Bt.readBits(5)) return null;
          const Nt = Bt.readAlignedByte(),
            gt = Bt.readAlignedByte(),
            Lt = Bt.readAlignedByte();
          (0, St.oc)(Bt);
          let Yt = 1,
            Dt = 0,
            xt = 0,
            nt = 0;
          if (100 === Nt || 110 === Nt || 122 === Nt || 244 === Nt || 44 === Nt || 83 === Nt || 86 === Nt || 118 === Nt || 128 === Nt) {
            Yt = (0, St.oc)(Bt), 3 === Yt && (nt = Bt.readBits(1)), Dt = (0, St.oc)(Bt), xt = (0, St.oc)(Bt), Bt.skipBits(1);
            if (Bt.readBits(1))
              for (let tt = 0; tt < (3 !== Yt ? 8 : 12); tt++) {
                if (Bt.readBits(1)) {
                  const rt = tt < 6 ? 16 : 64;
                  let kt = 8,
                    Nt = 8;
                  for (let tt = 0; tt < rt; tt++) {
                    if (0 !== Nt) {
                      Nt = (kt + (0, St.sc)(Bt) + 256) % 256
                    }
                    kt = 0 === Nt ? kt : Nt
                  }
                }
              }
          }(0, St.oc)(Bt);
          const Ut = (0, St.oc)(Bt);
          if (0 === Ut)(0, St.oc)(Bt);
          else if (1 === Ut) {
            Bt.skipBits(1), (0, St.sc)(Bt), (0, St.sc)(Bt);
            const tt = (0, St.oc)(Bt);
            for (let rt = 0; rt < tt; rt++)(0, St.sc)(Bt)
          }(0, St.oc)(Bt), Bt.skipBits(1);
          const Mt = (0, St.oc)(Bt),
            Wt = (0, St.oc)(Bt),
            ft = 16 * (Mt + 1),
            Kt = 16 * (Wt + 1);
          let Zt = ft,
            Xt = Kt;
          const Qt = Bt.readBits(1);
          Qt || Bt.skipBits(1), Bt.skipBits(1);
          if (Bt.readBits(1)) {
            const tt = (0, St.oc)(Bt),
              rt = (0, St.oc)(Bt),
              kt = (0, St.oc)(Bt),
              Nt = (0, St.oc)(Bt);
            let gt, Lt;
            if (0 === (0 === nt ? Yt : 0)) gt = 1, Lt = 2 - Qt;
            else {
              gt = 3 === Yt ? 1 : 2, Lt = (1 === Yt ? 2 : 1) * (2 - Qt)
            }
            Zt -= gt * (tt + rt), Xt -= Lt * (kt + Nt)
          }
          let ht = 2,
            jt = 2,
            Pt = 2,
            ct = 0,
            bt = {
              num: 1,
              den: 1
            },
            mt = null,
            yt = null,
            Ft = null,
            pt = null;
          const st = Bt.pos;
          if (Bt.readBits(1)) {
            if (Bt.readBits(1)) {
              const tt = Bt.readBits(8);
              if (255 === tt) bt = {
                num: Bt.readBits(16),
                den: Bt.readBits(16)
              };
              else {
                const rt = wt[tt];
                rt && (bt = rt)
              }
            }
            Bt.readBits(1) && Bt.skipBits(1);
            if (Bt.readBits(1)) {
              Bt.skipBits(3), ct = Bt.readBits(1);
              Bt.readBits(1) && (ht = Bt.readBits(8), jt = Bt.readBits(8), Pt = Bt.readBits(8))
            }
            Bt.readBits(1) && ((0, St.oc)(Bt), (0, St.oc)(Bt));
            Bt.readBits(1) && (Bt.skipBits(32), Bt.skipBits(32), Bt.skipBits(1));
            const tt = Bt.readBits(1);
            tt && Ot(Bt);
            const rt = Bt.readBits(1);
            rt && Ot(Bt), (tt || rt) && Bt.skipBits(1), Bt.skipBits(1), Ft = Bt.pos, pt = Bt.readBits(1), pt && (Bt.skipBits(1), (0, St.oc)(Bt), (0, St.oc)(Bt), (0, St.oc)(Bt), (0, St.oc)(Bt), mt = (0, St.oc)(Bt), yt = (0, St.oc)(Bt))
          }
          if (null === mt) {
            (0, St.L)(null === yt);
            if (44 !== Nt && 86 !== Nt && 100 !== Nt && 110 !== Nt && 122 !== Nt && 244 !== Nt || !(16 & gt)) {
              const tt = Mt + 1,
                rt = (2 - Qt) * (Wt + 1),
                Bt = kt.f.find((tt => tt.level >= Lt)) ?? (0, St.Xb)(kt.f),
                Nt = Math.min(Math.floor(Bt.maxDpbMbs / (tt * rt)), 16);
              mt = Nt, yt = Nt
            } else mt = 0, yt = 0
          }
          return (0, St.L)(null !== yt), {
            emulationUnpreventedBytes: rt,
            profileIdc: Nt,
            constraintFlags: gt,
            levelIdc: Lt,
            frameMbsOnlyFlag: Qt,
            chromaFormatIdc: Yt,
            bitDepthLumaMinus8: Dt,
            bitDepthChromaMinus8: xt,
            codedWidth: ft,
            codedHeight: Kt,
            displayWidth: Zt,
            displayHeight: Xt,
            pixelAspectRatio: bt,
            colourPrimaries: ht,
            matrixCoefficients: Pt,
            transferCharacteristics: jt,
            fullRangeFlag: ct,
            numReorderFrames: mt,
            maxDecFrameBuffering: yt,
            vuiParametersFlagBitOffset: st,
            bitstreamRestrictionFlagBitOffset: Ft,
            bitstreamRestrictionFlag: pt
          }
        } catch (rt) {
          return Nt.b._error("Error parsing AVC SPS:", rt), null
        }
      },
      Ot = tt => {
        const rt = (0, St.oc)(tt);
        tt.skipBits(4), tt.skipBits(4);
        for (let Bt = 0; Bt <= rt; Bt++)(0, St.oc)(tt), (0, St.oc)(tt), tt.skipBits(1);
        tt.skipBits(5), tt.skipBits(5), tt.skipBits(5), tt.skipBits(5)
      },
      jt = (tt, rt) => {
        if (rt.description) {
          const Bt = 3 & (0, St.Yc)(rt.description)[21];
          return Ut(tt, Bt + 1)
        }
        return nt(tt)
      },
      Pt = tt => tt >> 1 & 63,
      ct = tt => {
        try {
          const rt = [],
            Bt = [],
            kt = [],
            gt = [];
          for (const St of nt(tt)) {
            const Nt = tt.subarray(St.offset, St.offset + St.length),
              Lt = Pt(Nt[0]);
            Lt === Dt.VPS_NUT ? rt.push(Nt) : Lt === Dt.SPS_NUT ? Bt.push(Nt) : Lt === Dt.PPS_NUT ? kt.push(Nt) : Lt !== Dt.PREFIX_SEI_NUT && Lt !== Dt.SUFFIX_SEI_NUT || gt.push(Nt)
          }
          if (0 === Bt.length || 0 === kt.length) return null;
          const Lt = (tt => {
            try {
              const rt = new dt.c(it(tt));
              rt.skipBits(16), rt.readBits(4);
              const Bt = rt.readBits(3),
                kt = rt.readBits(1),
                {
                  general_profile_space: Nt,
                  general_tier_flag: gt,
                  general_profile_idc: Lt,
                  general_profile_compatibility_flags: Yt,
                  general_constraint_indicator_flags: Dt,
                  general_level_idc: xt
                } = bt(rt, Bt);
              (0, St.oc)(rt);
              const nt = (0, St.oc)(rt);
              let Ut = 0;
              3 === nt && (Ut = rt.readBits(1));
              const Mt = (0, St.oc)(rt),
                Wt = (0, St.oc)(rt);
              let ft = Mt,
                Kt = Wt;
              if (rt.readBits(1)) {
                const tt = (0, St.oc)(rt),
                  Bt = (0, St.oc)(rt),
                  kt = (0, St.oc)(rt),
                  Nt = (0, St.oc)(rt);
                let gt = 1,
                  Lt = 1;
                const Yt = 0 === Ut ? nt : 0;
                1 === Yt ? (gt = 2, Lt = 2) : 2 === Yt && (gt = 2, Lt = 1), ft -= (tt + Bt) * gt, Kt -= (kt + Nt) * Lt
              }
              const Zt = (0, St.oc)(rt),
                Xt = (0, St.oc)(rt);
              (0, St.oc)(rt);
              const Qt = rt.readBits(1);
              let wt = 0;
              for (let tt = Qt ? 0 : Bt; tt <= Bt; tt++)(0, St.oc)(rt), wt = (0, St.oc)(rt), (0, St.oc)(rt);
              (0, St.oc)(rt), (0, St.oc)(rt), (0, St.oc)(rt), (0, St.oc)(rt), (0, St.oc)(rt), (0, St.oc)(rt), rt.readBits(1) && rt.readBits(1) && mt(rt), rt.skipBits(1), rt.skipBits(1), rt.readBits(1) && (rt.skipBits(4), rt.skipBits(4), (0, St.oc)(rt), (0, St.oc)(rt), rt.skipBits(1));
              const ht = (0, St.oc)(rt);
              if (yt(rt, ht), rt.readBits(1)) {
                const tt = (0, St.oc)(rt);
                for (let Bt = 0; Bt < tt; Bt++)(0, St.oc)(rt), rt.skipBits(1)
              }
              rt.skipBits(1), rt.skipBits(1);
              let Ot = 2,
                jt = 2,
                Pt = 2,
                ct = 0,
                Ft = 0,
                st = {
                  num: 1,
                  den: 1
                };
              if (rt.readBits(1)) {
                const tt = pt(rt, Bt);
                st = tt.pixelAspectRatio, Ot = tt.colourPrimaries, jt = tt.transferCharacteristics, Pt = tt.matrixCoefficients, ct = tt.fullRangeFlag, Ft = tt.minSpatialSegmentationIdc
              }
              return {
                displayWidth: ft,
                displayHeight: Kt,
                pixelAspectRatio: st,
                colourPrimaries: Ot,
                transferCharacteristics: jt,
                matrixCoefficients: Pt,
                fullRangeFlag: ct,
                maxDecFrameBuffering: wt + 1,
                spsMaxSubLayersMinus1: Bt,
                spsTemporalIdNestingFlag: kt,
                generalProfileSpace: Nt,
                generalTierFlag: gt,
                generalProfileIdc: Lt,
                generalProfileCompatibilityFlags: Yt,
                generalConstraintIndicatorFlags: Dt,
                generalLevelIdc: xt,
                chromaFormatIdc: nt,
                bitDepthLumaMinus8: Zt,
                bitDepthChromaMinus8: Xt,
                minSpatialSegmentationIdc: Ft
              }
            } catch (rt) {
              return Nt.b._error("Error parsing HEVC SPS:", rt), null
            }
          })(Bt[0]);
          if (!Lt) return null;
          let Yt = 0;
          if (kt.length > 0) {
            const tt = kt[0],
              rt = new dt.c(it(tt));
            rt.skipBits(16), (0, St.oc)(rt), (0, St.oc)(rt), rt.skipBits(1), rt.skipBits(1), rt.skipBits(3), rt.skipBits(1), rt.skipBits(1), (0, St.oc)(rt), (0, St.oc)(rt), (0, St.sc)(rt), rt.skipBits(1), rt.skipBits(1), rt.readBits(1) && (0, St.oc)(rt), (0, St.sc)(rt), (0, St.sc)(rt), rt.skipBits(1), rt.skipBits(1), rt.skipBits(1), rt.skipBits(1);
            const Bt = rt.readBits(1),
              Nt = rt.readBits(1);
            Yt = Bt || Nt ? Bt && !Nt ? 2 : !Bt && Nt ? 3 : 0 : 0
          }
          const xt = [...rt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Dt.VPS_NUT,
            nalUnits: rt
          }] : [], ...Bt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Dt.SPS_NUT,
            nalUnits: Bt
          }] : [], ...kt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Dt.PPS_NUT,
            nalUnits: kt
          }] : [], ...gt.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Pt(gt[0][0]),
            nalUnits: gt
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Lt.generalProfileSpace,
            generalTierFlag: Lt.generalTierFlag,
            generalProfileIdc: Lt.generalProfileIdc,
            generalProfileCompatibilityFlags: Lt.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Lt.generalConstraintIndicatorFlags,
            generalLevelIdc: Lt.generalLevelIdc,
            minSpatialSegmentationIdc: Lt.minSpatialSegmentationIdc,
            parallelismType: Yt,
            chromaFormatIdc: Lt.chromaFormatIdc,
            bitDepthLumaMinus8: Lt.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Lt.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Lt.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Lt.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: xt
          }
        } catch (rt) {
          return Nt.b._error("Error building HEVC Decoder Configuration Record:", rt), null
        }
      },
      bt = (tt, rt) => {
        const Bt = tt.readBits(2),
          kt = tt.readBits(1),
          St = tt.readBits(5);
        let Nt = 0;
        for (let dt = 0; dt < 32; dt++) Nt = Nt << 1 | tt.readBits(1);
        const gt = new Uint8Array(6);
        for (let dt = 0; dt < 6; dt++) gt[dt] = tt.readBits(8);
        const Lt = tt.readBits(8),
          Yt = [],
          Dt = [];
        for (let dt = 0; dt < rt; dt++) Yt.push(tt.readBits(1)), Dt.push(tt.readBits(1));
        if (rt > 0)
          for (let dt = rt; dt < 8; dt++) tt.skipBits(2);
        for (let dt = 0; dt < rt; dt++) Yt[dt] && tt.skipBits(88), Dt[dt] && tt.skipBits(8);
        return {
          general_profile_space: Bt,
          general_tier_flag: kt,
          general_profile_idc: St,
          general_profile_compatibility_flags: Nt,
          general_constraint_indicator_flags: gt,
          general_level_idc: Lt
        }
      },
      mt = tt => {
        for (let rt = 0; rt < 4; rt++)
          for (let Bt = 0; Bt < (3 === rt ? 2 : 6); Bt++) {
            if (tt.readBits(1)) {
              const Bt = Math.min(64, 1 << 4 + (rt << 1));
              rt > 1 && (0, St.sc)(tt);
              for (let rt = 0; rt < Bt; rt++)(0, St.sc)(tt)
            } else(0, St.oc)(tt)
          }
      },
      yt = (tt, rt) => {
        const Bt = [];
        for (let kt = 0; kt < rt; kt++) Bt[kt] = Ft(tt, kt, rt, Bt)
      },
      Ft = (tt, rt, Bt, kt) => {
        let Nt = 0,
          gt = 0,
          Lt = 0;
        if (0 !== rt && (gt = tt.readBits(1)), gt) {
          if (rt === Bt) {
            Lt = rt - ((0, St.oc)(tt) + 1)
          } else Lt = rt - 1;
          tt.readBits(1), (0, St.oc)(tt);
          const gt = kt[Lt] ?? 0;
          for (let rt = 0; rt <= gt; rt++) {
            tt.readBits(1) || tt.readBits(1)
          }
          Nt = kt[Lt]
        } else {
          const rt = (0, St.oc)(tt),
            Bt = (0, St.oc)(tt);
          for (let kt = 0; kt < rt; kt++)(0, St.oc)(tt), tt.readBits(1);
          for (let kt = 0; kt < Bt; kt++)(0, St.oc)(tt), tt.readBits(1);
          Nt = rt + Bt
        }
        return Nt
      },
      pt = (tt, rt) => {
        let Bt = 2,
          kt = 2,
          Nt = 2,
          gt = 0,
          Lt = 0,
          Yt = {
            num: 1,
            den: 1
          };
        if (tt.readBits(1)) {
          const rt = tt.readBits(8);
          if (255 === rt) Yt = {
            num: tt.readBits(16),
            den: tt.readBits(16)
          };
          else {
            const tt = wt[rt];
            tt && (Yt = tt)
          }
        }
        return tt.readBits(1) && tt.readBits(1), tt.readBits(1) && (tt.readBits(3), gt = tt.readBits(1), tt.readBits(1) && (Bt = tt.readBits(8), kt = tt.readBits(8), Nt = tt.readBits(8))), tt.readBits(1) && ((0, St.oc)(tt), (0, St.oc)(tt)), tt.readBits(1), tt.readBits(1), tt.readBits(1), tt.readBits(1) && ((0, St.oc)(tt), (0, St.oc)(tt), (0, St.oc)(tt), (0, St.oc)(tt)), tt.readBits(1) && (tt.readBits(32), tt.readBits(32), tt.readBits(1) && (0, St.oc)(tt), tt.readBits(1) && st(tt, !0, rt)), tt.readBits(1) && (tt.readBits(1), tt.readBits(1), tt.readBits(1), Lt = (0, St.oc)(tt), (0, St.oc)(tt), (0, St.oc)(tt), (0, St.oc)(tt), (0, St.oc)(tt)), {
          pixelAspectRatio: Yt,
          colourPrimaries: Bt,
          transferCharacteristics: kt,
          matrixCoefficients: Nt,
          fullRangeFlag: gt,
          minSpatialSegmentationIdc: Lt
        }
      },
      st = (tt, rt, Bt) => {
        let kt = !1,
          Nt = !1,
          gt = !1;
        rt && (kt = 1 === tt.readBits(1), Nt = 1 === tt.readBits(1), (kt || Nt) && (gt = 1 === tt.readBits(1), gt && (tt.readBits(8), tt.readBits(5), tt.readBits(1), tt.readBits(5)), tt.readBits(4), tt.readBits(4), gt && tt.readBits(4), tt.readBits(5), tt.readBits(5), tt.readBits(5)));
        for (let Lt = 0; Lt <= Bt; Lt++) {
          let rt = !0;
          1 === tt.readBits(1) || (rt = 1 === tt.readBits(1));
          let Bt = !1;
          rt ? (0, St.oc)(tt) : Bt = 1 === tt.readBits(1);
          let Lt = 1;
          if (!Bt) {
            Lt = (0, St.oc)(tt) + 1
          }
          kt && Ct(tt, Lt, gt), Nt && Ct(tt, Lt, gt)
        }
      },
      Ct = (tt, rt, Bt) => {
        for (let kt = 0; kt < rt; kt++)(0, St.oc)(tt), (0, St.oc)(tt), Bt && ((0, St.oc)(tt), (0, St.oc)(tt)), tt.readBits(1)
      },
      Vt = tt => {
        const rt = [];
        rt.push(tt.configurationVersion), rt.push((3 & tt.generalProfileSpace) << 6 | (1 & tt.generalTierFlag) << 5 | 31 & tt.generalProfileIdc), rt.push(tt.generalProfileCompatibilityFlags >>> 24 & 255), rt.push(tt.generalProfileCompatibilityFlags >>> 16 & 255), rt.push(tt.generalProfileCompatibilityFlags >>> 8 & 255), rt.push(255 & tt.generalProfileCompatibilityFlags), rt.push(...tt.generalConstraintIndicatorFlags), rt.push(255 & tt.generalLevelIdc), rt.push(240 | tt.minSpatialSegmentationIdc >> 8 & 15), rt.push(255 & tt.minSpatialSegmentationIdc), rt.push(252 | 3 & tt.parallelismType), rt.push(252 | 3 & tt.chromaFormatIdc), rt.push(248 | 7 & tt.bitDepthLumaMinus8), rt.push(248 | 7 & tt.bitDepthChromaMinus8), rt.push(tt.avgFrameRate >> 8 & 255), rt.push(255 & tt.avgFrameRate), rt.push((3 & tt.constantFrameRate) << 6 | (7 & tt.numTemporalLayers) << 3 | (1 & tt.temporalIdNested) << 2 | 3 & tt.lengthSizeMinusOne), rt.push(255 & tt.arrays.length);
        for (const Bt of tt.arrays) {
          rt.push((1 & Bt.arrayCompleteness) << 7 | 63 & Bt.nalUnitType), rt.push(Bt.nalUnits.length >> 8 & 255), rt.push(255 & Bt.nalUnits.length);
          for (const tt of Bt.nalUnits) {
            rt.push(tt.length >> 8 & 255), rt.push(255 & tt.length);
            for (let Bt = 0; Bt < tt.length; Bt++) rt.push(tt[Bt])
          }
        }
        return new Uint8Array(rt)
      },
      Tt = tt => {
        try {
          const rt = (0, St.Vc)(tt);
          let Bt = 0;
          const kt = rt.getUint8(Bt++),
            Nt = rt.getUint8(Bt++),
            gt = Nt >> 6 & 3,
            Lt = Nt >> 5 & 1,
            Yt = 31 & Nt,
            Dt = rt.getUint32(Bt, !1);
          Bt += 4;
          const dt = tt.subarray(Bt, Bt + 6);
          Bt += 6;
          const xt = rt.getUint8(Bt++),
            nt = (15 & rt.getUint8(Bt++)) << 8 | rt.getUint8(Bt++),
            Ut = 3 & rt.getUint8(Bt++),
            Mt = 3 & rt.getUint8(Bt++),
            it = 7 & rt.getUint8(Bt++),
            Wt = 7 & rt.getUint8(Bt++),
            ft = rt.getUint16(Bt, !1);
          Bt += 2;
          const Kt = rt.getUint8(Bt++),
            Zt = Kt >> 6 & 3,
            Xt = Kt >> 3 & 7,
            Qt = Kt >> 2 & 1,
            wt = 3 & Kt,
            ht = rt.getUint8(Bt++),
            Ot = [];
          for (let St = 0; St < ht; St++) {
            const kt = rt.getUint8(Bt++),
              St = kt >> 7 & 1,
              Nt = 63 & kt,
              gt = rt.getUint16(Bt, !1);
            Bt += 2;
            const Lt = [];
            for (let Yt = 0; Yt < gt; Yt++) {
              const kt = rt.getUint16(Bt, !1);
              Bt += 2, Lt.push(tt.subarray(Bt, Bt + kt)), Bt += kt
            }
            Ot.push({
              arrayCompleteness: St,
              nalUnitType: Nt,
              nalUnits: Lt
            })
          }
          return {
            configurationVersion: kt,
            generalProfileSpace: gt,
            generalTierFlag: Lt,
            generalProfileIdc: Yt,
            generalProfileCompatibilityFlags: Dt,
            generalConstraintIndicatorFlags: dt,
            generalLevelIdc: xt,
            minSpatialSegmentationIdc: nt,
            parallelismType: Ut,
            chromaFormatIdc: Mt,
            bitDepthLumaMinus8: it,
            bitDepthChromaMinus8: Wt,
            avgFrameRate: ft,
            constantFrameRate: Zt,
            numTemporalLayers: Xt,
            temporalIdNested: Qt,
            lengthSizeMinusOne: wt,
            arrays: Ot
          }
        } catch (rt) {
          return Nt.b._error("Error deserializing HEVC Decoder Configuration Record:", rt), null
        }
      };
    var ut;
    ! function(tt) {
      tt[tt.audAllowed = 0] = "audAllowed", tt[tt.beforeFirstVcl = 1] = "beforeFirstVcl", tt[tt.afterFirstVcl = 2] = "afterFirstVcl", tt[tt.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", tt[tt.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(ut || (ut = {}));
    const Jt = {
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
      At = tt => {
        const rt = new dt.c(tt);
        if (2 !== rt.readBits(2)) return null;
        const Bt = rt.readBits(1),
          Nt = (rt.readBits(1) << 1) + Bt;
        3 === Nt && rt.skipBits(1);
        if (1 === rt.readBits(1)) return null;
        if (0 !== rt.readBits(1)) return null;
        rt.skipBits(2);
        if (4817730 !== rt.readBits(24)) return null;
        let gt = 8;
        if (Nt >= 2) {
          gt = rt.readBits(1) ? 12 : 10
        }
        const Lt = rt.readBits(3);
        let Yt = 0,
          Dt = 0;
        if (7 !== Lt) {
          if (Dt = rt.readBits(1), 1 === Nt || 3 === Nt) {
            const tt = rt.readBits(1),
              Bt = rt.readBits(1);
            Yt = tt || Bt ? tt && !Bt ? 2 : 1 : 3, rt.skipBits(1)
          } else Yt = 1
        } else Yt = 3, Dt = 1;
        const xt = (rt.readBits(16) + 1) * (rt.readBits(16) + 1);
        let nt = (0, St.Xb)(kt.q).level;
        for (const St of kt.q)
          if (xt <= St.maxPictureSize) {
            nt = St.level;
            break
          } const Ut = Jt[Lt];
        return {
          profile: Nt,
          level: nt,
          bitDepth: gt,
          chromaSubsampling: Yt,
          videoFullRangeFlag: Dt,
          colourPrimaries: Ut?.colourPrimaries ?? 2,
          transferCharacteristics: Ut?.transferCharacteristics ?? 2,
          matrixCoefficients: Ut?.matrixCoefficients ?? 2
        }
      },
      qt = function*(tt) {
        const rt = new dt.c(tt),
          Bt = () => {
            let tt = 0;
            for (let Bt = 0; Bt < 8; Bt++) {
              const kt = rt.readAlignedByte();
              if (tt += (127 & kt) * 2 ** (7 * Bt), !(128 & kt)) break;
              if (7 === Bt && 128 & kt) return null
            }
            return tt > 2 ** 32 - 1 ? null : tt
          };
        for (; rt.getBitsLeft() >= 8;) {
          rt.skipBits(1);
          const kt = rt.readBits(4),
            Nt = rt.readBits(1),
            gt = rt.readBits(1);
          let Lt;
          if (rt.skipBits(1), Nt && rt.skipBits(8), gt) {
            const tt = Bt();
            if (null === tt) return;
            Lt = tt
          } else Lt = Math.floor(rt.getBitsLeft() / 8);
          (0, St.L)(rt.pos % 8 === 0), yield {
            type: kt,
            data: tt.subarray(rt.pos / 8, rt.pos / 8 + Lt)
          }, rt.skipBits(8 * Lt)
        }
      },
      zt = tt => {
        for (const {
            type: rt,
            data: Bt
          }
          of qt(tt)) {
          if (1 !== rt) continue;
          const tt = new dt.c(Bt),
            kt = tt.readBits(3),
            St = (tt.readBits(1), tt.readBits(1));
          let Nt = 0,
            gt = 0,
            Lt = 0;
          if (St) Nt = tt.readBits(5);
          else {
            let rt = 0;
            if (tt.readBits(1)) {
              tt.skipBits(32), tt.skipBits(32);
              if (tt.readBits(1)) {
                let rt = 0;
                for (; rt < 32 && !tt.readBits(1);) rt++;
                rt < 32 && tt.skipBits(rt)
              }
              rt = tt.readBits(1), rt && (Lt = tt.readBits(5), tt.skipBits(32), tt.skipBits(5), tt.skipBits(5))
            }
            const Bt = tt.readBits(1),
              kt = tt.readBits(5);
            for (let St = 0; St <= kt; St++) {
              tt.skipBits(12);
              const kt = tt.readBits(5);
              if (0 === St && (Nt = kt), kt > 7) {
                const rt = tt.readBits(1);
                0 === St && (gt = rt)
              }
              if (rt) {
                if (tt.readBits(1)) {
                  const rt = Lt + 1;
                  tt.skipBits(rt), tt.skipBits(rt), tt.skipBits(1)
                }
              }
              if (Bt) {
                tt.readBits(1) && tt.skipBits(4)
              }
            }
          }
          const Yt = tt.readBits(4),
            Dt = tt.readBits(4),
            xt = Yt + 1;
          tt.skipBits(xt);
          const nt = Dt + 1;
          tt.skipBits(nt);
          let Ut = 0;
          if (Ut = St ? 0 : tt.readBits(1), Ut && (tt.skipBits(4), tt.skipBits(3)), tt.skipBits(1), tt.skipBits(1), tt.skipBits(1), !St) {
            tt.skipBits(1), tt.skipBits(1), tt.skipBits(1), tt.skipBits(1);
            const rt = tt.readBits(1);
            rt && (tt.skipBits(1), tt.skipBits(1));
            let Bt = 0;
            if (Bt = tt.readBits(1) ? 2 : tt.readBits(1), Bt > 0) {
              tt.readBits(1) || tt.skipBits(1)
            }
            rt && tt.skipBits(3)
          }
          tt.skipBits(1), tt.skipBits(1), tt.skipBits(1);
          const Mt = tt.readBits(1);
          let it = 8;
          if (2 === kt && Mt) {
            it = tt.readBits(1) ? 12 : 10
          } else kt <= 2 && (it = Mt ? 10 : 8);
          let Wt = 0;
          1 !== kt && (Wt = tt.readBits(1));
          let ft = 2,
            Kt = 2,
            Zt = 2;
          tt.readBits(1) && (ft = tt.readBits(8), Kt = tt.readBits(8), Zt = tt.readBits(8));
          let Xt = 0,
            Qt = 1,
            wt = 1,
            ht = 0;
          return Wt ? Xt = tt.readBits(1) : 1 === ft && 13 === Kt && 0 === Zt ? (Xt = 1, Qt = 0, wt = 0) : (Xt = tt.readBits(1), 0 === kt ? (Qt = 1, wt = 1) : 1 === kt ? (Qt = 0, wt = 0) : 12 === it ? (Qt = tt.readBits(1), wt = Qt ? tt.readBits(1) : 0) : (Qt = 1, wt = 0), Qt && wt && (ht = tt.readBits(2))), {
            profile: kt,
            level: Nt,
            tier: gt,
            bitDepth: it,
            monochrome: Wt,
            chromaSubsamplingX: Qt,
            chromaSubsamplingY: wt,
            chromaSamplePosition: ht,
            videoFullRangeFlag: Xt,
            colourPrimaries: ft,
            transferCharacteristics: Kt,
            matrixCoefficients: Zt
          }
        }
        return null
      },
      lt = tt => 2 !== tt.colourPrimaries || 2 !== tt.transferCharacteristics || 2 !== tt.matrixCoefficients,
      ot = tt => {
        const rt = (0, St.Vc)(tt),
          Bt = rt.getUint8(9),
          kt = rt.getUint16(10, !0),
          Nt = rt.getUint32(12, !0),
          gt = rt.getInt16(16, !0),
          Lt = rt.getUint8(18);
        let Yt = null;
        return Lt && (Yt = tt.subarray(19, 21 + Bt)), {
          outputChannelCount: Bt,
          preSkip: kt,
          inputSampleRate: Nt,
          outputGain: gt,
          channelMappingFamily: Lt,
          channelMappingTable: Yt
        }
      },
      et = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Ht = tt => {
        const rt = tt[0] >> 3,
          Bt = 3 & tt[0];
        let kt;
        return kt = 0 === Bt ? 1 : 1 === Bt || 2 === Bt ? 2 : 63 & tt[1], {
          durationInSamples: et[rt] * kt
        }
      },
      vt = tt => {
        if (tt.length < 7) throw new Error("Setup header is too short.");
        if (5 !== tt[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...tt.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const rt = tt.length,
          Bt = new Uint8Array(rt);
        for (let dt = 0; dt < rt; dt++) Bt[dt] = tt[rt - 1 - dt];
        const kt = new dt.c(Bt);
        let St = 0;
        for (; kt.getBitsLeft() > 97;)
          if (1 === kt.readBits(1)) {
            St = kt.pos;
            break
          } if (0 === St) throw new Error("Invalid Setup header: framing bit not found.");
        let Nt = 0,
          gt = !1,
          Lt = 0;
        for (; kt.getBitsLeft() >= 97;) {
          const tt = kt.pos,
            rt = kt.readBits(8),
            Bt = kt.readBits(16),
            St = kt.readBits(16);
          if (rt > 63 || 0 !== Bt || 0 !== St) {
            kt.pos = tt;
            break
          }
          if (kt.skipBits(1), Nt++, Nt > 64) break;
          kt.clone().readBits(6) + 1 === Nt && (gt = !0, Lt = Nt)
        }
        if (!gt) throw new Error("Invalid Setup header: mode header not found.");
        if (Lt > 63) throw new Error(`Unsupported mode count: ${Lt}.`);
        const Yt = Lt;
        kt.pos = 0, kt.skipBits(St);
        const Dt = Array(Yt).fill(0);
        for (let dt = Yt - 1; dt >= 0; dt--) kt.skipBits(40), Dt[dt] = kt.readBits(1);
        return {
          modeBlockflags: Dt
        }
      },
      It = (tt, rt, Bt) => {
        switch (tt) {
          case "avc":
            for (const tt of ((tt, rt) => {
                if (rt.description) {
                  const Bt = 3 & (0, St.Yc)(rt.description)[4];
                  return Ut(tt, Bt + 1)
                }
                return nt(tt)
              })(Bt, rt)) {
              const rt = Bt[tt.offset],
                kt = Mt(rt);
              if (kt >= Yt.NON_IDR_SLICE && kt <= Yt.SLICE_DPC) return "delta";
              if (kt === Yt.IDR) return "key";
              if (kt === Yt.SEI && !(0, St.xb)()) {
                const rt = Bt.subarray(tt.offset, tt.offset + tt.length),
                  kt = it(rt);
                let Nt = 1;
                do {
                  let tt = 0;
                  for (;;) {
                    const rt = kt[Nt++];
                    if (void 0 === rt) break;
                    if (tt += rt, rt < 255) break
                  }
                  let rt = 0;
                  for (;;) {
                    const tt = kt[Nt++];
                    if (void 0 === tt) break;
                    if (rt += tt, tt < 255) break
                  }
                  if (tt === 6) {
                    const tt = new dt.c(kt);
                    tt.pos = 8 * Nt;
                    const rt = (0, St.oc)(tt),
                      Bt = tt.readBits(1);
                    if (0 === rt && 1 === Bt) return "key"
                  }
                  Nt += rt
                } while (Nt < kt.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const tt of jt(Bt, rt)) {
              const rt = Pt(Bt[tt.offset]);
              if (rt < Dt.BLA_W_LP) return "delta";
              if (rt <= Dt.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Bt[0]) ? "key" : "delta";
          case "vp9": {
            const tt = new dt.c(Bt);
            if (2 !== tt.readBits(2)) return null;
            const rt = tt.readBits(1);
            3 === (tt.readBits(1) << 1) + rt && tt.skipBits(1);
            if (tt.readBits(1)) return null;
            return 0 === tt.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let tt = !1;
            for (const {
                type: rt,
                data: kt
              }
              of qt(Bt))
              if (1 === rt) {
                const rt = new dt.c(kt);
                rt.skipBits(4), tt = !!rt.readBits(1)
              } else if (3 === rt || 6 === rt || 7 === rt) {
              if (tt) return "key";
              const rt = new dt.c(kt);
              if (rt.readBits(1)) return null;
              return 0 === rt.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, St.I)(tt), (0, St.L)(!1)
        }
      };
    var Gt;
    ! function(tt) {
      tt[tt.STREAMINFO = 0] = "STREAMINFO", tt[tt.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", tt[tt.PICTURE = 6] = "PICTURE"
    }(Gt || (Gt = {}));
    const Rt = (tt, rt, Bt) => {
        const kt = [tt],
          Nt = St.Tc.encode(xt.e);
        let gt = new Uint8Array(4 + Nt.length),
          Lt = new DataView(gt.buffer);
        Lt.setUint32(0, Nt.length, !0), gt.set(Nt, 4), kt.push(gt);
        const Yt = [],
          Dt = (tt, rt) => {
            const Bt = `${tt}=${rt}`,
              Nt = St.Tc.encode(Bt);
            gt = new Uint8Array(4 + Nt.length), Lt = new DataView(gt.buffer), Lt.setUint32(0, Nt.length, !0), gt.set(Nt, 4), kt.push(gt), Yt.push(tt)
          };
        for (const {
            key: xt,
            value: it
          }
          of(0, St.Vb)(rt)) switch (xt) {
          case "title":
            Dt("TITLE", it);
            break;
          case "description":
            Dt("DESCRIPTION", it);
            break;
          case "artist":
            Dt("ARTIST", it);
            break;
          case "album":
            Dt("ALBUM", it);
            break;
          case "albumArtist":
            Dt("ALBUMARTIST", it);
            break;
          case "genre":
            Dt("GENRE", it);
            break;
          case "date":
            Dt("DATE", it.toISOString().slice(0, 10));
            break;
          case "comment":
            Dt("COMMENT", it);
            break;
          case "lyrics":
            Dt("LYRICS", it);
            break;
          case "trackNumber":
            Dt("TRACKNUMBER", it.toString());
            break;
          case "tracksTotal":
            Dt("TRACKTOTAL", it.toString());
            break;
          case "discNumber":
            Dt("DISCNUMBER", it.toString());
            break;
          case "discsTotal":
            Dt("DISCTOTAL", it.toString());
            break;
          case "beatsPerMinute":
            Dt("BPM", it.toString());
            break;
          case "images":
            if (!Bt) break;
            for (const tt of it) {
              const rt = "coverFront" === tt.kind ? 3 : "coverBack" === tt.kind ? 4 : 0,
                Bt = new Uint8Array(tt.mimeType.length);
              for (let St = 0; St < tt.mimeType.length; St++) Bt[St] = tt.mimeType.charCodeAt(St);
              const kt = St.Tc.encode(tt.description ?? ""),
                Nt = new Uint8Array(8 + Bt.length + 4 + kt.length + 16 + 4 + tt.data.length),
                gt = (0, St.Vc)(Nt);
              gt.setUint32(0, rt, !1), gt.setUint32(4, Bt.length, !1), Nt.set(Bt, 8), gt.setUint32(8 + Bt.length, kt.length, !1), Nt.set(kt, 12 + Bt.length), gt.setUint32(28 + Bt.length + kt.length, tt.data.length, !1), Nt.set(tt.data, 32 + Bt.length + kt.length);
              Dt("METADATA_BLOCK_PICTURE", (0, St.R)(Nt))
            }
            break;
          case "raw":
            break;
          default:
            (0, St.I)(xt)
        }
        if (rt.raw)
          for (const St in rt.raw) {
            const tt = rt.raw[St] ?? rt.raw[St.toLowerCase()];
            if ("vendor" !== St && null != tt && !Yt.includes(St))
              if ("string" === typeof tt) Dt(St, tt);
              else if (Array.isArray(tt)) {
              if (tt.every((tt => "string" === typeof tt)))
                for (const rt of tt) Dt(St, rt)
            }
          }
        const dt = new Uint8Array(4);
        (0, St.Vc)(dt).setUint32(0, Yt.length, !0), kt.splice(2, 0, dt);
        const nt = kt.reduce(((tt, rt) => tt + rt.length), 0),
          Ut = new Uint8Array(nt);
        let Mt = 0;
        for (const St of kt) Ut.set(St, Mt), Mt += St.length;
        return Ut
      },
      Et = tt => {
        if (tt.length < 7) return null;
        if (11 !== tt[0] || 119 !== tt[1]) return null;
        const rt = new dt.c(tt);
        rt.skipBits(16), rt.skipBits(16);
        const Bt = rt.readBits(2);
        if (3 === Bt) return null;
        const kt = rt.readBits(6),
          St = rt.readBits(5);
        if (St > 8) return null;
        const Nt = rt.readBits(3),
          gt = rt.readBits(3);
        0 !== (1 & gt) && 1 !== gt && rt.skipBits(2), 0 !== (4 & gt) && rt.skipBits(2), 2 === gt && rt.skipBits(2);
        return {
          fscod: Bt,
          bsid: St,
          bsmod: Nt,
          acmod: gt,
          lfeon: rt.readBits(1),
          bitRateCode: Math.floor(kt / 2)
        }
      },
      tr = new Uint8Array([5, 4, 65, 67, 45, 51]),
      rr = new Uint8Array([5, 4, 69, 65, 67, 51]),
      Br = [1, 2, 3, 6],
      kr = tt => {
        if (tt.length < 6) return null;
        if (11 !== tt[0] || 119 !== tt[1]) return null;
        const rt = new dt.c(tt);
        rt.skipBits(16);
        const Bt = rt.readBits(2);
        if (rt.skipBits(3), 0 !== Bt && 2 !== Bt) return null;
        const kt = rt.readBits(11),
          St = rt.readBits(2);
        let Nt, Yt = 0;
        3 === St ? (Yt = rt.readBits(2), Nt = 3) : Nt = rt.readBits(2);
        const Dt = rt.readBits(3),
          xt = rt.readBits(1),
          nt = rt.readBits(5);
        if (nt < 11 || nt > 16) return null;
        const Ut = Br[Nt];
        let Mt;
        Mt = St < 3 ? gt[St] / 1e3 : Lt[Yt] / 1e3;
        return {
          dataRate: Math.round((kt + 1) * Mt / (16 * Ut)),
          substreams: [{
            fscod: St,
            fscod2: Yt,
            bsid: nt,
            bsmod: 0,
            acmod: Dt,
            lfeon: xt,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      Sr = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      Nr = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      gr = [16, 16, 20, 20, 0, 24, 24, 0],
      Lr = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      Yr = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      Dr = [32e3, 44100, 48e3, 0],
      dr = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      xr = [512, 1024, 2048, 4096],
      nr = tt => {
        const rt = Ur(tt),
          Bt = (0, St.Vc)(tt);
        let kt = rt ? 4 * Math.ceil(rt.frameSize / 4) : 0,
          Nt = null;
        for (; kt + 4 <= tt.length && 1683496997 === Bt.getUint32(kt);) {
          const rt = Mr(tt.subarray(kt));
          if (!rt) break;
          Nt ??= rt, kt += rt.frameSize
        }
        if (rt) return {
          frameSize: Nt ? kt : rt.frameSize,
          sampleRate: rt.sampleRate,
          numberOfChannels: rt.numberOfChannels,
          sampleCount: rt.sampleCount,
          channelLayout: rt.channelLayout,
          pcmResolution: rt.pcmResolution,
          bitRate: rt.bitRate,
          core: rt,
          hasExtensions: null !== Nt
        };
        if (!Nt?.asset) return null;
        const {
          asset: gt
        } = Nt;
        return {
          frameSize: kt,
          sampleRate: gt.sampleRate,
          numberOfChannels: gt.numberOfChannels,
          sampleCount: gt.sampleCount,
          channelLayout: gt.channelLayout,
          pcmResolution: gt.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      Ur = tt => {
        if (tt.length < 18) return null;
        if (127 !== tt[0] || 254 !== tt[1] || 128 !== tt[2] || 1 !== tt[3]) return null;
        const rt = new dt.c(tt);
        if (rt.skipBits(32), rt.skipBits(1), 31 !== rt.readBits(5)) return null;
        const Bt = rt.readBits(1),
          kt = rt.readBits(7) + 1;
        if (kt % 8 !== 0) return null;
        const St = rt.readBits(14) + 1;
        if (St < 96) return null;
        const Nt = rt.readBits(6);
        if (Nt >= Lr.length) return null;
        const gt = Sr[rt.readBits(4)];
        if (0 === gt) return null;
        const Lt = Nr[rt.readBits(5)];
        if (0 !== rt.readBits(1)) return null;
        rt.skipBits(4), rt.skipBits(5);
        const Yt = rt.readBits(2);
        if (3 === Yt) return null;
        rt.skipBits(1), Bt && rt.skipBits(16), rt.skipBits(7);
        const Dt = gr[rt.readBits(3)];
        if (0 === Dt) return null;
        const xt = 0 !== Yt;
        return {
          frameSize: St,
          sampleRate: gt,
          numberOfChannels: Lr[Nt] + (xt ? 1 : 0),
          sampleCount: 32 * kt,
          channelLayout: Yr[Nt] | (xt ? 8 : 0),
          amode: Nt,
          lfePresent: xt,
          bitRate: Lt,
          pcmResolution: Dt
        }
      },
      Mr = tt => {
        if (tt.length < 10) return null;
        if (100 !== tt[0] || 88 !== tt[1] || 32 !== tt[2] || 37 !== tt[3]) return null;
        const rt = new dt.c(tt);
        rt.skipBits(32), rt.skipBits(8);
        const Bt = rt.readBits(2),
          kt = rt.readBits(1),
          Nt = 8 + 4 * kt,
          gt = 16 + 4 * kt;
        rt.skipBits(Nt);
        const Lt = rt.readBits(gt) + 1,
          Yt = {
            frameSize: Lt,
            asset: null
          };
        if (!rt.readBits(1)) return Yt;
        const Dt = Dr[rt.readBits(2)],
          xt = 512 * (rt.readBits(3) + 1);
        rt.readBits(1) && rt.skipBits(36);
        const nt = rt.readBits(3) + 1,
          Ut = rt.readBits(3) + 1,
          Mt = [];
        for (let St = 0; St < nt; St++) Mt.push(rt.readBits(Bt + 1));
        for (const dt of Mt) rt.skipBits(8 * (0, St.lc)(dt));
        if (rt.readBits(1)) {
          rt.skipBits(2);
          const tt = rt.readBits(2) + 1 << 2,
            Bt = rt.readBits(2) + 1;
          rt.skipBits(Bt * tt)
        }
        for (let St = 0; St < Ut; St++) rt.skipBits(gt);
        rt.skipBits(9), rt.skipBits(3), rt.readBits(1) && rt.skipBits(4), rt.readBits(1) && rt.skipBits(24), rt.readBits(1) && rt.skipBits(8 * (rt.readBits(10) + 1));
        const it = rt.readBits(5) + 1,
          Wt = dr[rt.readBits(4)],
          ft = rt.readBits(8) + 1;
        let Kt = 0;
        if (rt.readBits(1) && (ft > 2 && rt.skipBits(1), ft > 6 && rt.skipBits(1), rt.readBits(1))) {
          const tt = rt.readBits(2) + 1 << 2;
          Kt = rt.readBits(tt)
        }
        return 0 === Dt || rt.getBitsLeft() < 0 ? Yt : {
          frameSize: Lt,
          asset: {
            sampleRate: Wt,
            numberOfChannels: ft,
            sampleCount: Math.round(xt * Wt / Dt),
            channelLayout: Kt,
            pcmResolution: it
          }
        }
      },
      ir = tt => {
        const rt = new Uint8Array(20),
          Bt = (0, St.Vc)(rt);
        Bt.setUint32(0, tt.sampleRate), Bt.setUint32(4, tt.bitRate), Bt.setUint32(8, tt.bitRate), rt[12] = tt.pcmResolution;
        const kt = tt.core && !tt.hasExtensions ? 1 : 0,
          Nt = new dt.c(rt);
        return Nt.seekToByte(13), Nt.writeBits(2, Math.max(xr.indexOf(tt.sampleCount), 0)), Nt.writeBits(5, kt), Nt.writeBits(1, tt.core?.lfePresent ? 1 : 0), Nt.writeBits(6, tt.core?.amode ?? 0), Nt.writeBits(14, tt.core ? tt.core.frameSize - 1 : 0), Nt.writeBits(1, 0), Nt.writeBits(3, 0), Nt.writeBits(16, tt.channelLayout), Nt.writeBits(1, 0), Nt.writeBits(1, 0), Nt.writeBits(1, 0), Nt.writeBits(5, 0), rt
      }
  },
  42991: (tt, rt, Bt) => {
    Bt.d(rt, {
      $: () => Vt,
      A: () => wt,
      D: () => Qt,
      F: () => Xt,
      J: () => mt,
      N: () => bt,
      P: () => ct,
      S: () => Pt,
      W: () => ut,
      Z: () => Jt,
      b: () => Yt,
      f: () => dt,
      g: () => Lt,
      j: () => Ot,
      m: () => gt,
      o: () => Dt,
      p: () => Nt,
      q: () => nt,
      t: () => ht,
      x: () => Zt
    });
    var kt = Bt(43e3),
      St = Bt(42958);
    const Nt = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      gt = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Lt = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      Yt = [...Lt, ...gt],
      Dt = ["webvtt"],
      dt = [{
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
      xt = [{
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
      nt = [{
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
      Ut = [{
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
      Mt = ".01.01.01.01.00",
      it = ".0.110.01.01.01.0",
      Wt = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      ft = ["dtsc", "dtsh", "dtsl", "dtse"],
      Kt = [{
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
      Zt = (tt, rt, Bt, kt, Nt) => {
        if ("avc" === tt) {
          const tt = 100,
            Nt = Math.ceil(rt / 16) * Math.ceil(Bt / 16),
            gt = dt.find((tt => Nt <= tt.maxMacroblocks && kt <= tt.maxBitrate)) ?? (0, St.Xb)(dt),
            Lt = gt ? gt.level : 0;
          return `avc1.${tt.toString(16).padStart(2,"0")}${"00"}${Lt.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === tt) {
          const tt = "",
            Nt = 1,
            gt = "6",
            Lt = rt * Bt,
            Yt = xt.find((tt => Lt <= tt.maxPictureSize && kt <= tt.maxBitrate)) ?? (0, St.Xb)(xt),
            Dt = "B0";
          return `hev1.${tt}${Nt}.${gt}.${Yt.tier}${Yt.level}.${Dt}`
        }
        if ("vp8" === tt) return "vp8";
        if ("vp9" === tt) {
          const tt = rt * Bt,
            Nt = "08";
          return `vp09.${"00"}.${(nt.find((rt=>tt<=rt.maxPictureSize&&kt<=rt.maxBitrate))??(0,St.Xb)(nt)).level.toString().padStart(2,"0")}.${Nt}`
        }
        if ("av1" === tt) {
          const tt = 0,
            Nt = rt * Bt,
            gt = Ut.find((tt => Nt <= tt.maxPictureSize && kt <= tt.maxBitrate)) ?? (0, St.Xb)(Ut),
            Lt = "08";
          return `av01.${tt}.${gt.level.toString().padStart(2,"0")}${gt.tier}.${Lt}`
        }
        if ("prores" === tt) {
          const tt = 2073600,
            St = Math.pow(rt * Bt / tt, .95),
            gt = Kt.filter((tt => tt.alpha === Nt));
          let Lt = gt[0].fourCc,
            Yt = 1 / 0;
          for (const {
              fourCc: rt,
              bitrate: Bt
            }
            of gt) {
            const tt = Math.abs(Bt * St - kt);
            tt < Yt && (Yt = tt, Lt = rt)
          }
          return Lt
        }
        throw (0, St.I)(tt), new TypeError(`Unhandled codec '${String(tt)}'.`)
      },
      Xt = tt => {
        const rt = tt.split(".");
        return [1, 1, Number(rt[1]), 2, 1, Number(rt[2]), 3, 1, Number(rt[3]), 4, 1, rt[4] ? Number(rt[4]) : 1]
      },
      Qt = tt => {
        const rt = tt.split("."),
          Bt = Number(rt[1]),
          kt = rt[2],
          St = (Bt << 5) + Number(kt.slice(0, -1)),
          Nt = "H" === kt.slice(-1) ? 1 : 0,
          gt = Number(rt[3]);
        return [129, St, (Nt << 7) + ((8 === gt ? 0 : 1) << 6) + ((12 === gt ? 1 : 0) << 5) + ((rt[4] ? Number(rt[4]) : 0) << 4) + ((rt[5] ? Number(rt[5][0]) : 1) << 3) + ((rt[5] ? Number(rt[5][1]) : 1) << 2) + (rt[5] ? Number(rt[5][2]) : 0), 0]
      },
      wt = tt => {
        const {
          codec: rt,
          codecDescription: Bt,
          colorSpace: Nt,
          avcCodecInfo: gt,
          hevcCodecInfo: Lt,
          vp9CodecInfo: Yt,
          av1CodecInfo: Dt,
          proresFormat: dt
        } = tt;
        if ("avc" === rt) {
          if ((0, St.L)(null !== tt.avcType), gt) {
            const rt = new Uint8Array([gt.avcProfileIndication, gt.profileCompatibility, gt.avcLevelIndication]);
            return `avc${tt.avcType}.${(0,St.V)(rt)}`
          }
          if (!Bt || Bt.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${tt.avcType}.${(0,St.V)(Bt.subarray(1,4))}`
        }
        if ("hevc" === rt) {
          let tt, rt, kt, Nt, gt, Yt;
          if (Lt) tt = Lt.generalProfileSpace, rt = Lt.generalProfileIdc, kt = (0, St.wc)(Lt.generalProfileCompatibilityFlags), Nt = Lt.generalTierFlag, gt = Lt.generalLevelIdc, Yt = [...Lt.generalConstraintIndicatorFlags];
          else {
            if (!Bt || Bt.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Lt = (0, St.Vc)(Bt),
              Dt = Lt.getUint8(1);
            tt = Dt >> 6 & 3, rt = 31 & Dt, kt = (0, St.wc)(Lt.getUint32(2)), Nt = Dt >> 5 & 1, gt = Lt.getUint8(12), Yt = [];
            for (let tt = 0; tt < 6; tt++) Yt.push(Lt.getUint8(6 + tt))
          }
          let Dt = "hev1.";
          for (Dt += ["", "A", "B", "C"][tt] + rt, Dt += ".", Dt += kt.toString(16).toUpperCase(), Dt += ".", Dt += 0 === Nt ? "L" : "H", Dt += gt; Yt.length > 0 && 0 === Yt[Yt.length - 1];) Yt.pop();
          return Yt.length > 0 && (Dt += ".", Dt += Yt.map((tt => tt.toString(16).toUpperCase())).join(".")), Dt
        }
        if ("vp8" === rt) return "vp8";
        if ("vp9" === rt) {
          if (!Yt) {
            const rt = tt.width * tt.height;
            let Bt = (0, St.Xb)(nt).level;
            for (const tt of nt)
              if (rt <= tt.maxPictureSize) {
                Bt = tt.level;
                break
              } return `vp09.00.${Bt.toString().padStart(2,"0")}.08`
          }
          let rt = `vp09.${Yt.profile.toString().padStart(2,"0")}.${Yt.level.toString().padStart(2,"0")}.${Yt.bitDepth.toString().padStart(2,"0")}.${Yt.chromaSubsampling.toString().padStart(2,"0")}`;
          return rt += `.${Yt.colourPrimaries.toString().padStart(2,"0")}.${Yt.transferCharacteristics.toString().padStart(2,"0")}.${Yt.matrixCoefficients.toString().padStart(2,"0")}.${Yt.videoFullRangeFlag.toString().padStart(2,"0")}`, rt.endsWith(Mt) && (rt = rt.slice(0, -15)), rt
        }
        if ("av1" === rt) {
          if (!Dt) {
            const rt = tt.width * tt.height;
            let Bt = (0, St.Xb)(nt).level;
            for (const tt of nt)
              if (rt <= tt.maxPictureSize) {
                Bt = tt.level;
                break
              } return `av01.0.${Bt.toString().padStart(2,"0")}M.08`
          }
          const rt = Dt.profile,
            Bt = Dt.level.toString().padStart(2, "0"),
            gt = Dt.tier ? "H" : "M",
            Lt = Dt.bitDepth.toString().padStart(2, "0"),
            Yt = Dt.monochrome ? "1" : "0",
            dt = 100 * Dt.chromaSubsamplingX + 10 * Dt.chromaSubsamplingY + 1 * (Dt.chromaSubsamplingX && Dt.chromaSubsamplingY ? Dt.chromaSamplePosition : 0);
          let xt, Ut, Mt, Wt;
          (0, kt.t)(Dt) ? (xt = Dt.colourPrimaries, Ut = Dt.transferCharacteristics, Mt = Dt.matrixCoefficients, Wt = Dt.videoFullRangeFlag) : (xt = Nt?.primaries ? St.c[Nt.primaries] : 1, Ut = Nt?.transfer ? St.u[Nt.transfer] : 1, Mt = Nt?.matrix ? St.m[Nt.matrix] : 1, Wt = Nt?.fullRange ? 1 : 0);
          let ft = `av01.${rt}.${Bt}${gt}.${Lt}`;
          return ft += `.${Yt}.${dt.toString().padStart(3,"0")}`, ft += `.${xt.toString().padStart(2,"0")}`, ft += `.${Ut.toString().padStart(2,"0")}`, ft += `.${Mt.toString().padStart(2,"0")}`, ft += `.${Wt}`, ft.endsWith(it) && (ft = ft.slice(0, -17)), ft
        }
        if ("prores" === rt) return dt ?? "apch";
        throw null !== rt && (0, St.I)(rt), new TypeError(`Unhandled codec '${rt}'.`)
      },
      ht = (tt, rt, Bt) => {
        if ("aac" === tt) return rt >= 2 && Bt <= 24e3 ? "mp4a.40.29" : Bt <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === tt) return "mp3";
        if ("opus" === tt) return "opus";
        if ("vorbis" === tt) return "vorbis";
        if ("flac" === tt) return "flac";
        if ("ac3" === tt) return "ac-3";
        if ("eac3" === tt) return "ec-3";
        if ("dts" === tt) return "dtsc";
        if (gt.includes(tt)) return tt;
        throw new TypeError(`Unhandled codec '${tt}'.`)
      },
      Ot = 48e3,
      jt = /^pcm-([usf])(\d+)(be)?$/,
      Pt = tt => {
        if ((0, St.L)(gt.includes(tt)), "ulaw" === tt) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === tt) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const rt = jt.exec(tt);
        let Bt;
        (0, St.L)(rt), Bt = "u" === rt[1] ? "unsigned" : "s" === rt[1] ? "signed" : "float";
        return {
          dataType: Bt,
          sampleSize: Number(rt[2]) / 8,
          littleEndian: "be" !== rt[3],
          silentValue: "pcm-u8" === tt ? 128 : 0
        }
      },
      ct = tt => tt.startsWith("avc1") || tt.startsWith("avc3") ? "avc" : tt.startsWith("hev1") || tt.startsWith("hvc1") ? "hevc" : "vp8" === tt ? "vp8" : tt.startsWith("vp09") ? "vp9" : tt.startsWith("av01") ? "av1" : Wt.includes(tt) ? "prores" : "mp3" === tt || "mp4a.69" === tt || "mp4a.6B" === tt || "mp4a.6b" === tt || "mp4a.40.34" === tt ? "mp3" : tt.startsWith("mp4a.40.") || "mp4a.67" === tt ? "aac" : "opus" === tt || "Opus" === tt ? "opus" : "vorbis" === tt ? "vorbis" : "flac" === tt ? "flac" : "ac-3" === tt || "ac3" === tt ? "ac3" : "ec-3" === tt || "eac3" === tt ? "eac3" : ft.includes(tt) ? "dts" : "ulaw" === tt ? "ulaw" : "alaw" === tt ? "alaw" : jt.test(tt) ? tt : "webvtt" === tt ? "webvtt" : null,
      bt = tt => "avc" === tt ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === tt ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      mt = tt => "aac" === tt ? {
        aac: {
          format: "aac"
        }
      } : "opus" === tt ? {
        opus: {
          format: "opus"
        }
      } : {},
      yt = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Wt],
      Ft = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      pt = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      st = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Ct = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Vt = (tt, rt) => {
        if (!tt) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Video chunk metadata must be an object.");
        if (!tt.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof tt.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof tt.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!yt.some((rt => tt.decoderConfig.codec.startsWith(rt)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(tt.decoderConfig.codedWidth) || tt.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(tt.decoderConfig.codedHeight) || tt.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== tt.decoderConfig.displayAspectWidth && (!Number.isInteger(tt.decoderConfig.displayAspectWidth) || tt.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== tt.decoderConfig.displayAspectHeight && (!Number.isInteger(tt.decoderConfig.displayAspectHeight) || tt.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== tt.decoderConfig.displayAspectWidth !== (void 0 !== tt.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== tt.decoderConfig.description && !(0, St.wb)(tt.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== tt.decoderConfig.colorSpace) {
          const {
            colorSpace: rt
          } = tt.decoderConfig;
          if ("object" !== typeof rt) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Bt = Object.keys(St.c);
          if (null != rt.primaries && !Bt.includes(rt.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Bt.join(", ")}.`);
          const kt = Object.keys(St.u);
          if (null != rt.transfer && !kt.includes(rt.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kt.join(", ")}.`);
          const Nt = Object.keys(St.m);
          if (null != rt.matrix && !Nt.includes(rt.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Nt.join(", ")}.`);
          if (null != rt.fullRange && "boolean" !== typeof rt.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (tt.decoderConfig.codec.startsWith("avc1") || tt.decoderConfig.codec.startsWith("avc3")) {
          if (!Ft.test(tt.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (tt.decoderConfig.codec.startsWith("hev1") || tt.decoderConfig.codec.startsWith("hvc1")) {
          if (!pt.test(tt.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (tt.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== tt.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (tt.decoderConfig.codec.startsWith("vp09")) {
          if (!st.test(tt.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (tt.decoderConfig.codec.startsWith("av01")) {
          if (!Ct.test(tt.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Wt.some((rt => tt.decoderConfig.codec.startsWith(rt))) && !Wt.some((rt => tt.decoderConfig.codec === rt))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Wt.join(", ")}.`);
        if (null !== rt && ct(tt.decoderConfig.codec) !== rt) throw new TypeError(`Video chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${rt}'.`)
      },
      Tt = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      ut = (tt, rt) => {
        if (!tt) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Audio chunk metadata must be an object.");
        if (!tt.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof tt.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof tt.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!Tt.some((rt => tt.decoderConfig.codec.startsWith(rt)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(tt.decoderConfig.sampleRate) || tt.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(tt.decoderConfig.numberOfChannels) || tt.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== tt.decoderConfig.description && !(0, St.wb)(tt.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (tt.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== tt.decoderConfig.codec && "mp4a.6B" !== tt.decoderConfig.codec && "mp4a.6b" !== tt.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(tt.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (tt.decoderConfig.codec.startsWith("mp3") || tt.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== tt.decoderConfig.codec && "mp4a.69" !== tt.decoderConfig.codec && "mp4a.6B" !== tt.decoderConfig.codec && "mp4a.6b" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (tt.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (tt.decoderConfig.description && tt.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (tt.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!tt.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (tt.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const rt = 42;
          if (!tt.decoderConfig.description || tt.decoderConfig.description.byteLength < rt) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (tt.decoderConfig.codec.startsWith("ac-3") || tt.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (tt.decoderConfig.codec.startsWith("ec-3") || tt.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== tt.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (tt.decoderConfig.codec.startsWith("dts")) {
          if (!ft.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ft.join(", ")}.`)
        } else if ((tt.decoderConfig.codec.startsWith("pcm") || tt.decoderConfig.codec.startsWith("ulaw") || tt.decoderConfig.codec.startsWith("alaw")) && !gt.includes(tt.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${gt.join(", ")}).`);
        if (null !== rt && ct(tt.decoderConfig.codec) !== rt) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${tt.decoderConfig.codec}' does not fit to the track codec '${rt}'.`)
      },
      Jt = tt => {
        if (!tt) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof tt) throw new TypeError("Subtitle metadata must be an object.");
        if (!tt.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof tt.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof tt.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  43037: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt,
      h: () => xt,
      l: () => ft,
      o: () => Yt,
      q: () => Kt,
      r: () => Dt,
      t: () => gt
    });
    var kt = Bt(42991),
      St = Bt(42958),
      Nt = Bt(43039);
    new Map, new Map;
    const gt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("Encoding config must be an object.");
        if (!kt.p.includes(tt.codec)) throw new TypeError(`Invalid video codec '${tt.codec}'. Must be one of: ${kt.p.join(", ")}.`);
        const rt = tt.bitrate;
        if (void 0 === tt.quality && void 0 === rt) throw new TypeError("config.quality must be provided.");
        if (void 0 !== tt.quality && void 0 !== rt) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== tt.quality && !(tt.quality instanceof nt)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== rt && !(rt instanceof nt) && (!Number.isInteger(rt) || rt <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== tt.keyFrameInterval && (!Number.isFinite(tt.keyFrameInterval) || tt.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== tt.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(tt.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== tt.transform) {
          if ("object" !== typeof tt.transform || !tt.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== tt.transform.width && (!Number.isInteger(tt.transform.width) || tt.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.height && (!Number.isInteger(tt.transform.height) || tt.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.fit && !["fill", "contain", "cover"].includes(tt.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== tt.transform.width && void 0 !== tt.transform.height && void 0 === tt.transform.fit && !["fill", "contain", "cover"].includes(tt.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== tt.transform.fit && ["fill", "contain", "cover"].includes(tt.sizeChangeBehavior) && tt.transform.fit !== tt.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== tt.transform.rotate && ![0, 90, 180, 270].includes(tt.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== tt.transform.flip && "boolean" !== typeof tt.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== tt.transform.crop && (0, Nt.j)(tt.transform.crop, "config.transform."), void 0 !== tt.transform.process && "function" !== typeof tt.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== tt.transform.frameRate && (!Number.isFinite(tt.transform.frameRate) || tt.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== tt.transform.force && "boolean" !== typeof tt.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== tt.onEncodedPacket && "function" !== typeof tt.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== tt.onEncoderConfig && "function" !== typeof tt.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== tt.onEncodedSample && "function" !== typeof tt.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Lt(tt.codec, tt)
      },
      Lt = (tt, rt) => {
        if (!rt || "object" !== typeof rt) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== rt.alpha && !["discard", "keep"].includes(rt.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Bt = rt.bitrateMode;
        if (void 0 !== Bt && !["constant", "variable"].includes(Bt)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== rt.latencyMode && !["quality", "realtime"].includes(rt.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== rt.fullCodecString && "string" !== typeof rt.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== rt.fullCodecString && (0, kt.P)(rt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`);
        if (void 0 !== rt.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(rt.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== rt.scalabilityMode && "string" !== typeof rt.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== rt.contentHint && "string" !== typeof rt.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      Yt = tt => {
        const rt = tt.bitrateMode,
          Bt = tt.quality._toVideoRateControl(tt.codec, tt.width, tt.height, rt),
          Nt = (rt, Bt, St) => ({
            codec: tt.fullCodecString ?? (0, kt.x)(tt.codec, tt.width, tt.height, St, "keep" === tt.alpha),
            width: tt.width,
            height: tt.height,
            displayWidth: tt.squarePixelWidth,
            displayHeight: tt.squarePixelHeight,
            bitrate: rt,
            bitrateMode: Bt,
            alpha: tt.alpha ?? "discard",
            framerate: tt.framerate,
            latencyMode: tt.latencyMode,
            hardwareAcceleration: tt.hardwareAcceleration,
            scalabilityMode: tt.scalabilityMode,
            contentHint: tt.contentHint,
            ...(0, kt.N)(tt.codec)
          }),
          gt = [];
        return null !== Bt.quantizer && gt.push({
          config: Nt(void 0, "quantizer", Bt.bitrate),
          quantizer: Bt.quantizer
        }), "quantizer" !== Bt.bitrateMode && gt.push({
          config: Nt(Bt.bitrate, Bt.bitrateMode, Bt.bitrate),
          quantizer: null
        }), (0, St.L)(gt.length > 0), gt
      },
      Dt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("Encoding config must be an object.");
        if (!kt.b.includes(tt.codec)) throw new TypeError(`Invalid audio codec '${tt.codec}'. Must be one of: ${kt.b.join(", ")}.`);
        const rt = tt.bitrate;
        if (void 0 === tt.quality && void 0 === rt && !kt.m.includes(tt.codec) && "flac" !== tt.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== tt.quality && void 0 !== rt) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== tt.quality && !(tt.quality instanceof nt)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== rt && !(rt instanceof nt) && (!Number.isInteger(rt) || rt <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== tt.transform) {
          if ("object" !== typeof tt.transform || !tt.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== tt.transform.numberOfChannels && (!Number.isInteger(tt.transform.numberOfChannels) || tt.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.sampleRate && (!Number.isInteger(tt.transform.sampleRate) || tt.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== tt.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(tt.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== tt.transform.process && "function" !== typeof tt.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== tt.onEncodedPacket && "function" !== typeof tt.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== tt.onEncoderConfig && "function" !== typeof tt.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== tt.onEncodedSample && "function" !== typeof tt.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        dt(tt.codec, tt)
      },
      dt = (tt, rt) => {
        if (!rt || "object" !== typeof rt) throw new TypeError("Encoding options must be an object.");
        const Bt = rt.bitrateMode;
        if (void 0 !== Bt && !["constant", "variable"].includes(Bt)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== rt.fullCodecString && "string" !== typeof rt.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== rt.fullCodecString && (0, kt.P)(rt.fullCodecString) !== tt) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${tt}).`)
      },
      xt = tt => {
        const rt = tt.bitrateMode;
        return {
          codec: tt.fullCodecString ?? (0, kt.t)(tt.codec, tt.numberOfChannels, tt.sampleRate),
          numberOfChannels: tt.numberOfChannels,
          sampleRate: tt.sampleRate,
          bitrate: tt.quality?._toAudioBitrate(tt.codec),
          bitrateMode: tt.quality?._bitrateMode ?? rt,
          ...(0, kt.J)(tt.codec)
        }
      };
    class nt {
      constructor(tt) {
        if ("number" !== typeof tt && "string" !== typeof tt || (tt = {
            quality: tt
          }), !tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.bitrateMode && !["constant", "variable"].includes(tt.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in tt) {
          if ("string" === typeof tt.quality ? !(tt.quality in Ut) : "number" !== typeof tt.quality || Number.isNaN(tt.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== tt.preferBitrate && "boolean" !== typeof tt.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in tt || "quantizer" in tt) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof tt.quality ? Ut[tt.quality] : tt.quality, this._preferBitrate = tt.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== tt.bitrate && (!Number.isInteger(tt.bitrate) || tt.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== tt.quantizer && (!Number.isInteger(tt.quantizer) || tt.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === tt.bitrate && void 0 === tt.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in tt) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = tt.bitrate, this._quantizer = tt.quantizer
        }
        this._bitrateMode = tt.bitrateMode
      }
      _toVideoRateControl(tt, rt, Bt, kt) {
        const Nt = Mt[tt];
        let gt, Lt = null,
          Yt = this._bitrateMode ?? kt ?? "variable";
        if (void 0 !== this._quantizer) {
          if (Nt)
            if (this._quantizer < Nt.min || this._quantizer > Nt.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${tt}'; must be between ${Nt.min} and ${Nt.max}.`)
            } else Lt = this._quantizer, void 0 === this._bitrate && (Yt = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${tt}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && Nt && !this._preferBitrate && ((0, St.L)(void 0 !== this._quality), Lt = (0, St.X)(Math.round((0, St.Yb)(Nt.worst, Nt.best, this._quality)), Nt.min, Nt.max));
        if (void 0 !== this._bitrate) gt = this._bitrate;
        else {
          let kt = this._quality;
          void 0 === kt && ((0, St.L)(null !== Lt && Nt), kt = (0, St.X)((Lt - Nt.worst) / (Nt.best - Nt.worst), 0, 1)), gt = Wt(tt, rt, Bt, it(kt))
        }
        return {
          quantizer: Lt,
          bitrate: gt,
          bitrateMode: Yt
        }
      }
      _toVideoBitrate(tt, rt, Bt) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, St.L)(void 0 !== this._quality), Wt(tt, rt, Bt, it(this._quality)))
      }
      _toAudioBitrate(tt) {
        if (kt.m.includes(tt) || "flac" === tt) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const rt = it(this._quality),
          Bt = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [tt];
        if (!Bt) throw new Error(`Unhandled codec: ${tt}`);
        let St = Bt * rt;
        if ("aac" === tt) {
          St = [96e3, 128e3, 16e4, 192e3].reduce(((tt, rt) => Math.abs(rt - St) < Math.abs(tt - St) ? rt : tt))
        } else if ("opus" === tt || "vorbis" === tt) St = Math.max(6e3, St);
        else if ("mp3" === tt) {
          St = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((tt, rt) => Math.abs(rt - St) < Math.abs(tt - St) ? rt : tt))
        }
        return 1e3 * Math.round(St / 1e3)
      }
    }
    const Ut = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Mt = {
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
      it = tt => .3 * Math.exp(2.5538 * tt),
      Wt = (tt, rt, Bt, kt) => {
        const St = rt * Bt,
          Nt = 3e6,
          gt = Nt * Math.pow(St / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [tt] * kt;
        return 1e3 * Math.ceil(gt / 1e3)
      },
      ft = (tt, rt) => "avc" === tt ? {
        avc: {
          quantizer: rt
        }
      } : "hevc" === tt ? {
        hevc: {
          quantizer: rt
        }
      } : "vp9" === tt ? {
        vp9: {
          quantizer: rt
        }
      } : "av1" === tt ? {
        av1: {
          quantizer: rt
        }
      } : void(0, St.L)(!1),
      Kt = (tt, rt) => void 0 !== tt ? tt : void 0 !== rt ? rt instanceof nt ? rt : new nt({
        bitrate: rt
      }) : void 0
  },
  43007: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt
    });
    var kt, St = Bt(42958);
    ! function(tt) {
      tt[tt.Silent = 0] = "Silent", tt[tt.Errors = 1] = "Errors", tt[tt.Warnings = 2] = "Warnings", tt[tt.Info = 3] = "Info"
    }(kt || (kt = {}));
    class Nt {
      constructor() {}
      static get level() {
        return Nt._level
      }
      static set level(tt) {
        if (tt !== kt.Silent && tt !== kt.Errors && tt !== kt.Warnings && tt !== kt.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        Nt._level = tt
      }
      static get _emitter() {
        return Nt._emitterInstance ??= new St.j
      }
      static on(tt, rt, Bt) {
        return Nt._emitter.on(tt, rt, Bt)
      }
      static _error() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        Nt._emitter._emit("error", rt), Nt._level >= kt.Errors && console.error(...rt)
      }
      static _warn() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        Nt._emitter._emit("warn", rt), Nt._level >= kt.Warnings && console.warn(...rt)
      }
      static _info() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        Nt._emitter._emit("info", rt), Nt._level >= kt.Info && console.info(...rt)
      }
    }
    Nt._level = kt.Info, Nt._emitterInstance = null
  },
  43041: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      g: () => dt,
      i: () => Yt,
      l: () => xt,
      p: () => gt
    });
    Bt(42976);
    var kt = Bt(42991);
    Bt(42958), Bt(43011);
    var St = Bt(43032);
    Bt(43039), Bt(43037);
    Bt(43e3), Bt(43007), "function" === typeof SuppressedError && SuppressedError;
    class Nt {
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
      async _flushAndClose(tt) {}
      close() {
        if (this._closingPromise) return;
        const tt = this._connectedTrack;
        if (!tt) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === tt.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== tt.output.state && "finalized" !== tt.output.state && tt.output._muxer.onTrackClose(tt)
        })()
      }
      async _flushOrWaitForOngoingClose(tt) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(tt), this._closed = !0
        })()
      }
    }
    class gt extends Nt {
      constructor(tt) {
        if (super(), !kt.p.includes(tt)) throw new TypeError(`Invalid video codec '${tt}'. Must be one of: ${kt.p.join(", ")}.`);
        this._codec = tt
      }
    }
    const Lt = (tt, rt) => {
      if (tt.metadata.hasOnlyKeyPackets && "key" !== rt.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class Yt extends gt {
      constructor(tt) {
        super(tt)
      }
      add(tt, rt) {
        if (!(tt instanceof St.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (tt.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== rt && (!rt || "object" !== typeof rt)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Lt(this._connectedTrack, tt), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, tt, rt)
      }
    }
    class Dt extends Nt {
      constructor(tt) {
        if (super(), !kt.b.includes(tt)) throw new TypeError(`Invalid audio codec '${tt}'. Must be one of: ${kt.b.join(", ")}.`);
        this._codec = tt
      }
    }
    class dt extends Dt {
      constructor(tt) {
        super(tt)
      }
      add(tt, rt) {
        if (!(tt instanceof St.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (tt.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== rt && (!rt || "object" !== typeof rt)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, tt, rt)
      }
    }
    class xt extends Nt {
      constructor(tt) {
        if (super(), !kt.o.includes(tt)) throw new TypeError(`Invalid subtitle codec '${tt}'. Must be one of: ${kt.o.join(", ")}.`);
        this._codec = tt
      }
    }
  },
  42967: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      f: () => Yt,
      h: () => St,
      k: () => Lt,
      l: () => gt,
      o: () => Dt
    });
    var kt = Bt(42958);
    class St {
      constructor(tt, rt) {
        if (this.data = tt, this.mimeType = rt, !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof rt) throw new TypeError("mimeType must be a string.")
      }
    }
    class Nt {
      constructor(tt, rt, Bt, kt) {
        if (this.data = tt, this.mimeType = rt, this.name = Bt, this.description = kt, !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== rt && "string" !== typeof rt) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Bt && "string" !== typeof Bt) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== kt && "string" !== typeof kt) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const gt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("tags must be an object.");
        if (void 0 !== tt.title && "string" !== typeof tt.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== tt.description && "string" !== typeof tt.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== tt.artist && "string" !== typeof tt.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== tt.album && "string" !== typeof tt.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== tt.albumArtist && "string" !== typeof tt.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== tt.trackNumber && (!Number.isInteger(tt.trackNumber) || tt.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== tt.tracksTotal && (!Number.isInteger(tt.tracksTotal) || tt.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== tt.discNumber && (!Number.isInteger(tt.discNumber) || tt.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== tt.discsTotal && (!Number.isInteger(tt.discsTotal) || tt.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== tt.genre && "string" !== typeof tt.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== tt.date && (!(tt.date instanceof Date) || Number.isNaN(tt.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== tt.beatsPerMinute && (!Number.isInteger(tt.beatsPerMinute) || tt.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== tt.lyrics && "string" !== typeof tt.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== tt.images) {
          if (!Array.isArray(tt.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const rt of tt.images) {
            if (!rt || "object" !== typeof rt) throw new TypeError("Each image in tags.images must be an object.");
            if (!(rt.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof rt.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(rt.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== tt.comment && "string" !== typeof tt.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== tt.raw) {
          if (!tt.raw || "object" !== typeof tt.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const rt of Object.values(tt.raw))
            if (null !== rt && "string" !== typeof rt && (!Array.isArray(rt) || !rt.every((tt => "string" === typeof tt))) && !(rt instanceof Uint8Array) && !(rt instanceof St) && !(rt instanceof Nt) && !(0, kt.Lb)(rt)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Lt = tt => void 0 === tt.title && void 0 === tt.description && void 0 === tt.artist && void 0 === tt.album && void 0 === tt.albumArtist && void 0 === tt.trackNumber && void 0 === tt.tracksTotal && void 0 === tt.discNumber && void 0 === tt.discsTotal && void 0 === tt.genre && void 0 === tt.beatsPerMinute && void 0 === tt.date && void 0 === tt.lyrics && (!tt.images || 0 === tt.images.length) && void 0 === tt.comment && (void 0 === tt.raw || 0 === Object.keys(tt.raw).length),
      Yt = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Dt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("disposition must be an object.");
        if (void 0 !== tt.default && "boolean" !== typeof tt.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== tt.primary && "boolean" !== typeof tt.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== tt.forced && "boolean" !== typeof tt.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== tt.original && "boolean" !== typeof tt.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== tt.commentary && "boolean" !== typeof tt.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== tt.hearingImpaired && "boolean" !== typeof tt.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== tt.visuallyImpaired && "boolean" !== typeof tt.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42958: (tt, rt, Bt) => {
    function kt(tt) {
      if (!tt) throw new Error("Assertion failed.")
    }
    Bt.d(rt, {
      Ac: () => Et,
      Bb: () => ir,
      C: () => cr,
      Dc: () => Rt,
      Ec: () => Ut,
      Fb: () => xr,
      G: () => Pr,
      Gb: () => Sr,
      I: () => qt,
      Ib: () => bt,
      Ic: () => Tr,
      Jb: () => Kt,
      Kb: () => Or,
      Kc: () => ot,
      L: () => kt,
      Lb: () => zr,
      Mc: () => et,
      N: () => ut,
      Nb: () => fr,
      Ob: () => ft,
      Pc: () => lt,
      Qb: () => Dr,
      Qc: () => br,
      R: () => Qr,
      Rc: () => Pt,
      Sb: () => jr,
      Tc: () => ct,
      Uc: () => Ar,
      V: () => Vt,
      Vb: () => Zr,
      Vc: () => ht,
      W: () => Yt,
      X: () => Ht,
      Xb: () => Wt,
      Y: () => ur,
      Yb: () => vt,
      Yc: () => wt,
      Z: () => Kr,
      Zb: () => Mr,
      Zc: () => wr,
      ab: () => pt,
      ac: () => It,
      b: () => Ct,
      bb: () => it,
      bd: () => mr,
      c: () => mt,
      cc: () => Mt,
      cd: () => Jr,
      fb: () => gr,
      fc: () => gt,
      fd: () => Qt,
      g: () => Lr,
      ib: () => Dt,
      ic: () => hr,
      j: () => qr,
      jb: () => At,
      l: () => Lt,
      lc: () => Br,
      m: () => Ft,
      mc: () => Jt,
      n: () => Nt,
      nb: () => tr,
      oc: () => Zt,
      pb: () => zt,
      q: () => Nr,
      sc: () => Xt,
      tb: () => rr,
      u: () => yt,
      vb: () => Xr,
      wb: () => st,
      wc: () => Tt,
      xb: () => Ur,
      xc: () => xt,
      y: () => jt,
      z: () => Gt
    });
    const St = Math.PI / 180,
      Nt = 180 / Math.PI,
      gt = tt => {
        const rt = (tt % 360 + 360) % 360;
        if (0 === rt || 90 === rt || 180 === rt || 270 === rt) return rt;
        throw new Error(`Invalid rotation ${tt}.`)
      },
      Lt = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      Yt = (tt, rt, Bt) => {
        const [kt, St, , Nt, gt] = tt, Lt = Math.abs(kt) * rt + Math.abs(Nt) * Bt, Yt = Math.abs(St) * rt + Math.abs(gt) * Bt;
        return Mt(Mt(nt(-rt / 2, -Bt / 2), tt), nt(Lt / 2, Yt / 2))
      },
      Dt = tt => {
        const [rt, Bt] = tt, kt = Math.atan2(Bt, dt(tt) ? -rt : rt);
        return gt(Rt(kt * Nt, 90))
      },
      dt = tt => {
        const [rt, Bt, , kt, St] = tt;
        return rt * St - Bt * kt < 0
      },
      xt = tt => {
        const rt = tt * St,
          Bt = Math.round(Math.cos(rt)),
          kt = Math.round(Math.sin(rt));
        return [Bt, kt, 0, -kt, Bt, 0, 0, 0, 1]
      },
      nt = (tt, rt) => [1, 0, 0, 0, 1, 0, tt, rt, 1],
      Ut = (tt, rt) => [tt, 0, 0, 0, rt, 0, 0, 0, 1],
      Mt = (tt, rt) => {
        const Bt = new Array(9);
        for (let kt = 0; kt < 3; kt++)
          for (let St = 0; St < 3; St++) Bt[3 * kt + St] = tt[3 * kt] * rt[St] + tt[3 * kt + 1] * rt[3 + St] + tt[3 * kt + 2] * rt[6 + St];
        return Bt
      },
      it = (tt, rt, Bt, kt) => ({
        rotation: gt(tt + (rt ? -Bt : Bt)),
        flip: rt !== kt
      }),
      Wt = tt => tt && tt[tt.length - 1],
      ft = tt => tt >= 0 && tt < 2 ** 32,
      Kt = tt => tt >= -(2 ** 31) && tt < 2 ** 31,
      Zt = tt => {
        let rt = 0;
        for (; 0 === tt.readBits(1) && rt < 32;) rt++;
        if (rt >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << rt) - 1 + tt.readBits(rt)
      },
      Xt = tt => {
        const rt = Zt(tt);
        return 0 === (1 & rt) ? -(rt >> 1) : rt + 1 >> 1
      },
      Qt = (tt, rt, Bt, kt) => {
        for (let St = rt; St < Bt; St++) {
          const rt = Math.floor(St / 8);
          let Nt = tt[rt];
          const gt = 7 - (7 & St);
          Nt &= ~(1 << gt), Nt |= (kt & 1 << Bt - St - 1) >> Bt - St - 1 << gt, tt[rt] = Nt
        }
      },
      wt = tt => tt.constructor === Uint8Array ? tt : ArrayBuffer.isView(tt) ? new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength) : new Uint8Array(tt),
      ht = tt => tt.constructor === DataView ? tt : ArrayBuffer.isView(tt) ? new DataView(tt.buffer, tt.byteOffset, tt.byteLength) : new DataView(tt),
      Ot = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const rt = new Uint8Array(3 * tt.length);
          let Bt = 0;
          for (let kt = 0; kt < tt.length; kt++) {
            let St = tt.charCodeAt(kt);
            if (St < 128) rt[Bt++] = St;
            else if (St < 2048) rt[Bt++] = 192 | St >> 6, rt[Bt++] = 128 | 63 & St;
            else if (St < 55296 || St > 57343) rt[Bt++] = 224 | St >> 12, rt[Bt++] = 128 | St >> 6 & 63, rt[Bt++] = 128 | 63 & St;
            else {
              const Nt = kt + 1 < tt.length ? tt.charCodeAt(kt + 1) : 0;
              St < 56320 && Nt >= 56320 && Nt <= 57343 ? (St = 65536 + (St - 55296 << 10) + (Nt - 56320), kt++, rt[Bt++] = 240 | St >> 18, rt[Bt++] = 128 | St >> 12 & 63, rt[Bt++] = 128 | St >> 6 & 63, rt[Bt++] = 128 | 63 & St) : (rt[Bt++] = 239, rt[Bt++] = 191, rt[Bt++] = 189)
            }
          }
          return rt.slice(0, Bt)
        }
      },
      jt = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const rt = tt.trim().toLowerCase();
          if ("utf-8" === rt || "utf8" === rt || "unicode-1-1-utf-8" === rt) this.encoding = "utf-8";
          else if ("utf-16le" === rt || "utf-16" === rt) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== rt) throw new RangeError(`The encoding label provided ('${tt}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(tt) {
          const rt = tt ? wt(tt) : new Uint8Array(0),
            Bt = [];
          if ("utf-8" === this.encoding) {
            let tt = rt.length >= 3 && 239 === rt[0] && 187 === rt[1] && 191 === rt[2] ? 3 : 0;
            for (; tt < rt.length;) {
              const kt = rt[tt];
              if (kt < 128) {
                Bt.push(kt), tt++;
                continue
              }
              let St, Nt;
              if (kt >= 194 && kt < 224) St = 1, Nt = 31 & kt;
              else if (kt >= 224 && kt < 240) St = 2, Nt = 15 & kt;
              else {
                if (!(kt >= 240 && kt < 245)) {
                  Bt.push(65533), tt++;
                  continue
                }
                St = 3, Nt = 7 & kt
              }
              let gt = 224 === kt ? 160 : 240 === kt ? 144 : 128,
                Lt = 237 === kt ? 159 : 244 === kt ? 143 : 191,
                Yt = 1;
              for (; Yt <= St; Yt++) {
                const Bt = tt + Yt < rt.length ? rt[tt + Yt] : 0;
                if (Bt < gt || Bt > Lt) break;
                Nt = Nt << 6 | 63 & Bt, gt = 128, Lt = 191
              }
              tt += Yt, Yt <= St ? Bt.push(65533) : Nt >= 65536 ? (Nt -= 65536, Bt.push(55296 | Nt >> 10, 56320 | 1023 & Nt)) : Bt.push(Nt)
            }
          } else {
            const tt = "utf-16le" === this.encoding,
              kt = tt ? 255 : 254,
              St = tt ? 254 : 255;
            let Nt = rt.length >= 2 && rt[0] === kt && rt[1] === St ? 2 : 0;
            for (; Nt + 1 < rt.length;) {
              const kt = tt ? rt[Nt] | rt[Nt + 1] << 8 : rt[Nt] << 8 | rt[Nt + 1];
              if (Nt += 2, kt >= 55296 && kt <= 56319) {
                const St = Nt + 1 < rt.length ? tt ? rt[Nt] | rt[Nt + 1] << 8 : rt[Nt] << 8 | rt[Nt + 1] : -1;
                St >= 56320 && St <= 57343 ? (Bt.push(kt, St), Nt += 2) : Bt.push(65533)
              } else kt >= 56320 && kt <= 57343 ? Bt.push(65533) : Bt.push(kt)
            }
            Nt < rt.length && Bt.push(65533)
          }
          let kt = "";
          for (let St = 0; St < Bt.length; St += 8192) kt += String.fromCharCode(...Bt.slice(St, St + 8192));
          return kt
        }
      },
      Pt = new jt,
      ct = new Ot,
      bt = tt => {
        for (let rt = 0; rt < tt.length; rt++) {
          if (tt.charCodeAt(rt) > 255) return !1
        }
        return !0
      },
      mt = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      yt = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Ft = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      pt = tt => !tt || null == tt.primaries && null == tt.transfer && null == tt.matrix && null == tt.fullRange,
      st = tt => tt instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && tt instanceof SharedArrayBuffer || ArrayBuffer.isView(tt);
    class Ct {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let tt;
        const rt = new Promise((rt => {
            let Bt = !1;
            tt = () => {
              Bt || (rt(), this.pending--, Bt = !0)
            }
          })),
          Bt = this.currentPromise;
        return this.currentPromise = rt, this.pending++, await Bt, tt
      }
    }
    const Vt = tt => [...tt].map((tt => tt.toString(16).padStart(2, "0"))).join(""),
      Tt = tt => (tt = (tt = (tt = (tt = (tt = tt >> 1 & 1431655765 | (1431655765 & tt) << 1) >> 2 & 858993459 | (858993459 & tt) << 2) >> 4 & 252645135 | (252645135 & tt) << 4) >> 8 & 16711935 | (16711935 & tt) << 8) >> 16 & 65535 | (65535 & tt) << 16) >>> 0,
      ut = (tt, rt, Bt) => {
        let kt = 0,
          St = tt.length - 1,
          Nt = -1;
        for (; kt <= St;) {
          const gt = kt + (St - kt + 1) / 2 | 0;
          Bt(tt[gt]) <= rt ? (Nt = gt, kt = gt + 1) : St = gt - 1
        }
        return Nt
      },
      Jt = () => {
        let tt, rt;
        return {
          promise: new Promise(((Bt, kt) => {
            tt = Bt, rt = kt
          })),
          resolve: tt,
          reject: rt
        }
      },
      At = (tt, rt) => {
        for (let Bt = tt.length - 1; Bt >= 0; Bt--)
          if (rt(tt[Bt])) return Bt;
        return -1
      },
      qt = tt => {
        throw new Error(`Unexpected value: ${tt}`)
      },
      zt = (tt, rt, Bt) => {
        const kt = tt.getUint8(rt),
          St = tt.getUint8(rt + 1),
          Nt = tt.getUint8(rt + 2);
        return Bt ? kt | St << 8 | Nt << 16 : kt << 16 | St << 8 | Nt
      },
      lt = (tt, rt, Bt, kt) => {
        Bt >>>= 0, Bt &= 16777215, kt ? (tt.setUint8(rt, 255 & Bt), tt.setUint8(rt + 1, Bt >>> 8 & 255), tt.setUint8(rt + 2, Bt >>> 16 & 255)) : (tt.setUint8(rt, Bt >>> 16 & 255), tt.setUint8(rt + 1, Bt >>> 8 & 255), tt.setUint8(rt + 2, 255 & Bt))
      },
      ot = (tt, rt, Bt, kt) => {
        (Bt = Ht(Bt, -8388608, 8388607)) < 0 && (Bt = Bt + 16777216 & 16777215), lt(tt, rt, Bt, kt)
      },
      et = (tt, rt, Bt, kt) => {
        kt ? (tt.setUint32(rt + 0, Bt, !0), tt.setInt32(rt + 4, Math.floor(Bt / 2 ** 32), !0)) : (tt.setInt32(rt + 0, Math.floor(Bt / 2 ** 32), !0), tt.setUint32(rt + 4, Bt, !0))
      },
      Ht = (tt, rt, Bt) => Math.max(rt, Math.min(Bt, tt)),
      vt = (tt, rt, Bt) => tt + (rt - tt) * Bt,
      It = (tt, rt) => tt - Math.floor(tt / rt) * rt,
      Gt = "und",
      Rt = (tt, rt) => Math.round(tt / rt) * rt,
      Et = (tt, rt) => Math.round(tt * rt) / rt,
      tr = (tt, rt) => Math.floor(tt * rt) / rt,
      rr = tt => {
        let rt = 0;
        for (; tt;) rt++, tt >>= 1;
        return rt
      },
      Br = tt => {
        let rt = 0;
        for (; 0 !== tt;) tt &= tt - 1, rt++;
        return rt
      },
      kr = /^[a-z]{3}$/,
      Sr = tt => kr.test(tt),
      Nr = 1e6 * (1 + Number.EPSILON),
      gr = (tt, rt) => {
        const Bt = tt < 0 ? -1 : 1;
        let kt = 0,
          St = 1,
          Nt = 1,
          gt = 0,
          Lt = tt = Math.abs(tt);
        for (;;) {
          const tt = Math.floor(Lt),
            Yt = tt * Nt + kt,
            Dt = tt * gt + St;
          if (Dt > rt) return {
            num: Bt * Nt,
            den: gt
          };
          if (kt = Nt, St = gt, Nt = Yt, gt = Dt, Lt = 1 / (Lt - tt), !isFinite(Lt)) break
        }
        return {
          num: Bt * Nt,
          den: gt
        }
      };
    class Lr {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(tt) {
        return this.currentPromise = this.currentPromise.then(tt)
      }
    }
    let Yr = null;
    const Dr = () => null !== Yr ? Yr : Yr = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let dr = null;
    const xr = () => null !== dr ? dr : dr = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let nr = null;
    const Ur = () => null !== nr ? nr : nr = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const Mr = tt => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${tt} is not available in this environment.` : `${tt} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      ir = tt => tt instanceof DOMException && "QuotaExceededError" === tt.name && /reclaimed/i.test(tt.message),
      Wr = (async () => {})().constructor,
      fr = tt => tt instanceof Wr || tt instanceof Promise || "function" === typeof tt?.then,
      Kr = (tt, rt) => -1 !== tt ? tt : rt,
      Zr = function*(tt) {
        for (const rt in tt) {
          const Bt = tt[rt];
          void 0 !== Bt && (yield {
            key: rt,
            value: Bt
          })
        }
      },
      Xr = tt => {
        switch (tt.toLowerCase()) {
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
      Qr = tt => {
        let rt = "";
        for (let Bt = 0; Bt < tt.length; Bt++) rt += String.fromCharCode(tt[Bt]);
        return btoa(rt)
      },
      wr = (tt, rt) => {
        if (tt.length !== rt.length) return !1;
        for (let Bt = 0; Bt < tt.length; Bt++)
          if (tt[Bt] !== rt[Bt]) return !1;
        return !0
      },
      hr = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      Or = tt => "number" === typeof tt && !Number.isNaN(tt),
      jr = (tt, rt) => {
        if (rt.includes("://")) return rt;
        if (tt.includes("://")) {
          const rt = tt.indexOf("?"); - 1 !== rt && (tt = tt.slice(0, rt))
        }
        let Bt;
        if (rt.startsWith("/")) {
          const kt = tt.indexOf("://");
          if (-1 === kt) Bt = rt;
          else {
            const St = tt.indexOf("/", kt + 3);
            Bt = -1 === St ? tt + rt : tt.slice(0, St) + rt
          }
        } else {
          const kt = tt.lastIndexOf("/");
          Bt = -1 === kt ? rt : tt.slice(0, kt + 1) + rt
        }
        let kt = "";
        const St = Bt.indexOf("://");
        if (-1 !== St) {
          const tt = Bt.indexOf("/", St + 3); - 1 !== tt && (kt = Bt.slice(0, tt), Bt = Bt.slice(tt))
        }
        const Nt = Bt.split("/"),
          gt = [];
        for (const Lt of Nt) ".." === Lt ? gt.pop() : "." !== Lt && gt.push(Lt);
        return kt + gt.join("/")
      },
      Pr = (tt, rt) => {
        let Bt = -1,
          kt = 1 / 0;
        for (let St = 0; St < tt.length; St++) {
          const Nt = rt(tt[St]);
          Nt < kt && (kt = Nt, Bt = St)
        }
        return Bt
      },
      cr = (tt, rt) => {
        let Bt = -1,
          kt = -1 / 0;
        for (let St = 0; St < tt.length; St++) {
          const Nt = rt(tt[St]);
          Nt > kt && (kt = Nt, Bt = St)
        }
        return Bt
      },
      br = tt => {
        kt(Number.isInteger(tt.num)), kt(Number.isInteger(tt.den)), kt(0 !== tt.den);
        let rt = Math.abs(tt.num),
          Bt = Math.abs(tt.den);
        for (; 0 !== Bt;) {
          const tt = rt % Bt;
          rt = Bt, Bt = tt
        }
        const St = rt || 1;
        return {
          num: tt.num / St,
          den: tt.den / St
        }
      },
      mr = (tt, rt) => {
        if ("object" !== typeof tt || !tt) throw new TypeError(`${rt} must be an object.`);
        if (!Number.isInteger(tt.left) || tt.left < 0) throw new TypeError(`${rt}.left must be a non-negative integer.`);
        if (!Number.isInteger(tt.top) || tt.top < 0) throw new TypeError(`${rt}.top must be a non-negative integer.`);
        if (!Number.isInteger(tt.width) || tt.width < 0) throw new TypeError(`${rt}.width must be a non-negative integer.`);
        if (!Number.isInteger(tt.height) || tt.height < 0) throw new TypeError(`${rt}.height must be a non-negative integer.`)
      };
    let yr, Fr = 1;
    const pr = new Map,
      ar = new Map,
      sr = () => "undefined" === typeof window,
      Cr = () => {
        const tt = new Map,
          rt = new Map;
        self.onmessage = Bt => {
          const kt = Bt.data;
          switch (kt.type) {
            case "set-timeout": {
              const rt = setTimeout((() => {
                tt.delete(kt.timerId), self.postMessage({
                  type: "fire",
                  timerId: kt.timerId
                })
              }), kt.delay);
              tt.set(kt.timerId, rt)
            }
            break;
            case "set-interval": {
              const tt = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: kt.timerId
                })
              }), kt.delay);
              rt.set(kt.timerId, tt)
            }
            break;
            case "clear-timeout": {
              const rt = tt.get(kt.timerId);
              void 0 !== rt && (clearTimeout(rt), tt.delete(kt.timerId))
            }
            break;
            case "clear-interval": {
              const tt = rt.get(kt.timerId);
              void 0 !== tt && (clearInterval(tt), rt.delete(kt.timerId))
            }
          }
        }
      },
      Vr = () => {
        if (yr) return yr;
        const tt = `(${Cr.toString()})();`,
          rt = URL.createObjectURL(new Blob([tt], {
            type: "text/javascript"
          }));
        return yr = new Worker(rt), URL.revokeObjectURL(rt), yr.onmessage = tt => {
          const rt = tt.data,
            Bt = pr.get(rt.timerId);
          if (Bt) return pr.delete(rt.timerId), void Bt();
          const kt = ar.get(rt.timerId);
          kt && kt()
        }, yr
      },
      Tr = (tt, rt) => {
        if (sr()) return {
          id: setInterval(tt, rt)
        };
        const Bt = Fr++;
        return ar.set(Bt, (() => {
          tt()
        })), Vr().postMessage({
          type: "set-interval",
          timerId: Bt,
          delay: rt
        }), {
          id: Bt
        }
      },
      ur = tt => {
        sr() ? clearInterval(tt.id) : (kt("number" === typeof tt.id), ar.delete(tt.id), Vr().postMessage({
          type: "clear-interval",
          timerId: tt.id
        }))
      },
      Jr = tt => new Promise((rt => setTimeout(rt, tt))),
      Ar = tt => Array.isArray(tt) ? tt : [tt];
    class qr {
      constructor() {
        this._listeners = new Map
      }
      on(tt, rt, Bt) {
        this._listeners.has(tt) || this._listeners.set(tt, new Set);
        const kt = {
          fn: rt,
          once: Bt?.once ?? !1
        };
        return this._listeners.get(tt).add(kt), () => {
          this._listeners.get(tt)?.delete(kt)
        }
      }
      _emit() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        const [kt, St] = rt, Nt = this._listeners.get(kt);
        if (Nt)
          for (const Lt of Nt) {
            try {
              Lt.fn(St)
            } catch (gt) {
              console.error(gt)
            }
            Lt.once && Nt.delete(Lt)
          }
      }
    }
    const zr = tt => null !== tt && "object" === typeof tt && Object.getPrototypeOf(tt) === Object.prototype && Object.values(tt).every((tt => "string" === typeof tt))
  },
  42970: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => VB,
      g: () => TB,
      k: () => CB,
      n: () => aB,
      q: () => JB
    });
    var kt = Bt(42976),
      St = Bt(42991);
    var Nt;
    ! function(tt) {
      tt[tt.FrameCount = 1] = "FrameCount", tt[tt.FileSize = 2] = "FileSize", tt[tt.Toc = 4] = "Toc"
    }(Nt || (Nt = {}));
    var gt = Bt(43007),
      Lt = Bt(42958);
    class Yt {
      constructor(tt, rt, Bt, kt, St) {
        this.bytes = tt, this.view = rt, this.offset = Bt, this.start = kt, this.end = St, this.bufferPos = kt - Bt
      }
      static tempFromBytes(tt) {
        return new Yt(tt, (0, Lt.Vc)(tt), 0, 0, tt.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(tt) {
        this.bufferPos = tt - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(tt) {
        this.bufferPos += tt
      }
      slice(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - tt;
        if (tt < this.start || tt + rt > this.end) throw new RangeError("Slicing outside of original slice.");
        return new Yt(this.bytes, this.view, this.offset, tt, tt + rt)
      }
    }
    const Dt = (tt, rt) => {
        if (tt.filePos < tt.start || tt.filePos + rt > tt.end) throw new RangeError(`Tried reading [${tt.filePos}, ${tt.filePos+rt}), but slice is [${tt.start}, ${tt.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      dt = (tt, rt) => {
        Dt(tt, rt);
        const Bt = tt.bytes.subarray(tt.bufferPos, tt.bufferPos + rt);
        return tt.bufferPos += rt, Bt
      };
    var xt, nt;
    ! function(tt) {
      tt[tt.Unsynchronisation = 128] = "Unsynchronisation", tt[tt.ExtendedHeader = 64] = "ExtendedHeader", tt[tt.ExperimentalIndicator = 32] = "ExperimentalIndicator", tt[tt.Footer = 16] = "Footer"
    }(xt || (xt = {})),
    function(tt) {
      tt[tt.ISO_8859_1 = 0] = "ISO_8859_1", tt[tt.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", tt[tt.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", tt[tt.UTF_8 = 3] = "UTF_8"
    }(nt || (nt = {}));
    var Ut = Bt(42967);
    class Mt {
      constructor(tt) {
        this.mutex = new Lt.b, this.trackTimestampInfo = new WeakMap, this.output = tt
      }
      onTrackClose(tt) {}
      validateTimestamp(tt, rt, Bt) {
        let kt = this.trackTimestampInfo.get(tt);
        if (kt) {
          if (Bt && (kt.maxTimestampBeforeLastKeyPacket = kt.maxTimestamp), null !== kt.maxTimestampBeforeLastKeyPacket && rt < kt.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${rt}s, but largest timestamp is ${kt.maxTimestampBeforeLastKeyPacket}s.`);
          kt.maxTimestamp = Math.max(kt.maxTimestamp, rt)
        } else {
          if (!Bt) throw new Error("First packet must be a key packet.");
          kt = {
            maxTimestamp: rt,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(tt, kt)
        }
      }
    }
    var it = Bt(43e3),
      Wt = Bt(42982);
    var ft = Bt(43011),
      Kt = Bt(43009);
    class Zt {
      constructor(tt) {
        this.writer = tt, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(tt) {
        this.helperView.setUint32(0, tt, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(tt) {
        this.helperView.setUint32(0, Math.floor(tt / 2 ** 32), !1), this.helperView.setUint32(4, tt, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(tt) {
        for (let rt = 0; rt < tt.length; rt++) this.helperView.setUint8(rt % 8, tt.charCodeAt(rt)), rt % 8 === 7 && this.writer.write(this.helper);
        tt.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, tt.length % 8))
      }
      writeBox(tt) {
        if (this.offsets.set(tt, this.writer.getPos()), tt.contents && !tt.children) this.writeBoxHeader(tt, tt.size ?? tt.contents.byteLength + 8), this.writer.write(tt.contents);
        else {
          const rt = this.writer.getPos();
          if (this.writeBoxHeader(tt, 0), tt.contents && this.writer.write(tt.contents), tt.children)
            for (const St of tt.children) St && this.writeBox(St);
          const Bt = this.writer.getPos(),
            kt = tt.size ?? Bt - rt;
          this.writer.seek(rt), this.writeBoxHeader(tt, kt), this.writer.seek(Bt)
        }
      }
      writeBoxHeader(tt, rt) {
        this.writeU32(tt.largeSize ? 1 : rt), this.writeAscii(tt.type), tt.largeSize && this.writeU64(rt)
      }
      measureBoxHeader(tt) {
        return 8 + (tt.largeSize ? 8 : 0)
      }
      patchBox(tt) {
        const rt = this.offsets.get(tt);
        (0, Lt.L)(void 0 !== rt);
        const Bt = this.writer.getPos();
        this.writer.seek(rt), this.writeBox(tt), this.writer.seek(Bt)
      }
      measureBox(tt) {
        if (tt.contents && !tt.children) {
          return this.measureBoxHeader(tt) + tt.contents.byteLength
        } {
          let rt = this.measureBoxHeader(tt);
          if (tt.contents && (rt += tt.contents.byteLength), tt.children)
            for (const Bt of tt.children) Bt && (rt += this.measureBox(Bt));
          return rt
        }
      }
    }
    const Xt = new Uint8Array(8),
      Qt = new DataView(Xt.buffer),
      wt = tt => [(tt % 256 + 256) % 256],
      ht = tt => (Qt.setUint16(0, tt, !1), [Xt[0], Xt[1]]),
      Ot = tt => (Qt.setInt16(0, tt, !1), [Xt[0], Xt[1]]),
      jt = tt => (Qt.setUint32(0, tt, !1), [Xt[1], Xt[2], Xt[3]]),
      Pt = tt => (Qt.setUint32(0, tt, !1), [Xt[0], Xt[1], Xt[2], Xt[3]]),
      ct = tt => (Qt.setInt32(0, tt, !1), [Xt[0], Xt[1], Xt[2], Xt[3]]),
      bt = tt => (Qt.setUint32(0, Math.floor(tt / 2 ** 32), !1), Qt.setUint32(4, tt, !1), [Xt[0], Xt[1], Xt[2], Xt[3], Xt[4], Xt[5], Xt[6], Xt[7]]),
      mt = tt => (Qt.setInt32(0, Math.floor(tt / 2 ** 32), !1), Qt.setUint32(4, tt, !1), [Xt[0], Xt[1], Xt[2], Xt[3], Xt[4], Xt[5], Xt[6], Xt[7]]),
      yt = tt => (Qt.setInt16(0, 256 * tt, !1), [Xt[0], Xt[1]]),
      Ft = tt => (Qt.setInt32(0, 65536 * tt, !1), [Xt[0], Xt[1], Xt[2], Xt[3]]),
      pt = tt => (Qt.setInt32(0, 2 ** 30 * tt, !1), [Xt[0], Xt[1], Xt[2], Xt[3]]),
      st = (tt, rt) => {
        const Bt = [];
        let kt = tt;
        do {
          let tt = 127 & kt;
          kt >>= 7, Bt.length > 0 && (tt |= 128), Bt.push(tt), void 0 !== rt && rt--
        } while (kt > 0 || rt);
        return Bt.reverse()
      },
      Ct = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = Array(tt.length).fill(null).map(((rt, Bt) => tt.charCodeAt(Bt)));
        return rt && Bt.push(0), Bt
      },
      Vt = tt => [Ft(tt[0]), Ft(tt[1]), pt(tt[2]), Ft(tt[3]), Ft(tt[4]), pt(tt[5]), Ft(tt[6]), Ft(tt[7]), pt(tt[8])],
      Tt = (tt, rt, Bt) => ({
        type: tt,
        contents: rt && new Uint8Array(rt.flat(10)),
        children: Bt
      }),
      ut = (tt, rt, Bt, kt, St) => Tt(tt, [wt(rt), jt(Bt), kt ?? []], St),
      Jt = () => Tt("styp", [Ct("iso5"), Pt(0), Ct("iso5"), Ct("iso6"), Ct("mp41"), Ct("cmfc"), Ct("dash")]),
      At = (tt, rt) => {
        const Bt = Math.max(0, tt.minWrittenTimestamp);
        let kt = Math.max(0, tt.maxWrittenEndTimestamp - Bt);
        return Number.isFinite(kt) || (kt = 0), ut("sidx", 1, 0, [Pt(1), Pt(xB), bt(UB(Bt, xB)), bt(0), ht(0), ht(1), Pt(2147483647 & rt), Pt(UB(kt, xB)), Pt(0)])
      },
      qt = tt => ({
        type: "mdat",
        largeSize: tt
      }),
      zt = tt => Tt("moov", void 0, [lt(tt.creationTime, tt.trackDatas), ...tt.trackDatas.map((rt => ot(rt, tt.creationTime))), tt.isFragmented ? Fr(tt.trackDatas) : null, er(tt)]),
      lt = (tt, rt) => {
        const Bt = Math.max(0, ...rt.map((tt => Math.max(0, UB(MB(tt), xB) + UB(tt.startTimestampOffset ?? 0, xB))))),
          kt = Math.max(0, ...rt.map((tt => tt.track.id))) + 1,
          St = !(0, Lt.Ob)(tt) || !(0, Lt.Ob)(Bt),
          Nt = St ? bt : Pt;
        return ut("mvhd", +St, 0, [Nt(tt), Nt(tt), Pt(xB), Nt(Bt), Ft(1), yt(1), Array(10).fill(0), Vt(Lt.l), Array(24).fill(0), Pt(kt)])
      },
      ot = (tt, rt) => {
        const Bt = nB(tt),
          kt = null !== tt.startTimestampOffset && 0 !== tt.startTimestampOffset;
        return Tt("trak", void 0, [et(tt, rt), kt ? Ht(tt) : null, vt(tt, rt), void 0 !== Bt.name ? Tt("udta", void 0, [Tt("name", [...Lt.Tc.encode(Bt.name)])]) : null])
      },
      et = (tt, rt) => {
        const Bt = Math.max(0, UB(MB(tt), xB) + UB(tt.startTimestampOffset ?? 0, xB)),
          kt = !(0, Lt.Ob)(rt) || !(0, Lt.Ob)(Bt),
          St = kt ? bt : Pt;
        let Nt;
        if ("video" === tt.type && tt.track.metadata.transformationMatrix) Nt = tt.track.metadata.transformationMatrix;
        else if ("video" === tt.type) {
          const {
            rotation: rt,
            flip: Bt
          } = tt.track.metadata, kt = (0, Lt.cc)((0, Lt.xc)(rt ?? 0), (0, Lt.Ec)(Bt ? -1 : 1, 1));
          Nt = (0, Lt.W)(kt, tt.info.width, tt.info.height)
        } else Nt = Lt.l;
        let gt = 2;
        !1 !== tt.track.metadata.disposition?.default && (gt |= 1);
        const Yt = "video" === tt.type ? 0 : "audio" === tt.type ? 1 : "subtitle" === tt.type ? 2 : (0, Lt.I)(tt);
        return ut("tkhd", +kt, gt, [St(rt), St(rt), Pt(tt.track.id), Pt(0), St(Bt), Array(8).fill(0), ht(0), ht(Yt), yt("audio" === tt.type ? 1 : 0), ht(0), Vt(Nt), Ft("video" === tt.type ? tt.info.width : 0), Ft("video" === tt.type ? tt.info.height : 0)])
      },
      Ht = tt => {
        const rt = tt.startTimestampOffset;
        if ((0, Lt.L)(null !== rt), rt > 0) {
          const Bt = UB(rt, xB),
            kt = UB(MB(tt), xB),
            St = !(0, Lt.Ob)(Bt) || !(0, Lt.Ob)(kt),
            Nt = St ? bt : Pt,
            gt = St ? mt : ct;
          return Tt("edts", void 0, [ut("elst", St ? 1 : 0, 0, [Pt(2), Nt(Bt), gt(-1), Ft(1), Nt(kt), gt(0), Ft(1)])])
        } {
          const Bt = UB(-rt, tt.timescale),
            kt = Math.max(0, UB(MB(tt), xB) + UB(rt, xB)),
            St = !(0, Lt.Jb)(Bt) || !(0, Lt.Ob)(kt),
            Nt = St ? bt : Pt,
            gt = St ? mt : ct;
          return Tt("edts", void 0, [ut("elst", St ? 1 : 0, 0, [Pt(1), Nt(kt), gt(Bt), Ft(1)])])
        }
      },
      vt = (tt, rt) => Tt("mdia", void 0, [It(tt, rt), Et(!0, Gt[tt.type], Rt[tt.type]), tr(tt)]),
      It = (tt, rt) => {
        const Bt = UB(MB(tt), tt.timescale),
          kt = !(0, Lt.Ob)(rt) || !(0, Lt.Ob)(Bt),
          St = kt ? bt : Pt;
        return ut("mdhd", +kt, 0, [St(rt), St(rt), Pt(tt.timescale), St(Bt), ht(LB(tt.track.metadata.languageCode ?? Lt.z)), ht(0)])
      },
      Gt = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Rt = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Et = function(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return ut("hdlr", 0, 0, [tt ? Ct("mhlr") : Pt(0), Ct(rt), Ct(kt), Pt(0), Pt(0), Ct(Bt, !0)])
      },
      tr = tt => Tt("minf", void 0, [rr[tt.type](), Br(), Nr(tt)]),
      rr = {
        video: () => ut("vmhd", 0, 1, [ht(0), ht(0), ht(0), ht(0)]),
        audio: () => ut("smhd", 0, 0, [ht(0), ht(0)]),
        subtitle: () => ut("nmhd", 0, 0)
      },
      Br = () => Tt("dinf", void 0, [kr()]),
      kr = () => ut("dref", 0, 0, [Pt(1)], [Sr()]),
      Sr = () => ut("url ", 0, 1),
      Nr = tt => {
        const rt = tt.compositionTimeOffsetTable.length > 1 || tt.compositionTimeOffsetTable.some((tt => 0 !== tt.sampleCompositionTimeOffset));
        return Tt("stbl", void 0, [gr(tt), Or(tt), rt ? mr(tt) : null, rt ? yr(tt) : null, Pr(tt), cr(tt), br(tt), jr(tt)])
      },
      gr = tt => {
        let rt;
        if ("video" === tt.type) rt = Lr(rB(tt.track.source._codec, tt.info.decoderConfig.codec), tt);
        else if ("audio" === tt.type) {
          const Bt = kB(tt.track.source._codec, tt.info.decoderConfig.codec, tt.muxer.isQuickTime);
          (0, Lt.L)(Bt), rt = nr(Bt, tt)
        } else "subtitle" === tt.type && (rt = hr(NB[tt.track.source._codec], tt));
        return (0, Lt.L)(rt), ut("stsd", 0, 0, [Pt(1)], [rt])
      },
      Lr = (tt, rt) => Tt(tt, [Array(6).fill(0), ht(1), ht(0), ht(0), Array(12).fill(0), ht(rt.info.width), ht(rt.info.height), Pt(4718592), Pt(4718592), Pt(0), ht(1), wt(Kt.e.length), Ct(Kt.e), Array(31 - Kt.e.length).fill(0), ht(rt.info.hasAlphaChannel ? 32 : 24), Ot(65535)], [BB[rt.track.source._codec]?.(rt) ?? null, Dr(rt), (0, Lt.ab)(rt.info.decoderConfig.colorSpace) ? null : dr(rt), Yr(rt)]),
      Yr = tt => 0 === tt.avgBitrate && 0 === tt.maxBitrate ? null : Tt("btrt", [Pt(0), Pt(tt.maxBitrate), Pt(tt.avgBitrate)]),
      Dr = tt => tt.info.pixelAspectRatio.num === tt.info.pixelAspectRatio.den ? null : Tt("pasp", [Pt(tt.info.pixelAspectRatio.num), Pt(tt.info.pixelAspectRatio.den)]),
      dr = tt => {
        const rt = tt.info.decoderConfig.colorSpace;
        return Tt("colr", [Ct(tt.muxer.isQuickTime ? "nclc" : "nclx"), ht(null != rt?.primaries ? Lt.c[rt.primaries] : 2), ht(null != rt?.transfer ? Lt.u[rt.transfer] : 2), ht(null != rt?.matrix ? Lt.m[rt.matrix] : 2), tt.muxer.isQuickTime ? [] : wt((rt?.fullRange ? 1 : 0) << 7)])
      },
      xr = tt => {
        if (!tt.info.decoderConfig) return null;
        const rt = tt.info.decoderConfig,
          Bt = rt.codec.split("."),
          kt = Number(Bt[1]),
          St = Number(Bt[2]),
          Nt = (Number(Bt[3]) << 4) + ((Bt[4] ? Number(Bt[4]) : 1) << 1) + (Bt[8] ? Number(Bt[8]) : Number(rt.colorSpace?.fullRange ?? 0)),
          gt = Bt[5] ? Number(Bt[5]) : rt.colorSpace?.primaries ? Lt.c[rt.colorSpace.primaries] : 1,
          Yt = Bt[6] ? Number(Bt[6]) : rt.colorSpace?.transfer ? Lt.u[rt.colorSpace.transfer] : 1,
          Dt = Bt[7] ? Number(Bt[7]) : rt.colorSpace?.matrix ? Lt.m[rt.colorSpace.matrix] : 1;
        return ut("vpcC", 1, 0, [wt(kt), wt(St), wt(Nt), wt(gt), wt(Yt), wt(Dt), ht(0)])
      },
      nr = (tt, rt) => {
        let Bt, kt = 0,
          Nt = 16;
        const gt = St.m.includes(rt.track.source._codec);
        if (gt) {
          const tt = rt.track.source._codec,
            {
              sampleSize: Bt
            } = (0, St.S)(tt);
          Nt = 8 * Bt, Nt > 16 && (kt = 1)
        }
        if (rt.muxer.isQuickTime && (kt = 1), 0 === kt) Bt = [Array(6).fill(0), ht(1), ht(kt), ht(0), Pt(0), ht(rt.info.numberOfChannels), ht(Nt), ht(0), ht(0), ht(rt.info.sampleRate < 65536 ? rt.info.sampleRate : 0), ht(0)];
        else {
          const tt = gt ? 0 : -2;
          Bt = [Array(6).fill(0), ht(1), ht(kt), ht(0), Pt(0), ht(rt.info.numberOfChannels), ht(Math.min(Nt, 16)), Ot(tt), ht(0), ht(rt.info.sampleRate < 65536 ? rt.info.sampleRate : 0), ht(0), gt ? [Pt(1), Pt(Nt / 8), Pt(rt.info.numberOfChannels * Nt / 8)] : [Pt(0), Pt(0), Pt(0)], Pt(2)]
        }
        return Tt(tt, Bt, [SB(rt.track.source._codec, rt.muxer.isQuickTime)?.(rt) ?? null, Yr(rt)])
      },
      Ur = tt => {
        let rt;
        switch (tt.track.source._codec) {
          case "aac":
            rt = 64;
            break;
          case "mp3":
            rt = 107;
            break;
          case "vorbis":
            rt = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${tt.track.source._codec}`)
        }
        let Bt = [...wt(rt), ...wt(21), ...jt(0), ...Pt(tt.maxBitrate), ...Pt(tt.avgBitrate)];
        if (tt.info.decoderConfig.description) {
          const rt = (0, Lt.Yc)(tt.info.decoderConfig.description);
          Bt = [...Bt, ...wt(5), ...st(rt.byteLength), ...rt]
        }
        return Bt = [...ht(1), ...wt(0), ...wt(4), ...st(Bt.length), ...Bt, ...wt(6), ...wt(1), ...wt(2)], Bt = [...wt(3), ...st(Bt.length), ...Bt], ut("esds", 0, 0, Bt)
      },
      Mr = tt => Tt("wave", void 0, [ir(tt), Wr(tt), Tt("\0\0\0\0")]),
      ir = tt => Tt("frma", [Ct(kB(tt.track.source._codec, tt.info.decoderConfig.codec, tt.muxer.isQuickTime))]),
      Wr = tt => {
        const {
          littleEndian: rt
        } = (0, St.S)(tt.track.source._codec);
        return Tt("enda", [ht(+rt)])
      },
      fr = tt => {
        let rt = tt.info.numberOfChannels,
          Bt = 3840,
          kt = tt.info.sampleRate,
          St = 0,
          Nt = 0,
          gt = new Uint8Array(0);
        const Yt = tt.info.decoderConfig?.description;
        if (Yt) {
          (0, Lt.L)(Yt.byteLength >= 18);
          const tt = (0, Lt.Yc)(Yt),
            Dt = (0, it.hb)(tt);
          rt = Dt.outputChannelCount, Bt = Dt.preSkip, kt = Dt.inputSampleRate, St = Dt.outputGain, Nt = Dt.channelMappingFamily, Dt.channelMappingTable && (gt = Dt.channelMappingTable)
        }
        return Tt("dOps", [wt(0), wt(rt), ht(Bt), Pt(kt), Ot(St), wt(Nt), ...gt])
      },
      Kr = tt => {
        const rt = tt.info.decoderConfig?.description;
        (0, Lt.L)(rt);
        const Bt = (0, Lt.Yc)(rt);
        return ut("dfLa", 0, 0, [...Bt.subarray(4)])
      },
      Zr = tt => {
        const {
          littleEndian: rt,
          sampleSize: Bt
        } = (0, St.S)(tt.track.source._codec);
        return ut("pcmC", 0, 0, [wt(+rt), wt(8 * Bt)])
      },
      Xr = tt => {
        (0, Lt.L)(tt.info.primingPacket);
        const rt = (0, it.ab)(tt.info.primingPacket.data);
        if (!rt) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Bt = new Uint8Array(3),
          kt = new Wt.c(Bt);
        return kt.writeBits(2, rt.fscod), kt.writeBits(5, rt.bsid), kt.writeBits(3, rt.bsmod), kt.writeBits(3, rt.acmod), kt.writeBits(1, rt.lfeon), kt.writeBits(5, rt.bitRateCode), kt.writeBits(5, 0), Tt("dac3", [...Bt])
      },
      Qr = tt => {
        (0, Lt.L)(tt.info.primingPacket);
        const rt = (0, it.eb)(tt.info.primingPacket.data);
        if (!rt) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Bt = 16;
        for (const gt of rt.substreams) Bt += 23, gt.numDepSub > 0 ? Bt += 9 : Bt += 1;
        const kt = Math.ceil(Bt / 8),
          St = new Uint8Array(kt),
          Nt = new Wt.c(St);
        Nt.writeBits(13, rt.dataRate), Nt.writeBits(3, rt.substreams.length - 1);
        for (const gt of rt.substreams) Nt.writeBits(2, gt.fscod), Nt.writeBits(5, gt.bsid), Nt.writeBits(1, 0), Nt.writeBits(1, 0), Nt.writeBits(3, gt.bsmod), Nt.writeBits(3, gt.acmod), Nt.writeBits(1, gt.lfeon), Nt.writeBits(3, 0), Nt.writeBits(4, gt.numDepSub), gt.numDepSub > 0 ? Nt.writeBits(9, gt.chanLoc) : Nt.writeBits(1, 0);
        return Tt("dec3", [...St])
      },
      wr = tt => {
        (0, Lt.L)(tt.info.primingPacket);
        const rt = (0, it.db)(tt.info.primingPacket.data);
        if (!rt) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return Tt("ddts", [...(0, it.w)(rt)])
      },
      hr = (tt, rt) => Tt(tt, [Array(6).fill(0), ht(1)], [gB[rt.track.source._codec](rt), Yr(rt)]),
      Or = tt => ut("stts", 0, 0, [Pt(tt.timeToSampleTable.length), tt.timeToSampleTable.map((tt => [Pt(tt.sampleCount), Pt(tt.sampleDelta)]))]),
      jr = tt => {
        if (tt.samples.every((tt => "key" === tt.type))) return null;
        const rt = [...tt.samples.entries()].filter((tt => {
          let [, rt] = tt;
          return "key" === rt.type
        }));
        return ut("stss", 0, 0, [Pt(rt.length), rt.map((tt => {
          let [rt] = tt;
          return Pt(rt + 1)
        }))])
      },
      Pr = tt => ut("stsc", 0, 0, [Pt(tt.compactlyCodedChunkTable.length), tt.compactlyCodedChunkTable.map((tt => [Pt(tt.firstChunk), Pt(tt.samplesPerChunk), Pt(1)]))]),
      cr = tt => {
        if ("audio" === tt.type && tt.info.requiresPcmTransformation) {
          const {
            sampleSize: rt
          } = (0, St.S)(tt.track.source._codec);
          return ut("stsz", 0, 0, [Pt(rt * tt.info.numberOfChannels), Pt(tt.samples.reduce(((rt, Bt) => rt + UB(Bt.duration, tt.timescale)), 0))])
        }
        return ut("stsz", 0, 0, [Pt(0), Pt(tt.samples.length), tt.samples.map((tt => Pt(tt.size)))])
      },
      br = tt => tt.finalizedChunks.length > 0 && (0, Lt.Xb)(tt.finalizedChunks).offset >= 2 ** 32 ? ut("co64", 0, 0, [Pt(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => bt(tt.offset)))]) : ut("stco", 0, 0, [Pt(tt.finalizedChunks.length), tt.finalizedChunks.map((tt => Pt(tt.offset)))]),
      mr = tt => ut("ctts", 1, 0, [Pt(tt.compositionTimeOffsetTable.length), tt.compositionTimeOffsetTable.map((tt => [Pt(tt.sampleCount), ct(tt.sampleCompositionTimeOffset)]))]),
      yr = tt => {
        let rt = 1 / 0,
          Bt = -1 / 0,
          kt = 1 / 0,
          St = -1 / 0;
        (0, Lt.L)(tt.compositionTimeOffsetTable.length > 0), (0, Lt.L)(tt.samples.length > 0);
        for (let gt = 0; gt < tt.compositionTimeOffsetTable.length; gt++) {
          const kt = tt.compositionTimeOffsetTable[gt];
          rt = Math.min(rt, kt.sampleCompositionTimeOffset), Bt = Math.max(Bt, kt.sampleCompositionTimeOffset)
        }
        for (let gt = 0; gt < tt.samples.length; gt++) {
          const rt = tt.samples[gt];
          kt = Math.min(kt, UB(rt.timestamp, tt.timescale)), St = Math.max(St, UB(rt.timestamp + rt.duration, tt.timescale))
        }
        const Nt = Math.max(-rt, 0);
        return St >= 2 ** 31 ? null : ut("cslg", 0, 0, [ct(Nt), ct(rt), ct(Bt), ct(kt), ct(St)])
      },
      Fr = tt => Tt("mvex", void 0, tt.map(pr)),
      pr = tt => ut("trex", 0, 0, [Pt(tt.track.id), Pt(1), Pt(0), Pt(0), Pt(0)]),
      ar = (tt, rt) => Tt("moof", void 0, [sr(tt), ...rt.map(Vr)]),
      sr = tt => ut("mfhd", 0, 0, [Pt(tt)]),
      Cr = tt => {
        let rt = 0,
          Bt = 0;
        const kt = "delta" === tt.type;
        return Bt |= +kt, rt |= kt ? 1 : 2, rt << 24 | Bt << 16
      },
      Vr = tt => Tt("traf", void 0, [Tr(tt), ur(tt), Jr(tt)]),
      Tr = tt => {
        (0, Lt.L)(tt.currentChunk);
        let rt = 0;
        rt |= 8, rt |= 16, rt |= 32, rt |= 131072;
        const Bt = tt.currentChunk.samples[1] ?? tt.currentChunk.samples[0],
          kt = {
            duration: Bt.timescaleUnitsToNextSample,
            size: Bt.size,
            flags: Cr(Bt)
          };
        return ut("tfhd", 0, 131128, [Pt(tt.track.id), Pt(kt.duration), Pt(kt.size), Pt(kt.flags)])
      },
      ur = tt => ((0, Lt.L)(tt.currentChunk), ut("tfdt", 1, 0, [bt(UB(tt.currentChunk.startTimestamp, tt.timescale))])),
      Jr = tt => {
        (0, Lt.L)(tt.currentChunk);
        const rt = tt.currentChunk.samples.map((tt => tt.timescaleUnitsToNextSample)),
          Bt = tt.currentChunk.samples.map((tt => tt.size)),
          kt = tt.currentChunk.samples.map(Cr),
          St = tt.currentChunk.samples.map((rt => UB(rt.timestamp - rt.decodeTimestamp, tt.timescale))),
          Nt = new Set(rt),
          gt = new Set(Bt),
          Yt = new Set(kt),
          Dt = new Set(St),
          dt = 2 === Yt.size && kt[0] !== kt[1],
          xt = Nt.size > 1,
          nt = gt.size > 1,
          Ut = !dt && Yt.size > 1,
          Mt = Dt.size > 1 || [...Dt].some((tt => 0 !== tt));
        let it = 0;
        return it |= 1, it |= 4 * +dt, it |= 256 * +xt, it |= 512 * +nt, it |= 1024 * +Ut, it |= 2048 * +Mt, ut("trun", 1, it, [Pt(tt.currentChunk.samples.length), Pt(tt.currentChunk.offset - tt.currentChunk.moofOffset || 0), dt ? Pt(kt[0]) : [], tt.currentChunk.samples.map(((tt, Nt) => [xt ? Pt(rt[Nt]) : [], nt ? Pt(Bt[Nt]) : [], Ut ? Pt(kt[Nt]) : [], Mt ? ct(St[Nt]) : []]))])
      },
      Ar = tt => ut("tfra", 1, 0, [Pt(tt.track.id), Pt(63), Pt(tt.finalizedChunks.length), tt.finalizedChunks.map((rt => [bt(UB(rt.samples[0].timestamp, tt.timescale)), bt(rt.moofOffset), Pt(rt.trafIndex + 1), Pt(1), Pt(1)]))]),
      qr = () => ut("mfro", 0, 0, [Pt(0)]),
      zr = () => Tt("vtte"),
      lr = (tt, rt, Bt, kt, St) => Tt("vttc", void 0, [null !== St ? Tt("vsid", [ct(St)]) : null, null !== Bt ? Tt("iden", [...Lt.Tc.encode(Bt)]) : null, null !== rt ? Tt("ctim", [...Lt.Tc.encode((0, ft.e)(rt))]) : null, null !== kt ? Tt("sttg", [...Lt.Tc.encode(kt)]) : null, Tt("payl", [...Lt.Tc.encode(tt)])]),
      or = tt => Tt("vtta", [...Lt.Tc.encode(tt)]),
      er = tt => {
        const rt = [],
          Bt = tt.format._options.metadataFormat ?? "auto",
          kt = tt.output._metadataTags;
        if ("mdir" === Bt || "auto" === Bt && !tt.isQuickTime) {
          const tt = Rr(kt);
          tt && rt.push(tt)
        } else if ("mdta" === Bt) {
          const tt = Er(kt);
          tt && rt.push(tt)
        } else("udta" === Bt || "auto" === Bt && tt.isQuickTime) && Hr(rt, tt.output._metadataTags);
        return 0 === rt.length ? null : Tt("udta", void 0, rt)
      },
      Hr = (tt, rt) => {
        for (const {
            key: Bt,
            value: kt
          }
          of(0, Lt.Vb)(rt)) switch (Bt) {
          case "title":
            tt.push(vr("\xa9nam", kt));
            break;
          case "description":
            tt.push(vr("\xa9des", kt));
            break;
          case "artist":
            tt.push(vr("\xa9ART", kt));
            break;
          case "album":
            tt.push(vr("\xa9alb", kt));
            break;
          case "albumArtist":
            tt.push(vr("albr", kt));
            break;
          case "genre":
            tt.push(vr("\xa9gen", kt));
            break;
          case "date":
            tt.push(vr("\xa9day", kt.toISOString().slice(0, 10)));
            break;
          case "comment":
            tt.push(vr("\xa9cmt", kt));
            break;
          case "lyrics":
            tt.push(vr("\xa9lyr", kt));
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
            (0, Lt.I)(Bt)
        }
        if (rt.raw)
          for (const Bt in rt.raw) {
            const kt = rt.raw[Bt];
            null == kt || 4 !== Bt.length || tt.some((tt => tt.type === Bt)) || ("string" === typeof kt ? tt.push(vr(Bt, kt)) : kt instanceof Uint8Array && tt.push(Tt(Bt, Array.from(kt))))
          }
      },
      vr = (tt, rt) => {
        const Bt = Lt.Tc.encode(rt);
        return Tt(tt, [ht(Bt.length), ht(LB("und")), Array.from(Bt)])
      },
      Ir = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      Gr = (tt, rt) => {
        const Bt = [];
        for (const {
            key: kt,
            value: St
          }
          of(0, Lt.Vb)(tt)) switch (kt) {
          case "title":
            Bt.push({
              key: rt ? "title" : "\xa9nam",
              value: tB(St)
            });
            break;
          case "description":
            Bt.push({
              key: rt ? "description" : "\xa9des",
              value: tB(St)
            });
            break;
          case "artist":
            Bt.push({
              key: rt ? "artist" : "\xa9ART",
              value: tB(St)
            });
            break;
          case "album":
            Bt.push({
              key: rt ? "album" : "\xa9alb",
              value: tB(St)
            });
            break;
          case "albumArtist":
            Bt.push({
              key: rt ? "album_artist" : "aART",
              value: tB(St)
            });
            break;
          case "comment":
            Bt.push({
              key: rt ? "comment" : "\xa9cmt",
              value: tB(St)
            });
            break;
          case "genre":
            Bt.push({
              key: rt ? "genre" : "\xa9gen",
              value: tB(St)
            });
            break;
          case "beatsPerMinute":
            rt || Bt.push({
              key: "tmpo",
              value: Tt("data", [Pt(21), Pt(0), ht(St)])
            });
            break;
          case "lyrics":
            Bt.push({
              key: rt ? "lyrics" : "\xa9lyr",
              value: tB(St)
            });
            break;
          case "date":
            Bt.push({
              key: rt ? "date" : "\xa9day",
              value: tB(St.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const tt of St) "coverFront" === tt.kind && Bt.push({
              key: "covr",
              value: Tt("data", [Pt(Ir[tt.mimeType] ?? 0), Pt(0), Array.from(tt.data)])
            });
            break;
          case "trackNumber":
            if (rt) {
              const rt = void 0 !== tt.tracksTotal ? `${St}/${tt.tracksTotal}` : St.toString();
              Bt.push({
                key: "track",
                value: tB(rt)
              })
            } else Bt.push({
              key: "trkn",
              value: Tt("data", [Pt(0), Pt(0), ht(0), ht(St), ht(tt.tracksTotal ?? 0), ht(0)])
            });
            break;
          case "discNumber":
            rt || Bt.push({
              key: "disc",
              value: Tt("data", [Pt(0), Pt(0), ht(0), ht(St), ht(tt.discsTotal ?? 0), ht(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Lt.I)(kt)
        }
        if (tt.raw)
          for (const kt in tt.raw) {
            const St = tt.raw[kt];
            null == St || !rt && 4 !== kt.length || Bt.some((tt => tt.key === kt)) || ("string" === typeof St ? Bt.push({
              key: kt,
              value: tB(St)
            }) : St instanceof Uint8Array ? Bt.push({
              key: kt,
              value: Tt("data", [Pt(0), Pt(0), Array.from(St)])
            }) : St instanceof Ut.h && Bt.push({
              key: kt,
              value: Tt("data", [Pt(Ir[St.mimeType] ?? 0), Pt(0), Array.from(St.data)])
            }))
          }
        return Bt
      },
      Rr = tt => {
        const rt = Gr(tt, !1);
        return 0 === rt.length ? null : ut("meta", 0, 0, void 0, [Et(!1, "mdir", "", "appl"), Tt("ilst", void 0, rt.map((tt => Tt(tt.key, void 0, [tt.value]))))])
      },
      Er = tt => {
        const rt = Gr(tt, !0);
        return 0 === rt.length ? null : Tt("meta", void 0, [Et(!1, "mdta", ""), ut("keys", 0, 0, [Pt(rt.length)], rt.map((tt => Tt("mdta", [...Lt.Tc.encode(tt.key)])))), Tt("ilst", void 0, rt.map(((tt, rt) => {
          const Bt = String.fromCharCode(...Pt(rt + 1));
          return Tt(Bt, void 0, [tt.value])
        })))])
      },
      tB = tt => Tt("data", [Pt(1), Pt(0), ...Lt.Tc.encode(tt)]),
      rB = (tt, rt) => {
        switch (tt) {
          case "avc":
            return rt.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return rt
        }
      },
      BB = {
        avc: tt => tt.info.decoderConfig && Tt("avcC", [...(0, Lt.Yc)(tt.info.decoderConfig.description)]),
        hevc: tt => tt.info.decoderConfig && Tt("hvcC", [...(0, Lt.Yc)(tt.info.decoderConfig.description)]),
        vp8: xr,
        vp9: xr,
        av1: tt => Tt("av1C", (0, St.D)(tt.info.decoderConfig.codec)),
        prores: null
      },
      kB = (tt, rt, Bt) => {
        switch (tt) {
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
            return rt
        }
        if (Bt) switch (tt) {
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
        } else switch (tt) {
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
      SB = (tt, rt) => {
        switch (tt) {
          case "aac":
          case "mp3":
          case "vorbis":
            return Ur;
          case "opus":
            return fr;
          case "flac":
            return Kr;
          case "ac3":
            return Xr;
          case "eac3":
            return Qr;
          case "dts":
            return wr
        }
        if (rt) switch (tt) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return Mr
        } else switch (tt) {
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
            return Zr
        }
        return null
      },
      NB = {
        webvtt: "wvtt"
      },
      gB = {
        webvtt: tt => Tt("vttC", [...Lt.Tc.encode(tt.info.config.description)])
      },
      LB = tt => {
        (0, Lt.L)(3 === tt.length);
        let rt = 0;
        for (let Bt = 0; Bt < 3; Bt++) rt <<= 5, rt += tt.charCodeAt(Bt) - 96;
        return rt
      };
    var YB = Bt(43016),
      DB = Bt(43020);
    const dB = tt => {
        const rt = tt.filePos,
          Bt = dt(tt, 9),
          kt = new Wt.c(Bt);
        if (4095 !== kt.readBits(12)) return null;
        kt.skipBits(1);
        if (0 !== kt.readBits(2)) return null;
        const St = kt.readBits(1),
          Nt = kt.readBits(2) + 1,
          gt = kt.readBits(4);
        if (15 === gt) return null;
        kt.skipBits(1);
        const Lt = kt.readBits(3);
        if (0 === Lt) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        kt.skipBits(1), kt.skipBits(1), kt.skipBits(1), kt.skipBits(1);
        const Yt = kt.readBits(13);
        kt.skipBits(11);
        const Dt = kt.readBits(2) + 1;
        if (1 !== Dt) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let xt = null;
        return 1 === St ? tt.filePos -= 2 : xt = kt.readBits(16), {
          objectType: Nt,
          samplingFrequencyIndex: gt,
          channelConfiguration: Lt,
          frameLength: Yt,
          numberOfAacFrames: Dt,
          crcCheck: xt,
          startPos: rt
        }
      },
      xB = 57600,
      nB = tt => {
        const rt = {},
          Bt = tt.track;
        return void 0 !== Bt.metadata.name && (rt.name = Bt.metadata.name), rt
      },
      UB = function(tt, rt) {
        const Bt = tt * rt;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Bt) : Bt
      },
      MB = tt => {
        if (0 === tt.samples.length) return 0;
        let rt = 1 / 0,
          Bt = -1 / 0;
        for (let kt = 0; kt < tt.samples.length; kt++) {
          const St = tt.samples[kt];
          St.timestamp < rt && (rt = St.timestamp), St.timestamp + St.duration > Bt && (Bt = St.timestamp + St.duration)
        }
        return rt === 1 / 0 ? 0 : Bt - rt
      };
    class iB extends Mt {
      constructor(tt, rt) {
        super(tt), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new DB.d, this.auxWriter = new YB.c(this.auxTarget, !1), this.auxBoxWriter = new Zt(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Lt.mc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = rt, this.formatOptions = {
          ...rt._options
        }, this.isQuickTime = rt instanceof TB, this.isCmaf = rt instanceof VB, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (rt instanceof VB ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const tt = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((tt => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : tt instanceof DB.d)), this.boxWriter = new Zt(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof DB.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const tt = await this.output._getInitTarget(),
            rt = new YB.c(tt, !0);
          rt.start(), this.initWriter = rt, this.initBoxWriter = new Zt(rt)
        }
        const rt = this.output.tracks.some((tt => tt.isVideoTrack() && "avc" === tt.source._codec));
        {
          const tt = this.initBoxWriter ?? this.boxWriter;
          if ((0, Lt.L)(tt), this.formatOptions.onFtyp && tt.writer.startTrackingWrites(), tt.writeBox((tt => {
              const rt = 512;
              return tt.isQuickTime ? Tt("ftyp", [Ct("qt  "), Pt(rt), Ct("qt  ")]) : tt.fragmented ? tt.cmaf ? Tt("ftyp", [Ct("iso5"), Pt(rt), Ct("iso5"), Ct("iso6"), Ct("mp41"), Ct("cmfc"), Ct("dash")]) : Tt("ftyp", [Ct("iso5"), Pt(rt), Ct("iso5"), Ct("iso6"), Ct("mp41")]) : Tt("ftyp", [Ct("isom"), Pt(rt), Ct("isom"), tt.holdsAvc ? Ct("avc1") : [], Ct("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: rt,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: rt,
              start: Bt
            } = tt.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(rt, Bt)
          }
          this.ftypSize = tt.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Bt of this.output.tracks)
            if (void 0 === Bt.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Lt.L)(this.writer), (0, Lt.L)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = qt(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Bt of this.output.tracks) Bt.isVideoTrack() && Bt.metadata.decoderConfig ? this.getVideoTrackData(Bt, Bt.metadata.primingPacket ?? null, {
          decoderConfig: Bt.metadata.decoderConfig
        }) : Bt.isAudioTrack() && Bt.metadata.decoderConfig && this.getAudioTrackData(Bt, Bt.metadata.primingPacket ?? null, {
          decoderConfig: Bt.metadata.decoderConfig
        });
        tt()
      }
      allTracksAreKnown() {
        for (const tt of this.output.tracks)
          if (!tt.source._closed && !this.trackDatas.some((rt => rt.track === tt))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const tt = this.trackDatas.map((tt => {
          if ("video" === tt.type) return tt.info.decoderConfig.codec;
          if ("audio" === tt.type) return tt.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [tt.track.source._codec]
        }));
        return (tt => {
          let rt = (tt.hasVideo ? "video/" : tt.hasAudio ? "audio/" : "application/") + (tt.isQuickTime ? "quicktime" : "mp4");
          tt.codecStrings.length > 0 && (rt += `; codecs="${[...new Set(tt.codecStrings)].join(", ")}"`);
          return rt
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((tt => "video" === tt.type)),
          hasAudio: this.trackDatas.some((tt => "audio" === tt.type)),
          codecStrings: tt
        })
      }
      getVideoTrackData(tt, rt, Bt) {
        const kt = this.trackDatas.find((rt => rt.track === tt));
        if (kt) return kt;
        (0, St.$)(Bt, tt.source._codec), (0, Lt.L)(Bt), (0, Lt.L)(Bt.decoderConfig);
        const Nt = {
          ...Bt.decoderConfig
        };
        (0, Lt.L)(void 0 !== Nt.codedWidth), (0, Lt.L)(void 0 !== Nt.codedHeight);
        let gt = !1;
        if ("avc" !== tt.source._codec || Nt.description) {
          if ("hevc" === tt.source._codec && !Nt.description) {
            if (!rt) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const tt = (0, it.S)(rt.data);
            if (!tt) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            Nt.description = (0, it.nb)(tt), gt = !0
          }
        } else {
          if (!rt) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const tt = (0, it.P)(rt.data);
          if (!tt) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          Nt.description = (0, it.kb)(tt), gt = !0
        }
        const Yt = (0, Lt.fb)(1 / (tt.metadata.frameRate ?? xB), 1e6).den,
          Dt = Nt.displayAspectWidth,
          dt = Nt.displayAspectHeight,
          xt = void 0 === Dt || void 0 === dt ? {
            num: 1,
            den: 1
          } : (0, Lt.Qc)({
            num: Dt * Nt.codedHeight,
            den: dt * Nt.codedWidth
          }),
          nt = "ap4h" === Nt.codec || "ap4x" === Nt.codec,
          Ut = {
            muxer: this,
            track: tt,
            type: "video",
            info: {
              width: Nt.codedWidth,
              height: Nt.codedHeight,
              pixelAspectRatio: xt,
              decoderConfig: Nt,
              requiresAnnexBTransformation: gt,
              hasAlphaChannel: nt
            },
            timescale: Yt,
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
            avgBitrate: tt.source._nominalBitrate ?? tt.metadata.averageBitrate ?? 0,
            maxBitrate: tt.source._nominalBitrate ?? tt.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Ut), this.trackDatas.sort(((tt, rt) => tt.track.id - rt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Ut
      }
      getAudioTrackData(tt, rt, Bt) {
        const Nt = this.trackDatas.find((rt => rt.track === tt));
        if (Nt) return Nt;
        (0, St.W)(Bt, tt.source._codec), (0, Lt.L)(Bt), (0, Lt.L)(Bt.decoderConfig);
        const gt = {
          ...Bt.decoderConfig
        };
        let Dt = !1;
        if ("aac" === tt.source._codec && !gt.description) {
          if (!rt) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const tt = dB(Yt.tempFromBytes(rt.data));
          if (!tt) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Bt = kt.i[tt.samplingFrequencyIndex],
            St = kt.e[tt.channelConfiguration];
          if (void 0 === Bt || void 0 === St) throw new Error("Invalid ADTS frame header.");
          gt.description = (0, kt.l)({
            objectType: tt.objectType,
            outputSampleRate: Bt,
            outputNumberOfChannels: St
          }), Dt = !0
        }
        if (!rt) {
          if ("ac3" === tt.source._codec || "eac3" === tt.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === tt.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const dt = {
          muxer: this,
          track: tt,
          type: "audio",
          info: {
            numberOfChannels: Bt.decoderConfig.numberOfChannels,
            sampleRate: Bt.decoderConfig.sampleRate,
            decoderConfig: gt,
            requiresPcmTransformation: !this.isFragmented && St.m.includes(tt.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Dt,
            primingPacket: rt
          },
          timescale: gt.sampleRate,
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
          avgBitrate: tt.source._nominalBitrate ?? tt.metadata.averageBitrate ?? 0,
          maxBitrate: tt.source._nominalBitrate ?? tt.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(dt), this.trackDatas.sort(((tt, rt) => tt.track.id - rt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dt
      }
      getSubtitleTrackData(tt, rt) {
        const Bt = this.trackDatas.find((rt => rt.track === tt));
        if (Bt) return Bt;
        (0, St.Z)(rt), (0, Lt.L)(rt), (0, Lt.L)(rt.config);
        const kt = {
          muxer: this,
          track: tt,
          type: "subtitle",
          info: {
            config: rt.config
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
          avgBitrate: tt.source._nominalBitrate ?? tt.metadata.averageBitrate ?? 0,
          maxBitrate: tt.source._nominalBitrate ?? tt.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(kt), this.trackDatas.sort(((tt, rt) => tt.track.id - rt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kt
      }
      async addEncodedVideoPacket(tt, rt, Bt) {
        const kt = await this.mutex.acquire();
        try {
          const kt = this.getVideoTrackData(tt, rt, Bt);
          let St = rt.data;
          if (kt.info.requiresAnnexBTransformation) {
            const tt = [...(0, it.Z)(St)].map((tt => St.subarray(tt.offset, tt.offset + tt.length)));
            if (0 === tt.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            St = (0, it.B)(tt, 4)
          }
          this.validateTimestamp(kt.track, rt.timestamp, "key" === rt.type);
          const Nt = this.createSampleForTrack(kt, St, rt.timestamp, rt.duration, rt.type);
          await this.registerSample(kt, Nt)
        } finally {
          kt()
        }
      }
      async addEncodedAudioPacket(tt, rt, Bt) {
        const kt = await this.mutex.acquire();
        try {
          const kt = this.getAudioTrackData(tt, rt, Bt);
          let Nt = rt.data;
          if (kt.info.requiresAdtsStripping) {
            const tt = dB(Yt.tempFromBytes(Nt));
            if (!tt) throw new Error("Expected ADTS frame, didn't get one.");
            const rt = null === tt.crcCheck ? 7 : 9;
            Nt = Nt.subarray(rt)
          }
          this.validateTimestamp(kt.track, rt.timestamp, "key" === rt.type);
          let gt = rt.timestamp,
            Lt = rt.duration;
          if (kt.info.requiresPcmTransformation) {
            const tt = (0, St.S)(kt.info.decoderConfig.codec).sampleSize * kt.info.numberOfChannels;
            if (Lt = Nt.byteLength / tt / kt.info.sampleRate, null !== kt.info.expectedNextPcmPacketTimestamp) {
              const tt = gt - kt.info.expectedNextPcmPacketTimestamp;
              if (tt < .01) gt = kt.info.expectedNextPcmPacketTimestamp;
              else {
                const rt = await this.padWithSilence(kt, kt.info.expectedNextPcmPacketTimestamp, tt);
                gt = kt.info.expectedNextPcmPacketTimestamp + rt
              }
            }
            kt.info.expectedNextPcmPacketTimestamp = gt + Lt
          }
          const Dt = this.createSampleForTrack(kt, Nt, gt, Lt, rt.type);
          await this.registerSample(kt, Dt)
        } finally {
          kt()
        }
      }
      async padWithSilence(tt, rt, Bt) {
        const kt = UB(Bt, tt.timescale);
        if (Bt = kt / tt.timescale, kt > 0) {
          const {
            sampleSize: Nt,
            silentValue: gt
          } = (0, St.S)(tt.info.decoderConfig.codec), Lt = kt * tt.info.numberOfChannels, Yt = new Uint8Array(Nt * Lt).fill(gt), Dt = this.createSampleForTrack(tt, new Uint8Array(Yt.buffer), rt, Bt, "key");
          await this.registerSample(tt, Dt)
        }
        return Bt
      }
      async addSubtitleCue(tt, rt, Bt) {
        const kt = await this.mutex.acquire();
        try {
          const kt = this.getSubtitleTrackData(tt, Bt);
          this.validateTimestamp(kt.track, rt.timestamp, !0), "webvtt" === tt.source._codec && (kt.cueQueue.push(rt), await this.processWebVTTCues(kt, rt.timestamp))
        } finally {
          kt()
        }
      }
      async processWebVTTCues(tt, rt) {
        for (; tt.cueQueue.length > 0;) {
          tt.lastCueEndTimestamp ??= Math.min(0, tt.cueQueue[0].timestamp);
          const Bt = new Set([]);
          for (const Dt of tt.cueQueue)(0, Lt.L)(Dt.timestamp <= rt), (0, Lt.L)(tt.lastCueEndTimestamp <= Dt.timestamp + Dt.duration), Bt.add(Math.max(Dt.timestamp, tt.lastCueEndTimestamp)), Bt.add(Dt.timestamp + Dt.duration);
          const kt = [...Bt].sort(((tt, rt) => tt - rt)),
            St = kt[0],
            Nt = kt[1] ?? St;
          if (rt < Nt) break;
          if (tt.lastCueEndTimestamp < St) {
            this.auxWriter.seek(0);
            const rt = zr();
            this.auxBoxWriter.writeBox(rt);
            const Bt = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              kt = this.createSampleForTrack(tt, Bt, tt.lastCueEndTimestamp, St - tt.lastCueEndTimestamp, "key");
            await this.registerSample(tt, kt), tt.lastCueEndTimestamp = St
          }
          this.auxWriter.seek(0);
          for (let rt = 0; rt < tt.cueQueue.length; rt++) {
            const Bt = tt.cueQueue[rt];
            if (Bt.timestamp >= Nt) break;
            ft.f.lastIndex = 0;
            const kt = ft.f.test(Bt.text),
              gt = Bt.timestamp + Bt.duration;
            let Lt = tt.cueToSourceId.get(Bt);
            if (void 0 === Lt && Nt < gt && (Lt = tt.nextSourceId++, tt.cueToSourceId.set(Bt, Lt)), Bt.notes) {
              const tt = or(Bt.notes);
              this.auxBoxWriter.writeBox(tt)
            }
            const Yt = lr(Bt.text, kt ? St : null, Bt.identifier ?? null, Bt.settings ?? null, Lt ?? null);
            this.auxBoxWriter.writeBox(Yt), gt === Nt && tt.cueQueue.splice(rt--, 1)
          }
          const gt = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            Yt = this.createSampleForTrack(tt, gt, St, Nt - St, "key");
          await this.registerSample(tt, Yt), tt.lastCueEndTimestamp = Nt
        }
      }
      createSampleForTrack(tt, rt, Bt, kt, St) {
        return {
          timestamp: Bt,
          decodeTimestamp: Bt,
          duration: kt,
          data: rt,
          size: rt.byteLength,
          type: St,
          timescaleUnitsToNextSample: UB(kt, tt.timescale)
        }
      }
      processTimestamps(tt, rt) {
        if (0 === tt.timestampProcessingQueue.length) return;
        if ("audio" === tt.type && tt.info.requiresPcmTransformation) {
          (0, Lt.L)(!this.isFragmented), tt.startTimestampOffset ??= tt.timestampProcessingQueue[0].timestamp;
          let rt = 0;
          for (let Bt = 0; Bt < tt.timestampProcessingQueue.length; Bt++) {
            const kt = tt.timestampProcessingQueue[Bt];
            rt += UB(kt.duration, tt.timescale)
          }
          if (0 === tt.timeToSampleTable.length) tt.timeToSampleTable.push({
            sampleCount: rt,
            sampleDelta: 1
          });
          else {
            (0, Lt.Xb)(tt.timeToSampleTable).sampleCount += rt
          }
          return void(tt.timestampProcessingQueue.length = 0)
        }
        const Bt = tt.timestampProcessingQueue.map((tt => tt.timestamp)).sort(((tt, rt) => tt - rt));
        this.isFragmented ? tt.startTimestampOffset ??= Math.min(Bt[0], 0) : tt.startTimestampOffset ??= Bt[0];
        for (let kt = 0; kt < tt.timestampProcessingQueue.length; kt++) {
          const rt = tt.timestampProcessingQueue[kt];
          rt.decodeTimestamp = Bt[kt];
          const St = UB(rt.timestamp - rt.decodeTimestamp, tt.timescale),
            Nt = UB(rt.duration, tt.timescale);
          if (null !== tt.lastTimescaleUnits) {
            (0, Lt.L)(tt.lastSample);
            const Bt = UB(rt.decodeTimestamp, tt.timescale, !1),
              kt = Math.round(Bt - tt.lastTimescaleUnits);
            if ((0, Lt.L)(kt >= 0), tt.lastTimescaleUnits += kt, tt.lastSample.timescaleUnitsToNextSample = kt, !this.isFragmented) {
              let rt = (0, Lt.Xb)(tt.timeToSampleTable);
              if ((0, Lt.L)(rt), 1 === rt.sampleCount) {
                rt.sampleDelta = kt;
                const Bt = tt.timeToSampleTable[tt.timeToSampleTable.length - 2];
                Bt && Bt.sampleDelta === kt && (Bt.sampleCount++, tt.timeToSampleTable.pop(), rt = Bt)
              } else rt.sampleDelta !== kt && (rt.sampleCount--, tt.timeToSampleTable.push(rt = {
                sampleCount: 1,
                sampleDelta: kt
              }));
              rt.sampleDelta === Nt ? rt.sampleCount++ : tt.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: Nt
              });
              const Bt = (0, Lt.Xb)(tt.compositionTimeOffsetTable);
              (0, Lt.L)(Bt), Bt.sampleCompositionTimeOffset === St ? Bt.sampleCount++ : tt.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: St
              })
            }
          } else tt.lastTimescaleUnits = UB(rt.decodeTimestamp, tt.timescale, !1), this.isFragmented || (tt.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: Nt
          }), tt.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: St
          }));
          tt.lastSample = rt
        }
        if (tt.timestampProcessingQueue.length = 0, (0, Lt.L)(tt.lastSample), (0, Lt.L)(null !== tt.lastTimescaleUnits), void 0 !== rt && 0 === tt.lastSample.timescaleUnitsToNextSample) {
          (0, Lt.L)("key" === rt.type);
          const Bt = UB(rt.timestamp, tt.timescale, !1),
            kt = Math.round(Bt - tt.lastTimescaleUnits);
          tt.lastSample.timescaleUnitsToNextSample = kt
        }
      }
      async registerSample(tt, rt) {
        "key" === rt.type && this.processTimestamps(tt, rt), tt.timestampProcessingQueue.push(rt), this.isFragmented ? (tt.sampleQueue.push(rt), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(tt, rt) : await this.addSampleToTrack(tt, rt)
      }
      async addSampleToTrack(tt, rt) {
        if (!this.isFragmented && (tt.samples.push(rt), "reserve" === this.fastStart)) {
          const rt = tt.track.metadata.maximumPacketCount;
          if ((0, Lt.L)(void 0 !== rt), tt.samples.length > rt) throw new Error(`Track #${tt.track.id} has already reached the maximum packet count (${rt}). Either add less packets or increase the maximum packet count.`)
        }
        let Bt = !1;
        if (tt.currentChunk) {
          tt.currentChunk.startTimestamp = Math.min(tt.currentChunk.startTimestamp, rt.timestamp);
          const kt = rt.timestamp - tt.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const St = this.trackDatas.every((Bt => {
              if (tt === Bt) return "key" === rt.type;
              const kt = Bt.sampleQueue[0];
              return kt ? "key" === kt.type : Bt.closed
            }));
            kt >= this.minimumFragmentDuration && St && rt.timestamp > this.maxWrittenTimestamp && (Bt = !0, await this.finalizeFragment())
          } else Bt = kt >= .5
        } else Bt = !0;
        Bt && (tt.currentChunk && await this.finalizeCurrentChunk(tt), tt.currentChunk = {
          startTimestamp: rt.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Lt.L)(tt.currentChunk), tt.currentChunk.samples.push(rt), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, rt.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, rt.timestamp + rt.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, rt.timestamp))
      }
      async finalizeCurrentChunk(tt) {
        if ((0, Lt.L)(!this.isFragmented), (0, Lt.L)(this.writer), !tt.currentChunk) return;
        tt.finalizedChunks.push(tt.currentChunk), this.finalizedChunks.push(tt.currentChunk);
        let rt = tt.currentChunk.samples.length;
        if ("audio" === tt.type && tt.info.requiresPcmTransformation && (rt = tt.currentChunk.samples.reduce(((rt, Bt) => rt + UB(Bt.duration, tt.timescale)), 0)), 0 !== tt.compactlyCodedChunkTable.length && (0, Lt.Xb)(tt.compactlyCodedChunkTable).samplesPerChunk === rt || tt.compactlyCodedChunkTable.push({
            firstChunk: tt.finalizedChunks.length,
            samplesPerChunk: rt
          }), "in-memory" !== this.fastStart) {
          tt.currentChunk.offset = this.writer.getPos();
          for (const rt of tt.currentChunk.samples)(0, Lt.L)(rt.data), this.writer.write(rt.data), rt.data = null;
          await this.writer.flush()
        } else tt.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Lt.L)(this.isFragmented), tt || this.allTracksAreKnown()) tt: for (;;) {
          let rt = null,
            Bt = 1 / 0;
          for (const St of this.trackDatas) {
            if (!tt && 0 === St.sampleQueue.length && !St.closed) break tt;
            St.sampleQueue.length > 0 && St.sampleQueue[0].timestamp < Bt && (rt = St, Bt = St.sampleQueue[0].timestamp)
          }
          if (!rt) break;
          const kt = rt.sampleQueue.shift();
          await this.addSampleToTrack(rt, kt)
        }
      }
      async finalizeFragment() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Lt.L)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const tt = this.initBoxWriter ?? this.boxWriter;
          (0, Lt.L)(tt), this.formatOptions.onMoov && tt.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const rt = zt(this);
          if (tt.writeBox(rt), this.formatOptions.onMoov) {
            const {
              data: rt,
              start: Bt
            } = tt.writer.stopTrackingWrites();
            this.formatOptions.onMoov(rt, Bt)
          }
          if (this.isCmaf) {
            (0, Lt.L)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Zt(this.writer);
            const tt = this.boxWriter.measureBox(Jt()),
              rt = this.boxWriter.measureBox(At(this, 0));
            this.segmentHeaderSize = tt + rt, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Lt.L)(this.writer), (0, Lt.L)(this.boxWriter);
        const rt = this.trackDatas.filter((tt => tt.currentChunk));
        if (0 === rt.length) return void(tt && await this.writer.flush());
        const Bt = this.nextFragmentNumber++,
          kt = ar(Bt, rt),
          St = this.writer.getPos(),
          Nt = St + this.boxWriter.measureBox(kt);
        let gt = Nt + 8,
          Yt = 1 / 0;
        for (let Ut = 0; Ut < rt.length; Ut++) {
          const tt = rt[Ut];
          (0, Lt.L)(tt.currentChunk), (0, Lt.L)(null !== tt.startTimestampOffset), tt.currentChunk.offset = gt, tt.currentChunk.moofOffset = St, tt.currentChunk.trafIndex = Ut, tt.currentChunk.startTimestamp -= tt.startTimestampOffset;
          for (const rt of tt.currentChunk.samples) gt += rt.size, rt.timestamp -= tt.startTimestampOffset, rt.decodeTimestamp -= tt.startTimestampOffset;
          Yt = Math.min(Yt, tt.currentChunk.startTimestamp)
        }
        const Dt = gt - Nt,
          dt = Dt >= 2 ** 32;
        if (dt)
          for (const Lt of rt) Lt.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const xt = ar(Bt, rt);
        if (this.boxWriter.writeBox(xt), this.formatOptions.onMoof) {
          const {
            data: tt,
            start: rt
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(tt, rt, Yt)
        }(0, Lt.L)(this.writer.getPos() === Nt), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const nt = qt(dt);
        nt.size = Dt, this.boxWriter.writeBox(nt), this.writer.seek(Nt + (dt ? 16 : 8));
        for (const Lt of rt)
          for (const tt of Lt.currentChunk.samples) this.writer.write(tt.data), tt.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: tt,
            start: rt
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(tt, rt)
        }
        for (const Lt of rt) Lt.finalizedChunks.push(Lt.currentChunk), this.finalizedChunks.push(Lt.currentChunk), Lt.currentChunk = null;
        tt && await this.writer.flush()
      }
      async registerSampleFastStartReserve(tt, rt) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(tt, rt)) : tt.sampleQueue.push(rt)
      }
      async createFastStartReserveMdat() {
        (0, Lt.L)(this.writer), (0, Lt.L)(this.boxWriter), this.ensureOneEnabledTrack();
        const tt = zt(this),
          rt = this.boxWriter.measureBox(tt) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Lt.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize + rt), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = qt(!0), this.boxWriter.writeBox(this.mdat);
        for (const Bt of this.trackDatas) {
          for (const tt of Bt.sampleQueue) await this.addSampleToTrack(Bt, tt);
          Bt.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Lt.L)("reserve" === this.fastStart);
        let tt = 0;
        for (const rt of this.trackDatas) {
          const Bt = rt.track.metadata.maximumPacketCount;
          (0, Lt.L)(void 0 !== Bt), tt += 8 * Math.ceil(2 / 3 * Bt), tt += 4 * Bt, tt += 8 * Math.ceil(2 / 3 * Bt), tt += 12 * Math.ceil(2 / 3 * Bt), tt += 4 * Bt, tt += 8 * Bt
        }
        return tt
      }
      async onTrackClose(tt) {
        const rt = await this.mutex.acquire(),
          Bt = this.trackDatas.find((rt => rt.track === tt));
        Bt && (Bt.closed = !0, "subtitle" === Bt.type && "webvtt" === tt.source._codec && await this.processWebVTTCues(Bt, 1 / 0), this.processTimestamps(Bt)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), rt()
      }
      ensureOneEnabledTrack() {
        for (const tt of ["video", "audio", "subtitle"]) {
          const rt = this.trackDatas.filter((rt => rt.type === tt));
          if (0 === rt.length) continue;
          if (!rt.some((tt => !1 !== tt.track.metadata.disposition?.default))) {
            const tt = rt[0];
            tt.track.metadata.disposition = {
              ...tt.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Lt.L)(this.isFragmented);
        const tt = await this.mutex.acquire();
        try {
          for (const tt of this.trackDatas) "subtitle" === tt.type && "webvtt" === tt.track.source._codec && await this.processWebVTTCues(tt, 1 / 0), this.processTimestamps(tt);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          tt()
        }
      }
      async finalize() {
        const tt = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Bt of this.trackDatas) Bt.closed = !0, "subtitle" === Bt.type && "webvtt" === Bt.track.source._codec && await this.processWebVTTCues(Bt, 1 / 0), this.processTimestamps(Bt);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Bt of this.trackDatas) {
            await this.finalizeCurrentChunk(Bt);
            const tt = MB(Bt);
            if (tt > 0) {
              let rt = 0;
              for (const tt of Bt.samples) rt += tt.size;
              Bt.avgBitrate = Math.round(8 * rt / tt)
            } else Bt.avgBitrate = 0;
            let rt = 0,
              kt = 0,
              St = 0;
            for (let Nt = 0; Nt < Bt.samples.length; Nt++) {
              const tt = Bt.samples[Nt];
              for (kt += tt.size; tt.decodeTimestamp - Bt.samples[rt].decodeTimestamp >= 1;) kt -= Bt.samples[rt].size, rt++;
              St = Math.max(St, kt)
            }
            if (Bt.maxBitrate = 8 * St, null !== Bt.startTimestampOffset)
              for (let Nt = 0; Nt < Bt.samples.length; Nt++) {
                const tt = Bt.samples[Nt];
                tt.timestamp -= Bt.startTimestampOffset, tt.decodeTimestamp -= Bt.startTimestampOffset
              }
          }
        if ((0, Lt.L)(this.writer), (0, Lt.L)(this.boxWriter), "in-memory" === this.fastStart) {
          let tt;
          this.mdat = qt(!1);
          for (let Bt = 0; Bt < 2; Bt++) {
            const rt = zt(this),
              Bt = this.boxWriter.measureBox(rt);
            tt = this.boxWriter.measureBox(this.mdat);
            let kt = this.writer.getPos() + Bt + tt;
            for (const St of this.finalizedChunks) {
              St.offset = kt;
              for (const {
                  data: rt
                }
                of St.samples)(0, Lt.L)(rt), kt += rt.byteLength, tt += rt.byteLength
            }
            if (kt < 2 ** 32) break;
            tt >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const rt = zt(this);
          if (this.boxWriter.writeBox(rt), this.formatOptions.onMoov) {
            const {
              data: tt,
              start: rt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(tt, rt)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = tt, this.boxWriter.writeBox(this.mdat);
          for (const Bt of this.finalizedChunks)
            for (const tt of Bt.samples)(0, Lt.L)(tt.data), this.writer.write(tt.data), tt.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: tt,
              start: rt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(tt, rt)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const tt = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Jt()), this.boxWriter.writeBox(At(this, tt))
          } else {
            const tt = this.writer.getPos(),
              Bt = (rt = this.trackDatas, Tt("mfra", void 0, [...rt.map(Ar), qr()]));
            this.boxWriter.writeBox(Bt);
            const kt = this.writer.getPos() - tt;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(kt)
          }
        else {
          (0, Lt.L)(this.mdat);
          const tt = this.boxWriter.offsets.get(this.mdat);
          (0, Lt.L)(void 0 !== tt);
          const rt = this.writer.getPos() - tt;
          if (this.mdat.size = rt, this.mdat.largeSize = rt >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: tt,
              start: rt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(tt, rt)
          }
          const Bt = zt(this);
          if ("reserve" === this.fastStart) {
            (0, Lt.L)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Bt);
            const tt = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: tt
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Bt);
          if (this.formatOptions.onMoov) {
            const {
              data: tt,
              start: rt
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(tt, rt)
          }
        }
        var rt;
        tt()
      }
    }
    class WB {
      constructor(tt) {
        this.value = tt
      }
    }
    class fB {
      constructor(tt) {
        this.value = tt
      }
    }
    class KB {
      constructor(tt) {
        this.value = tt
      }
    }
    class ZB {
      constructor(tt) {
        this.value = tt
      }
    }
    var XB;
    ! function(tt) {
      tt[tt.EBML = 440786851] = "EBML", tt[tt.EBMLVersion = 17030] = "EBMLVersion", tt[tt.EBMLReadVersion = 17143] = "EBMLReadVersion", tt[tt.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", tt[tt.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", tt[tt.DocType = 17026] = "DocType", tt[tt.DocTypeVersion = 17031] = "DocTypeVersion", tt[tt.DocTypeReadVersion = 17029] = "DocTypeReadVersion", tt[tt.Void = 236] = "Void", tt[tt.Segment = 408125543] = "Segment", tt[tt.SeekHead = 290298740] = "SeekHead", tt[tt.Seek = 19899] = "Seek", tt[tt.SeekID = 21419] = "SeekID", tt[tt.SeekPosition = 21420] = "SeekPosition", tt[tt.Duration = 17545] = "Duration", tt[tt.Info = 357149030] = "Info", tt[tt.TimestampScale = 2807729] = "TimestampScale", tt[tt.MuxingApp = 19840] = "MuxingApp", tt[tt.WritingApp = 22337] = "WritingApp", tt[tt.Tracks = 374648427] = "Tracks", tt[tt.TrackEntry = 174] = "TrackEntry", tt[tt.TrackNumber = 215] = "TrackNumber", tt[tt.TrackUID = 29637] = "TrackUID", tt[tt.TrackType = 131] = "TrackType", tt[tt.FlagEnabled = 185] = "FlagEnabled", tt[tt.FlagDefault = 136] = "FlagDefault", tt[tt.FlagForced = 21930] = "FlagForced", tt[tt.FlagOriginal = 21934] = "FlagOriginal", tt[tt.FlagHearingImpaired = 21931] = "FlagHearingImpaired", tt[tt.FlagVisualImpaired = 21932] = "FlagVisualImpaired", tt[tt.FlagCommentary = 21935] = "FlagCommentary", tt[tt.FlagLacing = 156] = "FlagLacing", tt[tt.Name = 21358] = "Name", tt[tt.Language = 2274716] = "Language", tt[tt.LanguageBCP47 = 2274717] = "LanguageBCP47", tt[tt.CodecID = 134] = "CodecID", tt[tt.CodecPrivate = 25506] = "CodecPrivate", tt[tt.CodecDelay = 22186] = "CodecDelay", tt[tt.SeekPreRoll = 22203] = "SeekPreRoll", tt[tt.DefaultDuration = 2352003] = "DefaultDuration", tt[tt.Video = 224] = "Video", tt[tt.PixelWidth = 176] = "PixelWidth", tt[tt.PixelHeight = 186] = "PixelHeight", tt[tt.DisplayWidth = 21680] = "DisplayWidth", tt[tt.DisplayHeight = 21690] = "DisplayHeight", tt[tt.DisplayUnit = 21682] = "DisplayUnit", tt[tt.AlphaMode = 21440] = "AlphaMode", tt[tt.Audio = 225] = "Audio", tt[tt.SamplingFrequency = 181] = "SamplingFrequency", tt[tt.Channels = 159] = "Channels", tt[tt.BitDepth = 25188] = "BitDepth", tt[tt.SimpleBlock = 163] = "SimpleBlock", tt[tt.BlockGroup = 160] = "BlockGroup", tt[tt.Block = 161] = "Block", tt[tt.BlockAdditions = 30113] = "BlockAdditions", tt[tt.BlockMore = 166] = "BlockMore", tt[tt.BlockAdditional = 165] = "BlockAdditional", tt[tt.BlockAddID = 238] = "BlockAddID", tt[tt.BlockDuration = 155] = "BlockDuration", tt[tt.ReferenceBlock = 251] = "ReferenceBlock", tt[tt.Cluster = 524531317] = "Cluster", tt[tt.Timestamp = 231] = "Timestamp", tt[tt.Cues = 475249515] = "Cues", tt[tt.CuePoint = 187] = "CuePoint", tt[tt.CueTime = 179] = "CueTime", tt[tt.CueTrackPositions = 183] = "CueTrackPositions", tt[tt.CueTrack = 247] = "CueTrack", tt[tt.CueClusterPosition = 241] = "CueClusterPosition", tt[tt.Colour = 21936] = "Colour", tt[tt.MatrixCoefficients = 21937] = "MatrixCoefficients", tt[tt.TransferCharacteristics = 21946] = "TransferCharacteristics", tt[tt.Primaries = 21947] = "Primaries", tt[tt.Range = 21945] = "Range", tt[tt.Projection = 30320] = "Projection", tt[tt.ProjectionType = 30321] = "ProjectionType", tt[tt.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", tt[tt.ProjectionPosePitch = 30324] = "ProjectionPosePitch", tt[tt.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", tt[tt.Attachments = 423732329] = "Attachments", tt[tt.AttachedFile = 24999] = "AttachedFile", tt[tt.FileDescription = 18046] = "FileDescription", tt[tt.FileName = 18030] = "FileName", tt[tt.FileMediaType = 18016] = "FileMediaType", tt[tt.FileData = 18012] = "FileData", tt[tt.FileUID = 18094] = "FileUID", tt[tt.Chapters = 272869232] = "Chapters", tt[tt.Tags = 307544935] = "Tags", tt[tt.Tag = 29555] = "Tag", tt[tt.Targets = 25536] = "Targets", tt[tt.TargetTypeValue = 26826] = "TargetTypeValue", tt[tt.TargetType = 25546] = "TargetType", tt[tt.TagTrackUID = 25541] = "TagTrackUID", tt[tt.TagEditionUID = 25545] = "TagEditionUID", tt[tt.TagChapterUID = 25540] = "TagChapterUID", tt[tt.TagAttachmentUID = 25542] = "TagAttachmentUID", tt[tt.SimpleTag = 26568] = "SimpleTag", tt[tt.TagName = 17827] = "TagName", tt[tt.TagLanguage = 17530] = "TagLanguage", tt[tt.TagString = 17543] = "TagString", tt[tt.TagBinary = 17541] = "TagBinary", tt[tt.ContentEncodings = 28032] = "ContentEncodings", tt[tt.ContentEncoding = 25152] = "ContentEncoding", tt[tt.ContentEncodingOrder = 20529] = "ContentEncodingOrder", tt[tt.ContentEncodingScope = 20530] = "ContentEncodingScope", tt[tt.ContentCompression = 20532] = "ContentCompression", tt[tt.ContentCompAlgo = 16980] = "ContentCompAlgo", tt[tt.ContentCompSettings = 16981] = "ContentCompSettings", tt[tt.ContentEncryption = 20533] = "ContentEncryption"
    }(XB || (XB = {}));
    XB.EBML, XB.Segment, XB.SeekHead, XB.Info, XB.Cluster, XB.Tracks, XB.Cues, XB.Attachments, XB.Chapters, XB.Tags;
    const QB = tt => tt < 256 ? 1 : tt < 65536 ? 2 : tt < 1 << 24 ? 3 : tt < 2 ** 32 ? 4 : tt < 2 ** 40 ? 5 : 6,
      wB = tt => tt < 256n ? 1 : tt < 65536n ? 2 : tt < 1n << 24n ? 3 : tt < 1n << 32n ? 4 : tt < 1n << 40n ? 5 : tt < 1n << 48n ? 6 : tt < 1n << 56n ? 7 : 8,
      hB = tt => tt >= -64 && tt < 64 ? 1 : tt >= -8192 && tt < 8192 ? 2 : tt >= -1048576 && tt < 1 << 20 ? 3 : tt >= -(1 << 27) && tt < 1 << 27 ? 4 : tt >= -(2 ** 34) && tt < 2 ** 34 ? 5 : 6;
    class OB {
      constructor(tt) {
        this.writer = tt, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(tt) {
        this.helperView.setUint8(0, tt), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(tt) {
        this.helperView.setFloat32(0, tt, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(tt) {
        this.helperView.setFloat64(0, tt, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QB(tt),
          Bt = 0;
        switch (rt) {
          case 6:
            this.helperView.setUint8(Bt++, tt / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Bt++, tt / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Bt++, tt >> 24);
          case 3:
            this.helperView.setUint8(Bt++, tt >> 16);
          case 2:
            this.helperView.setUint8(Bt++, tt >> 8);
          case 1:
            this.helperView.setUint8(Bt++, tt);
            break;
          default:
            throw new Error("Bad unsigned int size " + rt)
        }
        this.writer.write(this.helper.subarray(0, Bt))
      }
      writeUnsignedBigInt(tt) {
        let rt = 0;
        for (let Bt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wB(tt)) - 1; Bt >= 0; Bt--) this.helperView.setUint8(rt++, Number(tt >> BigInt(8 * Bt) & 0xffn));
        this.writer.write(this.helper.subarray(0, rt))
      }
      writeSignedInt(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hB(tt);
        tt < 0 && (tt += 2 ** (8 * rt)), this.writeUnsignedInt(tt, rt)
      }
      writeVarInt(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (tt => {
            if (tt < 127) return 1;
            if (tt < 16383) return 2;
            if (tt < 2097151) return 3;
            if (tt < 268435455) return 4;
            if (tt < 2 ** 35 - 1) return 5;
            if (tt < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + tt)
          })(tt),
          Bt = 0;
        switch (rt) {
          case 1:
            this.helperView.setUint8(Bt++, 128 | tt);
            break;
          case 2:
            this.helperView.setUint8(Bt++, 64 | tt >> 8), this.helperView.setUint8(Bt++, tt);
            break;
          case 3:
            this.helperView.setUint8(Bt++, 32 | tt >> 16), this.helperView.setUint8(Bt++, tt >> 8), this.helperView.setUint8(Bt++, tt);
            break;
          case 4:
            this.helperView.setUint8(Bt++, 16 | tt >> 24), this.helperView.setUint8(Bt++, tt >> 16), this.helperView.setUint8(Bt++, tt >> 8), this.helperView.setUint8(Bt++, tt);
            break;
          case 5:
            this.helperView.setUint8(Bt++, 8 | tt / 2 ** 32 & 7), this.helperView.setUint8(Bt++, tt >> 24), this.helperView.setUint8(Bt++, tt >> 16), this.helperView.setUint8(Bt++, tt >> 8), this.helperView.setUint8(Bt++, tt);
            break;
          case 6:
            this.helperView.setUint8(Bt++, 4 | tt / 2 ** 40 & 3), this.helperView.setUint8(Bt++, tt / 2 ** 32 | 0), this.helperView.setUint8(Bt++, tt >> 24), this.helperView.setUint8(Bt++, tt >> 16), this.helperView.setUint8(Bt++, tt >> 8), this.helperView.setUint8(Bt++, tt);
            break;
          default:
            throw new Error("Bad EBML varint size " + rt)
        }
        this.writer.write(this.helper.subarray(0, Bt))
      }
      writeAsciiString(tt) {
        this.writer.write(new Uint8Array(tt.split("").map((tt => tt.charCodeAt(0)))))
      }
      writeEBML(tt) {
        if (null !== tt)
          if (tt instanceof Uint8Array) this.writer.write(tt);
          else if (Array.isArray(tt))
          for (const rt of tt) this.writeEBML(rt);
        else if (this.offsets.set(tt, this.writer.getPos()), this.writeUnsignedInt(tt.id), Array.isArray(tt.data)) {
          const rt = this.writer.getPos(),
            Bt = -1 === tt.size ? 1 : tt.size ?? 4; - 1 === tt.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Bt);
          const kt = this.writer.getPos();
          if (this.dataOffsets.set(tt, kt), this.writeEBML(tt.data), -1 !== tt.size) {
            const tt = this.writer.getPos() - kt,
              St = this.writer.getPos();
            this.writer.seek(rt), this.writeVarInt(tt, Bt), this.writer.seek(St)
          }
        } else if ("number" === typeof tt.data) {
          const rt = tt.size ?? QB(tt.data);
          this.writeVarInt(rt), this.writeUnsignedInt(tt.data, rt)
        } else if ("bigint" === typeof tt.data) {
          const rt = tt.size ?? wB(tt.data);
          this.writeVarInt(rt), this.writeUnsignedBigInt(tt.data, rt)
        } else if ("string" === typeof tt.data) this.writeVarInt(tt.data.length), this.writeAsciiString(tt.data);
        else if (tt.data instanceof Uint8Array) this.writeVarInt(tt.data.byteLength, tt.size), this.writer.write(tt.data);
        else if (tt.data instanceof WB) this.writeVarInt(4), this.writeFloat32(tt.data.value);
        else if (tt.data instanceof fB) this.writeVarInt(8), this.writeFloat64(tt.data.value);
        else if (tt.data instanceof KB) {
          const rt = tt.size ?? hB(tt.data.value);
          this.writeVarInt(rt), this.writeSignedInt(tt.data.value, rt)
        } else if (tt.data instanceof ZB) {
          const rt = Lt.Tc.encode(tt.data.value);
          this.writeVarInt(rt.length), this.writer.write(rt)
        } else(0, Lt.I)(tt.data)
      }
    }
    const jB = {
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
    const PB = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class cB extends Mt {
      constructor(tt, rt) {
        super(tt), this.trackDatas = [], this.allTracksKnown = (0, Lt.mc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = rt
      }
      async start() {
        const tt = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new OB(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const rt of this.output.tracks) rt.isVideoTrack() && rt.metadata.decoderConfig ? this.getVideoTrackData(rt, rt.metadata.primingPacket ?? null, {
          decoderConfig: rt.metadata.decoderConfig
        }) : rt.isAudioTrack() && rt.metadata.decoderConfig && this.getAudioTrackData(rt, rt.metadata.primingPacket ?? null, {
          decoderConfig: rt.metadata.decoderConfig
        });
        tt()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const tt = {
          id: XB.EBML,
          data: [{
            id: XB.EBMLVersion,
            data: 1
          }, {
            id: XB.EBMLReadVersion,
            data: 1
          }, {
            id: XB.EBMLMaxIDLength,
            data: 4
          }, {
            id: XB.EBMLMaxSizeLength,
            data: 8
          }, {
            id: XB.DocType,
            data: this.format instanceof JB ? "webm" : "matroska"
          }, {
            id: XB.DocTypeVersion,
            data: 4
          }, {
            id: XB.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(tt), this.format._options.onEbmlHeader) {
          const {
            data: tt,
            start: rt
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(tt, rt)
        }
      }
      maybeCreateSeekHead(tt) {
        if (this.format._options.appendOnly) return;
        const rt = new Uint8Array([28, 83, 187, 107]),
          Bt = new Uint8Array([21, 73, 169, 102]),
          kt = new Uint8Array([22, 84, 174, 107]),
          St = new Uint8Array([25, 65, 164, 105]),
          Nt = new Uint8Array([18, 84, 195, 103]),
          gt = {
            id: XB.SeekHead,
            data: [{
              id: XB.Seek,
              data: [{
                id: XB.SeekID,
                data: Bt
              }, {
                id: XB.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: XB.Seek,
              data: [{
                id: XB.SeekID,
                data: kt
              }, {
                id: XB.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: XB.Seek,
              data: [{
                id: XB.SeekID,
                data: St
              }, {
                id: XB.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: XB.Seek,
              data: [{
                id: XB.SeekID,
                data: Nt
              }, {
                id: XB.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: XB.Seek,
              data: [{
                id: XB.SeekID,
                data: rt
              }, {
                id: XB.SeekPosition,
                size: 5,
                data: tt ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = gt
      }
      createSegmentInfo() {
        const tt = {
          id: XB.Duration,
          data: new fB(0)
        };
        this.segmentDuration = tt;
        const rt = {
          id: XB.Info,
          data: [{
            id: XB.TimestampScale,
            data: 1e6
          }, {
            id: XB.MuxingApp,
            data: Kt.e
          }, {
            id: XB.WritingApp,
            data: Kt.e
          }, this.format._options.appendOnly ? null : tt]
        };
        this.segmentInfo = rt
      }
      createTracks() {
        const tt = {
          id: XB.Tracks,
          data: []
        };
        this.tracksElement = tt;
        for (const rt of this.trackDatas) {
          let Bt = jB[rt.track.source._codec];
          (0, Lt.L)(Bt), "audio" === rt.type && "dts" === rt.track.source._codec && ("dtse" === rt.info.decoderConfig.codec ? Bt = "A_DTS/EXPRESS" : "dtsl" === rt.info.decoderConfig.codec && (Bt = "A_DTS/LOSSLESS"));
          let kt = 0;
          if ("audio" === rt.type && "opus" === rt.track.source._codec) {
            kt = 8e7;
            const tt = rt.info.decoderConfig.description;
            if (tt) {
              const rt = (0, Lt.Yc)(tt),
                Bt = (0, it.hb)(rt);
              kt = Math.round(Bt.preSkip / St.j * 1e9)
            }
          }
          tt.data.push({
            id: XB.TrackEntry,
            data: [{
              id: XB.TrackNumber,
              data: rt.track.id
            }, {
              id: XB.TrackUID,
              data: rt.track.id
            }, {
              id: XB.TrackType,
              data: PB[rt.type]
            }, !1 === rt.track.metadata.disposition?.default ? {
              id: XB.FlagDefault,
              data: 0
            } : null, rt.track.metadata.disposition?.forced ? {
              id: XB.FlagForced,
              data: 1
            } : null, rt.track.metadata.disposition?.hearingImpaired ? {
              id: XB.FlagHearingImpaired,
              data: 1
            } : null, rt.track.metadata.disposition?.visuallyImpaired ? {
              id: XB.FlagVisualImpaired,
              data: 1
            } : null, rt.track.metadata.disposition?.original ? {
              id: XB.FlagOriginal,
              data: 1
            } : null, rt.track.metadata.disposition?.commentary ? {
              id: XB.FlagCommentary,
              data: 1
            } : null, {
              id: XB.FlagLacing,
              data: 0
            }, {
              id: XB.Language,
              data: rt.track.metadata.languageCode ?? Lt.z
            }, {
              id: XB.CodecID,
              data: Bt
            }, rt.codecPrivate ? {
              id: XB.CodecPrivate,
              data: (0, Lt.Yc)(rt.codecPrivate)
            } : null, kt > 0 ? {
              id: XB.SeekPreRoll,
              data: kt
            } : null, void 0 !== rt.track.metadata.name ? {
              id: XB.Name,
              data: new ZB(rt.track.metadata.name)
            } : null, "video" === rt.type ? this.videoSpecificTrackInfo(rt) : null, "audio" === rt.type ? this.audioSpecificTrackInfo(rt) : null, "subtitle" === rt.type ? this.subtitleSpecificTrackInfo(rt) : null]
          })
        }
      }
      videoSpecificTrackInfo(tt) {
        const {
          frameRate: rt,
          transformationMatrix: Bt
        } = tt.track.metadata, kt = [rt ? {
          id: XB.DefaultDuration,
          data: 1e9 / rt
        } : null];
        let St, Nt, gt;
        if (Bt) {
          St = (0, Lt.ib)(Bt);
          const tt = (0, Lt.cc)((0, Lt.xc)(-St), Bt);
          Nt = Math.sign(tt[0]), gt = Math.sign(tt[4]), -1 === gt && (gt = 1, Nt = -Nt, St = (0, Lt.fc)(St + 180))
        } else St = tt.track.metadata.rotation ?? 0, Nt = tt.track.metadata.flip ? -1 : 1, gt = 1;
        const Yt = St ? (0, Lt.fc)(-1 === Nt ? St : -St) : 0,
          Dt = Math.round(Math.acos(Nt) * Lt.n),
          dt = Math.round(Math.acos(gt) * Lt.n),
          xt = !!tt.info.aspectRatio && tt.info.aspectRatio.num * tt.info.height !== tt.info.aspectRatio.den * tt.info.width,
          nt = tt.info.decoderConfig.colorSpace,
          Ut = {
            id: XB.Video,
            data: [{
              id: XB.PixelWidth,
              data: tt.info.width
            }, {
              id: XB.PixelHeight,
              data: tt.info.height
            }, xt ? {
              id: XB.DisplayWidth,
              data: tt.info.aspectRatio.num
            } : null, xt ? {
              id: XB.DisplayHeight,
              data: tt.info.aspectRatio.den
            } : null, xt ? {
              id: XB.DisplayUnit,
              data: 3
            } : null, tt.info.alphaMode ? {
              id: XB.AlphaMode,
              data: 1
            } : null, (0, Lt.ab)(nt) ? null : {
              id: XB.Colour,
              data: [{
                id: XB.MatrixCoefficients,
                data: null != nt?.matrix ? Lt.m[nt.matrix] : 2
              }, {
                id: XB.TransferCharacteristics,
                data: null != nt?.transfer ? Lt.u[nt.transfer] : 2
              }, {
                id: XB.Primaries,
                data: null != nt?.primaries ? Lt.c[nt.primaries] : 2
              }, {
                id: XB.Range,
                data: null != nt?.fullRange ? nt.fullRange ? 2 : 1 : 0
              }]
            }, Yt || Dt || dt ? {
              id: XB.Projection,
              data: [{
                id: XB.ProjectionType,
                data: 0
              }, Dt ? {
                id: XB.ProjectionPoseYaw,
                data: new WB(Dt)
              } : null, dt ? {
                id: XB.ProjectionPosePitch,
                data: new WB(dt)
              } : null, Yt ? {
                id: XB.ProjectionPoseRoll,
                data: new WB((Yt + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return kt.push(Ut), kt
      }
      audioSpecificTrackInfo(tt) {
        const rt = St.m.includes(tt.track.source._codec) ? (0, St.S)(tt.track.source._codec) : null;
        return [{
          id: XB.Audio,
          data: [{
            id: XB.SamplingFrequency,
            data: new WB(tt.info.sampleRate)
          }, {
            id: XB.Channels,
            data: tt.info.numberOfChannels
          }, rt ? {
            id: XB.BitDepth,
            data: 8 * rt.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(tt) {
        return []
      }
      maybeCreateTags() {
        const tt = [],
          rt = (rt, Bt) => {
            tt.push({
              id: XB.SimpleTag,
              data: [{
                id: XB.TagName,
                data: new ZB(rt)
              }, "string" === typeof Bt ? {
                id: XB.TagString,
                data: new ZB(Bt)
              } : {
                id: XB.TagBinary,
                data: Bt
              }]
            })
          },
          Bt = this.output._metadataTags,
          kt = new Set;
        for (const {
            key: St,
            value: Nt
          }
          of(0, Lt.Vb)(Bt)) switch (St) {
          case "title":
            rt("TITLE", Nt), kt.add("TITLE");
            break;
          case "description":
            rt("DESCRIPTION", Nt), kt.add("DESCRIPTION");
            break;
          case "artist":
            rt("ARTIST", Nt), kt.add("ARTIST");
            break;
          case "album":
            rt("ALBUM", Nt), kt.add("ALBUM");
            break;
          case "albumArtist":
            rt("ALBUM_ARTIST", Nt), kt.add("ALBUM_ARTIST");
            break;
          case "genre":
            rt("GENRE", Nt), kt.add("GENRE");
            break;
          case "beatsPerMinute":
            rt("BPM", Nt.toString()), kt.add("BPM");
            break;
          case "comment":
            rt("COMMENT", Nt), kt.add("COMMENT");
            break;
          case "lyrics":
            rt("LYRICS", Nt), kt.add("LYRICS");
            break;
          case "date":
            rt("DATE", Nt.toISOString().slice(0, 10)), kt.add("DATE");
            break;
          case "trackNumber":
            rt("PART_NUMBER", void 0 !== Bt.tracksTotal ? `${Nt}/${Bt.tracksTotal}` : Nt.toString()), kt.add("PART_NUMBER");
            break;
          case "discNumber":
            rt("DISC", void 0 !== Bt.discsTotal ? `${Nt}/${Bt.discsTotal}` : Nt.toString()), kt.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Lt.I)(St)
        }
        if (Bt.raw)
          for (const St in Bt.raw) {
            const tt = Bt.raw[St];
            null == tt || kt.has(St) || ("string" === typeof tt || tt instanceof Uint8Array) && rt(St, tt)
          }
        0 !== tt.length && (this.tagsElement = {
          id: XB.Tags,
          data: [{
            id: XB.Tag,
            data: [{
              id: XB.Targets,
              data: [{
                id: XB.TargetTypeValue,
                data: 50
              }, {
                id: XB.TargetType,
                data: "MOVIE"
              }]
            }, ...tt]
          }]
        })
      }
      maybeCreateAttachments() {
        const tt = this.output._metadataTags,
          rt = [],
          Bt = new Set,
          kt = tt.images ?? [];
        for (const St of kt) {
          let tt, kt = St.name;
          if (void 0 === kt) {
            kt = ("coverFront" === St.kind ? "cover" : "coverBack" === St.kind ? "back" : "image") + ((0, Lt.vb)(St.mimeType) ?? "")
          }
          for (;;) {
            tt = 0n;
            for (let rt = 0; rt < 8; rt++) tt <<= 8n, tt |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== tt && !Bt.has(tt)) break
          }
          Bt.add(tt), rt.push({
            id: XB.AttachedFile,
            data: [void 0 !== St.description ? {
              id: XB.FileDescription,
              data: new ZB(St.description)
            } : null, {
              id: XB.FileName,
              data: new ZB(kt)
            }, {
              id: XB.FileMediaType,
              data: St.mimeType
            }, {
              id: XB.FileData,
              data: St.data
            }, {
              id: XB.FileUID,
              data: tt
            }]
          })
        }
        for (const [St, Nt] of Object.entries(tt.raw ?? {})) {
          if (!(Nt instanceof Ut.b)) continue;
          /^\d+$/.test(St) && (kt.find((tt => tt.mimeType === Nt.mimeType && (0, Lt.Zc)(tt.data, Nt.data))) || rt.push({
            id: XB.AttachedFile,
            data: [void 0 !== Nt.description ? {
              id: XB.FileDescription,
              data: new ZB(Nt.description)
            } : null, {
              id: XB.FileName,
              data: new ZB(Nt.name ?? "")
            }, {
              id: XB.FileMediaType,
              data: Nt.mimeType ?? ""
            }, {
              id: XB.FileData,
              data: Nt.data
            }, {
              id: XB.FileUID,
              data: BigInt(St)
            }]
          }))
        }
        0 !== rt.length && (this.attachmentsElement = {
          id: XB.Attachments,
          data: rt
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const tt = {
          id: XB.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = tt, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(tt), this.format._options.onSegmentHeader) {
          const {
            data: tt,
            start: rt
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(tt, rt)
        }
      }
      createCues() {
        this.cues = {
          id: XB.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Lt.L)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const tt of this.output.tracks)
          if (!tt.source._closed && !this.trackDatas.some((rt => rt.track === tt))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const tt = this.trackDatas.map((tt => {
          if ("video" === tt.type) return tt.info.decoderConfig.codec;
          if ("audio" === tt.type) return tt.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [tt.track.source._codec]
        }));
        return (tt => {
          let rt = (tt.hasVideo ? "video/" : tt.hasAudio ? "audio/" : "application/") + (tt.isWebM ? "webm" : "x-matroska");
          tt.codecStrings.length > 0 && (rt += `; codecs="${[...new Set(tt.codecStrings.filter(Boolean))].join(", ")}"`);
          return rt
        })({
          isWebM: this.format instanceof JB,
          hasVideo: this.trackDatas.some((tt => "video" === tt.type)),
          hasAudio: this.trackDatas.some((tt => "audio" === tt.type)),
          codecStrings: tt
        })
      }
      getVideoTrackData(tt, rt, Bt) {
        const kt = this.trackDatas.find((rt => rt.track === tt));
        if (kt) return kt;
        (0, St.$)(Bt, tt.source._codec), (0, Lt.L)(Bt), (0, Lt.L)(Bt.decoderConfig), (0, Lt.L)(void 0 !== Bt.decoderConfig.codedWidth), (0, Lt.L)(void 0 !== Bt.decoderConfig.codedHeight);
        const Nt = Bt.decoderConfig.displayAspectWidth,
          gt = Bt.decoderConfig.displayAspectHeight,
          Yt = void 0 === Nt || void 0 === gt ? null : (0, Lt.Qc)({
            num: Nt,
            den: gt
          }),
          Dt = {
            track: tt,
            type: "video",
            info: {
              width: Bt.decoderConfig.codedWidth,
              height: Bt.decoderConfig.codedHeight,
              aspectRatio: Yt,
              decoderConfig: Bt.decoderConfig,
              alphaMode: tt.metadata.canBeTransparent || (rt ? !!rt.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Bt.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === tt.source._codec ? Dt.codecPrivate = new Uint8Array((0, St.F)(Dt.info.decoderConfig.codec)) : "av1" === tt.source._codec ? Dt.codecPrivate = new Uint8Array((0, St.D)(Dt.info.decoderConfig.codec)) : "prores" === tt.source._codec && (Dt.codecPrivate = Lt.Tc.encode(Bt.decoderConfig.codec)), this.trackDatas.push(Dt), this.trackDatas.sort(((tt, rt) => tt.track.id - rt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Dt
      }
      getAudioTrackData(tt, rt, Bt) {
        const Nt = this.trackDatas.find((rt => rt.track === tt));
        if (Nt) return Nt;
        (0, St.W)(Bt, tt.source._codec), (0, Lt.L)(Bt), (0, Lt.L)(Bt.decoderConfig);
        const gt = {
          ...Bt.decoderConfig
        };
        let Dt = !1;
        if ("aac" === tt.source._codec && !gt.description) {
          if (!rt) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const tt = dB(Yt.tempFromBytes(rt.data));
          if (!tt) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Bt = kt.i[tt.samplingFrequencyIndex],
            St = kt.e[tt.channelConfiguration];
          if (void 0 === Bt || void 0 === St) throw new Error("Invalid ADTS frame header.");
          gt.description = (0, kt.l)({
            objectType: tt.objectType,
            outputSampleRate: Bt,
            outputNumberOfChannels: St
          }), Dt = !0
        }
        const dt = {
          track: tt,
          type: "audio",
          info: {
            numberOfChannels: Bt.decoderConfig.numberOfChannels,
            sampleRate: Bt.decoderConfig.sampleRate,
            decoderConfig: gt,
            requiresAdtsStripping: Dt
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: gt.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(dt), this.trackDatas.sort(((tt, rt) => tt.track.id - rt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), dt
      }
      getSubtitleTrackData(tt, rt) {
        const Bt = this.trackDatas.find((rt => rt.track === tt));
        if (Bt) return Bt;
        (0, St.Z)(rt), (0, Lt.L)(rt), (0, Lt.L)(rt.config);
        const kt = {
          track: tt,
          type: "subtitle",
          info: {
            config: rt.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Lt.Tc.encode(rt.config.description),
          closed: !1
        };
        return this.trackDatas.push(kt), this.trackDatas.sort(((tt, rt) => tt.track.id - rt.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kt
      }
      async addEncodedVideoPacket(tt, rt, Bt) {
        const kt = await this.mutex.acquire();
        try {
          const kt = this.getVideoTrackData(tt, rt, Bt);
          kt.info.alphaMode ??= !!rt.sideData.alpha;
          let St = rt.data;
          if ("prores" === tt.source._codec) {
            if (St.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            St = St.subarray(8)
          }
          const Nt = "key" === rt.type;
          this.validateTimestamp(kt.track, rt.timestamp, Nt);
          let gt = rt.timestamp,
            Yt = rt.duration;
          void 0 !== tt.metadata.frameRate && (gt = (0, Lt.Ac)(gt, tt.metadata.frameRate), Yt = (0, Lt.Ac)(Yt, tt.metadata.frameRate));
          const Dt = kt.info.alphaMode ? rt.sideData.alpha ?? null : null,
            dt = this.createInternalChunk(St, gt, Yt, rt.type, Dt);
          "vp9" === tt.source._codec && this.fixVP9ColorSpace(kt, dt), kt.chunkQueue.push(dt), await this.interleaveChunks()
        } finally {
          kt()
        }
      }
      async addEncodedAudioPacket(tt, rt, Bt) {
        const kt = await this.mutex.acquire();
        try {
          const kt = this.getAudioTrackData(tt, rt, Bt);
          let St = rt.data;
          if (kt.info.requiresAdtsStripping) {
            const tt = dB(Yt.tempFromBytes(St));
            if (!tt) throw new Error("Expected ADTS frame, didn't get one.");
            const rt = null === tt.crcCheck ? 7 : 9;
            St = St.subarray(rt)
          }
          const Nt = "key" === rt.type;
          this.validateTimestamp(kt.track, rt.timestamp, Nt);
          const gt = this.createInternalChunk(St, rt.timestamp, rt.duration, rt.type);
          kt.chunkQueue.push(gt), await this.interleaveChunks()
        } finally {
          kt()
        }
      }
      async addSubtitleCue(tt, rt, Bt) {
        const kt = await this.mutex.acquire();
        try {
          const kt = this.getSubtitleTrackData(tt, Bt);
          this.validateTimestamp(kt.track, rt.timestamp, !0);
          let St = rt.text;
          const Nt = Math.round(1e3 * rt.timestamp);
          ft.f.lastIndex = 0, St = St.replace(ft.f, (tt => {
            const rt = (0, ft.h)(tt.slice(1, -1)) - Nt;
            return `<${(0,ft.e)(rt)}>`
          }));
          const gt = Lt.Tc.encode(St),
            Yt = `${rt.settings??""}\n${rt.identifier??""}\n${rt.notes??""}`,
            Dt = this.createInternalChunk(gt, rt.timestamp, rt.duration, "key", Yt.trim() ? Lt.Tc.encode(Yt) : null);
          kt.chunkQueue.push(Dt), await this.interleaveChunks()
        } finally {
          kt()
        }
      }
      async interleaveChunks() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (tt || this.allTracksAreKnown()) {
          tt: for (;;) {
            let rt = null,
              Bt = 1 / 0;
            for (const St of this.trackDatas) {
              if (!tt && 0 === St.chunkQueue.length && !St.closed) break tt;
              St.chunkQueue.length > 0 && St.chunkQueue[0].timestamp < Bt && (rt = St, Bt = St.chunkQueue[0].timestamp)
            }
            if (!rt) break;
            const kt = rt.chunkQueue.shift();
            this.writeBlock(rt, kt)
          }
          tt || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(tt, rt) {
        if ("key" !== rt.type) return;
        if (!tt.info.decoderConfig.colorSpace || !tt.info.decoderConfig.colorSpace.matrix) return;
        const Bt = new Wt.c(rt.data);
        Bt.skipBits(2);
        const kt = Bt.readBits(1),
          St = (Bt.readBits(1) << 1) + kt;
        3 === St && Bt.skipBits(1);
        if (Bt.readBits(1)) return;
        if (0 !== Bt.readBits(1)) return;
        Bt.skipBits(2);
        if (4817730 !== Bt.readBits(24)) return;
        St >= 2 && Bt.skipBits(1);
        const Nt = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [tt.info.decoderConfig.colorSpace.matrix];
        (0, Lt.fd)(rt.data, Bt.pos, Bt.pos + 3, Nt)
      }
      createInternalChunk(tt, rt, Bt, kt) {
        return {
          data: tt,
          type: kt,
          timestamp: rt,
          duration: Bt,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(tt, rt) {
        this.segment || this.createSegment();
        const Bt = Math.round(1e3 * rt.timestamp),
          kt = this.trackDatas.every((Bt => {
            if (tt === Bt) return "key" === rt.type;
            const kt = Bt.chunkQueue[0];
            return kt ? "key" === kt.type : Bt.closed
          }));
        let St = !1;
        if (this.currentCluster) {
          (0, Lt.L)(null !== this.currentClusterStartMsTimestamp), (0, Lt.L)(null !== this.currentClusterMaxMsTimestamp);
          const tt = Bt - this.currentClusterStartMsTimestamp;
          St = kt && Bt > this.currentClusterMaxMsTimestamp && tt >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || tt > 32767
        } else St = !0;
        St && this.createNewCluster(Bt);
        const Nt = Bt - this.currentClusterStartMsTimestamp;
        if (Nt < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const tt = this.format instanceof JB ? "WebM" : "Matroska";
            gt.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${tt}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const Yt = new Uint8Array(4),
          Dt = new DataView(Yt.buffer);
        Dt.setUint8(0, 128 | tt.track.id), Dt.setInt16(1, Nt, !1);
        const dt = Math.round(1e3 * rt.duration);
        if (!!rt.additions || "subtitle" === tt.type) {
          const kt = {
            id: XB.BlockGroup,
            data: [{
              id: XB.Block,
              data: [Yt, rt.data]
            }, "delta" === rt.type ? {
              id: XB.ReferenceBlock,
              data: new KB(tt.lastWrittenMsTimestamp - Bt)
            } : null, rt.additions ? {
              id: XB.BlockAdditions,
              data: [{
                id: XB.BlockMore,
                data: [{
                  id: XB.BlockAddID,
                  data: 1
                }, {
                  id: XB.BlockAdditional,
                  data: rt.additions
                }]
              }]
            } : null, dt > 0 ? {
              id: XB.BlockDuration,
              data: dt
            } : null]
          };
          this.ebmlWriter.writeEBML(kt)
        } else {
          Dt.setUint8(3, Number("key" === rt.type) << 7);
          const tt = {
            id: XB.SimpleBlock,
            data: [Yt, rt.data]
          };
          this.ebmlWriter.writeEBML(tt)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Bt), this.endTimestamp = Math.max(this.endTimestamp, Bt + dt), tt.lastWrittenMsTimestamp = Bt, this.trackDatasInCurrentCluster.has(tt) || this.trackDatasInCurrentCluster.set(tt, {
          firstMsTimestamp: Bt
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Bt)
      }
      createNewCluster(tt) {
        tt = Math.max(0, tt), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: XB.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: XB.Timestamp,
            data: tt
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = tt, this.currentClusterMaxMsTimestamp = tt, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Lt.L)(this.currentCluster), !this.format._options.appendOnly) {
          const tt = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            rt = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(tt, 5), this.writer.seek(rt)
        }
        if (this.format._options.onCluster) {
          (0, Lt.L)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: tt,
            start: rt
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(tt, rt, this.currentClusterStartMsTimestamp / 1e3)
        }
        const tt = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          rt = new Map;
        for (const [kt, {
            firstMsTimestamp: St
          }] of this.trackDatasInCurrentCluster) rt.has(St) || rt.set(St, []), rt.get(St).push(kt);
        const Bt = [...rt.entries()].sort(((tt, rt) => tt[0] - rt[0]));
        for (const [kt, St] of Bt)(0, Lt.L)(this.cues), this.cues.data.push({
          id: XB.CuePoint,
          data: [{
            id: XB.CueTime,
            data: Math.max(0, kt)
          }, ...St.map((rt => ({
            id: XB.CueTrackPositions,
            data: [{
              id: XB.CueTrack,
              data: rt.track.id
            }, {
              id: XB.CueClusterPosition,
              data: tt
            }]
          })))]
        })
      }
      async onTrackClose(tt) {
        const rt = await this.mutex.acquire(),
          Bt = this.trackDatas.find((rt => rt.track === tt));
        Bt && (Bt.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), rt()
      }
      async finalize() {
        const tt = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const rt of this.trackDatas) rt.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Lt.L)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const tt = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(tt, 6);
          const rt = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new fB(rt), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Lt.L)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        tt()
      }
    }
    const bB = new Uint32Array(256);
    for (let AB = 0; AB < 256; AB++) {
      let tt = AB << 24;
      for (let rt = 0; rt < 8; rt++) tt = 2147483648 & tt ? tt << 1 ^ 79764919 : tt << 1;
      bB[AB] = tt >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const mB = new Uint32Array(256);
    for (let AB = 0; AB < 256; AB++) {
      let tt = AB << 24;
      for (let rt = 0; rt < 8; rt++) tt = 2147483648 & tt ? tt << 1 ^ 79764919 : tt << 1;
      mB[AB] = tt >>> 0 & 4294967295
    }
    const yB = tt => {
        let rt = 4294967295;
        for (let Bt = 0; Bt < tt.length; Bt++) {
          const kt = tt[Bt];
          rt = (rt << 8 ^ mB[rt >>> 24 ^ kt]) >>> 0
        }
        return rt
      },
      FB = new Uint8Array(16);
    {
      const tt = (0, Lt.Vc)(FB);
      FB[0] = 0, tt.setUint16(1, 45069, !1), tt.setUint16(3, 1, !1), FB[5] = 193, FB[6] = 0, FB[7] = 0, tt.setUint16(8, 1, !1), tt.setUint16(10, 61440, !1), tt.setUint32(12, yB(FB.subarray(0, 12)), !1)
    }
    var pB;
    Bt(43032);
    ! function(tt) {
      tt[tt.PCM = 1] = "PCM", tt[tt.IEEE_FLOAT = 3] = "IEEE_FLOAT", tt[tt.ALAW = 6] = "ALAW", tt[tt.MULAW = 7] = "MULAW", tt[tt.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(pB || (pB = {}));
    Bt(43037), Bt(43041), Bt(42949);
    class aB {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((tt => St.p.includes(tt)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((tt => St.b.includes(tt)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((tt => St.o.includes(tt)))
      }
      _codecUnsupportedHint(tt) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class sB extends aB {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(tt.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== tt.minimumFragmentDuration && (!(0, Lt.Kb)(tt.minimumFragmentDuration) || tt.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== tt.onFtyp && "function" !== typeof tt.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== tt.onMoov && "function" !== typeof tt.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== tt.onMdat && "function" !== typeof tt.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== tt.onMoof && "function" !== typeof tt.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== tt.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(tt.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = tt
      }
      getSupportedTrackCounts() {
        const tt = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: tt
          },
          audio: {
            min: 0,
            max: tt
          },
          subtitle: {
            min: 0,
            max: tt
          },
          total: {
            min: 0,
            max: tt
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
      _createMuxer(tt) {
        return new iB(tt, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class CB extends sB {
      constructor(tt) {
        super(tt)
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
        return [...St.p, ...St.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...St.o]
      }
      _codecUnsupportedHint(tt) {
        return (new TB).getSupportedCodecs().includes(tt) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class VB extends sB {
      constructor(tt) {
        super(tt)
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
        return [...St.p, ...St.g, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...St.o]
      }
    }
    class TB extends sB {
      constructor(tt) {
        super(tt)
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
        return [...St.p, ...St.b]
      }
      _codecUnsupportedHint(tt) {
        return (new CB).getSupportedCodecs().includes(tt) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class uB extends aB {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.appendOnly && "boolean" !== typeof tt.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== tt.minimumClusterDuration && (!(0, Lt.Kb)(tt.minimumClusterDuration) || tt.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== tt.onEbmlHeader && "function" !== typeof tt.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== tt.onSegmentHeader && "function" !== typeof tt.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== tt.onCluster && "function" !== typeof tt.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = tt
      }
      _createMuxer(tt) {
        return new cB(tt, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const tt = 127;
        return {
          video: {
            min: 0,
            max: tt
          },
          audio: {
            min: 0,
            max: tt
          },
          subtitle: {
            min: 0,
            max: tt
          },
          total: {
            min: 0,
            max: tt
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
        return [...St.p, ...St.g, ...St.m.filter((tt => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(tt))), ...St.o]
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
    class JB extends uB {
      constructor(tt) {
        super(tt)
      }
      getSupportedCodecs() {
        return [...St.p.filter((tt => ["vp8", "vp9", "av1"].includes(tt))), ...St.b.filter((tt => ["opus", "vorbis"].includes(tt))), ...St.o]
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
      _codecUnsupportedHint(tt) {
        return (new uB).getSupportedCodecs().includes(tt) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42949: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Zt
    });
    var kt = Bt(42958),
      St = Bt(42967),
      Nt = Bt(42970),
      gt = Bt(43041),
      Lt = Bt(43020),
      Yt = Bt(43016),
      Dt = Bt(43007),
      dt = Bt(43032),
      xt = Bt(42991);
    const nt = ["video", "audio", "subtitle"];
    class Ut {
      constructor(tt, rt, Bt, kt, St) {
        this.id = tt, this.output = rt, this.type = Bt, this.source = kt, this.metadata = St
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
      canBePairedWith(tt) {
        if (!(tt instanceof Ut)) throw new TypeError("other must be an OutputTrack.");
        if (this === tt) return !1;
        const rt = (0, kt.Uc)(this.metadata.group),
          Bt = (0, kt.Uc)(tt.metadata.group);
        for (const kt of rt) {
          if (this.type !== tt.type && Bt.some((tt => kt === tt))) return !0;
          if (Bt.some((tt => kt._pairedGroups.has(tt)))) return !0
        }
        return !1
      }
    }
    class Mt extends Ut {
      constructor(tt, rt, Bt, kt) {
        super(tt, rt, "video", Bt, kt)
      }
    }
    class it extends Ut {
      constructor(tt, rt, Bt, kt) {
        super(tt, rt, "audio", Bt, kt)
      }
    }
    class Wt extends Ut {
      constructor(tt, rt, Bt, kt) {
        super(tt, rt, "subtitle", Bt, kt)
      }
    }
    class ft {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(tt) {
        if (!(tt instanceof ft)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === tt) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(tt), tt._pairedGroups.add(this)
      }
    }
    const Kt = tt => {
      if (!tt || "object" !== typeof tt) throw new TypeError("metadata must be an object.");
      if (void 0 !== tt.languageCode && !(0, kt.Gb)(tt.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== tt.name && "string" !== typeof tt.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== tt.disposition && (0, St.o)(tt.disposition), void 0 !== tt.maximumPacketCount && (!Number.isInteger(tt.maximumPacketCount) || tt.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== tt.bitrate && (!Number.isFinite(tt.bitrate) || tt.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== tt.averageBitrate && (!Number.isFinite(tt.averageBitrate) || tt.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== tt.group && !(tt.group instanceof ft) && (!Array.isArray(tt.group) || tt.group.some((tt => !(tt instanceof ft))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Zt extends kt.j {
      get target() {
        const tt = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(tt);
        const rt = this._getRootTarget();
        if ((0, kt.Nb)(rt)) throw new TypeError(tt);
        return rt
      }
      constructor(tt) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new ft, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new kt.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (!(tt.format instanceof Nt.n)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(tt.target instanceof Lt.l || tt.target instanceof Lt.k)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (tt.target instanceof Lt.l && this._rememberTarget(tt.target), void 0 !== tt.initTarget && !(tt.initTarget instanceof Lt.l) && "function" !== typeof tt.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = tt.format, this._target = tt.target, this._onFinalize = tt.onFinalize ?? null, this._initTarget = tt.initTarget ?? null, this._initTarget instanceof Lt.l && this._rememberTarget(this._initTarget), this._muxer = tt.format._createMuxer(this)
      }
      _getTargetValidated(tt) {
        (0, kt.L)(this._target instanceof Lt.k);
        const rt = this._target.getTarget(tt),
          Bt = tt => {
            if (!(tt instanceof Lt.l)) throw new TypeError("getTarget must return a Target.");
            return tt
          };
        return (0, kt.Nb)(rt) ? rt.then(Bt) : Bt(rt)
      }
      async _getTarget(tt) {
        (0, kt.L)(this._target instanceof Lt.k);
        const rt = await this._getTargetValidated(tt);
        return this._emit("target", {
          target: rt,
          request: tt,
          isRoot: tt.isRoot
        }), "canceled" === this.state ? await rt._close() : this._rememberTarget(rt), rt
      }
      _rememberTarget(tt) {
        this._unfinalizedTargets.add(tt), tt.on("finalized", (() => this._unfinalizedTargets.delete(tt)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, kt.L)(null !== this._initTarget), this._initTarget instanceof Lt.l) return this._initTarget;
        const tt = await this._initTarget();
        return "canceled" === this.state ? await tt._close() : this._rememberTarget(tt), tt
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this._target instanceof Lt.l) return this._emit("target", {
          target: this._target,
          request: null,
          isRoot: !0
        }), this._rootTarget = this._target, this._target;
        const tt = {
            path: this._target.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          rt = this._getTargetValidated(tt),
          Bt = rt => ("canceled" === this.state ? rt._close() : this._rememberTarget(rt), this._emit("target", {
            target: rt,
            request: tt,
            isRoot: !0
          }), this._rootTarget = rt, rt);
        return (0, kt.Nb)(rt) ? this._rootTargetPromise = rt.then(Bt) : Bt(rt)
      }
      _getRootWriter(tt) {
        return this._rootWriterPromise ??= (async () => {
          const rt = await this._getRootTarget(),
            Bt = new Yt.c(rt, "boolean" === typeof tt ? tt : tt(rt));
          return Bt.start(), Bt
        })()
      }
      addVideoTrack(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof gt.p)) throw new TypeError("source must be a VideoSource.");
        if (Kt(rt), void 0 !== rt.rotation && ![0, 90, 180, 270].includes(rt.rotation)) throw new TypeError(`Invalid video rotation: ${rt.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== rt.flip && "boolean" !== typeof rt.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== rt.transformationMatrix && (!Array.isArray(rt.transformationMatrix) || 9 !== rt.transformationMatrix.length || !rt.transformationMatrix.every((tt => Number.isFinite(tt))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== rt.frameRate && (!Number.isFinite(rt.frameRate) || rt.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${rt.frameRate}. Must be a positive number.`);
        if (void 0 !== rt.hasOnlyKeyPackets && "boolean" !== typeof rt.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== rt.canBeTransparent && "boolean" !== typeof rt.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== rt.decoderConfig && (0, xt.$)({
            decoderConfig: rt.decoderConfig
          }, tt._codec), void 0 !== rt.primingPacket) {
          if (!(rt.primingPacket instanceof dt.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === rt.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Bt = {
          ...rt
        };
        return Bt.group ??= this.defaultTrackGroup, this._addTrack(new Mt(this.tracks.length + 1, this, tt, Bt))
      }
      addAudioTrack(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof gt.e)) throw new TypeError("source must be an AudioSource.");
        if (Kt(rt), void 0 !== rt.decoderConfig && (0, xt.W)({
            decoderConfig: rt.decoderConfig
          }, tt._codec), void 0 !== rt.primingPacket) {
          if (!(rt.primingPacket instanceof dt.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === rt.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Bt = {
          ...rt
        };
        return Bt.group ??= this.defaultTrackGroup, this._addTrack(new it(this.tracks.length + 1, this, tt, Bt))
      }
      addSubtitleTrack(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(tt instanceof gt.l)) throw new TypeError("source must be a SubtitleSource.");
        Kt(rt);
        const Bt = {
          ...rt
        };
        return Bt.group ??= this.defaultTrackGroup, this._addTrack(new Wt(this.tracks.length + 1, this, tt, Bt))
      }
      setMetadataTags(tt) {
        if ((0, St.l)(tt), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = tt
      }
      _addTrack(tt) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (tt.source._connectedTrack) throw new Error("Source is already used for a track.");
        const rt = this.format.getSupportedTrackCounts(),
          Bt = this.tracks.reduce(((rt, Bt) => rt + (Bt.type === tt.type ? 1 : 0)), 0),
          kt = rt[tt.type].max;
        if (Bt === kt) throw new Error(0 === kt ? `${this.format._name} does not support ${tt.type} tracks.` : `${this.format._name} does not support more than ${kt} ${tt.type} track` + (1 === kt ? "" : "s") + ".");
        const St = rt.total.max;
        if (this.tracks.length === St) throw new Error(`${this.format._name} does not support more than ${St} tracks` + (1 === St ? "" : "s") + " in total.");
        if (tt.isVideoTrack()) {
          const rt = this.format.getSupportedVideoCodecs();
          if (0 === rt.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!rt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${rt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        } else if (tt.isAudioTrack()) {
          const rt = this.format.getSupportedAudioCodecs();
          if (0 === rt.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!rt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${rt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        } else if (tt.isSubtitleTrack()) {
          const rt = this.format.getSupportedSubtitleCodecs();
          if (0 === rt.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(tt.source._codec));
          if (!rt.includes(tt.source._codec)) throw new Error(`Codec '${tt.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${rt.map((tt=>`'${tt}'`)).join(", ")}.` + this.format._codecUnsupportedHint(tt.source._codec))
        }
        return this.tracks.push(tt), tt.source._connectedTrack = tt, tt
      }
      hasEnoughTracks() {
        const tt = this.format.getSupportedTrackCounts();
        for (const Bt of nt) {
          if (this.tracks.reduce(((tt, rt) => tt + (rt.type === Bt ? 1 : 0)), 0) < tt[Bt].min) return !1
        }
        const rt = tt.total.min;
        return !(this.tracks.length < rt)
      }
      async start() {
        const tt = this.format.getSupportedTrackCounts();
        for (const Bt of nt) {
          const rt = this.tracks.reduce(((tt, rt) => tt + (rt.type === Bt ? 1 : 0)), 0),
            kt = tt[Bt].min;
          if (rt < kt) throw new Error(kt === tt[Bt].max ? `${this.format._name} requires exactly ${kt} ${Bt} track${1===kt?"":"s"}.` : `${this.format._name} requires at least ${kt} ${Bt} track${1===kt?"":"s"}.`)
        }
        const rt = tt.total.min;
        if (this.tracks.length < rt) throw new Error(rt === tt.total.max ? `${this.format._name} requires exactly ${rt} track` + (1 === rt ? "" : "s") + "." : `${this.format._name} requires at least ${rt} track` + (1 === rt ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Dt.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const tt = this._mutex.acquire();
          try {
            await this._muxer.start();
            const tt = this.tracks.map((tt => tt.source._start()));
            await Promise.all(tt)
          } finally {
            (await tt)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const tt = await this._mutex.acquire();
          try {
            const tt = this.tracks.map((tt => tt.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(tt), await Promise.all([...this._unfinalizedTargets].map((tt => tt._close()))), this._unfinalizedTargets.clear()
          } finally {
            tt()
          }
        })() : void("finalized" === this.state && Dt.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Dt.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const tt = await this._mutex.acquire();
          try {
            const tt = this.tracks.map((tt => tt.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(tt), await this._muxer.finalize(), this._rootWriterPromise) {
              const tt = await this._rootWriterPromise;
              tt.finalized || (await tt.flush(), await tt.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (rt) {
            throw this.state = "canceled", rt
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((tt => tt._close().catch((() => {}))))), this._unfinalizedTargets.clear(), tt()
          }
        })()
      }
    }
  },
  43032: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      e: () => St
    });
    var kt = Bt(42958);
    const St = new Uint8Array(0);
    class Nt {
      constructor(tt, rt, Bt, kt) {
        let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          gt = arguments.length > 5 ? arguments[5] : void 0,
          Lt = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = tt, this.type = rt, this.timestamp = Bt, this.duration = kt, this.sequenceNumber = Nt, tt === St && void 0 === gt) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === gt && (gt = tt.byteLength), !(tt instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== rt && "delta" !== rt) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Bt)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(kt) || kt < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(Nt)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(gt) || gt < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Lt && ("object" !== typeof Lt || !Lt)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Lt?.alpha && !(Lt.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Lt?.alphaByteLength && (!Number.isInteger(Lt.alphaByteLength) || Lt.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = gt, this.sideData = Lt ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === St
      }
      get microsecondTimestamp() {
        return Math.trunc(kt.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kt.q * this.duration)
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: tt,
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
      static fromEncodedChunk(tt, rt) {
        if (!(tt instanceof EncodedVideoChunk || tt instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Bt = new Uint8Array(tt.byteLength);
        return tt.copyTo(Bt), new Nt(Bt, tt.type, tt.timestamp / 1e6, (tt.duration ?? 0) / 1e6, void 0, void 0, rt)
      }
      clone(tt) {
        if (void 0 !== tt && ("object" !== typeof tt || null === tt)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== tt?.data && !(tt.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== tt?.type && "key" !== tt.type && "delta" !== tt.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== tt?.timestamp && !Number.isFinite(tt.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== tt?.duration && !Number.isFinite(tt.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== tt?.sequenceNumber && !Number.isFinite(tt.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== tt?.sideData && ("object" !== typeof tt.sideData || null === tt.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new Nt(tt?.data ?? this.data, tt?.type ?? this.type, tt?.timestamp ?? this.timestamp, tt?.duration ?? this.duration, tt?.sequenceNumber ?? this.sequenceNumber, this.byteLength, tt?.sideData ?? this.sideData)
      }
    }
  },
  43039: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ft,
      e: () => Ut,
      g: () => At,
      i: () => ut,
      j: () => Qt
    });
    var kt = Bt(42958),
      St = Bt(43007),
      Nt = function(tt, rt, Bt) {
        if (null !== rt && void 0 !== rt) {
          if ("object" !== typeof rt && "function" !== typeof rt) throw new TypeError("Object expected.");
          var kt, St;
          if (Bt) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            kt = rt[Symbol.asyncDispose]
          }
          if (void 0 === kt) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            kt = rt[Symbol.dispose], Bt && (St = kt)
          }
          if ("function" !== typeof kt) throw new TypeError("Object not disposable.");
          St && (kt = function() {
            try {
              St.call(this)
            } catch (tt) {
              return Promise.reject(tt)
            }
          }), tt.stack.push({
            value: rt,
            dispose: kt,
            async: Bt
          })
        } else Bt && tt.stack.push({
          async: !0
        });
        return rt
      },
      gt = function(tt) {
        return function(rt) {
          function Bt(Bt) {
            rt.error = rt.hasError ? new tt(Bt, rt.error, "An error was suppressed during disposal.") : Bt, rt.hasError = !0
          }
          var kt, St = 0;
          return function tt() {
            for (; kt = rt.stack.pop();) try {
              if (!kt.async && 1 === St) return St = 0, rt.stack.push(kt), Promise.resolve().then(tt);
              if (kt.dispose) {
                var Nt = kt.dispose.call(kt.value);
                if (kt.async) return St |= 2, Promise.resolve(Nt).then(tt, (function(rt) {
                  return Bt(rt), tt()
                }))
              } else St |= 1
            } catch (gt) {
              Bt(gt)
            }
            if (1 === St) return rt.hasError ? Promise.reject(rt.error) : Promise.resolve();
            if (rt.hasError) throw rt.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(tt, rt, Bt) {
        var kt = new Error(Bt);
        return kt.name = "SuppressedError", kt.error = tt, kt.suppressed = rt, kt
      });
    (0, kt.ic)();
    let Lt = -1 / 0,
      Yt = -1 / 0,
      Dt = null;
    "undefined" !== typeof FinalizationRegistry && (Dt = new FinalizationRegistry((tt => {
      const rt = performance.now();
      "video" === tt.type ? (rt - Lt >= 1e3 && (St.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Lt = rt), "undefined" !== typeof VideoFrame && tt.data instanceof VideoFrame && tt.data.close()) : (rt - Yt >= 1e3 && (St.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), Yt = rt), "undefined" !== typeof AudioData && tt.data instanceof AudioData && tt.data.close())
    })));
    class dt {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const xt = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      nt = new Set(xt);
    class Ut {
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
        return Math.trunc(kt.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kt.q * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(tt, rt) {
        if (this._closed = !1, tt instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && tt instanceof SharedArrayBuffer || ArrayBuffer.isView(tt)) {
          if (!rt || "object" !== typeof rt) throw new TypeError("init must be an object.");
          if (void 0 === rt.format || !nt.has(rt.format)) throw new TypeError("init.format must be one of: " + xt.join(", "));
          if (!Number.isInteger(rt.codedWidth) || rt.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(rt.codedHeight) || rt.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== rt.rotation && ![0, 90, 180, 270].includes(rt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== rt.flip && "boolean" !== typeof rt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(rt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== rt.duration && (!Number.isFinite(rt.duration) || rt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== rt.layout) {
            if (!Array.isArray(rt.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const tt of rt.layout) {
              if (!tt || "object" !== typeof tt || Array.isArray(tt)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(tt.offset) || tt.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(tt.stride) || tt.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== rt.visibleRect && (0, kt.bd)(rt.visibleRect, "init.visibleRect"), void 0 !== rt.displayWidth && (!Number.isInteger(rt.displayWidth) || rt.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== rt.displayHeight && (!Number.isInteger(rt.displayHeight) || rt.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== rt.displayWidth !== (void 0 !== rt.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = rt.format, this.rotation = rt.rotation ?? 0, this.flip = rt.flip ?? !1, this.timestamp = rt.timestamp, this.duration = rt.duration ?? 0;
          const Bt = rt.layout ?? ht(rt.format, rt.codedWidth, rt.codedHeight);
          let St = rt.colorSpace ?? null;
          null === St && (St = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: rt.visibleRect?.left ?? 0,
            top: rt.visibleRect?.top ?? 0,
            width: rt.visibleRect?.width ?? rt.codedWidth,
            height: rt.visibleRect?.height ?? rt.codedHeight
          }, void 0 !== rt.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? rt.displayWidth : rt.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? rt.displayHeight : rt.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = rt._doNotCopy ? (0, kt.Yc)(tt) : (0, kt.Yc)(tt).slice(), this._layout = Bt, this.colorSpace = new Kt(St)
        } else if ("undefined" !== typeof VideoFrame && tt instanceof VideoFrame) {
          if (void 0 !== rt?.rotation && ![0, 90, 180, 270].includes(rt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== rt?.flip && "boolean" !== typeof rt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== rt?.timestamp && !Number.isFinite(rt?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== rt?.duration && (!Number.isFinite(rt.duration) || rt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== rt?.visibleRect && (0, kt.bd)(rt.visibleRect, "init.visibleRect"), this._data = tt, this._layout = null, this.format = tt.format, this.visibleRect = {
            left: tt.visibleRect?.x ?? 0,
            top: tt.visibleRect?.y ?? 0,
            width: tt.visibleRect?.width ?? tt.codedWidth,
            height: tt.visibleRect?.height ?? tt.codedHeight
          }, this.rotation = rt?.rotation ?? 0, this.flip = rt?.flip ?? !1, this.squarePixelWidth = tt.displayWidth, this.squarePixelHeight = tt.displayHeight, this.timestamp = rt?.timestamp ?? tt.timestamp / 1e6, this.duration = rt?.duration ?? (tt.duration ?? 0) / 1e6, this.colorSpace = new Kt(tt.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && tt instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && tt instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && tt instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && tt instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && tt instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && tt instanceof OffscreenCanvas) {
          if (!rt || "object" !== typeof rt) throw new TypeError("init must be an object.");
          if (void 0 !== rt.rotation && ![0, 90, 180, 270].includes(rt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== rt.flip && "boolean" !== typeof rt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(rt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== rt.duration && (!Number.isFinite(rt.duration) || rt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== rt.visibleRect && (0, kt.bd)(rt.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Ut(new VideoFrame(tt, {
            timestamp: Math.trunc(rt.timestamp * kt.q),
            duration: Math.trunc((rt.duration ?? 0) * kt.q) || void 0,
            visibleRect: rt.visibleRect && {
              x: rt.visibleRect.left,
              y: rt.visibleRect.top,
              width: rt.visibleRect.width,
              height: rt.visibleRect.height
            }
          }), rt);
          let Bt = 0,
            St = 0;
          if ("naturalWidth" in tt ? (Bt = tt.naturalWidth, St = tt.naturalHeight) : "videoWidth" in tt ? (Bt = tt.videoWidth, St = tt.videoHeight) : "width" in tt && (Bt = Number(tt.width), St = Number(tt.height)), !Bt || !St) throw new TypeError("Could not determine dimensions.");
          const Nt = rt.visibleRect ?? {
              left: 0,
              top: 0,
              width: Bt,
              height: St
            },
            gt = new OffscreenCanvas(Nt.width, Nt.height),
            Lt = gt.getContext("2d", {
              alpha: (0, kt.Fb)(),
              willReadFrequently: !0
            });
          if (!Lt) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Lt.drawImage(tt, -Nt.left, -Nt.top), this._data = gt, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: Nt.width,
            height: Nt.height
          }, this.squarePixelWidth = Nt.width, this.squarePixelHeight = Nt.height, this.rotation = rt.rotation ?? 0, this.flip = rt.flip ?? !1, this.timestamp = rt.timestamp, this.duration = rt.duration ?? 0, this.colorSpace = new Kt({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(tt instanceof dt)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!rt || "object" !== typeof rt) throw new TypeError("init must be an object.");
          if (void 0 !== rt.rotation && ![0, 90, 180, 270].includes(rt.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== rt.flip && "boolean" !== typeof rt.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(rt.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== rt.duration && (!Number.isFinite(rt.duration) || rt.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), null !== this.format && !xt.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: tt.getCodedWidth(),
              height: tt.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = tt.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = tt.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = rt.rotation ?? 0, this.flip = rt.flip ?? !1, this.timestamp = rt.timestamp, this.duration = rt.duration ?? 0, this.colorSpace = tt.getColorSpace()
        }
        this.encodeOptions = rt?.encodeOptions ?? {}, this.pixelAspectRatio = (0, kt.Qc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Dt?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, kt.L)(null !== this._data), this._data instanceof dt ? new Ut(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Zt(this._data) ? new Ut(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, kt.L)(this._layout), new Ut(this._data, {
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
        })) : new Ut(this._data, {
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
        this._closed || (Dt?.unregister(this), this._data instanceof dt ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Zt(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (wt(tt), this._closed) throw new Error("VideoSample is closed.");
        if (null == (tt.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Zt(this._data)) return this._data.allocationSize(tt);
        return jt(this, tt).allocationSize
      }
      async copyTo(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, kt.wb)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (wt(rt), this._closed) throw new Error("VideoSample is closed.");
        if (null == (rt.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, kt.L)(null !== this._data), Zt(this._data)) return this._data.copyTo(tt, rt);
        if (rt.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(rt.format)) {
          if (!(this._data instanceof dt)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Bt = this.toVideoFrame(),
              kt = await Bt.copyTo(tt, rt);
            return Bt.close(), kt
          } {
            const Bt = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const kt = Nt(Bt, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, rt.colorSpace ?? "srgb"), !1);
              if (!(kt instanceof Ut)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(kt.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${kt.format}' instead.`);
              return await kt.copyTo(tt, rt)
            } catch (nt) {
              Bt.error = nt, Bt.hasError = !0
            } finally {
              gt(Bt)
            }
          }
        }
        const Bt = jt(this, rt);
        (0, kt.L)(this.format);
        const St = (0, kt.Yc)(tt);
        if (St.byteLength < Bt.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Bt.allocationSize}, Available: ${St.byteLength}`);
        const Lt = Ot(this.format);
        let Yt;
        if (this._data instanceof dt) {
          let tt = this._data.getDataPlanes();
          if ((0, kt.Nb)(tt) && (tt = await tt), !Array.isArray(tt) || tt.some((tt => !(tt.data instanceof Uint8Array) || !Number.isInteger(tt.stride) || tt.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          Yt = tt
        } else if (this._data instanceof Uint8Array)(0, kt.L)(this._layout), (0, kt.L)(this._layout.length === Lt.length), Yt = this._layout.map(((tt, rt) => {
          const Bt = Math.ceil(this.codedHeight / Lt[rt].heightDivisor);
          return {
            data: this._data.subarray(tt.offset, tt.offset + tt.stride * Bt),
            stride: tt.stride
          }
        }));
        else {
          const tt = this._data.getContext("2d");
          (0, kt.L)(tt);
          const rt = tt.getImageData(0, 0, this.codedWidth, this.codedHeight);
          Yt = [{
            data: (0, kt.Yc)(rt.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Dt = [],
          xt = Lt.length;
        for (let kt = 0; kt < xt; kt++) {
          const tt = Bt.computedLayouts[kt],
            rt = Yt[kt].stride,
            Nt = Yt[kt].data;
          let gt = tt.sourceTop * rt;
          gt += tt.sourceLeftBytes;
          let Lt = tt.destinationOffset;
          const dt = tt.sourceWidthBytes,
            xt = {
              offset: Lt,
              stride: tt.destinationStride
            };
          for (let Bt = 0; Bt < tt.sourceHeight; Bt++) {
            if (gt + dt > Nt.byteLength) throw new Error("Source buffer OOB read.");
            if (Lt + dt > St.byteLength) throw new Error("Destination buffer OOB write.");
            const Bt = Nt.subarray(gt, gt + dt);
            St.set(Bt, Lt), gt += rt, Lt += tt.destinationStride
          }
          Dt.push(xt)
        }
        if (void 0 !== rt.format) {
          const tt = this.format.startsWith("RGB") !== rt.format.startsWith("RGB"),
            kt = this.format.includes("X") && rt.format.includes("A");
          if (tt || kt)
            for (let rt = 0; rt < Bt.allocationSize; rt += 4) {
              if (tt) {
                const tt = St[rt],
                  Bt = St[rt + 2];
                St[rt] = Bt, St[rt + 2] = tt
              }
              kt && (St[rt + 3] = 255)
            }
        }
        return Dt
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kt.L)(null !== this._data), this._data instanceof dt) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const tt = this._data.getDataPlanes();
          if ((0, kt.Nb)(tt)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const rt = tt.reduce(((tt, rt) => tt + rt.data.byteLength), 0),
            Bt = new Uint8Array(rt);
          let St = 0;
          const Nt = [];
          for (const kt of tt) Bt.set(kt.data, St), Nt.push(St), St += kt.data.byteLength;
          return new VideoFrame(Bt, {
            format: this.format,
            layout: tt.map(((tt, rt) => ({
              offset: Nt[rt],
              stride: tt.stride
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
        return Zt(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, kt.L)(this._layout), new VideoFrame(this._data, {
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
      draw(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        let Dt = 0,
          dt = 0,
          xt = this.displayWidth,
          nt = this.displayHeight,
          Ut = 0,
          Mt = 0,
          it = this.displayWidth,
          Wt = this.displayHeight;
        if (void 0 !== Nt ? (Dt = rt, dt = Bt, xt = kt, nt = St, Ut = Nt, Mt = gt, void 0 !== Lt ? (it = Lt, Wt = Yt) : (it = xt, Wt = nt)) : (Ut = rt, Mt = Bt, void 0 !== kt && (it = kt, Wt = St)), !("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Dt)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(dt)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(xt) || xt < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(nt) || nt < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Ut)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Mt)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(it) || it < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Wt) || Wt < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Dt,
          sy: dt,
          sWidth: xt,
          sHeight: nt
        } = this._unmapSourceRegion(Dt, dt, xt, nt, this.rotation, this.flip));
        const ft = this.toCanvasImageSource();
        tt.save();
        const Kt = Ut + it / 2,
          Zt = Mt + Wt / 2;
        tt.translate(Kt, Zt), this.flip && tt.scale(-1, 1), tt.rotate(this.rotation * Math.PI / 180);
        const Xt = this.rotation % 180 === 0 ? 1 : it / Wt;
        tt.scale(1 / Xt, Xt), tt.drawImage(ft, Dt, dt, xt, nt, -it / 2, -Wt / 2, it, Wt), tt.restore()
      }
      drawWithFit(tt, rt) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && tt instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && tt instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!rt || "object" !== typeof rt) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(rt.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== rt.rotation && ![0, 90, 180, 270].includes(rt.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== rt.flip && "boolean" !== typeof rt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== rt.crop && Qt(rt.crop, "options.");
        const Bt = tt.canvas.width,
          kt = tt.canvas.height,
          St = rt.rotation ?? this.rotation,
          Nt = rt.flip ?? this.flip,
          [gt, Lt] = St % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Yt, Dt, dt, xt, nt = rt.crop;
        nt && (nt = Xt(nt, gt, Lt));
        const {
          sx: Ut,
          sy: Mt,
          sWidth: it,
          sHeight: Wt
        } = this._unmapSourceRegion(rt.crop?.left ?? 0, rt.crop?.top ?? 0, rt.crop?.width ?? gt, rt.crop?.height ?? Lt, St, Nt);
        if ("fill" === rt.fit) Yt = 0, Dt = 0, dt = Bt, xt = kt;
        else {
          const [tt, St] = rt.crop ? [rt.crop.width, rt.crop.height] : [gt, Lt], Nt = "contain" === rt.fit ? Math.min(Bt / tt, kt / St) : Math.max(Bt / tt, kt / St);
          dt = tt * Nt, xt = St * Nt, Yt = (Bt - dt) / 2, Dt = (kt - xt) / 2
        }
        tt.save();
        const ft = St % 180 === 0 ? 1 : dt / xt;
        tt.translate(Bt / 2, kt / 2), Nt && tt.scale(-1, 1), tt.rotate(St * Math.PI / 180), tt.scale(1 / ft, ft), tt.translate(-Bt / 2, -kt / 2), tt.drawImage(this.toCanvasImageSource(), Ut, Mt, it, Wt, Yt, Dt, dt, xt), tt.restore()
      }
      _unmapSourceRegion(tt, rt, Bt, kt, St, Nt) {
        if (Nt) {
          tt = (St % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - tt - Bt
        }
        return 90 === St ? [tt, rt, Bt, kt] = [rt, this.squarePixelHeight - tt - Bt, kt, Bt] : 180 === St ? [tt, rt] = [this.squarePixelWidth - tt - Bt, this.squarePixelHeight - rt - kt] : 270 === St && ([tt, rt, Bt, kt] = [this.squarePixelWidth - rt - kt, tt, kt, Bt]), {
          sx: tt,
          sy: rt,
          sWidth: Bt,
          sHeight: kt
        }
      }
      _drawWithFitAndMipmapping(tt, rt, Bt) {
        const kt = tt.width,
          St = tt.height,
          [Nt, gt] = Bt.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Lt = Bt.crop ? Bt.crop.width : Nt,
          Yt = Bt.crop ? Bt.crop.height : gt;
        let Dt = 0;
        2 * kt < Lt && 2 * St < Yt && (Dt = Math.floor(Math.log2(Math.min(Lt / kt, Yt / St))));
        const dt = kt * 2 ** Dt,
          xt = St * 2 ** Dt,
          {
            canvas: nt,
            context: Ut,
            isNew: Mt
          } = Dt > 0 ? ft(dt, xt) : {
            canvas: tt,
            context: rt,
            isNew: Bt.targetIsFresh
          };
        Ut.imageSmoothingQuality = "high", Bt.fillBlack ? (Ut.fillStyle = "black", Ut.fillRect(0, 0, dt, xt)) : Mt || Ut.clearRect(0, 0, dt, xt), this.drawWithFit(Ut, {
          fit: Bt.fit,
          rotation: Bt.rotation,
          flip: Bt.flip,
          crop: Bt.crop
        }), Ut.globalCompositeOperation = "copy";
        for (let it = Dt; it > 1; it--) {
          const tt = kt * 2 ** it,
            rt = St * 2 ** it;
          Ut.drawImage(nt, 0, 0, tt, rt, 0, 0, tt / 2, rt / 2)
        }
        Ut.globalCompositeOperation = "source-over", Dt > 0 && (rt.imageSmoothingQuality = "high", rt.globalCompositeOperation = "copy", rt.drawImage(nt, 0, 0, 2 * kt, 2 * St, 0, 0, kt, St), rt.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, kt.L)(null !== this._data), this._data instanceof dt || this._data instanceof Uint8Array) {
          const tt = this.toVideoFrame();
          return queueMicrotask((() => tt.close())), tt
        }
        return this._data
      }
      async transform(tt) {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.width && (!Number.isInteger(tt.width) || tt.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== tt.height && (!Number.isInteger(tt.height) || tt.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== tt.roundDimensionsTo && (!Number.isInteger(tt.roundDimensionsTo) || tt.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== tt.fit && !["fill", "contain", "cover"].includes(tt.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== tt.width && void 0 !== tt.height && void 0 === tt.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== tt.rotate && ![0, 90, 180, 270].includes(tt.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== tt.flip && "boolean" !== typeof tt.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== tt.crop && Qt(tt.crop, "options."), void 0 !== tt.alpha && !["keep", "discard"].includes(tt.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: rt,
          flip: Bt
        } = (0, kt.bb)(this.rotation, this.flip, tt.rotate ?? 0, tt.flip ?? !1), [St, Nt] = rt % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let gt = tt.crop;
        gt && (gt = Xt(gt, St, Nt));
        const Lt = gt ? gt.width : St,
          Yt = gt ? gt.height : Nt,
          Dt = Lt / Yt;
        let dt, xt;
        void 0 !== tt.width && void 0 === tt.height ? (dt = tt.width, xt = dt / Dt) : void 0 === tt.width && void 0 !== tt.height ? (xt = tt.height, dt = xt * Dt) : void 0 !== tt.width && void 0 !== tt.height ? (dt = tt.width, xt = tt.height) : (dt = Lt, xt = Yt), dt = (0, kt.Dc)(dt, tt.roundDimensionsTo ?? 1), xt = (0, kt.Dc)(xt, tt.roundDimensionsTo ?? 1);
        const nt = {
          width: dt,
          height: xt,
          fit: tt.fit ?? "fill",
          rotation: rt,
          flip: Bt,
          crop: gt ?? {
            left: 0,
            top: 0,
            width: St,
            height: Nt
          },
          alpha: tt.alpha ?? "keep"
        };
        for (const Ut of Mt) {
          let tt = Ut(this, nt);
          if ((0, kt.Nb)(tt) && (tt = await tt), null !== tt) return tt
        }
        const {
          canvas: it,
          context: Wt,
          isNew: Kt
        } = ft(nt.width, nt.height);
        return this._drawWithFitAndMipmapping(it, Wt, {
          fit: nt.fit,
          rotation: nt.rotation,
          flip: nt.flip,
          crop: nt.crop,
          targetIsFresh: Kt,
          fillBlack: "discard" === nt.alpha
        }), new Ut(it, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(tt) {
        if (![0, 90, 180, 270].includes(tt)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = tt
      }
      setFlip(tt) {
        if ("boolean" !== typeof tt) throw new TypeError("newFlip must be a boolean.");
        this.flip = tt
      }
      setTimestamp(tt) {
        if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = tt
      }
      setDuration(tt) {
        if (!Number.isFinite(tt) || tt < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = tt
      }
      setEncodeOptions(tt) {
        if (!tt || "object" !== typeof tt) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = tt
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Mt = [],
      it = [];
    let Wt = 0;
    const ft = (tt, rt) => {
      for (const kt of it)
        if (kt.canvas.width === tt && kt.canvas.height === rt) return kt.age = Wt++, {
          canvas: kt.canvas,
          context: kt.context,
          isNew: !1
        };
      let Bt;
      if ("undefined" !== typeof OffscreenCanvas) Bt = new OffscreenCanvas(tt, rt);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Bt = document.createElement("canvas"), Bt.width = tt, Bt.height = rt
      }
      const St = Bt.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!St) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return it.length >= 3 && it.splice((0, kt.G)(it, (tt => tt.age)), 1), it.push({
        canvas: Bt,
        context: St,
        age: Wt++
      }), {
        canvas: Bt,
        context: St,
        isNew: !0
      }
    };
    class Kt {
      constructor(tt) {
        if (void 0 !== tt) {
          if (!tt || "object" !== typeof tt) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const rt = Object.keys(kt.c);
          if (null != tt.primaries && !rt.includes(tt.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${rt.join(", ")}.`);
          const Bt = Object.keys(kt.u);
          if (null != tt.transfer && !Bt.includes(tt.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Bt.join(", ")}.`);
          const St = Object.keys(kt.m);
          if (null != tt.matrix && !St.includes(tt.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${St.join(", ")}.`);
          if (null != tt.fullRange && "boolean" !== typeof tt.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = tt?.primaries ?? null, this.transfer = tt?.transfer ?? null, this.matrix = tt?.matrix ?? null, this.fullRange = tt?.fullRange ?? null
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
    const Zt = tt => "undefined" !== typeof VideoFrame && tt instanceof VideoFrame,
      Xt = (tt, rt, Bt) => {
        const St = Math.min(tt.left, rt),
          Nt = Math.min(tt.top, Bt),
          gt = Math.min(tt.width, rt - St),
          Lt = Math.min(tt.height, Bt - Nt);
        return (0, kt.L)(gt >= 0), (0, kt.L)(Lt >= 0), {
          left: St,
          top: Nt,
          width: gt,
          height: Lt
        }
      },
      Qt = (tt, rt) => {
        if (!tt || "object" !== typeof tt) throw new TypeError(rt + "crop, when provided, must be an object.");
        if (!Number.isInteger(tt.left) || tt.left < 0) throw new TypeError(rt + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(tt.top) || tt.top < 0) throw new TypeError(rt + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(tt.width) || tt.width < 0) throw new TypeError(rt + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(tt.height) || tt.height < 0) throw new TypeError(rt + "crop.height must be a non-negative integer.")
      },
      wt = tt => {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (void 0 !== tt.colorSpace && !["display-p3", "srgb"].includes(tt.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== tt.format && "string" !== typeof tt.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== tt.layout) {
          if (!Array.isArray(tt.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const rt of tt.layout) {
            if (!rt || "object" !== typeof rt) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(rt.offset) || rt.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(rt.stride) || rt.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== tt.rect) {
          if (!tt.rect || "object" !== typeof tt.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== tt.rect.x && (!Number.isInteger(tt.rect.x) || tt.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== tt.rect.y && (!Number.isInteger(tt.rect.y) || tt.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== tt.rect.width && (!Number.isInteger(tt.rect.width) || tt.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== tt.rect.height && (!Number.isInteger(tt.rect.height) || tt.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      ht = (tt, rt, Bt) => {
        const kt = Ot(tt),
          St = [];
        let Nt = 0;
        for (const gt of kt) {
          const tt = Math.ceil(rt / gt.widthDivisor),
            kt = Math.ceil(Bt / gt.heightDivisor),
            Lt = tt * gt.sampleBytes,
            Yt = Lt * kt;
          St.push({
            offset: Nt,
            stride: Lt
          }), Nt += Yt
        }
        return St
      },
      Ot = tt => {
        const rt = (tt, rt, Bt, kt, St) => {
          const Nt = [{
            sampleBytes: tt,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: rt,
            widthDivisor: Bt,
            heightDivisor: kt
          }, {
            sampleBytes: rt,
            widthDivisor: Bt,
            heightDivisor: kt
          }];
          return St && Nt.push({
            sampleBytes: tt,
            widthDivisor: 1,
            heightDivisor: 1
          }), Nt
        };
        switch (tt) {
          case "I420":
            return rt(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return rt(2, 2, 2, 2, !1);
          case "I420A":
            return rt(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return rt(2, 2, 2, 2, !0);
          case "I422":
            return rt(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return rt(2, 2, 2, 1, !1);
          case "I422A":
            return rt(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return rt(2, 2, 2, 1, !0);
          case "I444":
            return rt(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return rt(2, 2, 1, 1, !1);
          case "I444A":
            return rt(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return rt(2, 2, 1, 1, !0);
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
            (0, kt.I)(tt), (0, kt.L)(!1)
        }
      },
      jt = (tt, rt) => {
        const Bt = {
            left: 0,
            top: 0,
            width: tt.codedWidth,
            height: tt.codedHeight
          },
          kt = rt.rect,
          St = Pt(Bt, kt, tt.codedWidth, tt.codedHeight, tt.format),
          Nt = rt.layout;
        let gt;
        if (rt.format && rt.format !== tt.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(rt.format)) throw new Error("NotSupportedError: Invalid destination format.");
          gt = rt.format
        } else gt = tt.format;
        return bt(St, gt, Nt)
      },
      Pt = (tt, rt, Bt, kt, St) => {
        const Nt = {
          ...tt
        };
        if (void 0 !== rt) {
          if (0 === rt.width || 0 === rt.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((rt.x || 0) + (rt.width || 0) > Bt) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((rt.y || 0) + (rt.height || 0) > kt) throw new TypeError("visibleRect exceeds codedHeight.");
          Nt.x = rt.x || 0, Nt.y = rt.y || 0, Nt.width = rt.width || 0, Nt.height = rt.height || 0
        }
        if (!ct(St, Nt)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return Nt
      },
      ct = (tt, rt) => {
        if (null === tt) return !0;
        const Bt = Ot(tt);
        for (let kt = 0; kt < Bt.length; kt++) {
          const tt = Bt[kt],
            St = tt.widthDivisor,
            Nt = tt.heightDivisor;
          if ((rt.x || 0) % St !== 0) return !1;
          if ((rt.y || 0) % Nt !== 0) return !1
        }
        return !0
      },
      bt = (tt, rt, Bt) => {
        const kt = Ot(rt),
          St = kt.length;
        if (void 0 !== Bt && Bt.length !== St) throw new TypeError(`Layout must have ${St} planes.`);
        let Nt = 0;
        const gt = [],
          Lt = [];
        for (let Yt = 0; Yt < St; Yt++) {
          const rt = kt[Yt],
            St = rt.sampleBytes,
            Dt = rt.widthDivisor,
            dt = rt.heightDivisor,
            xt = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (xt.sourceTop = Math.ceil(Math.trunc(tt.y || 0) / dt), xt.sourceHeight = Math.ceil(Math.trunc(tt.height || 0) / dt), xt.sourceLeftBytes = Math.floor(Math.trunc(tt.x || 0) / Dt) * St, xt.sourceWidthBytes = Math.floor(Math.trunc(tt.width || 0) / Dt) * St, void 0 !== Bt) {
            const tt = Bt[Yt];
            if (tt.stride < xt.sourceWidthBytes) throw new TypeError(`Stride for plane ${Yt} is too small.`);
            xt.destinationOffset = tt.offset, xt.destinationStride = tt.stride
          } else xt.destinationOffset = Nt, xt.destinationStride = xt.sourceWidthBytes;
          const nt = xt.destinationStride * xt.sourceHeight + xt.destinationOffset;
          if (nt > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Lt.push(nt), Nt = Math.max(Nt, nt);
          for (let tt = 0; tt < Yt; tt++) {
            const rt = gt[tt];
            if (!(Lt[Yt] <= rt.destinationOffset || Lt[tt] <= xt.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          gt.push(xt)
        }
        return {
          allocationSize: Nt,
          computedLayouts: gt
        }
      },
      mt = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class yt {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Ft {
      get microsecondTimestamp() {
        return Math.trunc(kt.q * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(kt.q * this.duration)
      }
      constructor(tt) {
        if (this._closed = !1, Tt(tt)) {
          if (null === tt.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = tt, this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = tt.numberOfFrames, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp / 1e6, this.duration = tt.numberOfFrames / tt.sampleRate
        } else if (tt instanceof yt) {
          if (this._data = tt, tt._referenceCount++, this.format = tt.getFormat(), !mt.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = tt.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = tt.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = tt.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = tt.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!tt || "object" !== typeof tt) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!mt.has(tt.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(tt.sampleRate) || tt.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(tt.numberOfChannels) || 0 === tt.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(tt?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const rt = tt.data.byteLength / (pt(tt.format) * tt.numberOfChannels);
          if (!Number.isInteger(rt)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Bt;
          if (this.format = tt.format, this.sampleRate = tt.sampleRate, this.numberOfFrames = rt, this.numberOfChannels = tt.numberOfChannels, this.timestamp = tt.timestamp, this.duration = rt / tt.sampleRate, tt.data instanceof ArrayBuffer) Bt = new Uint8Array(tt.data);
          else {
            if (!ArrayBuffer.isView(tt.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Bt = new Uint8Array(tt.data.buffer, tt.data.byteOffset, tt.data.byteLength)
          }
          const kt = this.numberOfFrames * this.numberOfChannels * pt(this.format);
          if (Bt.byteLength < kt) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Bt
        }
        Dt?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(tt) {
        if (!tt || "object" !== typeof tt) throw new TypeError("options must be an object.");
        if (!Number.isInteger(tt.planeIndex) || tt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== tt.format && !mt.has(tt.format)) throw new TypeError("Invalid format.");
        if (void 0 !== tt.frameOffset && (!Number.isInteger(tt.frameOffset) || tt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== tt.frameCount && (!Number.isInteger(tt.frameCount) || tt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const rt = tt.format ?? this.format,
          Bt = tt.frameOffset ?? 0;
        if (Bt >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const kt = void 0 !== tt.frameCount ? tt.frameCount : this.numberOfFrames - Bt;
        if (kt > this.numberOfFrames - Bt) throw new RangeError("frameCount out of range");
        const St = pt(rt),
          Nt = st(rt);
        if (Nt && tt.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!Nt && 0 !== tt.planeIndex) throw new RangeError("planeIndex out of range");
        return (Nt ? kt : kt * this.numberOfChannels) * St
      }
      copyTo(tt, rt) {
        if (!(0, kt.wb)(tt)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!rt || "object" !== typeof rt) throw new TypeError("options must be an object.");
        if (!Number.isInteger(rt.planeIndex) || rt.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== rt.format && !mt.has(rt.format)) throw new TypeError("Invalid format.");
        if (void 0 !== rt.frameOffset && (!Number.isInteger(rt.frameOffset) || rt.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== rt.frameCount && (!Number.isInteger(rt.frameCount) || rt.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Bt,
          frameCount: St,
          frameOffset: Nt
        } = rt;
        let {
          planeIndex: gt
        } = rt, Lt = this.format;
        const Yt = Bt ?? this.format;
        if (!Yt) throw new Error("Destination format not determined");
        const Dt = this.numberOfFrames,
          dt = this.numberOfChannels,
          xt = Nt ?? 0;
        if (xt >= Dt) throw new RangeError("frameOffset out of range");
        const nt = void 0 !== St ? St : Dt - xt;
        if (nt > Dt - xt) throw new RangeError("frameCount out of range");
        const Ut = pt(Yt),
          Mt = st(Yt);
        if (Mt && gt >= dt) throw new RangeError("planeIndex out of range");
        if (!Mt && 0 !== gt) throw new RangeError("planeIndex out of range");
        const it = (Mt ? nt : nt * dt) * Ut;
        if (tt.byteLength < it) throw new RangeError("Destination buffer is too small");
        const Wt = (0, kt.Vc)(tt),
          ft = Vt(Yt);
        if (Tt(this._data)) {
          if ((0, kt.Qb)() && dt > 2 && Yt !== Lt) return void Jt(this._data, Wt, Lt, Yt, dt, gt, xt, nt);
          try {
            return void this._data.copyTo(tt, {
              planeIndex: gt,
              frameOffset: xt,
              frameCount: nt,
              format: Yt
            })
          } catch (ht) {
            if ("f32-planar" === Yt) throw ht;
            Lt = "f32-planar"
          }
        }
        const Kt = Ct(Lt),
          Zt = pt(Lt),
          Xt = st(Lt);
        let Qt;
        if (this._data instanceof yt) {
          const tt = tt => {
            const rt = this._data.getDataPlane(tt);
            if (!(rt instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Bt = Dt * Zt * (Xt ? 1 : dt);
            if (rt.byteLength !== Bt) throw new TypeError(`Data plane ${tt} has invalid size. Expected exactly ${Bt} bytes, got ${rt.byteLength} bytes.`);
            return rt
          };
          if (Xt)
            if (Mt) Qt = tt(gt), gt = 0;
            else {
              Qt = new Uint8Array(Dt * Zt * dt);
              for (let rt = 0; rt < dt; rt++) {
                const Bt = tt(rt);
                Qt.set(Bt, rt * Dt * Zt)
              }
            }
          else Qt = tt(0)
        } else if (this._data instanceof Uint8Array) Qt = this._data;
        else if ((0, kt.L)("f32-planar" === Lt), Mt) Qt = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: gt
        })), this._data.copyTo(Qt, {
          format: "f32-planar",
          planeIndex: gt
        }), gt = 0;
        else {
          Qt = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * dt);
          for (let tt = 0; tt < dt; tt++) this._data.copyTo(Qt.subarray(tt * Dt * Zt, (tt + 1) * Dt * Zt), {
            format: "f32-planar",
            planeIndex: tt
          })
        }
        const wt = (0, kt.Vc)(Qt);
        for (let kt = 0; kt < nt; kt++)
          if (Mt) {
            let tt;
            tt = Xt ? (gt * Dt + (kt + xt)) * Zt : ((kt + xt) * dt + gt) * Zt;
            ft(Wt, kt * Ut, Kt(wt, tt))
          } else
            for (let tt = 0; tt < dt; tt++) {
              let rt;
              rt = Xt ? (tt * Dt + (kt + xt)) * Zt : ((kt + xt) * dt + tt) * Zt;
              ft(Wt, (kt * dt + tt) * Ut, Kt(wt, rt))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof yt) {
          const tt = new Ft(this._data);
          return tt.setTimestamp(this.timestamp), tt
        }
        if (Tt(this._data)) {
          const tt = new Ft(this._data.clone());
          return tt.setTimestamp(this.timestamp), tt
        }
        return new Ft({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(tt) || tt < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(rt) || rt < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (tt > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (rt > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (rt < tt) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Bt = rt - tt,
          kt = pt(this.format);
        let St;
        if (st(this.format)) {
          const rt = Bt * kt;
          if (St = new Uint8Array(rt * this.numberOfChannels), Bt > 0)
            for (let kt = 0; kt < this.numberOfChannels; kt++) this.copyTo(St.subarray(kt * rt, (kt + 1) * rt), {
              planeIndex: kt,
              format: this.format,
              frameOffset: tt,
              frameCount: Bt
            })
        } else St = new Uint8Array(Bt * this.numberOfChannels * kt), Bt > 0 && this.copyTo(St, {
          planeIndex: 0,
          format: this.format,
          frameOffset: tt,
          frameCount: Bt
        });
        return new Ft({
          data: St,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + tt / this.sampleRate
        })
      }
      close() {
        this._closed || (Dt?.unregister(this), this._data instanceof yt ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Tt(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof yt ? this._createAudioDataFromData() : Tt(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (st(this.format)) {
          const tt = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            rt = new ArrayBuffer(tt * this.numberOfChannels);
          for (let Bt = 0; Bt < this.numberOfChannels; Bt++) this.copyTo(new Uint8Array(rt, Bt * tt, tt), {
            planeIndex: Bt,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: rt
          })
        } {
          const tt = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(tt, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: tt
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const tt = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          rt = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Bt = 0; Bt < this.numberOfChannels; Bt++) this.copyTo(rt, {
          planeIndex: Bt,
          format: "f32-planar"
        }), tt.copyToChannel(rt, Bt);
        return tt
      }
      setTimestamp(tt) {
        if (!Number.isFinite(tt)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = tt
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(tt, rt) {
        if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Bt = tt.numberOfChannels,
          kt = tt.sampleRate,
          St = tt.length,
          Nt = Math.floor(24e4 / Bt);
        let gt = 0,
          Lt = St;
        for (; Lt > 0;) {
          const St = Math.min(Nt, Lt),
            Yt = new Float32Array(Bt * St);
          for (let rt = 0; rt < Bt; rt++) tt.copyFromChannel(Yt.subarray(rt * St, (rt + 1) * St), rt, gt);
          yield new Ft({
            format: "f32-planar",
            sampleRate: kt,
            numberOfFrames: St,
            numberOfChannels: Bt,
            timestamp: rt + gt / kt,
            data: Yt
          }), gt += St, Lt -= St
        }
      }
      static fromAudioBuffer(tt, rt) {
        if (!(tt instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Bt = tt.numberOfChannels,
          kt = tt.sampleRate,
          St = tt.length,
          Nt = Math.floor(24e4 / Bt);
        let gt = 0,
          Lt = St;
        const Yt = [];
        for (; Lt > 0;) {
          const St = Math.min(Nt, Lt),
            Dt = new Float32Array(Bt * St);
          for (let rt = 0; rt < Bt; rt++) tt.copyFromChannel(Dt.subarray(rt * St, (rt + 1) * St), rt, gt);
          const dt = new Ft({
            format: "f32-planar",
            sampleRate: kt,
            numberOfFrames: St,
            numberOfChannels: Bt,
            timestamp: rt + gt / kt,
            data: Dt
          });
          Yt.push(dt), gt += St, Lt -= St
        }
        return Yt
      }
    }
    const pt = tt => {
        switch (tt) {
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
      st = tt => {
        switch (tt) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Ct = tt => {
        switch (tt) {
          case "u8":
          case "u8-planar":
            return (tt, rt) => (tt.getUint8(rt) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (tt, rt) => tt.getInt16(rt, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (tt, rt) => tt.getInt32(rt, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (tt, rt) => tt.getFloat32(rt, !0)
        }
      },
      Vt = tt => {
        switch (tt) {
          case "u8":
          case "u8-planar":
            return (tt, rt, Bt) => tt.setUint8(rt, (0, kt.X)(Math.round(128 * Bt) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (tt, rt, Bt) => tt.setInt16(rt, (0, kt.X)(Math.round(32768 * Bt), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (tt, rt, Bt) => tt.setInt32(rt, (0, kt.X)(Math.round(2147483648 * Bt), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (tt, rt, Bt) => tt.setFloat32(rt, Bt, !0)
        }
      },
      Tt = tt => "undefined" !== typeof AudioData && tt instanceof AudioData,
      ut = tt => {
        switch (tt) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return tt
        }
      },
      Jt = (tt, rt, Bt, St, Nt, gt, Lt, Yt) => {
        const Dt = Ct(Bt),
          dt = Vt(St),
          xt = pt(Bt),
          nt = pt(St),
          Ut = st(Bt);
        if (st(St))
          if (Ut) {
            const St = new ArrayBuffer(Yt * xt),
              Nt = (0, kt.Vc)(St);
            tt.copyTo(St, {
              planeIndex: gt,
              frameOffset: Lt,
              frameCount: Yt,
              format: Bt
            });
            for (let tt = 0; tt < Yt; tt++) {
              dt(rt, tt * nt, Dt(Nt, tt * xt))
            }
          } else {
            const St = new ArrayBuffer(Yt * Nt * xt),
              Ut = (0, kt.Vc)(St);
            tt.copyTo(St, {
              planeIndex: 0,
              frameOffset: Lt,
              frameCount: Yt,
              format: Bt
            });
            for (let tt = 0; tt < Yt; tt++) {
              dt(rt, tt * nt, Dt(Ut, (tt * Nt + gt) * xt))
            }
          }
        else if (Ut) {
          const St = new ArrayBuffer(Yt * xt),
            gt = (0, kt.Vc)(St);
          for (let kt = 0; kt < Nt; kt++) {
            tt.copyTo(St, {
              planeIndex: kt,
              frameOffset: Lt,
              frameCount: Yt,
              format: Bt
            });
            for (let tt = 0; tt < Yt; tt++) {
              dt(rt, (tt * Nt + kt) * nt, Dt(gt, tt * xt))
            }
          }
        } else {
          const St = new ArrayBuffer(Yt * Nt * xt),
            gt = (0, kt.Vc)(St);
          tt.copyTo(St, {
            planeIndex: 0,
            frameOffset: Lt,
            frameCount: Yt,
            format: Bt
          });
          for (let tt = 0; tt < Yt; tt++)
            for (let Bt = 0; Bt < Nt; Bt++) {
              const kt = tt * Nt + Bt;
              dt(rt, kt * nt, Dt(gt, kt * xt))
            }
        }
      },
      At = (tt, rt) => {
        const Bt = tt.allocationSize({
            format: rt,
            planeIndex: 0
          }),
          kt = new ArrayBuffer(Bt);
        return tt.copyTo(kt, {
          format: rt,
          planeIndex: 0
        }), new Ft({
          data: kt,
          format: rt,
          numberOfChannels: tt.numberOfChannels,
          sampleRate: tt.sampleRate,
          timestamp: tt.timestamp,
          duration: tt.duration
        })
      }
  },
  43011: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      e: () => Dt,
      f: () => Nt,
      h: () => Yt
    });
    const kt = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      St = /^WEBVTT(.|\n)*?\n{2}/,
      Nt = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class gt {
      constructor(tt) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = tt
      }
      parse(tt) {
        let rt;
        if (tt = tt.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), kt.lastIndex = 0, !this.preambleText) {
          if (!St.test(tt)) throw new Error("WebVTT preamble incorrect.");
          rt = kt.exec(tt);
          const Bt = tt.slice(0, rt?.index ?? tt.length).trimEnd();
          if (!Bt) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Bt, rt && (tt = tt.slice(rt.index), kt.lastIndex = 0)
        }
        for (; rt = kt.exec(tt);) {
          const Bt = tt.slice(0, rt.index),
            St = rt[1],
            Nt = rt.index + rt[0].length,
            gt = tt.indexOf("\n", Nt) + 1,
            Lt = tt.slice(Nt, gt).trim();
          let Dt = tt.indexOf("\n\n", Nt); - 1 === Dt && (Dt = tt.length);
          const dt = Yt(rt[2]),
            xt = Yt(rt[3]) - dt,
            nt = tt.slice(gt, Dt).trim();
          tt = tt.slice(Dt).trimStart(), kt.lastIndex = 0;
          const Ut = {
              timestamp: dt / 1e3,
              duration: xt / 1e3,
              text: nt,
              identifier: St,
              settings: Lt,
              notes: Bt
            },
            Mt = {};
          this.preambleEmitted || (Mt.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Ut, Mt)
        }
      }
    }
    const Lt = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      Yt = tt => {
        const rt = Lt.exec(tt);
        if (!rt) throw new Error("Expected match.");
        return 36e5 * Number(rt[1] || "0") + 6e4 * Number(rt[2]) + 1e3 * Number(rt[3]) + Number(rt[4])
      },
      Dt = tt => {
        const rt = Math.floor(tt / 36e5),
          Bt = Math.floor(tt % 36e5 / 6e4),
          kt = Math.floor(tt % 6e4 / 1e3),
          St = tt % 1e3;
        return rt.toString().padStart(2, "0") + ":" + Bt.toString().padStart(2, "0") + ":" + kt.toString().padStart(2, "0") + "." + St.toString().padStart(3, "0")
      }
  },
  43020: (tt, rt, Bt) => {
    var kt;
    Bt.d(rt, {
      d: () => Dt,
      h: () => dt,
      k: () => nt,
      l: () => gt
    });
    var St = Bt(43023),
      Nt = Bt(42958);
    "undefined" !== typeof(kt || (kt = Bt.t(St, 2))) && (kt || (kt = Bt.t(St, 2)));
    class gt extends Nt.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(tt) {
        !1 !== this._monotonicity && (this._monotonicity = tt)
      }
      _dispatchWrite(tt, rt) {
        this.onwrite?.(tt, rt), this._emit("write", {
          start: tt,
          end: rt
        })
      }
      slice(tt) {
        if (!Number.isInteger(tt) || tt < 0) throw new TypeError("offset must be a non-negative integer.");
        return new xt(this, tt)
      }
    }
    const Lt = 65536,
      Yt = 2 ** 32;
    class Dt extends gt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !tt || "object" !== typeof tt) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = tt, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Lt, {
            maxByteLength: Yt
          })
        } catch {
          this._buffer = new ArrayBuffer(Lt), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Lt);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(tt) {
        let rt = this._buffer.byteLength;
        for (; rt < tt;) rt *= 2;
        if (rt !== this._buffer.byteLength) {
          if (rt > Yt) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(rt);
          else {
            const tt = new ArrayBuffer(rt),
              Bt = new Uint8Array(tt);
            Bt.set(this._bytes, 0), this._buffer = tt, this._bytes = Bt
          }
        }
      }
      _start() {}
      _write(tt, rt) {
        this._ensureSize(rt + tt.byteLength), this._bytes.set(tt, rt), this._maxPos = Math.max(this._maxPos, rt + tt.byteLength), this._dispatchWrite(rt, rt + tt.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(tt, rt) {
        return this._bytes.slice(tt, rt)
      }
    }
    class dt extends gt {
      _start() {}
      _write(tt, rt) {
        this._dispatchWrite(rt, rt + tt.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class xt extends gt {
      constructor(tt, rt) {
        super(), this._baseTarget = tt, this._offset = rt
      }
      _start() {}
      _write(tt, rt) {
        this._baseTarget._write(tt, this._offset + rt), this._dispatchWrite(rt, rt + tt.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(tt) {
        super._setMonotonicity(tt), this._baseTarget._setMonotonicity(tt)
      }
    }
    class nt {
      constructor(tt, rt) {
        if (this.rootPath = tt, this.getTarget = rt, "string" !== typeof tt) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof rt) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  43009: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = "Mediabunny v1.61.3"
  },
  43016: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(42958);
    class St {
      constructor(tt, rt) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, tt._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = tt, tt._setMonotonicity(rt), tt._writerAcquired = !0
      }
      start() {
        (0, kt.L)(!this.started), this.target._start(), this.started = !0
      }
      write(tt) {
        (0, kt.L)(this.started && !this.finalized), this.maybeTrackWrites(tt), this.target._write(tt, this.pos), this.pos += tt.byteLength
      }
      seek(tt) {
        this.pos = tt
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, kt.L)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, kt.L)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(tt) {
        if (!this.trackedWrites) return;
        let rt = this.getPos();
        if (rt < this.trackedStart) {
          if (rt + tt.byteLength <= this.trackedStart) return;
          tt = tt.subarray(this.trackedStart - rt), rt = 0
        }
        const Bt = rt + tt.byteLength - this.trackedStart;
        let kt = this.trackedWrites.byteLength;
        for (; kt < Bt;) kt *= 2;
        if (kt !== this.trackedWrites.byteLength) {
          const tt = new Uint8Array(kt);
          tt.set(this.trackedWrites, 0), this.trackedWrites = tt
        }
        this.trackedWrites.set(tt, rt - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, rt + tt.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const tt = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, tt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);