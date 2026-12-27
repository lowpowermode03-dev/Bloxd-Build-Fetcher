(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ZZ = __webpack_require__.u,
        fZ = __webpack_require__.e,
        QZ = {},
        aZ = {};
      __webpack_require__.u = function(fZ) {
        return ZZ(fZ) + (QZ.hasOwnProperty(fZ) ? "?" + QZ[fZ] : "")
      }, __webpack_require__.e = function(sZ) {
        return fZ(sZ).catch((function(fZ) {
          var GZ = aZ.hasOwnProperty(sZ) ? aZ[sZ] : 4;
          if (GZ < 1) {
            var pZ = ZZ(sZ);
            if (fZ.message = "Loading chunk " + sZ + " failed after 4 retries.\n(" + pZ + ")", fZ.request = pZ, QZ[sZ] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete aZ[sZ]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === fZ.code) {
              var yZ = __webpack_require__.miniCssF(sZ);
              fZ.message = fZ.message.replace("Loading chunk", "Loading CSS chunk").replace(pZ, yZ), fZ.request = yZ, "function" === typeof reportError ? reportError(fZ) : console.error(fZ);
              var rZ = [];
              return __webpack_require__.f.j(sZ, rZ), Promise.all(rZ)
            }
            throw fZ
          }
          return new Promise((function(ZZ) {
            var fZ = 4 - GZ + 1;
            setTimeout((function() {
              var fZ = "cache-bust=" + Date.now();
              QZ[sZ] = fZ, aZ[sZ] = GZ - 1, ZZ(__webpack_require__.e(sZ))
            }), function(ZZ) {
              return 500 * Math.pow(2, ZZ)
            }(fZ))
          }))
        }))
      }
    }
  })();

  function ZZ(ZZ) {
    return ZZ instanceof Error ? ZZ.message : String(ZZ)
  }
  const fZ = ArrayBuffer,
    QZ = Uint8Array,
    aZ = Uint16Array,
    sZ = Int16Array,
    GZ = Int32Array,
    pZ = (ZZ, fZ, aZ) => {
      if (QZ.prototype.slice) return QZ.prototype.slice.call(ZZ, fZ, aZ);
      (null == fZ || fZ < 0) && (fZ = 0), (null == aZ || aZ > ZZ.length) && (aZ = ZZ.length);
      const sZ = new QZ(aZ - fZ);
      return sZ.set(ZZ.subarray(fZ, aZ)), sZ
    },
    yZ = (ZZ, fZ, aZ, sZ) => {
      if (QZ.prototype.fill) return QZ.prototype.fill.call(ZZ, fZ, aZ, sZ);
      for ((null == aZ || aZ < 0) && (aZ = 0), (null == sZ || sZ > ZZ.length) && (sZ = ZZ.length); aZ < sZ; ++aZ) ZZ[aZ] = fZ;
      return ZZ
    },
    rZ = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    NZ = (ZZ, fZ, QZ) => {
      const aZ = new Error(fZ || rZ[ZZ]);
      if (aZ.code = ZZ, Error.captureStackTrace && Error.captureStackTrace(aZ, NZ), !QZ) throw aZ;
      return aZ
    },
    gZ = (ZZ, fZ, QZ) => {
      let aZ = 0,
        sZ = 0;
      for (; aZ < QZ; ++aZ) sZ |= ZZ[fZ++] << (aZ << 3);
      return sZ
    },
    IZ = (ZZ, fZ) => {
      const aZ = ZZ[0] | ZZ[1] << 8 | ZZ[2] << 16;
      if (3126568 == aZ && 253 == ZZ[3]) {
        const aZ = ZZ[4],
          sZ = aZ >> 5 & 1,
          pZ = aZ >> 2 & 1,
          yZ = 3 & aZ,
          rZ = aZ >> 6;
        8 & aZ && NZ(0);
        let IZ = 6 - sZ;
        const CZ = 3 == yZ ? 4 : yZ,
          KZ = gZ(ZZ, IZ, CZ);
        IZ += CZ;
        const vZ = rZ ? 1 << rZ : sZ,
          uZ = gZ(ZZ, IZ, vZ) + (1 == rZ && 256);
        let qZ = uZ;
        if (!sZ) {
          const fZ = 1 << 10 + (ZZ[5] >> 3);
          qZ = fZ + (fZ >> 3) * (7 & ZZ[5])
        }
        qZ > 2145386496 && NZ(1);
        const zZ = new QZ((1 == fZ ? uZ || qZ : fZ ? 0 : qZ) + 12);
        return zZ[0] = 1, zZ[4] = 4, zZ[8] = 8, {
          b: IZ + vZ,
          y: 0,
          l: 0,
          d: KZ,
          w: fZ && 1 != fZ ? fZ : zZ.subarray(12),
          e: qZ,
          o: new GZ(zZ.buffer, 0, 3),
          u: uZ,
          c: pZ,
          m: Math.min(131072, qZ)
        }
      }
      if (25481893 == (aZ >> 4 | ZZ[3] << 20)) return 8 + (((sZ = ZZ)[pZ = 4] | sZ[pZ + 1] << 8 | sZ[pZ + 2] << 16 | sZ[pZ + 3] << 24) >>> 0);
      var sZ, pZ;
      NZ(0)
    },
    CZ = ZZ => {
      let fZ = 0;
      for (; 1 << fZ <= ZZ; ++fZ);
      return fZ - 1
    },
    KZ = (ZZ, GZ, pZ) => {
      let yZ = 4 + (GZ << 3);
      const rZ = 5 + (15 & ZZ[GZ]);
      rZ > pZ && NZ(3);
      const gZ = 1 << rZ;
      let IZ = gZ,
        KZ = -1,
        vZ = -1,
        uZ = -1,
        qZ = gZ;
      const zZ = new fZ(512 + (gZ << 2)),
        hZ = new sZ(zZ, 0, 256),
        oZ = new aZ(zZ, 0, 256),
        nZ = new aZ(zZ, 512, gZ),
        JZ = 512 + (gZ << 1),
        cZ = new QZ(zZ, JZ, gZ),
        bZ = new QZ(zZ, JZ + gZ);
      for (; KZ < 255 && IZ > 0;) {
        const fZ = CZ(IZ + 1),
          QZ = yZ >> 3,
          aZ = (1 << fZ + 1) - 1;
        let sZ = (ZZ[QZ] | ZZ[QZ + 1] << 8 | ZZ[QZ + 2] << 16) >> (7 & yZ) & aZ;
        const GZ = (1 << fZ) - 1,
          pZ = aZ - IZ - 1,
          rZ = sZ & GZ;
        if (rZ < pZ ? (yZ += fZ, sZ = rZ) : (yZ += fZ + 1, sZ > GZ && (sZ -= pZ)), hZ[++KZ] = --sZ, -1 == sZ ? (IZ += sZ, cZ[--qZ] = KZ) : IZ -= sZ, !sZ)
          do {
            const fZ = yZ >> 3;
            vZ = (ZZ[fZ] | ZZ[fZ + 1] << 8) >> (7 & yZ) & 3, yZ += 2, KZ += vZ
          } while (3 == vZ)
      }(KZ > 255 || IZ) && NZ(0);
      let AZ = 0;
      const WZ = (gZ >> 1) + (gZ >> 3) + 3,
        SZ = gZ - 1;
      for (let fZ = 0; fZ <= KZ; ++fZ) {
        const ZZ = hZ[fZ];
        if (ZZ < 1) oZ[fZ] = -ZZ;
        else
          for (uZ = 0; uZ < ZZ; ++uZ) {
            cZ[AZ] = fZ;
            do {
              AZ = AZ + WZ & SZ
            } while (AZ >= qZ)
          }
      }
      for (AZ && NZ(0), uZ = 0; uZ < gZ; ++uZ) {
        const ZZ = oZ[cZ[uZ]]++,
          fZ = bZ[uZ] = rZ - CZ(ZZ);
        nZ[uZ] = (ZZ << fZ) - gZ
      }
      return [yZ + 7 >> 3, {
        b: rZ,
        s: cZ,
        n: bZ,
        t: nZ
      }]
    },
    vZ = KZ(new QZ([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    uZ = KZ(new QZ([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    qZ = KZ(new QZ([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    zZ = (ZZ, fZ) => {
      const QZ = ZZ.length,
        aZ = new GZ(QZ);
      for (let sZ = 0; sZ < QZ; ++sZ) aZ[sZ] = fZ, fZ += 1 << ZZ[sZ];
      return aZ
    },
    hZ = new QZ(new GZ([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    oZ = zZ(hZ, 0),
    nZ = new QZ(new GZ([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    JZ = zZ(nZ, 3),
    cZ = (ZZ, fZ, QZ) => {
      const aZ = ZZ.length,
        sZ = fZ.length,
        GZ = ZZ[aZ - 1],
        pZ = (1 << QZ.b) - 1,
        yZ = -QZ.b;
      GZ || NZ(0);
      let rZ = 0,
        gZ = QZ.b,
        IZ = (aZ << 3) - 8 + CZ(GZ) - gZ,
        KZ = -1;
      for (; IZ > yZ && KZ < sZ;) {
        const aZ = IZ >> 3;
        rZ = (rZ << gZ | (ZZ[aZ] | ZZ[aZ + 1] << 8 | ZZ[aZ + 2] << 16) >> (7 & IZ)) & pZ, fZ[++KZ] = QZ.s[rZ], IZ -= gZ = QZ.n[rZ]
      }
      IZ == yZ && KZ + 1 == sZ || NZ(0)
    },
    bZ = (ZZ, fZ, QZ) => {
      let aZ = 6;
      const sZ = fZ.length + 3 >> 2,
        GZ = sZ << 1,
        pZ = sZ + GZ;
      cZ(ZZ.subarray(aZ, aZ += ZZ[0] | ZZ[1] << 8), fZ.subarray(0, sZ), QZ), cZ(ZZ.subarray(aZ, aZ += ZZ[2] | ZZ[3] << 8), fZ.subarray(sZ, GZ), QZ), cZ(ZZ.subarray(aZ, aZ += ZZ[4] | ZZ[5] << 8), fZ.subarray(GZ, pZ), QZ), cZ(ZZ.subarray(aZ), fZ.subarray(pZ), QZ)
    },
    AZ = (ZZ, fZ, sZ) => {
      let GZ = fZ.b;
      const rZ = ZZ[GZ],
        gZ = rZ >> 1 & 3;
      fZ.l = 1 & rZ;
      const IZ = rZ >> 3 | ZZ[GZ + 1] << 5 | ZZ[GZ + 2] << 13,
        zZ = (GZ += 3) + IZ;
      if (1 == gZ) {
        if (GZ >= ZZ.length) return;
        return fZ.b = GZ + 1, sZ ? (yZ(sZ, ZZ[GZ], fZ.y, fZ.y += IZ), sZ) : yZ(new QZ(IZ), ZZ[GZ])
      }
      if (!(zZ > ZZ.length)) {
        if (0 == gZ) return fZ.b = zZ, sZ ? (sZ.set(ZZ.subarray(GZ, zZ), fZ.y), fZ.y += IZ, sZ) : pZ(ZZ, GZ, zZ);
        if (2 == gZ) {
          const rZ = ZZ[GZ],
            gZ = 3 & rZ,
            IZ = rZ >> 2 & 3;
          let AZ = rZ >> 4,
            WZ = 0,
            SZ = 0;
          gZ < 2 ? 1 & IZ ? AZ |= ZZ[++GZ] << 4 | (2 & IZ && ZZ[++GZ] << 12) : AZ = rZ >> 3 : (SZ = IZ, IZ < 2 ? (AZ |= (63 & ZZ[++GZ]) << 4, WZ = ZZ[GZ] >> 6 | ZZ[++GZ] << 2) : 2 == IZ ? (AZ |= ZZ[++GZ] << 4 | (3 & ZZ[++GZ]) << 12, WZ = ZZ[GZ] >> 2 | ZZ[++GZ] << 6) : (AZ |= ZZ[++GZ] << 4 | (63 & ZZ[++GZ]) << 12, WZ = ZZ[GZ] >> 6 | ZZ[++GZ] << 2 | ZZ[++GZ] << 10)), ++GZ;
          let LZ = sZ ? sZ.subarray(fZ.y, fZ.y + fZ.m) : new QZ(fZ.m),
            eZ = LZ.length - AZ;
          if (eZ < 0 && NZ(0), 0 == gZ) LZ.set(ZZ.subarray(GZ, GZ += AZ), eZ);
          else if (1 == gZ) yZ(LZ, ZZ[GZ++], eZ);
          else {
            let sZ = fZ.h;
            if (2 == gZ) {
              const pZ = ((ZZ, fZ) => {
                let sZ = 0,
                  GZ = -1;
                const pZ = new QZ(292),
                  rZ = ZZ[fZ],
                  gZ = pZ.subarray(0, 256),
                  IZ = pZ.subarray(256, 268),
                  vZ = new aZ(pZ.buffer, 268);
                if (rZ < 128) {
                  const [QZ, aZ] = KZ(ZZ, fZ + 1, 6), sZ = QZ << 3, pZ = ZZ[fZ += rZ];
                  pZ || NZ(0);
                  let yZ = 0,
                    IZ = 0,
                    vZ = aZ.b,
                    uZ = vZ,
                    qZ = (++fZ << 3) - 8 + CZ(pZ);
                  for (; GZ > 254 && NZ(0), qZ -= vZ, !(qZ < sZ);) {
                    let fZ = qZ >> 3;
                    if (yZ += (ZZ[fZ] | ZZ[fZ + 1] << 8) >> (7 & qZ) & (1 << vZ) - 1, gZ[++GZ] = aZ.s[yZ], qZ -= uZ, qZ < sZ) break;
                    fZ = qZ >> 3, IZ += (ZZ[fZ] | ZZ[fZ + 1] << 8) >> (7 & qZ) & (1 << uZ) - 1, gZ[++GZ] = aZ.s[IZ], vZ = aZ.n[yZ], yZ = aZ.t[yZ], uZ = aZ.n[IZ], IZ = aZ.t[IZ]
                  }++GZ > 255 && NZ(0)
                } else {
                  for (GZ = rZ - 127; sZ < GZ; sZ += 2) {
                    const QZ = ZZ[++fZ];
                    gZ[sZ] = QZ >> 4, gZ[sZ + 1] = 15 & QZ
                  }++fZ
                }
                let uZ = 0;
                for (sZ = 0; sZ < GZ; ++sZ) {
                  const ZZ = gZ[sZ];
                  ZZ > 11 && NZ(0), uZ += ZZ && 1 << ZZ - 1
                }
                const qZ = CZ(uZ) + 1,
                  zZ = 1 << qZ,
                  hZ = zZ - uZ;
                for (hZ & hZ - 1 && NZ(0), gZ[GZ++] = CZ(hZ) + 1, sZ = 0; sZ < GZ; ++sZ) {
                  const ZZ = gZ[sZ];
                  ++IZ[gZ[sZ] = ZZ && qZ + 1 - ZZ]
                }
                const oZ = new QZ(zZ << 1),
                  nZ = oZ.subarray(0, zZ),
                  JZ = oZ.subarray(zZ);
                for (vZ[qZ] = 0, sZ = qZ; sZ > 0; --sZ) {
                  const ZZ = vZ[sZ];
                  yZ(JZ, sZ, ZZ, vZ[sZ - 1] = ZZ + IZ[sZ] * (1 << qZ - sZ))
                }
                for (vZ[0] != zZ && NZ(0), sZ = 0; sZ < GZ; ++sZ) {
                  const ZZ = gZ[sZ];
                  if (ZZ) {
                    const fZ = vZ[ZZ];
                    yZ(nZ, sZ, fZ, vZ[ZZ] = fZ + (1 << qZ - ZZ))
                  }
                }
                return [fZ, {
                  n: JZ,
                  b: qZ,
                  s: nZ
                }]
              })(ZZ, GZ);
              WZ += GZ - (GZ = pZ[0]), fZ.h = sZ = pZ[1]
            } else sZ || NZ(0);
            (SZ ? bZ : cZ)(ZZ.subarray(GZ, GZ += WZ), LZ.subarray(eZ), sZ)
          }
          let MZ = ZZ[GZ++];
          if (MZ) {
            255 == MZ ? MZ = 32512 + (ZZ[GZ++] | ZZ[GZ++] << 8) : MZ > 127 && (MZ = MZ - 128 << 8 | ZZ[GZ++]);
            const yZ = ZZ[GZ++];
            3 & yZ && NZ(0);
            const rZ = [uZ, qZ, vZ];
            for (let sZ = 2; sZ > -1; --sZ) {
              const pZ = yZ >> 2 + (sZ << 1) & 3;
              if (1 == pZ) {
                const fZ = new QZ([0, 0, ZZ[GZ++]]);
                rZ[sZ] = {
                  s: fZ.subarray(2, 3),
                  n: fZ.subarray(0, 1),
                  t: new aZ(fZ.buffer, 0, 1),
                  b: 0
                }
              } else 2 == pZ ? [GZ, rZ[sZ]] = KZ(ZZ, GZ, 9 - (1 & sZ)) : 3 == pZ && (fZ.t || NZ(0), rZ[sZ] = fZ.t[sZ])
            }
            const [gZ, IZ, cZ] = fZ.t = rZ, bZ = ZZ[zZ - 1];
            bZ || NZ(0);
            let AZ = (zZ << 3) - 8 + CZ(bZ) - cZ.b,
              WZ = AZ >> 3,
              SZ = 0,
              XZ = (ZZ[WZ] | ZZ[WZ + 1] << 8) >> (7 & AZ) & (1 << cZ.b) - 1;
            WZ = (AZ -= IZ.b) >> 3;
            let dZ = (ZZ[WZ] | ZZ[WZ + 1] << 8) >> (7 & AZ) & (1 << IZ.b) - 1;
            WZ = (AZ -= gZ.b) >> 3;
            let EZ = (ZZ[WZ] | ZZ[WZ + 1] << 8) >> (7 & AZ) & (1 << gZ.b) - 1;
            for (++MZ; --MZ;) {
              const QZ = cZ.s[XZ],
                aZ = cZ.n[XZ],
                sZ = gZ.s[EZ],
                GZ = gZ.n[EZ],
                pZ = IZ.s[dZ],
                yZ = IZ.n[dZ];
              WZ = (AZ -= pZ) >> 3;
              const rZ = 1 << pZ;
              let CZ = rZ + ((ZZ[WZ] | ZZ[WZ + 1] << 8 | ZZ[WZ + 2] << 16 | ZZ[WZ + 3] << 24) >>> (7 & AZ) & rZ - 1);
              WZ = (AZ -= nZ[sZ]) >> 3;
              let KZ = JZ[sZ] + ((ZZ[WZ] | ZZ[WZ + 1] << 8 | ZZ[WZ + 2] << 16) >> (7 & AZ) & (1 << nZ[sZ]) - 1);
              WZ = (AZ -= hZ[QZ]) >> 3;
              const vZ = oZ[QZ] + ((ZZ[WZ] | ZZ[WZ + 1] << 8 | ZZ[WZ + 2] << 16) >> (7 & AZ) & (1 << hZ[QZ]) - 1);
              if ((AZ < 0 || eZ + vZ > LZ.length || SZ + vZ + KZ > LZ.length) && NZ(0), WZ = (AZ -= aZ) >> 3, XZ = cZ.t[XZ] + ((ZZ[WZ] | ZZ[WZ + 1] << 8) >> (7 & AZ) & (1 << aZ) - 1), WZ = (AZ -= GZ) >> 3, EZ = gZ.t[EZ] + ((ZZ[WZ] | ZZ[WZ + 1] << 8) >> (7 & AZ) & (1 << GZ) - 1), WZ = (AZ -= yZ) >> 3, dZ = IZ.t[dZ] + ((ZZ[WZ] | ZZ[WZ + 1] << 8) >> (7 & AZ) & (1 << yZ) - 1), CZ > 3) fZ.o[2] = fZ.o[1], fZ.o[1] = fZ.o[0], fZ.o[0] = CZ -= 3;
              else {
                const ZZ = CZ - (0 != vZ);
                ZZ ? (CZ = 3 == ZZ ? fZ.o[0] - 1 : fZ.o[ZZ], ZZ > 1 && (fZ.o[2] = fZ.o[1]), fZ.o[1] = fZ.o[0], fZ.o[0] = CZ) : CZ = fZ.o[0]
              }
              for (let ZZ = 0; ZZ < vZ; ++ZZ) LZ[SZ + ZZ] = LZ[eZ + ZZ];
              SZ += vZ, eZ += vZ;
              let uZ = SZ - CZ;
              if (uZ < 0) {
                let ZZ = -uZ;
                const QZ = fZ.e + uZ;
                QZ < 0 && NZ(4), ZZ > KZ && (ZZ = KZ);
                for (let aZ = 0; aZ < ZZ; ++aZ) LZ[SZ + aZ] = fZ.w[QZ + aZ];
                SZ += ZZ, KZ -= ZZ, uZ = 0
              }
              for (let ZZ = 0; ZZ < KZ; ++ZZ) LZ[SZ + ZZ] = LZ[uZ + ZZ];
              SZ += KZ
            }
            if (SZ != eZ)
              for (; eZ < LZ.length;) LZ[SZ++] = LZ[eZ++];
            else SZ = LZ.length;
            sZ ? fZ.y += SZ : LZ = pZ(LZ, 0, SZ)
          } else if (sZ) {
            if (fZ.y += AZ, eZ)
              for (let ZZ = 0; ZZ < AZ; ++ZZ) LZ[ZZ] = LZ[eZ + ZZ]
          } else eZ && (LZ = pZ(LZ, eZ));
          return fZ.b = zZ, LZ
        }
        NZ(2)
      }
    };
  class WZ {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(ZZ) {
      this.size = ZZ
    }
    push(ZZ) {
      if (this.done) return;
      if (this.parts.push(ZZ), this.held += ZZ.length, this.held < this.needed) return;
      const fZ = ((ZZ, fZ) => {
        if (1 == ZZ.length) return ZZ[0];
        const aZ = new QZ(fZ);
        for (let QZ = 0, sZ = 0; QZ < ZZ.length; ++QZ) {
          const fZ = ZZ[QZ];
          aZ.set(fZ, sZ), sZ += fZ.length
        }
        return aZ
      })(this.parts, this.held);
      let aZ = this.st;
      if (!aZ) {
        const ZZ = IZ(fZ, new QZ(0));
        "number" != typeof ZZ && ZZ.u === this.size || NZ(0, `not a zstd frame of ${this.size} bytes`), aZ = this.st = IZ(fZ, 1), aZ.e = 0, this.output = aZ.w
      }
      for (;;) {
        const ZZ = fZ.length - aZ.b;
        if (ZZ < 3) {
          this.needed = 3;
          break
        }
        const QZ = fZ[aZ.b],
          sZ = QZ >> 1 & 3;
        3 == sZ && NZ(2);
        const GZ = QZ >> 3 | fZ[aZ.b + 1] << 5 | fZ[aZ.b + 2] << 13;
        GZ > aZ.m && NZ(0), 0 == sZ && aZ.y + GZ > aZ.u && NZ(0);
        const pZ = 1 == sZ ? 4 : 3 + GZ;
        if (ZZ < pZ) {
          this.needed = pZ;
          break
        }
        if (AZ(fZ, aZ, aZ.w) || NZ(5), aZ.e = aZ.y, (aZ.y > aZ.u || aZ.l && aZ.y != aZ.u) && NZ(0), aZ.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = aZ.y;
      const sZ = fZ.subarray(aZ.b);
      this.parts = sZ.length ? [sZ] : [], this.held = sZ.length, aZ.b = 0
    }
  }
  class SZ {
    post;
    href = "";
    sC = null;
    given = 0;
    stopped = !1;
    constructor(ZZ) {
      this.post = ZZ
    }
    take(fZ) {
      if (!this.stopped) try {
        this.answer(fZ)
      } catch (QZ) {
        this.stop(QZ instanceof RangeError ? `out of memory decoding ${this.href}: ${ZZ(QZ)}` : `${this.href} did not decode: ${ZZ(QZ)}`)
      }
    }
    answer(ZZ) {
      if (null === this.sC) {
        const [fZ, QZ] = ZZ;
        return this.href = fZ, void(this.sC = new WZ(QZ))
      }
      if (null === ZZ) return void this.stop(`${this.href} ended before its module did`);
      const fZ = this.sC;
      fZ.push(ZZ);
      const {
        output: QZ,
        decoded: aZ
      } = fZ;
      if (null !== QZ && aZ > this.given) {
        const ZZ = QZ.slice(this.given, aZ).buffer;
        this.given = aZ, this.post(ZZ, [ZZ])
      }
      fZ.done && this.stop(!0)
    }
    stop(ZZ) {
      this.stopped = !0, this.post(ZZ)
    }
  }
  const LZ = globalThis.WorkerGlobalScope;
  if (void 0 !== LZ && globalThis instanceof LZ) {
    const ZZ = globalThis,
      fZ = new SZ((function(fZ) {
        let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ZZ.postMessage(fZ, QZ)
      }));
    ZZ.addEventListener("message", (ZZ => {
      let {
        data: QZ
      } = ZZ;
      fZ.take(QZ)
    }))
  }
})();