(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        LF = __webpack_require__.e,
        yF = {},
        EF = {};
      __webpack_require__.u = function(LF) {
        return FF(LF) + (yF.hasOwnProperty(LF) ? "?" + yF[LF] : "")
      }, __webpack_require__.e = function(VF) {
        return LF(VF).catch((function(LF) {
          var UF = EF.hasOwnProperty(VF) ? EF[VF] : 4;
          if (UF < 1) {
            var ZF = FF(VF);
            if (LF.message = "Loading chunk " + VF + " failed after 4 retries.\n(" + ZF + ")", LF.request = ZF, yF[VF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete EF[VF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === LF.code) {
              var pF = __webpack_require__.miniCssF(VF);
              LF.message = LF.message.replace("Loading chunk", "Loading CSS chunk").replace(ZF, pF), LF.request = pF, "function" === typeof reportError ? reportError(LF) : console.error(LF);
              var uF = [];
              return __webpack_require__.f.j(VF, uF), Promise.all(uF)
            }
            throw LF
          }
          return new Promise((function(FF) {
            var LF = 4 - UF + 1;
            setTimeout((function() {
              var LF = "cache-bust=" + Date.now();
              yF[VF] = LF, EF[VF] = UF - 1, FF(__webpack_require__.e(VF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(LF))
          }))
        }))
      }
    }
  })();

  function FF(FF) {
    return FF instanceof Error ? FF.message : String(FF)
  }
  const LF = ArrayBuffer,
    yF = Uint8Array,
    EF = Uint16Array,
    VF = Int16Array,
    UF = Int32Array,
    ZF = (FF, LF, EF) => {
      if (yF.prototype.slice) return yF.prototype.slice.call(FF, LF, EF);
      (null == LF || LF < 0) && (LF = 0), (null == EF || EF > FF.length) && (EF = FF.length);
      const VF = new yF(EF - LF);
      return VF.set(FF.subarray(LF, EF)), VF
    },
    pF = (FF, LF, EF, VF) => {
      if (yF.prototype.fill) return yF.prototype.fill.call(FF, LF, EF, VF);
      for ((null == EF || EF < 0) && (EF = 0), (null == VF || VF > FF.length) && (VF = FF.length); EF < VF; ++EF) FF[EF] = LF;
      return FF
    },
    uF = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    HF = (FF, LF, yF) => {
      const EF = new Error(LF || uF[FF]);
      if (EF.code = FF, Error.captureStackTrace && Error.captureStackTrace(EF, HF), !yF) throw EF;
      return EF
    },
    NF = (FF, LF, yF) => {
      let EF = 0,
        VF = 0;
      for (; EF < yF; ++EF) VF |= FF[LF++] << (EF << 3);
      return VF
    },
    rF = (FF, LF) => {
      const EF = FF[0] | FF[1] << 8 | FF[2] << 16;
      if (3126568 == EF && 253 == FF[3]) {
        const EF = FF[4],
          VF = EF >> 5 & 1,
          ZF = EF >> 2 & 1,
          pF = 3 & EF,
          uF = EF >> 6;
        8 & EF && HF(0);
        let rF = 6 - VF;
        const AF = 3 == pF ? 4 : pF,
          CF = NF(FF, rF, AF);
        rF += AF;
        const JF = uF ? 1 << uF : VF,
          GF = NF(FF, rF, JF) + (1 == uF && 256);
        let eF = GF;
        if (!VF) {
          const LF = 1 << 10 + (FF[5] >> 3);
          eF = LF + (LF >> 3) * (7 & FF[5])
        }
        eF > 2145386496 && HF(1);
        const bF = new yF((1 == LF ? GF || eF : LF ? 0 : eF) + 12);
        return bF[0] = 1, bF[4] = 4, bF[8] = 8, {
          b: rF + JF,
          y: 0,
          l: 0,
          d: CF,
          w: LF && 1 != LF ? LF : bF.subarray(12),
          e: eF,
          o: new UF(bF.buffer, 0, 3),
          u: GF,
          c: ZF,
          m: Math.min(131072, eF)
        }
      }
      if (25481893 == (EF >> 4 | FF[3] << 20)) return 8 + (((VF = FF)[ZF = 4] | VF[ZF + 1] << 8 | VF[ZF + 2] << 16 | VF[ZF + 3] << 24) >>> 0);
      var VF, ZF;
      HF(0)
    },
    AF = FF => {
      let LF = 0;
      for (; 1 << LF <= FF; ++LF);
      return LF - 1
    },
    CF = (FF, UF, ZF) => {
      let pF = 4 + (UF << 3);
      const uF = 5 + (15 & FF[UF]);
      uF > ZF && HF(3);
      const NF = 1 << uF;
      let rF = NF,
        CF = -1,
        JF = -1,
        GF = -1,
        eF = NF;
      const bF = new LF(512 + (NF << 2)),
        vF = new VF(bF, 0, 256),
        QF = new EF(bF, 0, 256),
        MF = new EF(bF, 512, NF),
        wF = 512 + (NF << 1),
        aF = new yF(bF, wF, NF),
        RF = new yF(bF, wF + NF);
      for (; CF < 255 && rF > 0;) {
        const LF = AF(rF + 1),
          yF = pF >> 3,
          EF = (1 << LF + 1) - 1;
        let VF = (FF[yF] | FF[yF + 1] << 8 | FF[yF + 2] << 16) >> (7 & pF) & EF;
        const UF = (1 << LF) - 1,
          ZF = EF - rF - 1,
          uF = VF & UF;
        if (uF < ZF ? (pF += LF, VF = uF) : (pF += LF + 1, VF > UF && (VF -= ZF)), vF[++CF] = --VF, -1 == VF ? (rF += VF, aF[--eF] = CF) : rF -= VF, !VF)
          do {
            const LF = pF >> 3;
            JF = (FF[LF] | FF[LF + 1] << 8) >> (7 & pF) & 3, pF += 2, CF += JF
          } while (3 == JF)
      }(CF > 255 || rF) && HF(0);
      let qF = 0;
      const gF = (NF >> 1) + (NF >> 3) + 3,
        fF = NF - 1;
      for (let LF = 0; LF <= CF; ++LF) {
        const FF = vF[LF];
        if (FF < 1) QF[LF] = -FF;
        else
          for (GF = 0; GF < FF; ++GF) {
            aF[qF] = LF;
            do {
              qF = qF + gF & fF
            } while (qF >= eF)
          }
      }
      for (qF && HF(0), GF = 0; GF < NF; ++GF) {
        const FF = QF[aF[GF]]++,
          LF = RF[GF] = uF - AF(FF);
        MF[GF] = (FF << LF) - NF
      }
      return [pF + 7 >> 3, {
        b: uF,
        s: aF,
        n: RF,
        t: MF
      }]
    },
    JF = CF(new yF([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    GF = CF(new yF([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    eF = CF(new yF([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    bF = (FF, LF) => {
      const yF = FF.length,
        EF = new UF(yF);
      for (let VF = 0; VF < yF; ++VF) EF[VF] = LF, LF += 1 << FF[VF];
      return EF
    },
    vF = new yF(new UF([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    QF = bF(vF, 0),
    MF = new yF(new UF([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    wF = bF(MF, 3),
    aF = (FF, LF, yF) => {
      const EF = FF.length,
        VF = LF.length,
        UF = FF[EF - 1],
        ZF = (1 << yF.b) - 1,
        pF = -yF.b;
      UF || HF(0);
      let uF = 0,
        NF = yF.b,
        rF = (EF << 3) - 8 + AF(UF) - NF,
        CF = -1;
      for (; rF > pF && CF < VF;) {
        const EF = rF >> 3;
        uF = (uF << NF | (FF[EF] | FF[EF + 1] << 8 | FF[EF + 2] << 16) >> (7 & rF)) & ZF, LF[++CF] = yF.s[uF], rF -= NF = yF.n[uF]
      }
      rF == pF && CF + 1 == VF || HF(0)
    },
    RF = (FF, LF, yF) => {
      let EF = 6;
      const VF = LF.length + 3 >> 2,
        UF = VF << 1,
        ZF = VF + UF;
      aF(FF.subarray(EF, EF += FF[0] | FF[1] << 8), LF.subarray(0, VF), yF), aF(FF.subarray(EF, EF += FF[2] | FF[3] << 8), LF.subarray(VF, UF), yF), aF(FF.subarray(EF, EF += FF[4] | FF[5] << 8), LF.subarray(UF, ZF), yF), aF(FF.subarray(EF), LF.subarray(ZF), yF)
    },
    qF = (FF, LF, VF) => {
      let UF = LF.b;
      const uF = FF[UF],
        NF = uF >> 1 & 3;
      LF.l = 1 & uF;
      const rF = uF >> 3 | FF[UF + 1] << 5 | FF[UF + 2] << 13,
        bF = (UF += 3) + rF;
      if (1 == NF) {
        if (UF >= FF.length) return;
        return LF.b = UF + 1, VF ? (pF(VF, FF[UF], LF.y, LF.y += rF), VF) : pF(new yF(rF), FF[UF])
      }
      if (!(bF > FF.length)) {
        if (0 == NF) return LF.b = bF, VF ? (VF.set(FF.subarray(UF, bF), LF.y), LF.y += rF, VF) : ZF(FF, UF, bF);
        if (2 == NF) {
          const uF = FF[UF],
            NF = 3 & uF,
            rF = uF >> 2 & 3;
          let qF = uF >> 4,
            gF = 0,
            fF = 0;
          NF < 2 ? 1 & rF ? qF |= FF[++UF] << 4 | (2 & rF && FF[++UF] << 12) : qF = uF >> 3 : (fF = rF, rF < 2 ? (qF |= (63 & FF[++UF]) << 4, gF = FF[UF] >> 6 | FF[++UF] << 2) : 2 == rF ? (qF |= FF[++UF] << 4 | (3 & FF[++UF]) << 12, gF = FF[UF] >> 2 | FF[++UF] << 6) : (qF |= FF[++UF] << 4 | (63 & FF[++UF]) << 12, gF = FF[UF] >> 6 | FF[++UF] << 2 | FF[++UF] << 10)), ++UF;
          let tF = VF ? VF.subarray(LF.y, LF.y + LF.m) : new yF(LF.m),
            XF = tF.length - qF;
          if (XF < 0 && HF(0), 0 == NF) tF.set(FF.subarray(UF, UF += qF), XF);
          else if (1 == NF) pF(tF, FF[UF++], XF);
          else {
            let VF = LF.h;
            if (2 == NF) {
              const ZF = ((FF, LF) => {
                let VF = 0,
                  UF = -1;
                const ZF = new yF(292),
                  uF = FF[LF],
                  NF = ZF.subarray(0, 256),
                  rF = ZF.subarray(256, 268),
                  JF = new EF(ZF.buffer, 268);
                if (uF < 128) {
                  const [yF, EF] = CF(FF, LF + 1, 6), VF = yF << 3, ZF = FF[LF += uF];
                  ZF || HF(0);
                  let pF = 0,
                    rF = 0,
                    JF = EF.b,
                    GF = JF,
                    eF = (++LF << 3) - 8 + AF(ZF);
                  for (; UF > 254 && HF(0), eF -= JF, !(eF < VF);) {
                    let LF = eF >> 3;
                    if (pF += (FF[LF] | FF[LF + 1] << 8) >> (7 & eF) & (1 << JF) - 1, NF[++UF] = EF.s[pF], eF -= GF, eF < VF) break;
                    LF = eF >> 3, rF += (FF[LF] | FF[LF + 1] << 8) >> (7 & eF) & (1 << GF) - 1, NF[++UF] = EF.s[rF], JF = EF.n[pF], pF = EF.t[pF], GF = EF.n[rF], rF = EF.t[rF]
                  }++UF > 255 && HF(0)
                } else {
                  for (UF = uF - 127; VF < UF; VF += 2) {
                    const yF = FF[++LF];
                    NF[VF] = yF >> 4, NF[VF + 1] = 15 & yF
                  }++LF
                }
                let GF = 0;
                for (VF = 0; VF < UF; ++VF) {
                  const FF = NF[VF];
                  FF > 11 && HF(0), GF += FF && 1 << FF - 1
                }
                const eF = AF(GF) + 1,
                  bF = 1 << eF,
                  vF = bF - GF;
                for (vF & vF - 1 && HF(0), NF[UF++] = AF(vF) + 1, VF = 0; VF < UF; ++VF) {
                  const FF = NF[VF];
                  ++rF[NF[VF] = FF && eF + 1 - FF]
                }
                const QF = new yF(bF << 1),
                  MF = QF.subarray(0, bF),
                  wF = QF.subarray(bF);
                for (JF[eF] = 0, VF = eF; VF > 0; --VF) {
                  const FF = JF[VF];
                  pF(wF, VF, FF, JF[VF - 1] = FF + rF[VF] * (1 << eF - VF))
                }
                for (JF[0] != bF && HF(0), VF = 0; VF < UF; ++VF) {
                  const FF = NF[VF];
                  if (FF) {
                    const LF = JF[FF];
                    pF(MF, VF, LF, JF[FF] = LF + (1 << eF - FF))
                  }
                }
                return [LF, {
                  n: wF,
                  b: eF,
                  s: MF
                }]
              })(FF, UF);
              gF += UF - (UF = ZF[0]), LF.h = VF = ZF[1]
            } else VF || HF(0);
            (fF ? RF : aF)(FF.subarray(UF, UF += gF), tF.subarray(XF), VF)
          }
          let kF = FF[UF++];
          if (kF) {
            255 == kF ? kF = 32512 + (FF[UF++] | FF[UF++] << 8) : kF > 127 && (kF = kF - 128 << 8 | FF[UF++]);
            const pF = FF[UF++];
            3 & pF && HF(0);
            const uF = [GF, eF, JF];
            for (let VF = 2; VF > -1; --VF) {
              const ZF = pF >> 2 + (VF << 1) & 3;
              if (1 == ZF) {
                const LF = new yF([0, 0, FF[UF++]]);
                uF[VF] = {
                  s: LF.subarray(2, 3),
                  n: LF.subarray(0, 1),
                  t: new EF(LF.buffer, 0, 1),
                  b: 0
                }
              } else 2 == ZF ? [UF, uF[VF]] = CF(FF, UF, 9 - (1 & VF)) : 3 == ZF && (LF.t || HF(0), uF[VF] = LF.t[VF])
            }
            const [NF, rF, aF] = LF.t = uF, RF = FF[bF - 1];
            RF || HF(0);
            let qF = (bF << 3) - 8 + AF(RF) - aF.b,
              gF = qF >> 3,
              fF = 0,
              PF = (FF[gF] | FF[gF + 1] << 8) >> (7 & qF) & (1 << aF.b) - 1;
            gF = (qF -= rF.b) >> 3;
            let nF = (FF[gF] | FF[gF + 1] << 8) >> (7 & qF) & (1 << rF.b) - 1;
            gF = (qF -= NF.b) >> 3;
            let IF = (FF[gF] | FF[gF + 1] << 8) >> (7 & qF) & (1 << NF.b) - 1;
            for (++kF; --kF;) {
              const yF = aF.s[PF],
                EF = aF.n[PF],
                VF = NF.s[IF],
                UF = NF.n[IF],
                ZF = rF.s[nF],
                pF = rF.n[nF];
              gF = (qF -= ZF) >> 3;
              const uF = 1 << ZF;
              let AF = uF + ((FF[gF] | FF[gF + 1] << 8 | FF[gF + 2] << 16 | FF[gF + 3] << 24) >>> (7 & qF) & uF - 1);
              gF = (qF -= MF[VF]) >> 3;
              let CF = wF[VF] + ((FF[gF] | FF[gF + 1] << 8 | FF[gF + 2] << 16) >> (7 & qF) & (1 << MF[VF]) - 1);
              gF = (qF -= vF[yF]) >> 3;
              const JF = QF[yF] + ((FF[gF] | FF[gF + 1] << 8 | FF[gF + 2] << 16) >> (7 & qF) & (1 << vF[yF]) - 1);
              if ((qF < 0 || XF + JF > tF.length || fF + JF + CF > tF.length) && HF(0), gF = (qF -= EF) >> 3, PF = aF.t[PF] + ((FF[gF] | FF[gF + 1] << 8) >> (7 & qF) & (1 << EF) - 1), gF = (qF -= UF) >> 3, IF = NF.t[IF] + ((FF[gF] | FF[gF + 1] << 8) >> (7 & qF) & (1 << UF) - 1), gF = (qF -= pF) >> 3, nF = rF.t[nF] + ((FF[gF] | FF[gF + 1] << 8) >> (7 & qF) & (1 << pF) - 1), AF > 3) LF.o[2] = LF.o[1], LF.o[1] = LF.o[0], LF.o[0] = AF -= 3;
              else {
                const FF = AF - (0 != JF);
                FF ? (AF = 3 == FF ? LF.o[0] - 1 : LF.o[FF], FF > 1 && (LF.o[2] = LF.o[1]), LF.o[1] = LF.o[0], LF.o[0] = AF) : AF = LF.o[0]
              }
              for (let FF = 0; FF < JF; ++FF) tF[fF + FF] = tF[XF + FF];
              fF += JF, XF += JF;
              let GF = fF - AF;
              if (GF < 0) {
                let FF = -GF;
                const yF = LF.e + GF;
                yF < 0 && HF(4), FF > CF && (FF = CF);
                for (let EF = 0; EF < FF; ++EF) tF[fF + EF] = LF.w[yF + EF];
                fF += FF, CF -= FF, GF = 0
              }
              for (let FF = 0; FF < CF; ++FF) tF[fF + FF] = tF[GF + FF];
              fF += CF
            }
            if (fF != XF)
              for (; XF < tF.length;) tF[fF++] = tF[XF++];
            else fF = tF.length;
            VF ? LF.y += fF : tF = ZF(tF, 0, fF)
          } else if (VF) {
            if (LF.y += qF, XF)
              for (let FF = 0; FF < qF; ++FF) tF[FF] = tF[XF + FF]
          } else XF && (tF = ZF(tF, XF));
          return LF.b = bF, tF
        }
        HF(2)
      }
    };
  class gF {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(FF) {
      this.size = FF
    }
    push(FF) {
      if (this.done) return;
      if (this.parts.push(FF), this.held += FF.length, this.held < this.needed) return;
      const LF = ((FF, LF) => {
        if (1 == FF.length) return FF[0];
        const EF = new yF(LF);
        for (let yF = 0, VF = 0; yF < FF.length; ++yF) {
          const LF = FF[yF];
          EF.set(LF, VF), VF += LF.length
        }
        return EF
      })(this.parts, this.held);
      let EF = this.st;
      if (!EF) {
        const FF = rF(LF, new yF(0));
        "number" != typeof FF && FF.u === this.size || HF(0, `not a zstd frame of ${this.size} bytes`), EF = this.st = rF(LF, 1), EF.e = 0, this.output = EF.w
      }
      for (;;) {
        const FF = LF.length - EF.b;
        if (FF < 3) {
          this.needed = 3;
          break
        }
        const yF = LF[EF.b],
          VF = yF >> 1 & 3;
        3 == VF && HF(2);
        const UF = yF >> 3 | LF[EF.b + 1] << 5 | LF[EF.b + 2] << 13;
        UF > EF.m && HF(0), 0 == VF && EF.y + UF > EF.u && HF(0);
        const ZF = 1 == VF ? 4 : 3 + UF;
        if (FF < ZF) {
          this.needed = ZF;
          break
        }
        if (qF(LF, EF, EF.w) || HF(5), EF.e = EF.y, (EF.y > EF.u || EF.l && EF.y != EF.u) && HF(0), EF.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = EF.y;
      const VF = LF.subarray(EF.b);
      this.parts = VF.length ? [VF] : [], this.held = VF.length, EF.b = 0
    }
  }
  class fF {
    post;
    href = "";
    vr = null;
    given = 0;
    stopped = !1;
    constructor(FF) {
      this.post = FF
    }
    take(LF) {
      if (!this.stopped) try {
        this.answer(LF)
      } catch (yF) {
        this.stop(yF instanceof RangeError ? `out of memory decoding ${this.href}: ${FF(yF)}` : `${this.href} did not decode: ${FF(yF)}`)
      }
    }
    answer(FF) {
      if (null === this.vr) {
        const [LF, yF] = FF;
        return this.href = LF, void(this.vr = new gF(yF))
      }
      if (null === FF) return void this.stop(`${this.href} ended before its module did`);
      const LF = this.vr;
      LF.push(FF);
      const {
        output: yF,
        decoded: EF
      } = LF;
      if (null !== yF && EF > this.given) {
        const FF = yF.slice(this.given, EF).buffer;
        this.given = EF, this.post(FF, [FF])
      }
      LF.done && this.stop(!0)
    }
    stop(FF) {
      this.stopped = !0, this.post(FF)
    }
  }
  const tF = globalThis.WorkerGlobalScope;
  if (void 0 !== tF && globalThis instanceof tF) {
    const FF = globalThis,
      LF = new fF((function(LF) {
        let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        FF.postMessage(LF, yF)
      }));
    FF.addEventListener("message", (FF => {
      let {
        data: yF
      } = FF;
      LF.take(yF)
    }))
  }
})();