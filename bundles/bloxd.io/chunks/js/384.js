export const id = 384;
export const ids = [384];
export const modules = {
  55568: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      ReadExrDataAsync: () => yx,
      _ExrTextureLoader: () => Kx
    });
    var am = Qm(43756),
      Xm = Qm(43891),
      Om = Qm(43987);
    const nm = 4,
      gm = 4,
      Ym = 1,
      cm = 2,
      Km = 8,
      ym = 65536,
      em = ym >> 3,
      Fm = 14,
      bm = 65537,
      Vm = 1 << Fm,
      Dm = Vm - 1,
      um = 59,
      Pm = 63,
      tm = 2 + Pm - um;
    var Jm, Am;

    function Zm(mm, xm) {
      const Qm = new Uint8Array(mm);
      let am = 0;
      for (; 0 != Qm[xm.value + am];) am += 1;
      const Xm = (new TextDecoder).decode(Qm.slice(xm.value, xm.value + am));
      return xm.value = xm.value + am + 1, Xm
    }

    function km(mm, xm) {
      const Qm = mm.getInt32(xm.value, !0);
      return xm.value += nm, Qm
    }

    function om(mm, xm) {
      const Qm = mm.getUint32(xm.value, !0);
      return xm.value += nm, Qm
    }

    function Sm(mm, xm) {
      const Qm = mm.getUint8(xm.value);
      return xm.value += Ym, Qm
    }

    function Tm(mm, xm) {
      const Qm = mm.getUint16(xm.value, !0);
      return xm.value += cm, Qm
    }

    function rm(mm, xm) {
      const Qm = mm[xm.value];
      return xm.value += Ym, Qm
    }

    function dm(mm, xm) {
      let Qm;
      return Qm = "getBigInt64" in DataView.prototype ? Number(mm.getBigInt64(xm.value, !0)) : mm.getUint32(xm.value + 4, !0) + Number(mm.getUint32(xm.value, !0) << 32), xm.value += Km, Qm
    }

    function sm(mm, xm) {
      const Qm = mm.getFloat32(xm.value, !0);
      return xm.value += gm, Qm
    }

    function Gm(mm, xm) {
      return (0, Om.e)(Tm(mm, xm))
    }

    function fm(mm, xm) {
      return (0, Om.h)((0, Xm.c)(sm(mm, xm), -Om.f, Om.f))
    }

    function hm(mm, xm, Qm, am) {
      switch (Qm) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(mm, xm, Qm) {
            const am = (new TextDecoder).decode(new Uint8Array(mm).slice(xm.value, xm.value + Qm));
            return xm.value = xm.value + Qm, am
          }(mm.buffer, xm, am);
        case "chlist":
          return function(mm, xm, Qm) {
            const am = xm.value,
              Xm = [];
            for (; xm.value < am + Qm - 1;) {
              const Qm = Zm(mm.buffer, xm),
                am = km(mm, xm),
                Om = Sm(mm, xm);
              xm.value += 3;
              const nm = km(mm, xm),
                gm = km(mm, xm);
              Xm.push({
                name: Qm,
                pixelType: am,
                pLinear: Om,
                xSampling: nm,
                ySampling: gm
              })
            }
            return xm.value += 1, Xm
          }(mm, xm, am);
        case "chromaticities":
          return function(mm, xm) {
            return {
              redX: sm(mm, xm),
              redY: sm(mm, xm),
              greenX: sm(mm, xm),
              greenY: sm(mm, xm),
              blueX: sm(mm, xm),
              blueY: sm(mm, xm),
              whiteX: sm(mm, xm),
              whiteY: sm(mm, xm)
            }
          }(mm, xm);
        case "compression":
          return function(mm, xm) {
            return Sm(mm, xm)
          }(mm, xm);
        case "box2i":
          return function(mm, xm) {
            return {
              xMin: km(mm, xm),
              yMin: km(mm, xm),
              xMax: km(mm, xm),
              yMax: km(mm, xm)
            }
          }(mm, xm);
        case "lineOrder":
          return function(mm, xm) {
            const Qm = Sm(mm, xm);
            return Am[Qm]
          }(mm, xm);
        case "float":
          return sm(mm, xm);
        case "v2f":
          return function(mm, xm) {
            return [sm(mm, xm), sm(mm, xm)]
          }(mm, xm);
        case "v3f":
          return function(mm, xm) {
            return [sm(mm, xm), sm(mm, xm), sm(mm, xm)]
          }(mm, xm);
        case "int":
          return km(mm, xm);
        case "rational":
          return function(mm, xm) {
            return [km(mm, xm), om(mm, xm)]
          }(mm, xm);
        case "timecode":
          return function(mm, xm) {
            return [om(mm, xm), om(mm, xm)]
          }(mm, xm);
        case "preview":
          return xm.value += am, "skipped";
        default:
          return void(xm.value += am)
      }
    }

    function Um(mm) {
      for (let xm = 1; xm < mm.length; xm++) {
        const Qm = mm[xm - 1] + mm[xm] - 128;
        mm[xm] = Qm
      }
    }

    function Nm(mm, xm) {
      let Qm = 0,
        am = Math.floor((mm.length + 1) / 2),
        Xm = 0;
      const Om = mm.length - 1;
      for (; !(Xm > Om) && (xm[Xm++] = mm[Qm++], !(Xm > Om));) xm[Xm++] = mm[am++]
    }! function(mm) {
      mm[mm.NO_COMPRESSION = 0] = "NO_COMPRESSION", mm[mm.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", mm[mm.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", mm[mm.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", mm[mm.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", mm[mm.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(Jm || (Jm = {})),
    function(mm) {
      mm[mm.INCREASING_Y = 0] = "INCREASING_Y", mm[mm.DECREASING_Y = 1] = "DECREASING_Y"
    }(Am || (Am = {}));
    const wm = 20000630;

    function Im(mm, xm) {
      if (mm.getUint32(0, !0) != wm) throw new Error("Incorrect OpenEXR format");
      const Qm = mm.getUint8(4),
        Xm = mm.getUint8(5),
        Om = {
          singleTile: !!(2 & Xm),
          longName: !!(4 & Xm),
          deepFormat: !!(8 & Xm),
          multiPart: !!(16 & Xm)
        };
      xm.value = 8;
      const nm = {};
      let gm = !0;
      for (; gm;) {
        const Qm = Zm(mm.buffer, xm);
        if (Qm) {
          const Xm = Zm(mm.buffer, xm),
            Om = hm(mm, xm, Xm, om(mm, xm));
          void 0 === Om ? am.c.Warn(`Unknown header attribute type ${Xm}'.`) : nm[Qm] = Om
        } else gm = !1
      }
      if (0 != (-5 & Xm)) throw new Error("Unsupported file format");
      return {
        version: Qm,
        spec: Om,
        ...nm
      }
    }
    const Em = 32768,
      Bm = 65535;

    function pm(mm, xm, Qm, am, Xm) {
      for (; Qm < mm;) xm = xm << 8 | rm(am, Xm), Qm += 8;
      return {
        l: xm >> (Qm -= mm) & (1 << mm) - 1,
        c: xm,
        lc: Qm
      }
    }

    function lm(mm, xm, Qm, am) {
      return {
        c: mm = mm << 8 | rm(Qm, am),
        lc: xm += 8
      }
    }

    function Mm(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
      if (mm == xm) {
        if (am < 8) {
          const mm = lm(Qm, am, Xm, Om);
          Qm = mm.c, am = mm.lc
        }
        let mm = Qm >> (am -= 8);
        if (mm = new Uint8Array([mm])[0], gm.value + mm > Ym) return null;
        const xm = nm[gm.value - 1];
        for (; mm-- > 0;) nm[gm.value++] = xm
      } else {
        if (!(gm.value < Ym)) return null;
        nm[gm.value++] = mm
      }
      return {
        c: Qm,
        lc: am
      }
    }
    const im = new Array(59);

    function Wm(mm, xm, Qm, am, Xm, Om) {
      const nm = xm;
      let gm = 0,
        Ym = 0;
      for (; am <= Xm; am++) {
        if (nm.value - xm.value > Qm) return;
        let cm = pm(6, gm, Ym, mm, nm);
        const Km = cm.l;
        if (gm = cm.c, Ym = cm.lc, Om[am] = Km, Km == Pm) {
          if (nm.value - xm.value > Qm) throw new Error("Error in HufUnpackEncTable");
          cm = pm(8, gm, Ym, mm, nm);
          let Km = cm.l + tm;
          if (gm = cm.c, Ym = cm.lc, am + Km > Xm + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Km--;) Om[am++] = 0;
          am--
        } else if (Km >= um) {
          let mm = Km - um + 2;
          if (am + mm > Xm + 1) throw new Error("Error in HufUnpackEncTable");
          for (; mm--;) Om[am++] = 0;
          am--
        }
      }! function(mm) {
        for (let Qm = 0; Qm <= 58; ++Qm) im[Qm] = 0;
        for (let Qm = 0; Qm < bm; ++Qm) im[mm[Qm]] += 1;
        let xm = 0;
        for (let Qm = 58; Qm > 0; --Qm) {
          const mm = xm + im[Qm] >> 1;
          im[Qm] = xm, xm = mm
        }
        for (let Qm = 0; Qm < bm; ++Qm) {
          const xm = mm[Qm];
          xm > 0 && (mm[Qm] = xm | im[xm]++ << 6)
        }
      }(Om)
    }

    function jm(mm) {
      return 63 & mm
    }

    function qm(mm) {
      return mm >> 6
    }

    function zm(mm, xm, Qm, am, Xm, Om) {
      const nm = Qm.value,
        gm = om(xm, Qm),
        Ym = om(xm, Qm);
      Qm.value += 4;
      const cm = om(xm, Qm);
      if (Qm.value += 4, gm < 0 || gm >= bm || Ym < 0 || Ym >= bm) throw new Error("Wrong HUF_ENCSIZE");
      const Km = new Array(bm),
        ym = new Array(Vm);
      ! function(mm) {
        for (let xm = 0; xm < Vm; xm++) mm[xm] = {}, mm[xm].len = 0, mm[xm].lit = 0, mm[xm].p = null
      }(ym);
      if (Wm(mm, Qm, am - (Qm.value - nm), gm, Ym, Km), cm > 8 * (am - (Qm.value - nm))) throw new Error("Wrong hufUncompress");
      ! function(mm, xm, Qm, am) {
        for (; xm <= Qm; xm++) {
          const Qm = qm(mm[xm]),
            Xm = jm(mm[xm]);
          if (Qm >> Xm) throw new Error("Invalid table entry");
          if (Xm > Fm) {
            const mm = am[Qm >> Xm - Fm];
            if (mm.len) throw new Error("Invalid table entry");
            if (mm.lit++, mm.p) {
              const xm = mm.p;
              mm.p = new Array(mm.lit);
              for (let Qm = 0; Qm < mm.lit - 1; ++Qm) mm.p[Qm] = xm[Qm]
            } else mm.p = new Array(1);
            mm.p[mm.lit - 1] = xm
          } else if (Xm) {
            let mm = 0;
            for (let Om = 1 << Fm - Xm; Om > 0; Om--) {
              const Om = am[(Qm << Fm - Xm) + mm];
              if (Om.len || Om.p) throw new Error("Invalid table entry");
              Om.len = Xm, Om.lit = xm, mm++
            }
          }
        }
      }(Km, gm, Ym, ym),
      function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        let cm = 0,
          Km = 0;
        const ym = nm,
          em = Math.trunc(am.value + (Xm + 7) / 8);
        for (; am.value < em;) {
          let Xm = lm(cm, Km, Qm, am);
          for (cm = Xm.c, Km = Xm.lc; Km >= Fm;) {
            const nm = xm[cm >> Km - Fm & Dm];
            if (nm.len) {
              Km -= nm.len;
              const mm = Mm(nm.lit, Om, cm, Km, Qm, am, gm, Ym, ym);
              mm && (cm = mm.c, Km = mm.lc)
            } else {
              if (!nm.p) throw new Error("hufDecode issues");
              let xm;
              for (xm = 0; xm < nm.lit; xm++) {
                const Fm = jm(mm[nm.p[xm]]);
                for (; Km < Fm && am.value < em;) Xm = lm(cm, Km, Qm, am), cm = Xm.c, Km = Xm.lc;
                if (Km >= Fm && qm(mm[nm.p[xm]]) == (cm >> Km - Fm & (1 << Fm) - 1)) {
                  Km -= Fm;
                  const mm = Mm(nm.p[xm], Om, cm, Km, Qm, am, gm, Ym, ym);
                  mm && (cm = mm.c, Km = mm.lc);
                  break
                }
              }
              if (xm == nm.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const bm = 8 - Xm & 7;
        for (cm >>= bm, Km -= bm; Km > 0;) {
          const mm = xm[cm << Fm - Km & Dm];
          if (!mm.len) throw new Error("HufDecode issues");
          {
            Km -= mm.len;
            const xm = Mm(mm.lit, Om, cm, Km, Qm, am, gm, Ym, ym);
            xm && (cm = xm.c, Km = xm.lc)
          }
        }
      }(Km, ym, mm, Qm, cm, Ym, Om, Xm, {
        value: 0
      })
    }

    function Lm(mm) {
      return 65535 & mm
    }

    function Cm(mm) {
      const xm = Lm(mm);
      return xm > 32767 ? xm - 65536 : xm
    }

    function Rm(mm, xm) {
      const Qm = Cm(mm),
        am = Cm(xm),
        Xm = Qm + (1 & am) + (am >> 1);
      return {
        a: Xm,
        b: Xm - am
      }
    }

    function Hm(mm, xm) {
      const Qm = Lm(mm),
        am = Lm(xm),
        Xm = Qm - (am >> 1) & Bm;
      return {
        a: am + Xm - Em & Bm,
        b: Xm
      }
    }

    function mx(mm, xm, Qm, am, Xm, Om, nm) {
      const gm = nm < 16384,
        Ym = Qm > Xm ? Xm : Qm;
      let cm, Km, ym = 1;
      for (; ym <= Ym;) ym <<= 1;
      for (ym >>= 1, cm = ym, ym >>= 1; ym >= 1;) {
        Km = 0;
        const nm = Km + Om * (Xm - cm),
          Ym = Om * ym,
          em = Om * cm,
          Fm = am * ym,
          bm = am * cm;
        let Vm, Dm, um, Pm;
        for (; Km <= nm; Km += em) {
          let Xm = Km;
          const Om = Km + am * (Qm - cm);
          for (; Xm <= Om; Xm += bm) {
            const Qm = Xm + Fm,
              am = Xm + Ym,
              Om = am + Fm;
            if (gm) {
              let nm = Rm(mm[Xm + xm], mm[am + xm]);
              Vm = nm.a, um = nm.b, nm = Rm(mm[Qm + xm], mm[Om + xm]), Dm = nm.a, Pm = nm.b, nm = Rm(Vm, Dm), mm[Xm + xm] = nm.a, mm[Qm + xm] = nm.b, nm = Rm(um, Pm), mm[am + xm] = nm.a, mm[Om + xm] = nm.b
            } else {
              let nm = Hm(mm[Xm + xm], mm[am + xm]);
              Vm = nm.a, um = nm.b, nm = Hm(mm[Qm + xm], mm[Om + xm]), Dm = nm.a, Pm = nm.b, nm = Hm(Vm, Dm), mm[Xm + xm] = nm.a, mm[Qm + xm] = nm.b, nm = Hm(um, Pm), mm[am + xm] = nm.a, mm[Om + xm] = nm.b
            }
          }
          if (Qm & ym) {
            const Qm = Xm + Ym;
            let am;
            am = gm ? Rm(mm[Xm + xm], mm[Qm + xm]) : Hm(mm[Xm + xm], mm[Qm + xm]), Vm = am.a, mm[Qm + xm] = am.b, mm[Xm + xm] = Vm
          }
        }
        if (Xm & ym) {
          let Xm = Km;
          const Om = Km + am * (Qm - cm);
          for (; Xm <= Om; Xm += bm) {
            const Qm = Xm + Fm;
            let am;
            am = gm ? Rm(mm[Xm + xm], mm[Qm + xm]) : Hm(mm[Xm + xm], mm[Qm + xm]), Vm = am.a, mm[Qm + xm] = am.b, mm[Xm + xm] = Vm
          }
        }
        cm = ym, ym >>= 1
      }
      return Km
    }

    function xx(mm) {
      return new DataView(mm.array.buffer, mm.offset.value, mm.size)
    }

    function Qx(mm) {
      const xm = mm.viewer.buffer.slice(mm.offset.value, mm.offset.value + mm.size),
        Qm = new Uint8Array(function(mm) {
          let xm = mm.byteLength;
          const Qm = [];
          let am = 0;
          const Xm = new DataView(mm);
          for (; xm > 0;) {
            const mm = Xm.getInt8(am++);
            if (mm < 0) {
              const Om = -mm;
              xm -= Om + 1;
              for (let mm = 0; mm < Om; mm++) Qm.push(Xm.getUint8(am++))
            } else {
              const Om = mm;
              xm -= 2;
              const nm = Xm.getUint8(am++);
              for (let mm = 0; mm < Om + 1; mm++) Qm.push(nm)
            }
          }
          return Qm
        }(xm)),
        am = new Uint8Array(Qm.length);
      return Um(Qm), Nm(Qm, am), new DataView(am.buffer)
    }

    function ax(mm) {
      const xm = mm.array.slice(mm.offset.value, mm.offset.value + mm.size),
        Qm = fflate.unzlibSync(xm),
        am = new Uint8Array(Qm.length);
      return Um(Qm), Nm(Qm, am), new DataView(am.buffer)
    }

    function Xx(mm) {
      const xm = mm.array.slice(mm.offset.value, mm.offset.value + mm.size),
        Qm = fflate.unzlibSync(xm),
        am = mm.lines * mm.channels * mm.width,
        Xm = 1 == mm.type ? new Uint16Array(am) : new Uint32Array(am);
      let Om = 0,
        nm = 0;
      const gm = new Array(4);
      for (let Ym = 0; Ym < mm.lines; Ym++)
        for (let xm = 0; xm < mm.channels; xm++) {
          let xm = 0;
          switch (mm.type) {
            case 1:
              gm[0] = Om, gm[1] = gm[0] + mm.width, Om = gm[1] + mm.width;
              for (let am = 0; am < mm.width; ++am) {
                xm += Qm[gm[0]++] << 8 | Qm[gm[1]++], Xm[nm] = xm, nm++
              }
              break;
            case 2:
              gm[0] = Om, gm[1] = gm[0] + mm.width, gm[2] = gm[1] + mm.width, Om = gm[2] + mm.width;
              for (let am = 0; am < mm.width; ++am) {
                xm += Qm[gm[0]++] << 24 | Qm[gm[1]++] << 16 | Qm[gm[2]++] << 8, Xm[nm] = xm, nm++
              }
          }
        }
      return new DataView(Xm.buffer)
    }

    function Ox(mm) {
      const xm = mm.viewer,
        Qm = {
          value: mm.offset.value
        },
        am = new Uint16Array(mm.width * mm.scanlineBlockSize * (mm.channels * mm.type)),
        Xm = new Uint8Array(em);
      let Om = 0;
      const nm = new Array(mm.channels);
      for (let cm = 0; cm < mm.channels; cm++) nm[cm] = {}, nm[cm].start = Om, nm[cm].end = nm[cm].start, nm[cm].nx = mm.width, nm[cm].ny = mm.lines, nm[cm].size = mm.type, Om += nm[cm].nx * nm[cm].ny * nm[cm].size;
      const gm = Tm(xm, Qm),
        Ym = Tm(xm, Qm);
      if (Ym >= em) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (gm <= Ym)
        for (let cm = 0; cm < Ym - gm + 1; cm++) Xm[cm + gm] = Sm(xm, Qm);
      const Km = new Uint16Array(ym),
        Fm = function(mm, xm) {
          let Qm = 0;
          for (let Xm = 0; Xm < ym; ++Xm)(0 == Xm || mm[Xm >> 3] & 1 << (7 & Xm)) && (xm[Qm++] = Xm);
          const am = Qm - 1;
          for (; Qm < ym;) xm[Qm++] = 0;
          return am
        }(Xm, Km),
        bm = om(xm, Qm);
      zm(mm.array, xm, Qm, bm, am, Om);
      for (let cm = 0; cm < mm.channels; ++cm) {
        const mm = nm[cm];
        for (let xm = 0; xm < nm[cm].size; ++xm) mx(am, mm.start + xm, mm.nx, mm.size, mm.ny, mm.nx * mm.size, Fm)
      }! function(mm, xm, Qm) {
        for (let am = 0; am < Qm; ++am) xm[am] = mm[xm[am]]
      }(Km, am, Om);
      let Vm = 0;
      const Dm = new Uint8Array(am.buffer.byteLength);
      for (let ym = 0; ym < mm.lines; ym++)
        for (let xm = 0; xm < mm.channels; xm++) {
          const mm = nm[xm],
            Qm = mm.nx * mm.size,
            Xm = new Uint8Array(am.buffer, mm.end * cm, Qm * cm);
          Dm.set(Xm, Vm), Vm += Qm * cm, mm.end += Qm
        }
      return new DataView(Dm.buffer)
    }
    var nx, gx = Qm(44001);
    ! function(mm) {
      mm[mm.Float = 0] = "Float", mm[mm.HalfFloat = 1] = "HalfFloat"
    }(nx || (nx = {}));
    class Yx {}
    async function vx(mm, xm, Qm, am) {
      const Xm = {
        size: 0,
        viewer: xm,
        array: new Uint8Array(xm.buffer),
        offset: Qm,
        width: mm.dataWindow.xMax - mm.dataWindow.xMin + 1,
        height: mm.dataWindow.yMax - mm.dataWindow.yMin + 1,
        channels: mm.channels.length,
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
      switch (mm.compression) {
        case Jm.NO_COMPRESSION:
          Xm.lines = 1, Xm.uncompress = xx;
          break;
        case Jm.RLE_COMPRESSION:
          Xm.lines = 1, Xm.uncompress = Qx;
          break;
        case Jm.ZIPS_COMPRESSION:
          Xm.lines = 1, Xm.uncompress = ax, await gx.f.LoadScriptAsync(Yx.FFLATEUrl);
          break;
        case Jm.ZIP_COMPRESSION:
          Xm.lines = 16, Xm.uncompress = ax, await gx.f.LoadScriptAsync(Yx.FFLATEUrl);
          break;
        case Jm.PIZ_COMPRESSION:
          Xm.lines = 32, Xm.uncompress = Ox;
          break;
        case Jm.PXR24_COMPRESSION:
          Xm.lines = 16, Xm.uncompress = Xx, await gx.f.LoadScriptAsync(Yx.FFLATEUrl);
          break;
        default:
          throw new Error(Jm[mm.compression] + " is unsupported")
      }
      Xm.scanlineBlockSize = Xm.lines;
      const Om = {};
      for (const gm of mm.channels) switch (gm.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Om[gm.name] = !0, Xm.type = gm.pixelType
      }
      let nm = !1;
      if (Om.R && Om.G && Om.B && Om.A) Xm.outputChannels = 4, Xm.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Om.R && Om.G && Om.B) nm = !0, Xm.outputChannels = 4, Xm.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Om.R && Om.G) Xm.outputChannels = 2, Xm.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Om.R) Xm.outputChannels = 1, Xm.decodeChannels = {
        R: 0
      };
      else {
        if (!Om.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Xm.outputChannels = 1, Xm.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Xm.type) switch (am) {
        case nx.Float:
          Xm.getter = Gm, Xm.inputSize = cm;
          break;
        case nx.HalfFloat:
          Xm.getter = Tm, Xm.inputSize = cm
      } else {
        if (2 !== Xm.type) throw new Error("Unsupported pixelType " + Xm.type + " for " + mm.compression);
        switch (am) {
          case nx.Float:
            Xm.getter = sm, Xm.inputSize = gm;
            break;
          case nx.HalfFloat:
            Xm.getter = fm, Xm.inputSize = gm
        }
      }
      Xm.blockCount = Xm.height / Xm.scanlineBlockSize;
      for (let gm = 0; gm < Xm.blockCount; gm++) dm(xm, Qm);
      const Ym = Xm.width * Xm.height * Xm.outputChannels;
      switch (am) {
        case nx.Float:
          Xm.byteArray = new Float32Array(Ym), Xm.textureType = 1, nm && Xm.byteArray.fill(1, 0, Ym);
          break;
        case nx.HalfFloat:
          Xm.byteArray = new Uint16Array(Ym), Xm.textureType = 2, nm && Xm.byteArray.fill(15360, 0, Ym);
          break;
        default:
          throw new Error("Unsupported type: " + am)
      }
      let Km = 0;
      for (const gm of mm.channels) void 0 !== Xm.decodeChannels[gm.name] && (Xm.channelLineOffsets[gm.name] = Km * Xm.width), Km += 2 * gm.pixelType;
      return Xm.bytesPerLine = Xm.width * Km, Xm.outLineWidth = Xm.width * Xm.outputChannels, "INCREASING_Y" === mm.lineOrder ? Xm.scanOrder = mm => mm : Xm.scanOrder = mm => Xm.height - 1 - mm, 4 == Xm.outputChannels ? (Xm.format = 5, Xm.linearSpace = !0) : (Xm.format = 6, Xm.linearSpace = !1), Xm
    }

    function cx(mm, xm, Qm, am) {
      const Xm = {
        value: 0
      };
      for (let Om = 0; Om < mm.height / mm.scanlineBlockSize; Om++) {
        const nm = km(Qm, am) - xm.dataWindow.yMin;
        mm.size = om(Qm, am), mm.lines = nm + mm.scanlineBlockSize > mm.height ? mm.height - nm : mm.scanlineBlockSize;
        const gm = mm.size < mm.lines * mm.bytesPerLine && mm.uncompress ? mm.uncompress(mm) : xx(mm);
        am.value += mm.size;
        for (let Qm = 0; Qm < mm.scanlineBlockSize; Qm++) {
          const am = Om * mm.scanlineBlockSize,
            nm = Qm + mm.scanOrder(am);
          if (nm >= mm.height) continue;
          const Ym = Qm * mm.bytesPerLine,
            cm = (mm.height - 1 - nm) * mm.outLineWidth;
          for (let Qm = 0; Qm < mm.channels; Qm++) {
            const am = xm.channels[Qm].name,
              Om = mm.channelLineOffsets[am],
              nm = mm.decodeChannels[am];
            if (void 0 !== nm) {
              Xm.value = Ym + Om;
              for (let xm = 0; xm < mm.width; xm++) {
                const Qm = cm + xm * mm.outputChannels + nm;
                mm.byteArray && (mm.byteArray[Qm] = mm.getter(gm, Xm))
              }
            }
          }
        }
      }
    }
    Yx.DefaultOutputType = nx.HalfFloat, Yx.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Kx {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, xm, Qm, am, Xm) {
        throw ".exr not supported in Cube."
      }
      loadData(mm, xm, Qm) {
        const Xm = new DataView(mm.buffer),
          Om = {
            value: 0
          },
          nm = Im(Xm, Om);
        vx(nm, Xm, Om, Yx.DefaultOutputType).then((mm => {
          cx(mm, nm, Xm, Om);
          const am = nm.dataWindow.xMax - nm.dataWindow.xMin + 1,
            gm = nm.dataWindow.yMax - nm.dataWindow.yMin + 1;
          Qm(am, gm, xm.generateMipMaps, !1, (() => {
            const Qm = xm.mD();
            xm.format = nm.format, xm.type = mm.textureType, xm.invertY = !1, xm._gammaSpace = !nm.linearSpace, mm.byteArray && Qm._uploadDataToTextureDirectly(xm, mm.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((mm => {
          am.c.Error("Failed to load EXR texture: ", mm)
        }))
      }
    }
    async function yx(mm) {
      const xm = new DataView(mm),
        Qm = {
          value: 0
        },
        Xm = Im(xm, Qm);
      try {
        const mm = await vx(Xm, xm, Qm, nx.Float);
        return cx(mm, Xm, xm, Qm), mm.byteArray ? {
          width: Xm.dataWindow.xMax - Xm.dataWindow.xMin + 1,
          height: Xm.dataWindow.yMax - Xm.dataWindow.yMin + 1,
          data: new Float32Array(mm.byteArray)
        } : (am.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Om) {
        am.c.Error("Failed to load EXR data: ", Om)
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
for (const mm in modules) Object.freeze(modules[mm]);