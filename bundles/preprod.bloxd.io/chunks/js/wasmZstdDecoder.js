(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ii = __webpack_require__.u,
        ui = __webpack_require__.e,
        Ui = {},
        ei = {};
      __webpack_require__.u = function(ui) {
        return ii(ui) + (Ui.hasOwnProperty(ui) ? "?" + Ui[ui] : "")
      }, __webpack_require__.e = function(Ri) {
        return ui(Ri).catch((function(ui) {
          var Wi = ei.hasOwnProperty(Ri) ? ei[Ri] : 4;
          if (Wi < 1) {
            var mi = ii(Ri);
            if (ui.message = "Loading chunk " + Ri + " failed after 4 retries.\n(" + mi + ")", ui.request = mi, Ui[Ri] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete ei[Ri]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ui.code) {
              var li = __webpack_require__.miniCssF(Ri);
              ui.message = ui.message.replace("Loading chunk", "Loading CSS chunk").replace(mi, li), ui.request = li, "function" === typeof reportError ? reportError(ui) : console.error(ui);
              var Gi = [];
              return __webpack_require__.f.j(Ri, Gi), Promise.all(Gi)
            }
            throw ui
          }
          return new Promise((function(ii) {
            var ui = 4 - Wi + 1;
            setTimeout((function() {
              var ui = "cache-bust=" + Date.now();
              Ui[Ri] = ui, ei[Ri] = Wi - 1, ii(__webpack_require__.e(Ri))
            }), function(ii) {
              return 500 * Math.pow(2, ii)
            }(ui))
          }))
        }))
      }
    }
  })();

  function ii(ii) {
    return ii instanceof Error ? ii.message : String(ii)
  }
  const ui = ArrayBuffer,
    Ui = Uint8Array,
    ei = Uint16Array,
    Ri = Int16Array,
    Wi = Int32Array,
    mi = (ii, ui, ei) => {
      if (Ui.prototype.slice) return Ui.prototype.slice.call(ii, ui, ei);
      (null == ui || ui < 0) && (ui = 0), (null == ei || ei > ii.length) && (ei = ii.length);
      const Ri = new Ui(ei - ui);
      return Ri.set(ii.subarray(ui, ei)), Ri
    },
    li = (ii, ui, ei, Ri) => {
      if (Ui.prototype.fill) return Ui.prototype.fill.call(ii, ui, ei, Ri);
      for ((null == ei || ei < 0) && (ei = 0), (null == Ri || Ri > ii.length) && (Ri = ii.length); ei < Ri; ++ei) ii[ei] = ui;
      return ii
    },
    Gi = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    Ii = (ii, ui, Ui) => {
      const ei = new Error(ui || Gi[ii]);
      if (ei.code = ii, Error.captureStackTrace && Error.captureStackTrace(ei, Ii), !Ui) throw ei;
      return ei
    },
    vi = (ii, ui, Ui) => {
      let ei = 0,
        Ri = 0;
      for (; ei < Ui; ++ei) Ri |= ii[ui++] << (ei << 3);
      return Ri
    },
    Si = (ii, ui) => {
      const ei = ii[0] | ii[1] << 8 | ii[2] << 16;
      if (3126568 == ei && 253 == ii[3]) {
        const ei = ii[4],
          Ri = ei >> 5 & 1,
          mi = ei >> 2 & 1,
          li = 3 & ei,
          Gi = ei >> 6;
        8 & ei && Ii(0);
        let Si = 6 - Ri;
        const Pi = 3 == li ? 4 : li,
          Di = vi(ii, Si, Pi);
        Si += Pi;
        const Zi = Gi ? 1 << Gi : Ri,
          Xi = vi(ii, Si, Zi) + (1 == Gi && 256);
        let Qi = Xi;
        if (!Ri) {
          const ui = 1 << 10 + (ii[5] >> 3);
          Qi = ui + (ui >> 3) * (7 & ii[5])
        }
        Qi > 2145386496 && Ii(1);
        const zi = new Ui((1 == ui ? Xi || Qi : ui ? 0 : Qi) + 12);
        return zi[0] = 1, zi[4] = 4, zi[8] = 8, {
          b: Si + Zi,
          y: 0,
          l: 0,
          d: Di,
          w: ui && 1 != ui ? ui : zi.subarray(12),
          e: Qi,
          o: new Wi(zi.buffer, 0, 3),
          u: Xi,
          c: mi,
          m: Math.min(131072, Qi)
        }
      }
      if (25481893 == (ei >> 4 | ii[3] << 20)) return 8 + (((Ri = ii)[mi = 4] | Ri[mi + 1] << 8 | Ri[mi + 2] << 16 | Ri[mi + 3] << 24) >>> 0);
      var Ri, mi;
      Ii(0)
    },
    Pi = ii => {
      let ui = 0;
      for (; 1 << ui <= ii; ++ui);
      return ui - 1
    },
    Di = (ii, Wi, mi) => {
      let li = 4 + (Wi << 3);
      const Gi = 5 + (15 & ii[Wi]);
      Gi > mi && Ii(3);
      const vi = 1 << Gi;
      let Si = vi,
        Di = -1,
        Zi = -1,
        Xi = -1,
        Qi = vi;
      const zi = new ui(512 + (vi << 2)),
        Yi = new Ri(zi, 0, 256),
        di = new ei(zi, 0, 256),
        si = new ei(zi, 512, vi),
        Oi = 512 + (vi << 1),
        ti = new Ui(zi, Oi, vi),
        Ti = new Ui(zi, Oi + vi);
      for (; Di < 255 && Si > 0;) {
        const ui = Pi(Si + 1),
          Ui = li >> 3,
          ei = (1 << ui + 1) - 1;
        let Ri = (ii[Ui] | ii[Ui + 1] << 8 | ii[Ui + 2] << 16) >> (7 & li) & ei;
        const Wi = (1 << ui) - 1,
          mi = ei - Si - 1,
          Gi = Ri & Wi;
        if (Gi < mi ? (li += ui, Ri = Gi) : (li += ui + 1, Ri > Wi && (Ri -= mi)), Yi[++Di] = --Ri, -1 == Ri ? (Si += Ri, ti[--Qi] = Di) : Si -= Ri, !Ri)
          do {
            const ui = li >> 3;
            Zi = (ii[ui] | ii[ui + 1] << 8) >> (7 & li) & 3, li += 2, Di += Zi
          } while (3 == Zi)
      }(Di > 255 || Si) && Ii(0);
      let qi = 0;
      const gi = (vi >> 1) + (vi >> 3) + 3,
        ri = vi - 1;
      for (let ui = 0; ui <= Di; ++ui) {
        const ii = Yi[ui];
        if (ii < 1) di[ui] = -ii;
        else
          for (Xi = 0; Xi < ii; ++Xi) {
            ti[qi] = ui;
            do {
              qi = qi + gi & ri
            } while (qi >= Qi)
          }
      }
      for (qi && Ii(0), Xi = 0; Xi < vi; ++Xi) {
        const ii = di[ti[Xi]]++,
          ui = Ti[Xi] = Gi - Pi(ii);
        si[Xi] = (ii << ui) - vi
      }
      return [li + 7 >> 3, {
        b: Gi,
        s: ti,
        n: Ti,
        t: si
      }]
    },
    Zi = Di(new Ui([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    Xi = Di(new Ui([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    Qi = Di(new Ui([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    zi = (ii, ui) => {
      const Ui = ii.length,
        ei = new Wi(Ui);
      for (let Ri = 0; Ri < Ui; ++Ri) ei[Ri] = ui, ui += 1 << ii[Ri];
      return ei
    },
    Yi = new Ui(new Wi([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    di = zi(Yi, 0),
    si = new Ui(new Wi([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    Oi = zi(si, 3),
    ti = (ii, ui, Ui) => {
      const ei = ii.length,
        Ri = ui.length,
        Wi = ii[ei - 1],
        mi = (1 << Ui.b) - 1,
        li = -Ui.b;
      Wi || Ii(0);
      let Gi = 0,
        vi = Ui.b,
        Si = (ei << 3) - 8 + Pi(Wi) - vi,
        Di = -1;
      for (; Si > li && Di < Ri;) {
        const ei = Si >> 3;
        Gi = (Gi << vi | (ii[ei] | ii[ei + 1] << 8 | ii[ei + 2] << 16) >> (7 & Si)) & mi, ui[++Di] = Ui.s[Gi], Si -= vi = Ui.n[Gi]
      }
      Si == li && Di + 1 == Ri || Ii(0)
    },
    Ti = (ii, ui, Ui) => {
      let ei = 6;
      const Ri = ui.length + 3 >> 2,
        Wi = Ri << 1,
        mi = Ri + Wi;
      ti(ii.subarray(ei, ei += ii[0] | ii[1] << 8), ui.subarray(0, Ri), Ui), ti(ii.subarray(ei, ei += ii[2] | ii[3] << 8), ui.subarray(Ri, Wi), Ui), ti(ii.subarray(ei, ei += ii[4] | ii[5] << 8), ui.subarray(Wi, mi), Ui), ti(ii.subarray(ei), ui.subarray(mi), Ui)
    },
    qi = (ii, ui, Ri) => {
      let Wi = ui.b;
      const Gi = ii[Wi],
        vi = Gi >> 1 & 3;
      ui.l = 1 & Gi;
      const Si = Gi >> 3 | ii[Wi + 1] << 5 | ii[Wi + 2] << 13,
        zi = (Wi += 3) + Si;
      if (1 == vi) {
        if (Wi >= ii.length) return;
        return ui.b = Wi + 1, Ri ? (li(Ri, ii[Wi], ui.y, ui.y += Si), Ri) : li(new Ui(Si), ii[Wi])
      }
      if (!(zi > ii.length)) {
        if (0 == vi) return ui.b = zi, Ri ? (Ri.set(ii.subarray(Wi, zi), ui.y), ui.y += Si, Ri) : mi(ii, Wi, zi);
        if (2 == vi) {
          const Gi = ii[Wi],
            vi = 3 & Gi,
            Si = Gi >> 2 & 3;
          let qi = Gi >> 4,
            gi = 0,
            ri = 0;
          vi < 2 ? 1 & Si ? qi |= ii[++Wi] << 4 | (2 & Si && ii[++Wi] << 12) : qi = Gi >> 3 : (ri = Si, Si < 2 ? (qi |= (63 & ii[++Wi]) << 4, gi = ii[Wi] >> 6 | ii[++Wi] << 2) : 2 == Si ? (qi |= ii[++Wi] << 4 | (3 & ii[++Wi]) << 12, gi = ii[Wi] >> 2 | ii[++Wi] << 6) : (qi |= ii[++Wi] << 4 | (63 & ii[++Wi]) << 12, gi = ii[Wi] >> 6 | ii[++Wi] << 2 | ii[++Wi] << 10)), ++Wi;
          let ki = Ri ? Ri.subarray(ui.y, ui.y + ui.m) : new Ui(ui.m),
            ji = ki.length - qi;
          if (ji < 0 && Ii(0), 0 == vi) ki.set(ii.subarray(Wi, Wi += qi), ji);
          else if (1 == vi) li(ki, ii[Wi++], ji);
          else {
            let Ri = ui.h;
            if (2 == vi) {
              const mi = ((ii, ui) => {
                let Ri = 0,
                  Wi = -1;
                const mi = new Ui(292),
                  Gi = ii[ui],
                  vi = mi.subarray(0, 256),
                  Si = mi.subarray(256, 268),
                  Zi = new ei(mi.buffer, 268);
                if (Gi < 128) {
                  const [Ui, ei] = Di(ii, ui + 1, 6), Ri = Ui << 3, mi = ii[ui += Gi];
                  mi || Ii(0);
                  let li = 0,
                    Si = 0,
                    Zi = ei.b,
                    Xi = Zi,
                    Qi = (++ui << 3) - 8 + Pi(mi);
                  for (; Wi > 254 && Ii(0), Qi -= Zi, !(Qi < Ri);) {
                    let ui = Qi >> 3;
                    if (li += (ii[ui] | ii[ui + 1] << 8) >> (7 & Qi) & (1 << Zi) - 1, vi[++Wi] = ei.s[li], Qi -= Xi, Qi < Ri) break;
                    ui = Qi >> 3, Si += (ii[ui] | ii[ui + 1] << 8) >> (7 & Qi) & (1 << Xi) - 1, vi[++Wi] = ei.s[Si], Zi = ei.n[li], li = ei.t[li], Xi = ei.n[Si], Si = ei.t[Si]
                  }++Wi > 255 && Ii(0)
                } else {
                  for (Wi = Gi - 127; Ri < Wi; Ri += 2) {
                    const Ui = ii[++ui];
                    vi[Ri] = Ui >> 4, vi[Ri + 1] = 15 & Ui
                  }++ui
                }
                let Xi = 0;
                for (Ri = 0; Ri < Wi; ++Ri) {
                  const ii = vi[Ri];
                  ii > 11 && Ii(0), Xi += ii && 1 << ii - 1
                }
                const Qi = Pi(Xi) + 1,
                  zi = 1 << Qi,
                  Yi = zi - Xi;
                for (Yi & Yi - 1 && Ii(0), vi[Wi++] = Pi(Yi) + 1, Ri = 0; Ri < Wi; ++Ri) {
                  const ii = vi[Ri];
                  ++Si[vi[Ri] = ii && Qi + 1 - ii]
                }
                const di = new Ui(zi << 1),
                  si = di.subarray(0, zi),
                  Oi = di.subarray(zi);
                for (Zi[Qi] = 0, Ri = Qi; Ri > 0; --Ri) {
                  const ii = Zi[Ri];
                  li(Oi, Ri, ii, Zi[Ri - 1] = ii + Si[Ri] * (1 << Qi - Ri))
                }
                for (Zi[0] != zi && Ii(0), Ri = 0; Ri < Wi; ++Ri) {
                  const ii = vi[Ri];
                  if (ii) {
                    const ui = Zi[ii];
                    li(si, Ri, ui, Zi[ii] = ui + (1 << Qi - ii))
                  }
                }
                return [ui, {
                  n: Oi,
                  b: Qi,
                  s: si
                }]
              })(ii, Wi);
              gi += Wi - (Wi = mi[0]), ui.h = Ri = mi[1]
            } else Ri || Ii(0);
            (ri ? Ti : ti)(ii.subarray(Wi, Wi += gi), ki.subarray(ji), Ri)
          }
          let ni = ii[Wi++];
          if (ni) {
            255 == ni ? ni = 32512 + (ii[Wi++] | ii[Wi++] << 8) : ni > 127 && (ni = ni - 128 << 8 | ii[Wi++]);
            const li = ii[Wi++];
            3 & li && Ii(0);
            const Gi = [Xi, Qi, Zi];
            for (let Ri = 2; Ri > -1; --Ri) {
              const mi = li >> 2 + (Ri << 1) & 3;
              if (1 == mi) {
                const ui = new Ui([0, 0, ii[Wi++]]);
                Gi[Ri] = {
                  s: ui.subarray(2, 3),
                  n: ui.subarray(0, 1),
                  t: new ei(ui.buffer, 0, 1),
                  b: 0
                }
              } else 2 == mi ? [Wi, Gi[Ri]] = Di(ii, Wi, 9 - (1 & Ri)) : 3 == mi && (ui.t || Ii(0), Gi[Ri] = ui.t[Ri])
            }
            const [vi, Si, ti] = ui.t = Gi, Ti = ii[zi - 1];
            Ti || Ii(0);
            let qi = (zi << 3) - 8 + Pi(Ti) - ti.b,
              gi = qi >> 3,
              ri = 0,
              Vi = (ii[gi] | ii[gi + 1] << 8) >> (7 & qi) & (1 << ti.b) - 1;
            gi = (qi -= Si.b) >> 3;
            let Hi = (ii[gi] | ii[gi + 1] << 8) >> (7 & qi) & (1 << Si.b) - 1;
            gi = (qi -= vi.b) >> 3;
            let Ei = (ii[gi] | ii[gi + 1] << 8) >> (7 & qi) & (1 << vi.b) - 1;
            for (++ni; --ni;) {
              const Ui = ti.s[Vi],
                ei = ti.n[Vi],
                Ri = vi.s[Ei],
                Wi = vi.n[Ei],
                mi = Si.s[Hi],
                li = Si.n[Hi];
              gi = (qi -= mi) >> 3;
              const Gi = 1 << mi;
              let Pi = Gi + ((ii[gi] | ii[gi + 1] << 8 | ii[gi + 2] << 16 | ii[gi + 3] << 24) >>> (7 & qi) & Gi - 1);
              gi = (qi -= si[Ri]) >> 3;
              let Di = Oi[Ri] + ((ii[gi] | ii[gi + 1] << 8 | ii[gi + 2] << 16) >> (7 & qi) & (1 << si[Ri]) - 1);
              gi = (qi -= Yi[Ui]) >> 3;
              const Zi = di[Ui] + ((ii[gi] | ii[gi + 1] << 8 | ii[gi + 2] << 16) >> (7 & qi) & (1 << Yi[Ui]) - 1);
              if ((qi < 0 || ji + Zi > ki.length || ri + Zi + Di > ki.length) && Ii(0), gi = (qi -= ei) >> 3, Vi = ti.t[Vi] + ((ii[gi] | ii[gi + 1] << 8) >> (7 & qi) & (1 << ei) - 1), gi = (qi -= Wi) >> 3, Ei = vi.t[Ei] + ((ii[gi] | ii[gi + 1] << 8) >> (7 & qi) & (1 << Wi) - 1), gi = (qi -= li) >> 3, Hi = Si.t[Hi] + ((ii[gi] | ii[gi + 1] << 8) >> (7 & qi) & (1 << li) - 1), Pi > 3) ui.o[2] = ui.o[1], ui.o[1] = ui.o[0], ui.o[0] = Pi -= 3;
              else {
                const ii = Pi - (0 != Zi);
                ii ? (Pi = 3 == ii ? ui.o[0] - 1 : ui.o[ii], ii > 1 && (ui.o[2] = ui.o[1]), ui.o[1] = ui.o[0], ui.o[0] = Pi) : Pi = ui.o[0]
              }
              for (let ii = 0; ii < Zi; ++ii) ki[ri + ii] = ki[ji + ii];
              ri += Zi, ji += Zi;
              let Xi = ri - Pi;
              if (Xi < 0) {
                let ii = -Xi;
                const Ui = ui.e + Xi;
                Ui < 0 && Ii(4), ii > Di && (ii = Di);
                for (let ei = 0; ei < ii; ++ei) ki[ri + ei] = ui.w[Ui + ei];
                ri += ii, Di -= ii, Xi = 0
              }
              for (let ii = 0; ii < Di; ++ii) ki[ri + ii] = ki[Xi + ii];
              ri += Di
            }
            if (ri != ji)
              for (; ji < ki.length;) ki[ri++] = ki[ji++];
            else ri = ki.length;
            Ri ? ui.y += ri : ki = mi(ki, 0, ri)
          } else if (Ri) {
            if (ui.y += qi, ji)
              for (let ii = 0; ii < qi; ++ii) ki[ii] = ki[ji + ii]
          } else ji && (ki = mi(ki, ji));
          return ui.b = zi, ki
        }
        Ii(2)
      }
    };
  class gi {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(ii) {
      this.size = ii
    }
    push(ii) {
      if (this.done) return;
      if (this.parts.push(ii), this.held += ii.length, this.held < this.needed) return;
      const ui = ((ii, ui) => {
        if (1 == ii.length) return ii[0];
        const ei = new Ui(ui);
        for (let Ui = 0, Ri = 0; Ui < ii.length; ++Ui) {
          const ui = ii[Ui];
          ei.set(ui, Ri), Ri += ui.length
        }
        return ei
      })(this.parts, this.held);
      let ei = this.st;
      if (!ei) {
        const ii = Si(ui, new Ui(0));
        "number" != typeof ii && ii.u === this.size || Ii(0, `not a zstd frame of ${this.size} bytes`), ei = this.st = Si(ui, 1), ei.e = 0, this.output = ei.w
      }
      for (;;) {
        const ii = ui.length - ei.b;
        if (ii < 3) {
          this.needed = 3;
          break
        }
        const Ui = ui[ei.b],
          Ri = Ui >> 1 & 3;
        3 == Ri && Ii(2);
        const Wi = Ui >> 3 | ui[ei.b + 1] << 5 | ui[ei.b + 2] << 13;
        Wi > ei.m && Ii(0), 0 == Ri && ei.y + Wi > ei.u && Ii(0);
        const mi = 1 == Ri ? 4 : 3 + Wi;
        if (ii < mi) {
          this.needed = mi;
          break
        }
        if (qi(ui, ei, ei.w) || Ii(5), ei.e = ei.y, (ei.y > ei.u || ei.l && ei.y != ei.u) && Ii(0), ei.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = ei.y;
      const Ri = ui.subarray(ei.b);
      this.parts = Ri.length ? [Ri] : [], this.held = Ri.length, ei.b = 0
    }
  }
  class ri {
    post;
    href = "";
    gS = null;
    given = 0;
    stopped = !1;
    constructor(ii) {
      this.post = ii
    }
    take(ui) {
      if (!this.stopped) try {
        this.answer(ui)
      } catch (Ui) {
        this.stop(Ui instanceof RangeError ? `out of memory decoding ${this.href}: ${ii(Ui)}` : `${this.href} did not decode: ${ii(Ui)}`)
      }
    }
    answer(ii) {
      if (null === this.gS) {
        const [ui, Ui] = ii;
        return this.href = ui, void(this.gS = new gi(Ui))
      }
      if (null === ii) return void this.stop(`${this.href} ended before its module did`);
      const ui = this.gS;
      ui.push(ii);
      const {
        output: Ui,
        decoded: ei
      } = ui;
      if (null !== Ui && ei > this.given) {
        const ii = Ui.slice(this.given, ei).buffer;
        this.given = ei, this.post(ii, [ii])
      }
      ui.done && this.stop(!0)
    }
    stop(ii) {
      this.stopped = !0, this.post(ii)
    }
  }
  const ki = globalThis.WorkerGlobalScope;
  if (void 0 !== ki && globalThis instanceof ki) {
    const ii = globalThis,
      ui = new ri((function(ui) {
        let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        ii.postMessage(ui, Ui)
      }));
    ii.addEventListener("message", (ii => {
      let {
        data: Ui
      } = ii;
      ui.take(Ui)
    }))
  }
})();