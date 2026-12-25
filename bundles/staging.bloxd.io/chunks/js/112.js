export const id = 112;
export const ids = [112, 293, 310];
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
  41799: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      d: () => gt
    });
    var kt = Bt(6444);
    let St = null,
      Nt = null;

    function gt() {
      return Nt ??= Bt.e(304).then((() => Bt(41632))).then((tt => {
        let {
          ITEM_SPRITES: rt,
          ITEM_SPRITES_WITHOUT_FILE: Bt,
          ITEM_FILES_WITHOUT_SPRITE: Nt
        } = tt;
        St = function(tt, rt, Bt) {
          const St = new Set,
            Nt = (0, kt.z)(rt);
          let gt = 0;
          for (const [kt, Lt] of tt.entries()) kt === Nt[gt] ? gt++ : St.add(Lt);
          if ("" !== Bt)
            for (const Lt of Bt.split(kt.t)) St.add(Lt);
          return St
        }(rt.split(kt.t), Bt, Nt)
      }), (tt => {
        throw Nt = null, tt
      })), Nt
    }

    function Lt(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = St) || void 0 === Bt ? void 0 : Bt.has(tt)) && void 0 !== rt && rt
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
  },
  41706: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => wt,
      e: () => ct,
      i: () => bt,
      k: () => mt
    });
    var kt = Bt(41712),
      St = Bt(10975),
      Nt = Bt(11071),
      gt = Bt(41719),
      Lt = Bt(41721),
      Yt = Bt(41730),
      Dt = Bt(11426),
      dt = Bt(11566),
      xt = Bt(41739),
      nt = Bt(11787),
      Ut = Bt(10843),
      Mt = Bt(12048),
      it = Bt(41741),
      Wt = Bt(41745),
      ft = Bt(12081),
      Kt = Bt(41749),
      Zt = Bt(41754),
      Xt = Bt(155);
    const Qt = {
        redTeam: Nt.h,
        blueTeam: Wt.i,
        greenTeam: Zt.e,
        yellowTeam: ft.h,
        cyanTeam: Yt.g,
        whiteTeam: Ut.faPlus,
        pinkTeam: dt.e,
        grayTeam: xt.f,
        blackTeam: it.g,
        orangeTeam: Kt.e,
        lilacTeam: gt.d,
        purpleTeam: nt.d,
        magentaTeam: Lt.g,
        brownTeam: kt.g,
        limeTeam: St.faBolt,
        lightGrayTeam: Dt.g,
        lightBlueTeam: Mt.h
      },
      wt = Object.fromEntries(Object.values(Qt).map((tt => [ht(tt), tt])));

    function ht(tt) {
      return `team-${tt.iconName}`
    }
    const Ot = new Map;
    for (const [yt, Ft] of Object.entries(Qt)) {
      const tt = ht(Ft),
        rt = Xt.w[yt];
      rt && Ot.set(rt.toLowerCase(), {
        icon: tt,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let jt = !1;
    const Pt = new Set;

    function ct(tt) {
      if (tt !== jt) {
        jt = tt;
        for (const tt of Pt) tt()
      }
    }

    function bt(tt) {
      var rt;
      return "string" === typeof tt && jt && null !== (rt = Ot.get(tt.toLowerCase())) && void 0 !== rt ? rt : null
    }

    function mt(tt) {
      return Pt.add(tt), () => {
        Pt.delete(tt)
      }
    }
  },
  41692: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      f: () => Dt,
      h: () => nt,
      k: () => xt,
      l: () => Ut
    });
    var kt = Bt(12167),
      St = Bt(9985),
      Nt = Bt(41701),
      gt = Bt(1823);

    function Lt(tt) {
      const [rt, Bt, , , kt] = tt.icon;
      return {
        width: rt,
        height: Bt,
        path: "string" === typeof kt ? kt : kt.join(" ")
      }
    }
    const Yt = new Map([
      ["trophy", Lt(kt.g)]
    ]);

    function Dt(tt) {
      var rt;
      return null !== (rt = Yt.get(tt)) && void 0 !== rt ? rt : null
    }
    const dt = new Set(St.e.filter((tt => tt !== Nt.f)));

    function xt(tt, rt) {
      return dt.has(tt) && !rt(tt)
    }

    function nt() {
      return void 0 !== (0, gt.g)("brands") && void 0 !== (0, gt.g)("solid")
    }

    function Ut(tt) {
      const rt = (0, gt.e)(tt, (0, gt.j)(tt));
      return rt ? Lt(rt) : null
    }
  },
  41774: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      f: () => Yt,
      j: () => Lt,
      m: () => Dt
    });
    var kt = Bt(2582);
    let St = null,
      Nt = 0;
    const gt = new Set;

    function Lt() {
      return St
    }

    function Yt() {
      return Nt
    }

    function Dt(tt) {
      St = tt, Nt++, (0, kt.c)();
      for (const rt of gt) rt()
    }

    function dt(tt) {
      gt.add(tt)
    }
  },
  41794: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      g: () => Lt
    });
    var kt = Bt(41799);
    let St = null,
      Nt = null;

    function gt() {
      return St ??= Bt.e(86).then((() => Bt(44592))).catch((tt => {
        throw St = null, tt
      })), St
    }

    function Lt() {
      return Nt ??= Promise.all([gt(), (0, kt.d)()]).then((tt => {
        let [rt] = tt;
        return rt
      }), (tt => {
        throw Nt = null, tt
      })), Nt
    }
  },
  41770: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Br,
      i: () => Dr,
      k: () => Gt,
      l: () => Et,
      m: () => Nr,
      q: () => tr,
      s: () => rr,
      v: () => nr,
      z: () => Rt,
      B: () => vt
    });
    var kt = Bt(8128),
      St = Bt(9987),
      Nt = Bt(39372),
      gt = Bt(6439),
      Lt = Bt(6435),
      Yt = Bt(1823),
      Dt = Bt(41688),
      dt = Bt(112),
      xt = Bt(1518),
      nt = Bt(41706),
      Ut = Bt(41774),
      Mt = Bt(155),
      it = Bt(41778);
    const Wt = "Jetbrains Mono",
      ft = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Kt = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Zt(tt) {
      return tt.split(",").map((tt => {
        const [rt, Bt = rt] = tt.slice(2).split("-");
        return [parseInt(rt, 16), parseInt(Bt, 16)]
      }))
    }
    const Xt = {
        latin: Zt(ft),
        rest: Zt(Kt)
      },
      Qt = new RegExp(`[${Xt.rest.map((tt=>{let[rt,Bt]=tt;return`\\u{${rt.toString(16)}}-\\u{${Bt.toString(16)}}`})).join("")}]`, "u");

    function wt(tt) {
      return rt => {
        console.warn(`[bloxd-wasm-client] the text font's ${tt} file did not load`, rt)
      }
    }
    const ht = ["latin", "rest"];
    const Ot = new Set,
      jt = new Set;
    let Pt = !1;
    var ct = Bt(41794),
      bt = Bt(12479),
      mt = Bt(11882),
      yt = Bt(12060),
      Ft = Bt(12185),
      pt = Bt(12322),
      st = Bt(12335),
      Ct = Bt(12346),
      Vt = Bt(41692);
    const Tt = {
        youtube: bt.g,
        "person-military-pointing": mt.e,
        sparkle: yt.f,
        user: Ft.h,
        wifi: pt.faWifi,
        wrench: st.g,
        zap: Ct.f,
        ...nt.d
      },
      ut = new Map(Object.entries(Tt).map((tt => {
        let [rt, Bt] = tt;
        return [rt, (0, Vt.c)(Bt)]
      })));
    let Jt = !1;
    const At = new Set;
    const qt = 397,
      zt = 1,
      lt = {
        translate: tt => [tt],
        keyBindingText: tt => tt,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let ot = null,
      et = 0,
      Ht = "none";

    function vt() {
      return et
    }
    const It = new Set;

    function Gt(tt) {
      return It.add(tt), () => {
        It.delete(tt)
      }
    }

    function Rt() {
      et++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Ot.clear(), jt.clear(), Pt = !1, Ht = "all") : "none" === Ht && (Ht = "notBoards");
      for (const tt of It) tt()
    }(0, nt.k)((() => {
      Rt(!1)
    })), (0, Yt.q)((() => {
      (function() {
        const tt = Jt;
        return Jt = !1, tt
      })() && Rt(!1)
    }));
    const Et = new class {
      constructor(tt) {
        this.loaded = tt, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Wt, `url(${(0,it.h)()}) format("woff2")`, {
            unicodeRange: ft
          }).load().then((tt => {
            document.fonts.add(tt), this.land("latin")
          }), wt("Latin"));
          const tt = new FontFace(Wt, `url(${(0,it.l)()}) format("woff2")`, {
            unicodeRange: Kt,
            display: "swap"
          });
          document.fonts.add(tt), tt.loaded.then((() => {
            this.land("rest")
          }), wt("rest")), this.rest = tt, this.restWanted && tt.load()
        }
        return this.latin
      }
      land(tt) {
        this.landed.add(tt), this.loaded(tt)
      }
      drawsWithout(tt, rt) {
        return !this.landed.has(tt) && ("latin" === tt || Qt.test(rt) || rt.includes("\\u"))
      }
      loadRest() {
        var tt;
        this.restWanted || (this.restWanted = !0, null === (tt = this.rest) || void 0 === tt || tt.load())
      }
      async untilLoadedFor(tt) {
        await this.load(), this.loadFor(tt), await document.fonts.load(`16px '${Wt}'`, tt).catch((rt => {
          console.warn("[bloxd-wasm-client] the text font did not load for", tt, rt)
        }))
      }
      loadFor(tt) {
        !this.restWanted && Qt.test(tt) && this.loadRest()
      }
    }((tt => {
      Rt(function(tt) {
        return Ot.has(tt)
      }(tt))
    }));

    function tr(tt) {
      Object.assign(lt, tt), lt.loadsFontRest && Et.loadRest(), Rt(!1)
    }

    function rr(tt) {
      if (tt === ot) return;
      const rt = ot;
      ot = tt,
        function(tt) {
          if (Pt) return !0;
          const rt = tt.flatMap((tt => null === tt ? [] : [(0, Mt.ac)(tt)]));
          for (const Bt of jt)
            for (const tt of rt)
              if (Bt.includes(tt)) return !0;
          return !1
        }([rt, tt]) && Rt()
    }

    function Br(tt) {
      if ("none" === Ht || null === tt) return;
      tt(qt, "all" === Ht ? 0 : zt, new Uint8Array(0)) && (Ht = "none")
    }
    const kr = new Map,
      Sr = new Map;

    function Nr() {
      Sr.clear();
      for (const [tt, {
          image: rt
        }] of kr) null !== rt && Sr.set(tt, rt);
      kr.clear(), Rt(!1)
    }

    function gr(tt, rt, Bt) {
      var kt;
      const St = Bt ? `${tt}#${Bt.join(",")}` : tt,
        Nt = kr.get(St);
      if (Nt) return Nt.image;
      const gt = {
        image: null !== (kt = Sr.get(St)) && void 0 !== kt ? kt : null
      };
      return kr.set(St, gt), rt().then((async tt => {
        if (null === tt) return null;
        const rt = new Image;
        rt.crossOrigin = "anonymous", rt.src = tt, await rt.decode();
        const kt = await createImageBitmap(rt);
        if (!Bt) return kt;
        try {
          return function(tt, rt) {
            let [Bt, kt, St] = rt;
            const Nt = (0, Dt.h)(tt.width, tt.height),
              {
                canvas: gt
              } = Nt;
            return Nt.drawImage(tt, 0, 0), Nt.globalCompositeOperation = "multiply", Nt.fillStyle = `rgb(${Bt}, ${kt}, ${St})`, Nt.fillRect(0, 0, gt.width, gt.height), Nt.globalCompositeOperation = "destination-in", Nt.drawImage(tt, 0, 0), gt
          }(kt, Bt)
        } finally {
          kt.close()
        }
      })).then((tt => {
        kr.get(St) === gt && Sr.delete(St), tt !== gt.image && (gt.image = tt, Rt(!1))
      }), (rt => {
        console.warn(`[bloxd-wasm-client] text icon ${tt} did not load`, rt), kr.get(St) === gt && (kr.delete(St), Sr.delete(St), null !== gt.image && Rt(!1))
      })), gt.image
    }(0, Ut.e)(Nr);
    const Lr = new Set(kt.c),
      Yr = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Dr() {
      (0, ct.g)().catch((() => {}))
    }

    function dr(tt) {
      return Lr.has(tt) ? gr(`icon:${tt}`, (async () => {
        var rt, Bt;
        return null !== (rt = null === (Bt = (0, Ut.j)()) || void 0 === Bt ? void 0 : Bt.textureUrl(tt)) && void 0 !== rt ? rt : (await (0, ct.d)()).ingameIconUrl(tt)
      })) : null
    }
    let xr = "unasked";
    const nr = {
      get canSeeRealPlayerNames() {
        return dt.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return dt.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return ot
      },
      shownPlayerName: tt => (0, xt.e)(tt, lt.hiddenNames),
      translate: (tt, rt) => {
        const Bt = "object" === typeof rt && null !== rt ? rt : void 0;
        return lt.translate(tt, (0, xt.i)(Bt, lt.hiddenNames))
      },
      keyBindingText: tt => lt.keyBindingText(tt),
      socialBadge: tt => lt.socialBadge(tt, lt.hiddenNames),
      iconImage: function(tt) {
        if (Lr.has(tt)) return dr(tt);
        if ("unasked" === xr && (xr = "loading", (0, Lt.g)().then((() => {
            xr = "in", Rt(!1)
          }), (tt => {
            xr = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", tt)
          }))), "in" !== xr) return null;
        const rt = (0, gt.b)(tt),
          Bt = void 0 === rt ? void 0 : (0, Nt.itemTypeNameOf)(rt);
        if ("Gun" === Bt) return null;
        const kt = (0, Lt.d)(tt),
          Yt = void 0 !== Bt && Yr.has(Bt);
        if (Yt && void 0 === kt) return null;
        const Dt = void 0 !== rt && "GrayscaleArmour" === (0, Nt.itemTypeOf)(rt) || Object.hasOwn(St.e, tt),
          dt = null !== kt && void 0 !== kt ? kt : tt;
        return gr(Yt ? `block:${dt}` : `item:${dt}`, (async () => {
          var tt, rt;
          const Bt = (0, Ut.j)(),
            kt = await (0, ct.g)();
          return null !== (tt = null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.textureUrl(dt)) && void 0 !== rt ? rt : kt.itemSpriteUrl(dt)) && void 0 !== tt ? tt : Yt ? null : kt.notFoundUrl()
        }), Dt ? (0, St.g)(tt) : void 0)
      },
      effectImage: dr,
      rankIcon: function(tt) {
        const rt = ut.get(tt);
        if (rt) return rt;
        const Bt = (0, Vt.l)(tt);
        return Bt ? (ut.set(tt, Bt), Bt) : ((0, Vt.h)() ? At.has(tt) || (At.add(tt), console.warn(`[bloxd-wasm-client] unknown rank icon "${tt}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Jt = !0, null)
      },
      isItemName: tt => void 0 !== (0, gt.b)(tt),
      glyphsShown: tt => {
        Et.loadFor(tt)
      },
      boardDrawn: (tt, rt) => {
        ! function(tt, rt, Bt) {
          for (const kt of ht) Bt.drawsWithout(kt, tt) && Ot.add(kt);
          !rt || Pt || jt.has(tt) || (jt.add(tt), jt.size > 64 && (jt.clear(), Pt = !0))
        }(tt, rt, Et)
      }
    }
  },
  41778: (tt, rt, Bt) => {
    function kt() {
      return Bt(41784)
    }

    function St() {
      return Bt(41788)
    }

    function Nt(tt) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
    }
    Bt.d(rt, {
      e: () => Nt,
      h: () => kt,
      l: () => St
    })
  },
  41681: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41685: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ar,
      f: () => mr,
      j: () => pr
    });
    var kt = Bt(41763),
      St = Bt(7968),
      Nt = Bt(1652),
      gt = Bt(41688);
    const Lt = 32;

    function Yt(tt) {
      return Array.from(tt).length
    }

    function Dt(tt) {
      const rt = [""];
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        kt = "";
      const St = () => {
        rt.push(""), Bt = 0, kt = ""
      };
      for (const Nt of tt.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Nt)) St();
        else if (/^\s+$/.test(Nt)) kt += Nt;
      else if (Nt.length > 0) {
        const tt = Array.from(Nt);
        Bt > 0 && Bt + kt.length + tt.length > Lt && St(), rt[rt.length - 1] += kt, Bt += kt.length, kt = "";
        for (const kt of tt) Bt >= Lt && St(), rt[rt.length - 1] += kt, Bt++
      }
      return rt[rt.length - 1] += kt, rt
    }
    var dt = Bt(455),
      xt = Bt(471),
      nt = Bt(2792),
      Ut = Bt(2784),
      Mt = Bt(41692);
    const it = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Wt = 41;

    function ft(tt) {
      return (0, nt.p)(tt.size, tt.face)
    }

    function Kt(tt) {
      return "object" === typeof tt && null !== tt
    }

    function Zt(tt, rt) {
      const Bt = "number" === typeof tt ? tt : "string" === typeof tt ? Number(tt.replace("px", "")) : NaN;
      return Number.isFinite(Bt) && Bt > 0 ? Bt : rt
    }

    function Xt(tt) {
      return Kt(tt) ? tt : void 0
    }

    function Qt(tt) {
      const rt = "number" === typeof tt ? dt.w[tt] : tt;
      return "string" === typeof rt && Object.hasOwn(dt.i, rt) ? dt.i[rt] : void 0
    }

    function wt(tt, rt) {
      return "string" === typeof tt ? tt : Kt(tt) ? "string" === typeof tt.translationKey ? rt.translate(tt.translationKey, tt.params).map((tt => "string" === typeof tt ? tt : tt.icon)).join("") : "string" === typeof tt.entityName ? rt.shownPlayerName(tt.entityName) : "" : void 0 === tt || null === tt ? "" : String(tt)
    }

    function ht(tt, rt, Bt, kt) {
      if (!Array.isArray(tt)) return [];
      const St = [];
      for (const dt of tt) {
        var Nt, gt, Lt, Yt, Dt;
        if (Kt(dt) && "chatTag" in dt) {
          St.push({
            kind: "rank",
            rank: dt
          });
          continue
        }
        if (Kt(dt) && "icon" in dt && !("mainRGB" in dt)) {
          const tt = Xt(dt.style);
          St.push({
            kind: "icon",
            icon: String(dt.icon),
            size: Zt(null === tt || void 0 === tt ? void 0 : tt.fontSize, it.DEFAULT_FONT_SIZE),
            colour: (0, xt.Dc)(tt),
            opacity: (0, nt.h)(null === tt || void 0 === tt ? void 0 : tt.opacity)
          });
          continue
        }
        if (Kt(dt) && (0, xt.Xb)(dt)) {
          const tt = dt;
          St.push({
            kind: "bar",
            bar: tt,
            ...(0, nt.w)(tt, rt)
          });
          continue
        }
        let tt, Ut;
        Kt(dt) && (0, xt.Ub)(dt) ? (tt = Bt.keyBindingText(String(dt.action)), Ut = Xt(dt.style)) : Kt(dt) && "str" in dt ? (tt = dt.str, Ut = Xt(dt.style)) : (tt = dt, Ut = Kt(dt) && "entityName" in dt ? {
          color: (0, xt.Dc)(Xt(dt.style))
        } : void 0);
        const Mt = Zt(null === (Nt = Ut) || void 0 === Nt ? void 0 : Nt.fontSize, rt),
          Wt = null !== (gt = (0, xt.Dc)(Ut)) && void 0 !== gt ? gt : kt,
          ft = {
            fontWeight: null === (Lt = Ut) || void 0 === Lt ? void 0 : Lt.fontWeight,
            fontStyle: null === (Yt = Ut) || void 0 === Yt ? void 0 : Yt.fontStyle
          },
          Qt = (0, nt.h)(null === (Dt = Ut) || void 0 === Dt ? void 0 : Dt.opacity);
        if (Kt(tt) && "string" === typeof tt.translationKey) {
          const rt = Bt.translate(tt.translationKey, tt.params);
          if (rt.some((tt => "string" !== typeof tt))) {
            for (const tt of rt) St.push("string" === typeof tt ? {
              kind: "text",
              text: tt,
              size: Mt,
              colour: Wt,
              face: ft,
              opacity: Qt
            } : {
              kind: "icon",
              icon: tt.icon,
              size: Mt,
              opacity: Qt
            });
            continue
          }
        }
        St.push({
          kind: "text",
          text: wt(tt, Bt),
          size: Mt,
          colour: Wt,
          face: ft,
          opacity: Qt
        })
      }
      return St
    }

    function Ot(tt) {
      return void 0 !== tt && "rank" !== tt.kind
    }

    function jt(tt, rt) {
      const Bt = Ot(tt),
        kt = Ot(rt);
      return void 0 === tt && !kt || !Bt && void 0 === rt ? 0 : Bt !== kt ? .5 * it.HORIZONTAL_PADDING : 0
    }

    function Pt(tt) {
      return "bar" === tt.kind ? tt.height : "rank" === tt.kind ? it.DEFAULT_FONT_SIZE : tt.size
    }

    function ct(tt, rt, Bt) {
      return "icon" === tt.kind ? tt.size : "bar" === tt.kind ? tt.width : "rank" === tt.kind ? tt.rank.icon === dt.m ? Ut.b + it.HORIZONTAL_PADDING : function(tt, rt) {
        const Bt = rt.rankIcon(tt.rank.icon);
        return Bt ? Wt * (Bt.width / Bt.height) : Wt
      }(tt, Bt) + it.HORIZONTAL_PADDING : (Bt.glyphsShown(tt.text), rt.font = ft(tt), rt.measureText(tt.text).width)
    }

    function bt(tt, rt, Bt) {
      if (0 === tt.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let kt = 0;
      for (const gt of tt) kt = Math.max(kt, Pt(gt));
      const St = [];
      let Nt = jt(void 0, tt[0]);
      for (let gt = 0; gt < tt.length; gt++) {
        const kt = Nt;
        Nt += ct(tt[gt], rt, Bt), Nt += jt(tt[gt], tt[gt + 1]), St.push({
          x: kt,
          width: Nt - kt
        })
      }
      return {
        width: Nt,
        height: kt + it.VERTICAL_PADDING,
        sizes: St
      }
    }

    function mt(tt, rt, Bt, kt, St, Nt, gt) {
      rt += jt(void 0, tt[0]);
      for (let Lt = 0; Lt < tt.length; Lt++) {
        const Yt = yt(tt[Lt], rt, Bt, kt, St, Nt, gt);
        rt += 0 === Yt ? 0 : Yt + jt(tt[Lt], tt[Lt + 1])
      }
    }

    function yt(tt, rt, Bt, kt, St, Nt, gt, Lt) {
      var Yt;
      if ("icon" === tt.kind) {
        var Dt;
        const kt = Bt + it.VERTICAL_PADDING / 2,
          Lt = null !== (Dt = tt.opacity) && void 0 !== Dt ? Dt : 1,
          Yt = (0, Mt.f)(tt.icon);
        var xt;
        if (Yt) return pt(Yt, rt, kt, tt.size, null !== (xt = tt.colour) && void 0 !== xt ? xt : "white", Lt, St), tt.size;
        if ((0, Mt.k)(tt.icon, Nt.isItemName)) {
          const Bt = Nt.rankIcon(tt.icon);
          var Kt;
          if (Bt) pt(Bt, rt, kt, tt.size, null !== (Kt = tt.colour) && void 0 !== Kt ? Kt : "white", Lt, St);
          return tt.size
        }
        const dt = Nt.iconImage(tt.icon);
        return dt && gt.push({
          image: dt,
          x: rt,
          y: kt,
          size: tt.size,
          opacity: Lt
        }), tt.size
      }
      if ("bar" === tt.kind) return (0, nt.r)(St, tt.bar, {
        x: rt,
        y: Bt + (kt - tt.height) / 2,
        width: tt.width,
        height: tt.height
      }), tt.width;
      if ("rank" === tt.kind) {
        const gt = null !== Lt && void 0 !== Lt ? Lt : ct(tt, St, Nt);
        return function(tt, rt, Bt, kt, St, Nt, gt) {
          var Lt, Yt;
          const {
            rank: Dt
          } = tt;
          if (Dt.icon === dt.m) return void(0, Ut.h)(Nt, rt, Bt, kt, St, ((tt, rt, Bt, kt, St, gt) => {
            st(Nt, tt, rt, Bt, kt, St, gt)
          }));
          Nt.fillStyle = Dt.mainRGB, Nt.fillRect(rt, Bt, kt, St);
          const xt = gt.rankIcon(Dt.icon);
          if (!xt) return;
          const nt = Wt / xt.height,
            Mt = rt + (kt - xt.width * nt) / 2,
            it = Bt + (St - Wt) / 2;
          st(Nt, new Path2D(xt.path), Mt, it, nt, (null === (Lt = Dt.nameTag) || void 0 === Lt ? void 0 : Lt.iconRGB) || "white", (null === (Yt = Dt.nameTag) || void 0 === Yt ? void 0 : Yt.iconShadowRGB) || "black")
        }(tt, rt, Bt, gt, kt, St, Nt), gt
      }
      if (0 === tt.text.length) return 0;
      const Zt = ft(tt);
      St.font = Zt;
      const Xt = null !== Lt && void 0 !== Lt ? Lt : St.measureText(tt.text).width;
      return (0, nt.B)(St, null !== (Yt = tt.opacity) && void 0 !== Yt ? Yt : 1, (() => {
        var Nt;
        ! function(tt, rt, Bt, kt, St, Nt) {
          const gt = it.TEXT_SHADOW_WIDTH;
          Nt.font = kt, Nt.fillStyle = "black";
          for (const Lt of [-1, 1])
            for (const kt of [-1, 1]) Nt.fillText(tt, rt + gt * Lt, Bt + gt * kt);
          Nt.fillStyle = St, Nt.fillText(tt, rt, Bt)
        }(tt.text, rt, Bt + kt - it.VERTICAL_PADDING + 5, Zt, null !== (Nt = tt.colour) && void 0 !== Nt ? Nt : "white", St)
      })), Xt
    }

    function Ft(tt, rt) {
      for (const {
          image: Bt,
          x: kt,
          y: St,
          size: Nt,
          opacity: gt
        }
        of tt) rt.imageSmoothingEnabled = !1, (0, nt.B)(rt, gt, (() => {
        rt.drawImage(Bt, kt, St, Nt, Nt)
      }))
    }

    function pt(tt, rt, Bt, kt, St, Nt, gt) {
      const Lt = kt / Math.max(tt.width, tt.height);
      (0, nt.B)(gt, Nt, (() => {
        st(gt, new Path2D(tt.path), rt + (kt - tt.width * Lt) / 2, Bt + (kt - tt.height * Lt) / 2, Lt, St, "black")
      }))
    }

    function st(tt, rt, Bt, kt, St, Nt, gt) {
      const Lt = it.TEXT_SHADOW_WIDTH;
      for (const Yt of [-1, 1])
        for (const Nt of [-1, 1]) Ct(tt, rt, Bt + Lt * Yt, kt + Lt * Nt, St, gt);
      Ct(tt, rt, Bt, kt, St, Nt)
    }

    function Ct(tt, rt, Bt, kt, St, Nt) {
      tt.save(), tt.translate(Bt, kt), tt.scale(St, St), tt.fillStyle = Nt, tt.fill(rt), tt.restore()
    }

    function Vt(tt, rt, Bt) {
      const kt = "object" === typeof tt && null !== tt ? tt : {},
        St = function(tt, rt, Bt) {
          if (!Array.isArray(tt) || 0 === tt.length) return [];
          const kt = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Nt of ht(tt, it.DEFAULT_FONT_SIZE, Bt)) {
            if ("text" !== Nt.kind) {
              kt[kt.length - 1].items.push({
                content: Nt,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Nt.text.length) continue;
            const tt = kt[kt.length - 1].items.reduce(((tt, rt) => tt + ("text" === rt.content.kind ? Yt(rt.content.text) : rt.chars)), 0);
            Dt(Nt.text, tt).forEach(((tt, rt) => {
              rt > 0 && kt.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), tt.length > 0 && kt[kt.length - 1].items.push({
                content: {
                  ...Nt,
                  text: tt
                },
                chars: tt.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let St = it.VERTICAL_PADDING / 2;
          for (const Nt of kt) {
            if (0 === Nt.items.length) continue;
            const {
              width: tt,
              height: kt,
              sizes: gt
            } = bt(Nt.items.map((tt => tt.content)), rt, Bt);
            Nt.items.forEach(((tt, rt) => {
              tt.size = gt[rt]
            })), Nt.width = tt, Nt.height = kt, Nt.y = St, St += kt + it.LINE_SPACING
          }
          return kt
        }(kt.content, rt, Bt);
      let Nt = 0,
        gt = it.VERTICAL_PADDING,
        Lt = 0;
      for (const Yt of St) {
        Nt = Math.max(Nt, Yt.width + 2 * it.HORIZONTAL_PADDING), gt += Yt.height + it.LINE_SPACING;
        for (const tt of Yt.items) Lt += tt.chars
      }
      const dt = "string" === typeof kt.backgroundColor ? kt.backgroundColor : "#22283b";
      return {
        width: Nt,
        height: gt,
        chars: Lt,
        draw: (tt, rt) => {
          const kt = [];
          if (tt.fillStyle = dt, tt.fillRect(0, 0, Nt, gt), null === rt)
            for (const Nt of St) Nt.items.length > 0 && mt(Nt.items.map((tt => tt.content)), 0, Nt.y, Nt.height, tt, Bt, kt);
          else {
            let Nt = 0;
            for (const gt of St)
              for (const St of gt.items) {
                if (Nt >= rt) break;
                yt("text" === St.content.kind ? {
                  ...St.content,
                  text: St.content.text.substring(0, rt - Nt)
                } : St.content, St.size.x, gt.y, gt.height, tt, Bt, kt, St.size.width), Nt += St.chars
              }
          }
          Ft(kt, tt)
        }
      }
    }
    var Tt = Bt(8128),
      ut = Bt(1525),
      Jt = Bt(2796);
    const At = "#22283b",
      qt = "#1a1e2d",
      zt = 10,
      lt = 3,
      ot = 3;
    var et = Bt(2634),
      Ht = Bt(41706);
    const vt = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      It = 64,
      Gt = 69;

    function Rt(tt) {
      return "object" !== typeof tt || null === tt || Array.isArray(tt) ? void 0 : tt
    }
    const Et = new Set(Tt.c);

    function tr(tt, rt) {
      return "string" === typeof tt ? Zt(tt, rt) : rt
    }

    function rr(tt) {
      return tr(tt.width, lt)
    }

    function Br(tt, rt) {
      var Bt;
      const kt = null !== (Bt = tt.applyTo) && void 0 !== Bt ? Bt : "both";
      return "both" === kt || kt === rt
    }

    function kr(tt) {
      const rt = rr(tt);
      return "glow" === tt.style ? rt * ot : Math.ceil(rt / 2) + 1
    }

    function Sr(tt, rt, Bt) {
      var kt, St;
      const Nt = null !== (kt = Rt(tt.info)) && void 0 !== kt ? kt : {},
        gt = "string" === typeof tt.name ? tt.name : "",
        Lt = Nt.subtitle;
      if (Array.isArray(Nt.content) && 0 === Nt.content.length && !(Array.isArray(Lt) && Lt.length > 0)) return null;
      const Yt = "number" === typeof tt.hideNameSeed ? tt.hideNameSeed : null,
        Dt = "" === gt || !0 === tt.mesh ? gt : (0, ut.c)(gt, !Bt.canSeeRealPlayerNames, Yt);
      if (!Dt && !Nt.content) return null;
      const xt = "string" === typeof tt.colour ? tt.colour : "default",
        Ut = Object.hasOwn(dt.v, xt) ? dt.v[xt] : void 0,
        Mt = Nt.content ? ht(Nt.content, it.DEFAULT_FONT_SIZE, Bt, Ut) : [{
          kind: "text",
          text: Dt,
          size: it.DEFAULT_FONT_SIZE,
          colour: Ut
        }],
        Wt = [],
        ft = "boolean" === typeof tt.player ? tt.player : Array.isArray(tt.ranks),
        Kt = ft ? (0, Ht.i)(Nt.backgroundColor) : null;
      Kt && Wt.push({
        kind: "rank",
        rank: Kt
      });
      for (const dt of Array.isArray(tt.ranks) ? tt.ranks : []) {
        const tt = Qt(dt);
        null !== tt && void 0 !== tt && tt.nameTag && tt.visible && Wt.push({
          kind: "rank",
          rank: tt
        })
      }
      Wt.push(...Mt);
      const Zt = ft && "" !== gt ? Bt.socialBadge(gt) : null;
      null !== Zt && Wt.push({
        kind: "rank",
        rank: et.h[Zt]
      }), "number" === typeof tt.ud && Wt.push({
        kind: "text",
        text: ` ${tt.ud}m`,
        size: it.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Xt = Lt ? ht(Lt, it.DEFAULT_SUBTITLE_FONT_SIZE, Bt) : null,
        wt = Rt(Nt.healthbar),
        Ot = Rt(Nt.border),
        jt = Array.isArray(tt.effects) ? tt.effects.filter((tt => "string" === typeof tt && Et.has(tt))) : [],
        Pt = "number" === typeof tt.health ? Math.max(0, Math.min(1, tt.health)) : null,
        ct = bt(Wt, rt, Bt),
        yt = bt(null !== Xt && void 0 !== Xt ? Xt : [], rt, Bt),
        pt = {
          width: it.EFFECT_ICON_SIZE * jt.length,
          height: jt.length > 0 ? it.EFFECT_ICON_SIZE : 0
        },
        st = Ot && Br(Ot, "nametag") ? kr(Ot) : 0,
        Ct = tr(null === wt || void 0 === wt ? void 0 : wt.height, zt),
        Vt = Ot && Br(Ot, "healthbar") ? kr(Ot) : 0,
        Tt = "never" === (null !== (St = null === wt || void 0 === wt ? void 0 : wt.display) && void 0 !== St ? St : "onDamage") ? 0 : Ct + Vt,
        lt = Math.max(pt.height, st),
        Sr = Math.max(it.VERTICAL_PADDING, Tt, st);
      let Nr = Math.max(ct.width, yt.width, pt.width);
      if (Ot) {
        const tt = kr(Ot) + it.HORIZONTAL_PADDING / 2;
        Nr = Math.max(Nr, Math.max(ct.width, yt.width) + it.HORIZONTAL_PADDING + 2 * tt)
      }
      const gr = ct.height + yt.height + lt + Sr,
        Lr = ct.width + it.HORIZONTAL_PADDING,
        Yr = yt.width + it.HORIZONTAL_PADDING,
        Dr = Math.max(Lr, Yr),
        dr = (Nr - Dr) / 2,
        xr = Math.max(pt.height, st);
      return {
        width: Nr,
        height: gr,
        draw: tt => {
          const rt = [],
            kt = {
              x: dr,
              y: xr,
              width: Dr,
              height: ct.height
            };
          if ((0, nt.v)(tt, Nt.backgroundColor, kt, At), mt(Wt, (Nr - Lr) / 2 + it.HORIZONTAL_PADDING / 2, xr, ct.height, tt, Bt, rt), Xt) {
            const kt = xr + ct.height,
              St = {
                x: dr,
                y: kt,
                width: Dr,
                height: yt.height
              };
            (0, nt.v)(tt, Nt.subtitleBackgroundColor, St, qt), mt(Xt, (Nr - Yr) / 2 + it.HORIZONTAL_PADDING / 2, kt, yt.height, tt, Bt, rt)
          }
          let St = null;
          if (null !== Pt) {
            const rt = gr - Ct - Vt;
            null !== wt && void 0 !== wt && wt.backgroundColour && (tt.fillStyle = wt.backgroundColour, tt.fillRect(dr, rt, Dr, Ct)), tt.fillStyle = function(tt, rt) {
              const Bt = null === tt || void 0 === tt ? void 0 : tt.foregroundColour;
              if ("string" === typeof Bt) return Bt;
              const kt = [...Array.isArray(Bt) && Bt.length > 0 ? Bt : vt].sort(((tt, rt) => tt.healthFraction - rt.healthFraction)),
                St = kt.find((tt => rt <= tt.healthFraction));
              return (null !== St && void 0 !== St ? St : kt[kt.length - 1]).colour
            }(wt, Pt), tt.fillRect(dr, rt, Math.round(Dr * Pt), Ct), St = {
              x: dr,
              y: rt,
              width: Dr,
              height: Ct
            }
          }
          if (Ot) {
            const rt = [];
            Br(Ot, "nametag") && rt.push({
              x: dr,
              y: xr,
              width: Dr,
              height: ct.height + (Xt ? yt.height : 0)
            }), St && Br(Ot, "healthbar") && rt.push(St), rt.length > 0 && function(tt, rt, Bt) {
              const kt = rr(rt),
                St = kt / 2,
                Nt = tt => tt.width > 0 && tt.height > 0,
                gt = Bt.map((tt => ({
                  x: tt.x + St,
                  y: tt.y + St,
                  width: tt.width - kt,
                  height: tt.height - kt
                }))).filter(Nt);
              if (0 === gt.length) return;
              const Lt = rt => {
                const Bt = rt.filter(Nt);
                if (0 !== Bt.length) {
                  tt.beginPath();
                  for (const rt of Bt) tt.rect(rt.x, rt.y, rt.width, rt.height);
                  tt.stroke()
                }
              };
              if (tt.save(), (0, nt.A)(tt, "strokeStyle", (0, nt.l)(tt, rt.colour, (0, nt.g)(gt), "black"), "black"), tt.lineWidth = kt, tt.lineJoin = "round", "glow" === rt.style) {
                var Yt;
                (0, nt.A)(tt, "shadowColor", null !== (Yt = (0, Jt.i)(rt.colour)) && void 0 !== Yt ? Yt : "black", "black"), tt.shadowBlur = kt * ot, Lt(gt), Lt(gt)
              } else if ("double" === rt.style) {
                Lt(gt);
                const tt = kt + 2;
                Lt(gt.map((rt => ({
                  x: rt.x + tt,
                  y: rt.y + tt,
                  width: rt.width - 2 * tt,
                  height: rt.height - 2 * tt
                }))))
              } else Lt(gt);
              tt.restore()
            }(tt, Ot, rt)
          }
          Ft(rt, tt);
          for (let Nt = 0; Nt < jt.length; Nt++) {
            const rt = Bt.effectImage(jt[Nt]);
            rt && (tt.imageSmoothingEnabled = !1, tt.drawImage(rt, 5 + Gt * Nt, 5, It, It))
          }
        }
      }
    }
    var Nr = Bt(778);

    function gr(tt) {
      const rt = /(\d*\.?\d+)px/.exec(tt);
      return rt ? Number(rt[1]) : null
    }

    function Lr(tt) {
      return tt.split(/[\s,]+/).pop()
    }
    let Yr = !1;
    const Dr = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(tt, rt, kt, St, Nt, gt) {
          if (Nt <= 0 || gt <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: Lt,
            fontVariant: Yt,
            fontWeight: Dt,
            fontSize: dt,
            font: xt
          } = this, nt = [Lt, Yt, Dt, `${dt}px`, xt].filter(Boolean).join(" "), Ut = [
            [Dt, `${dt}px`, Lr(xt)].filter(Boolean).join(" "), `${dt}px sans-serif`
          ], Mt = tt.font, it = function(tt, rt, Bt) {
            for (const kt of rt) {
              tt.font = kt;
              const rt = gr(tt.font),
                St = Lr(kt);
              if (null !== rt && Math.abs(rt - Bt) <= .5 && tt.font.toLowerCase().includes(St.toLowerCase())) return kt
            }
            return null
          }(tt, [nt, ...Ut], dt);
          it !== nt && function(tt, rt, kt) {
            Yr || (Yr = !0, Promise.resolve().then((() => Bt(1595))).then((Bt => {
              let {
                sK: St
              } = Bt;
              St(new Error("A canvas didn't take canvasTxt's font"), {
                font: tt,
                Vx: rt,
                drawnWith: null !== kt && void 0 !== kt ? kt : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(nt, Mt, it);
          const Wt = gr(tt.font);
          if (null === it && null !== Wt && Wt > 0) {
            const Bt = dt / Wt;
            tt.save();
            try {
              return tt.scale(Bt, Bt), {
                height: this.drawLines(tt, rt, kt / Bt, St / Bt, Nt / Bt, gt / Bt, Wt).height * Bt
              }
            } finally {
              tt.restore()
            }
          }
          return this.drawLines(tt, rt, kt, St, Nt, gt, dt)
        },
        drawLines: function(tt, rt, Bt, kt, St, Nt, gt) {
          const Lt = Bt + St,
            Yt = kt + Nt;
          let Dt, dt = kt + Nt / 2 + gt / 2;
          "right" === this.align ? (Dt = Lt, tt.textAlign = "right") : "left" === this.align ? (Dt = Bt, tt.textAlign = "left") : (Dt = Bt + St / 2, tt.textAlign = "center");
          for (const Kt of rt) {
            tt.measureText(Kt).width >= St && (rt = rt.replace(Kt, ""))
          }
          rt = (0, Nr.N)(rt);
          const xt = [],
            nt = rt.split("\n"),
            Ut = this.justify ? tt.measureText("\u200a").width : 0;
          nt.forEach((rt => {
            let Bt = tt.measureText(rt).width;
            if (Bt <= St) xt.push(rt);
            else {
              let kt = rt;
              const Nt = St;
              let gt, Lt, Yt;
              for (Bt = tt.measureText(kt).width; Bt > Nt;) {
                for (gt = 0, Lt = 0, Yt = ""; Lt < Nt;) gt++, Yt = kt.substr(0, gt), Lt = tt.measureText(Yt).width;
                gt--, Yt = Yt.substr(0, gt);
                const rt = gt;
                if (" " !== kt.substr(gt, 1)) {
                  for (;
                    " " !== kt.substr(gt, 1) && 0 !== gt;) gt--;
                  0 === gt && (gt = rt), Yt = kt.substr(0, gt)
                }
                Yt = this.justify ? this.justifyLine(tt, Yt, Ut, "\u200a", St) : Yt, kt = kt.substr(gt), Bt = tt.measureText(kt).width, xt.push(Yt)
              }
              Bt > 0 && xt.push(kt)
            }
          }));
          const Mt = this.lineHeight ? this.lineHeight : this.getTextHeight(tt, rt),
            it = Mt * (xt.length - 1),
            Wt = it / 2;
          let ft = kt;
          "top" === this.vAlign ? dt = kt + gt : "bottom" === this.vAlign ? (dt = Yt - it, ft = Yt) : (ft = kt + Nt / 2, dt -= Wt), xt.forEach((rt => {
            rt = rt.trim(), tt.fillText(rt, Dt, dt), dt += Mt
          })), this.debug && (tt.lineWidth = 3, tt.strokeStyle = "#00909e", tt.strokeRect(Bt, kt, St, Nt), tt.lineWidth = 2, tt.strokeStyle = "#f6d743", tt.beginPath(), tt.moveTo(Dt, kt), tt.lineTo(Dt, Yt), tt.stroke(), tt.strokeStyle = "#ff6363", tt.beginPath(), tt.moveTo(Bt, ft), tt.lineTo(Lt, ft), tt.stroke());
          return {
            height: it + Mt
          }
        },
        getTextHeight: function(tt, rt) {
          const Bt = tt.textBaseline;
          tt.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: kt
          } = tt.measureText(rt);
          return tt.textBaseline = Bt, kt
        },
        justifyLine: function(tt, rt, Bt, kt, St) {
          const Nt = rt.trim(),
            gt = tt.measureText(Nt).width,
            Lt = Nt.split(/\s+/).length - 1,
            Yt = Math.floor((St - gt) / Bt);
          if (Lt <= 0 || Yt <= 0) return Nt;
          const Dt = Math.floor(Yt / Lt);
          let dt = Yt - Lt * Dt,
            xt = [];
          for (let nt = 0; nt < Dt; nt++) xt.push(kt);
          xt = xt.join("");
          return Nt.replace(/\s+/g, (tt => {
            const rt = dt > 0 ? xt + kt : xt;
            return dt--, tt + rt
          }))
        }
      },
      dr = 256,
      xr = 1024,
      nr = {
        width: 1,
        height: 7 / 8
      };
    var Ur = Bt(7972);
    const Mr = {
      leaderboard: ""
    };
    var ir = Bt(41770),
      Wr = Bt(41681);
    const fr = 2048,
      Kr = 256,
      Zr = 10,
      Xr = 4,
      Qr = 65536,
      wr = new TextDecoder;
    let hr = ir.v,
      Or = -1;
    const jr = new Map,
      Pr = new Map;
    let cr = 0;
    const br = new TextEncoder;

    function mr(tt, rt) {
      const Bt = br.encode(JSON.stringify(rt)),
        kt = new Uint8Array(Bt.length + 1);
      return kt[0] = tt, kt.set(Bt, 1), kt
    }
    const yr = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        ud: null,
        hideNameSeed: null
      },
      Fr = [mr(Wr.e.Nametag, yr), mr(Wr.e.Nametag, {
        ...yr,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), mr(Wr.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...kt.e.map(((tt, rt) => mr(Wr.e.Board, {
        shared: {
          text: "Ag",
          textSize: rt
        },
        w: 0,
        h: 0
      })))];

    function pr(tt) {
      ir.l.load().then((() => {
        if (tt()) return;
        const rt = "undefined" === typeof document ? (0, gt.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var Bt;
        rt && (Bt = rt.canvas, Fr.map((tt => Ar(tt, Bt))))
      }))
    }
    let ar = ir.B;

    function sr() {
      jr.clear(), Pr.clear()
    }

    function Cr(tt, rt) {
      const Bt = tt.get(rt);
      return void 0 !== Bt && (tt.delete(rt), tt.set(rt, Bt)), Bt
    }

    function Vr(tt, rt, Bt) {
      tt.set(rt, Bt), tt.size > Kr && tt.delete(tt.keys().next().value)
    }

    function Tr(tt, rt, Bt) {
      if (tt === Wr.e.Nametag) {
        let tt = Cr(jr, rt);
        return void 0 === tt && (tt = Sr(JSON.parse(rt), Bt, hr), Vr(jr, rt, tt)), tt
      }
      if (tt === Wr.e.MultilineText) {
        var St;
        const tt = JSON.parse(rt),
          kt = JSON.stringify(null !== (St = tt.box) && void 0 !== St ? St : null),
          Nt = "number" === typeof tt.shown ? tt.shown : null;
        let gt = Cr(Pr, kt);
        void 0 === gt && (gt = Vt(tt.box, Bt, hr), Vr(Pr, kt, gt));
        const Lt = null === Nt ? null : Math.min(Math.max(0, Math.floor(Nt)), gt.chars),
          Yt = gt;
        return {
          width: Yt.width,
          height: Yt.height,
          draw: tt => {
            Yt.draw(tt, Lt)
          }
        }
      }
      if (tt === Wr.e.Board) return function(tt, rt) {
        var Bt;
        if (!rt.canSeePlayerWrittenText) return null;
        const {
          shared: St,
          w: Nt = 0,
          h: gt = 0
        } = tt, Lt = !Nt;
        let Yt;
        if (Lt) {
          var Dt, dt;
          Yt = null !== (Dt = null === St || void 0 === St || null === (dt = St.text) || void 0 === dt ? void 0 : dt.toString()) && void 0 !== Dt ? Dt : ""
        } else {
          if ("string" !== typeof(null === St || void 0 === St ? void 0 : St.text)) return null;
          Yt = St.text
        }
        if ("" === Yt.trim()) return null;
        const xt = null !== (Bt = null === St || void 0 === St ? void 0 : St.textSize) && void 0 !== Bt ? Bt : 0,
          nt = kt.e[xt].ingameFontSize;
        let Ut = nr,
          Mt = dr;
        Lt || (Yt = (0, kt.k)(Yt, xt, Nt, gt), Ut = (0, kt.p)(Nt, gt), Mt = Math.min(dr, xr / Math.max(Ut.width, Ut.height)));
        const it = Math.round(Mt * Ut.width),
          Wt = Math.round(Mt * Ut.height),
          ft = Mt / dr;
        return {
          width: it,
          height: Wt,
          draw: tt => {
            Dr.fontSize = nt * ft, Dr.fontWeight = "bold", Dr.font = "'Jetbrains Mono', monospace", Dr.drawText(tt, Yt, 0, (-10 - 7 * xt) * ft, it, Wt)
          }
        }
      }(JSON.parse(rt), hr);
      if (tt === Wr.e.Leaderboard) return function(tt, rt, Bt) {
        var kt;
        const St = (0, Ur.m)(tt.opts, Mr),
          Nt = (0, Ur.h)(St, Bt),
          gt = {
            top: (0, Ur.k)(St, (0, Ur.q)(tt.top)),
            around: null !== (kt = tt.around) && void 0 !== kt ? kt : null,
            showPlayerText: rt.canSeePlayerWrittenText,
            localPlayerDbId: rt.localPlayerDbId
          };
        return {
          width: Nt.pixelWidth,
          height: Nt.pixelHeight,
          draw: tt => {
            const {
              a: rt,
              d: Bt
            } = tt.getTransform();
            (0, Ur.d)(tt, Math.round(Nt.pixelWidth * rt), Math.round(Nt.pixelHeight * Bt), Nt, St, gt)
          }
        }
      }(JSON.parse(rt), hr, fr);
      throw new Error(`unknown text plane kind ${tt}`)
    }

    function ur(tt, rt) {
      cr < Zr && (cr++, console.warn(`[bloxd-wasm-client] ${tt}`, rt))
    }
    const Jr = 2 ** Math.floor(Math.log2(fr));

    function Ar(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (tt.length < 2) return [0, 0];
        const Yt = (0, gt.d)(rt);
        if (!Yt) return [0, 0];
        const Dt = ar();
        Dt !== Or && (Or = Dt, sr());
        const [dt] = tt, xt = wr.decode(tt.subarray(1));
        dt !== Wr.e.Board && dt !== Wr.e.Leaderboard || (hr.boardDrawn(xt, dt === Wr.e.Leaderboard), hr.canSeePlayerWrittenText && hr.glyphsShown(xt));
        const nt = dt === Wr.e.Leaderboard && (0, Nt.p)("boards") ? performance.now() : null;
        let Ut;
        Yt.save();
        try {
          Ut = Tr(dt, xt, Yt)
        } finally {
          Yt.restore()
        }
        if (null === Ut || !(Ut.width > 0 && Ut.height > 0)) return [0, 0];
        const Mt = Math.min(1, fr / Ut.width, fr / Ut.height),
          it = tt => kt ? function(tt) {
            const rt = 2 ** Math.ceil(Math.log2(tt));
            return Math.min(Jr, rt - tt > tt - rt / 2 ? rt / 2 : rt)
          }(tt) : Math.min(fr, Math.ceil(tt * Mt)),
          [Wt, ft] = [it(Ut.width), it(Ut.height)];
        ! function(tt, rt, Bt, kt, St) {
          const Nt = Math.max(tt.width, Bt),
            gt = Math.max(tt.height, kt),
            Lt = St || Nt * gt > Math.max(Xr * Bt * kt, Qr),
            [Yt, Dt] = Lt ? [Bt, kt] : [Nt, gt];
          Yt === tt.width && Dt === tt.height ? rt.clearRect(0, 0, Yt, Dt) : (tt.width = Yt, tt.height = Dt)
        }(rt, Yt, Wt, ft, Bt), Yt.save();
        try {
          const [tt, rt] = kt ? [Wt / Ut.width, ft / Ut.height] : [Mt, Mt];
          1 === tt && 1 === rt || Yt.scale(tt, rt), Ut.draw(Yt)
        } finally {
          Yt.restore()
        }
        if (null !== nt) try {
          (0, St.o)(xt, Wt, ft, performance.now() - nt)
        } catch (Lt) {
          ur("could not count a leaderboard raster", Lt)
        }
        return [Wt, ft]
      } catch (Lt) {
        ur("could not raster a text plane", Lt);
        try {
          rt.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  9987: (tt, rt, Bt) => {
    function kt(tt) {
      let rt = Nt[tt];
      const Bt = tt.split(" ");
      if (Bt.splice(Bt.length - 2, 2), Bt.length > 0) {
        const tt = Bt.join(" "),
          kt = St[tt];
        kt && (rt = kt)
      }
      return rt
    }
    Bt.d(rt, {
      e: () => Nt,
      g: () => kt
    });
    const St = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Nt = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41763: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Kt,
      G: () => Qt,
      e: () => St,
      f: () => Mt,
      g: () => gt,
      h: () => it,
      j: () => Xt,
      k: () => nt,
      m: () => wt,
      o: () => Nt,
      p: () => dt,
      r: () => xt,
      u: () => Zt,
      y: () => ft
    });
    var kt = Bt(2525);
    const St = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function Nt(tt) {
      return (0, kt.p)(tt.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function gt(tt, rt) {
      const {
        numLines: Bt,
        charsPerLine: kt
      } = St[rt];
      return ht(tt, Bt, kt, !1)
    }
    const Lt = 7 / 8,
      Yt = .25,
      Dt = 8;

    function dt(tt, rt) {
      return {
        width: Math.min(tt, Dt) - 2 * Yt,
        height: Math.min(rt, Dt) - 2 * Yt
      }
    }

    function xt(tt, rt, Bt) {
      const kt = dt(tt, rt),
        {
          numLines: Nt,
          charsPerLine: gt
        } = St[Bt];
      return {
        numLines: Math.max(1, Math.floor(Nt / Lt * kt.height)),
        charsPerLine: Math.max(1, Math.floor(gt * kt.width))
      }
    }

    function nt(tt, rt, Bt, kt) {
      const {
        numLines: St,
        charsPerLine: Nt
      } = xt(Bt, kt, rt);
      return ht(tt, St, Nt, !1)
    }
    const Ut = Math.max(...St.map(((tt, rt) => {
        const {
          numLines: Bt,
          charsPerLine: kt
        } = xt(Dt, Dt, rt);
        return Bt * (3 * kt + 1)
      }))),
      Mt = (Math.max(17e3, Ut + 1e3), 32e3);

    function it(tt) {
      return tt.slice(0, Mt)
    }
    const Wt = 512e3,
      ft = 64,
      Kt = Wt;

    function Zt(tt) {
      const rt = Math.max(0, Kt - tt);
      return Math.min(Wt, rt)
    }

    function Xt(tt, rt) {
      return tt.slice(0, Zt(rt))
    }
    const Qt = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ND: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function wt(tt, rt) {
      const {
        numLines: Bt,
        charsPerLine: kt
      } = Qt[rt];
      return ht(tt, Bt, kt, !1)
    }

    function ht(tt, rt, Bt, kt, St) {
      (St || kt) && (tt = tt.slice(0, null !== St && void 0 !== St ? St : rt * Bt));
      const Nt = tt.split("\n");
      if (Nt.length > rt && Nt.splice(rt, Nt.length - rt), !kt)
        for (let gt = 0; gt < Nt.length; gt++) {
          const tt = Nt[gt];
          tt.length > Bt && (Nt[gt] = tt.substring(0, Bt), Nt.length < rt && Nt.splice(gt + 1, 0, tt.substring(Bt)))
        }
      return Nt.join("\n")
    }
  },
  41701: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      f: () => it,
      i: () => Mt,
      m: () => xt
    });
    var kt = Bt(39491);
    const St = !1,
      Nt = 12e3,
      gt = 101,
      Lt = kt.e,
      Yt = (() => {
        const tt = (Nt / 1e3) ** (1 / (gt - 2)),
          rt = 1e3 / Lt,
          Bt = [0, 0];
        for (let kt = 2; kt <= gt; kt++) Bt.push(Bt[kt - 1] + Math.round(rt * tt ** (kt - 2)) * Lt);
        return Bt
      })();

    function Dt(tt) {
      return tt < gt ? Yt[tt + 1] - Yt[tt] : Nt
    }

    function dt(tt) {
      return tt <= gt ? Yt[Math.max(tt, 1)] : Yt[gt] + (tt - gt) * Nt
    }

    function xt(tt) {
      let rt;
      if (tt >= Yt[gt]) rt = gt + Math.floor((tt - Yt[gt]) / Nt);
      else
        for (rt = 1; Yt[rt + 1] <= tt;) rt++;
      return {
        level: rt,
        xpIntoLevel: tt - dt(rt),
        xpForNextLevel: Dt(rt)
      }
    }
    const nt = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ut = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Mt(tt) {
      return Ut[function(tt) {
        var rt;
        return (null !== (rt = nt.findLast((rt => {
          let [, Bt] = rt;
          return tt >= Bt
        }))) && void 0 !== rt ? rt : nt[0])[0]
      }(tt)]
    }
    const it = "trophy"
  },
  9985: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      h: () => St
    });
    const kt = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      St = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39491: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = 10
  },
  8128: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41784: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41788: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);