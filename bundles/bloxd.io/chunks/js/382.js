export const id = 382;
export const ids = [382];
export const modules = {
  55624: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      ReadExrDataAsync: () => bd,
      _ExrTextureLoader: () => Hd
    });
    var sw = xw(43799),
      Kw = xw(43944),
      ow = xw(44035);
    const vw = 4,
      Ow = 4,
      Ww = 1,
      Sw = 2,
      Cw = 8,
      Hw = 65536,
      bw = Hw >> 3,
      mw = 14,
      Dw = 65537,
      Yw = 1 << mw,
      tw = Yw - 1,
      Mw = 59,
      nw = 63,
      Vw = 2 + nw - Mw;
    var Iw, Nw;

    function Pw(ww, dw) {
      const xw = new Uint8Array(ww);
      let sw = 0;
      for (; 0 != xw[dw.value + sw];) sw += 1;
      const Kw = (new TextDecoder).decode(xw.slice(dw.value, dw.value + sw));
      return dw.value = dw.value + sw + 1, Kw
    }

    function yw(ww, dw) {
      const xw = ww.getInt32(dw.value, !0);
      return dw.value += vw, xw
    }

    function Ew(ww, dw) {
      const xw = ww.getUint32(dw.value, !0);
      return dw.value += vw, xw
    }

    function fw(ww, dw) {
      const xw = ww.getUint8(dw.value);
      return dw.value += Ww, xw
    }

    function Jw(ww, dw) {
      const xw = ww.getUint16(dw.value, !0);
      return dw.value += Sw, xw
    }

    function pw(ww, dw) {
      const xw = ww[dw.value];
      return dw.value += Ww, xw
    }

    function Tw(ww, dw) {
      let xw;
      return xw = "getBigInt64" in DataView.prototype ? Number(ww.getBigInt64(dw.value, !0)) : ww.getUint32(dw.value + 4, !0) + Number(ww.getUint32(dw.value, !0) << 32), dw.value += Cw, xw
    }

    function Uw(ww, dw) {
      const xw = ww.getFloat32(dw.value, !0);
      return dw.value += Ow, xw
    }

    function iw(ww, dw) {
      return (0, ow.d)(Jw(ww, dw))
    }

    function aw(ww, dw) {
      return (0, ow.h)((0, Kw.e)(Uw(ww, dw), -ow.f, ow.f))
    }

    function Aw(ww, dw, xw, sw) {
      switch (xw) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ww, dw, xw) {
            const sw = (new TextDecoder).decode(new Uint8Array(ww).slice(dw.value, dw.value + xw));
            return dw.value = dw.value + xw, sw
          }(ww.buffer, dw, sw);
        case "chlist":
          return function(ww, dw, xw) {
            const sw = dw.value,
              Kw = [];
            for (; dw.value < sw + xw - 1;) {
              const xw = Pw(ww.buffer, dw),
                sw = yw(ww, dw),
                ow = fw(ww, dw);
              dw.value += 3;
              const vw = yw(ww, dw),
                Ow = yw(ww, dw);
              Kw.push({
                name: xw,
                pixelType: sw,
                pLinear: ow,
                xSampling: vw,
                ySampling: Ow
              })
            }
            return dw.value += 1, Kw
          }(ww, dw, sw);
        case "chromaticities":
          return function(ww, dw) {
            return {
              redX: Uw(ww, dw),
              redY: Uw(ww, dw),
              greenX: Uw(ww, dw),
              greenY: Uw(ww, dw),
              blueX: Uw(ww, dw),
              blueY: Uw(ww, dw),
              whiteX: Uw(ww, dw),
              whiteY: Uw(ww, dw)
            }
          }(ww, dw);
        case "compression":
          return function(ww, dw) {
            return fw(ww, dw)
          }(ww, dw);
        case "box2i":
          return function(ww, dw) {
            return {
              xMin: yw(ww, dw),
              yMin: yw(ww, dw),
              xMax: yw(ww, dw),
              yMax: yw(ww, dw)
            }
          }(ww, dw);
        case "lineOrder":
          return function(ww, dw) {
            const xw = fw(ww, dw);
            return Nw[xw]
          }(ww, dw);
        case "float":
          return Uw(ww, dw);
        case "v2f":
          return function(ww, dw) {
            return [Uw(ww, dw), Uw(ww, dw)]
          }(ww, dw);
        case "v3f":
          return function(ww, dw) {
            return [Uw(ww, dw), Uw(ww, dw), Uw(ww, dw)]
          }(ww, dw);
        case "int":
          return yw(ww, dw);
        case "rational":
          return function(ww, dw) {
            return [yw(ww, dw), Ew(ww, dw)]
          }(ww, dw);
        case "timecode":
          return function(ww, dw) {
            return [Ew(ww, dw), Ew(ww, dw)]
          }(ww, dw);
        case "preview":
          return dw.value += sw, "skipped";
        default:
          return void(dw.value += sw)
      }
    }

    function jw(ww) {
      for (let dw = 1; dw < ww.length; dw++) {
        const xw = ww[dw - 1] + ww[dw] - 128;
        ww[dw] = xw
      }
    }

    function hw(ww, dw) {
      let xw = 0,
        sw = Math.floor((ww.length + 1) / 2),
        Kw = 0;
      const ow = ww.length - 1;
      for (; !(Kw > ow) && (dw[Kw++] = ww[xw++], !(Kw > ow));) dw[Kw++] = ww[sw++]
    }! function(ww) {
      ww[ww.NO_COMPRESSION = 0] = "NO_COMPRESSION", ww[ww.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ww[ww.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ww[ww.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ww[ww.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ww[ww.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Iw || (Iw = {})),
    function(ww) {
      ww[ww.INCREASING_Y = 0] = "INCREASING_Y", ww[ww.DECREASING_Y = 1] = "DECREASING_Y"
    }(Nw || (Nw = {}));
    const qw = 20000630;

    function uw(ww, dw) {
      if (ww.getUint32(0, !0) != qw) throw new Error("Incorrect OpenEXR format");
      const xw = ww.getUint8(4),
        Kw = ww.getUint8(5),
        ow = {
          singleTile: !!(2 & Kw),
          longName: !!(4 & Kw),
          deepFormat: !!(8 & Kw),
          multiPart: !!(16 & Kw)
        };
      dw.value = 8;
      const vw = {};
      let Ow = !0;
      for (; Ow;) {
        const xw = Pw(ww.buffer, dw);
        if (xw) {
          const Kw = Pw(ww.buffer, dw),
            ow = Aw(ww, dw, Kw, Ew(ww, dw));
          void 0 === ow ? sw.d.Warn(`Unknown header attribute type ${Kw}'.`) : vw[xw] = ow
        } else Ow = !1
      }
      if (0 != (-5 & Kw)) throw new Error("Unsupported file format");
      return {
        version: xw,
        spec: ow,
        ...vw
      }
    }
    const rw = 32768,
      lw = 65535;

    function kw(ww, dw, xw, sw, Kw) {
      for (; xw < ww;) dw = dw << 8 | pw(sw, Kw), xw += 8;
      return {
        l: dw >> (xw -= ww) & (1 << ww) - 1,
        c: dw,
        lc: xw
      }
    }

    function Qw(ww, dw, xw, sw) {
      return {
        c: ww = ww << 8 | pw(xw, sw),
        lc: dw += 8
      }
    }

    function Rw(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
      if (ww == dw) {
        if (sw < 8) {
          const ww = Qw(xw, sw, Kw, ow);
          xw = ww.c, sw = ww.lc
        }
        let ww = xw >> (sw -= 8);
        if (ww = new Uint8Array([ww])[0], Ow.value + ww > Ww) return null;
        const dw = vw[Ow.value - 1];
        for (; ww-- > 0;) vw[Ow.value++] = dw
      } else {
        if (!(Ow.value < Ww)) return null;
        vw[Ow.value++] = ww
      }
      return {
        c: xw,
        lc: sw
      }
    }
    const zw = new Array(59);

    function ew(ww, dw, xw, sw, Kw, ow) {
      const vw = dw;
      let Ow = 0,
        Ww = 0;
      for (; sw <= Kw; sw++) {
        if (vw.value - dw.value > xw) return;
        let Sw = kw(6, Ow, Ww, ww, vw);
        const Cw = Sw.l;
        if (Ow = Sw.c, Ww = Sw.lc, ow[sw] = Cw, Cw == nw) {
          if (vw.value - dw.value > xw) throw new Error("Error in HufUnpackEncTable");
          Sw = kw(8, Ow, Ww, ww, vw);
          let Cw = Sw.l + Vw;
          if (Ow = Sw.c, Ww = Sw.lc, sw + Cw > Kw + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Cw--;) ow[sw++] = 0;
          sw--
        } else if (Cw >= Mw) {
          let ww = Cw - Mw + 2;
          if (sw + ww > Kw + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ww--;) ow[sw++] = 0;
          sw--
        }
      }! function(ww) {
        for (let xw = 0; xw <= 58; ++xw) zw[xw] = 0;
        for (let xw = 0; xw < Dw; ++xw) zw[ww[xw]] += 1;
        let dw = 0;
        for (let xw = 58; xw > 0; --xw) {
          const ww = dw + zw[xw] >> 1;
          zw[xw] = dw, dw = ww
        }
        for (let xw = 0; xw < Dw; ++xw) {
          const dw = ww[xw];
          dw > 0 && (ww[xw] = dw | zw[dw]++ << 6)
        }
      }(ow)
    }

    function Gw(ww) {
      return 63 & ww
    }

    function Fw(ww) {
      return ww >> 6
    }

    function Zw(ww, dw, xw, sw, Kw, ow) {
      const vw = xw.value,
        Ow = Ew(dw, xw),
        Ww = Ew(dw, xw);
      xw.value += 4;
      const Sw = Ew(dw, xw);
      if (xw.value += 4, Ow < 0 || Ow >= Dw || Ww < 0 || Ww >= Dw) throw new Error("Wrong HUF_ENCSIZE");
      const Cw = new Array(Dw),
        Hw = new Array(Yw);
      ! function(ww) {
        for (let dw = 0; dw < Yw; dw++) ww[dw] = {}, ww[dw].len = 0, ww[dw].lit = 0, ww[dw].p = null
      }(Hw);
      if (ew(ww, xw, sw - (xw.value - vw), Ow, Ww, Cw), Sw > 8 * (sw - (xw.value - vw))) throw new Error("Wrong hufUncompress");
      ! function(ww, dw, xw, sw) {
        for (; dw <= xw; dw++) {
          const xw = Fw(ww[dw]),
            Kw = Gw(ww[dw]);
          if (xw >> Kw) throw new Error("Invalid table entry");
          if (Kw > mw) {
            const ww = sw[xw >> Kw - mw];
            if (ww.len) throw new Error("Invalid table entry");
            if (ww.lit++, ww.p) {
              const dw = ww.p;
              ww.p = new Array(ww.lit);
              for (let xw = 0; xw < ww.lit - 1; ++xw) ww.p[xw] = dw[xw]
            } else ww.p = new Array(1);
            ww.p[ww.lit - 1] = dw
          } else if (Kw) {
            let ww = 0;
            for (let ow = 1 << mw - Kw; ow > 0; ow--) {
              const ow = sw[(xw << mw - Kw) + ww];
              if (ow.len || ow.p) throw new Error("Invalid table entry");
              ow.len = Kw, ow.lit = dw, ww++
            }
          }
        }
      }(Cw, Ow, Ww, Hw),
      function(ww, dw, xw, sw, Kw, ow, vw, Ow, Ww) {
        let Sw = 0,
          Cw = 0;
        const Hw = vw,
          bw = Math.trunc(sw.value + (Kw + 7) / 8);
        for (; sw.value < bw;) {
          let Kw = Qw(Sw, Cw, xw, sw);
          for (Sw = Kw.c, Cw = Kw.lc; Cw >= mw;) {
            const vw = dw[Sw >> Cw - mw & tw];
            if (vw.len) {
              Cw -= vw.len;
              const ww = Rw(vw.lit, ow, Sw, Cw, xw, sw, Ow, Ww, Hw);
              ww && (Sw = ww.c, Cw = ww.lc)
            } else {
              if (!vw.p) throw new Error("hufDecode issues");
              let dw;
              for (dw = 0; dw < vw.lit; dw++) {
                const mw = Gw(ww[vw.p[dw]]);
                for (; Cw < mw && sw.value < bw;) Kw = Qw(Sw, Cw, xw, sw), Sw = Kw.c, Cw = Kw.lc;
                if (Cw >= mw && Fw(ww[vw.p[dw]]) == (Sw >> Cw - mw & (1 << mw) - 1)) {
                  Cw -= mw;
                  const ww = Rw(vw.p[dw], ow, Sw, Cw, xw, sw, Ow, Ww, Hw);
                  ww && (Sw = ww.c, Cw = ww.lc);
                  break
                }
              }
              if (dw == vw.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Dw = 8 - Kw & 7;
        for (Sw >>= Dw, Cw -= Dw; Cw > 0;) {
          const ww = dw[Sw << mw - Cw & tw];
          if (!ww.len) throw new Error("HufDecode issues");
          {
            Cw -= ww.len;
            const dw = Rw(ww.lit, ow, Sw, Cw, xw, sw, Ow, Ww, Hw);
            dw && (Sw = dw.c, Cw = dw.lc)
          }
        }
      }(Cw, Hw, ww, xw, Sw, Ww, ow, Kw, {
        value: 0
      })
    }

    function Xw(ww) {
      return 65535 & ww
    }

    function Bw(ww) {
      const dw = Xw(ww);
      return dw > 32767 ? dw - 65536 : dw
    }

    function Lw(ww, dw) {
      const xw = Bw(ww),
        sw = Bw(dw),
        Kw = xw + (1 & sw) + (sw >> 1);
      return {
        a: Kw,
        b: Kw - sw
      }
    }

    function gw(ww, dw) {
      const xw = Xw(ww),
        sw = Xw(dw),
        Kw = xw - (sw >> 1) & lw;
      return {
        a: sw + Kw - rw & lw,
        b: Kw
      }
    }

    function wd(ww, dw, xw, sw, Kw, ow, vw) {
      const Ow = vw < 16384,
        Ww = xw > Kw ? Kw : xw;
      let Sw, Cw, Hw = 1;
      for (; Hw <= Ww;) Hw <<= 1;
      for (Hw >>= 1, Sw = Hw, Hw >>= 1; Hw >= 1;) {
        Cw = 0;
        const vw = Cw + ow * (Kw - Sw),
          Ww = ow * Hw,
          bw = ow * Sw,
          mw = sw * Hw,
          Dw = sw * Sw;
        let Yw, tw, Mw, nw;
        for (; Cw <= vw; Cw += bw) {
          let Kw = Cw;
          const ow = Cw + sw * (xw - Sw);
          for (; Kw <= ow; Kw += Dw) {
            const xw = Kw + mw,
              sw = Kw + Ww,
              ow = sw + mw;
            if (Ow) {
              let vw = Lw(ww[Kw + dw], ww[sw + dw]);
              Yw = vw.a, Mw = vw.b, vw = Lw(ww[xw + dw], ww[ow + dw]), tw = vw.a, nw = vw.b, vw = Lw(Yw, tw), ww[Kw + dw] = vw.a, ww[xw + dw] = vw.b, vw = Lw(Mw, nw), ww[sw + dw] = vw.a, ww[ow + dw] = vw.b
            } else {
              let vw = gw(ww[Kw + dw], ww[sw + dw]);
              Yw = vw.a, Mw = vw.b, vw = gw(ww[xw + dw], ww[ow + dw]), tw = vw.a, nw = vw.b, vw = gw(Yw, tw), ww[Kw + dw] = vw.a, ww[xw + dw] = vw.b, vw = gw(Mw, nw), ww[sw + dw] = vw.a, ww[ow + dw] = vw.b
            }
          }
          if (xw & Hw) {
            const xw = Kw + Ww;
            let sw;
            sw = Ow ? Lw(ww[Kw + dw], ww[xw + dw]) : gw(ww[Kw + dw], ww[xw + dw]), Yw = sw.a, ww[xw + dw] = sw.b, ww[Kw + dw] = Yw
          }
        }
        if (Kw & Hw) {
          let Kw = Cw;
          const ow = Cw + sw * (xw - Sw);
          for (; Kw <= ow; Kw += Dw) {
            const xw = Kw + mw;
            let sw;
            sw = Ow ? Lw(ww[Kw + dw], ww[xw + dw]) : gw(ww[Kw + dw], ww[xw + dw]), Yw = sw.a, ww[xw + dw] = sw.b, ww[Kw + dw] = Yw
          }
        }
        Sw = Hw, Hw >>= 1
      }
      return Cw
    }

    function dd(ww) {
      return new DataView(ww.array.buffer, ww.offset.value, ww.size)
    }

    function xd(ww) {
      const dw = ww.viewer.buffer.slice(ww.offset.value, ww.offset.value + ww.size),
        xw = new Uint8Array(function(ww) {
          let dw = ww.byteLength;
          const xw = [];
          let sw = 0;
          const Kw = new DataView(ww);
          for (; dw > 0;) {
            const ww = Kw.getInt8(sw++);
            if (ww < 0) {
              const ow = -ww;
              dw -= ow + 1;
              for (let ww = 0; ww < ow; ww++) xw.push(Kw.getUint8(sw++))
            } else {
              const ow = ww;
              dw -= 2;
              const vw = Kw.getUint8(sw++);
              for (let ww = 0; ww < ow + 1; ww++) xw.push(vw)
            }
          }
          return xw
        }(dw)),
        sw = new Uint8Array(xw.length);
      return jw(xw), hw(xw, sw), new DataView(sw.buffer)
    }

    function sd(ww) {
      const dw = ww.array.slice(ww.offset.value, ww.offset.value + ww.size),
        xw = fflate.unzlibSync(dw),
        sw = new Uint8Array(xw.length);
      return jw(xw), hw(xw, sw), new DataView(sw.buffer)
    }

    function Kd(ww) {
      const dw = ww.array.slice(ww.offset.value, ww.offset.value + ww.size),
        xw = fflate.unzlibSync(dw),
        sw = ww.lines * ww.channels * ww.width,
        Kw = 1 == ww.type ? new Uint16Array(sw) : new Uint32Array(sw);
      let ow = 0,
        vw = 0;
      const Ow = new Array(4);
      for (let Ww = 0; Ww < ww.lines; Ww++)
        for (let dw = 0; dw < ww.channels; dw++) {
          let dw = 0;
          switch (ww.type) {
            case 1:
              Ow[0] = ow, Ow[1] = Ow[0] + ww.width, ow = Ow[1] + ww.width;
              for (let sw = 0; sw < ww.width; ++sw) {
                dw += xw[Ow[0]++] << 8 | xw[Ow[1]++], Kw[vw] = dw, vw++
              }
              break;
            case 2:
              Ow[0] = ow, Ow[1] = Ow[0] + ww.width, Ow[2] = Ow[1] + ww.width, ow = Ow[2] + ww.width;
              for (let sw = 0; sw < ww.width; ++sw) {
                dw += xw[Ow[0]++] << 24 | xw[Ow[1]++] << 16 | xw[Ow[2]++] << 8, Kw[vw] = dw, vw++
              }
          }
        }
      return new DataView(Kw.buffer)
    }

    function od(ww) {
      const dw = ww.viewer,
        xw = {
          value: ww.offset.value
        },
        sw = new Uint16Array(ww.width * ww.scanlineBlockSize * (ww.channels * ww.type)),
        Kw = new Uint8Array(bw);
      let ow = 0;
      const vw = new Array(ww.channels);
      for (let Sw = 0; Sw < ww.channels; Sw++) vw[Sw] = {}, vw[Sw].start = ow, vw[Sw].end = vw[Sw].start, vw[Sw].nx = ww.width, vw[Sw].ny = ww.lines, vw[Sw].size = ww.type, ow += vw[Sw].nx * vw[Sw].ny * vw[Sw].size;
      const Ow = Jw(dw, xw),
        Ww = Jw(dw, xw);
      if (Ww >= bw) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Ow <= Ww)
        for (let Sw = 0; Sw < Ww - Ow + 1; Sw++) Kw[Sw + Ow] = fw(dw, xw);
      const Cw = new Uint16Array(Hw),
        mw = function(ww, dw) {
          let xw = 0;
          for (let Kw = 0; Kw < Hw; ++Kw)(0 == Kw || ww[Kw >> 3] & 1 << (7 & Kw)) && (dw[xw++] = Kw);
          const sw = xw - 1;
          for (; xw < Hw;) dw[xw++] = 0;
          return sw
        }(Kw, Cw),
        Dw = Ew(dw, xw);
      Zw(ww.array, dw, xw, Dw, sw, ow);
      for (let Sw = 0; Sw < ww.channels; ++Sw) {
        const ww = vw[Sw];
        for (let dw = 0; dw < vw[Sw].size; ++dw) wd(sw, ww.start + dw, ww.nx, ww.size, ww.ny, ww.nx * ww.size, mw)
      }! function(ww, dw, xw) {
        for (let sw = 0; sw < xw; ++sw) dw[sw] = ww[dw[sw]]
      }(Cw, sw, ow);
      let Yw = 0;
      const tw = new Uint8Array(sw.buffer.byteLength);
      for (let Hw = 0; Hw < ww.lines; Hw++)
        for (let dw = 0; dw < ww.channels; dw++) {
          const ww = vw[dw],
            xw = ww.nx * ww.size,
            Kw = new Uint8Array(sw.buffer, ww.end * Sw, xw * Sw);
          tw.set(Kw, Yw), Yw += xw * Sw, ww.end += xw
        }
      return new DataView(tw.buffer)
    }
    var vd, Od = xw(44048);
    ! function(ww) {
      ww[ww.Float = 0] = "Float", ww[ww.HalfFloat = 1] = "HalfFloat"
    }(vd || (vd = {}));
    class Wd {}
    async function Sd(ww, dw, xw, sw) {
      const Kw = {
        size: 0,
        viewer: dw,
        array: new Uint8Array(dw.buffer),
        offset: xw,
        width: ww.dataWindow.xMax - ww.dataWindow.xMin + 1,
        height: ww.dataWindow.yMax - ww.dataWindow.yMin + 1,
        channels: ww.channels.length,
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
      switch (ww.compression) {
        case Iw.NO_COMPRESSION:
          Kw.lines = 1, Kw.uncompress = dd;
          break;
        case Iw.RLE_COMPRESSION:
          Kw.lines = 1, Kw.uncompress = xd;
          break;
        case Iw.ZIPS_COMPRESSION:
          Kw.lines = 1, Kw.uncompress = sd, await Od.d.LoadScriptAsync(Wd.FFLATEUrl);
          break;
        case Iw.ZIP_COMPRESSION:
          Kw.lines = 16, Kw.uncompress = sd, await Od.d.LoadScriptAsync(Wd.FFLATEUrl);
          break;
        case Iw.PIZ_COMPRESSION:
          Kw.lines = 32, Kw.uncompress = od;
          break;
        case Iw.PXR24_COMPRESSION:
          Kw.lines = 16, Kw.uncompress = Kd, await Od.d.LoadScriptAsync(Wd.FFLATEUrl);
          break;
        default:
          throw new Error(Iw[ww.compression] + " is unsupported")
      }
      Kw.scanlineBlockSize = Kw.lines;
      const ow = {};
      for (const Ow of ww.channels) switch (Ow.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          ow[Ow.name] = !0, Kw.type = Ow.pixelType
      }
      let vw = !1;
      if (ow.R && ow.G && ow.B && ow.A) Kw.outputChannels = 4, Kw.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ow.R && ow.G && ow.B) vw = !0, Kw.outputChannels = 4, Kw.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ow.R && ow.G) Kw.outputChannels = 2, Kw.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (ow.R) Kw.outputChannels = 1, Kw.decodeChannels = {
        R: 0
      };
      else {
        if (!ow.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Kw.outputChannels = 1, Kw.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Kw.type) switch (sw) {
        case vd.Float:
          Kw.getter = iw, Kw.inputSize = Sw;
          break;
        case vd.HalfFloat:
          Kw.getter = Jw, Kw.inputSize = Sw
      } else {
        if (2 !== Kw.type) throw new Error("Unsupported pixelType " + Kw.type + " for " + ww.compression);
        switch (sw) {
          case vd.Float:
            Kw.getter = Uw, Kw.inputSize = Ow;
            break;
          case vd.HalfFloat:
            Kw.getter = aw, Kw.inputSize = Ow
        }
      }
      Kw.blockCount = Kw.height / Kw.scanlineBlockSize;
      for (let Ow = 0; Ow < Kw.blockCount; Ow++) Tw(dw, xw);
      const Ww = Kw.width * Kw.height * Kw.outputChannels;
      switch (sw) {
        case vd.Float:
          Kw.byteArray = new Float32Array(Ww), Kw.textureType = 1, vw && Kw.byteArray.fill(1, 0, Ww);
          break;
        case vd.HalfFloat:
          Kw.byteArray = new Uint16Array(Ww), Kw.textureType = 2, vw && Kw.byteArray.fill(15360, 0, Ww);
          break;
        default:
          throw new Error("Unsupported type: " + sw)
      }
      let Cw = 0;
      for (const Ow of ww.channels) void 0 !== Kw.decodeChannels[Ow.name] && (Kw.channelLineOffsets[Ow.name] = Cw * Kw.width), Cw += 2 * Ow.pixelType;
      return Kw.bytesPerLine = Kw.width * Cw, Kw.outLineWidth = Kw.width * Kw.outputChannels, "INCREASING_Y" === ww.lineOrder ? Kw.scanOrder = ww => ww : Kw.scanOrder = ww => Kw.height - 1 - ww, 4 == Kw.outputChannels ? (Kw.format = 5, Kw.linearSpace = !0) : (Kw.format = 6, Kw.linearSpace = !1), Kw
    }

    function Cd(ww, dw, xw, sw) {
      const Kw = {
        value: 0
      };
      for (let ow = 0; ow < ww.height / ww.scanlineBlockSize; ow++) {
        const vw = yw(xw, sw) - dw.dataWindow.yMin;
        ww.size = Ew(xw, sw), ww.lines = vw + ww.scanlineBlockSize > ww.height ? ww.height - vw : ww.scanlineBlockSize;
        const Ow = ww.size < ww.lines * ww.bytesPerLine && ww.uncompress ? ww.uncompress(ww) : dd(ww);
        sw.value += ww.size;
        for (let xw = 0; xw < ww.scanlineBlockSize; xw++) {
          const sw = ow * ww.scanlineBlockSize,
            vw = xw + ww.scanOrder(sw);
          if (vw >= ww.height) continue;
          const Ww = xw * ww.bytesPerLine,
            Sw = (ww.height - 1 - vw) * ww.outLineWidth;
          for (let xw = 0; xw < ww.channels; xw++) {
            const sw = dw.channels[xw].name,
              ow = ww.channelLineOffsets[sw],
              vw = ww.decodeChannels[sw];
            if (void 0 !== vw) {
              Kw.value = Ww + ow;
              for (let dw = 0; dw < ww.width; dw++) {
                const xw = Sw + dw * ww.outputChannels + vw;
                ww.byteArray && (ww.byteArray[xw] = ww.getter(Ow, Kw))
              }
            }
          }
        }
      }
    }
    Wd.DefaultOutputType = vd.HalfFloat, Wd.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Hd {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ww, dw, xw, sw, Kw) {
        throw ".exr not supported in Cube."
      }
      loadData(ww, dw, xw) {
        const Kw = new DataView(ww.buffer),
          ow = {
            value: 0
          },
          vw = uw(Kw, ow);
        Sd(vw, Kw, ow, Wd.DefaultOutputType).then((ww => {
          Cd(ww, vw, Kw, ow);
          const sw = vw.dataWindow.xMax - vw.dataWindow.xMin + 1,
            Ow = vw.dataWindow.yMax - vw.dataWindow.yMin + 1;
          xw(sw, Ow, dw.generateMipMaps, !1, (() => {
            const xw = dw.RY();
            dw.format = vw.format, dw.type = ww.textureType, dw.invertY = !1, dw._gammaSpace = !vw.linearSpace, ww.byteArray && xw._uploadDataToTextureDirectly(dw, ww.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ww => {
          sw.d.Error("Failed to load EXR texture: ", ww)
        }))
      }
    }
    async function bd(ww) {
      const dw = new DataView(ww),
        xw = {
          value: 0
        },
        Kw = uw(dw, xw);
      try {
        const ww = await Sd(Kw, dw, xw, vd.Float);
        return Cd(ww, Kw, dw, xw), ww.byteArray ? {
          width: Kw.dataWindow.xMax - Kw.dataWindow.xMin + 1,
          height: Kw.dataWindow.yMax - Kw.dataWindow.yMin + 1,
          data: new Float32Array(ww.byteArray)
        } : (sw.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (ow) {
        sw.d.Error("Failed to load EXR data: ", ow)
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
for (const ww in modules) Object.freeze(modules[ww]);