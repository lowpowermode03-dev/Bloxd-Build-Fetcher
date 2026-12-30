export const id = 382;
export const ids = [382];
export const modules = {
  55852: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      ReadExrDataAsync: () => bH,
      _ExrTextureLoader: () => hH
    });
    var dm = Um(44114),
      xm = Um(44246),
      Am = Um(44311);
    const Dm = 4,
      Bm = 4,
      Pm = 1,
      Lm = 2,
      Fm = 8,
      hm = 65536,
      bm = hm >> 3,
      am = 14,
      km = 65537,
      Rm = 1 << am,
      lm = Rm - 1,
      Im = 59,
      Nm = 63,
      sm = 2 + Nm - Im;
    var pm, Mm;

    function Km(mm, Hm) {
      const Um = new Uint8Array(mm);
      let dm = 0;
      for (; 0 != Um[Hm.value + dm];) dm += 1;
      const xm = (new TextDecoder).decode(Um.slice(Hm.value, Hm.value + dm));
      return Hm.value = Hm.value + dm + 1, xm
    }

    function Qm(mm, Hm) {
      const Um = mm.getInt32(Hm.value, !0);
      return Hm.value += Dm, Um
    }

    function qm(mm, Hm) {
      const Um = mm.getUint32(Hm.value, !0);
      return Hm.value += Dm, Um
    }

    function cm(mm, Hm) {
      const Um = mm.getUint8(Hm.value);
      return Hm.value += Pm, Um
    }

    function Xm(mm, Hm) {
      const Um = mm.getUint16(Hm.value, !0);
      return Hm.value += Lm, Um
    }

    function tm(mm, Hm) {
      const Um = mm[Hm.value];
      return Hm.value += Pm, Um
    }

    function jm(mm, Hm) {
      let Um;
      return Um = "getBigInt64" in DataView.prototype ? Number(mm.getBigInt64(Hm.value, !0)) : mm.getUint32(Hm.value + 4, !0) + Number(mm.getUint32(Hm.value, !0) << 32), Hm.value += Fm, Um
    }

    function Zm(mm, Hm) {
      const Um = mm.getFloat32(Hm.value, !0);
      return Hm.value += Bm, Um
    }

    function Cm(mm, Hm) {
      return (0, Am.d)(Xm(mm, Hm))
    }

    function nm(mm, Hm) {
      return (0, Am.g)((0, xm.c)(Zm(mm, Hm), -Am.f, Am.f))
    }

    function om(mm, Hm, Um, dm) {
      switch (Um) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(mm, Hm, Um) {
            const dm = (new TextDecoder).decode(new Uint8Array(mm).slice(Hm.value, Hm.value + Um));
            return Hm.value = Hm.value + Um, dm
          }(mm.buffer, Hm, dm);
        case "chlist":
          return function(mm, Hm, Um) {
            const dm = Hm.value,
              xm = [];
            for (; Hm.value < dm + Um - 1;) {
              const Um = Km(mm.buffer, Hm),
                dm = Qm(mm, Hm),
                Am = cm(mm, Hm);
              Hm.value += 3;
              const Dm = Qm(mm, Hm),
                Bm = Qm(mm, Hm);
              xm.push({
                name: Um,
                pixelType: dm,
                pLinear: Am,
                xSampling: Dm,
                ySampling: Bm
              })
            }
            return Hm.value += 1, xm
          }(mm, Hm, dm);
        case "chromaticities":
          return function(mm, Hm) {
            return {
              redX: Zm(mm, Hm),
              redY: Zm(mm, Hm),
              greenX: Zm(mm, Hm),
              greenY: Zm(mm, Hm),
              blueX: Zm(mm, Hm),
              blueY: Zm(mm, Hm),
              whiteX: Zm(mm, Hm),
              whiteY: Zm(mm, Hm)
            }
          }(mm, Hm);
        case "compression":
          return function(mm, Hm) {
            return cm(mm, Hm)
          }(mm, Hm);
        case "box2i":
          return function(mm, Hm) {
            return {
              xMin: Qm(mm, Hm),
              yMin: Qm(mm, Hm),
              xMax: Qm(mm, Hm),
              yMax: Qm(mm, Hm)
            }
          }(mm, Hm);
        case "lineOrder":
          return function(mm, Hm) {
            const Um = cm(mm, Hm);
            return Mm[Um]
          }(mm, Hm);
        case "float":
          return Zm(mm, Hm);
        case "v2f":
          return function(mm, Hm) {
            return [Zm(mm, Hm), Zm(mm, Hm)]
          }(mm, Hm);
        case "v3f":
          return function(mm, Hm) {
            return [Zm(mm, Hm), Zm(mm, Hm), Zm(mm, Hm)]
          }(mm, Hm);
        case "int":
          return Qm(mm, Hm);
        case "rational":
          return function(mm, Hm) {
            return [Qm(mm, Hm), qm(mm, Hm)]
          }(mm, Hm);
        case "timecode":
          return function(mm, Hm) {
            return [qm(mm, Hm), qm(mm, Hm)]
          }(mm, Hm);
        case "preview":
          return Hm.value += dm, "skipped";
        default:
          return void(Hm.value += dm)
      }
    }

    function zm(mm) {
      for (let Hm = 1; Hm < mm.length; Hm++) {
        const Um = mm[Hm - 1] + mm[Hm] - 128;
        mm[Hm] = Um
      }
    }

    function Jm(mm, Hm) {
      let Um = 0,
        dm = Math.floor((mm.length + 1) / 2),
        xm = 0;
      const Am = mm.length - 1;
      for (; !(xm > Am) && (Hm[xm++] = mm[Um++], !(xm > Am));) Hm[xm++] = mm[dm++]
    }! function(mm) {
      mm[mm.NO_COMPRESSION = 0] = "NO_COMPRESSION", mm[mm.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", mm[mm.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", mm[mm.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", mm[mm.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", mm[mm.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(pm || (pm = {})),
    function(mm) {
      mm[mm.INCREASING_Y = 0] = "INCREASING_Y", mm[mm.DECREASING_Y = 1] = "DECREASING_Y"
    }(Mm || (Mm = {}));
    const um = 20000630;

    function Tm(mm, Hm) {
      if (mm.getUint32(0, !0) != um) throw new Error("Incorrect OpenEXR format");
      const Um = mm.getUint8(4),
        xm = mm.getUint8(5),
        Am = {
          singleTile: !!(2 & xm),
          longName: !!(4 & xm),
          deepFormat: !!(8 & xm),
          multiPart: !!(16 & xm)
        };
      Hm.value = 8;
      const Dm = {};
      let Bm = !0;
      for (; Bm;) {
        const Um = Km(mm.buffer, Hm);
        if (Um) {
          const xm = Km(mm.buffer, Hm),
            Am = om(mm, Hm, xm, qm(mm, Hm));
          void 0 === Am ? dm.c.Warn(`Unknown header attribute type ${xm}'.`) : Dm[Um] = Am
        } else Bm = !1
      }
      if (0 != (-5 & xm)) throw new Error("Unsupported file format");
      return {
        version: Um,
        spec: Am,
        ...Dm
      }
    }
    const em = 32768,
      Sm = 65535;

    function rm(mm, Hm, Um, dm, xm) {
      for (; Um < mm;) Hm = Hm << 8 | tm(dm, xm), Um += 8;
      return {
        l: Hm >> (Um -= mm) & (1 << mm) - 1,
        c: Hm,
        lc: Um
      }
    }

    function gm(mm, Hm, Um, dm) {
      return {
        c: mm = mm << 8 | tm(Um, dm),
        lc: Hm += 8
      }
    }

    function ym(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
      if (mm == Hm) {
        if (dm < 8) {
          const mm = gm(Um, dm, xm, Am);
          Um = mm.c, dm = mm.lc
        }
        let mm = Um >> (dm -= 8);
        if (mm = new Uint8Array([mm])[0], Bm.value + mm > Pm) return null;
        const Hm = Dm[Bm.value - 1];
        for (; mm-- > 0;) Dm[Bm.value++] = Hm
      } else {
        if (!(Bm.value < Pm)) return null;
        Dm[Bm.value++] = mm
      }
      return {
        c: Um,
        lc: dm
      }
    }
    const Em = new Array(59);

    function Vm(mm, Hm, Um, dm, xm, Am) {
      const Dm = Hm;
      let Bm = 0,
        Pm = 0;
      for (; dm <= xm; dm++) {
        if (Dm.value - Hm.value > Um) return;
        let Lm = rm(6, Bm, Pm, mm, Dm);
        const Fm = Lm.l;
        if (Bm = Lm.c, Pm = Lm.lc, Am[dm] = Fm, Fm == Nm) {
          if (Dm.value - Hm.value > Um) throw new Error("Error in HufUnpackEncTable");
          Lm = rm(8, Bm, Pm, mm, Dm);
          let Fm = Lm.l + sm;
          if (Bm = Lm.c, Pm = Lm.lc, dm + Fm > xm + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Fm--;) Am[dm++] = 0;
          dm--
        } else if (Fm >= Im) {
          let mm = Fm - Im + 2;
          if (dm + mm > xm + 1) throw new Error("Error in HufUnpackEncTable");
          for (; mm--;) Am[dm++] = 0;
          dm--
        }
      }! function(mm) {
        for (let Um = 0; Um <= 58; ++Um) Em[Um] = 0;
        for (let Um = 0; Um < km; ++Um) Em[mm[Um]] += 1;
        let Hm = 0;
        for (let Um = 58; Um > 0; --Um) {
          const mm = Hm + Em[Um] >> 1;
          Em[Um] = Hm, Hm = mm
        }
        for (let Um = 0; Um < km; ++Um) {
          const Hm = mm[Um];
          Hm > 0 && (mm[Um] = Hm | Em[Hm]++ << 6)
        }
      }(Am)
    }

    function Wm(mm) {
      return 63 & mm
    }

    function Om(mm) {
      return mm >> 6
    }

    function fm(mm, Hm, Um, dm, xm, Am) {
      const Dm = Um.value,
        Bm = qm(Hm, Um),
        Pm = qm(Hm, Um);
      Um.value += 4;
      const Lm = qm(Hm, Um);
      if (Um.value += 4, Bm < 0 || Bm >= km || Pm < 0 || Pm >= km) throw new Error("Wrong HUF_ENCSIZE");
      const Fm = new Array(km),
        hm = new Array(Rm);
      ! function(mm) {
        for (let Hm = 0; Hm < Rm; Hm++) mm[Hm] = {}, mm[Hm].len = 0, mm[Hm].lit = 0, mm[Hm].p = null
      }(hm);
      if (Vm(mm, Um, dm - (Um.value - Dm), Bm, Pm, Fm), Lm > 8 * (dm - (Um.value - Dm))) throw new Error("Wrong hufUncompress");
      ! function(mm, Hm, Um, dm) {
        for (; Hm <= Um; Hm++) {
          const Um = Om(mm[Hm]),
            xm = Wm(mm[Hm]);
          if (Um >> xm) throw new Error("Invalid table entry");
          if (xm > am) {
            const mm = dm[Um >> xm - am];
            if (mm.len) throw new Error("Invalid table entry");
            if (mm.lit++, mm.p) {
              const Hm = mm.p;
              mm.p = new Array(mm.lit);
              for (let Um = 0; Um < mm.lit - 1; ++Um) mm.p[Um] = Hm[Um]
            } else mm.p = new Array(1);
            mm.p[mm.lit - 1] = Hm
          } else if (xm) {
            let mm = 0;
            for (let Am = 1 << am - xm; Am > 0; Am--) {
              const Am = dm[(Um << am - xm) + mm];
              if (Am.len || Am.p) throw new Error("Invalid table entry");
              Am.len = xm, Am.lit = Hm, mm++
            }
          }
        }
      }(Fm, Bm, Pm, hm),
      function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        let Lm = 0,
          Fm = 0;
        const hm = Dm,
          bm = Math.trunc(dm.value + (xm + 7) / 8);
        for (; dm.value < bm;) {
          let xm = gm(Lm, Fm, Um, dm);
          for (Lm = xm.c, Fm = xm.lc; Fm >= am;) {
            const Dm = Hm[Lm >> Fm - am & lm];
            if (Dm.len) {
              Fm -= Dm.len;
              const mm = ym(Dm.lit, Am, Lm, Fm, Um, dm, Bm, Pm, hm);
              mm && (Lm = mm.c, Fm = mm.lc)
            } else {
              if (!Dm.p) throw new Error("hufDecode issues");
              let Hm;
              for (Hm = 0; Hm < Dm.lit; Hm++) {
                const am = Wm(mm[Dm.p[Hm]]);
                for (; Fm < am && dm.value < bm;) xm = gm(Lm, Fm, Um, dm), Lm = xm.c, Fm = xm.lc;
                if (Fm >= am && Om(mm[Dm.p[Hm]]) == (Lm >> Fm - am & (1 << am) - 1)) {
                  Fm -= am;
                  const mm = ym(Dm.p[Hm], Am, Lm, Fm, Um, dm, Bm, Pm, hm);
                  mm && (Lm = mm.c, Fm = mm.lc);
                  break
                }
              }
              if (Hm == Dm.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const km = 8 - xm & 7;
        for (Lm >>= km, Fm -= km; Fm > 0;) {
          const mm = Hm[Lm << am - Fm & lm];
          if (!mm.len) throw new Error("HufDecode issues");
          {
            Fm -= mm.len;
            const Hm = ym(mm.lit, Am, Lm, Fm, Um, dm, Bm, Pm, hm);
            Hm && (Lm = Hm.c, Fm = Hm.lc)
          }
        }
      }(Fm, hm, mm, Um, Lm, Pm, Am, xm, {
        value: 0
      })
    }

    function Gm(mm) {
      return 65535 & mm
    }

    function wm(mm) {
      const Hm = Gm(mm);
      return Hm > 32767 ? Hm - 65536 : Hm
    }

    function Ym(mm, Hm) {
      const Um = wm(mm),
        dm = wm(Hm),
        xm = Um + (1 & dm) + (dm >> 1);
      return {
        a: xm,
        b: xm - dm
      }
    }

    function im(mm, Hm) {
      const Um = Gm(mm),
        dm = Gm(Hm),
        xm = Um - (dm >> 1) & Sm;
      return {
        a: dm + xm - em & Sm,
        b: xm
      }
    }

    function mH(mm, Hm, Um, dm, xm, Am, Dm) {
      const Bm = Dm < 16384,
        Pm = Um > xm ? xm : Um;
      let Lm, Fm, hm = 1;
      for (; hm <= Pm;) hm <<= 1;
      for (hm >>= 1, Lm = hm, hm >>= 1; hm >= 1;) {
        Fm = 0;
        const Dm = Fm + Am * (xm - Lm),
          Pm = Am * hm,
          bm = Am * Lm,
          am = dm * hm,
          km = dm * Lm;
        let Rm, lm, Im, Nm;
        for (; Fm <= Dm; Fm += bm) {
          let xm = Fm;
          const Am = Fm + dm * (Um - Lm);
          for (; xm <= Am; xm += km) {
            const Um = xm + am,
              dm = xm + Pm,
              Am = dm + am;
            if (Bm) {
              let Dm = Ym(mm[xm + Hm], mm[dm + Hm]);
              Rm = Dm.a, Im = Dm.b, Dm = Ym(mm[Um + Hm], mm[Am + Hm]), lm = Dm.a, Nm = Dm.b, Dm = Ym(Rm, lm), mm[xm + Hm] = Dm.a, mm[Um + Hm] = Dm.b, Dm = Ym(Im, Nm), mm[dm + Hm] = Dm.a, mm[Am + Hm] = Dm.b
            } else {
              let Dm = im(mm[xm + Hm], mm[dm + Hm]);
              Rm = Dm.a, Im = Dm.b, Dm = im(mm[Um + Hm], mm[Am + Hm]), lm = Dm.a, Nm = Dm.b, Dm = im(Rm, lm), mm[xm + Hm] = Dm.a, mm[Um + Hm] = Dm.b, Dm = im(Im, Nm), mm[dm + Hm] = Dm.a, mm[Am + Hm] = Dm.b
            }
          }
          if (Um & hm) {
            const Um = xm + Pm;
            let dm;
            dm = Bm ? Ym(mm[xm + Hm], mm[Um + Hm]) : im(mm[xm + Hm], mm[Um + Hm]), Rm = dm.a, mm[Um + Hm] = dm.b, mm[xm + Hm] = Rm
          }
        }
        if (xm & hm) {
          let xm = Fm;
          const Am = Fm + dm * (Um - Lm);
          for (; xm <= Am; xm += km) {
            const Um = xm + am;
            let dm;
            dm = Bm ? Ym(mm[xm + Hm], mm[Um + Hm]) : im(mm[xm + Hm], mm[Um + Hm]), Rm = dm.a, mm[Um + Hm] = dm.b, mm[xm + Hm] = Rm
          }
        }
        Lm = hm, hm >>= 1
      }
      return Fm
    }

    function HH(mm) {
      return new DataView(mm.array.buffer, mm.offset.value, mm.size)
    }

    function UH(mm) {
      const Hm = mm.viewer.buffer.slice(mm.offset.value, mm.offset.value + mm.size),
        Um = new Uint8Array(function(mm) {
          let Hm = mm.byteLength;
          const Um = [];
          let dm = 0;
          const xm = new DataView(mm);
          for (; Hm > 0;) {
            const mm = xm.getInt8(dm++);
            if (mm < 0) {
              const Am = -mm;
              Hm -= Am + 1;
              for (let mm = 0; mm < Am; mm++) Um.push(xm.getUint8(dm++))
            } else {
              const Am = mm;
              Hm -= 2;
              const Dm = xm.getUint8(dm++);
              for (let mm = 0; mm < Am + 1; mm++) Um.push(Dm)
            }
          }
          return Um
        }(Hm)),
        dm = new Uint8Array(Um.length);
      return zm(Um), Jm(Um, dm), new DataView(dm.buffer)
    }

    function dH(mm) {
      const Hm = mm.array.slice(mm.offset.value, mm.offset.value + mm.size),
        Um = fflate.unzlibSync(Hm),
        dm = new Uint8Array(Um.length);
      return zm(Um), Jm(Um, dm), new DataView(dm.buffer)
    }

    function xH(mm) {
      const Hm = mm.array.slice(mm.offset.value, mm.offset.value + mm.size),
        Um = fflate.unzlibSync(Hm),
        dm = mm.lines * mm.channels * mm.width,
        xm = 1 == mm.type ? new Uint16Array(dm) : new Uint32Array(dm);
      let Am = 0,
        Dm = 0;
      const Bm = new Array(4);
      for (let Pm = 0; Pm < mm.lines; Pm++)
        for (let Hm = 0; Hm < mm.channels; Hm++) {
          let Hm = 0;
          switch (mm.type) {
            case 1:
              Bm[0] = Am, Bm[1] = Bm[0] + mm.width, Am = Bm[1] + mm.width;
              for (let dm = 0; dm < mm.width; ++dm) {
                Hm += Um[Bm[0]++] << 8 | Um[Bm[1]++], xm[Dm] = Hm, Dm++
              }
              break;
            case 2:
              Bm[0] = Am, Bm[1] = Bm[0] + mm.width, Bm[2] = Bm[1] + mm.width, Am = Bm[2] + mm.width;
              for (let dm = 0; dm < mm.width; ++dm) {
                Hm += Um[Bm[0]++] << 24 | Um[Bm[1]++] << 16 | Um[Bm[2]++] << 8, xm[Dm] = Hm, Dm++
              }
          }
        }
      return new DataView(xm.buffer)
    }

    function AH(mm) {
      const Hm = mm.viewer,
        Um = {
          value: mm.offset.value
        },
        dm = new Uint16Array(mm.width * mm.scanlineBlockSize * (mm.channels * mm.type)),
        xm = new Uint8Array(bm);
      let Am = 0;
      const Dm = new Array(mm.channels);
      for (let Lm = 0; Lm < mm.channels; Lm++) Dm[Lm] = {}, Dm[Lm].start = Am, Dm[Lm].end = Dm[Lm].start, Dm[Lm].nx = mm.width, Dm[Lm].ny = mm.lines, Dm[Lm].size = mm.type, Am += Dm[Lm].nx * Dm[Lm].ny * Dm[Lm].size;
      const Bm = Xm(Hm, Um),
        Pm = Xm(Hm, Um);
      if (Pm >= bm) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Bm <= Pm)
        for (let Lm = 0; Lm < Pm - Bm + 1; Lm++) xm[Lm + Bm] = cm(Hm, Um);
      const Fm = new Uint16Array(hm),
        am = function(mm, Hm) {
          let Um = 0;
          for (let xm = 0; xm < hm; ++xm)(0 == xm || mm[xm >> 3] & 1 << (7 & xm)) && (Hm[Um++] = xm);
          const dm = Um - 1;
          for (; Um < hm;) Hm[Um++] = 0;
          return dm
        }(xm, Fm),
        km = qm(Hm, Um);
      fm(mm.array, Hm, Um, km, dm, Am);
      for (let Lm = 0; Lm < mm.channels; ++Lm) {
        const mm = Dm[Lm];
        for (let Hm = 0; Hm < Dm[Lm].size; ++Hm) mH(dm, mm.start + Hm, mm.nx, mm.size, mm.ny, mm.nx * mm.size, am)
      }! function(mm, Hm, Um) {
        for (let dm = 0; dm < Um; ++dm) Hm[dm] = mm[Hm[dm]]
      }(Fm, dm, Am);
      let Rm = 0;
      const lm = new Uint8Array(dm.buffer.byteLength);
      for (let hm = 0; hm < mm.lines; hm++)
        for (let Hm = 0; Hm < mm.channels; Hm++) {
          const mm = Dm[Hm],
            Um = mm.nx * mm.size,
            xm = new Uint8Array(dm.buffer, mm.end * Lm, Um * Lm);
          lm.set(xm, Rm), Rm += Um * Lm, mm.end += Um
        }
      return new DataView(lm.buffer)
    }
    var DH, BH = Um(44330);
    ! function(mm) {
      mm[mm.Float = 0] = "Float", mm[mm.HalfFloat = 1] = "HalfFloat"
    }(DH || (DH = {}));
    class PH {}
    async function LH(mm, Hm, Um, dm) {
      const xm = {
        size: 0,
        viewer: Hm,
        array: new Uint8Array(Hm.buffer),
        offset: Um,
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
        case pm.NO_COMPRESSION:
          xm.lines = 1, xm.uncompress = HH;
          break;
        case pm.RLE_COMPRESSION:
          xm.lines = 1, xm.uncompress = UH;
          break;
        case pm.ZIPS_COMPRESSION:
          xm.lines = 1, xm.uncompress = dH, await BH.g.LoadScriptAsync(PH.FFLATEUrl);
          break;
        case pm.ZIP_COMPRESSION:
          xm.lines = 16, xm.uncompress = dH, await BH.g.LoadScriptAsync(PH.FFLATEUrl);
          break;
        case pm.PIZ_COMPRESSION:
          xm.lines = 32, xm.uncompress = AH;
          break;
        case pm.PXR24_COMPRESSION:
          xm.lines = 16, xm.uncompress = xH, await BH.g.LoadScriptAsync(PH.FFLATEUrl);
          break;
        default:
          throw new Error(pm[mm.compression] + " is unsupported")
      }
      xm.scanlineBlockSize = xm.lines;
      const Am = {};
      for (const Bm of mm.channels) switch (Bm.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Am[Bm.name] = !0, xm.type = Bm.pixelType
      }
      let Dm = !1;
      if (Am.R && Am.G && Am.B && Am.A) xm.outputChannels = 4, xm.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Am.R && Am.G && Am.B) Dm = !0, xm.outputChannels = 4, xm.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Am.R && Am.G) xm.outputChannels = 2, xm.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Am.R) xm.outputChannels = 1, xm.decodeChannels = {
        R: 0
      };
      else {
        if (!Am.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        xm.outputChannels = 1, xm.decodeChannels = {
          Y: 0
        }
      }
      if (1 === xm.type) switch (dm) {
        case DH.Float:
          xm.getter = Cm, xm.inputSize = Lm;
          break;
        case DH.HalfFloat:
          xm.getter = Xm, xm.inputSize = Lm
      } else {
        if (2 !== xm.type) throw new Error("Unsupported pixelType " + xm.type + " for " + mm.compression);
        switch (dm) {
          case DH.Float:
            xm.getter = Zm, xm.inputSize = Bm;
            break;
          case DH.HalfFloat:
            xm.getter = nm, xm.inputSize = Bm
        }
      }
      xm.blockCount = xm.height / xm.scanlineBlockSize;
      for (let Bm = 0; Bm < xm.blockCount; Bm++) jm(Hm, Um);
      const Pm = xm.width * xm.height * xm.outputChannels;
      switch (dm) {
        case DH.Float:
          xm.byteArray = new Float32Array(Pm), xm.textureType = 1, Dm && xm.byteArray.fill(1, 0, Pm);
          break;
        case DH.HalfFloat:
          xm.byteArray = new Uint16Array(Pm), xm.textureType = 2, Dm && xm.byteArray.fill(15360, 0, Pm);
          break;
        default:
          throw new Error("Unsupported type: " + dm)
      }
      let Fm = 0;
      for (const Bm of mm.channels) void 0 !== xm.decodeChannels[Bm.name] && (xm.channelLineOffsets[Bm.name] = Fm * xm.width), Fm += 2 * Bm.pixelType;
      return xm.bytesPerLine = xm.width * Fm, xm.outLineWidth = xm.width * xm.outputChannels, "INCREASING_Y" === mm.lineOrder ? xm.scanOrder = mm => mm : xm.scanOrder = mm => xm.height - 1 - mm, 4 == xm.outputChannels ? (xm.format = 5, xm.linearSpace = !0) : (xm.format = 6, xm.linearSpace = !1), xm
    }

    function FH(mm, Hm, Um, dm) {
      const xm = {
        value: 0
      };
      for (let Am = 0; Am < mm.height / mm.scanlineBlockSize; Am++) {
        const Dm = Qm(Um, dm) - Hm.dataWindow.yMin;
        mm.size = qm(Um, dm), mm.lines = Dm + mm.scanlineBlockSize > mm.height ? mm.height - Dm : mm.scanlineBlockSize;
        const Bm = mm.size < mm.lines * mm.bytesPerLine && mm.uncompress ? mm.uncompress(mm) : HH(mm);
        dm.value += mm.size;
        for (let Um = 0; Um < mm.scanlineBlockSize; Um++) {
          const dm = Am * mm.scanlineBlockSize,
            Dm = Um + mm.scanOrder(dm);
          if (Dm >= mm.height) continue;
          const Pm = Um * mm.bytesPerLine,
            Lm = (mm.height - 1 - Dm) * mm.outLineWidth;
          for (let Um = 0; Um < mm.channels; Um++) {
            const dm = Hm.channels[Um].name,
              Am = mm.channelLineOffsets[dm],
              Dm = mm.decodeChannels[dm];
            if (void 0 !== Dm) {
              xm.value = Pm + Am;
              for (let Hm = 0; Hm < mm.width; Hm++) {
                const Um = Lm + Hm * mm.outputChannels + Dm;
                mm.byteArray && (mm.byteArray[Um] = mm.getter(Bm, xm))
              }
            }
          }
        }
      }
    }
    PH.DefaultOutputType = DH.HalfFloat, PH.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class hH {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(mm, Hm, Um, dm, xm) {
        throw ".exr not supported in Cube."
      }
      loadData(mm, Hm, Um) {
        const xm = new DataView(mm.buffer),
          Am = {
            value: 0
          },
          Dm = Tm(xm, Am);
        LH(Dm, xm, Am, PH.DefaultOutputType).then((mm => {
          FH(mm, Dm, xm, Am);
          const dm = Dm.dataWindow.xMax - Dm.dataWindow.xMin + 1,
            Bm = Dm.dataWindow.yMax - Dm.dataWindow.yMin + 1;
          Um(dm, Bm, Hm.generateMipMaps, !1, (() => {
            const Um = Hm.JR();
            Hm.format = Dm.format, Hm.type = mm.textureType, Hm.invertY = !1, Hm._gammaSpace = !Dm.linearSpace, mm.byteArray && Um._uploadDataToTextureDirectly(Hm, mm.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((mm => {
          dm.c.Error("Failed to load EXR texture: ", mm)
        }))
      }
    }
    async function bH(mm) {
      const Hm = new DataView(mm),
        Um = {
          value: 0
        },
        xm = Tm(Hm, Um);
      try {
        const mm = await LH(xm, Hm, Um, DH.Float);
        return FH(mm, xm, Hm, Um), mm.byteArray ? {
          width: xm.dataWindow.xMax - xm.dataWindow.xMin + 1,
          height: xm.dataWindow.yMax - xm.dataWindow.yMin + 1,
          data: new Float32Array(mm.byteArray)
        } : (dm.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Am) {
        dm.c.Error("Failed to load EXR data: ", Am)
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