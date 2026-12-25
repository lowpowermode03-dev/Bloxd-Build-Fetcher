(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        rt = __webpack_require__.e,
        Bt = {},
        kt = {};
      __webpack_require__.u = function(rt) {
        return tt(rt) + (Bt.hasOwnProperty(rt) ? "?" + Bt[rt] : "")
      }, __webpack_require__.e = function(St) {
        return rt(St).catch((function(rt) {
          var Nt = kt.hasOwnProperty(St) ? kt[St] : 4;
          if (Nt < 1) {
            var gt = tt(St);
            if (rt.message = "Loading chunk " + St + " failed after 4 retries.\n(" + gt + ")", rt.request = gt, Bt[St] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kt[St]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === rt.code) {
              var Lt = __webpack_require__.miniCssF(St);
              rt.message = rt.message.replace("Loading chunk", "Loading CSS chunk").replace(gt, Lt), rt.request = Lt, "function" === typeof reportError ? reportError(rt) : console.error(rt);
              var Yt = [];
              return __webpack_require__.f.j(St, Yt), Promise.all(Yt)
            }
            throw rt
          }
          return new Promise((function(tt) {
            var rt = 4 - Nt + 1;
            setTimeout((function() {
              var rt = "cache-bust=" + Date.now();
              Bt[St] = rt, kt[St] = Nt - 1, tt(__webpack_require__.e(St))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(rt))
          }))
        }))
      }
    }
  })();
  const tt = Math.SQRT1_2,
    rt = Math.SQRT1_2 / 2,
    Bt = Math.sqrt(3) / 2,
    kt = 2 * tt,
    St = 2 * rt + Bt;

  function Nt(rt, Bt) {
    const kt = Bt > 0 ? Bt + 1 : 0,
      Nt = .6 * rt - Bt / tt;
    return Math.max(0, Math.min(Nt, (rt - 2 * kt) / St))
  }
  const gt = [15, 15, 15],
    Lt = {
      top: 1,
      left: .85,
      right: .7
    };

  function Yt(tt, rt, Bt, gt) {
    const {
      vertices: Lt,
      uvs: Yt,
      indices: Dt,
      shades: dt
    } = tt, nt = function(tt, rt) {
      const Bt = Nt(tt, rt),
        gt = kt * Bt,
        Lt = St * Bt;
      return {
        left: (tt - gt) / 2,
        top: (tt - Lt) / 2,
        width: gt,
        height: Lt
      }
    }(Bt, gt), Ut = new Float32Array(Lt.length);
    for (let kt = 0; kt < Lt.length; kt += 3) Ut[kt] = nt.left + Lt[kt] * nt.width, Ut[kt + 1] = nt.top + Lt[kt + 1] * nt.height, Ut[kt + 2] = Lt[kt + 2];
    const Mt = new Float32Array(Bt * Bt).fill(-1 / 0),
      it = new Uint8ClampedArray(Bt * Bt * 4),
      Wt = 255 * tt.alphaCutoff;
    for (let kt = 0; kt < Dt.length; kt += 3) {
      const [tt, St, Nt] = [Dt[kt], Dt[kt + 1], Dt[kt + 2]], [gt, Lt, xt] = [3 * tt, 3 * St, 3 * Nt], [nt, ft, Kt, Zt, Xt, Qt] = [Ut[gt], Ut[gt + 1], Ut[Lt], Ut[Lt + 1], Ut[xt], Ut[xt + 1]], wt = (Kt - nt) * (Qt - ft) - (Xt - nt) * (Zt - ft);
      if (Math.abs(wt) < 1e-9) continue;
      const ht = dt[kt / 3],
        [Ot, jt, Pt, ct, bt, mt] = [Yt[2 * tt], Yt[2 * tt + 1], Yt[2 * St], Yt[2 * St + 1], Yt[2 * Nt], Yt[2 * Nt + 1]],
        yt = Math.max(0, Math.floor(Math.min(nt, Kt, Xt))),
        Ft = Math.min(Bt - 1, Math.ceil(Math.max(nt, Kt, Xt))),
        pt = Math.max(0, Math.floor(Math.min(ft, Zt, Qt))),
        st = Math.min(Bt - 1, Math.ceil(Math.max(ft, Zt, Qt)));
      for (let kt = pt; kt <= st; kt++)
        for (let tt = yt; tt <= Ft; tt++) {
          const [St, Nt] = [tt + .5, kt + .5], Yt = ((St - nt) * (Qt - ft) - (Xt - nt) * (Nt - ft)) / wt, Dt = ((Kt - nt) * (Nt - ft) - (St - nt) * (Zt - ft)) / wt, dt = 1 - Yt - Dt;
          if (dt < 0 || Yt < 0 || Dt < 0) continue;
          const yt = dt * Ut[gt + 2] + Yt * Ut[Lt + 2] + Dt * Ut[xt + 2],
            Ft = kt * Bt + tt;
          if (yt <= Mt[Ft]) continue;
          const pt = Math.max(0, Math.min(rt.width - 1, Math.floor((dt * Ot + Yt * Pt + Dt * bt) * rt.width))),
            st = 4 * (Math.max(0, Math.min(rt.height - 1, Math.floor((dt * jt + Yt * ct + Dt * mt) * rt.height))) * rt.width + pt);
          rt.pixels[st + 3] < Wt || (Mt[Ft] = yt, it[4 * Ft] = rt.pixels[st] * ht, it[4 * Ft + 1] = rt.pixels[st + 1] * ht, it[4 * Ft + 2] = rt.pixels[st + 2] * ht, it[4 * Ft + 3] = 255)
        }
    }
    return xt(it, Bt, gt), it
  }
  let Dt = NaN,
    dt = new Int32Array(0);

  function xt(tt, rt, Bt) {
    let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rt => 0 !== tt[4 * rt + 3];
    const St = new Uint8Array(rt * rt);
    for (let gt = 0; gt < rt * rt; gt++) St[gt] = kt(gt) ? 1 : 0;
    const Nt = (tt, Bt) => tt >= 0 && Bt >= 0 && tt < rt && Bt < rt && 0 === St[Bt * rt + tt],
      Lt = new Float32Array(rt * rt).fill(1 / 0),
      Yt = function(tt) {
        if (tt !== Dt) {
          const rt = Math.ceil(tt + 1),
            Bt = [];
          for (let kt = -rt; kt <= rt; kt++)
            for (let St = -rt; St <= rt; St++) {
              const rt = St * St + kt * kt;
              rt > 0 && rt < (tt + 1) ** 2 && Bt.push(St, kt, rt)
            }
          Dt = tt, dt = Int32Array.from(Bt)
        }
        return dt
      }(Bt);
    for (let gt = 0; gt < rt; gt++)
      for (let tt = 0; tt < rt; tt++) {
        if (1 === St[gt * rt + tt] && (Nt(tt - 1, gt) || Nt(tt + 1, gt) || Nt(tt, gt - 1) || Nt(tt, gt + 1)))
          for (let Bt = 0; Bt < Yt.length; Bt += 3) {
            const kt = tt + Yt[Bt],
              St = gt + Yt[Bt + 1];
            if (kt >= 0 && St >= 0 && kt < rt && St < rt) {
              const tt = St * rt + kt;
              Lt[tt] = Math.min(Lt[tt], Yt[Bt + 2])
            }
          }
      }
    for (let Dt = 0; Dt < rt * rt; Dt++) 1 !== St[Dt] && Lt[Dt] !== 1 / 0 && (tt.set(gt, 4 * Dt), tt[4 * Dt + 3] = Math.round(255 * Math.min(1, Bt + 1 - Math.sqrt(Lt[Dt]))))
  }
  const nt = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Ut = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Mt = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    it = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    Wt = 1 / 32;
  const ft = 1e-6;

  function Kt(tt, rt, Bt, kt) {
    let {
      origin: St,
      across: Nt,
      down: gt,
      texture: Lt,
      rect: [Yt, Dt, dt, xt],
      shade: nt
    } = kt;
    const Ut = Nt.x * gt.y - Nt.y * gt.x;
    if (Math.abs(Ut) < 1e-9) return;
    const Mt = [St.x, St.x + Nt.x, St.x + gt.x, St.x + Nt.x + gt.x],
      it = [St.y, St.y + Nt.y, St.y + gt.y, St.y + Nt.y + gt.y],
      Wt = Math.max(0, Math.floor(Math.min(...Mt))),
      Kt = Math.min(Bt - 1, Math.ceil(Math.max(...Mt))),
      Zt = Math.max(0, Math.floor(Math.min(...it))),
      Xt = Math.min(Bt - 1, Math.ceil(Math.max(...it)));
    for (let Qt = Zt; Qt <= Xt; Qt++)
      for (let kt = Wt; kt <= Kt; kt++) {
        const Mt = kt + .5 - St.x,
          it = Qt + .5 - St.y,
          Wt = (Mt * gt.y - it * gt.x) / Ut,
          Kt = (Nt.x * it - Nt.y * Mt) / Ut;
        if (Wt < -ft || Wt > 1 + ft || Kt < -ft || Kt > 1 + ft) continue;
        const Zt = Qt * Bt + kt;
        rt[Zt] = 1;
        const Xt = Yt + Math.min(Math.max(Wt, 0), 1) * (dt - Yt),
          wt = Dt + Math.min(Math.max(Kt, 0), 1) * (xt - Dt),
          ht = Math.min(Lt.width - 1, Math.floor(Xt * Lt.width)),
          Ot = 4 * (Math.min(Lt.height - 1, Math.floor(wt * Lt.height)) * Lt.width + ht),
          jt = Lt.pixels[Ot + 3] / 255;
        if (0 === jt) continue;
        const Pt = 4 * Zt,
          ct = tt[Pt + 3] / 255 * (1 - jt),
          bt = jt + ct;
        for (let rt = 0; rt < 3; rt++) tt[Pt + rt] = (Lt.pixels[Ot + rt] * nt * jt + tt[Pt + rt] * ct) / bt;
        tt[Pt + 3] = 255 * bt
      }
  }
  const Zt = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function Xt(tt) {
    const rt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
    if (tt.length < 33 || 2303741511 !== rt.getUint32(0) || 218765834 !== rt.getUint32(4)) throw new Error("not a PNG");
    const Bt = rt.getUint32(16),
      kt = rt.getUint32(20),
      [St, Nt, , , gt] = tt.subarray(24, 29),
      Lt = Zt[Nt],
      Yt = 3 === Nt;
    if (void 0 === Lt || 0 !== gt || !(8 === St || 1 === Lt && [1, 2, 4].includes(St))) throw new Error(`a PNG of colour type ${Nt}, ${St} bits, interlace ${gt}`);
    if (Bt < 1 || kt < 1 || Bt * kt > 1048576) throw new Error(`a PNG of ${Bt}x${kt}`);
    let Dt = new Uint8Array(0);
    const dt = [];
    for (let Wt = 33; Wt + 12 <= tt.length;) {
      const Bt = rt.getUint32(Wt),
        kt = String.fromCharCode(...tt.subarray(Wt + 4, Wt + 8)),
        St = tt.slice(Wt + 8, Wt + 8 + Bt);
      if ("PLTE" === kt) {
        Dt = new Uint8Array(Bt / 3 * 4).fill(255);
        for (let tt = 0; tt < Bt; tt++) Dt[4 * Math.floor(tt / 3) + tt % 3] = St[tt]
      } else if ("tRNS" === kt) {
        if (!Yt) throw new Error("a PNG with a transparent colour key");
        for (let tt = 0; tt < Bt; tt++) Dt[4 * tt + 3] = St[tt]
      } else "IDAT" === kt && dt.push(St);
      Wt += 12 + Bt
    }
    const xt = new Uint8Array(await new Response(new Blob(dt).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      nt = Math.ceil(Bt * Lt * St / 8);
    if (xt.length !== (nt + 1) * kt) throw new Error(`a PNG's image data is ${xt.length} bytes, not ${(nt+1)*kt}`);
    ! function(tt, rt, Bt, kt) {
      for (let St = 0; St < Bt; St++) {
        const Bt = St * (rt + 1) + 1,
          Nt = tt[Bt - 1];
        if (Nt > 4) throw new Error(`a PNG row filter ${Nt}`);
        for (let gt = 0; 0 !== Nt && gt < rt; gt++) {
          const Lt = gt >= kt ? tt[Bt + gt - kt] : 0,
            Yt = St > 0 ? tt[Bt + gt - rt - 1] : 0;
          let Dt = Lt;
          if (2 === Nt) Dt = Yt;
          else if (3 === Nt) Dt = Lt + Yt >> 1;
          else if (4 === Nt) {
            const Nt = gt >= kt && St > 0 ? tt[Bt + gt - rt - 1 - kt] : 0,
              dt = Math.abs(Yt - Nt),
              xt = Math.abs(Lt - Nt),
              nt = Math.abs(Lt + Yt - 2 * Nt);
            Dt = dt <= xt && dt <= nt ? Lt : xt <= nt ? Yt : Nt
          }
          tt[Bt + gt] += Dt
        }
      }
    }(xt, nt, kt, Math.ceil(Lt * St / 8));
    const Ut = new Uint8Array(Bt * kt * 4),
      Mt = (1 << St) - 1,
      it = 255 / Mt;
    for (let Wt = 0, ft = 0; Wt < kt; Wt++) {
      const tt = Wt * (nt + 1) + 1;
      for (let rt = 0; rt < Bt; rt++, ft += 4) {
        if (1 === Lt) {
          const Bt = rt * St,
            kt = xt[tt + (Bt >> 3)] >> 8 - St - (7 & Bt) & Mt;
          if (Yt) {
            if (4 * kt >= Dt.length) throw new Error("a PNG palette index past its palette");
            Ut.set(Dt.subarray(4 * kt, 4 * kt + 4), ft)
          } else Ut.fill(kt * it, ft, ft + 3), Ut[ft + 3] = 255;
          continue
        }
        const Bt = tt + rt * Lt,
          kt = Lt > 2;
        Ut[ft] = xt[Bt], Ut[ft + 1] = xt[kt ? Bt + 1 : Bt], Ut[ft + 2] = xt[kt ? Bt + 2 : Bt], Ut[ft + 3] = Lt % 2 === 0 ? xt[Bt + Lt - 1] : 255
      }
    }
    return {
      width: Bt,
      height: kt,
      pixels: Ut
    }
  }

  function Qt(tt, rt, Bt, kt, St) {
    let [Nt, gt] = rt, [Lt, Yt] = kt;
    const Dt = new Float64Array(7),
      dt = (rt, Bt, kt, St) => {
        Dt.fill(0);
        for (let gt = Bt; gt < St; gt++)
          for (let Bt = rt; Bt < kt; Bt++) {
            const rt = 4 * (gt * Nt + Bt),
              kt = tt[rt + 3];
            Dt[3] += kt;
            for (let Bt = 0; Bt < 3; Bt++) Dt[Bt] += tt[rt + Bt] * kt, Dt[4 + Bt] += tt[rt + Bt]
          }
      },
      xt = (tt, rt, Bt) => Math.floor(Math.max(tt, 0) * Bt / rt),
      nt = (tt, rt, Bt) => Math.min(Math.ceil((Math.min(tt, rt - 1) + 1) * Bt / rt), Bt);
    for (let Ut = 0, Mt = 0; Ut < Yt; Ut++) {
      const [tt, rt] = [xt(Ut, Yt, gt), nt(Ut, Yt, gt)];
      for (let kt = 0; kt < Lt; kt++, Mt += 4) {
        const [it, Wt] = [xt(kt, Lt, Nt), nt(kt, Lt, Nt)], ft = (Wt - it) * (rt - tt);
        dt(it, tt, Wt, rt);
        let [Kt, Zt] = [Dt[3], 0];
        if (Bt[Mt + 3] = Math.round(Kt / ft), 0 === Kt) {
          const [tt, rt, Bt] = Dt.subarray(4);
          St && (dt(xt(kt - 2, Lt, Nt), xt(Ut - 2, Yt, gt), nt(kt + 2, Lt, Nt), nt(Ut + 2, Yt, gt)), Kt = Dt[3]), 0 === Kt && (Dt.set([tt, rt, Bt], 4), [Kt, Zt] = [ft, 4])
        }
        for (let tt = 0; tt < 3; tt++) Bt[Mt + tt] = Math.round(Dt[Zt + tt] / Kt)
      }
    }
  }
  async function wt(tt, rt, Bt) {
    const kt = await Xt(tt);
    if (rt) {
      const tt = 4 * kt.width,
        rt = new Uint8Array(kt.pixels.length);
      for (let Bt = 0; Bt < kt.height; Bt++) rt.set(kt.pixels.subarray(Bt * tt, (Bt + 1) * tt), (kt.height - 1 - Bt) * tt);
      kt.pixels = rt
    }
    return function(tt, rt) {
      const {
        width: Bt,
        height: kt
      } = tt, St = 32 - Math.clz32(Math.max(Bt, kt)), Nt = Array.from({
        length: St
      }, ((tt, rt) => [Math.max(Bt >> rt, 1), Math.max(kt >> rt, 1)])), gt = new Uint8Array(Nt.reduce(((tt, rt) => {
        let [Bt, kt] = rt;
        return tt + Bt * kt * 4
      }), 0));
      let Lt = tt.pixels,
        Yt = Nt[0],
        Dt = 0;
      for (const [dt, xt] of Nt.entries()) {
        const tt = gt.subarray(Dt, Dt + xt[0] * xt[1] * 4);
        0 !== dt || rt ? Qt(Lt, Yt, tt, xt, rt) : tt.set(Lt), Lt = tt, Yt = xt, Dt += tt.length
      }
      return {
        width: Bt,
        height: kt,
        texels: gt
      }
    }(kt, Bt)
  }

  function ht(tt, rt, Bt) {
    const kt = tt.get(rt);
    if (void 0 === kt) throw new Error(`no ${Bt} was sent for ${rt.slice(0,100)}`);
    return kt
  }
  const Ot = {
      pixelsOf(tt) {
        const rt = new OffscreenCanvas(tt.width, tt.height),
          Bt = rt.getContext("2d", {
            willReadFrequently: !0
          });
        if (!Bt) throw new Error("no 2D context");
        return Bt.drawImage(tt, 0, 0), tt.close(), {
          width: rt.width,
          height: rt.height,
          pixels: Bt.getImageData(0, 0, rt.width, rt.height).data
        }
      },
      async encode(tt, rt) {
        const Bt = new OffscreenCanvas(rt, rt),
          kt = Bt.getContext("2d", {
            willReadFrequently: !0
          });
        if (!kt) throw new Error("no 2D context");
        kt.putImageData(new ImageData(tt, rt, rt), 0, 0);
        const St = await Bt.convertToBlob();
        return new Promise(((tt, rt) => {
          const Bt = new FileReader;
          Bt.onload = () => {
            tt(Bt.result)
          }, Bt.onerror = () => {
            var tt;
            rt(null !== (tt = Bt.error) && void 0 !== tt ? tt : new Error("the icon did not encode"))
          }, Bt.readAsDataURL(St)
        }))
      }
    },
    jt = globalThis.WorkerGlobalScope;
  void 0 !== jt && globalThis instanceof jt && function(kt, St) {
    const gt = new Map,
      Dt = new Map,
      dt = (tt, rt, Bt) => {
        (async () => {
          try {
            kt.postMessage({
              type: "drawn",
              id: tt,
              url: await St.encode(Bt(), rt)
            })
          } catch (Nt) {
            kt.postMessage({
              type: "failed",
              message: String(Nt)
            })
          }
        })()
      };
    kt.onmessage = ft => {
      let {
        data: Zt
      } = ft;
      if ("texture" === Zt.type) gt.set(Zt.key, St.pixelsOf(Zt.bitmap));
      else if ("sheet" === Zt.type) {
        const {
          width: tt,
          pixels: rt
        } = St.pixelsOf(Zt.bitmap);
        for (const {
            key: Bt,
            top: kt,
            size: St
          }
          of Zt.cells) gt.set(Bt, {
          width: St,
          height: St,
          pixels: rt.slice(kt * tt * 4, (kt + St) * tt * 4)
        })
      } else if ("model" === Zt.type) Dt.set(Zt.name, {
        geometry: Zt.geometry,
        texture: St.pixelsOf(Zt.bitmap)
      });
      else if ("draw" === Zt.type) {
        const {
          id: kt,
          top: St,
          left: Yt,
          right: Dt,
          itemType: ft,
          size: Xt,
          outlineWidth: Qt
        } = Zt;
        dt(kt, Xt, (() => function(kt, St, gt, Yt) {
          const Dt = Nt(gt, Yt),
            dt = Dt * tt,
            nt = Dt * rt,
            Ut = Dt * Bt,
            Mt = Math.max(...St.boxes.map((tt => tt[4]))),
            it = gt / 2,
            ft = nt + (gt - nt - nt - Mt * Ut) / 2,
            Zt = (tt, rt, Bt) => ({
              x: it + (tt - Bt) * dt,
              y: ft - nt + (tt + Bt) * nt + (Mt - rt) * Ut
            }),
            Xt = (tt, rt, Bt, kt, Nt, gt) => ({
              origin: tt,
              across: {
                x: rt.x - tt.x,
                y: rt.y - tt.y
              },
              down: {
                x: Bt.x - tt.x,
                y: Bt.y - tt.y
              },
              texture: kt,
              rect: St.cropFaces ? Nt : [0, 0, 1, 1],
              shade: gt
            }),
            Qt = new Uint8ClampedArray(gt * gt * 4),
            wt = new Uint8Array(gt * gt),
            ht = Lt;
          for (const [tt, rt, Bt, Nt, Lt, xt] of St.boxes) {
            const Yt = Xt(Zt(Nt, Lt, xt), Zt(Nt, Lt, Bt), Zt(Nt, rt, xt), kt.right, St.frameEdges ? [0, 1 - Lt, Wt, 1 - rt] : [1 - xt, 1 - Lt, 1 - Bt, 1 - rt], ht.right),
              Dt = Xt(Zt(tt, Lt, xt), Zt(Nt, Lt, xt), Zt(tt, rt, xt), kt.left, [tt, 1 - Lt, Nt, 1 - rt], ht.left),
              dt = Xt(Zt(tt, Lt, Bt), Zt(Nt, Lt, Bt), Zt(tt, Lt, xt), kt.top, St.frameEdges ? [tt, .96875, Nt, 1] : [tt, Bt, Nt, xt], ht.top);
            for (const tt of [Yt, Dt, dt]) Kt(Qt, wt, gt, tt)
          }
          return xt(Qt, gt, Yt, (tt => 1 === wt[tt])), Qt
        }({
          top: ht(gt, St, "texture"),
          left: ht(gt, Yt, "texture"),
          right: ht(gt, Dt, "texture")
        }, function(tt) {
          return "SlabBlock" === tt ? Ut : "PaneBlock" === tt ? it : "StairsBlock" === tt ? Mt : nt
        }(ft), Xt, Qt)))
      } else if ("levels" === Zt.type) {
        const {
          id: tt,
          png: rt,
          flipY: Bt,
          bleed: St
        } = Zt;
        wt(rt, Bt, St).then((rt => {
          kt.postMessage({
            type: "levels",
            id: tt,
            image: rt
          }, [rt.texels.buffer])
        }), (rt => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", rt), kt.postMessage({
            type: "levels",
            id: tt,
            image: null
          })
        }))
      } else {
        const {
          id: tt,
          name: rt,
          size: Bt,
          outlineWidth: kt
        } = Zt;
        dt(tt, Bt, (() => {
          const {
            geometry: tt,
            texture: St
          } = ht(Dt, rt, "model");
          return Yt(tt, St, Bt, kt)
        }))
      }
    }, kt.postMessage({
      type: "started"
    })
  }(globalThis, Ot)
})();