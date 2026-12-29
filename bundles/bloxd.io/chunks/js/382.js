export const id = 382;
export const ids = [382];
export const modules = {
  55721: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      ReadExrDataAsync: () => ob,
      _ExrTextureLoader: () => nb
    });
    var xh = Bh(43759),
      Vh = Bh(43896),
      kh = Bh(43980);
    const Oh = 4,
      vh = 4,
      Zh = 1,
      Rh = 2,
      nh = 8,
      oh = 65536,
      Wh = oh >> 3,
      Th = 14,
      Hh = 65537,
      th = 1 << Th,
      fh = th - 1,
      Xh = 59,
      Kh = 63,
      mh = 2 + Kh - Xh;
    var wh, lh;

    function Ch(hh, bh) {
      const Bh = new Uint8Array(hh);
      let xh = 0;
      for (; 0 != Bh[bh.value + xh];) xh += 1;
      const Vh = (new TextDecoder).decode(Bh.slice(bh.value, bh.value + xh));
      return bh.value = bh.value + xh + 1, Vh
    }

    function ih(hh, bh) {
      const Bh = hh.getInt32(bh.value, !0);
      return bh.value += Oh, Bh
    }

    function Yh(hh, bh) {
      const Bh = hh.getUint32(bh.value, !0);
      return bh.value += Oh, Bh
    }

    function Qh(hh, bh) {
      const Bh = hh.getUint8(bh.value);
      return bh.value += Zh, Bh
    }

    function Lh(hh, bh) {
      const Bh = hh.getUint16(bh.value, !0);
      return bh.value += Rh, Bh
    }

    function ph(hh, bh) {
      const Bh = hh[bh.value];
      return bh.value += Zh, Bh
    }

    function dh(hh, bh) {
      let Bh;
      return Bh = "getBigInt64" in DataView.prototype ? Number(hh.getBigInt64(bh.value, !0)) : hh.getUint32(bh.value + 4, !0) + Number(hh.getUint32(bh.value, !0) << 32), bh.value += nh, Bh
    }

    function Ih(hh, bh) {
      const Bh = hh.getFloat32(bh.value, !0);
      return bh.value += vh, Bh
    }

    function Jh(hh, bh) {
      return (0, kh.e)(Lh(hh, bh))
    }

    function Sh(hh, bh) {
      return (0, kh.j)((0, Vh.c)(Ih(hh, bh), -kh.i, kh.i))
    }

    function ah(hh, bh, Bh, xh) {
      switch (Bh) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(hh, bh, Bh) {
            const xh = (new TextDecoder).decode(new Uint8Array(hh).slice(bh.value, bh.value + Bh));
            return bh.value = bh.value + Bh, xh
          }(hh.buffer, bh, xh);
        case "chlist":
          return function(hh, bh, Bh) {
            const xh = bh.value,
              Vh = [];
            for (; bh.value < xh + Bh - 1;) {
              const Bh = Ch(hh.buffer, bh),
                xh = ih(hh, bh),
                kh = Qh(hh, bh);
              bh.value += 3;
              const Oh = ih(hh, bh),
                vh = ih(hh, bh);
              Vh.push({
                name: Bh,
                pixelType: xh,
                pLinear: kh,
                xSampling: Oh,
                ySampling: vh
              })
            }
            return bh.value += 1, Vh
          }(hh, bh, xh);
        case "chromaticities":
          return function(hh, bh) {
            return {
              redX: Ih(hh, bh),
              redY: Ih(hh, bh),
              greenX: Ih(hh, bh),
              greenY: Ih(hh, bh),
              blueX: Ih(hh, bh),
              blueY: Ih(hh, bh),
              whiteX: Ih(hh, bh),
              whiteY: Ih(hh, bh)
            }
          }(hh, bh);
        case "compression":
          return function(hh, bh) {
            return Qh(hh, bh)
          }(hh, bh);
        case "box2i":
          return function(hh, bh) {
            return {
              xMin: ih(hh, bh),
              yMin: ih(hh, bh),
              xMax: ih(hh, bh),
              yMax: ih(hh, bh)
            }
          }(hh, bh);
        case "lineOrder":
          return function(hh, bh) {
            const Bh = Qh(hh, bh);
            return lh[Bh]
          }(hh, bh);
        case "float":
          return Ih(hh, bh);
        case "v2f":
          return function(hh, bh) {
            return [Ih(hh, bh), Ih(hh, bh)]
          }(hh, bh);
        case "v3f":
          return function(hh, bh) {
            return [Ih(hh, bh), Ih(hh, bh), Ih(hh, bh)]
          }(hh, bh);
        case "int":
          return ih(hh, bh);
        case "rational":
          return function(hh, bh) {
            return [ih(hh, bh), Yh(hh, bh)]
          }(hh, bh);
        case "timecode":
          return function(hh, bh) {
            return [Yh(hh, bh), Yh(hh, bh)]
          }(hh, bh);
        case "preview":
          return bh.value += xh, "skipped";
        default:
          return void(bh.value += xh)
      }
    }

    function Nh(hh) {
      for (let bh = 1; bh < hh.length; bh++) {
        const Bh = hh[bh - 1] + hh[bh] - 128;
        hh[bh] = Bh
      }
    }

    function gh(hh, bh) {
      let Bh = 0,
        xh = Math.floor((hh.length + 1) / 2),
        Vh = 0;
      const kh = hh.length - 1;
      for (; !(Vh > kh) && (bh[Vh++] = hh[Bh++], !(Vh > kh));) bh[Vh++] = hh[xh++]
    }! function(hh) {
      hh[hh.NO_COMPRESSION = 0] = "NO_COMPRESSION", hh[hh.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", hh[hh.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", hh[hh.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", hh[hh.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", hh[hh.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(wh || (wh = {})),
    function(hh) {
      hh[hh.INCREASING_Y = 0] = "INCREASING_Y", hh[hh.DECREASING_Y = 1] = "DECREASING_Y"
    }(lh || (lh = {}));
    const Fh = 20000630;

    function sh(hh, bh) {
      if (hh.getUint32(0, !0) != Fh) throw new Error("Incorrect OpenEXR format");
      const Bh = hh.getUint8(4),
        Vh = hh.getUint8(5),
        kh = {
          singleTile: !!(2 & Vh),
          longName: !!(4 & Vh),
          deepFormat: !!(8 & Vh),
          multiPart: !!(16 & Vh)
        };
      bh.value = 8;
      const Oh = {};
      let vh = !0;
      for (; vh;) {
        const Bh = Ch(hh.buffer, bh);
        if (Bh) {
          const Vh = Ch(hh.buffer, bh),
            kh = ah(hh, bh, Vh, Yh(hh, bh));
          void 0 === kh ? xh.c.Warn(`Unknown header attribute type ${Vh}'.`) : Oh[Bh] = kh
        } else vh = !1
      }
      if (0 != (-5 & Vh)) throw new Error("Unsupported file format");
      return {
        version: Bh,
        spec: kh,
        ...Oh
      }
    }
    const qh = 32768,
      zh = 65535;

    function ch(hh, bh, Bh, xh, Vh) {
      for (; Bh < hh;) bh = bh << 8 | ph(xh, Vh), Bh += 8;
      return {
        l: bh >> (Bh -= hh) & (1 << hh) - 1,
        c: bh,
        lc: Bh
      }
    }

    function Dh(hh, bh, Bh, xh) {
      return {
        c: hh = hh << 8 | ph(Bh, xh),
        lc: bh += 8
      }
    }

    function jh(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
      if (hh == bh) {
        if (xh < 8) {
          const hh = Dh(Bh, xh, Vh, kh);
          Bh = hh.c, xh = hh.lc
        }
        let hh = Bh >> (xh -= 8);
        if (hh = new Uint8Array([hh])[0], vh.value + hh > Zh) return null;
        const bh = Oh[vh.value - 1];
        for (; hh-- > 0;) Oh[vh.value++] = bh
      } else {
        if (!(vh.value < Zh)) return null;
        Oh[vh.value++] = hh
      }
      return {
        c: Bh,
        lc: xh
      }
    }
    const eh = new Array(59);

    function Gh(hh, bh, Bh, xh, Vh, kh) {
      const Oh = bh;
      let vh = 0,
        Zh = 0;
      for (; xh <= Vh; xh++) {
        if (Oh.value - bh.value > Bh) return;
        let Rh = ch(6, vh, Zh, hh, Oh);
        const nh = Rh.l;
        if (vh = Rh.c, Zh = Rh.lc, kh[xh] = nh, nh == Kh) {
          if (Oh.value - bh.value > Bh) throw new Error("Error in HufUnpackEncTable");
          Rh = ch(8, vh, Zh, hh, Oh);
          let nh = Rh.l + mh;
          if (vh = Rh.c, Zh = Rh.lc, xh + nh > Vh + 1) throw new Error("Error in HufUnpackEncTable");
          for (; nh--;) kh[xh++] = 0;
          xh--
        } else if (nh >= Xh) {
          let hh = nh - Xh + 2;
          if (xh + hh > Vh + 1) throw new Error("Error in HufUnpackEncTable");
          for (; hh--;) kh[xh++] = 0;
          xh--
        }
      }! function(hh) {
        for (let Bh = 0; Bh <= 58; ++Bh) eh[Bh] = 0;
        for (let Bh = 0; Bh < Hh; ++Bh) eh[hh[Bh]] += 1;
        let bh = 0;
        for (let Bh = 58; Bh > 0; --Bh) {
          const hh = bh + eh[Bh] >> 1;
          eh[Bh] = bh, bh = hh
        }
        for (let Bh = 0; Bh < Hh; ++Bh) {
          const bh = hh[Bh];
          bh > 0 && (hh[Bh] = bh | eh[bh]++ << 6)
        }
      }(kh)
    }

    function yh(hh) {
      return 63 & hh
    }

    function Ph(hh) {
      return hh >> 6
    }

    function rh(hh, bh, Bh, xh, Vh, kh) {
      const Oh = Bh.value,
        vh = Yh(bh, Bh),
        Zh = Yh(bh, Bh);
      Bh.value += 4;
      const Rh = Yh(bh, Bh);
      if (Bh.value += 4, vh < 0 || vh >= Hh || Zh < 0 || Zh >= Hh) throw new Error("Wrong HUF_ENCSIZE");
      const nh = new Array(Hh),
        oh = new Array(th);
      ! function(hh) {
        for (let bh = 0; bh < th; bh++) hh[bh] = {}, hh[bh].len = 0, hh[bh].lit = 0, hh[bh].p = null
      }(oh);
      if (Gh(hh, Bh, xh - (Bh.value - Oh), vh, Zh, nh), Rh > 8 * (xh - (Bh.value - Oh))) throw new Error("Wrong hufUncompress");
      ! function(hh, bh, Bh, xh) {
        for (; bh <= Bh; bh++) {
          const Bh = Ph(hh[bh]),
            Vh = yh(hh[bh]);
          if (Bh >> Vh) throw new Error("Invalid table entry");
          if (Vh > Th) {
            const hh = xh[Bh >> Vh - Th];
            if (hh.len) throw new Error("Invalid table entry");
            if (hh.lit++, hh.p) {
              const bh = hh.p;
              hh.p = new Array(hh.lit);
              for (let Bh = 0; Bh < hh.lit - 1; ++Bh) hh.p[Bh] = bh[Bh]
            } else hh.p = new Array(1);
            hh.p[hh.lit - 1] = bh
          } else if (Vh) {
            let hh = 0;
            for (let kh = 1 << Th - Vh; kh > 0; kh--) {
              const kh = xh[(Bh << Th - Vh) + hh];
              if (kh.len || kh.p) throw new Error("Invalid table entry");
              kh.len = Vh, kh.lit = bh, hh++
            }
          }
        }
      }(nh, vh, Zh, oh),
      function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        let Rh = 0,
          nh = 0;
        const oh = Oh,
          Wh = Math.trunc(xh.value + (Vh + 7) / 8);
        for (; xh.value < Wh;) {
          let Vh = Dh(Rh, nh, Bh, xh);
          for (Rh = Vh.c, nh = Vh.lc; nh >= Th;) {
            const Oh = bh[Rh >> nh - Th & fh];
            if (Oh.len) {
              nh -= Oh.len;
              const hh = jh(Oh.lit, kh, Rh, nh, Bh, xh, vh, Zh, oh);
              hh && (Rh = hh.c, nh = hh.lc)
            } else {
              if (!Oh.p) throw new Error("hufDecode issues");
              let bh;
              for (bh = 0; bh < Oh.lit; bh++) {
                const Th = yh(hh[Oh.p[bh]]);
                for (; nh < Th && xh.value < Wh;) Vh = Dh(Rh, nh, Bh, xh), Rh = Vh.c, nh = Vh.lc;
                if (nh >= Th && Ph(hh[Oh.p[bh]]) == (Rh >> nh - Th & (1 << Th) - 1)) {
                  nh -= Th;
                  const hh = jh(Oh.p[bh], kh, Rh, nh, Bh, xh, vh, Zh, oh);
                  hh && (Rh = hh.c, nh = hh.lc);
                  break
                }
              }
              if (bh == Oh.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const Hh = 8 - Vh & 7;
        for (Rh >>= Hh, nh -= Hh; nh > 0;) {
          const hh = bh[Rh << Th - nh & fh];
          if (!hh.len) throw new Error("HufDecode issues");
          {
            nh -= hh.len;
            const bh = jh(hh.lit, kh, Rh, nh, Bh, xh, vh, Zh, oh);
            bh && (Rh = bh.c, nh = bh.lc)
          }
        }
      }(nh, oh, hh, Bh, Rh, Zh, kh, Vh, {
        value: 0
      })
    }

    function Uh(hh) {
      return 65535 & hh
    }

    function Ah(hh) {
      const bh = Uh(hh);
      return bh > 32767 ? bh - 65536 : bh
    }

    function Mh(hh, bh) {
      const Bh = Ah(hh),
        xh = Ah(bh),
        Vh = Bh + (1 & xh) + (xh >> 1);
      return {
        a: Vh,
        b: Vh - xh
      }
    }

    function Eh(hh, bh) {
      const Bh = Uh(hh),
        xh = Uh(bh),
        Vh = Bh - (xh >> 1) & zh;
      return {
        a: xh + Vh - qh & zh,
        b: Vh
      }
    }

    function uh(hh, bh, Bh, xh, Vh, kh, Oh) {
      const vh = Oh < 16384,
        Zh = Bh > Vh ? Vh : Bh;
      let Rh, nh, oh = 1;
      for (; oh <= Zh;) oh <<= 1;
      for (oh >>= 1, Rh = oh, oh >>= 1; oh >= 1;) {
        nh = 0;
        const Oh = nh + kh * (Vh - Rh),
          Zh = kh * oh,
          Wh = kh * Rh,
          Th = xh * oh,
          Hh = xh * Rh;
        let th, fh, Xh, Kh;
        for (; nh <= Oh; nh += Wh) {
          let Vh = nh;
          const kh = nh + xh * (Bh - Rh);
          for (; Vh <= kh; Vh += Hh) {
            const Bh = Vh + Th,
              xh = Vh + Zh,
              kh = xh + Th;
            if (vh) {
              let Oh = Mh(hh[Vh + bh], hh[xh + bh]);
              th = Oh.a, Xh = Oh.b, Oh = Mh(hh[Bh + bh], hh[kh + bh]), fh = Oh.a, Kh = Oh.b, Oh = Mh(th, fh), hh[Vh + bh] = Oh.a, hh[Bh + bh] = Oh.b, Oh = Mh(Xh, Kh), hh[xh + bh] = Oh.a, hh[kh + bh] = Oh.b
            } else {
              let Oh = Eh(hh[Vh + bh], hh[xh + bh]);
              th = Oh.a, Xh = Oh.b, Oh = Eh(hh[Bh + bh], hh[kh + bh]), fh = Oh.a, Kh = Oh.b, Oh = Eh(th, fh), hh[Vh + bh] = Oh.a, hh[Bh + bh] = Oh.b, Oh = Eh(Xh, Kh), hh[xh + bh] = Oh.a, hh[kh + bh] = Oh.b
            }
          }
          if (Bh & oh) {
            const Bh = Vh + Zh;
            let xh;
            xh = vh ? Mh(hh[Vh + bh], hh[Bh + bh]) : Eh(hh[Vh + bh], hh[Bh + bh]), th = xh.a, hh[Bh + bh] = xh.b, hh[Vh + bh] = th
          }
        }
        if (Vh & oh) {
          let Vh = nh;
          const kh = nh + xh * (Bh - Rh);
          for (; Vh <= kh; Vh += Hh) {
            const Bh = Vh + Th;
            let xh;
            xh = vh ? Mh(hh[Vh + bh], hh[Bh + bh]) : Eh(hh[Vh + bh], hh[Bh + bh]), th = xh.a, hh[Bh + bh] = xh.b, hh[Vh + bh] = th
          }
        }
        Rh = oh, oh >>= 1
      }
      return nh
    }

    function hb(hh) {
      return new DataView(hh.array.buffer, hh.offset.value, hh.size)
    }

    function bb(hh) {
      const bh = hh.viewer.buffer.slice(hh.offset.value, hh.offset.value + hh.size),
        Bh = new Uint8Array(function(hh) {
          let bh = hh.byteLength;
          const Bh = [];
          let xh = 0;
          const Vh = new DataView(hh);
          for (; bh > 0;) {
            const hh = Vh.getInt8(xh++);
            if (hh < 0) {
              const kh = -hh;
              bh -= kh + 1;
              for (let hh = 0; hh < kh; hh++) Bh.push(Vh.getUint8(xh++))
            } else {
              const kh = hh;
              bh -= 2;
              const Oh = Vh.getUint8(xh++);
              for (let hh = 0; hh < kh + 1; hh++) Bh.push(Oh)
            }
          }
          return Bh
        }(bh)),
        xh = new Uint8Array(Bh.length);
      return Nh(Bh), gh(Bh, xh), new DataView(xh.buffer)
    }

    function Bb(hh) {
      const bh = hh.array.slice(hh.offset.value, hh.offset.value + hh.size),
        Bh = fflate.unzlibSync(bh),
        xh = new Uint8Array(Bh.length);
      return Nh(Bh), gh(Bh, xh), new DataView(xh.buffer)
    }

    function xb(hh) {
      const bh = hh.array.slice(hh.offset.value, hh.offset.value + hh.size),
        Bh = fflate.unzlibSync(bh),
        xh = hh.lines * hh.channels * hh.width,
        Vh = 1 == hh.type ? new Uint16Array(xh) : new Uint32Array(xh);
      let kh = 0,
        Oh = 0;
      const vh = new Array(4);
      for (let Zh = 0; Zh < hh.lines; Zh++)
        for (let bh = 0; bh < hh.channels; bh++) {
          let bh = 0;
          switch (hh.type) {
            case 1:
              vh[0] = kh, vh[1] = vh[0] + hh.width, kh = vh[1] + hh.width;
              for (let xh = 0; xh < hh.width; ++xh) {
                bh += Bh[vh[0]++] << 8 | Bh[vh[1]++], Vh[Oh] = bh, Oh++
              }
              break;
            case 2:
              vh[0] = kh, vh[1] = vh[0] + hh.width, vh[2] = vh[1] + hh.width, kh = vh[2] + hh.width;
              for (let xh = 0; xh < hh.width; ++xh) {
                bh += Bh[vh[0]++] << 24 | Bh[vh[1]++] << 16 | Bh[vh[2]++] << 8, Vh[Oh] = bh, Oh++
              }
          }
        }
      return new DataView(Vh.buffer)
    }

    function Vb(hh) {
      const bh = hh.viewer,
        Bh = {
          value: hh.offset.value
        },
        xh = new Uint16Array(hh.width * hh.scanlineBlockSize * (hh.channels * hh.type)),
        Vh = new Uint8Array(Wh);
      let kh = 0;
      const Oh = new Array(hh.channels);
      for (let Rh = 0; Rh < hh.channels; Rh++) Oh[Rh] = {}, Oh[Rh].start = kh, Oh[Rh].end = Oh[Rh].start, Oh[Rh].nx = hh.width, Oh[Rh].ny = hh.lines, Oh[Rh].size = hh.type, kh += Oh[Rh].nx * Oh[Rh].ny * Oh[Rh].size;
      const vh = Lh(bh, Bh),
        Zh = Lh(bh, Bh);
      if (Zh >= Wh) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (vh <= Zh)
        for (let Rh = 0; Rh < Zh - vh + 1; Rh++) Vh[Rh + vh] = Qh(bh, Bh);
      const nh = new Uint16Array(oh),
        Th = function(hh, bh) {
          let Bh = 0;
          for (let Vh = 0; Vh < oh; ++Vh)(0 == Vh || hh[Vh >> 3] & 1 << (7 & Vh)) && (bh[Bh++] = Vh);
          const xh = Bh - 1;
          for (; Bh < oh;) bh[Bh++] = 0;
          return xh
        }(Vh, nh),
        Hh = Yh(bh, Bh);
      rh(hh.array, bh, Bh, Hh, xh, kh);
      for (let Rh = 0; Rh < hh.channels; ++Rh) {
        const hh = Oh[Rh];
        for (let bh = 0; bh < Oh[Rh].size; ++bh) uh(xh, hh.start + bh, hh.nx, hh.size, hh.ny, hh.nx * hh.size, Th)
      }! function(hh, bh, Bh) {
        for (let xh = 0; xh < Bh; ++xh) bh[xh] = hh[bh[xh]]
      }(nh, xh, kh);
      let th = 0;
      const fh = new Uint8Array(xh.buffer.byteLength);
      for (let oh = 0; oh < hh.lines; oh++)
        for (let bh = 0; bh < hh.channels; bh++) {
          const hh = Oh[bh],
            Bh = hh.nx * hh.size,
            Vh = new Uint8Array(xh.buffer, hh.end * Rh, Bh * Rh);
          fh.set(Vh, th), th += Bh * Rh, hh.end += Bh
        }
      return new DataView(fh.buffer)
    }
    var kb, Ob = Bh(43999);
    ! function(hh) {
      hh[hh.Float = 0] = "Float", hh[hh.HalfFloat = 1] = "HalfFloat"
    }(kb || (kb = {}));
    class vb {}
    async function Zb(hh, bh, Bh, xh) {
      const Vh = {
        size: 0,
        viewer: bh,
        array: new Uint8Array(bh.buffer),
        offset: Bh,
        width: hh.dataWindow.xMax - hh.dataWindow.xMin + 1,
        height: hh.dataWindow.yMax - hh.dataWindow.yMin + 1,
        channels: hh.channels.length,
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
      switch (hh.compression) {
        case wh.NO_COMPRESSION:
          Vh.lines = 1, Vh.uncompress = hb;
          break;
        case wh.RLE_COMPRESSION:
          Vh.lines = 1, Vh.uncompress = bb;
          break;
        case wh.ZIPS_COMPRESSION:
          Vh.lines = 1, Vh.uncompress = Bb, await Ob.h.LoadScriptAsync(vb.FFLATEUrl);
          break;
        case wh.ZIP_COMPRESSION:
          Vh.lines = 16, Vh.uncompress = Bb, await Ob.h.LoadScriptAsync(vb.FFLATEUrl);
          break;
        case wh.PIZ_COMPRESSION:
          Vh.lines = 32, Vh.uncompress = Vb;
          break;
        case wh.PXR24_COMPRESSION:
          Vh.lines = 16, Vh.uncompress = xb, await Ob.h.LoadScriptAsync(vb.FFLATEUrl);
          break;
        default:
          throw new Error(wh[hh.compression] + " is unsupported")
      }
      Vh.scanlineBlockSize = Vh.lines;
      const kh = {};
      for (const vh of hh.channels) switch (vh.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          kh[vh.name] = !0, Vh.type = vh.pixelType
      }
      let Oh = !1;
      if (kh.R && kh.G && kh.B && kh.A) Vh.outputChannels = 4, Vh.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (kh.R && kh.G && kh.B) Oh = !0, Vh.outputChannels = 4, Vh.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (kh.R && kh.G) Vh.outputChannels = 2, Vh.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (kh.R) Vh.outputChannels = 1, Vh.decodeChannels = {
        R: 0
      };
      else {
        if (!kh.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        Vh.outputChannels = 1, Vh.decodeChannels = {
          Y: 0
        }
      }
      if (1 === Vh.type) switch (xh) {
        case kb.Float:
          Vh.getter = Jh, Vh.inputSize = Rh;
          break;
        case kb.HalfFloat:
          Vh.getter = Lh, Vh.inputSize = Rh
      } else {
        if (2 !== Vh.type) throw new Error("Unsupported pixelType " + Vh.type + " for " + hh.compression);
        switch (xh) {
          case kb.Float:
            Vh.getter = Ih, Vh.inputSize = vh;
            break;
          case kb.HalfFloat:
            Vh.getter = Sh, Vh.inputSize = vh
        }
      }
      Vh.blockCount = Vh.height / Vh.scanlineBlockSize;
      for (let vh = 0; vh < Vh.blockCount; vh++) dh(bh, Bh);
      const Zh = Vh.width * Vh.height * Vh.outputChannels;
      switch (xh) {
        case kb.Float:
          Vh.byteArray = new Float32Array(Zh), Vh.textureType = 1, Oh && Vh.byteArray.fill(1, 0, Zh);
          break;
        case kb.HalfFloat:
          Vh.byteArray = new Uint16Array(Zh), Vh.textureType = 2, Oh && Vh.byteArray.fill(15360, 0, Zh);
          break;
        default:
          throw new Error("Unsupported type: " + xh)
      }
      let nh = 0;
      for (const vh of hh.channels) void 0 !== Vh.decodeChannels[vh.name] && (Vh.channelLineOffsets[vh.name] = nh * Vh.width), nh += 2 * vh.pixelType;
      return Vh.bytesPerLine = Vh.width * nh, Vh.outLineWidth = Vh.width * Vh.outputChannels, "INCREASING_Y" === hh.lineOrder ? Vh.scanOrder = hh => hh : Vh.scanOrder = hh => Vh.height - 1 - hh, 4 == Vh.outputChannels ? (Vh.format = 5, Vh.linearSpace = !0) : (Vh.format = 6, Vh.linearSpace = !1), Vh
    }

    function Rb(hh, bh, Bh, xh) {
      const Vh = {
        value: 0
      };
      for (let kh = 0; kh < hh.height / hh.scanlineBlockSize; kh++) {
        const Oh = ih(Bh, xh) - bh.dataWindow.yMin;
        hh.size = Yh(Bh, xh), hh.lines = Oh + hh.scanlineBlockSize > hh.height ? hh.height - Oh : hh.scanlineBlockSize;
        const vh = hh.size < hh.lines * hh.bytesPerLine && hh.uncompress ? hh.uncompress(hh) : hb(hh);
        xh.value += hh.size;
        for (let Bh = 0; Bh < hh.scanlineBlockSize; Bh++) {
          const xh = kh * hh.scanlineBlockSize,
            Oh = Bh + hh.scanOrder(xh);
          if (Oh >= hh.height) continue;
          const Zh = Bh * hh.bytesPerLine,
            Rh = (hh.height - 1 - Oh) * hh.outLineWidth;
          for (let Bh = 0; Bh < hh.channels; Bh++) {
            const xh = bh.channels[Bh].name,
              kh = hh.channelLineOffsets[xh],
              Oh = hh.decodeChannels[xh];
            if (void 0 !== Oh) {
              Vh.value = Zh + kh;
              for (let bh = 0; bh < hh.width; bh++) {
                const Bh = Rh + bh * hh.outputChannels + Oh;
                hh.byteArray && (hh.byteArray[Bh] = hh.getter(vh, Vh))
              }
            }
          }
        }
      }
    }
    vb.DefaultOutputType = kb.HalfFloat, vb.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class nb {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(hh, bh, Bh, xh, Vh) {
        throw ".exr not supported in Cube."
      }
      loadData(hh, bh, Bh) {
        const Vh = new DataView(hh.buffer),
          kh = {
            value: 0
          },
          Oh = sh(Vh, kh);
        Zb(Oh, Vh, kh, vb.DefaultOutputType).then((hh => {
          Rb(hh, Oh, Vh, kh);
          const xh = Oh.dataWindow.xMax - Oh.dataWindow.xMin + 1,
            vh = Oh.dataWindow.yMax - Oh.dataWindow.yMin + 1;
          Bh(xh, vh, bh.generateMipMaps, !1, (() => {
            const Bh = bh.NK();
            bh.format = Oh.format, bh.type = hh.textureType, bh.invertY = !1, bh._gammaSpace = !Oh.linearSpace, hh.byteArray && Bh._uploadDataToTextureDirectly(bh, hh.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((hh => {
          xh.c.Error("Failed to load EXR texture: ", hh)
        }))
      }
    }
    async function ob(hh) {
      const bh = new DataView(hh),
        Bh = {
          value: 0
        },
        Vh = sh(bh, Bh);
      try {
        const hh = await Zb(Vh, bh, Bh, kb.Float);
        return Rb(hh, Vh, bh, Bh), hh.byteArray ? {
          width: Vh.dataWindow.xMax - Vh.dataWindow.xMin + 1,
          height: Vh.dataWindow.yMax - Vh.dataWindow.yMin + 1,
          data: new Float32Array(hh.byteArray)
        } : (xh.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (kh) {
        xh.c.Error("Failed to load EXR data: ", kh)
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
for (const hh in modules) Object.freeze(modules[hh]);