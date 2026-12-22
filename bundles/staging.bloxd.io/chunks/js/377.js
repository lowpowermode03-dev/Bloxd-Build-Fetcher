export const id = 377;
export const ids = [377];
export const modules = {
  55041: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      ReadExrDataAsync: () => Mm,
      _ExrTextureLoader: () => jm
    });
    var Qk = Gk(43376),
      hk = Gk(43515),
      ck = Gk(43612);
    const xk = 4,
      Hk = 4,
      Jk = 1,
      dk = 2,
      Zk = 8,
      jk = 65536,
      Mk = jk >> 3,
      nk = 14,
      ek = 65537,
      Xk = 1 << nk,
      Uk = Xk - 1,
      gk = 59,
      lk = 63,
      pk = 2 + lk - gk;
    var qk, Ck;

    function Rk(kk, mk) {
      const Gk = new Uint8Array(kk);
      let Qk = 0;
      for (; 0 != Gk[mk.value + Qk];) Qk += 1;
      const hk = (new TextDecoder).decode(Gk.slice(mk.value, mk.value + Qk));
      return mk.value = mk.value + Qk + 1, hk
    }

    function Pk(kk, mk) {
      const Gk = kk.getInt32(mk.value, !0);
      return mk.value += xk, Gk
    }

    function Lk(kk, mk) {
      const Gk = kk.getUint32(mk.value, !0);
      return mk.value += xk, Gk
    }

    function ik(kk, mk) {
      const Gk = kk.getUint8(mk.value);
      return mk.value += Jk, Gk
    }

    function Ik(kk, mk) {
      const Gk = kk.getUint16(mk.value, !0);
      return mk.value += dk, Gk
    }

    function Tk(kk, mk) {
      const Gk = kk[mk.value];
      return mk.value += Jk, Gk
    }

    function vk(kk, mk) {
      let Gk;
      return Gk = "getBigInt64" in DataView.prototype ? Number(kk.getBigInt64(mk.value, !0)) : kk.getUint32(mk.value + 4, !0) + Number(kk.getUint32(mk.value, !0) << 32), mk.value += Zk, Gk
    }

    function Sk(kk, mk) {
      const Gk = kk.getFloat32(mk.value, !0);
      return mk.value += Hk, Gk
    }

    function uk(kk, mk) {
      return (0, ck.c)(Ik(kk, mk))
    }

    function Dk(kk, mk) {
      return (0, ck.j)((0, hk.d)(Sk(kk, mk), -ck.g, ck.g))
    }

    function ak(kk, mk, Gk, Qk) {
      switch (Gk) {
        case "string":
        case "stringvector":
        case "iccProfile":
          return function(kk, mk, Gk) {
            const Qk = (new TextDecoder).decode(new Uint8Array(kk).slice(mk.value, mk.value + Gk));
            return mk.value = mk.value + Gk, Qk
          }(kk.buffer, mk, Qk);
        case "chlist":
          return function(kk, mk, Gk) {
            const Qk = mk.value,
              hk = [];
            for (; mk.value < Qk + Gk - 1;) {
              const Gk = Rk(kk.buffer, mk),
                Qk = Pk(kk, mk),
                ck = ik(kk, mk);
              mk.value += 3;
              const xk = Pk(kk, mk),
                Hk = Pk(kk, mk);
              hk.push({
                name: Gk,
                pixelType: Qk,
                pLinear: ck,
                xSampling: xk,
                ySampling: Hk
              })
            }
            return mk.value += 1, hk
          }(kk, mk, Qk);
        case "chromaticities":
          return function(kk, mk) {
            return {
              redX: Sk(kk, mk),
              redY: Sk(kk, mk),
              greenX: Sk(kk, mk),
              greenY: Sk(kk, mk),
              blueX: Sk(kk, mk),
              blueY: Sk(kk, mk),
              whiteX: Sk(kk, mk),
              whiteY: Sk(kk, mk)
            }
          }(kk, mk);
        case "compression":
          return function(kk, mk) {
            return ik(kk, mk)
          }(kk, mk);
        case "box2i":
          return function(kk, mk) {
            return {
              xMin: Pk(kk, mk),
              yMin: Pk(kk, mk),
              xMax: Pk(kk, mk),
              yMax: Pk(kk, mk)
            }
          }(kk, mk);
        case "lineOrder":
          return function(kk, mk) {
            const Gk = ik(kk, mk);
            return Ck[Gk]
          }(kk, mk);
        case "float":
          return Sk(kk, mk);
        case "v2f":
          return function(kk, mk) {
            return [Sk(kk, mk), Sk(kk, mk)]
          }(kk, mk);
        case "v3f":
          return function(kk, mk) {
            return [Sk(kk, mk), Sk(kk, mk), Sk(kk, mk)]
          }(kk, mk);
        case "int":
          return Pk(kk, mk);
        case "rational":
          return function(kk, mk) {
            return [Pk(kk, mk), Lk(kk, mk)]
          }(kk, mk);
        case "timecode":
          return function(kk, mk) {
            return [Lk(kk, mk), Lk(kk, mk)]
          }(kk, mk);
        case "preview":
          return mk.value += Qk, "skipped";
        default:
          return void(mk.value += Qk)
      }
    }

    function wk(kk) {
      for (let mk = 1; mk < kk.length; mk++) {
        const Gk = kk[mk - 1] + kk[mk] - 128;
        kk[mk] = Gk
      }
    }

    function Ek(kk, mk) {
      let Gk = 0,
        Qk = Math.floor((kk.length + 1) / 2),
        hk = 0;
      const ck = kk.length - 1;
      for (; !(hk > ck) && (mk[hk++] = kk[Gk++], !(hk > ck));) mk[hk++] = kk[Qk++]
    }! function(kk) {
      kk[kk.NO_COMPRESSION = 0] = "NO_COMPRESSION", kk[kk.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", kk[kk.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", kk[kk.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", kk[kk.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", kk[kk.PXR24_COMPRESSION = 5] = "PXR24_COMPRESSION"
    }(qk || (qk = {})),
    function(kk) {
      kk[kk.INCREASING_Y = 0] = "INCREASING_Y", kk[kk.DECREASING_Y = 1] = "DECREASING_Y"
    }(Ck || (Ck = {}));
    const Yk = 20000630;

    function Ok(kk, mk) {
      if (kk.getUint32(0, !0) != Yk) throw new Error("Incorrect OpenEXR format");
      const Gk = kk.getUint8(4),
        hk = kk.getUint8(5),
        ck = {
          singleTile: !!(2 & hk),
          longName: !!(4 & hk),
          deepFormat: !!(8 & hk),
          multiPart: !!(16 & hk)
        };
      mk.value = 8;
      const xk = {};
      let Hk = !0;
      for (; Hk;) {
        const Gk = Rk(kk.buffer, mk);
        if (Gk) {
          const hk = Rk(kk.buffer, mk),
            ck = ak(kk, mk, hk, Lk(kk, mk));
          void 0 === ck ? Qk.c.Warn(`Unknown header attribute type ${hk}'.`) : xk[Gk] = ck
        } else Hk = !1
      }
      if (0 != (-5 & hk)) throw new Error("Unsupported file format");
      return {
        version: Gk,
        spec: ck,
        ...xk
      }
    }
    const Kk = 32768,
      bk = 65535;

    function tk(kk, mk, Gk, Qk, hk) {
      for (; Gk < kk;) mk = mk << 8 | Tk(Qk, hk), Gk += 8;
      return {
        l: mk >> (Gk -= kk) & (1 << kk) - 1,
        c: mk,
        lc: Gk
      }
    }

    function Bk(kk, mk, Gk, Qk) {
      return {
        c: kk = kk << 8 | Tk(Gk, Qk),
        lc: mk += 8
      }
    }

    function Nk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
      if (kk == mk) {
        if (Qk < 8) {
          const kk = Bk(Gk, Qk, hk, ck);
          Gk = kk.c, Qk = kk.lc
        }
        let kk = Gk >> (Qk -= 8);
        if (kk = new Uint8Array([kk])[0], Hk.value + kk > Jk) return null;
        const mk = xk[Hk.value - 1];
        for (; kk-- > 0;) xk[Hk.value++] = mk
      } else {
        if (!(Hk.value < Jk)) return null;
        xk[Hk.value++] = kk
      }
      return {
        c: Gk,
        lc: Qk
      }
    }
    const Wk = new Array(59);

    function Vk(kk, mk, Gk, Qk, hk, ck) {
      const xk = mk;
      let Hk = 0,
        Jk = 0;
      for (; Qk <= hk; Qk++) {
        if (xk.value - mk.value > Gk) return;
        let dk = tk(6, Hk, Jk, kk, xk);
        const Zk = dk.l;
        if (Hk = dk.c, Jk = dk.lc, ck[Qk] = Zk, Zk == lk) {
          if (xk.value - mk.value > Gk) throw new Error("Error in HufUnpackEncTable");
          dk = tk(8, Hk, Jk, kk, xk);
          let Zk = dk.l + pk;
          if (Hk = dk.c, Jk = dk.lc, Qk + Zk > hk + 1) throw new Error("Error in HufUnpackEncTable");
          for (; Zk--;) ck[Qk++] = 0;
          Qk--
        } else if (Zk >= gk) {
          let kk = Zk - gk + 2;
          if (Qk + kk > hk + 1) throw new Error("Error in HufUnpackEncTable");
          for (; kk--;) ck[Qk++] = 0;
          Qk--
        }
      }! function(kk) {
        for (let Gk = 0; Gk <= 58; ++Gk) Wk[Gk] = 0;
        for (let Gk = 0; Gk < ek; ++Gk) Wk[kk[Gk]] += 1;
        let mk = 0;
        for (let Gk = 58; Gk > 0; --Gk) {
          const kk = mk + Wk[Gk] >> 1;
          Wk[Gk] = mk, mk = kk
        }
        for (let Gk = 0; Gk < ek; ++Gk) {
          const mk = kk[Gk];
          mk > 0 && (kk[Gk] = mk | Wk[mk]++ << 6)
        }
      }(ck)
    }

    function zk(kk) {
      return 63 & kk
    }

    function Ak(kk) {
      return kk >> 6
    }

    function yk(kk, mk, Gk, Qk, hk, ck) {
      const xk = Gk.value,
        Hk = Lk(mk, Gk),
        Jk = Lk(mk, Gk);
      Gk.value += 4;
      const dk = Lk(mk, Gk);
      if (Gk.value += 4, Hk < 0 || Hk >= ek || Jk < 0 || Jk >= ek) throw new Error("Wrong HUF_ENCSIZE");
      const Zk = new Array(ek),
        jk = new Array(Xk);
      ! function(kk) {
        for (let mk = 0; mk < Xk; mk++) kk[mk] = {}, kk[mk].len = 0, kk[mk].lit = 0, kk[mk].p = null
      }(jk);
      if (Vk(kk, Gk, Qk - (Gk.value - xk), Hk, Jk, Zk), dk > 8 * (Qk - (Gk.value - xk))) throw new Error("Wrong hufUncompress");
      ! function(kk, mk, Gk, Qk) {
        for (; mk <= Gk; mk++) {
          const Gk = Ak(kk[mk]),
            hk = zk(kk[mk]);
          if (Gk >> hk) throw new Error("Invalid table entry");
          if (hk > nk) {
            const kk = Qk[Gk >> hk - nk];
            if (kk.len) throw new Error("Invalid table entry");
            if (kk.lit++, kk.p) {
              const mk = kk.p;
              kk.p = new Array(kk.lit);
              for (let Gk = 0; Gk < kk.lit - 1; ++Gk) kk.p[Gk] = mk[Gk]
            } else kk.p = new Array(1);
            kk.p[kk.lit - 1] = mk
          } else if (hk) {
            let kk = 0;
            for (let ck = 1 << nk - hk; ck > 0; ck--) {
              const ck = Qk[(Gk << nk - hk) + kk];
              if (ck.len || ck.p) throw new Error("Invalid table entry");
              ck.len = hk, ck.lit = mk, kk++
            }
          }
        }
      }(Zk, Hk, Jk, jk),
      function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        let dk = 0,
          Zk = 0;
        const jk = xk,
          Mk = Math.trunc(Qk.value + (hk + 7) / 8);
        for (; Qk.value < Mk;) {
          let hk = Bk(dk, Zk, Gk, Qk);
          for (dk = hk.c, Zk = hk.lc; Zk >= nk;) {
            const xk = mk[dk >> Zk - nk & Uk];
            if (xk.len) {
              Zk -= xk.len;
              const kk = Nk(xk.lit, ck, dk, Zk, Gk, Qk, Hk, Jk, jk);
              kk && (dk = kk.c, Zk = kk.lc)
            } else {
              if (!xk.p) throw new Error("hufDecode issues");
              let mk;
              for (mk = 0; mk < xk.lit; mk++) {
                const nk = zk(kk[xk.p[mk]]);
                for (; Zk < nk && Qk.value < Mk;) hk = Bk(dk, Zk, Gk, Qk), dk = hk.c, Zk = hk.lc;
                if (Zk >= nk && Ak(kk[xk.p[mk]]) == (dk >> Zk - nk & (1 << nk) - 1)) {
                  Zk -= nk;
                  const kk = Nk(xk.p[mk], ck, dk, Zk, Gk, Qk, Hk, Jk, jk);
                  kk && (dk = kk.c, Zk = kk.lc);
                  break
                }
              }
              if (mk == xk.lit) throw new Error("HufDecode issues")
            }
          }
        }
        const ek = 8 - hk & 7;
        for (dk >>= ek, Zk -= ek; Zk > 0;) {
          const kk = mk[dk << nk - Zk & Uk];
          if (!kk.len) throw new Error("HufDecode issues");
          {
            Zk -= kk.len;
            const mk = Nk(kk.lit, ck, dk, Zk, Gk, Qk, Hk, Jk, jk);
            mk && (dk = mk.c, Zk = mk.lc)
          }
        }
      }(Zk, jk, kk, Gk, dk, Jk, ck, hk, {
        value: 0
      })
    }

    function Fk(kk) {
      return 65535 & kk
    }

    function fk(kk) {
      const mk = Fk(kk);
      return mk > 32767 ? mk - 65536 : mk
    }

    function rk(kk, mk) {
      const Gk = fk(kk),
        Qk = fk(mk),
        hk = Gk + (1 & Qk) + (Qk >> 1);
      return {
        a: hk,
        b: hk - Qk
      }
    }

    function sk(kk, mk) {
      const Gk = Fk(kk),
        Qk = Fk(mk),
        hk = Gk - (Qk >> 1) & bk;
      return {
        a: Qk + hk - Kk & bk,
        b: hk
      }
    }

    function km(kk, mk, Gk, Qk, hk, ck, xk) {
      const Hk = xk < 16384,
        Jk = Gk > hk ? hk : Gk;
      let dk, Zk, jk = 1;
      for (; jk <= Jk;) jk <<= 1;
      for (jk >>= 1, dk = jk, jk >>= 1; jk >= 1;) {
        Zk = 0;
        const xk = Zk + ck * (hk - dk),
          Jk = ck * jk,
          Mk = ck * dk,
          nk = Qk * jk,
          ek = Qk * dk;
        let Xk, Uk, gk, lk;
        for (; Zk <= xk; Zk += Mk) {
          let hk = Zk;
          const ck = Zk + Qk * (Gk - dk);
          for (; hk <= ck; hk += ek) {
            const Gk = hk + nk,
              Qk = hk + Jk,
              ck = Qk + nk;
            if (Hk) {
              let xk = rk(kk[hk + mk], kk[Qk + mk]);
              Xk = xk.a, gk = xk.b, xk = rk(kk[Gk + mk], kk[ck + mk]), Uk = xk.a, lk = xk.b, xk = rk(Xk, Uk), kk[hk + mk] = xk.a, kk[Gk + mk] = xk.b, xk = rk(gk, lk), kk[Qk + mk] = xk.a, kk[ck + mk] = xk.b
            } else {
              let xk = sk(kk[hk + mk], kk[Qk + mk]);
              Xk = xk.a, gk = xk.b, xk = sk(kk[Gk + mk], kk[ck + mk]), Uk = xk.a, lk = xk.b, xk = sk(Xk, Uk), kk[hk + mk] = xk.a, kk[Gk + mk] = xk.b, xk = sk(gk, lk), kk[Qk + mk] = xk.a, kk[ck + mk] = xk.b
            }
          }
          if (Gk & jk) {
            const Gk = hk + Jk;
            let Qk;
            Qk = Hk ? rk(kk[hk + mk], kk[Gk + mk]) : sk(kk[hk + mk], kk[Gk + mk]), Xk = Qk.a, kk[Gk + mk] = Qk.b, kk[hk + mk] = Xk
          }
        }
        if (hk & jk) {
          let hk = Zk;
          const ck = Zk + Qk * (Gk - dk);
          for (; hk <= ck; hk += ek) {
            const Gk = hk + nk;
            let Qk;
            Qk = Hk ? rk(kk[hk + mk], kk[Gk + mk]) : sk(kk[hk + mk], kk[Gk + mk]), Xk = Qk.a, kk[Gk + mk] = Qk.b, kk[hk + mk] = Xk
          }
        }
        dk = jk, jk >>= 1
      }
      return Zk
    }

    function mm(kk) {
      return new DataView(kk.array.buffer, kk.offset.value, kk.size)
    }

    function Gm(kk) {
      const mk = kk.viewer.buffer.slice(kk.offset.value, kk.offset.value + kk.size),
        Gk = new Uint8Array(function(kk) {
          let mk = kk.byteLength;
          const Gk = [];
          let Qk = 0;
          const hk = new DataView(kk);
          for (; mk > 0;) {
            const kk = hk.getInt8(Qk++);
            if (kk < 0) {
              const ck = -kk;
              mk -= ck + 1;
              for (let kk = 0; kk < ck; kk++) Gk.push(hk.getUint8(Qk++))
            } else {
              const ck = kk;
              mk -= 2;
              const xk = hk.getUint8(Qk++);
              for (let kk = 0; kk < ck + 1; kk++) Gk.push(xk)
            }
          }
          return Gk
        }(mk)),
        Qk = new Uint8Array(Gk.length);
      return wk(Gk), Ek(Gk, Qk), new DataView(Qk.buffer)
    }

    function Qm(kk) {
      const mk = kk.array.slice(kk.offset.value, kk.offset.value + kk.size),
        Gk = fflate.unzlibSync(mk),
        Qk = new Uint8Array(Gk.length);
      return wk(Gk), Ek(Gk, Qk), new DataView(Qk.buffer)
    }

    function hm(kk) {
      const mk = kk.array.slice(kk.offset.value, kk.offset.value + kk.size),
        Gk = fflate.unzlibSync(mk),
        Qk = kk.lines * kk.channels * kk.width,
        hk = 1 == kk.type ? new Uint16Array(Qk) : new Uint32Array(Qk);
      let ck = 0,
        xk = 0;
      const Hk = new Array(4);
      for (let Jk = 0; Jk < kk.lines; Jk++)
        for (let mk = 0; mk < kk.channels; mk++) {
          let mk = 0;
          switch (kk.type) {
            case 1:
              Hk[0] = ck, Hk[1] = Hk[0] + kk.width, ck = Hk[1] + kk.width;
              for (let Qk = 0; Qk < kk.width; ++Qk) {
                mk += Gk[Hk[0]++] << 8 | Gk[Hk[1]++], hk[xk] = mk, xk++
              }
              break;
            case 2:
              Hk[0] = ck, Hk[1] = Hk[0] + kk.width, Hk[2] = Hk[1] + kk.width, ck = Hk[2] + kk.width;
              for (let Qk = 0; Qk < kk.width; ++Qk) {
                mk += Gk[Hk[0]++] << 24 | Gk[Hk[1]++] << 16 | Gk[Hk[2]++] << 8, hk[xk] = mk, xk++
              }
          }
        }
      return new DataView(hk.buffer)
    }

    function cm(kk) {
      const mk = kk.viewer,
        Gk = {
          value: kk.offset.value
        },
        Qk = new Uint16Array(kk.width * kk.scanlineBlockSize * (kk.channels * kk.type)),
        hk = new Uint8Array(Mk);
      let ck = 0;
      const xk = new Array(kk.channels);
      for (let dk = 0; dk < kk.channels; dk++) xk[dk] = {}, xk[dk].start = ck, xk[dk].end = xk[dk].start, xk[dk].nx = kk.width, xk[dk].ny = kk.lines, xk[dk].size = kk.type, ck += xk[dk].nx * xk[dk].ny * xk[dk].size;
      const Hk = Ik(mk, Gk),
        Jk = Ik(mk, Gk);
      if (Jk >= Mk) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
      if (Hk <= Jk)
        for (let dk = 0; dk < Jk - Hk + 1; dk++) hk[dk + Hk] = ik(mk, Gk);
      const Zk = new Uint16Array(jk),
        nk = function(kk, mk) {
          let Gk = 0;
          for (let hk = 0; hk < jk; ++hk)(0 == hk || kk[hk >> 3] & 1 << (7 & hk)) && (mk[Gk++] = hk);
          const Qk = Gk - 1;
          for (; Gk < jk;) mk[Gk++] = 0;
          return Qk
        }(hk, Zk),
        ek = Lk(mk, Gk);
      yk(kk.array, mk, Gk, ek, Qk, ck);
      for (let dk = 0; dk < kk.channels; ++dk) {
        const kk = xk[dk];
        for (let mk = 0; mk < xk[dk].size; ++mk) km(Qk, kk.start + mk, kk.nx, kk.size, kk.ny, kk.nx * kk.size, nk)
      }! function(kk, mk, Gk) {
        for (let Qk = 0; Qk < Gk; ++Qk) mk[Qk] = kk[mk[Qk]]
      }(Zk, Qk, ck);
      let Xk = 0;
      const Uk = new Uint8Array(Qk.buffer.byteLength);
      for (let jk = 0; jk < kk.lines; jk++)
        for (let mk = 0; mk < kk.channels; mk++) {
          const kk = xk[mk],
            Gk = kk.nx * kk.size,
            hk = new Uint8Array(Qk.buffer, kk.end * dk, Gk * dk);
          Uk.set(hk, Xk), Xk += Gk * dk, kk.end += Gk
        }
      return new DataView(Uk.buffer)
    }
    var xm, Hm = Gk(43628);
    ! function(kk) {
      kk[kk.Float = 0] = "Float", kk[kk.HalfFloat = 1] = "HalfFloat"
    }(xm || (xm = {}));
    class Jm {}
    async function dm(kk, mk, Gk, Qk) {
      const hk = {
        size: 0,
        viewer: mk,
        array: new Uint8Array(mk.buffer),
        offset: Gk,
        width: kk.dataWindow.xMax - kk.dataWindow.xMin + 1,
        height: kk.dataWindow.yMax - kk.dataWindow.yMin + 1,
        channels: kk.channels.length,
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
      switch (kk.compression) {
        case qk.NO_COMPRESSION:
          hk.lines = 1, hk.uncompress = mm;
          break;
        case qk.RLE_COMPRESSION:
          hk.lines = 1, hk.uncompress = Gm;
          break;
        case qk.ZIPS_COMPRESSION:
          hk.lines = 1, hk.uncompress = Qm, await Hm.f.LoadScriptAsync(Jm.FFLATEUrl);
          break;
        case qk.ZIP_COMPRESSION:
          hk.lines = 16, hk.uncompress = Qm, await Hm.f.LoadScriptAsync(Jm.FFLATEUrl);
          break;
        case qk.PIZ_COMPRESSION:
          hk.lines = 32, hk.uncompress = cm;
          break;
        case qk.PXR24_COMPRESSION:
          hk.lines = 16, hk.uncompress = hm, await Hm.f.LoadScriptAsync(Jm.FFLATEUrl);
          break;
        default:
          throw new Error(qk[kk.compression] + " is unsupported")
      }
      hk.scanlineBlockSize = hk.lines;
      const ck = {};
      for (const Hk of kk.channels) switch (Hk.name) {
        case "R":
        case "G":
        case "B":
        case "A":
        case "Y":
          ck[Hk.name] = !0, hk.type = Hk.pixelType
      }
      let xk = !1;
      if (ck.R && ck.G && ck.B && ck.A) hk.outputChannels = 4, hk.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ck.R && ck.G && ck.B) xk = !0, hk.outputChannels = 4, hk.decodeChannels = {
        R: 0,
        G: 1,
        B: 2,
        A: 3
      };
      else if (ck.R && ck.G) hk.outputChannels = 2, hk.decodeChannels = {
        R: 0,
        G: 1
      };
      else if (ck.R) hk.outputChannels = 1, hk.decodeChannels = {
        R: 0
      };
      else {
        if (!ck.Y) throw new Error("EXRLoader.parse: file contains unsupported data channels.");
        hk.outputChannels = 1, hk.decodeChannels = {
          Y: 0
        }
      }
      if (1 === hk.type) switch (Qk) {
        case xm.Float:
          hk.getter = uk, hk.inputSize = dk;
          break;
        case xm.HalfFloat:
          hk.getter = Ik, hk.inputSize = dk
      } else {
        if (2 !== hk.type) throw new Error("Unsupported pixelType " + hk.type + " for " + kk.compression);
        switch (Qk) {
          case xm.Float:
            hk.getter = Sk, hk.inputSize = Hk;
            break;
          case xm.HalfFloat:
            hk.getter = Dk, hk.inputSize = Hk
        }
      }
      hk.blockCount = hk.height / hk.scanlineBlockSize;
      for (let Hk = 0; Hk < hk.blockCount; Hk++) vk(mk, Gk);
      const Jk = hk.width * hk.height * hk.outputChannels;
      switch (Qk) {
        case xm.Float:
          hk.byteArray = new Float32Array(Jk), hk.textureType = 1, xk && hk.byteArray.fill(1, 0, Jk);
          break;
        case xm.HalfFloat:
          hk.byteArray = new Uint16Array(Jk), hk.textureType = 2, xk && hk.byteArray.fill(15360, 0, Jk);
          break;
        default:
          throw new Error("Unsupported type: " + Qk)
      }
      let Zk = 0;
      for (const Hk of kk.channels) void 0 !== hk.decodeChannels[Hk.name] && (hk.channelLineOffsets[Hk.name] = Zk * hk.width), Zk += 2 * Hk.pixelType;
      return hk.bytesPerLine = hk.width * Zk, hk.outLineWidth = hk.width * hk.outputChannels, "INCREASING_Y" === kk.lineOrder ? hk.scanOrder = kk => kk : hk.scanOrder = kk => hk.height - 1 - kk, 4 == hk.outputChannels ? (hk.format = 5, hk.linearSpace = !0) : (hk.format = 6, hk.linearSpace = !1), hk
    }

    function Zm(kk, mk, Gk, Qk) {
      const hk = {
        value: 0
      };
      for (let ck = 0; ck < kk.height / kk.scanlineBlockSize; ck++) {
        const xk = Pk(Gk, Qk) - mk.dataWindow.yMin;
        kk.size = Lk(Gk, Qk), kk.lines = xk + kk.scanlineBlockSize > kk.height ? kk.height - xk : kk.scanlineBlockSize;
        const Hk = kk.size < kk.lines * kk.bytesPerLine && kk.uncompress ? kk.uncompress(kk) : mm(kk);
        Qk.value += kk.size;
        for (let Gk = 0; Gk < kk.scanlineBlockSize; Gk++) {
          const Qk = ck * kk.scanlineBlockSize,
            xk = Gk + kk.scanOrder(Qk);
          if (xk >= kk.height) continue;
          const Jk = Gk * kk.bytesPerLine,
            dk = (kk.height - 1 - xk) * kk.outLineWidth;
          for (let Gk = 0; Gk < kk.channels; Gk++) {
            const Qk = mk.channels[Gk].name,
              ck = kk.channelLineOffsets[Qk],
              xk = kk.decodeChannels[Qk];
            if (void 0 !== xk) {
              hk.value = Jk + ck;
              for (let mk = 0; mk < kk.width; mk++) {
                const Gk = dk + mk * kk.outputChannels + xk;
                kk.byteArray && (kk.byteArray[Gk] = kk.getter(Hk, hk))
              }
            }
          }
        }
      }
    }
    Jm.DefaultOutputType = xm.HalfFloat, Jm.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class jm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData(kk, mk, Gk, Qk, hk) {
        throw ".exr not supported in Cube."
      }
      loadData(kk, mk, Gk) {
        const hk = new DataView(kk.buffer),
          ck = {
            value: 0
          },
          xk = Ok(hk, ck);
        dm(xk, hk, ck, Jm.DefaultOutputType).then((kk => {
          Zm(kk, xk, hk, ck);
          const Qk = xk.dataWindow.xMax - xk.dataWindow.xMin + 1,
            Hk = xk.dataWindow.yMax - xk.dataWindow.yMin + 1;
          Gk(Qk, Hk, mk.generateMipMaps, !1, (() => {
            const Gk = mk.rU();
            mk.format = xk.format, mk.type = kk.textureType, mk.invertY = !1, mk._gammaSpace = !xk.linearSpace, kk.byteArray && Gk._uploadDataToTextureDirectly(mk, kk.byteArray, 0, 0, void 0, !0)
          }))
        })).catch((kk => {
          Qk.c.Error("Failed to load EXR texture: ", kk)
        }))
      }
    }
    async function Mm(kk) {
      const mk = new DataView(kk),
        Gk = {
          value: 0
        },
        hk = Ok(mk, Gk);
      try {
        const kk = await dm(hk, mk, Gk, xm.Float);
        return Zm(kk, hk, mk, Gk), kk.byteArray ? {
          width: hk.dataWindow.xMax - hk.dataWindow.xMin + 1,
          height: hk.dataWindow.yMax - hk.dataWindow.yMin + 1,
          data: new Float32Array(kk.byteArray)
        } : (Qk.c.Error("Failed to decode EXR data: No byte array available."), {
          width: 0,
          height: 0,
          data: null
        })
      } catch (ck) {
        Qk.c.Error("Failed to load EXR data: ", ck)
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
for (const kk in modules) Object.freeze(modules[kk]);