export const id = 378;
export const ids = [378];
export const modules = {
  55071: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      ReadExrDataAsync: () => nr,
      _ExrTextureLoader: () => xr
    });
    var kt = Bt(43394),
      St = Bt(43519),
      Nt = Bt(43603);
    const gt = 4,
      Lt = 4,
      Yt = 1,
      Dt = 2,
      dt = 8,
      xt = 65536,
      nt = xt >> 3,
      Ut = 14,
      Mt = 65537,
      it = 1 << Ut,
      Wt = it - 1,
      ft = 59,
      Kt = 63,
      Zt = 2 + Kt - ft;
    var Xt, Qt;

    function wt(tt, rt) {
      const Bt = new Uint8Array(tt);
      let kt = 0;
      for (; 0 != Bt[rt.value + kt];) kt += 1;
      const St = (new TextDecoder).decode(Bt.slice(rt.value, rt.value + kt));
      return rt.value = rt.value + kt + 1, St
    }

    function ht(tt, rt) {
      const Bt = tt.getInt32(rt.value, !0);
      return rt.value += gt, Bt
    }

    function Ot(tt, rt) {
      const Bt = tt.getUint32(rt.value, !0);
      return rt.value += gt, Bt
    }

    function jt(tt, rt) {
      const Bt = tt.getUint8(rt.value);
      return rt.value += Yt, Bt
    }

    function Pt(tt, rt) {
      const Bt = tt.getUint16(rt.value, !0);
      return rt.value += Dt, Bt
    }

    function ct(tt, rt) {
      const Bt = tt[rt.value];
      return rt.value += Yt, Bt
    }

    function bt(tt, rt) {
      let Bt;
      return Bt = "getBigInt64" in DataView.prototype ? Number(tt.getBigInt64(rt.value, !0)) : tt.getUint32(rt.value + 4, !0) + Number(tt.getUint32(rt.value, !0) << 32), rt.value += dt, Bt
    }

    function mt(tt, rt) {
      const Bt = tt.getFloat32(rt.value, !0);
      return rt.value += Lt, Bt
    }

    function yt(tt, rt) {
      return (0, Nt.b)(Pt(tt, rt))
    }

    function Ft(tt, rt) {
      return (0, Nt.h)((0, St.e)(mt(tt, rt), -Nt.f, Nt.f))
    }

    function pt(tt, rt, Bt, kt) {
      switch (Bt) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(tt, rt, Bt) {
            const kt = (new TextDecoder).decode(new Uint8Array(tt).slice(rt.value, rt.value + Bt));
            return rt.value = rt.value + Bt, kt
          }(tt.buffer, rt, kt);
        case "chlist":
          return function(tt, rt, Bt) {
            const kt = rt.value,
              St = [];
            for (; rt.value < kt + Bt - 1;) {
              const Bt = wt(tt.buffer, rt),
                kt = ht(tt, rt),
                Nt = jt(tt, rt);
              rt.value += 3;
              const gt = ht(tt, rt),
                Lt = ht(tt, rt);
              St.push({
                name: Bt,
                pixelType: kt,
                pLinear: Nt,
                xSampling: gt,
                ySampling: Lt
              })
            }
            return rt.value += 1, St
          }(tt, rt, kt);
        case "chromaticities":
          return function(tt, rt) {
            return {
              redX: mt(tt, rt),
              redY: mt(tt, rt),
              greenX: mt(tt, rt),
              greenY: mt(tt, rt),
              blueX: mt(tt, rt),
              blueY: mt(tt, rt),
              whiteX: mt(tt, rt),
              whiteY: mt(tt, rt)
            }
          }(tt, rt);
        case "compression":
          return function(tt, rt) {
            return jt(tt, rt)
          }(tt, rt);
        case "box2i":
          return function(tt, rt) {
            return {
              xMin: ht(tt, rt),
              yMin: ht(tt, rt),
              xMax: ht(tt, rt),
              yMax: ht(tt, rt)
            }
          }(tt, rt);
        case "lineOrder":
          return function(tt, rt) {
            const Bt = jt(tt, rt);
            return Qt[Bt]
          }(tt, rt);
        case "float":
          return mt(tt, rt);
        case "v2f":
          return function(tt, rt) {
            return [mt(tt, rt), mt(tt, rt)]
          }(tt, rt);
        case "v3f":
          return function(tt, rt) {
            return [mt(tt, rt), mt(tt, rt), mt(tt, rt)]
          }(tt, rt);
        case "int":
          return ht(tt, rt);
        case "rational":
          return function(tt, rt) {
            return [ht(tt, rt), Ot(tt, rt)]
          }(tt, rt);
        case "timecode":
          return function(tt, rt) {
            return [Ot(tt, rt), Ot(tt, rt)]
          }(tt, rt);
        case "preview":
          return rt.value += kt, "skipped";
        default:
          return void(rt.value += kt)
      }
    }

    function st(tt) {
      for (let rt = 1; rt < tt.length; rt++) {
        const Bt = tt[rt - 1] + tt[rt] - 128;
        tt[rt] = Bt
      }
    }

    function Ct(tt, rt) {
      let Bt = 0,
        kt = Math.floor((tt.length + 1) / 2),
        St = 0;
      const Nt = tt.length - 1;
      for (; !(St > Nt) && (rt[St++] = tt[Bt++], !(St > Nt));) rt[St++] = tt[kt++]
    }! function(tt) {
      tt[tt.NO_COMPRESSION = 0] = "NO_COMPRESSION", tt[tt.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", tt[tt.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", tt[tt.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", tt[tt.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", tt[tt.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Xt || (Xt = {})),
    function(tt) {
      tt[tt.INCREASING_Y = 0] = "INCREASING_Y", tt[tt.DECREASING_Y = 1] = "DECREASING_Y"
    }(Qt || (Qt = {}));
    const Vt = 20000630;

    function Tt(tt, rt) {
      if (tt.getUint32(0, !0) != Vt) throw new Error("Incorrect OpenEXR format");
      const Bt = tt.getUint8(4),
        St = tt.getUint8(5),
        Nt = {
          singleTile: !!(2 & St),
          longName: !!(4 & St),
          deepFormat: !!(8 & St),
          multiPart: !!(16 & St)
        };
      rt.value = 8;
      const gt = {};
      let Lt = !0;
      for (; Lt;) {
        const Bt = wt(tt.buffer, rt);
        if (Bt) {
          const St = wt(tt.buffer, rt),
            Nt = pt(tt, rt, St, Ot(tt, rt));
          void 0 === Nt ? kt.d.Warn(`Unknown header attribute type ${St}'.`) : gt[Bt] = Nt
        } else Lt = !1
      }
      if (0 != (-5 & St)) throw new Error("Unsupported file format");
      return {
        version: Bt,
        spec: Nt,
        ...gt
      }
    }
    const ut = 32768,
      Jt = 65535;

    function At(tt, rt, Bt, kt, St) {
      for (; Bt < tt;) rt = rt << 8 | ct(kt, St), Bt += 8;
      return {
        l: rt >> (Bt -= tt) & (1 << tt) - 1,
        c: rt,
        lc: Bt
      }
    }

    function qt(tt, rt, Bt, kt) {
      return {
        c: tt = tt << 8 | ct(Bt, kt),
        lc: rt += 8
      }
    }

    function zt(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
      if (tt == rt) {
        if (kt < 8) {
          const tt = qt(Bt, kt, St, Nt);
          Bt = tt.c, kt = tt.lc
        }
        let tt = Bt >> (kt -= 8);
        if (tt = new Uint8Array([tt])[0], Lt.value + tt > Yt) return null;
        const rt = gt[Lt.value - 1];
        for (; tt-- > 0;) gt[Lt.value++] = rt
      } else {
        if (!(Lt.value < Yt)) return null;
        gt[Lt.value++] = tt
      }
      return {
        c: Bt,
        lc: kt
      }
    }
    const lt = new Array(59);

    function ot(tt, rt, Bt, kt, St, Nt) {
      const gt = rt;
      let Lt = 0,
        Yt = 0;
      for (; kt <= St; kt++) {
        if (gt.value - rt.value > Bt) return;
        let Dt = At(6, Lt, Yt, tt, gt);
        const dt = Dt.l;
        if (Lt = Dt.c, Yt = Dt.lc, Nt[kt] = dt, dt == Kt) {
          if (gt.value - rt.value > Bt) throw new Error("Error in HufUnpackEncTable");
          Dt = At(8, Lt, Yt, tt, gt);
          let dt = Dt.l + Zt;
          if (Lt = Dt.c, Yt = Dt.lc, kt + dt > St + 1) throw new Error("Error in HufUnpackEncTable");
          for (; dt--;) Nt[kt++] = 0;
          kt--
        } else if (dt >= ft) {
          let tt = dt - ft + 2;
          if (kt + tt > St + 1) throw new Error("Error in HufUnpackEncTable");
          for (; tt--;) Nt[kt++] = 0;
          kt--
        }
      }! function(tt) {
        for (let Bt = 0; Bt <= 58; ++Bt) lt[Bt] = 0;
        for (let Bt = 0; Bt < Mt; ++Bt) lt[tt[Bt]] += 1;
        let rt = 0;
        for (let Bt = 58; Bt > 0; --Bt) {
          const tt = rt + lt[Bt] >> 1;
          lt[Bt] = rt, rt = tt
        }
        for (let Bt = 0; Bt < Mt; ++Bt) {
          const rt = tt[Bt];
          rt > 0 && (tt[Bt] = rt | lt[rt]++ << 6)
        }
      }(Nt)
    }

    function et(tt) {
      return 63 & tt
    }

    function Ht(tt) {
      return tt >> 6
    }

    function vt(tt, rt, Bt, kt, St, Nt) {
      const gt = Bt.value,
        Lt = Ot(rt, Bt),
        Yt = Ot(rt, Bt);
      Bt.value += 4;
      const Dt = Ot(rt, Bt);
      if (Bt.value += 4, Lt < 0 || Lt >= Mt || Yt < 0 || Yt >= Mt) throw new Error("Wrong HUF_ENCSIZE");
      const dt = new Array(Mt),
        xt = new Array(it);
      ! function(tt) {
        for (let rt = 0; rt < it; rt++) tt[rt] = {}, tt[rt].len = 0, tt[rt].lit = 0, tt[rt].p = null
      }(xt);
      if (ot(tt, Bt, kt - (Bt.value - gt), Lt, Yt, dt), Dt > 8 * (kt - (Bt.value - gt))) throw new Error("Wrong hufUncompress");
      ! function(tt, rt, Bt, kt) {
        for (; rt <= Bt; rt++) {
          const Bt = Ht(tt[rt]),
            St = et(tt[rt]);
          if (Bt >> St) throw new Error("Invalid table entry");
          if (St > Ut) {
            const tt = kt[Bt >> St - Ut];
            if (tt.len) throw new Error("Invalid table entry");
            if (tt.lit++, tt.p) {
              const rt = tt.p;
              tt.p = new Array(tt.lit);
              for (let Bt = 0; Bt < tt.lit - 1; ++Bt) tt.p[Bt] = rt[Bt]
            } else tt.p = new Array(1);
            tt.p[tt.lit - 1] = rt
          } else if (St) {
            let tt = 0;
            for (let Nt = 1 << Ut - St; Nt > 0; Nt--) {
              const Nt = kt[(Bt << Ut - St) + tt];
              if (Nt.len || Nt.p) throw new Error("Invalid table entry");
              Nt.len = St, Nt.lit = rt, tt++
            }
          }
        }
      }(dt, Lt, Yt, xt),
      function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        let Dt = 0,
          dt = 0;
        const xt = gt,
          nt = Math.trunc(kt.value + (St + 7) / 8);
        for (; kt.value < nt;) {
          let St = qt(Dt, dt, Bt, kt);
          for (Dt = St.c, dt = St.lc; dt >= Ut;) {
            const gt = rt[Dt >> dt - Ut & Wt];
            if (gt.len) {
              dt -= gt.len;
              const tt = zt(gt.lit, Nt, Dt, dt, Bt, kt, Lt, Yt, xt);
              tt && (Dt = tt.c, dt = tt.lc)
            } else {
              if (!gt.p) throw new Error("hufDecode issues");
              let rt;
              for (rt = 0; rt < gt.lit; rt++) {
                const Ut = et(tt[gt.p[rt]]);
                for (; dt < Ut && kt.value < nt;) St = qt(Dt, dt, Bt, kt), Dt = St.c, dt = St.lc;
                if (dt >= Ut && Ht(tt[gt.p[rt]]) == (Dt >> dt - Ut & (1 << Ut) - 1)) {
                  dt -= Ut;
                  const tt = zt(gt.p[rt], Nt, Dt, dt, Bt, kt, Lt, Yt, xt);
                  tt && (Dt = tt.c, dt = tt.lc);
                  break
                }
              }
              if (rt == gt.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Mt = 8 - St & 7;
        for (Dt >>= Mt, dt -= Mt; dt > 0;) {
          const tt = rt[Dt << Ut - dt & Wt];
          if (!tt.len) throw new Error("HufDecode issues");
          {
            dt -= tt.len;
            const rt = zt(tt.lit, Nt, Dt, dt, Bt, kt, Lt, Yt, xt);
            rt && (Dt = rt.c, dt = rt.lc)
          }
        }
      }(dt, xt, tt, Bt, Dt, Yt, Nt, St, {
        value: 0
      })
    }

    function It(tt) {
      return 65535 & tt
    }

    function Gt(tt) {
      const rt = It(tt);
      return rt > 32767 ? rt - 65536 : rt
    }

    function Rt(tt, rt) {
      const Bt = Gt(tt),
        kt = Gt(rt),
        St = Bt + (1 & kt) + (kt >> 1);
      return {
        a: St,
        b: St - kt
      }
    }

    function Et(tt, rt) {
      const Bt = It(tt),
        kt = It(rt),
        St = Bt - (kt >> 1) & Jt;
      return {
        a: kt + St - ut & Jt,
        b: St
      }
    }

    function tr(tt, rt, Bt, kt, St, Nt, gt) {
      const Lt = gt < 16384,
        Yt = Bt > St ? St : Bt;
      let Dt, dt, xt = 1;
      for (; xt <= Yt;) xt <<= 1;
      for (xt >>= 1, Dt = xt, xt >>= 1; xt >= 1;) {
        dt = 0;
        const gt = dt + Nt * (St - Dt),
          Yt = Nt * xt,
          nt = Nt * Dt,
          Ut = kt * xt,
          Mt = kt * Dt;
        let it, Wt, ft, Kt;
        for (; dt <= gt; dt += nt) {
          let St = dt;
          const Nt = dt + kt * (Bt - Dt);
          for (; St <= Nt; St += Mt) {
            const Bt = St + Ut,
              kt = St + Yt,
              Nt = kt + Ut;
            if (Lt) {
              let gt = Rt(tt[St + rt], tt[kt + rt]);
              it = gt.a, ft = gt.b, gt = Rt(tt[Bt + rt], tt[Nt + rt]), Wt = gt.a, Kt = gt.b, gt = Rt(it, Wt), tt[St + rt] = gt.a, tt[Bt + rt] = gt.b, gt = Rt(ft, Kt), tt[kt + rt] = gt.a, tt[Nt + rt] = gt.b
            } else {
              let gt = Et(tt[St + rt], tt[kt + rt]);
              it = gt.a, ft = gt.b, gt = Et(tt[Bt + rt], tt[Nt + rt]), Wt = gt.a, Kt = gt.b, gt = Et(it, Wt), tt[St + rt] = gt.a, tt[Bt + rt] = gt.b, gt = Et(ft, Kt), tt[kt + rt] = gt.a, tt[Nt + rt] = gt.b
            }
          }
          if (Bt & xt) {
            const Bt = St + Yt;
            let kt;
            kt = Lt ? Rt(tt[St + rt], tt[Bt + rt]) : Et(tt[St + rt], tt[Bt + rt]), it = kt.a, tt[Bt + rt] = kt.b, tt[St + rt] = it
          }
        }
        if (St & xt) {
          let St = dt;
          const Nt = dt + kt * (Bt - Dt);
          for (; St <= Nt; St += Mt) {
            const Bt = St + Ut;
            let kt;
            kt = Lt ? Rt(tt[St + rt], tt[Bt + rt]) : Et(tt[St + rt], tt[Bt + rt]), it = kt.a, tt[Bt + rt] = kt.b, tt[St + rt] = it
          }
        }
        Dt = xt, xt >>= 1
      }
      return dt
    }

    function rr(tt) {
      return new DataView(tt.array.buffer, tt.offset.value, tt.size)
    }

    function Br(tt) {
      const rt = tt.viewer.buffer.slice(tt.offset.value, tt.offset.value + tt.size),
        Bt = new Uint8Array(function(tt) {
          let rt = tt.byteLength;
          const Bt = [];
          let kt = 0;
          const St = new DataView(tt);
          for (; rt > 0;) {
            const tt = St.getInt8(kt++);
            if (tt < 0) {
              const Nt = -tt;
              rt -= Nt + 1;
              for (let tt = 0; tt < Nt; tt++) Bt.push(St.getUint8(kt++))
            } else {
              const Nt = tt;
              rt -= 2;
              const gt = St.getUint8(kt++);
              for (let tt = 0; tt < Nt + 1; tt++) Bt.push(gt)
            }
          }
          return Bt
        }(rt)),
        kt = new Uint8Array(Bt.length);
      return st(Bt), Ct(Bt, kt), new DataView(kt.buffer)
    }

    function kr(tt) {
      const rt = tt.array.slice(tt.offset.value, tt.offset.value + tt.size),
        Bt = fflate.unzlibSync(rt),
        kt = new Uint8Array(Bt.length);
      return st(Bt), Ct(Bt, kt), new DataView(kt.buffer)
    }

    function Sr(tt) {
      const rt = tt.array.slice(tt.offset.value, tt.offset.value + tt.size),
        Bt = fflate.unzlibSync(rt),
        kt = tt.lines * tt.channels * tt.width,
        St = 1 == tt.type ? new Uint16Array(kt) : new Uint32Array(kt);
      let Nt = 0,
        gt = 0;
      const Lt = new Array(4);
      for (let Yt = 0; Yt < tt.lines; Yt++)
        for (let rt = 0; rt < tt.channels; rt++) {
          let rt = 0;
          switch (tt.type) {
            case 1:
              Lt[0] = Nt, Lt[1] = Lt[0] + tt.width, Nt = Lt[1] + tt.width;
              for (let kt = 0; kt < tt.width; ++kt) {
                rt += Bt[Lt[0]++] << 8 | Bt[Lt[1]++], St[gt] = rt, gt++
              }
              break;
            case 2:
              Lt[0] = Nt, Lt[1] = Lt[0] + tt.width, Lt[2] = Lt[1] + tt.width, Nt = Lt[2] + tt.width;
              for (let kt = 0; kt < tt.width; ++kt) {
                rt += Bt[Lt[0]++] << 24 | Bt[Lt[1]++] << 16 | Bt[Lt[2]++] << 8, St[gt] = rt, gt++
              }
          }
        }
      return new DataView(St.buffer)
    }

    function Nr(tt) {
      const rt = tt.viewer,
        Bt = {
          value: tt.offset.value
        },
        kt = new Uint16Array(tt.width * tt.scanlineBlockSize * (tt.channels * tt.type)),
        St = new Uint8Array(nt);
      let Nt = 0;
      const gt = new Array(tt.channels);
      for (let Dt = 0; Dt < tt.channels; Dt++) gt[Dt] = {}, gt[Dt].start = Nt, gt[Dt].end = gt[Dt].start, gt[Dt].nx = tt.width, gt[Dt].ny = tt.lines, gt[Dt].size = tt.type, Nt += gt[Dt].nx * gt[Dt].ny * gt[Dt].size;
      const Lt = Pt(rt, Bt),
        Yt = Pt(rt, Bt);
      if (Yt >= nt) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Lt <= Yt)
        for (let Dt = 0; Dt < Yt - Lt + 1; Dt++) St[Dt + Lt] = jt(rt, Bt);
      const dt = new Uint16Array(xt),
        Ut = function(tt, rt) {
          let Bt = 0;
          for (let St = 0; St < xt; ++St)(0 == St || tt[St >> 3] & 1 << (7 & St)) && (rt[Bt++] = St);
          const kt = Bt - 1;
          for (; Bt < xt;) rt[Bt++] = 0;
          return kt
        }(St, dt),
        Mt = Ot(rt, Bt);
      vt(tt.array, rt, Bt, Mt, kt, Nt);
      for (let Dt = 0; Dt < tt.channels; ++Dt) {
        const tt = gt[Dt];
        for (let rt = 0; rt < gt[Dt].size; ++rt) tr(kt, tt.start + rt, tt.nx, tt.size, tt.ny, tt.nx * tt.size, Ut)
      }! function(tt, rt, Bt) {
        for (let kt = 0; kt < Bt; ++kt) rt[kt] = tt[rt[kt]]
      }(dt, kt, Nt);
      let it = 0;
      const Wt = new Uint8Array(kt.buffer.byteLength);
      for (let xt = 0; xt < tt.lines; xt++)
        for (let rt = 0; rt < tt.channels; rt++) {
          const tt = gt[rt],
            Bt = tt.nx * tt.size,
            St = new Uint8Array(kt.buffer, tt.end * Dt, Bt * Dt);
          Wt.set(St, it), it += Bt * Dt, tt.end += Bt
        }
      return new DataView(Wt.buffer)
    }
    var gr, Lr = Bt(43616);
    ! function(tt) {
      tt[tt.Float = 0] = "Float", tt[tt.HalfFloat = 1] = "HalfFloat"
    }(gr || (gr = {}));
    class Yr {}
    async function Dr(tt, rt, Bt, kt) {
      const St = {
        size: 0,
        viewer: rt,
        array: new Uint8Array(rt.buffer),
        offset: Bt,
        width: tt.dataWindow.xMax - tt.dataWindow.xMin + 1,
        height: tt.dataWindow.yMax - tt.dataWindow.yMin + 1,
        channels: tt.channels.length,
        channelLineOffsets: {},
        scanOrder: () => 0,
        bytesPerLine: 0,
        outLineWidth: 0,
        lines: 0,
        scanlineBlockSize: 0,
        inputSize: null,
        type: 0,
        uncompress: null,
        getter: () => 0,
        format: 5,
        outputChannels: 0,
        decodeChannels: {},
        blockCount: null,
        byteArray: null,
        linearSpace: !1,
        textureType: 0
      };
      switch (tt.compression) {
        case Xt.NO_COMPRESSION:
          St.lines = 1, St.uncompress = rr;
          break;
        case Xt.RLE_COMPRESSION:
          St.lines = 1, St.uncompress = Br;
          break;
        case Xt.ZIPS_COMPRESSION:
          St.lines = 1, St.uncompress = kr, await Lr.f.LoadScriptAsync(Yr.FFLATEUrl);
          break;
        case Xt.ZIP_COMPRESSION:
          St.lines = 16, St.uncompress = kr, await Lr.f.LoadScriptAsync(Yr.FFLATEUrl);
          break;
        case Xt.PIZ_COMPRESSION:
          St.lines = 32, St.uncompress = Nr;
          break;
        case Xt.PXR24_COMPRESSION:
          St.lines = 16, St.uncompress = Sr, await Lr.f.LoadScriptAsync(Yr.FFLATEUrl);
          break;
        default:
          throw new Error(Xt[tt.compression] + " is unsupported")
      }
      St.scanlineBlockSize = St.lines;
      const Nt = {};
      for (const Lt of tt.channels) switch (Lt.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Nt[Lt.name] = !0, St.type = Lt.pixelType
      }
      let gt = !1;
      if (Nt.R && Nt.G && Nt.B && Nt.A) St.outputChannels = 4, St.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Nt.R && Nt.G && Nt.B) gt = !0, St.outputChannels = 4, St.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Nt.R && Nt.G) St.outputChannels = 2, St.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Nt.R) St.outputChannels = 1, St.decodeChannels = {
        R: 0
      };
      else {
        if (!Nt.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        St.outputChannels = 1, St.decodeChannels = {
          Y: 0
        }
      }
      if (1 === St.type) switch (kt) {
        case gr.Float:
          St.getter = yt, St.inputSize = Dt;
          break;
        case gr.HalfFloat:
          St.getter = Pt, St.inputSize = Dt
      } else {
        if (2 !== St.type) throw new Error("Unsupported pixelType " + St.type + " for " + tt.compression);
        switch (kt) {
          case gr.Float:
            St.getter = mt, St.inputSize = Lt;
            break;
          case gr.HalfFloat:
            St.getter = Ft, St.inputSize = Lt
        }
      }
      St.blockCount = St.height / St.scanlineBlockSize;
      for (let Lt = 0; Lt < St.blockCount; Lt++) bt(rt, Bt);
      const Yt = St.width * St.height * St.outputChannels;
      switch (kt) {
        case gr.Float:
          St.byteArray = new Float32Array(Yt), St.textureType = 1, gt && St.byteArray.fill(1, 0, Yt);
          break;
        case gr.HalfFloat:
          St.byteArray = new Uint16Array(Yt), St.textureType = 2, gt && St.byteArray.fill(15360, 0, Yt);
          break;
        default:
          throw new Error("Unsupported type: " + kt)
      }
      let dt = 0;
      for (const Lt of tt.channels) void 0 !== St.decodeChannels[Lt.name] && (St.channelLineOffsets[Lt.name] = dt * St.width), dt += 2 * Lt.pixelType;
      return St.bytesPerLine = St.width * dt, St.outLineWidth = St.width * St.outputChannels, "INCREASING_Y" === tt.lineOrder ? St.scanOrder = tt => tt : St.scanOrder = tt => St.height - 1 - tt, 4 == St.outputChannels ? (St.format = 5, St.linearSpace = !0) : (St.format = 6, St.linearSpace = !1), St
    }

    function dr(tt, rt, Bt, kt) {
      const St = {
        value: 0
      };
      for (let Nt = 0; Nt < tt.height / tt.scanlineBlockSize; Nt++) {
        const gt = ht(Bt, kt) - rt.dataWindow.yMin;
        tt.size = Ot(Bt, kt), tt.lines = gt + tt.scanlineBlockSize > tt.height ? tt.height - gt : tt.scanlineBlockSize;
        const Lt = tt.size < tt.lines * tt.bytesPerLine && tt.uncompress ? tt.uncompress(tt) : rr(tt);
        kt.value += tt.size;
        for (let Bt = 0; Bt < tt.scanlineBlockSize; Bt++) {
          const kt = Nt * tt.scanlineBlockSize,
            gt = Bt + tt.scanOrder(kt);
          if (gt >= tt.height) continue;
          const Yt = Bt * tt.bytesPerLine,
            Dt = (tt.height - 1 - gt) * tt.outLineWidth;
          for (let Bt = 0; Bt < tt.channels; Bt++) {
            const kt = rt.channels[Bt].name,
              Nt = tt.channelLineOffsets[kt],
              gt = tt.decodeChannels[kt];
            if (void 0 !== gt) {
              St.value = Yt + Nt;
              for (let rt = 0; rt < tt.width; rt++) {
                const Bt = Dt + rt * tt.outputChannels + gt;
                tt.byteArray && (tt.byteArray[Bt] = tt.getter(Lt, St))
              }
            }
          }
        }
      }
    }
    Yr.DefaultOutputType = gr.HalfFloat, Yr.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class xr {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(tt, rt, Bt, kt, St) {
        throw ".exr not supported in Cube."
      }
      loadData(tt, rt, Bt) {
        const St = new DataView(tt.buffer),
          Nt = {
            value: 0
          },
          gt = Tt(St, Nt);
        Dr(gt, St, Nt, Yr.DefaultOutputType).then((tt => {
          dr(tt, gt, St, Nt);
          const kt = gt.dataWindow.xMax - gt.dataWindow.xMin + 1,
            Lt = gt.dataWindow.yMax - gt.dataWindow.yMin + 1;
          Bt(kt, Lt, rt.generateMipMaps, !1, (() => {
            const Bt = rt.eW();
            rt.format = gt.format, rt.type = tt.textureType, rt.invertY = !1, rt._gammaSpace = !gt.linearSpace, tt.byteArray && Bt._uploadDataToTextureDirectly(rt, tt.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((tt => {
          kt.d.Error("Failed to load EXR texture: ", tt)
        }))
      }
    }
    async function nr(tt) {
      const rt = new DataView(tt),
        Bt = {
          value: 0
        },
        St = Tt(rt, Bt);
      try {
        const tt = await Dr(St, rt, Bt, gr.Float);
        return dr(tt, St, rt, Bt), tt.byteArray ? {
          width: St.dataWindow.xMax - St.dataWindow.xMin + 1,
          height: St.dataWindow.yMax - St.dataWindow.yMin + 1,
          data: new Float32Array(tt.byteArray)
        } : (kt.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Nt) {
        kt.d.Error("Failed to load EXR data: ", Nt)
      }
      return {
        width: 0,
        height: 0,
        data: null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);