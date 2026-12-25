export const id = 1;
export const ids = [1];
export const modules = {
  44480: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      drawBlockIcon: () => wt,
      drawBlockIconUrl: () => ht,
      getDrawnBlockIcon: () => Qt,
      resetBlockIconDrawingForTests: () => Kt
    });
    var kt = Bt(44486);
    const St = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Nt = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      gt = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      Lt = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      Yt = 1 / 32;
    const Dt = 1e-6;

    function dt(tt, rt, Bt, kt) {
      let {
        origin: St,
        across: Nt,
        down: gt,
        texture: Lt,
        rect: [Yt, dt, xt, nt],
        shade: Ut
      } = kt;
      const Mt = Nt.x * gt.y - Nt.y * gt.x;
      if (Math.abs(Mt) < 1e-9) return;
      const it = [St.x, St.x + Nt.x, St.x + gt.x, St.x + Nt.x + gt.x],
        Wt = [St.y, St.y + Nt.y, St.y + gt.y, St.y + Nt.y + gt.y],
        ft = Math.max(0, Math.floor(Math.min(...it))),
        Kt = Math.min(Bt - 1, Math.ceil(Math.max(...it))),
        Zt = Math.max(0, Math.floor(Math.min(...Wt))),
        Xt = Math.min(Bt - 1, Math.ceil(Math.max(...Wt)));
      for (let Qt = Zt; Qt <= Xt; Qt++)
        for (let kt = ft; kt <= Kt; kt++) {
          const it = kt + .5 - St.x,
            Wt = Qt + .5 - St.y,
            ft = (it * gt.y - Wt * gt.x) / Mt,
            Kt = (Nt.x * Wt - Nt.y * it) / Mt;
          if (ft < -Dt || ft > 1 + Dt || Kt < -Dt || Kt > 1 + Dt) continue;
          const Zt = Qt * Bt + kt;
          rt[Zt] = 1;
          const Xt = Yt + Math.min(Math.max(ft, 0), 1) * (xt - Yt),
            wt = dt + Math.min(Math.max(Kt, 0), 1) * (nt - dt),
            ht = Math.min(Lt.width - 1, Math.floor(Xt * Lt.width)),
            Ot = 4 * (Math.min(Lt.height - 1, Math.floor(wt * Lt.height)) * Lt.width + ht),
            jt = Lt.pixels[Ot + 3] / 255;
          if (0 === jt) continue;
          const Pt = 4 * Zt,
            ct = tt[Pt + 3] / 255 * (1 - jt),
            bt = jt + ct;
          for (let rt = 0; rt < 3; rt++) tt[Pt + rt] = (Lt.pixels[Ot + rt] * Ut * jt + tt[Pt + rt] * ct) / bt;
          tt[Pt + 3] = 255 * bt
        }
    }
    var xt = Bt(44268),
      nt = Bt(44262),
      Ut = Bt(44270);
    const Mt = new Map,
      it = new Map,
      Wt = new Map,
      ft = new Map;

    function Kt() {
      Mt.clear(), it.clear(), Wt.clear(), ft.clear()
    }

    function Zt(tt, rt, Bt) {
      return `${rt}|${Bt}|${tt}`
    }

    function Xt(tt, rt, Bt) {
      let kt = tt.get(rt);
      return void 0 === kt && (kt = Bt().catch((Bt => {
        throw tt.delete(rt), Bt
      })), tt.set(rt, kt)), kt
    }

    function Qt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return it.get(Zt(tt, rt, Bt))
    }

    function wt(tt, rt, Bt, kt) {
      const St = Zt(tt, rt, Bt);
      return Xt(Mt, St, (async () => {
        const Nt = await Ot(kt(tt), rt, Bt);
        return it.set(St, Nt), Nt
      }))
    }

    function ht(tt, rt, Bt, kt) {
      return Xt(Wt, Zt(tt, rt, Bt), (async () => {
        const St = kt(tt),
          Nt = await (0, nt.e)(St, rt, Bt);
        if (null !== Nt) return Nt;
        const gt = await Ot(St, rt, Bt);
        return (0, Ut.m)("encodeMs", (() => gt.toDataURL()))
      }))
    }
    async function Ot(tt, rt, Bt) {
      let {
        top: Dt,
        left: xt,
        right: nt,
        itemType: Mt
      } = tt;
      const [it, Wt, ft] = await Promise.all([jt(Dt), jt(xt), jt(nt)]);
      return (0, Ut.k)(!1), (0, Ut.m)("rasterMs", (() => {
        const tt = function(tt, rt, Bt, St) {
            const Nt = (0, kt.g)(Bt, St),
              gt = Nt * kt.b.across,
              Lt = Nt * kt.b.down,
              Dt = Nt * kt.b.up,
              xt = Math.max(...rt.boxes.map((tt => tt[4]))),
              nt = Bt / 2,
              Ut = Lt + (Bt - Lt - Lt - xt * Dt) / 2,
              Mt = (tt, rt, Bt) => ({
                x: nt + (tt - Bt) * gt,
                y: Ut - Lt + (tt + Bt) * Lt + (xt - rt) * Dt
              }),
              it = (tt, Bt, kt, St, Nt, gt) => ({
                origin: tt,
                across: {
                  x: Bt.x - tt.x,
                  y: Bt.y - tt.y
                },
                down: {
                  x: kt.x - tt.x,
                  y: kt.y - tt.y
                },
                texture: St,
                rect: rt.cropFaces ? Nt : [0, 0, 1, 1],
                shade: gt
              }),
              Wt = new Uint8ClampedArray(Bt * Bt * 4),
              ft = new Uint8Array(Bt * Bt),
              Kt = kt.e;
            for (const [kt, Zt, Xt, Qt, wt, ht] of rt.boxes) {
              const St = it(Mt(Qt, wt, ht), Mt(Qt, wt, Xt), Mt(Qt, Zt, ht), tt.right, rt.frameEdges ? [0, 1 - wt, Yt, 1 - Zt] : [1 - ht, 1 - wt, 1 - Xt, 1 - Zt], Kt.right),
                Nt = it(Mt(kt, wt, ht), Mt(Qt, wt, ht), Mt(kt, Zt, ht), tt.left, [kt, 1 - wt, Qt, 1 - Zt], Kt.left),
                gt = it(Mt(kt, wt, Xt), Mt(Qt, wt, Xt), Mt(kt, wt, ht), tt.top, rt.frameEdges ? [kt, 1 - Yt, Qt, 1] : [kt, Xt, Qt, ht], Kt.top);
              for (const tt of [St, Nt, gt]) dt(Wt, ft, Bt, tt)
            }
            return (0, kt.i)(Wt, Bt, St, (tt => 1 === ft[tt])), Wt
          }({
            top: it,
            left: Wt,
            right: ft
          }, function(tt) {
            return "SlabBlock" === tt ? Nt : "PaneBlock" === tt ? Lt : "StairsBlock" === tt ? gt : St
          }(Mt), rt, Bt),
          Dt = document.createElement("canvas");
        Dt.width = rt, Dt.height = rt;
        const xt = Dt.getContext("2d", {
          willReadFrequently: !0
        });
        if (!xt) throw new Error("Failed to get 2D context");
        return xt.putImageData(new ImageData(tt, rt, rt), 0, 0), Dt
      }))
    }

    function jt(tt) {
      return Xt(ft, (0, xt.f)(tt), (async () => {
        if ("string" === typeof tt) return Pt(tt);
        const {
          sheetUrl: rt,
          top: Bt,
          size: kt,
          fileUrl: St
        } = tt;
        try {
          return ct(await (0, nt.s)(rt), Bt, kt, kt)
        } catch {
          return Pt(St)
        }
      }))
    }
    async function Pt(tt) {
      const rt = await (0, nt.o)(tt);
      return ct(rt, 0, rt.width, rt.height)
    }

    function ct(tt, rt, Bt, kt) {
      return (0, Ut.m)("textureMs", (() => {
        const St = document.createElement("canvas");
        St.width = Bt, St.height = kt;
        const Nt = St.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Nt) throw new Error("Failed to get 2D context");
        return Nt.drawImage(tt, 0, rt, Bt, kt, 0, 0, Bt, kt), {
          width: Bt,
          height: kt,
          pixels: Nt.getImageData(0, 0, Bt, kt).data
        }
      }))
    }
  },
  44486: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      e: () => Yt,
      g: () => gt,
      i: () => nt,
      j: () => Dt
    });
    const kt = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      St = .6,
      Nt = {
        width: 2 * kt.across,
        height: 2 * kt.down + kt.up
      };

    function gt(tt, rt) {
      const Bt = rt > 0 ? rt + 1 : 0,
        gt = tt * St - rt / kt.across;
      return Math.max(0, Math.min(gt, (tt - 2 * Bt) / Nt.height))
    }
    const Lt = [15, 15, 15],
      Yt = {
        top: 1,
        left: .85,
        right: .7
      };

    function Dt(tt, rt, Bt, kt) {
      const {
        vertices: St,
        uvs: Lt,
        indices: Yt,
        shades: Dt
      } = tt, dt = function(tt, rt) {
        const Bt = gt(tt, rt),
          kt = Nt.width * Bt,
          St = Nt.height * Bt;
        return {
          left: (tt - kt) / 2,
          top: (tt - St) / 2,
          width: kt,
          height: St
        }
      }(Bt, kt), xt = new Float32Array(St.length);
      for (let Nt = 0; Nt < St.length; Nt += 3) xt[Nt] = dt.left + St[Nt] * dt.width, xt[Nt + 1] = dt.top + St[Nt + 1] * dt.height, xt[Nt + 2] = St[Nt + 2];
      const Ut = new Float32Array(Bt * Bt).fill(-1 / 0),
        Mt = new Uint8ClampedArray(Bt * Bt * 4),
        it = 255 * tt.alphaCutoff;
      for (let Nt = 0; Nt < Yt.length; Nt += 3) {
        const [tt, kt, St] = [Yt[Nt], Yt[Nt + 1], Yt[Nt + 2]], [gt, dt, nt] = [3 * tt, 3 * kt, 3 * St], [Wt, ft, Kt, Zt, Xt, Qt] = [xt[gt], xt[gt + 1], xt[dt], xt[dt + 1], xt[nt], xt[nt + 1]], wt = (Kt - Wt) * (Qt - ft) - (Xt - Wt) * (Zt - ft);
        if (Math.abs(wt) < 1e-9) continue;
        const ht = Dt[Nt / 3],
          [Ot, jt, Pt, ct, bt, mt] = [Lt[2 * tt], Lt[2 * tt + 1], Lt[2 * kt], Lt[2 * kt + 1], Lt[2 * St], Lt[2 * St + 1]],
          yt = Math.max(0, Math.floor(Math.min(Wt, Kt, Xt))),
          Ft = Math.min(Bt - 1, Math.ceil(Math.max(Wt, Kt, Xt))),
          pt = Math.max(0, Math.floor(Math.min(ft, Zt, Qt))),
          st = Math.min(Bt - 1, Math.ceil(Math.max(ft, Zt, Qt)));
        for (let Nt = pt; Nt <= st; Nt++)
          for (let tt = yt; tt <= Ft; tt++) {
            const [kt, St] = [tt + .5, Nt + .5], Lt = ((kt - Wt) * (Qt - ft) - (Xt - Wt) * (St - ft)) / wt, Yt = ((Kt - Wt) * (St - ft) - (kt - Wt) * (Zt - ft)) / wt, Dt = 1 - Lt - Yt;
            if (Dt < 0 || Lt < 0 || Yt < 0) continue;
            const yt = Dt * xt[gt + 2] + Lt * xt[dt + 2] + Yt * xt[nt + 2],
              Ft = Nt * Bt + tt;
            if (yt <= Ut[Ft]) continue;
            const pt = Math.max(0, Math.min(rt.width - 1, Math.floor((Dt * Ot + Lt * Pt + Yt * bt) * rt.width))),
              st = 4 * (Math.max(0, Math.min(rt.height - 1, Math.floor((Dt * jt + Lt * ct + Yt * mt) * rt.height))) * rt.width + pt);
            rt.pixels[st + 3] < it || (Ut[Ft] = yt, Mt[4 * Ft] = rt.pixels[st] * ht, Mt[4 * Ft + 1] = rt.pixels[st + 1] * ht, Mt[4 * Ft + 2] = rt.pixels[st + 2] * ht, Mt[4 * Ft + 3] = 255)
          }
      }
      return nt(Mt, Bt, kt), Mt
    }
    let dt = NaN,
      xt = new Int32Array(0);

    function nt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rt => 0 !== tt[4 * rt + 3];
      const St = new Uint8Array(rt * rt);
      for (let Lt = 0; Lt < rt * rt; Lt++) St[Lt] = kt(Lt) ? 1 : 0;
      const Nt = (tt, Bt) => tt >= 0 && Bt >= 0 && tt < rt && Bt < rt && 0 === St[Bt * rt + tt],
        gt = new Float32Array(rt * rt).fill(1 / 0),
        Yt = function(tt) {
          if (tt !== dt) {
            const rt = Math.ceil(tt + 1),
              Bt = [];
            for (let kt = -rt; kt <= rt; kt++)
              for (let St = -rt; St <= rt; St++) {
                const rt = St * St + kt * kt;
                rt > 0 && rt < (tt + 1) ** 2 && Bt.push(St, kt, rt)
              }
            dt = tt, xt = Int32Array.from(Bt)
          }
          return xt
        }(Bt);
      for (let Lt = 0; Lt < rt; Lt++)
        for (let tt = 0; tt < rt; tt++) {
          if (1 === St[Lt * rt + tt] && (Nt(tt - 1, Lt) || Nt(tt + 1, Lt) || Nt(tt, Lt - 1) || Nt(tt, Lt + 1)))
            for (let Bt = 0; Bt < Yt.length; Bt += 3) {
              const kt = tt + Yt[Bt],
                St = Lt + Yt[Bt + 1];
              if (kt >= 0 && St >= 0 && kt < rt && St < rt) {
                const tt = St * rt + kt;
                gt[tt] = Math.min(gt[tt], Yt[Bt + 2])
              }
            }
        }
      for (let Dt = 0; Dt < rt * rt; Dt++) 1 !== St[Dt] && gt[Dt] !== 1 / 0 && (tt.set(Lt, 4 * Dt), tt[4 * Dt + 3] = Math.round(255 * Math.min(1, Bt + 1 - Math.sqrt(gt[Dt]))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);