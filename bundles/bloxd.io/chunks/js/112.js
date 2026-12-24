export const id = 112;
export const ids = [112, 293, 310];
export const modules = {
  7989: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      h: () => Gi,
      j: () => Pi,
      m: () => mi,
      o: () => Di,
      q: () => Zi
    });
    var ei = Ui(1771),
      Ri = Ui(7992);
    const Wi = "skyblock_hub";

    function mi() {
      var ii;
      const ui = (0, ei.b)();
      return ui.gameNameWithVariation !== Wi || null === ui.websocketUrl ? null : `${ui.websocketUrl} ${null!==(ii=ui.lobbyName)&&void 0!==ii?ii:""}`
    }
    const li = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Gi = "other",
      Ii = new Map;
    let vi = null,
      Si = new Map;

    function Pi() {
      Ii.clear(), vi = null
    }

    function Di(ii, ui, Ui, ei) {
      var Wi, Pi;
      const Di = mi();
      if (null === Di) return;
      Di !== vi && (Ii.clear(), vi = Di);
      const Zi = (0, Ri.n)(ii, {}),
        Xi = "string" === typeof Zi.opts ? Zi.opts : null,
        Qi = "string" === typeof Zi.top ? Zi.top : null,
        zi = JSON.stringify(null !== (Wi = Zi.around) && void 0 !== Wi ? Wi : null),
        Yi = function(ii) {
          var ui;
          const Ui = null === (ui = (0, Ri.n)(ii, null)) || void 0 === ui ? void 0 : ui.leaderboard;
          return "string" === typeof Ui ? Ui : ""
        }(Xi),
        di = null !== (Pi = li.get(Yi)) && void 0 !== Pi ? Pi : Gi;
      let si = Si.get(di);
      void 0 === si && (si = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Si.set(di, si)), si.rasters++, si.pixels += ui * Ui, si.ms += ei;
      const Oi = Ii.get(Yi);
      void 0 === Oi ? si.first++ : Oi.text === ii ? si.same++ : Oi.top !== Qi ? si.top++ : Oi.around !== zi ? si.around++ : si.opts++, Ii.set(Yi, {
        text: ii,
        top: Qi,
        around: zi
      })
    }

    function Zi() {
      const ii = Si;
      return Si = new Map, ii
    }
  },
  41748: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => mi
    });
    var ei = Ui(6602);
    let Ri = null,
      Wi = null;

    function mi() {
      return Wi ??= Ui.e(304).then((() => Ui(41578))).then((ii => {
        let {
          ITEM_SPRITES: ui,
          ITEM_SPRITES_WITHOUT_FILE: Ui,
          ITEM_FILES_WITHOUT_SPRITE: Wi
        } = ii;
        Ri = function(ii, ui, Ui) {
          const Ri = new Set,
            Wi = (0, ei.v)(ui);
          let mi = 0;
          for (const [ei, li] of ii.entries()) ei === Wi[mi] ? mi++ : Ri.add(li);
          if ("" !== Ui)
            for (const li of Ui.split(ei.r)) Ri.add(li);
          return Ri
        }(ui.split(ei.r), Ui, Wi)
      }), (ii => {
        throw Wi = null, ii
      })), Wi
    }

    function li(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = Ri) || void 0 === Ui ? void 0 : Ui.has(ii)) && void 0 !== ui && ui
    }
  },
  7992: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      i: () => Zi,
      j: () => Pi,
      n: () => vi,
      q: () => Si
    });
    var ei = Ui(3983),
      Ri = Ui(171);
    const Wi = 1024,
      mi = 1536,
      li = 2 * ei.i + 1,
      Gi = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Ii = 1.5;

    function vi(ii, ui, Ui) {
      if ("string" !== typeof ii) return ui;
      try {
        const Ui = JSON.parse(ii);
        return Ui && "object" === typeof Ui ? Ui : ui
      } catch (ei) {
        return void 0 !== Ui && console.error(`Couldn't parse ${Ui}`, ei), ui
      }
    }

    function Si(ii) {
      return vi(ii, null, "a leaderboard's rows")
    }

    function Pi(ii, ui) {
      var Ui, ei;
      return null !== ui && void 0 !== ui ? ui : {
        status: null !== (Ui = ii.status) && void 0 !== Ui ? Ui : "loading",
        entries: null !== (ei = ii.entries) && void 0 !== ei ? ei : []
      }
    }

    function Di(ii, ui) {
      return "number" === typeof ii && Number.isFinite(ii) && ii > 0 ? ii : ui
    }

    function Zi(ii, ui) {
      const Ui = Di(ii.size, 1);
      let ei = Di(ii.width, Di(2.5 * Ui, 2.5)),
        Ri = Di(ii.height, Di(3.75 * Ui, 3.75));
      Number.isFinite(Wi * Ri / ei) && Number.isFinite(mi * ei / Ri) || (ei = 2.5, Ri = 3.75);
      const li = Ri / ei,
        Gi = Math.max(1, Math.min(Wi, ui / li));
      return {
        width: ei,
        height: Ri,
        layoutWidth: Math.max(Wi, mi / li),
        layoutHeight: Math.max(mi, Wi * li),
        pixelWidth: Math.round(Gi),
        pixelHeight: Math.round(Math.max(1, Math.min(ui, Gi * li)))
      }
    }

    function Xi(ii, ui, Ui, mi, vi, Si) {
      ii.setTransform(1, 0, 0, 1, 0, 0), ii.fillStyle = Ri.v.defaultNameTagBackground, ii.fillRect(0, 0, ui, Ui), ii.scale(ui / mi.layoutWidth, Ui / mi.layoutHeight), ii.translate((mi.layoutWidth - Wi) / 2, 0),
        function(ii, ui, Ui, Wi) {
          var mi, vi, Si, Pi;
          const {
            top: Di,
            around: Zi,
            showPlayerText: Xi,
            localPlayerDbId: Yi
          } = Ui, {
            whiteUiText: di,
            grayUiText: si,
            yellowUiText: Oi
          } = Ri.v;
          ii.textBaseline = "middle";
          const ti = function(ui, Ui, ei, Ri, Wi, mi) {
              let li = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ii.font = `bold ${Ri}px 'Jetbrains Mono', monospace`, ii.fillStyle = Wi, ii.textAlign = li;
              let Gi = ui.replace(/[\r\n\t]/g, " ");
              if (ii.measureText(Gi).width > mi) {
                for (; Gi.length > 0 && ii.measureText(`${Gi}\u2026`).width > mi;) Gi = Gi.slice(0, -1);
                Gi += "\u2026"
              }
              ii.fillText(Gi, Ui, ei)
            },
            Ti = ui => {
              ii.fillStyle = di, ii.globalAlpha = .15, ii.fillRect(24, ui, 976, 2), ii.globalAlpha = 1
            },
            qi = null === Yi ? null : (0, Ri.jc)(Yi),
            gi = ii => null !== qi && ii.playerHash === qi,
            ri = Qi(Di.entries, ei.l),
            ki = "ready" === Di.status && ri.length > 0,
            ji = null === Zi ? [] : Qi(Zi.entries, li),
            ni = ri.some(gi),
            Vi = null === Zi ? null : function(ii) {
              const ui = ii;
              if (!ui || !Number.isFinite(ui.rank) || !Number.isFinite(ui.tied) || !Number.isFinite(ui.total)) return null;
              return ui
            }(Zi.standing),
            Hi = ji.find(gi),
            Ei = ri.find(gi),
            fi = null === Vi || void 0 === Hi ? null : {
              value: Hi.value,
              rank: Vi.rank
            },
            Ni = zi(ri, void 0 === Ei || Ei.value === (null === fi || void 0 === fi ? void 0 : fi.value) ? fi : null),
            yi = zi(ji, fi),
            Ki = (ii, ui) => {
              const Ui = ii.findIndex(gi);
              return Ui >= 0 ? ui[Ui] : null
            },
            ci = null !== (mi = null !== (vi = null === Vi || void 0 === Vi ? void 0 : Vi.rank) && void 0 !== vi ? vi : Ki(ji, yi)) && void 0 !== mi ? mi : Ki(ri, Ni);
          ii.font = "bold 34px 'Jetbrains Mono', monospace";
          const oi = [...ki ? Ni : [], ...ni ? [] : yi],
            Fi = Math.min(280, Math.max(0, ...oi.map((ui => ii.measureText(Gi.format(ui)).width)))),
            xi = Fi <= 80,
            ai = xi ? 80 : 32 + Fi,
            Ai = xi ? 148 : ai + 28,
            Mi = 660 - Ai;
          ti(`TOP ${ei.l}  /  ALL TIME`, 24, 52, 28, si, 976), ti(Xi ? String(null !== (Si = ui.title) && void 0 !== Si ? Si : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, di, 976), ti("RANK", 32, 174, 28, si, Ai - 40), ti("PLAYER", Ai, 174, 28, si, Mi), ti(Xi ? String(null !== (Pi = ui.scoreLabel) && void 0 !== Pi ? Pi : "Score").slice(0, 24) : "Score", 992, 174, 28, si, 304, "right"), Ti(202);
          const bi = (Wi - 232) / (ei.l + Ii + li),
            Ji = 208 + ei.l * bi,
            wi = Ji + Ii * bi,
            Bi = (ui, Ui, ei, Ri) => {
              const Wi = gi(ui);
              ii.fillStyle = Wi ? Oi : di, ii.globalAlpha = Wi ? .15 : Ri ? .035 : 0, ii.fillRect(24, ei - bi / 2 + 1, 976, bi - 2), ii.globalAlpha = 1;
              const mi = Wi ? Oi : di;
              ti(Gi.format(Ui), ai, ei, 34, mi, xi ? 80 : Fi, xi ? "center" : "right"), ti(Xi ? String(ui.name).slice(0, 64) : "Player", Ai, ei, 34, mi, Mi);
              const li = Gi.format(ui.value);
              ti(ii.measureText(li).width > 304 ? ui.value.toExponential(6) : li, 992, ei, 34, mi, 304, "right")
            };
          if (ki)
            for (const [ei, Ri] of ri.entries()) Bi(Ri, Ni[ei], 208 + (ei + .5) * bi, ei % 2 === 0);
          else {
            const ii = "error" === Di.status,
              ui = ii ? "Couldn't load leaderboard" : "ready" === Di.status ? "No scores yet" : "Loading leaderboard\u2026",
              Ui = ii ? "Trying again shortly" : "ready" === Di.status ? "Be the first on the board!" : "Fetching the top players",
              ei = (208 + Ji) / 2;
            ti(ui, 512, ei - 28, 40, ii ? Ri.v.redUiText : di, 960, "center"), ti(Ui, 512, ei + 27, 30, si, 960, "center")
          }
          const Li = Ji + Ii * bi / 2;
          if (null === ci) Ti(Li);
          else {
            const ui = null === Vi ? 0 : Vi.tied - 1,
              Ui = `YOUR RANK #${Gi.format(ci)}${null===Vi?"":` of ${Gi.format(Vi.total)}`}`;
            ii.font = "bold 36px 'Jetbrains Mono', monospace";
            const ei = Math.max(20, Math.min(36, Math.floor(34560 / ii.measureText(Ui).width)));
            ti(Ui, 512, Li - (ui > 0 ? 15 : 0), ei, Oi, 960, "center"), ui > 0 && ti(`Tied with ${Gi.format(ui)} other${1===ui?"":"s"}`, 512, Li + 24, 24, si, 960, "center")
          }
          if (null === Zi) return;
          const Ci = wi + li * bi / 2;
          if (ni) ti(`You're in the top ${ei.l}!`, 512, Ci, 40, Oi, 960, "center");
          else if (0 === ji.length) ti("You're not on this board yet", 512, Ci, 34, si, 960, "center");
          else
            for (const [ei, Ri] of ji.entries()) Bi(Ri, yi[ei], wi + (ei + .5) * bi, ei % 2 === 0)
        }(ii, vi, Si, mi.layoutHeight)
    }

    function Qi(ii, ui) {
      return Array.isArray(ii) ? ii.slice(0, ui).filter((ii => ii && Number.isFinite(ii.rank) && Number.isFinite(ii.value))) : []
    }

    function zi(ii, ui) {
      const Ui = [];
      let ei = !1;
      return ii.forEach(((Ri, Wi) => {
        if (null !== ui && Ri.value === ui.value) return void Ui.push(ui.rank);
        const mi = Wi > 0 && Ri.value === ii[Wi - 1].value;
        mi || (ei = 0 === Wi && 1 !== Ri.rank), Ui.push(mi && !ei ? Ui[Wi - 1] : Ri.rank)
      })), Ui
    }
  },
  41656: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ti,
      h: () => ki,
      l: () => ji,
      m: () => ni
    });
    var ei = Ui(41658),
      Ri = Ui(11019),
      Wi = Ui(11119),
      mi = Ui(41663),
      li = Ui(41667),
      Gi = Ui(41671),
      Ii = Ui(11489),
      vi = Ui(11608),
      Si = Ui(41674),
      Pi = Ui(11836),
      Di = Ui(10854),
      Zi = Ui(12096),
      Xi = Ui(41681),
      Qi = Ui(41688),
      zi = Ui(12123),
      Yi = Ui(41691),
      di = Ui(41699),
      si = Ui(171);
    const Oi = {
        redTeam: Wi.f,
        blueTeam: Qi.c,
        greenTeam: di.f,
        yellowTeam: zi.i,
        cyanTeam: Gi.f,
        whiteTeam: Di.faPlus,
        pinkTeam: vi.d,
        grayTeam: Si.g,
        blackTeam: Xi.h,
        orangeTeam: Yi.h,
        lilacTeam: mi.d,
        purpleTeam: Pi.h,
        magentaTeam: li.c,
        brownTeam: ei.e,
        limeTeam: Ri.faBolt,
        lightGrayTeam: Ii.e,
        lightBlueTeam: Zi.f
      },
      ti = Object.fromEntries(Object.values(Oi).map((ii => [Ti(ii), ii])));

    function Ti(ii) {
      return `team-${ii.iconName}`
    }
    const qi = new Map;
    for (const [Vi, Hi] of Object.entries(Oi)) {
      const ii = Ti(Hi),
        ui = si.v[Vi];
      ui && qi.set(ui.toLowerCase(), {
        icon: ii,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let gi = !1;
    const ri = new Set;

    function ki(ii) {
      if (ii !== gi) {
        gi = ii;
        for (const ii of ri) ii()
      }
    }

    function ji(ii) {
      var ui;
      return "string" === typeof ii && gi && null !== (ui = qi.get(ii.toLowerCase())) && void 0 !== ui ? ui : null
    }

    function ni(ii) {
      return ri.add(ii), () => {
        ri.delete(ii)
      }
    }
  },
  41642: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      f: () => Ii,
      j: () => Pi,
      n: () => Si,
      p: () => Di
    });
    var ei = Ui(12222),
      Ri = Ui(9982),
      Wi = Ui(41650),
      mi = Ui(1855);

    function li(ii) {
      const [ui, Ui, , , ei] = ii.icon;
      return {
        width: ui,
        height: Ui,
        path: "string" === typeof ei ? ei : ei.join(" ")
      }
    }
    const Gi = new Map([
      ["trophy", li(ei.h)]
    ]);

    function Ii(ii) {
      var ui;
      return null !== (ui = Gi.get(ii)) && void 0 !== ui ? ui : null
    }
    const vi = new Set(Ri.e.filter((ii => ii !== Wi.e)));

    function Si(ii, ui) {
      return vi.has(ii) && !ui(ii)
    }

    function Pi() {
      return void 0 !== (0, mi.j)("brands") && void 0 !== (0, mi.j)("solid")
    }

    function Di(ii) {
      const ui = (0, mi.f)(ii, (0, mi.k)(ii));
      return ui ? li(ui) : null
    }
  },
  41723: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      i: () => Gi,
      k: () => li,
      m: () => Ii
    });
    var ei = Ui(2622);
    let Ri = null,
      Wi = 0;
    const mi = new Set;

    function li() {
      return Ri
    }

    function Gi() {
      return Wi
    }

    function Ii(ii) {
      Ri = ii, Wi++, (0, ei.d)();
      for (const ui of mi) ui()
    }

    function vi(ii) {
      mi.add(ii)
    }
  },
  41744: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      e: () => li
    });
    var ei = Ui(41748);
    let Ri = null,
      Wi = null;

    function mi() {
      return Ri ??= Ui.e(86).then((() => Ui(44560))).catch((ii => {
        throw Ri = null, ii
      })), Ri
    }

    function li() {
      return Wi ??= Promise.all([mi(), (0, ei.g)()]).then((ii => {
        let [ui] = ii;
        return ui
      }), (ii => {
        throw Wi = null, ii
      })), Wi
    }
  },
  41715: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => eu,
      d: () => vu,
      f: () => Li,
      g: () => iu,
      i: () => mu,
      k: () => uu,
      n: () => Uu,
      o: () => Du,
      q: () => Ci,
      r: () => wi
    });
    var ei = Ui(8158),
      Ri = Ui(9990),
      Wi = Ui(39328),
      mi = Ui(6599),
      li = Ui(6591),
      Gi = Ui(1855),
      Ii = Ui(41638),
      vi = Ui(121),
      Si = Ui(1537),
      Pi = Ui(41656),
      Di = Ui(41723),
      Zi = Ui(171),
      Xi = Ui(41730);
    const Qi = "Jetbrains Mono",
      zi = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Yi = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function di(ii) {
      return ii.split(",").map((ii => {
        const [ui, Ui = ui] = ii.slice(2).split("-");
        return [parseInt(ui, 16), parseInt(Ui, 16)]
      }))
    }
    const si = {
        latin: di(zi),
        rest: di(Yi)
      },
      Oi = new RegExp(`[${si.rest.map((ii=>{let[ui,Ui]=ii;return`\\u{${ui.toString(16)}}-\\u{${Ui.toString(16)}}`})).join("")}]`, "u");

    function ti(ii) {
      return ui => {
        console.warn(`[bloxd-wasm-client] the text font's ${ii} file did not load`, ui)
      }
    }
    const Ti = ["latin", "rest"];
    const qi = new Set,
      gi = new Set;
    let ri = !1;
    var ki = Ui(41744),
      ji = Ui(12542),
      ni = Ui(11927),
      Vi = Ui(12103),
      Hi = Ui(12246),
      Ei = Ui(12387),
      fi = Ui(12406),
      Ni = Ui(12416),
      yi = Ui(41642);
    const Ki = {
        youtube: ji.d,
        "person-military-pointing": ni.e,
        sparkle: Vi.e,
        user: Hi.h,
        wifi: Ei.faWifi,
        wrench: fi.c,
        zap: Ni.h,
        ...Pi.d
      },
      ci = new Map(Object.entries(Ki).map((ii => {
        let [ui, Ui] = ii;
        return [ui, (0, yi.e)(Ui)]
      })));
    let oi = !1;
    const Fi = new Set;
    const xi = 397,
      ai = 1,
      Ai = {
        translate: ii => [ii],
        keyBindingText: ii => ii,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Mi = null,
      bi = 0,
      Ji = "none";

    function wi() {
      return bi
    }
    const Bi = new Set;

    function Li(ii) {
      return Bi.add(ii), () => {
        Bi.delete(ii)
      }
    }

    function Ci() {
      bi++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (qi.clear(), gi.clear(), ri = !1, Ji = "all") : "none" === Ji && (Ji = "notBoards");
      for (const ii of Bi) ii()
    }(0, Pi.m)((() => {
      Ci(!1)
    })), (0, Gi.r)((() => {
      (function() {
        const ii = oi;
        return oi = !1, ii
      })() && Ci(!1)
    }));
    const iu = new class {
      constructor(ii) {
        this.loaded = ii, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Qi, `url(${(0,Xi.c)()}) format("woff2")`, {
            unicodeRange: zi
          }).load().then((ii => {
            document.fonts.add(ii), this.land("latin")
          }), ti("Latin"));
          const ii = new FontFace(Qi, `url(${(0,Xi.e)()}) format("woff2")`, {
            unicodeRange: Yi,
            display: "swap"
          });
          document.fonts.add(ii), ii.loaded.then((() => {
            this.land("rest")
          }), ti("rest")), this.rest = ii, this.restWanted && ii.load()
        }
        return this.latin
      }
      land(ii) {
        this.landed.add(ii), this.loaded(ii)
      }
      drawsWithout(ii, ui) {
        return !this.landed.has(ii) && ("latin" === ii || Oi.test(ui) || ui.includes("\\u"))
      }
      loadRest() {
        var ii;
        this.restWanted || (this.restWanted = !0, null === (ii = this.rest) || void 0 === ii || ii.load())
      }
      async untilLoadedFor(ii) {
        await this.load(), this.loadFor(ii), await document.fonts.load(`16px '${Qi}'`, ii).catch((ui => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ii, ui)
        }))
      }
      loadFor(ii) {
        !this.restWanted && Oi.test(ii) && this.loadRest()
      }
    }((ii => {
      Ci(function(ii) {
        return qi.has(ii)
      }(ii))
    }));

    function uu(ii) {
      Object.assign(Ai, ii), Ai.loadsFontRest && iu.loadRest(), Ci(!1)
    }

    function Uu(ii) {
      if (ii === Mi) return;
      const ui = Mi;
      Mi = ii,
        function(ii) {
          if (ri) return !0;
          const ui = ii.flatMap((ii => null === ii ? [] : [(0, Zi.jc)(ii)]));
          for (const Ui of gi)
            for (const ii of ui)
              if (Ui.includes(ii)) return !0;
          return !1
        }([ui, ii]) && Ci()
    }

    function eu(ii) {
      if ("none" === Ji || null === ii) return;
      ii(xi, "all" === Ji ? 0 : ai, new Uint8Array(0)) && (Ji = "none")
    }
    const Ru = new Map,
      Wu = new Map;

    function mu() {
      Wu.clear();
      for (const [ii, {
          image: ui
        }] of Ru) null !== ui && Wu.set(ii, ui);
      Ru.clear(), Ci(!1)
    }

    function lu(ii, ui, Ui) {
      var ei;
      const Ri = Ui ? `${ii}#${Ui.join(",")}` : ii,
        Wi = Ru.get(Ri);
      if (Wi) return Wi.image;
      const mi = {
        image: null !== (ei = Wu.get(Ri)) && void 0 !== ei ? ei : null
      };
      return Ru.set(Ri, mi), ui().then((async ii => {
        if (null === ii) return null;
        const ui = new Image;
        ui.crossOrigin = "anonymous", ui.src = ii, await ui.decode();
        const ei = await createImageBitmap(ui);
        if (!Ui) return ei;
        try {
          return function(ii, ui) {
            let [Ui, ei, Ri] = ui;
            const Wi = (0, Ii.h)(ii.width, ii.height),
              {
                canvas: mi
              } = Wi;
            return Wi.drawImage(ii, 0, 0), Wi.globalCompositeOperation = "multiply", Wi.fillStyle = `rgb(${Ui}, ${ei}, ${Ri})`, Wi.fillRect(0, 0, mi.width, mi.height), Wi.globalCompositeOperation = "destination-in", Wi.drawImage(ii, 0, 0), mi
          }(ei, Ui)
        } finally {
          ei.close()
        }
      })).then((ii => {
        Ru.get(Ri) === mi && Wu.delete(Ri), ii !== mi.image && (mi.image = ii, Ci(!1))
      }), (ui => {
        console.warn(`[bloxd-wasm-client] text icon ${ii} did not load`, ui), Ru.get(Ri) === mi && (Ru.delete(Ri), Wu.delete(Ri), null !== mi.image && Ci(!1))
      })), mi.image
    }(0, Di.e)(mu);
    const Gu = new Set(ei.d),
      Iu = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function vu() {
      (0, ki.e)().catch((() => {}))
    }

    function Su(ii) {
      return Gu.has(ii) ? lu(`icon:${ii}`, (async () => {
        var ui, Ui;
        return null !== (ui = null === (Ui = (0, Di.k)()) || void 0 === Ui ? void 0 : Ui.textureUrl(ii)) && void 0 !== ui ? ui : (await (0, ki.b)()).ingameIconUrl(ii)
      })) : null
    }
    let Pu = "unasked";
    const Du = {
      get canSeeRealPlayerNames() {
        return vi.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return vi.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Mi
      },
      shownPlayerName: ii => (0, Si.i)(ii, Ai.hiddenNames),
      translate: (ii, ui) => {
        const Ui = "object" === typeof ui && null !== ui ? ui : void 0;
        return Ai.translate(ii, (0, Si.m)(Ui, Ai.hiddenNames))
      },
      keyBindingText: ii => Ai.keyBindingText(ii),
      socialBadge: ii => Ai.socialBadge(ii, Ai.hiddenNames),
      iconImage: function(ii) {
        if (Gu.has(ii)) return Su(ii);
        if ("unasked" === Pu && (Pu = "loading", (0, li.h)().then((() => {
            Pu = "in", Ci(!1)
          }), (ii => {
            Pu = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ii)
          }))), "in" !== Pu) return null;
        const ui = (0, mi.c)(ii),
          Ui = void 0 === ui ? void 0 : (0, Wi.itemTypeNameOf)(ui);
        if ("Gun" === Ui) return null;
        const ei = (0, li.e)(ii),
          Gi = void 0 !== Ui && Iu.has(Ui);
        if (Gi && void 0 === ei) return null;
        const Ii = void 0 !== ui && "GrayscaleArmour" === (0, Wi.itemTypeOf)(ui) || Object.hasOwn(Ri.d, ii),
          vi = null !== ei && void 0 !== ei ? ei : ii;
        return lu(Gi ? `block:${vi}` : `item:${vi}`, (async () => {
          var ii, ui;
          const Ui = (0, Di.k)(),
            ei = await (0, ki.e)();
          return null !== (ii = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.textureUrl(vi)) && void 0 !== ui ? ui : ei.itemSpriteUrl(vi)) && void 0 !== ii ? ii : Gi ? null : ei.notFoundUrl()
        }), Ii ? (0, Ri.f)(ii) : void 0)
      },
      effectImage: Su,
      rankIcon: function(ii) {
        const ui = ci.get(ii);
        if (ui) return ui;
        const Ui = (0, yi.p)(ii);
        return Ui ? (ci.set(ii, Ui), Ui) : ((0, yi.j)() ? Fi.has(ii) || (Fi.add(ii), console.warn(`[bloxd-wasm-client] unknown rank icon "${ii}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : oi = !0, null)
      },
      isItemName: ii => void 0 !== (0, mi.c)(ii),
      glyphsShown: ii => {
        iu.loadFor(ii)
      },
      boardDrawn: (ii, ui) => {
        ! function(ii, ui, Ui) {
          for (const ei of Ti) Ui.drawsWithout(ei, ii) && qi.add(ei);
          !ui || ri || gi.has(ii) || (gi.add(ii), gi.size > 64 && (gi.clear(), ri = !0))
        }(ii, ui, iu)
      }
    }
  },
  41730: (ii, ui, Ui) => {
    function ei() {
      return Ui(41735)
    }

    function Ri() {
      return Ui(41741)
    }

    function Wi(ii) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ii)
    }
    Ui.d(ui, {
      b: () => Wi,
      c: () => ei,
      e: () => Ri
    })
  },
  41621: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    const ei = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41629: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => xu,
      i: () => nu,
      j: () => Eu
    });
    var ei = Ui(41708),
      Ri = Ui(7989),
      Wi = Ui(1653),
      mi = Ui(41638);
    const li = 32;

    function Gi(ii) {
      return Array.from(ii).length
    }

    function Ii(ii) {
      const ui = [""];
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ei = "";
      const Ri = () => {
        ui.push(""), Ui = 0, ei = ""
      };
      for (const Wi of ii.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Wi)) Ri();
        else if (/^\s+$/.test(Wi)) ei += Wi;
      else if (Wi.length > 0) {
        const ii = Array.from(Wi);
        Ui > 0 && Ui + ei.length + ii.length > li && Ri(), ui[ui.length - 1] += ei, Ui += ei.length, ei = "";
        for (const ei of ii) Ui >= li && Ri(), ui[ui.length - 1] += ei, Ui++
      }
      return ui[ui.length - 1] += ei, ui
    }
    var vi = Ui(424),
      Si = Ui(476),
      Pi = Ui(2816),
      Di = Ui(2809),
      Zi = Ui(41642);
    const Xi = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Qi = 41;

    function zi(ii) {
      return (0, Pi.q)(ii.size, ii.face)
    }

    function Yi(ii) {
      return "object" === typeof ii && null !== ii
    }

    function di(ii, ui) {
      const Ui = "number" === typeof ii ? ii : "string" === typeof ii ? Number(ii.replace("px", "")) : NaN;
      return Number.isFinite(Ui) && Ui > 0 ? Ui : ui
    }

    function si(ii) {
      return Yi(ii) ? ii : void 0
    }

    function Oi(ii) {
      const ui = "number" === typeof ii ? vi.v[ii] : ii;
      return "string" === typeof ui && Object.hasOwn(vi.m, ui) ? vi.m[ui] : void 0
    }

    function ti(ii, ui) {
      return "string" === typeof ii ? ii : Yi(ii) ? "string" === typeof ii.translationKey ? ui.translate(ii.translationKey, ii.params).map((ii => "string" === typeof ii ? ii : ii.icon)).join("") : "string" === typeof ii.entityName ? ui.shownPlayerName(ii.entityName) : "" : void 0 === ii || null === ii ? "" : String(ii)
    }

    function Ti(ii, ui, Ui, ei) {
      if (!Array.isArray(ii)) return [];
      const Ri = [];
      for (const vi of ii) {
        var Wi, mi, li, Gi, Ii;
        if (Yi(vi) && "chatTag" in vi) {
          Ri.push({
            kind: "rank",
            rank: vi
          });
          continue
        }
        if (Yi(vi) && "icon" in vi && !("mainRGB" in vi)) {
          const ii = si(vi.style);
          Ri.push({
            kind: "icon",
            icon: String(vi.icon),
            size: di(null === ii || void 0 === ii ? void 0 : ii.fontSize, Xi.DEFAULT_FONT_SIZE),
            colour: (0, Si.Jc)(ii),
            opacity: (0, Pi.k)(null === ii || void 0 === ii ? void 0 : ii.opacity)
          });
          continue
        }
        if (Yi(vi) && (0, Si.ac)(vi)) {
          const ii = vi;
          Ri.push({
            kind: "bar",
            bar: ii,
            ...(0, Pi.x)(ii, ui)
          });
          continue
        }
        let ii, Di;
        Yi(vi) && (0, Si.$b)(vi) ? (ii = Ui.keyBindingText(String(vi.action)), Di = si(vi.style)) : Yi(vi) && "str" in vi ? (ii = vi.str, Di = si(vi.style)) : (ii = vi, Di = Yi(vi) && "entityName" in vi ? {
          color: (0, Si.Jc)(si(vi.style))
        } : void 0);
        const Zi = di(null === (Wi = Di) || void 0 === Wi ? void 0 : Wi.fontSize, ui),
          Qi = null !== (mi = (0, Si.Jc)(Di)) && void 0 !== mi ? mi : ei,
          zi = {
            fontWeight: null === (li = Di) || void 0 === li ? void 0 : li.fontWeight,
            fontStyle: null === (Gi = Di) || void 0 === Gi ? void 0 : Gi.fontStyle
          },
          Oi = (0, Pi.k)(null === (Ii = Di) || void 0 === Ii ? void 0 : Ii.opacity);
        if (Yi(ii) && "string" === typeof ii.translationKey) {
          const ui = Ui.translate(ii.translationKey, ii.params);
          if (ui.some((ii => "string" !== typeof ii))) {
            for (const ii of ui) Ri.push("string" === typeof ii ? {
              kind: "text",
              text: ii,
              size: Zi,
              colour: Qi,
              face: zi,
              opacity: Oi
            } : {
              kind: "icon",
              icon: ii.icon,
              size: Zi,
              opacity: Oi
            });
            continue
          }
        }
        Ri.push({
          kind: "text",
          text: ti(ii, Ui),
          size: Zi,
          colour: Qi,
          face: zi,
          opacity: Oi
        })
      }
      return Ri
    }

    function qi(ii) {
      return void 0 !== ii && "rank" !== ii.kind
    }

    function gi(ii, ui) {
      const Ui = qi(ii),
        ei = qi(ui);
      return void 0 === ii && !ei || !Ui && void 0 === ui ? 0 : Ui !== ei ? .5 * Xi.HORIZONTAL_PADDING : 0
    }

    function ri(ii) {
      return "bar" === ii.kind ? ii.height : "rank" === ii.kind ? Xi.DEFAULT_FONT_SIZE : ii.size
    }

    function ki(ii, ui, Ui) {
      return "icon" === ii.kind ? ii.size : "bar" === ii.kind ? ii.width : "rank" === ii.kind ? ii.rank.icon === vi.q ? Di.c + Xi.HORIZONTAL_PADDING : function(ii, ui) {
        const Ui = ui.rankIcon(ii.rank.icon);
        return Ui ? Qi * (Ui.width / Ui.height) : Qi
      }(ii, Ui) + Xi.HORIZONTAL_PADDING : (Ui.glyphsShown(ii.text), ui.font = zi(ii), ui.measureText(ii.text).width)
    }

    function ji(ii, ui, Ui) {
      if (0 === ii.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let ei = 0;
      for (const mi of ii) ei = Math.max(ei, ri(mi));
      const Ri = [];
      let Wi = gi(void 0, ii[0]);
      for (let mi = 0; mi < ii.length; mi++) {
        const ei = Wi;
        Wi += ki(ii[mi], ui, Ui), Wi += gi(ii[mi], ii[mi + 1]), Ri.push({
          x: ei,
          width: Wi - ei
        })
      }
      return {
        width: Wi,
        height: ei + Xi.VERTICAL_PADDING,
        sizes: Ri
      }
    }

    function ni(ii, ui, Ui, ei, Ri, Wi, mi) {
      ui += gi(void 0, ii[0]);
      for (let li = 0; li < ii.length; li++) {
        const Gi = Vi(ii[li], ui, Ui, ei, Ri, Wi, mi);
        ui += 0 === Gi ? 0 : Gi + gi(ii[li], ii[li + 1])
      }
    }

    function Vi(ii, ui, Ui, ei, Ri, Wi, mi, li) {
      var Gi;
      if ("icon" === ii.kind) {
        var Ii;
        const ei = Ui + Xi.VERTICAL_PADDING / 2,
          li = null !== (Ii = ii.opacity) && void 0 !== Ii ? Ii : 1,
          Gi = (0, Zi.f)(ii.icon);
        var Si;
        if (Gi) return Ei(Gi, ui, ei, ii.size, null !== (Si = ii.colour) && void 0 !== Si ? Si : "white", li, Ri), ii.size;
        if ((0, Zi.n)(ii.icon, Wi.isItemName)) {
          const Ui = Wi.rankIcon(ii.icon);
          var Yi;
          if (Ui) Ei(Ui, ui, ei, ii.size, null !== (Yi = ii.colour) && void 0 !== Yi ? Yi : "white", li, Ri);
          return ii.size
        }
        const vi = Wi.iconImage(ii.icon);
        return vi && mi.push({
          image: vi,
          x: ui,
          y: ei,
          size: ii.size,
          opacity: li
        }), ii.size
      }
      if ("bar" === ii.kind) return (0, Pi.r)(Ri, ii.bar, {
        x: ui,
        y: Ui + (ei - ii.height) / 2,
        width: ii.width,
        height: ii.height
      }), ii.width;
      if ("rank" === ii.kind) {
        const mi = null !== li && void 0 !== li ? li : ki(ii, Ri, Wi);
        return function(ii, ui, Ui, ei, Ri, Wi, mi) {
          var li, Gi;
          const {
            rank: Ii
          } = ii;
          if (Ii.icon === vi.q) return void(0, Di.g)(Wi, ui, Ui, ei, Ri, ((ii, ui, Ui, ei, Ri, mi) => {
            fi(Wi, ii, ui, Ui, ei, Ri, mi)
          }));
          Wi.fillStyle = Ii.mainRGB, Wi.fillRect(ui, Ui, ei, Ri);
          const Si = mi.rankIcon(Ii.icon);
          if (!Si) return;
          const Pi = Qi / Si.height,
            Zi = ui + (ei - Si.width * Pi) / 2,
            Xi = Ui + (Ri - Qi) / 2;
          fi(Wi, new Path2D(Si.path), Zi, Xi, Pi, (null === (li = Ii.nameTag) || void 0 === li ? void 0 : li.iconRGB) || "white", (null === (Gi = Ii.nameTag) || void 0 === Gi ? void 0 : Gi.iconShadowRGB) || "black")
        }(ii, ui, Ui, mi, ei, Ri, Wi), mi
      }
      if (0 === ii.text.length) return 0;
      const di = zi(ii);
      Ri.font = di;
      const si = null !== li && void 0 !== li ? li : Ri.measureText(ii.text).width;
      return (0, Pi.C)(Ri, null !== (Gi = ii.opacity) && void 0 !== Gi ? Gi : 1, (() => {
        var Wi;
        ! function(ii, ui, Ui, ei, Ri, Wi) {
          const mi = Xi.TEXT_SHADOW_WIDTH;
          Wi.font = ei, Wi.fillStyle = "black";
          for (const li of [-1, 1])
            for (const ei of [-1, 1]) Wi.fillText(ii, ui + mi * li, Ui + mi * ei);
          Wi.fillStyle = Ri, Wi.fillText(ii, ui, Ui)
        }(ii.text, ui, Ui + ei - Xi.VERTICAL_PADDING + 5, di, null !== (Wi = ii.colour) && void 0 !== Wi ? Wi : "white", Ri)
      })), si
    }

    function Hi(ii, ui) {
      for (const {
          image: Ui,
          x: ei,
          y: Ri,
          size: Wi,
          opacity: mi
        }
        of ii) ui.imageSmoothingEnabled = !1, (0, Pi.C)(ui, mi, (() => {
        ui.drawImage(Ui, ei, Ri, Wi, Wi)
      }))
    }

    function Ei(ii, ui, Ui, ei, Ri, Wi, mi) {
      const li = ei / Math.max(ii.width, ii.height);
      (0, Pi.C)(mi, Wi, (() => {
        fi(mi, new Path2D(ii.path), ui + (ei - ii.width * li) / 2, Ui + (ei - ii.height * li) / 2, li, Ri, "black")
      }))
    }

    function fi(ii, ui, Ui, ei, Ri, Wi, mi) {
      const li = Xi.TEXT_SHADOW_WIDTH;
      for (const Gi of [-1, 1])
        for (const Wi of [-1, 1]) Ni(ii, ui, Ui + li * Gi, ei + li * Wi, Ri, mi);
      Ni(ii, ui, Ui, ei, Ri, Wi)
    }

    function Ni(ii, ui, Ui, ei, Ri, Wi) {
      ii.save(), ii.translate(Ui, ei), ii.scale(Ri, Ri), ii.fillStyle = Wi, ii.fill(ui), ii.restore()
    }

    function yi(ii, ui, Ui) {
      const ei = "object" === typeof ii && null !== ii ? ii : {},
        Ri = function(ii, ui, Ui) {
          if (!Array.isArray(ii) || 0 === ii.length) return [];
          const ei = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Wi of Ti(ii, Xi.DEFAULT_FONT_SIZE, Ui)) {
            if ("text" !== Wi.kind) {
              ei[ei.length - 1].items.push({
                content: Wi,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Wi.text.length) continue;
            const ii = ei[ei.length - 1].items.reduce(((ii, ui) => ii + ("text" === ui.content.kind ? Gi(ui.content.text) : ui.chars)), 0);
            Ii(Wi.text, ii).forEach(((ii, ui) => {
              ui > 0 && ei.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ii.length > 0 && ei[ei.length - 1].items.push({
                content: {
                  ...Wi,
                  text: ii
                },
                chars: ii.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Ri = Xi.VERTICAL_PADDING / 2;
          for (const Wi of ei) {
            if (0 === Wi.items.length) continue;
            const {
              width: ii,
              height: ei,
              sizes: mi
            } = ji(Wi.items.map((ii => ii.content)), ui, Ui);
            Wi.items.forEach(((ii, ui) => {
              ii.size = mi[ui]
            })), Wi.width = ii, Wi.height = ei, Wi.y = Ri, Ri += ei + Xi.LINE_SPACING
          }
          return ei
        }(ei.content, ui, Ui);
      let Wi = 0,
        mi = Xi.VERTICAL_PADDING,
        li = 0;
      for (const Gi of Ri) {
        Wi = Math.max(Wi, Gi.width + 2 * Xi.HORIZONTAL_PADDING), mi += Gi.height + Xi.LINE_SPACING;
        for (const ii of Gi.items) li += ii.chars
      }
      const vi = "string" === typeof ei.backgroundColor ? ei.backgroundColor : "#22283b";
      return {
        width: Wi,
        height: mi,
        chars: li,
        draw: (ii, ui) => {
          const ei = [];
          if (ii.fillStyle = vi, ii.fillRect(0, 0, Wi, mi), null === ui)
            for (const Wi of Ri) Wi.items.length > 0 && ni(Wi.items.map((ii => ii.content)), 0, Wi.y, Wi.height, ii, Ui, ei);
          else {
            let Wi = 0;
            for (const mi of Ri)
              for (const Ri of mi.items) {
                if (Wi >= ui) break;
                Vi("text" === Ri.content.kind ? {
                  ...Ri.content,
                  text: Ri.content.text.substring(0, ui - Wi)
                } : Ri.content, Ri.size.x, mi.y, mi.height, ii, Ui, ei, Ri.size.width), Wi += Ri.chars
              }
          }
          Hi(ei, ii)
        }
      }
    }
    var Ki = Ui(8158),
      ci = Ui(1545),
      oi = Ui(2820);
    const Fi = "#22283b",
      xi = "#1a1e2d",
      ai = 10,
      Ai = 3,
      Mi = 3;
    var bi = Ui(2675),
      Ji = Ui(41656);
    const wi = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Bi = 64,
      Li = 69;

    function Ci(ii) {
      return "object" !== typeof ii || null === ii || Array.isArray(ii) ? void 0 : ii
    }
    const iu = new Set(Ki.d);

    function uu(ii, ui) {
      return "string" === typeof ii ? di(ii, ui) : ui
    }

    function Uu(ii) {
      return uu(ii.width, Ai)
    }

    function eu(ii, ui) {
      var Ui;
      const ei = null !== (Ui = ii.applyTo) && void 0 !== Ui ? Ui : "both";
      return "both" === ei || ei === ui
    }

    function Ru(ii) {
      const ui = Uu(ii);
      return "glow" === ii.style ? ui * Mi : Math.ceil(ui / 2) + 1
    }

    function Wu(ii, ui, Ui) {
      var ei, Ri;
      const Wi = null !== (ei = Ci(ii.info)) && void 0 !== ei ? ei : {},
        mi = "string" === typeof ii.name ? ii.name : "",
        li = Wi.subtitle;
      if (Array.isArray(Wi.content) && 0 === Wi.content.length && !(Array.isArray(li) && li.length > 0)) return null;
      const Gi = "number" === typeof ii.hideNameSeed ? ii.hideNameSeed : null,
        Ii = "" === mi || !0 === ii.mesh ? mi : (0, ci.e)(mi, !Ui.canSeeRealPlayerNames, Gi);
      if (!Ii && !Wi.content) return null;
      const Si = "string" === typeof ii.colour ? ii.colour : "default",
        Di = Object.hasOwn(vi.t, Si) ? vi.t[Si] : void 0,
        Zi = Wi.content ? Ti(Wi.content, Xi.DEFAULT_FONT_SIZE, Ui, Di) : [{
          kind: "text",
          text: Ii,
          size: Xi.DEFAULT_FONT_SIZE,
          colour: Di
        }],
        Qi = [],
        zi = "boolean" === typeof ii.player ? ii.player : Array.isArray(ii.ranks),
        Yi = zi ? (0, Ji.l)(Wi.backgroundColor) : null;
      Yi && Qi.push({
        kind: "rank",
        rank: Yi
      });
      for (const vi of Array.isArray(ii.ranks) ? ii.ranks : []) {
        const ii = Oi(vi);
        null !== ii && void 0 !== ii && ii.nameTag && ii.visible && Qi.push({
          kind: "rank",
          rank: ii
        })
      }
      Qi.push(...Zi);
      const di = zi && "" !== mi ? Ui.socialBadge(mi) : null;
      null !== di && Qi.push({
        kind: "rank",
        rank: bi.h[di]
      }), "number" === typeof ii.jv && Qi.push({
        kind: "text",
        text: ` ${ii.jv}m`,
        size: Xi.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const si = li ? Ti(li, Xi.DEFAULT_SUBTITLE_FONT_SIZE, Ui) : null,
        ti = Ci(Wi.healthbar),
        qi = Ci(Wi.border),
        gi = Array.isArray(ii.effects) ? ii.effects.filter((ii => "string" === typeof ii && iu.has(ii))) : [],
        ri = "number" === typeof ii.health ? Math.max(0, Math.min(1, ii.health)) : null,
        ki = ji(Qi, ui, Ui),
        Vi = ji(null !== si && void 0 !== si ? si : [], ui, Ui),
        Ei = {
          width: Xi.EFFECT_ICON_SIZE * gi.length,
          height: gi.length > 0 ? Xi.EFFECT_ICON_SIZE : 0
        },
        fi = qi && eu(qi, "nametag") ? Ru(qi) : 0,
        Ni = uu(null === ti || void 0 === ti ? void 0 : ti.height, ai),
        yi = qi && eu(qi, "healthbar") ? Ru(qi) : 0,
        Ki = "never" === (null !== (Ri = null === ti || void 0 === ti ? void 0 : ti.display) && void 0 !== Ri ? Ri : "onDamage") ? 0 : Ni + yi,
        Ai = Math.max(Ei.height, fi),
        Wu = Math.max(Xi.VERTICAL_PADDING, Ki, fi);
      let mu = Math.max(ki.width, Vi.width, Ei.width);
      if (qi) {
        const ii = Ru(qi) + Xi.HORIZONTAL_PADDING / 2;
        mu = Math.max(mu, Math.max(ki.width, Vi.width) + Xi.HORIZONTAL_PADDING + 2 * ii)
      }
      const lu = ki.height + Vi.height + Ai + Wu,
        Gu = ki.width + Xi.HORIZONTAL_PADDING,
        Iu = Vi.width + Xi.HORIZONTAL_PADDING,
        vu = Math.max(Gu, Iu),
        Su = (mu - vu) / 2,
        Pu = Math.max(Ei.height, fi);
      return {
        width: mu,
        height: lu,
        draw: ii => {
          const ui = [],
            ei = {
              x: Su,
              y: Pu,
              width: vu,
              height: ki.height
            };
          if ((0, Pi.t)(ii, Wi.backgroundColor, ei, Fi), ni(Qi, (mu - Gu) / 2 + Xi.HORIZONTAL_PADDING / 2, Pu, ki.height, ii, Ui, ui), si) {
            const ei = Pu + ki.height,
              Ri = {
                x: Su,
                y: ei,
                width: vu,
                height: Vi.height
              };
            (0, Pi.t)(ii, Wi.subtitleBackgroundColor, Ri, xi), ni(si, (mu - Iu) / 2 + Xi.HORIZONTAL_PADDING / 2, ei, Vi.height, ii, Ui, ui)
          }
          let Ri = null;
          if (null !== ri) {
            const ui = lu - Ni - yi;
            null !== ti && void 0 !== ti && ti.backgroundColour && (ii.fillStyle = ti.backgroundColour, ii.fillRect(Su, ui, vu, Ni)), ii.fillStyle = function(ii, ui) {
              const Ui = null === ii || void 0 === ii ? void 0 : ii.foregroundColour;
              if ("string" === typeof Ui) return Ui;
              const ei = [...Array.isArray(Ui) && Ui.length > 0 ? Ui : wi].sort(((ii, ui) => ii.healthFraction - ui.healthFraction)),
                Ri = ei.find((ii => ui <= ii.healthFraction));
              return (null !== Ri && void 0 !== Ri ? Ri : ei[ei.length - 1]).colour
            }(ti, ri), ii.fillRect(Su, ui, Math.round(vu * ri), Ni), Ri = {
              x: Su,
              y: ui,
              width: vu,
              height: Ni
            }
          }
          if (qi) {
            const ui = [];
            eu(qi, "nametag") && ui.push({
              x: Su,
              y: Pu,
              width: vu,
              height: ki.height + (si ? Vi.height : 0)
            }), Ri && eu(qi, "healthbar") && ui.push(Ri), ui.length > 0 && function(ii, ui, Ui) {
              const ei = Uu(ui),
                Ri = ei / 2,
                Wi = ii => ii.width > 0 && ii.height > 0,
                mi = Ui.map((ii => ({
                  x: ii.x + Ri,
                  y: ii.y + Ri,
                  width: ii.width - ei,
                  height: ii.height - ei
                }))).filter(Wi);
              if (0 === mi.length) return;
              const li = ui => {
                const Ui = ui.filter(Wi);
                if (0 !== Ui.length) {
                  ii.beginPath();
                  for (const ui of Ui) ii.rect(ui.x, ui.y, ui.width, ui.height);
                  ii.stroke()
                }
              };
              if (ii.save(), (0, Pi.y)(ii, "strokeStyle", (0, Pi.o)(ii, ui.colour, (0, Pi.h)(mi), "black"), "black"), ii.lineWidth = ei, ii.lineJoin = "round", "glow" === ui.style) {
                var Gi;
                (0, Pi.y)(ii, "shadowColor", null !== (Gi = (0, oi.g)(ui.colour)) && void 0 !== Gi ? Gi : "black", "black"), ii.shadowBlur = ei * Mi, li(mi), li(mi)
              } else if ("double" === ui.style) {
                li(mi);
                const ii = ei + 2;
                li(mi.map((ui => ({
                  x: ui.x + ii,
                  y: ui.y + ii,
                  width: ui.width - 2 * ii,
                  height: ui.height - 2 * ii
                }))))
              } else li(mi);
              ii.restore()
            }(ii, qi, ui)
          }
          Hi(ui, ii);
          for (let Wi = 0; Wi < gi.length; Wi++) {
            const ui = Ui.effectImage(gi[Wi]);
            ui && (ii.imageSmoothingEnabled = !1, ii.drawImage(ui, 5 + Li * Wi, 5, Bi, Bi))
          }
        }
      }
    }
    var mu = Ui(764);

    function lu(ii) {
      const ui = /(\d*\.?\d+)px/.exec(ii);
      return ui ? Number(ui[1]) : null
    }

    function Gu(ii) {
      return ii.split(/[\s,]+/).pop()
    }
    let Iu = !1;
    const vu = {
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
        drawText: function(ii, ui, ei, Ri, Wi, mi) {
          if (Wi <= 0 || mi <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: li,
            fontVariant: Gi,
            fontWeight: Ii,
            fontSize: vi,
            font: Si
          } = this, Pi = [li, Gi, Ii, `${vi}px`, Si].filter(Boolean).join(" "), Di = [
            [Ii, `${vi}px`, Gu(Si)].filter(Boolean).join(" "), `${vi}px sans-serif`
          ], Zi = ii.font, Xi = function(ii, ui, Ui) {
            for (const ei of ui) {
              ii.font = ei;
              const ui = lu(ii.font),
                Ri = Gu(ei);
              if (null !== ui && Math.abs(ui - Ui) <= .5 && ii.font.toLowerCase().includes(Ri.toLowerCase())) return ei
            }
            return null
          }(ii, [Pi, ...Di], vi);
          Xi !== Pi && function(ii, ui, ei) {
            Iu || (Iu = !0, Promise.resolve().then((() => Ui(1612))).then((Ui => {
              let {
                rY: Ri
              } = Ui;
              Ri(new Error("A canvas didn't take canvasTxt's font"), {
                font: ii,
                OS: ui,
                drawnWith: null !== ei && void 0 !== ei ? ei : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(Pi, Zi, Xi);
          const Qi = lu(ii.font);
          if (null === Xi && null !== Qi && Qi > 0) {
            const Ui = vi / Qi;
            ii.save();
            try {
              return ii.scale(Ui, Ui), {
                height: this.drawLines(ii, ui, ei / Ui, Ri / Ui, Wi / Ui, mi / Ui, Qi).height * Ui
              }
            } finally {
              ii.restore()
            }
          }
          return this.drawLines(ii, ui, ei, Ri, Wi, mi, vi)
        },
        drawLines: function(ii, ui, Ui, ei, Ri, Wi, mi) {
          const li = Ui + Ri,
            Gi = ei + Wi;
          let Ii, vi = ei + Wi / 2 + mi / 2;
          "right" === this.align ? (Ii = li, ii.textAlign = "right") : "left" === this.align ? (Ii = Ui, ii.textAlign = "left") : (Ii = Ui + Ri / 2, ii.textAlign = "center");
          for (const Yi of ui) {
            ii.measureText(Yi).width >= Ri && (ui = ui.replace(Yi, ""))
          }
          ui = (0, mu.S)(ui);
          const Si = [],
            Pi = ui.split("\n"),
            Di = this.justify ? ii.measureText("\u200a").width : 0;
          Pi.forEach((ui => {
            let Ui = ii.measureText(ui).width;
            if (Ui <= Ri) Si.push(ui);
            else {
              let ei = ui;
              const Wi = Ri;
              let mi, li, Gi;
              for (Ui = ii.measureText(ei).width; Ui > Wi;) {
                for (mi = 0, li = 0, Gi = ""; li < Wi;) mi++, Gi = ei.substr(0, mi), li = ii.measureText(Gi).width;
                mi--, Gi = Gi.substr(0, mi);
                const ui = mi;
                if (" " !== ei.substr(mi, 1)) {
                  for (;
                    " " !== ei.substr(mi, 1) && 0 !== mi;) mi--;
                  0 === mi && (mi = ui), Gi = ei.substr(0, mi)
                }
                Gi = this.justify ? this.justifyLine(ii, Gi, Di, "\u200a", Ri) : Gi, ei = ei.substr(mi), Ui = ii.measureText(ei).width, Si.push(Gi)
              }
              Ui > 0 && Si.push(ei)
            }
          }));
          const Zi = this.lineHeight ? this.lineHeight : this.getTextHeight(ii, ui),
            Xi = Zi * (Si.length - 1),
            Qi = Xi / 2;
          let zi = ei;
          "top" === this.vAlign ? vi = ei + mi : "bottom" === this.vAlign ? (vi = Gi - Xi, zi = Gi) : (zi = ei + Wi / 2, vi -= Qi), Si.forEach((ui => {
            ui = ui.trim(), ii.fillText(ui, Ii, vi), vi += Zi
          })), this.debug && (ii.lineWidth = 3, ii.strokeStyle = "#00909e", ii.strokeRect(Ui, ei, Ri, Wi), ii.lineWidth = 2, ii.strokeStyle = "#f6d743", ii.beginPath(), ii.moveTo(Ii, ei), ii.lineTo(Ii, Gi), ii.stroke(), ii.strokeStyle = "#ff6363", ii.beginPath(), ii.moveTo(Ui, zi), ii.lineTo(li, zi), ii.stroke());
          return {
            height: Xi + Zi
          }
        },
        getTextHeight: function(ii, ui) {
          const Ui = ii.textBaseline;
          ii.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: ei
          } = ii.measureText(ui);
          return ii.textBaseline = Ui, ei
        },
        justifyLine: function(ii, ui, Ui, ei, Ri) {
          const Wi = ui.trim(),
            mi = ii.measureText(Wi).width,
            li = Wi.split(/\s+/).length - 1,
            Gi = Math.floor((Ri - mi) / Ui);
          if (li <= 0 || Gi <= 0) return Wi;
          const Ii = Math.floor(Gi / li);
          let vi = Gi - li * Ii,
            Si = [];
          for (let Pi = 0; Pi < Ii; Pi++) Si.push(ei);
          Si = Si.join("");
          return Wi.replace(/\s+/g, (ii => {
            const ui = vi > 0 ? Si + ei : Si;
            return vi--, ii + ui
          }))
        }
      },
      Su = 256,
      Pu = 1024,
      Du = {
        width: 1,
        height: 7 / 8
      };
    var Zu = Ui(7992);
    const Xu = {
      leaderboard: ""
    };
    var Qu = Ui(41715),
      zu = Ui(41621);
    const Yu = 2048,
      du = 256,
      su = 10,
      Ou = 4,
      tu = 65536,
      Tu = new TextDecoder;
    let qu = Qu.o,
      hu = -1;
    const gu = new Map,
      ru = new Map;
    let ku = 0;
    const ju = new TextEncoder;

    function nu(ii, ui) {
      const Ui = ju.encode(JSON.stringify(ui)),
        ei = new Uint8Array(Ui.length + 1);
      return ei[0] = ii, ei.set(Ui, 1), ei
    }
    const Vu = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        jv: null,
        hideNameSeed: null
      },
      Hu = [nu(zu.b.Nametag, Vu), nu(zu.b.Nametag, {
        ...Vu,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), nu(zu.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...ei.c.map(((ii, ui) => nu(zu.b.Board, {
        shared: {
          text: "Ag",
          textSize: ui
        },
        w: 0,
        h: 0
      })))];

    function Eu(ii) {
      Qu.g.load().then((() => {
        if (ii()) return;
        const ui = "undefined" === typeof document ? (0, mi.h)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var Ui;
        ui && (Ui = ui.canvas, Hu.map((ii => xu(ii, Ui))))
      }))
    }
    let fu = Qu.r;

    function Nu() {
      gu.clear(), ru.clear()
    }

    function yu(ii, ui) {
      const Ui = ii.get(ui);
      return void 0 !== Ui && (ii.delete(ui), ii.set(ui, Ui)), Ui
    }

    function Ku(ii, ui, Ui) {
      ii.set(ui, Ui), ii.size > du && ii.delete(ii.keys().next().value)
    }

    function cu(ii, ui, Ui) {
      if (ii === zu.b.Nametag) {
        let ii = yu(gu, ui);
        return void 0 === ii && (ii = Wu(JSON.parse(ui), Ui, qu), Ku(gu, ui, ii)), ii
      }
      if (ii === zu.b.MultilineText) {
        var Ri;
        const ii = JSON.parse(ui),
          ei = JSON.stringify(null !== (Ri = ii.box) && void 0 !== Ri ? Ri : null),
          Wi = "number" === typeof ii.shown ? ii.shown : null;
        let mi = yu(ru, ei);
        void 0 === mi && (mi = yi(ii.box, Ui, qu), Ku(ru, ei, mi));
        const li = null === Wi ? null : Math.min(Math.max(0, Math.floor(Wi)), mi.chars),
          Gi = mi;
        return {
          width: Gi.width,
          height: Gi.height,
          draw: ii => {
            Gi.draw(ii, li)
          }
        }
      }
      if (ii === zu.b.Board) return function(ii, ui) {
        var Ui;
        if (!ui.canSeePlayerWrittenText) return null;
        const {
          shared: Ri,
          w: Wi = 0,
          h: mi = 0
        } = ii, li = !Wi;
        let Gi;
        if (li) {
          var Ii, vi;
          Gi = null !== (Ii = null === Ri || void 0 === Ri || null === (vi = Ri.text) || void 0 === vi ? void 0 : vi.toString()) && void 0 !== Ii ? Ii : ""
        } else {
          if ("string" !== typeof(null === Ri || void 0 === Ri ? void 0 : Ri.text)) return null;
          Gi = Ri.text
        }
        if ("" === Gi.trim()) return null;
        const Si = null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.textSize) && void 0 !== Ui ? Ui : 0,
          Pi = ei.c[Si].ingameFontSize;
        let Di = Du,
          Zi = Su;
        li || (Gi = (0, ei.r)(Gi, Si, Wi, mi), Di = (0, ei.v)(Wi, mi), Zi = Math.min(Su, Pu / Math.max(Di.width, Di.height)));
        const Xi = Math.round(Zi * Di.width),
          Qi = Math.round(Zi * Di.height),
          zi = Zi / Su;
        return {
          width: Xi,
          height: Qi,
          draw: ii => {
            vu.fontSize = Pi * zi, vu.fontWeight = "bold", vu.font = "'Jetbrains Mono', monospace", vu.drawText(ii, Gi, 0, (-10 - 7 * Si) * zi, Xi, Qi)
          }
        }
      }(JSON.parse(ui), qu);
      if (ii === zu.b.Leaderboard) return function(ii, ui, Ui) {
        var ei;
        const Ri = (0, Zu.n)(ii.opts, Xu),
          Wi = (0, Zu.i)(Ri, Ui),
          mi = {
            top: (0, Zu.j)(Ri, (0, Zu.q)(ii.top)),
            around: null !== (ei = ii.around) && void 0 !== ei ? ei : null,
            showPlayerText: ui.canSeePlayerWrittenText,
            localPlayerDbId: ui.localPlayerDbId
          };
        return {
          width: Wi.pixelWidth,
          height: Wi.pixelHeight,
          draw: ii => {
            const {
              a: ui,
              d: Ui
            } = ii.getTransform();
            (0, Zu.e)(ii, Math.round(Wi.pixelWidth * ui), Math.round(Wi.pixelHeight * Ui), Wi, Ri, mi)
          }
        }
      }(JSON.parse(ui), qu, Yu);
      throw new Error(`unknown text plane kind ${ii}`)
    }

    function ou(ii, ui) {
      ku < su && (ku++, console.warn(`[bloxd-wasm-client] ${ii}`, ui))
    }
    const Fu = 2 ** Math.floor(Math.log2(Yu));

    function xu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ii.length < 2) return [0, 0];
        const Gi = (0, mi.e)(ui);
        if (!Gi) return [0, 0];
        const Ii = fu();
        Ii !== hu && (hu = Ii, Nu());
        const [vi] = ii, Si = Tu.decode(ii.subarray(1));
        vi !== zu.b.Board && vi !== zu.b.Leaderboard || (qu.boardDrawn(Si, vi === zu.b.Leaderboard), qu.canSeePlayerWrittenText && qu.glyphsShown(Si));
        const Pi = vi === zu.b.Leaderboard && (0, Wi.q)("boards") ? performance.now() : null;
        let Di;
        Gi.save();
        try {
          Di = cu(vi, Si, Gi)
        } finally {
          Gi.restore()
        }
        if (null === Di || !(Di.width > 0 && Di.height > 0)) return [0, 0];
        const Zi = Math.min(1, Yu / Di.width, Yu / Di.height),
          Xi = ii => ei ? function(ii) {
            const ui = 2 ** Math.ceil(Math.log2(ii));
            return Math.min(Fu, ui - ii > ii - ui / 2 ? ui / 2 : ui)
          }(ii) : Math.min(Yu, Math.ceil(ii * Zi)),
          [Qi, zi] = [Xi(Di.width), Xi(Di.height)];
        ! function(ii, ui, Ui, ei, Ri) {
          const Wi = Math.max(ii.width, Ui),
            mi = Math.max(ii.height, ei),
            li = Ri || Wi * mi > Math.max(Ou * Ui * ei, tu),
            [Gi, Ii] = li ? [Ui, ei] : [Wi, mi];
          Gi === ii.width && Ii === ii.height ? ui.clearRect(0, 0, Gi, Ii) : (ii.width = Gi, ii.height = Ii)
        }(ui, Gi, Qi, zi, Ui), Gi.save();
        try {
          const [ii, ui] = ei ? [Qi / Di.width, zi / Di.height] : [Zi, Zi];
          1 === ii && 1 === ui || Gi.scale(ii, ui), Di.draw(Gi)
        } finally {
          Gi.restore()
        }
        if (null !== Pi) try {
          (0, Ri.o)(Si, Qi, zi, performance.now() - Pi)
        } catch (li) {
          ou("could not count a leaderboard raster", li)
        }
        return [Qi, zi]
      } catch (li) {
        ou("could not raster a text plane", li);
        try {
          ui.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  9990: (ii, ui, Ui) => {
    function ei(ii) {
      let ui = Wi[ii];
      const Ui = ii.split(" ");
      if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
        const ii = Ui.join(" "),
          ei = Ri[ii];
        ei && (ui = ei)
      }
      return ui
    }
    Ui.d(ui, {
      d: () => Wi,
      f: () => ei
    });
    const Ri = {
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
      Wi = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41708: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => zi,
      F: () => Yi,
      J: () => Oi,
      c: () => Ri,
      e: () => Zi,
      i: () => mi,
      k: () => Xi,
      o: () => si,
      r: () => Pi,
      s: () => ti,
      u: () => Wi,
      v: () => vi,
      w: () => Si,
      x: () => di
    });
    var ei = Ui(2573);
    const Ri = [{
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

    function Wi(ii) {
      return (0, ei.p)(ii.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function mi(ii, ui) {
      const {
        numLines: Ui,
        charsPerLine: ei
      } = Ri[ui];
      return Ti(ii, Ui, ei, !1)
    }
    const li = 7 / 8,
      Gi = .25,
      Ii = 8;

    function vi(ii, ui) {
      return {
        width: Math.min(ii, Ii) - 2 * Gi,
        height: Math.min(ui, Ii) - 2 * Gi
      }
    }

    function Si(ii, ui, Ui) {
      const ei = vi(ii, ui),
        {
          numLines: Wi,
          charsPerLine: mi
        } = Ri[Ui];
      return {
        numLines: Math.max(1, Math.floor(Wi / li * ei.height)),
        charsPerLine: Math.max(1, Math.floor(mi * ei.width))
      }
    }

    function Pi(ii, ui, Ui, ei) {
      const {
        numLines: Ri,
        charsPerLine: Wi
      } = Si(Ui, ei, ui);
      return Ti(ii, Ri, Wi, !1)
    }
    const Di = Math.max(...Ri.map(((ii, ui) => {
        const {
          numLines: Ui,
          charsPerLine: ei
        } = Si(Ii, Ii, ui);
        return Ui * (3 * ei + 1)
      }))),
      Zi = (Math.max(17e3, Di + 1e3), 32e3);

    function Xi(ii) {
      return ii.slice(0, Zi)
    }
    const Qi = 512e3,
      zi = 64,
      Yi = Qi;

    function di(ii) {
      const ui = Math.max(0, Yi - ii);
      return Math.min(Qi, ui)
    }

    function si(ii, ui) {
      return ii.slice(0, di(ui))
    }
    const Oi = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      eI: {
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

    function ti(ii, ui) {
      const {
        numLines: Ui,
        charsPerLine: ei
      } = Oi[ui];
      return Ti(ii, Ui, ei, !1)
    }

    function Ti(ii, ui, Ui, ei, Ri) {
      (Ri || ei) && (ii = ii.slice(0, null !== Ri && void 0 !== Ri ? Ri : ui * Ui));
      const Wi = ii.split("\n");
      if (Wi.length > ui && Wi.splice(ui, Wi.length - ui), !ei)
        for (let mi = 0; mi < Wi.length; mi++) {
          const ii = Wi[mi];
          ii.length > Ui && (Wi[mi] = ii.substring(0, Ui), Wi.length < ui && Wi.splice(mi + 1, 0, ii.substring(Ui)))
        }
      return Wi.join("\n")
    }
  },
  41650: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => Xi,
      i: () => Zi,
      l: () => Si
    });
    var ei = Ui(39455);
    const Ri = !1,
      Wi = 12e3,
      mi = 101,
      li = ei.d,
      Gi = (() => {
        const ii = (Wi / 1e3) ** (1 / (mi - 2)),
          ui = 1e3 / li,
          Ui = [0, 0];
        for (let ei = 2; ei <= mi; ei++) Ui.push(Ui[ei - 1] + Math.round(ui * ii ** (ei - 2)) * li);
        return Ui
      })();

    function Ii(ii) {
      return ii < mi ? Gi[ii + 1] - Gi[ii] : Wi
    }

    function vi(ii) {
      return ii <= mi ? Gi[Math.max(ii, 1)] : Gi[mi] + (ii - mi) * Wi
    }

    function Si(ii) {
      let ui;
      if (ii >= Gi[mi]) ui = mi + Math.floor((ii - Gi[mi]) / Wi);
      else
        for (ui = 1; Gi[ui + 1] <= ii;) ui++;
      return {
        level: ui,
        xpIntoLevel: ii - vi(ui),
        xpForNextLevel: Ii(ui)
      }
    }
    const Pi = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Di = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Zi(ii) {
      return Di[function(ii) {
        var ui;
        return (null !== (ui = Pi.findLast((ui => {
          let [, Ui] = ui;
          return ii >= Ui
        }))) && void 0 !== ui ? ui : Pi[0])[0]
      }(ii)]
    }
    const Xi = "trophy"
  },
  9982: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Ri
    });
    const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39455: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = 10
  },
  8158: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41735: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41741: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);