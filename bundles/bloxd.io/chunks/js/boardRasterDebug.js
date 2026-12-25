export const id = 8;
export const ids = [8];
export const modules = {
  7968: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      i: () => Yt,
      m: () => nt,
      n: () => gt,
      o: () => Ut,
      q: () => Mt
    });
    var kt = Bt(1759),
      St = Bt(7972);
    const Nt = "skyblock_hub";

    function gt() {
      var tt;
      const rt = (0, kt.b)();
      return rt.gameNameWithVariation !== Nt || null === rt.websocketUrl ? null : `${rt.websocketUrl} ${null!==(tt=rt.lobbyName)&&void 0!==tt?tt:""}`
    }
    const Lt = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Yt = "other",
      Dt = new Map;
    let dt = null,
      xt = new Map;

    function nt() {
      Dt.clear(), dt = null
    }

    function Ut(tt, rt, Bt, kt) {
      var Nt, nt;
      const Ut = gt();
      if (null === Ut) return;
      Ut !== dt && (Dt.clear(), dt = Ut);
      const Mt = (0, St.m)(tt, {}),
        it = "string" === typeof Mt.opts ? Mt.opts : null,
        Wt = "string" === typeof Mt.top ? Mt.top : null,
        ft = JSON.stringify(null !== (Nt = Mt.around) && void 0 !== Nt ? Nt : null),
        Kt = function(tt) {
          var rt;
          const Bt = null === (rt = (0, St.m)(tt, null)) || void 0 === rt ? void 0 : rt.leaderboard;
          return "string" === typeof Bt ? Bt : ""
        }(it),
        Zt = null !== (nt = Lt.get(Kt)) && void 0 !== nt ? nt : Yt;
      let Xt = xt.get(Zt);
      void 0 === Xt && (Xt = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, xt.set(Zt, Xt)), Xt.rasters++, Xt.pixels += rt * Bt, Xt.ms += kt;
      const Qt = Dt.get(Kt);
      void 0 === Qt ? Xt.first++ : Qt.text === tt ? Xt.same++ : Qt.top !== Wt ? Xt.top++ : Qt.around !== ft ? Xt.around++ : Xt.opts++, Dt.set(Kt, {
        text: tt,
        top: Wt,
        around: ft
      })
    }

    function Mt() {
      const tt = xt;
      return xt = new Map, tt
    }
  },
  7963: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      startBoardRasterDebug: () => it
    });
    var kt = Bt(7968);
    const St = 6e4,
      Nt = 5,
      gt = [...kt.e.values(), kt.i];
    var Lt = Bt(1652);
    const Yt = 1e3,
      Dt = [];
    let dt = 0,
      xt = 0,
      nt = 0,
      Ut = 0,
      Mt = !1;

    function it() {
      (0, Lt.q)() && (0, Lt.x)((() => {
        ft(), Kt()
      })), Ut = Date.now(), document.addEventListener("visibilitychange", (() => {
        Mt ||= document.hidden
      })), setInterval(Wt, Yt)
    }

    function Wt() {
      const tt = Date.now(),
        rt = Math.max(0, tt - Ut);
      Ut = tt;
      const Bt = Mt || document.hidden;
      if (Mt = document.hidden, null === (0, kt.n)()) return ft(), void(0, kt.m)();
      xt += rt, Bt && (nt += rt), xt >= St && ft()
    }

    function ft() {
      const tt = (0, kt.q)();
      if (0 === tt.size && (0 === xt || nt >= xt)) return xt = 0, void(nt = 0);
      const rt = function(tt) {
        let {
          minute: rt,
          hubMs: Bt,
          hiddenMs: kt,
          counts: St
        } = tt;
        const Nt = [`boards v1 min=${rt} hubS=${Math.round(Bt/1e3)} hidS=${Math.round(kt/1e3)}`];
        for (const Lt of gt) {
          const tt = St.get(Lt);
          if (void 0 === tt || 0 === tt.rasters) continue;
          const rt = (tt.pixels / 1e6).toFixed(1);
          Nt.push(`${Lt}=${tt.rasters}/${tt.first}/${tt.same}/${tt.top}/${tt.around}/${tt.opts}/${rt}/${Math.round(tt.ms)}`)
        }
        return 1 === Nt.length && Nt.push("none"), Nt.join(" ")
      }({
        minute: dt,
        hubMs: xt,
        hiddenMs: nt,
        counts: tt
      });
      dt++, xt = 0, nt = 0, (0, Lt.q)() ? (Dt.push(rt), Dt.length >= Nt && Kt()) : (0, Lt.l)("boards", rt)
    }

    function Kt() {
      for (const tt of Dt.splice(0))(0, Lt.l)("boards", tt)
    }
  },
  7972: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it,
      h: () => Mt,
      k: () => nt,
      m: () => dt,
      q: () => xt
    });
    var kt = Bt(3846),
      St = Bt(155);
    const Nt = 1024,
      gt = 1536,
      Lt = 2 * kt.f + 1,
      Yt = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Dt = 1.5;

    function dt(tt, rt, Bt) {
      if ("string" !== typeof tt) return rt;
      try {
        const Bt = JSON.parse(tt);
        return Bt && "object" === typeof Bt ? Bt : rt
      } catch (kt) {
        return void 0 !== Bt && console.error(`Couldn't parse ${Bt}`, kt), rt
      }
    }

    function xt(tt) {
      return dt(tt, null, "a leaderboard's rows")
    }

    function nt(tt, rt) {
      var Bt, kt;
      return null !== rt && void 0 !== rt ? rt : {
        status: null !== (Bt = tt.status) && void 0 !== Bt ? Bt : "loading",
        entries: null !== (kt = tt.entries) && void 0 !== kt ? kt : []
      }
    }

    function Ut(tt, rt) {
      return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? tt : rt
    }

    function Mt(tt, rt) {
      const Bt = Ut(tt.size, 1);
      let kt = Ut(tt.width, Ut(2.5 * Bt, 2.5)),
        St = Ut(tt.height, Ut(3.75 * Bt, 3.75));
      Number.isFinite(Nt * St / kt) && Number.isFinite(gt * kt / St) || (kt = 2.5, St = 3.75);
      const Lt = St / kt,
        Yt = Math.max(1, Math.min(Nt, rt / Lt));
      return {
        width: kt,
        height: St,
        layoutWidth: Math.max(Nt, gt / Lt),
        layoutHeight: Math.max(gt, Nt * Lt),
        pixelWidth: Math.round(Yt),
        pixelHeight: Math.round(Math.max(1, Math.min(rt, Yt * Lt)))
      }
    }

    function it(tt, rt, Bt, gt, dt, xt) {
      tt.setTransform(1, 0, 0, 1, 0, 0), tt.fillStyle = St.w.defaultNameTagBackground, tt.fillRect(0, 0, rt, Bt), tt.scale(rt / gt.layoutWidth, Bt / gt.layoutHeight), tt.translate((gt.layoutWidth - Nt) / 2, 0),
        function(tt, rt, Bt, Nt) {
          var gt, dt, xt, nt;
          const {
            top: Ut,
            around: Mt,
            showPlayerText: it,
            localPlayerDbId: Kt
          } = Bt, {
            whiteUiText: Zt,
            grayUiText: Xt,
            yellowUiText: Qt
          } = St.w;
          tt.textBaseline = "middle";
          const wt = function(rt, Bt, kt, St, Nt, gt) {
              let Lt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              tt.font = `bold ${St}px 'Jetbrains Mono', monospace`, tt.fillStyle = Nt, tt.textAlign = Lt;
              let Yt = rt.replace(/[\r\n\t]/g, " ");
              if (tt.measureText(Yt).width > gt) {
                for (; Yt.length > 0 && tt.measureText(`${Yt}\u2026`).width > gt;) Yt = Yt.slice(0, -1);
                Yt += "\u2026"
              }
              tt.fillText(Yt, Bt, kt)
            },
            ht = rt => {
              tt.fillStyle = Zt, tt.globalAlpha = .15, tt.fillRect(24, rt, 976, 2), tt.globalAlpha = 1
            },
            Ot = null === Kt ? null : (0, St.ac)(Kt),
            jt = tt => null !== Ot && tt.playerHash === Ot,
            Pt = Wt(Ut.entries, kt.g),
            ct = "ready" === Ut.status && Pt.length > 0,
            bt = null === Mt ? [] : Wt(Mt.entries, Lt),
            mt = Pt.some(jt),
            yt = null === Mt ? null : function(tt) {
              const rt = tt;
              if (!rt || !Number.isFinite(rt.rank) || !Number.isFinite(rt.tied) || !Number.isFinite(rt.total)) return null;
              return rt
            }(Mt.standing),
            Ft = bt.find(jt),
            pt = Pt.find(jt),
            st = null === yt || void 0 === Ft ? null : {
              value: Ft.value,
              rank: yt.rank
            },
            Ct = ft(Pt, void 0 === pt || pt.value === (null === st || void 0 === st ? void 0 : st.value) ? st : null),
            Vt = ft(bt, st),
            Tt = (tt, rt) => {
              const Bt = tt.findIndex(jt);
              return Bt >= 0 ? rt[Bt] : null
            },
            ut = null !== (gt = null !== (dt = null === yt || void 0 === yt ? void 0 : yt.rank) && void 0 !== dt ? dt : Tt(bt, Vt)) && void 0 !== gt ? gt : Tt(Pt, Ct);
          tt.font = "bold 34px 'Jetbrains Mono', monospace";
          const Jt = [...ct ? Ct : [], ...mt ? [] : Vt],
            At = Math.min(280, Math.max(0, ...Jt.map((rt => tt.measureText(Yt.format(rt)).width)))),
            qt = At <= 80,
            zt = qt ? 80 : 32 + At,
            lt = qt ? 148 : zt + 28,
            ot = 660 - lt;
          wt(`TOP ${kt.g}  /  ALL TIME`, 24, 52, 28, Xt, 976), wt(it ? String(null !== (xt = rt.title) && void 0 !== xt ? xt : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Zt, 976), wt("RANK", 32, 174, 28, Xt, lt - 40), wt("PLAYER", lt, 174, 28, Xt, ot), wt(it ? String(null !== (nt = rt.scoreLabel) && void 0 !== nt ? nt : "Score").slice(0, 24) : "Score", 992, 174, 28, Xt, 304, "right"), ht(202);
          const et = (Nt - 232) / (kt.g + Dt + Lt),
            Ht = 208 + kt.g * et,
            vt = Ht + Dt * et,
            It = (rt, Bt, kt, St) => {
              const Nt = jt(rt);
              tt.fillStyle = Nt ? Qt : Zt, tt.globalAlpha = Nt ? .15 : St ? .035 : 0, tt.fillRect(24, kt - et / 2 + 1, 976, et - 2), tt.globalAlpha = 1;
              const gt = Nt ? Qt : Zt;
              wt(Yt.format(Bt), zt, kt, 34, gt, qt ? 80 : At, qt ? "center" : "right"), wt(it ? String(rt.name).slice(0, 64) : "Player", lt, kt, 34, gt, ot);
              const Lt = Yt.format(rt.value);
              wt(tt.measureText(Lt).width > 304 ? rt.value.toExponential(6) : Lt, 992, kt, 34, gt, 304, "right")
            };
          if (ct)
            for (const [kt, St] of Pt.entries()) It(St, Ct[kt], 208 + (kt + .5) * et, kt % 2 === 0);
          else {
            const tt = "error" === Ut.status,
              rt = tt ? "Couldn't load leaderboard" : "ready" === Ut.status ? "No scores yet" : "Loading leaderboard\u2026",
              Bt = tt ? "Trying again shortly" : "ready" === Ut.status ? "Be the first on the board!" : "Fetching the top players",
              kt = (208 + Ht) / 2;
            wt(rt, 512, kt - 28, 40, tt ? St.w.redUiText : Zt, 960, "center"), wt(Bt, 512, kt + 27, 30, Xt, 960, "center")
          }
          const Gt = Ht + Dt * et / 2;
          if (null === ut) ht(Gt);
          else {
            const rt = null === yt ? 0 : yt.tied - 1,
              Bt = `YOUR RANK #${Yt.format(ut)}${null===yt?"":` of ${Yt.format(yt.total)}`}`;
            tt.font = "bold 36px 'Jetbrains Mono', monospace";
            const kt = Math.max(20, Math.min(36, Math.floor(34560 / tt.measureText(Bt).width)));
            wt(Bt, 512, Gt - (rt > 0 ? 15 : 0), kt, Qt, 960, "center"), rt > 0 && wt(`Tied with ${Yt.format(rt)} other${1===rt?"":"s"}`, 512, Gt + 24, 24, Xt, 960, "center")
          }
          if (null === Mt) return;
          const Rt = vt + Lt * et / 2;
          if (mt) wt(`You're in the top ${kt.g}!`, 512, Rt, 40, Qt, 960, "center");
          else if (0 === bt.length) wt("You're not on this board yet", 512, Rt, 34, Xt, 960, "center");
          else
            for (const [kt, St] of bt.entries()) It(St, Vt[kt], vt + (kt + .5) * et, kt % 2 === 0)
        }(tt, dt, xt, gt.layoutHeight)
    }

    function Wt(tt, rt) {
      return Array.isArray(tt) ? tt.slice(0, rt).filter((tt => tt && Number.isFinite(tt.rank) && Number.isFinite(tt.value))) : []
    }

    function ft(tt, rt) {
      const Bt = [];
      let kt = !1;
      return tt.forEach(((St, Nt) => {
        if (null !== rt && St.value === rt.value) return void Bt.push(rt.rank);
        const gt = Nt > 0 && St.value === tt[Nt - 1].value;
        gt || (kt = 0 === Nt && 1 !== St.rank), Bt.push(gt && !kt ? Bt[Nt - 1] : St.rank)
      })), Bt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);