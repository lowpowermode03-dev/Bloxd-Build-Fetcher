export const id = 378;
export const ids = [378];
export const modules = {
  55233: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      ReadExrDataAsync: () => Du,
      _ExrTextureLoader: () => Pu
    });
    var ei = Ui(43288),
      Ri = Ui(43429),
      Wi = Ui(43527);
    const mi = 4,
      li = 4,
      Gi = 1,
      Ii = 2,
      vi = 8,
      Si = 65536,
      Pi = Si >> 3,
      Di = 14,
      Zi = 65537,
      Xi = 1 << Di,
      Qi = Xi - 1,
      zi = 59,
      Yi = 63,
      di = 2 + Yi - zi;
    var si, Oi;

    function ti(ii, ui) {
      const Ui = new Uint8Array(ii);
      let ei = 0;
      for (; 0 != Ui[ui.value + ei];) ei += 1;
      const Ri = (new TextDecoder).decode(Ui.slice(ui.value, ui.value + ei));
      return ui.value = ui.value + ei + 1, Ri
    }

    function Ti(ii, ui) {
      const Ui = ii.getInt32(ui.value, !0);
      return ui.value += mi, Ui
    }

    function qi(ii, ui) {
      const Ui = ii.getUint32(ui.value, !0);
      return ui.value += mi, Ui
    }

    function gi(ii, ui) {
      const Ui = ii.getUint8(ui.value);
      return ui.value += Gi, Ui
    }

    function ri(ii, ui) {
      const Ui = ii.getUint16(ui.value, !0);
      return ui.value += Ii, Ui
    }

    function ki(ii, ui) {
      const Ui = ii[ui.value];
      return ui.value += Gi, Ui
    }

    function ji(ii, ui) {
      let Ui;
      return Ui = "getBigInt64" in DataView.prototype ? Number(ii.getBigInt64(ui.value, !0)) : ii.getUint32(ui.value + 4, !0) + Number(ii.getUint32(ui.value, !0) << 32), ui.value += vi, Ui
    }

    function ni(ii, ui) {
      const Ui = ii.getFloat32(ui.value, !0);
      return ui.value += li, Ui
    }

    function Vi(ii, ui) {
      return (0, Wi.d)(ri(ii, ui))
    }

    function Hi(ii, ui) {
      return (0, Wi.f)((0, Ri.d)(ni(ii, ui), -Wi.e, Wi.e))
    }

    function Ei(ii, ui, Ui, ei) {
      switch (Ui) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(ii, ui, Ui) {
            const ei = (new TextDecoder).decode(new Uint8Array(ii).slice(ui.value, ui.value + Ui));
            return ui.value = ui.value + Ui, ei
          }(ii.buffer, ui, ei);
        case "chlist":
          return function(ii, ui, Ui) {
            const ei = ui.value,
              Ri = [];
            for (; ui.value < ei + Ui - 1;) {
              const Ui = ti(ii.buffer, ui),
                ei = Ti(ii, ui),
                Wi = gi(ii, ui);
              ui.value += 3;
              const mi = Ti(ii, ui),
                li = Ti(ii, ui);
              Ri.push({
                name: Ui,
                pixelType: ei,
                pLinear: Wi,
                xSampling: mi,
                ySampling: li
              })
            }
            return ui.value += 1, Ri
          }(ii, ui, ei);
        case "chromaticities":
          return function(ii, ui) {
            return {
              redX: ni(ii, ui),
              redY: ni(ii, ui),
              greenX: ni(ii, ui),
              greenY: ni(ii, ui),
              blueX: ni(ii, ui),
              blueY: ni(ii, ui),
              whiteX: ni(ii, ui),
              whiteY: ni(ii, ui)
            }
          }(ii, ui);
        case "compression":
          return function(ii, ui) {
            return gi(ii, ui)
          }(ii, ui);
        case "box2i":
          return function(ii, ui) {
            return {
              xMin: Ti(ii, ui),
              yMin: Ti(ii, ui),
              xMax: Ti(ii, ui),
              yMax: Ti(ii, ui)
            }
          }(ii, ui);
        case "lineOrder":
          return function(ii, ui) {
            const Ui = gi(ii, ui);
            return Oi[Ui]
          }(ii, ui);
        case "float":
          return ni(ii, ui);
        case "v2f":
          return function(ii, ui) {
            return [ni(ii, ui), ni(ii, ui)]
          }(ii, ui);
        case "v3f":
          return function(ii, ui) {
            return [ni(ii, ui), ni(ii, ui), ni(ii, ui)]
          }(ii, ui);
        case "int":
          return Ti(ii, ui);
        case "rational":
          return function(ii, ui) {
            return [Ti(ii, ui), qi(ii, ui)]
          }(ii, ui);
        case "timecode":
          return function(ii, ui) {
            return [qi(ii, ui), qi(ii, ui)]
          }(ii, ui);
        case "preview":
          return ui.value += ei, "skipped";
        default:
          return void(ui.value += ei)
      }
    }

    function fi(ii) {
      for (let ui = 1; ui < ii.length; ui++) {
        const Ui = ii[ui - 1] + ii[ui] - 128;
        ii[ui] = Ui
      }
    }

    function Ni(ii, ui) {
      let Ui = 0,
        ei = Math.floor((ii.length + 1) / 2),
        Ri = 0;
      const Wi = ii.length - 1;
      for (; !(Ri > Wi) && (ui[Ri++] = ii[Ui++], !(Ri > Wi));) ui[Ri++] = ii[ei++]
    }! function(ii) {
      ii[ii.NO_COMPRESSION = 0] = "NO_COMPRESSION", ii[ii.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", ii[ii.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", ii[ii.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", ii[ii.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", ii[ii.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(si || (si = {})),
    function(ii) {
      ii[ii.INCREASING_Y = 0] = "INCREASING_Y", ii[ii.DECREASING_Y = 1] = "DECREASING_Y"
    }(Oi || (Oi = {}));
    const yi = 20000630;

    function Ki(ii, ui) {
      if (ii.getUint32(0, !0) != yi) throw new Error("Incorrect OpenEXR format");
      const Ui = ii.getUint8(4),
        Ri = ii.getUint8(5),
        Wi = {
          singleTile: !!(2 & Ri),
          longName: !!(4 & Ri),
          deepFormat: !!(8 & Ri),
          multiPart: !!(16 & Ri)
        };
      ui.value = 8;
      const mi = {};
      let li = !0;
      for (; li;) {
        const Ui = ti(ii.buffer, ui);
        if (Ui) {
          const Ri = ti(ii.buffer, ui),
            Wi = Ei(ii, ui, Ri, qi(ii, ui));
          void 0 === Wi ? ei.d.Warn(`Unknown header attribute type ${Ri}'.`) : mi[Ui] = Wi
        } else li = !1
      }
      if (0 != (-5 & Ri)) throw new Error("Unsupported file format");
      return {
        version: Ui,
        spec: Wi,
        ...mi
      }
    }
    const ci = 32768,
      oi = 65535;

    function Fi(ii, ui, Ui, ei, Ri) {
      for (; Ui < ii;) ui = ui << 8 | ki(ei, Ri), Ui += 8;
      return {
        l: ui >> (Ui -= ii) & (1 << ii) - 1,
        c: ui,
        lc: Ui
      }
    }

    function xi(ii, ui, Ui, ei) {
      return {
        c: ii = ii << 8 | ki(Ui, ei),
        lc: ui += 8
      }
    }

    function ai(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
      if (ii == ui) {
        if (ei < 8) {
          const ii = xi(Ui, ei, Ri, Wi);
          Ui = ii.c, ei = ii.lc
        }
        let ii = Ui >> (ei -= 8);
        if (ii = new Uint8Array([ii])[0], li.value + ii > Gi) return null;
        const ui = mi[li.value - 1];
        for (; ii-- > 0;) mi[li.value++] = ui
      } else {
        if (!(li.value < Gi)) return null;
        mi[li.value++] = ii
      }
      return {
        c: Ui,
        lc: ei
      }
    }
    const Ai = new Array(59);

    function Mi(ii, ui, Ui, ei, Ri, Wi) {
      const mi = ui;
      let li = 0,
        Gi = 0;
      for (; ei <= Ri; ei++) {
        if (mi.value - ui.value > Ui) return;
        let Ii = Fi(6, li, Gi, ii, mi);
        const vi = Ii.l;
        if (li = Ii.c, Gi = Ii.lc, Wi[ei] = vi, vi == Yi) {
          if (mi.value - ui.value > Ui) throw new Error("Error in HufUnpackEncTable");
          Ii = Fi(8, li, Gi, ii, mi);
          let vi = Ii.l + di;
          if (li = Ii.c, Gi = Ii.lc, ei + vi > Ri + 1) throw new Error("Error in HufUnpackEncTable");
          for (; vi--;) Wi[ei++] = 0;
          ei--
        } else if (vi >= zi) {
          let ii = vi - zi + 2;
          if (ei + ii > Ri + 1) throw new Error("Error in HufUnpackEncTable");
          for (; ii--;) Wi[ei++] = 0;
          ei--
        }
      }! function(ii) {
        for (let Ui = 0; Ui <= 58; ++Ui) Ai[Ui] = 0;
        for (let Ui = 0; Ui < Zi; ++Ui) Ai[ii[Ui]] += 1;
        let ui = 0;
        for (let Ui = 58; Ui > 0; --Ui) {
          const ii = ui + Ai[Ui] >> 1;
          Ai[Ui] = ui, ui = ii
        }
        for (let Ui = 0; Ui < Zi; ++Ui) {
          const ui = ii[Ui];
          ui > 0 && (ii[Ui] = ui | Ai[ui]++ << 6)
        }
      }(Wi)
    }

    function bi(ii) {
      return 63 & ii
    }

    function Ji(ii) {
      return ii >> 6
    }

    function wi(ii, ui, Ui, ei, Ri, Wi) {
      const mi = Ui.value,
        li = qi(ui, Ui),
        Gi = qi(ui, Ui);
      Ui.value += 4;
      const Ii = qi(ui, Ui);
      if (Ui.value += 4, li < 0 || li >= Zi || Gi < 0 || Gi >= Zi) throw new Error("Wrong HUF_ENCSIZE");
      const vi = new Array(Zi),
        Si = new Array(Xi);
      ! function(ii) {
        for (let ui = 0; ui < Xi; ui++) ii[ui] = {}, ii[ui].len = 0, ii[ui].lit = 0, ii[ui].p = null
      }(Si);
      if (Mi(ii, Ui, ei - (Ui.value - mi), li, Gi, vi), Ii > 8 * (ei - (Ui.value - mi))) throw new Error("Wrong hufUncompress");
      ! function(ii, ui, Ui, ei) {
        for (; ui <= Ui; ui++) {
          const Ui = Ji(ii[ui]),
            Ri = bi(ii[ui]);
          if (Ui >> Ri) throw new Error("Invalid table entry");
          if (Ri > Di) {
            const ii = ei[Ui >> Ri - Di];
            if (ii.len) throw new Error("Invalid table entry");
            if (ii.lit++, ii.p) {
              const ui = ii.p;
              ii.p = new Array(ii.lit);
              for (let Ui = 0; Ui < ii.lit - 1; ++Ui) ii.p[Ui] = ui[Ui]
            } else ii.p = new Array(1);
            ii.p[ii.lit - 1] = ui
          } else if (Ri) {
            let ii = 0;
            for (let Wi = 1 << Di - Ri; Wi > 0; Wi--) {
              const Wi = ei[(Ui << Di - Ri) + ii];
              if (Wi.len || Wi.p) throw new Error("Invalid table entry");
              Wi.len = Ri, Wi.lit = ui, ii++
            }
          }
        }
      }(vi, li, Gi, Si),
      function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        let Ii = 0,
          vi = 0;
        const Si = mi,
          Pi = Math.trunc(ei.value + (Ri + 7) / 8);
        for (; ei.value < Pi;) {
          let Ri = xi(Ii, vi, Ui, ei);
          for (Ii = Ri.c, vi = Ri.lc; vi >= Di;) {
            const mi = ui[Ii >> vi - Di & Qi];
            if (mi.len) {
              vi -= mi.len;
              const ii = ai(mi.lit, Wi, Ii, vi, Ui, ei, li, Gi, Si);
              ii && (Ii = ii.c, vi = ii.lc)
            } else {
              if (!mi.p) throw new Error("hufDecode issues");
              let ui;
              for (ui = 0; ui < mi.lit; ui++) {
                const Di = bi(ii[mi.p[ui]]);
                for (; vi < Di && ei.value < Pi;) Ri = xi(Ii, vi, Ui, ei), Ii = Ri.c, vi = Ri.lc;
                if (vi >= Di && Ji(ii[mi.p[ui]]) == (Ii >> vi - Di & (1 << Di) - 1)) {
                  vi -= Di;
                  const ii = ai(mi.p[ui], Wi, Ii, vi, Ui, ei, li, Gi, Si);
                  ii && (Ii = ii.c, vi = ii.lc);
                  break
                }
              }
              if (ui == mi.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Zi = 8 - Ri & 7;
        for (Ii >>= Zi, vi -= Zi; vi > 0;) {
          const ii = ui[Ii << Di - vi & Qi];
          if (!ii.len) throw new Error("HufDecode issues");
          {
            vi -= ii.len;
            const ui = ai(ii.lit, Wi, Ii, vi, Ui, ei, li, Gi, Si);
            ui && (Ii = ui.c, vi = ui.lc)
          }
        }
      }(vi, Si, ii, Ui, Ii, Gi, Wi, Ri, {
        value: 0
      })
    }

    function Bi(ii) {
      return 65535 & ii
    }

    function Li(ii) {
      const ui = Bi(ii);
      return ui > 32767 ? ui - 65536 : ui
    }

    function Ci(ii, ui) {
      const Ui = Li(ii),
        ei = Li(ui),
        Ri = Ui + (1 & ei) + (ei >> 1);
      return {
        a: Ri,
        b: Ri - ei
      }
    }

    function iu(ii, ui) {
      const Ui = Bi(ii),
        ei = Bi(ui),
        Ri = Ui - (ei >> 1) & oi;
      return {
        a: ei + Ri - ci & oi,
        b: Ri
      }
    }

    function uu(ii, ui, Ui, ei, Ri, Wi, mi) {
      const li = mi < 16384,
        Gi = Ui > Ri ? Ri : Ui;
      let Ii, vi, Si = 1;
      for (; Si <= Gi;) Si <<= 1;
      for (Si >>= 1, Ii = Si, Si >>= 1; Si >= 1;) {
        vi = 0;
        const mi = vi + Wi * (Ri - Ii),
          Gi = Wi * Si,
          Pi = Wi * Ii,
          Di = ei * Si,
          Zi = ei * Ii;
        let Xi, Qi, zi, Yi;
        for (; vi <= mi; vi += Pi) {
          let Ri = vi;
          const Wi = vi + ei * (Ui - Ii);
          for (; Ri <= Wi; Ri += Zi) {
            const Ui = Ri + Di,
              ei = Ri + Gi,
              Wi = ei + Di;
            if (li) {
              let mi = Ci(ii[Ri + ui], ii[ei + ui]);
              Xi = mi.a, zi = mi.b, mi = Ci(ii[Ui + ui], ii[Wi + ui]), Qi = mi.a, Yi = mi.b, mi = Ci(Xi, Qi), ii[Ri + ui] = mi.a, ii[Ui + ui] = mi.b, mi = Ci(zi, Yi), ii[ei + ui] = mi.a, ii[Wi + ui] = mi.b
            } else {
              let mi = iu(ii[Ri + ui], ii[ei + ui]);
              Xi = mi.a, zi = mi.b, mi = iu(ii[Ui + ui], ii[Wi + ui]), Qi = mi.a, Yi = mi.b, mi = iu(Xi, Qi), ii[Ri + ui] = mi.a, ii[Ui + ui] = mi.b, mi = iu(zi, Yi), ii[ei + ui] = mi.a, ii[Wi + ui] = mi.b
            }
          }
          if (Ui & Si) {
            const Ui = Ri + Gi;
            let ei;
            ei = li ? Ci(ii[Ri + ui], ii[Ui + ui]) : iu(ii[Ri + ui], ii[Ui + ui]), Xi = ei.a, ii[Ui + ui] = ei.b, ii[Ri + ui] = Xi
          }
        }
        if (Ri & Si) {
          let Ri = vi;
          const Wi = vi + ei * (Ui - Ii);
          for (; Ri <= Wi; Ri += Zi) {
            const Ui = Ri + Di;
            let ei;
            ei = li ? Ci(ii[Ri + ui], ii[Ui + ui]) : iu(ii[Ri + ui], ii[Ui + ui]), Xi = ei.a, ii[Ui + ui] = ei.b, ii[Ri + ui] = Xi
          }
        }
        Ii = Si, Si >>= 1
      }
      return vi
    }

    function Uu(ii) {
      return new DataView(ii.array.buffer, ii.offset.value, ii.size)
    }

    function eu(ii) {
      const ui = ii.viewer.buffer.slice(ii.offset.value, ii.offset.value + ii.size),
        Ui = new Uint8Array(function(ii) {
          let ui = ii.byteLength;
          const Ui = [];
          let ei = 0;
          const Ri = new DataView(ii);
          for (; ui > 0;) {
            const ii = Ri.getInt8(ei++);
            if (ii < 0) {
              const Wi = -ii;
              ui -= Wi + 1;
              for (let ii = 0; ii < Wi; ii++) Ui.push(Ri.getUint8(ei++))
            } else {
              const Wi = ii;
              ui -= 2;
              const mi = Ri.getUint8(ei++);
              for (let ii = 0; ii < Wi + 1; ii++) Ui.push(mi)
            }
          }
          return Ui
        }(ui)),
        ei = new Uint8Array(Ui.length);
      return fi(Ui), Ni(Ui, ei), new DataView(ei.buffer)
    }

    function Ru(ii) {
      const ui = ii.array.slice(ii.offset.value, ii.offset.value + ii.size),
        Ui = fflate.unzlibSync(ui),
        ei = new Uint8Array(Ui.length);
      return fi(Ui), Ni(Ui, ei), new DataView(ei.buffer)
    }

    function Wu(ii) {
      const ui = ii.array.slice(ii.offset.value, ii.offset.value + ii.size),
        Ui = fflate.unzlibSync(ui),
        ei = ii.lines * ii.channels * ii.width,
        Ri = 1 == ii.type ? new Uint16Array(ei) : new Uint32Array(ei);
      let Wi = 0,
        mi = 0;
      const li = new Array(4);
      for (let Gi = 0; Gi < ii.lines; Gi++)
        for (let ui = 0; ui < ii.channels; ui++) {
          let ui = 0;
          switch (ii.type) {
            case 1:
              li[0] = Wi, li[1] = li[0] + ii.width, Wi = li[1] + ii.width;
              for (let ei = 0; ei < ii.width; ++ei) {
                ui += Ui[li[0]++] << 8 | Ui[li[1]++], Ri[mi] = ui, mi++
              }
              break;
            case 2:
              li[0] = Wi, li[1] = li[0] + ii.width, li[2] = li[1] + ii.width, Wi = li[2] + ii.width;
              for (let ei = 0; ei < ii.width; ++ei) {
                ui += Ui[li[0]++] << 24 | Ui[li[1]++] << 16 | Ui[li[2]++] << 8, Ri[mi] = ui, mi++
              }
          }
        }
      return new DataView(Ri.buffer)
    }

    function mu(ii) {
      const ui = ii.viewer,
        Ui = {
          value: ii.offset.value
        },
        ei = new Uint16Array(ii.width * ii.scanlineBlockSize * (ii.channels * ii.type)),
        Ri = new Uint8Array(Pi);
      let Wi = 0;
      const mi = new Array(ii.channels);
      for (let Ii = 0; Ii < ii.channels; Ii++) mi[Ii] = {}, mi[Ii].start = Wi, mi[Ii].end = mi[Ii].start, mi[Ii].nx = ii.width, mi[Ii].ny = ii.lines, mi[Ii].size = ii.type, Wi += mi[Ii].nx * mi[Ii].ny * mi[Ii].size;
      const li = ri(ui, Ui),
        Gi = ri(ui, Ui);
      if (Gi >= Pi) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (li <= Gi)
        for (let Ii = 0; Ii < Gi - li + 1; Ii++) Ri[Ii + li] = gi(ui, Ui);
      const vi = new Uint16Array(Si),
        Di = function(ii, ui) {
          let Ui = 0;
          for (let Ri = 0; Ri < Si; ++Ri)(0 == Ri || ii[Ri >> 3] & 1 << (7 & Ri)) && (ui[Ui++] = Ri);
          const ei = Ui - 1;
          for (; Ui < Si;) ui[Ui++] = 0;
          return ei
        }(Ri, vi),
        Zi = qi(ui, Ui);
      wi(ii.array, ui, Ui, Zi, ei, Wi);
      for (let Ii = 0; Ii < ii.channels; ++Ii) {
        const ii = mi[Ii];
        for (let ui = 0; ui < mi[Ii].size; ++ui) uu(ei, ii.start + ui, ii.nx, ii.size, ii.ny, ii.nx * ii.size, Di)
      }! function(ii, ui, Ui) {
        for (let ei = 0; ei < Ui; ++ei) ui[ei] = ii[ui[ei]]
      }(vi, ei, Wi);
      let Xi = 0;
      const Qi = new Uint8Array(ei.buffer.byteLength);
      for (let Si = 0; Si < ii.lines; Si++)
        for (let ui = 0; ui < ii.channels; ui++) {
          const ii = mi[ui],
            Ui = ii.nx * ii.size,
            Ri = new Uint8Array(ei.buffer, ii.end * Ii, Ui * Ii);
          Qi.set(Ri, Xi), Xi += Ui * Ii, ii.end += Ui
        }
      return new DataView(Qi.buffer)
    }
    var lu, Gu = Ui(43552);
    ! function(ii) {
      ii[ii.Float = 0] = "Float", ii[ii.HalfFloat = 1] = "HalfFloat"
    }(lu || (lu = {}));
    class Iu {}
    async function vu(ii, ui, Ui, ei) {
      const Ri = {
        size: 0,
        viewer: ui,
        array: new Uint8Array(ui.buffer),
        offset: Ui,
        width: ii.dataWindow.xMax - ii.dataWindow.xMin + 1,
        height: ii.dataWindow.yMax - ii.dataWindow.yMin + 1,
        channels: ii.channels.length,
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
      switch (ii.compression) {
        case si.NO_COMPRESSION:
          Ri.lines = 1, Ri.uncompress = Uu;
          break;
        case si.RLE_COMPRESSION:
          Ri.lines = 1, Ri.uncompress = eu;
          break;
        case si.ZIPS_COMPRESSION:
          Ri.lines = 1, Ri.uncompress = Ru, await Gu.f.LoadScriptAsync(Iu.FFLATEUrl);
          break;
        case si.ZIP_COMPRESSION:
          Ri.lines = 16, Ri.uncompress = Ru, await Gu.f.LoadScriptAsync(Iu.FFLATEUrl);
          break;
        case si.PIZ_COMPRESSION:
          Ri.lines = 32, Ri.uncompress = mu;
          break;
        case si.PXR24_COMPRESSION:
          Ri.lines = 16, Ri.uncompress = Wu, await Gu.f.LoadScriptAsync(Iu.FFLATEUrl);
          break;
        default:
          throw new Error(si[ii.compression] + " is unsupported")
      }
      Ri.scanlineBlockSize = Ri.lines;
      const Wi = {};
      for (const li of ii.channels) switch (li.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          Wi[li.name] = !0, Ri.type = li.pixelType
      }
      let mi = !1;
      if (Wi.R && Wi.G && Wi.B && Wi.A) Ri.outputChannels = 4, Ri.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Wi.R && Wi.G && Wi.B) mi = !0, Ri.outputChannels = 4, Ri.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (Wi.R && Wi.G) Ri.outputChannels = 2, Ri.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (Wi.R) Ri.outputChannels = 1, Ri.decodeChannels = {
        R: 0
      };
      else {
        if (!Wi.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Ri.outputChannels = 1, Ri.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Ri.type) switch (ei) {
        case lu.Float:
          Ri.getter = Vi, Ri.inputSize = Ii;
          break;
        case lu.HalfFloat:
          Ri.getter = ri, Ri.inputSize = Ii
      } else {
        if (2 !== Ri.type) throw new Error("Unsupported pixelType " + Ri.type + " for " + ii.compression);
        switch (ei) {
          case lu.Float:
            Ri.getter = ni, Ri.inputSize = li;
            break;
          case lu.HalfFloat:
            Ri.getter = Hi, Ri.inputSize = li
        }
      }
      Ri.blockCount = Ri.height / Ri.scanlineBlockSize;
      for (let li = 0; li < Ri.blockCount; li++) ji(ui, Ui);
      const Gi = Ri.width * Ri.height * Ri.outputChannels;
      switch (ei) {
        case lu.Float:
          Ri.byteArray = new Float32Array(Gi), Ri.textureType = 1, mi && Ri.byteArray.fill(1, 0, Gi);
          break;
        case lu.HalfFloat:
          Ri.byteArray = new Uint16Array(Gi), Ri.textureType = 2, mi && Ri.byteArray.fill(15360, 0, Gi);
          break;
        default:
          throw new Error("Unsupported type: " + ei)
      }
      let vi = 0;
      for (const li of ii.channels) void 0 !== Ri.decodeChannels[li.name] && (Ri.channelLineOffsets[li.name] = vi * Ri.width), vi += 2 * li.pixelType;
      return Ri.bytesPerLine = Ri.width * vi, Ri.outLineWidth = Ri.width * Ri.outputChannels, "INCREASING_Y" === ii.lineOrder ? Ri.scanOrder = ii => ii : Ri.scanOrder = ii => Ri.height - 1 - ii, 4 == Ri.outputChannels ? (Ri.format = 5, Ri.linearSpace = !0) : (Ri.format = 6, Ri.linearSpace = !1), Ri
    }

    function Su(ii, ui, Ui, ei) {
      const Ri = {
        value: 0
      };
      for (let Wi = 0; Wi < ii.height / ii.scanlineBlockSize; Wi++) {
        const mi = Ti(Ui, ei) - ui.dataWindow.yMin;
        ii.size = qi(Ui, ei), ii.lines = mi + ii.scanlineBlockSize > ii.height ? ii.height - mi : ii.scanlineBlockSize;
        const li = ii.size < ii.lines * ii.bytesPerLine && ii.uncompress ? ii.uncompress(ii) : Uu(ii);
        ei.value += ii.size;
        for (let Ui = 0; Ui < ii.scanlineBlockSize; Ui++) {
          const ei = Wi * ii.scanlineBlockSize,
            mi = Ui + ii.scanOrder(ei);
          if (mi >= ii.height) continue;
          const Gi = Ui * ii.bytesPerLine,
            Ii = (ii.height - 1 - mi) * ii.outLineWidth;
          for (let Ui = 0; Ui < ii.channels; Ui++) {
            const ei = ui.channels[Ui].name,
              Wi = ii.channelLineOffsets[ei],
              mi = ii.decodeChannels[ei];
            if (void 0 !== mi) {
              Ri.value = Gi + Wi;
              for (let ui = 0; ui < ii.width; ui++) {
                const Ui = Ii + ui * ii.outputChannels + mi;
                ii.byteArray && (ii.byteArray[Ui] = ii.getter(li, Ri))
              }
            }
          }
        }
      }
    }
    Iu.DefaultOutputType = lu.HalfFloat, Iu.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class Pu {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(ii, ui, Ui, ei, Ri) {
        throw ".exr not supported in Cube."
      }
      loadData(ii, ui, Ui) {
        const Ri = new DataView(ii.buffer),
          Wi = {
            value: 0
          },
          mi = Ki(Ri, Wi);
        vu(mi, Ri, Wi, Iu.DefaultOutputType).then((ii => {
          Su(ii, mi, Ri, Wi);
          const ei = mi.dataWindow.xMax - mi.dataWindow.xMin + 1,
            li = mi.dataWindow.yMax - mi.dataWindow.yMin + 1;
          Ui(ei, li, ui.generateMipMaps, !1, (() => {
            const Ui = ui.FX();
            ui.format = mi.format, ui.type = ii.textureType, ui.invertY = !1, ui._gammaSpace = !mi.linearSpace, ii.byteArray && Ui._uploadDataToTextureDirectly(ui, ii.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((ii => {
          ei.d.Error("Failed to load EXR texture: ", ii)
        }))
      }
    }
    async function Du(ii) {
      const ui = new DataView(ii),
        Ui = {
          value: 0
        },
        Ri = Ki(ui, Ui);
      try {
        const ii = await vu(Ri, ui, Ui, lu.Float);
        return Su(ii, Ri, ui, Ui), ii.byteArray ? {
          width: Ri.dataWindow.xMax - Ri.dataWindow.xMin + 1,
          height: Ri.dataWindow.yMax - Ri.dataWindow.yMin + 1,
          data: new Float32Array(ii.byteArray)
        } : (ei.d.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (Wi) {
        ei.d.Error("Failed to load EXR data: ", Wi)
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
for (const ii in modules) Object.freeze(modules[ii]);