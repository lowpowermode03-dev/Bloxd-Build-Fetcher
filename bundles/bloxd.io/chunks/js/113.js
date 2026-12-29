export const id = 113;
export const ids = [113, 296, 315];
export const modules = {
  8276: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      f: () => Zh,
      j: () => Wh,
      n: () => Oh,
      p: () => Th,
      r: () => Hh
    });
    var xh = Bh(1748),
      Vh = Bh(8281);
    const kh = "skyblock_hub";

    function Oh() {
      var hh;
      const bh = (0, xh.c)();
      return bh.gameNameWithVariation !== kh || null === bh.websocketUrl ? null : `${bh.websocketUrl} ${null!==(hh=bh.lobbyName)&&void 0!==hh?hh:""}`
    }
    const vh = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Zh = "other",
      Rh = new Map;
    let nh = null,
      oh = new Map;

    function Wh() {
      Rh.clear(), nh = null
    }

    function Th(hh, bh, Bh, xh) {
      var kh, Wh;
      const Th = Oh();
      if (null === Th) return;
      Th !== nh && (Rh.clear(), nh = Th);
      const Hh = (0, Vh.f)(hh, {}),
        th = "string" === typeof Hh.opts ? Hh.opts : null,
        fh = "string" === typeof Hh.top ? Hh.top : null,
        Xh = JSON.stringify(null !== (kh = Hh.around) && void 0 !== kh ? kh : null),
        Kh = function(hh) {
          var bh;
          const Bh = null === (bh = (0, Vh.f)(hh, null)) || void 0 === bh ? void 0 : bh.leaderboard;
          return "string" === typeof Bh ? Bh : ""
        }(th),
        mh = null !== (Wh = vh.get(Kh)) && void 0 !== Wh ? Wh : Zh;
      let wh = oh.get(mh);
      void 0 === wh && (wh = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, oh.set(mh, wh)), wh.rasters++, wh.pixels += bh * Bh, wh.ms += xh;
      const lh = Rh.get(Kh);
      void 0 === lh ? wh.first++ : lh.text === hh ? wh.same++ : lh.top !== fh ? wh.top++ : lh.around !== Xh ? wh.around++ : wh.opts++, Rh.set(Kh, {
        text: hh,
        top: fh,
        around: Xh
      })
    }

    function Hh() {
      const hh = oh;
      return oh = new Map, hh
    }
  },
  42191: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      f: () => Oh
    });
    var xh = Bh(6806);
    let Vh = null,
      kh = null;

    function Oh() {
      return kh ??= Bh.e(309).then((() => Bh(42019))).then((hh => {
        let {
          ITEM_SPRITES: bh,
          ITEM_SPRITES_WITHOUT_FILE: Bh,
          ITEM_FILES_WITHOUT_SPRITE: kh
        } = hh;
        Vh = function(hh, bh, Bh) {
          const Vh = new Set,
            kh = (0, xh.y)(bh);
          let Oh = 0;
          for (const [xh, vh] of hh.entries()) xh === kh[Oh] ? Oh++ : Vh.add(vh);
          if ("" !== Bh)
            for (const vh of Bh.split(xh.t)) Vh.add(vh);
          return Vh
        }(bh.split(xh.t), Bh, kh)
      }), (hh => {
        throw kh = null, hh
      })), kh
    }

    function vh(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = Vh) || void 0 === Bh ? void 0 : Bh.has(hh)) && void 0 !== bh && bh
    }
  },
  8281: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      c: () => Hh,
      e: () => Wh,
      f: () => nh,
      h: () => oh
    });
    var xh = Bh(4609),
      Vh = Bh(133);
    const kh = 1024,
      Oh = 1536,
      vh = 2 * xh.h + 1,
      Zh = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Rh = 1.5;

    function nh(hh, bh, Bh) {
      if ("string" !== typeof hh) return bh;
      try {
        const Bh = JSON.parse(hh);
        return Bh && "object" === typeof Bh ? Bh : bh
      } catch (xh) {
        return void 0 !== Bh && console.error(`Couldn't parse ${Bh}`, xh), bh
      }
    }

    function oh(hh) {
      return nh(hh, null, "a leaderboard's rows")
    }

    function Wh(hh, bh) {
      var Bh, xh;
      return null !== bh && void 0 !== bh ? bh : {
        status: null !== (Bh = hh.status) && void 0 !== Bh ? Bh : "loading",
        entries: null !== (xh = hh.entries) && void 0 !== xh ? xh : []
      }
    }

    function Th(hh, bh) {
      return "number" === typeof hh && Number.isFinite(hh) && hh > 0 ? hh : bh
    }

    function Hh(hh, bh) {
      const Bh = Th(hh.size, 1);
      let xh = Th(hh.width, Th(2.5 * Bh, 2.5)),
        Vh = Th(hh.height, Th(3.75 * Bh, 3.75));
      Number.isFinite(kh * Vh / xh) && Number.isFinite(Oh * xh / Vh) || (xh = 2.5, Vh = 3.75);
      const vh = Vh / xh,
        Zh = Math.max(1, Math.min(kh, bh / vh));
      return {
        width: xh,
        height: Vh,
        layoutWidth: Math.max(kh, Oh / vh),
        layoutHeight: Math.max(Oh, kh * vh),
        pixelWidth: Math.round(Zh),
        pixelHeight: Math.round(Math.max(1, Math.min(bh, Zh * vh)))
      }
    }

    function th(hh, bh, Bh, Oh, nh, oh) {
      hh.setTransform(1, 0, 0, 1, 0, 0), hh.fillStyle = Vh.q.defaultNameTagBackground, hh.fillRect(0, 0, bh, Bh), hh.scale(bh / Oh.layoutWidth, Bh / Oh.layoutHeight), hh.translate((Oh.layoutWidth - kh) / 2, 0),
        function(hh, bh, Bh, kh) {
          var Oh, nh, oh, Wh;
          const {
            top: Th,
            around: Hh,
            showPlayerText: th,
            localPlayerDbId: Kh
          } = Bh, {
            whiteUiText: mh,
            grayUiText: wh,
            yellowUiText: lh
          } = Vh.q;
          hh.textBaseline = "middle";
          const Ch = function(bh, Bh, xh, Vh, kh, Oh) {
              let vh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              hh.font = `bold ${Vh}px 'Jetbrains Mono', monospace`, hh.fillStyle = kh, hh.textAlign = vh;
              let Zh = bh.replace(/[\r\n\t]/g, " ");
              if (hh.measureText(Zh).width > Oh) {
                for (; Zh.length > 0 && hh.measureText(`${Zh}\u2026`).width > Oh;) Zh = Zh.slice(0, -1);
                Zh += "\u2026"
              }
              hh.fillText(Zh, Bh, xh)
            },
            ih = bh => {
              hh.fillStyle = mh, hh.globalAlpha = .15, hh.fillRect(24, bh, 976, 2), hh.globalAlpha = 1
            },
            Yh = null === Kh ? null : (0, Vh.Qb)(Kh),
            Qh = hh => null !== Yh && hh.playerHash === Yh,
            Lh = fh(Th.entries, xh.l),
            ph = "ready" === Th.status && Lh.length > 0,
            dh = null === Hh ? [] : fh(Hh.entries, vh),
            Ih = Lh.some(Qh),
            Jh = null === Hh ? null : function(hh) {
              const bh = hh;
              if (!bh || !Number.isFinite(bh.rank) || !Number.isFinite(bh.tied) || !Number.isFinite(bh.total)) return null;
              return bh
            }(Hh.standing),
            Sh = dh.find(Qh),
            ah = Lh.find(Qh),
            Nh = null === Jh || void 0 === Sh ? null : {
              value: Sh.value,
              rank: Jh.rank
            },
            gh = Xh(Lh, void 0 === ah || ah.value === (null === Nh || void 0 === Nh ? void 0 : Nh.value) ? Nh : null),
            Fh = Xh(dh, Nh),
            sh = (hh, bh) => {
              const Bh = hh.findIndex(Qh);
              return Bh >= 0 ? bh[Bh] : null
            },
            qh = null !== (Oh = null !== (nh = null === Jh || void 0 === Jh ? void 0 : Jh.rank) && void 0 !== nh ? nh : sh(dh, Fh)) && void 0 !== Oh ? Oh : sh(Lh, gh);
          hh.font = "bold 34px 'Jetbrains Mono', monospace";
          const zh = [...ph ? gh : [], ...Ih ? [] : Fh],
            ch = Math.min(280, Math.max(0, ...zh.map((bh => hh.measureText(Zh.format(bh)).width)))),
            Dh = ch <= 80,
            jh = Dh ? 80 : 32 + ch,
            eh = Dh ? 148 : jh + 28,
            Gh = 660 - eh;
          Ch(`TOP ${xh.l}  /  ALL TIME`, 24, 52, 28, wh, 976), Ch(th ? String(null !== (oh = bh.title) && void 0 !== oh ? oh : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, mh, 976), Ch("RANK", 32, 174, 28, wh, eh - 40), Ch("PLAYER", eh, 174, 28, wh, Gh), Ch(th ? String(null !== (Wh = bh.scoreLabel) && void 0 !== Wh ? Wh : "Score").slice(0, 24) : "Score", 992, 174, 28, wh, 304, "right"), ih(202);
          const yh = (kh - 232) / (xh.l + Rh + vh),
            Ph = 208 + xh.l * yh,
            rh = Ph + Rh * yh,
            Uh = (bh, Bh, xh, Vh) => {
              const kh = Qh(bh);
              hh.fillStyle = kh ? lh : mh, hh.globalAlpha = kh ? .15 : Vh ? .035 : 0, hh.fillRect(24, xh - yh / 2 + 1, 976, yh - 2), hh.globalAlpha = 1;
              const Oh = kh ? lh : mh;
              Ch(Zh.format(Bh), jh, xh, 34, Oh, Dh ? 80 : ch, Dh ? "center" : "right"), Ch(th ? String(bh.name).slice(0, 64) : "Player", eh, xh, 34, Oh, Gh);
              const vh = Zh.format(bh.value);
              Ch(hh.measureText(vh).width > 304 ? bh.value.toExponential(6) : vh, 992, xh, 34, Oh, 304, "right")
            };
          if (ph)
            for (const [xh, Vh] of Lh.entries()) Uh(Vh, gh[xh], 208 + (xh + .5) * yh, xh % 2 === 0);
          else {
            const hh = "error" === Th.status,
              bh = hh ? "Couldn't load leaderboard" : "ready" === Th.status ? "No scores yet" : "Loading leaderboard\u2026",
              Bh = hh ? "Trying again shortly" : "ready" === Th.status ? "Be the first on the board!" : "Fetching the top players",
              xh = (208 + Ph) / 2;
            Ch(bh, 512, xh - 28, 40, hh ? Vh.q.redUiText : mh, 960, "center"), Ch(Bh, 512, xh + 27, 30, wh, 960, "center")
          }
          const Ah = Ph + Rh * yh / 2;
          if (null === qh) ih(Ah);
          else {
            const bh = null === Jh ? 0 : Jh.tied - 1,
              Bh = `YOUR RANK #${Zh.format(qh)}${null===Jh?"":` of ${Zh.format(Jh.total)}`}`;
            hh.font = "bold 36px 'Jetbrains Mono', monospace";
            const xh = Math.max(20, Math.min(36, Math.floor(34560 / hh.measureText(Bh).width)));
            Ch(Bh, 512, Ah - (bh > 0 ? 15 : 0), xh, lh, 960, "center"), bh > 0 && Ch(`Tied with ${Zh.format(bh)} other${1===bh?"":"s"}`, 512, Ah + 24, 24, wh, 960, "center")
          }
          if (null === Hh) return;
          const Mh = rh + vh * yh / 2;
          if (Ih) Ch(`You're in the top ${xh.l}!`, 512, Mh, 40, lh, 960, "center");
          else if (0 === dh.length) Ch("You're not on this board yet", 512, Mh, 34, wh, 960, "center");
          else
            for (const [xh, Vh] of dh.entries()) Uh(Vh, Fh[xh], rh + (xh + .5) * yh, xh % 2 === 0)
        }(hh, nh, oh, Oh.layoutHeight)
    }

    function fh(hh, bh) {
      return Array.isArray(hh) ? hh.slice(0, bh).filter((hh => hh && Number.isFinite(hh.rank) && Number.isFinite(hh.value))) : []
    }

    function Xh(hh, bh) {
      const Bh = [];
      let xh = !1;
      return hh.forEach(((Vh, kh) => {
        if (null !== bh && Vh.value === bh.value) return void Bh.push(bh.rank);
        const Oh = kh > 0 && Vh.value === hh[kh - 1].value;
        Oh || (xh = 0 === kh && 1 !== Vh.rank), Bh.push(Oh && !xh ? Bh[kh - 1] : Vh.rank)
      })), Bh
    }
  },
  42092: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Ch,
      e: () => ph,
      g: () => dh,
      j: () => Ih
    });
    var xh = Bh(42101),
      Vh = Bh(11265),
      kh = Bh(11342),
      Oh = Bh(42104),
      vh = Bh(42113),
      Zh = Bh(42117),
      Rh = Bh(11720),
      nh = Bh(11869),
      oh = Bh(42125),
      Wh = Bh(12096),
      Th = Bh(11111),
      Hh = Bh(12391),
      th = Bh(42134),
      fh = Bh(42143),
      Xh = Bh(12419),
      Kh = Bh(42149),
      mh = Bh(42153),
      wh = Bh(133);
    const lh = {
        redTeam: kh.f,
        blueTeam: fh.d,
        greenTeam: mh.i,
        yellowTeam: Xh.i,
        cyanTeam: Zh.e,
        whiteTeam: Th.faPlus,
        pinkTeam: nh.d,
        grayTeam: oh.d,
        blackTeam: th.g,
        orangeTeam: Kh.d,
        lilacTeam: Oh.f,
        purpleTeam: Wh.f,
        magentaTeam: vh.h,
        brownTeam: xh.e,
        limeTeam: Vh.faBolt,
        lightGrayTeam: Rh.f,
        lightBlueTeam: Hh.g
      },
      Ch = Object.fromEntries(Object.values(lh).map((hh => [ih(hh), hh])));

    function ih(hh) {
      return `team-${hh.iconName}`
    }
    const Yh = new Map;
    for (const [Jh, Sh] of Object.entries(lh)) {
      const hh = ih(Sh),
        bh = wh.q[Jh];
      bh && Yh.set(bh.toLowerCase(), {
        icon: hh,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Qh = !1;
    const Lh = new Set;

    function ph(hh) {
      if (hh !== Qh) {
        Qh = hh;
        for (const hh of Lh) hh()
      }
    }

    function dh(hh) {
      var bh;
      return "string" === typeof hh && Qh && null !== (bh = Yh.get(hh.toLowerCase())) && void 0 !== bh ? bh : null
    }

    function Ih(hh) {
      return Lh.add(hh), () => {
        Lh.delete(hh)
      }
    }
  },
  42082: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Rh,
      f: () => Wh,
      j: () => oh,
      l: () => Th
    });
    var xh = Bh(12515),
      Vh = Bh(10274),
      kh = Bh(42090),
      Oh = Bh(1845);

    function vh(hh) {
      const [bh, Bh, , , xh] = hh.icon;
      return {
        width: bh,
        height: Bh,
        path: "string" === typeof xh ? xh : xh.join(" ")
      }
    }
    const Zh = new Map([
      ["trophy", vh(xh.g)]
    ]);

    function Rh(hh) {
      var bh;
      return null !== (bh = Zh.get(hh)) && void 0 !== bh ? bh : null
    }
    const nh = new Set(Vh.c.filter((hh => hh !== kh.e)));

    function oh(hh, bh) {
      return nh.has(hh) && !bh(hh)
    }

    function Wh() {
      return void 0 !== (0, Oh.i)("brands") && void 0 !== (0, Oh.i)("solid")
    }

    function Th(hh) {
      const bh = (0, Oh.f)(hh, (0, Oh.l)(hh));
      return bh ? vh(bh) : null
    }
  },
  42170: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      i: () => Zh,
      j: () => vh,
      n: () => Rh
    });
    var xh = Bh(2653);
    let Vh = null,
      kh = 0;
    const Oh = new Set;

    function vh() {
      return Vh
    }

    function Zh() {
      return kh
    }

    function Rh(hh) {
      Vh = hh, kh++, (0, xh.e)();
      for (const bh of Oh) bh()
    }

    function nh(hh) {
      Oh.add(hh)
    }
  },
  42189: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      g: () => vh
    });
    var xh = Bh(42191);
    let Vh = null,
      kh = null;

    function Oh() {
      return Vh ??= Bh.e(87).then((() => Bh(45051))).catch((hh => {
        throw Vh = null, hh
      })), Vh
    }

    function vh() {
      return kh ??= Promise.all([Oh(), (0, xh.f)()]).then((hh => {
        let [bh] = hh;
        return bh
      }), (hh => {
        throw kh = null, hh
      })), kh
    }
  },
  42162: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => bb,
      g: () => Zb,
      i: () => Ah,
      k: () => Eh,
      n: () => Vb,
      o: () => uh,
      p: () => hb,
      r: () => ob,
      t: () => Mh,
      w: () => rh
    });
    var xh = Bh(8430),
      Vh = Bh(10281),
      kh = Bh(39790),
      Oh = Bh(6797),
      vh = Bh(6794),
      Zh = Bh(1845),
      Rh = Bh(42076),
      nh = Bh(87),
      oh = Bh(1526),
      Wh = Bh(42092),
      Th = Bh(42170),
      Hh = Bh(133),
      th = Bh(42176);
    const fh = "Jetbrains Mono",
      Xh = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Kh = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function mh(hh) {
      return hh.split(",").map((hh => {
        const [bh, Bh = bh] = hh.slice(2).split("-");
        return [parseInt(bh, 16), parseInt(Bh, 16)]
      }))
    }
    const wh = {
        latin: mh(Xh),
        rest: mh(Kh)
      },
      lh = new RegExp(`[${wh.rest.map((hh=>{let[bh,Bh]=hh;return`\\u{${bh.toString(16)}}-\\u{${Bh.toString(16)}}`})).join("")}]`, "u");

    function Ch(hh) {
      return bh => {
        console.warn(`[bloxd-wasm-client] the text font's ${hh} file did not load`, bh)
      }
    }
    const ih = ["latin", "rest"];
    const Yh = new Set,
      Qh = new Set;
    let Lh = !1;
    var ph = Bh(42189),
      dh = Bh(12839),
      Ih = Bh(12198),
      Jh = Bh(12401),
      Sh = Bh(12538),
      ah = Bh(12661),
      Nh = Bh(12678),
      gh = Bh(12697),
      Fh = Bh(42082);
    const sh = {
        youtube: dh.h,
        "person-military-pointing": Ih.h,
        sparkle: Jh.f,
        user: Sh.i,
        wifi: ah.faWifi,
        wrench: Nh.i,
        zap: gh.g,
        ...Wh.c
      },
      qh = new Map(Object.entries(sh).map((hh => {
        let [bh, Bh] = hh;
        return [bh, (0, Fh.b)(Bh)]
      })));
    let zh = !1;
    const ch = new Set;
    const Dh = 397,
      jh = 1,
      eh = {
        translate: hh => [hh],
        keyBindingText: hh => hh,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Gh = null,
      yh = 0,
      Ph = "none";

    function rh() {
      return yh
    }
    const Uh = new Set;

    function Ah(hh) {
      return Uh.add(hh), () => {
        Uh.delete(hh)
      }
    }

    function Mh() {
      yh++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Yh.clear(), Qh.clear(), Lh = !1, Ph = "all") : "none" === Ph && (Ph = "notBoards");
      for (const hh of Uh) hh()
    }(0, Wh.j)((() => {
      Mh(!1)
    })), (0, Zh.t)((() => {
      (function() {
        const hh = zh;
        return zh = !1, hh
      })() && Mh(!1)
    }));
    const Eh = new class {
      constructor(hh) {
        this.loaded = hh, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(fh, `url(${(0,th.d)()}) format("woff2")`, {
            unicodeRange: Xh
          }).load().then((hh => {
            document.fonts.add(hh), this.land("latin")
          }), Ch("Latin"));
          const hh = new FontFace(fh, `url(${(0,th.f)()}) format("woff2")`, {
            unicodeRange: Kh,
            display: "swap"
          });
          document.fonts.add(hh), hh.loaded.then((() => {
            this.land("rest")
          }), Ch("rest")), this.rest = hh, this.restWanted && hh.load()
        }
        return this.latin
      }
      land(hh) {
        this.landed.add(hh), this.loaded(hh)
      }
      drawsWithout(hh, bh) {
        return !this.landed.has(hh) && ("latin" === hh || lh.test(bh) || bh.includes("\\u"))
      }
      loadRest() {
        var hh;
        this.restWanted || (this.restWanted = !0, null === (hh = this.rest) || void 0 === hh || hh.load())
      }
      async untilLoadedFor(hh) {
        await this.load(), this.loadFor(hh), await document.fonts.load(`16px '${fh}'`, hh).catch((bh => {
          console.warn("[bloxd-wasm-client] the text font did not load for", hh, bh)
        }))
      }
      loadFor(hh) {
        !this.restWanted && lh.test(hh) && this.loadRest()
      }
    }((hh => {
      Mh(function(hh) {
        return Yh.has(hh)
      }(hh))
    }));

    function uh(hh) {
      Object.assign(eh, hh), eh.loadsFontRest && Eh.loadRest(), Mh(!1)
    }

    function hb(hh) {
      if (hh === Gh) return;
      const bh = Gh;
      Gh = hh,
        function(hh) {
          if (Lh) return !0;
          const bh = hh.flatMap((hh => null === hh ? [] : [(0, Hh.Qb)(hh)]));
          for (const Bh of Qh)
            for (const hh of bh)
              if (Bh.includes(hh)) return !0;
          return !1
        }([bh, hh]) && Mh()
    }

    function bb(hh) {
      if ("none" === Ph || null === hh) return;
      hh(Dh, "all" === Ph ? 0 : jh, new Uint8Array(0)) && (Ph = "none")
    }
    const Bb = new Map,
      xb = new Map;

    function Vb() {
      xb.clear();
      for (const [hh, {
          image: bh
        }] of Bb) null !== bh && xb.set(hh, bh);
      Bb.clear(), Mh(!1)
    }

    function kb(hh, bh, Bh) {
      var xh;
      const Vh = Bh ? `${hh}#${Bh.join(",")}` : hh,
        kh = Bb.get(Vh);
      if (kh) return kh.image;
      const Oh = {
        image: null !== (xh = xb.get(Vh)) && void 0 !== xh ? xh : null
      };
      return Bb.set(Vh, Oh), bh().then((async hh => {
        if (null === hh) return null;
        const bh = new Image;
        bh.crossOrigin = "anonymous", bh.src = hh, await bh.decode();
        const xh = await createImageBitmap(bh);
        if (!Bh) return xh;
        try {
          return function(hh, bh) {
            let [Bh, xh, Vh] = bh;
            const kh = (0, Rh.f)(hh.width, hh.height),
              {
                canvas: Oh
              } = kh;
            return kh.drawImage(hh, 0, 0), kh.globalCompositeOperation = "multiply", kh.fillStyle = `rgb(${Bh}, ${xh}, ${Vh})`, kh.fillRect(0, 0, Oh.width, Oh.height), kh.globalCompositeOperation = "destination-in", kh.drawImage(hh, 0, 0), Oh
          }(xh, Bh)
        } finally {
          xh.close()
        }
      })).then((hh => {
        Bb.get(Vh) === Oh && xb.delete(Vh), hh !== Oh.image && (Oh.image = hh, Mh(!1))
      }), (bh => {
        console.warn(`[bloxd-wasm-client] text icon ${hh} did not load`, bh), Bb.get(Vh) === Oh && (Bb.delete(Vh), xb.delete(Vh), null !== Oh.image && Mh(!1))
      })), Oh.image
    }(0, Th.e)(Vb);
    const Ob = new Set(xh.e),
      vb = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Zb() {
      (0, ph.g)().catch((() => {}))
    }

    function Rb(hh) {
      return Ob.has(hh) ? kb(`icon:${hh}`, (async () => {
        var bh, Bh;
        return null !== (bh = null === (Bh = (0, Th.j)()) || void 0 === Bh ? void 0 : Bh.textureUrl(hh)) && void 0 !== bh ? bh : (await (0, ph.d)()).ingameIconUrl(hh)
      })) : null
    }
    let nb = "unasked";
    const ob = {
      get canSeeRealPlayerNames() {
        return nh.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return nh.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Gh
      },
      shownPlayerName: hh => (0, oh.f)(hh, eh.hiddenNames),
      translate: (hh, bh) => {
        const Bh = "object" === typeof bh && null !== bh ? bh : void 0;
        return eh.translate(hh, (0, oh.i)(Bh, eh.hiddenNames))
      },
      keyBindingText: hh => eh.keyBindingText(hh),
      socialBadge: hh => eh.socialBadge(hh, eh.hiddenNames),
      iconImage: function(hh) {
        if (Ob.has(hh)) return Rb(hh);
        if ("unasked" === nb && (nb = "loading", (0, vh.e)().then((() => {
            nb = "in", Mh(!1)
          }), (hh => {
            nb = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", hh)
          }))), "in" !== nb) return null;
        const bh = (0, Oh.b)(hh),
          Bh = void 0 === bh ? void 0 : (0, kh.itemTypeNameOf)(bh);
        if ("Gun" === Bh) return null;
        const xh = (0, vh.b)(hh),
          Zh = void 0 !== Bh && vb.has(Bh);
        if (Zh && void 0 === xh) return null;
        const Rh = void 0 !== bh && "GrayscaleArmour" === (0, kh.itemTypeOf)(bh) || Object.hasOwn(Vh.e, hh),
          nh = null !== xh && void 0 !== xh ? xh : hh;
        return kb(Zh ? `block:${nh}` : `item:${nh}`, (async () => {
          var hh, bh;
          const Bh = (0, Th.j)(),
            xh = await (0, ph.g)();
          return null !== (hh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.textureUrl(nh)) && void 0 !== bh ? bh : xh.itemSpriteUrl(nh)) && void 0 !== hh ? hh : Zh ? null : xh.notFoundUrl()
        }), Rh ? (0, Vh.g)(hh) : void 0)
      },
      effectImage: Rb,
      rankIcon: function(hh) {
        const bh = qh.get(hh);
        if (bh) return bh;
        const Bh = (0, Fh.l)(hh);
        return Bh ? (qh.set(hh, Bh), Bh) : ((0, Fh.f)() ? ch.has(hh) || (ch.add(hh), console.warn(`[bloxd-wasm-client] unknown rank icon "${hh}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : zh = !0, null)
      },
      isItemName: hh => void 0 !== (0, Oh.b)(hh),
      glyphsShown: hh => {
        Eh.loadFor(hh)
      },
      boardDrawn: (hh, bh) => {
        ! function(hh, bh, Bh) {
          for (const xh of ih) Bh.drawsWithout(xh, hh) && Yh.add(xh);
          !bh || Lh || Qh.has(hh) || (Qh.add(hh), Qh.size > 64 && (Qh.clear(), Lh = !0))
        }(hh, bh, Eh)
      }
    }
  },
  42176: (hh, bh, Bh) => {
    function xh() {
      return Bh(42179)
    }

    function Vh() {
      return Bh(42181)
    }

    function kh(hh) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(hh)
    }
    Bh.d(bh, {
      c: () => kh,
      d: () => xh,
      f: () => Vh
    })
  },
  42065: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42067: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => rb,
      f: () => gb,
      h: () => qb
    });
    var xh = Bh(42156),
      Vh = Bh(8276),
      kh = Bh(2275),
      Oh = Bh(42076);
    const vh = 32;

    function Zh(hh) {
      return Array.from(hh).length
    }

    function Rh(hh) {
      const bh = [""];
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xh = "";
      const Vh = () => {
        bh.push(""), Bh = 0, xh = ""
      };
      for (const kh of hh.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(kh)) Vh();
        else if (/^\s+$/.test(kh)) xh += kh;
      else if (kh.length > 0) {
        const hh = Array.from(kh);
        Bh > 0 && Bh + xh.length + hh.length > vh && Vh(), bh[bh.length - 1] += xh, Bh += xh.length, xh = "";
        for (const xh of hh) Bh >= vh && Vh(), bh[bh.length - 1] += xh, Bh++
      }
      return bh[bh.length - 1] += xh, bh
    }
    var nh = Bh(391),
      oh = Bh(429),
      Wh = Bh(2844),
      Th = Bh(2836),
      Hh = Bh(42082);
    const th = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      fh = 41;

    function Xh(hh) {
      return (0, Wh.k)(hh.size, hh.face)
    }

    function Kh(hh) {
      return "object" === typeof hh && null !== hh
    }

    function mh(hh, bh) {
      const Bh = "number" === typeof hh ? hh : "string" === typeof hh ? Number(hh.replace("px", "")) : NaN;
      return Number.isFinite(Bh) && Bh > 0 ? Bh : bh
    }

    function wh(hh) {
      return Kh(hh) ? hh : void 0
    }

    function lh(hh) {
      const bh = "number" === typeof hh ? nh.s[hh] : hh;
      return "string" === typeof bh && Object.hasOwn(nh.f, bh) ? nh.f[bh] : void 0
    }

    function Ch(hh, bh) {
      return "string" === typeof hh ? hh : Kh(hh) ? "string" === typeof hh.translationKey ? bh.translate(hh.translationKey, hh.params).map((hh => "string" === typeof hh ? hh : hh.icon)).join("") : "string" === typeof hh.entityName ? bh.shownPlayerName(hh.entityName) : "" : void 0 === hh || null === hh ? "" : String(hh)
    }

    function ih(hh, bh, Bh, xh) {
      if (!Array.isArray(hh)) return [];
      const Vh = [];
      for (const nh of hh) {
        var kh, Oh, vh, Zh, Rh;
        if (Kh(nh) && "chatTag" in nh) {
          Vh.push({
            kind: "rank",
            rank: nh
          });
          continue
        }
        if (Kh(nh) && "icon" in nh && !("mainRGB" in nh)) {
          const hh = wh(nh.style);
          Vh.push({
            kind: "icon",
            icon: String(nh.icon),
            size: mh(null === hh || void 0 === hh ? void 0 : hh.fontSize, th.DEFAULT_FONT_SIZE),
            colour: (0, oh.Dc)(hh),
            opacity: (0, Wh.g)(null === hh || void 0 === hh ? void 0 : hh.opacity)
          });
          continue
        }
        if (Kh(nh) && (0, oh.cc)(nh)) {
          const hh = nh;
          Vh.push({
            kind: "bar",
            bar: hh,
            ...(0, Wh.p)(hh, bh)
          });
          continue
        }
        let hh, Th;
        Kh(nh) && (0, oh._b)(nh) ? (hh = Bh.keyBindingText(String(nh.action)), Th = wh(nh.style)) : Kh(nh) && "str" in nh ? (hh = nh.str, Th = wh(nh.style)) : (hh = nh, Th = Kh(nh) && "entityName" in nh ? {
          color: (0, oh.Dc)(wh(nh.style))
        } : void 0);
        const Hh = mh(null === (kh = Th) || void 0 === kh ? void 0 : kh.fontSize, bh),
          fh = null !== (Oh = (0, oh.Dc)(Th)) && void 0 !== Oh ? Oh : xh,
          Xh = {
            fontWeight: null === (vh = Th) || void 0 === vh ? void 0 : vh.fontWeight,
            fontStyle: null === (Zh = Th) || void 0 === Zh ? void 0 : Zh.fontStyle
          },
          lh = (0, Wh.g)(null === (Rh = Th) || void 0 === Rh ? void 0 : Rh.opacity);
        if (Kh(hh) && "string" === typeof hh.translationKey) {
          const bh = Bh.translate(hh.translationKey, hh.params);
          if (bh.some((hh => "string" !== typeof hh))) {
            for (const hh of bh) Vh.push("string" === typeof hh ? {
              kind: "text",
              text: hh,
              size: Hh,
              colour: fh,
              face: Xh,
              opacity: lh
            } : {
              kind: "icon",
              icon: hh.icon,
              size: Hh,
              opacity: lh
            });
            continue
          }
        }
        Vh.push({
          kind: "text",
          text: Ch(hh, Bh),
          size: Hh,
          colour: fh,
          face: Xh,
          opacity: lh
        })
      }
      return Vh
    }

    function Yh(hh) {
      return void 0 !== hh && "rank" !== hh.kind
    }

    function Qh(hh, bh) {
      const Bh = Yh(hh),
        xh = Yh(bh);
      return void 0 === hh && !xh || !Bh && void 0 === bh ? 0 : Bh !== xh ? .5 * th.HORIZONTAL_PADDING : 0
    }

    function Lh(hh) {
      return "bar" === hh.kind ? hh.height : "rank" === hh.kind ? th.DEFAULT_FONT_SIZE : hh.size
    }

    function ph(hh, bh, Bh) {
      return "icon" === hh.kind ? hh.size : "bar" === hh.kind ? hh.width : "rank" === hh.kind ? hh.rank.icon === nh.j ? Th.b + th.HORIZONTAL_PADDING : function(hh, bh) {
        const Bh = bh.rankIcon(hh.rank.icon);
        return Bh ? fh * (Bh.width / Bh.height) : fh
      }(hh, Bh) + th.HORIZONTAL_PADDING : (Bh.glyphsShown(hh.text), bh.font = Xh(hh), bh.measureText(hh.text).width)
    }

    function dh(hh, bh, Bh) {
      if (0 === hh.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let xh = 0;
      for (const Oh of hh) xh = Math.max(xh, Lh(Oh));
      const Vh = [];
      let kh = Qh(void 0, hh[0]);
      for (let Oh = 0; Oh < hh.length; Oh++) {
        const xh = kh;
        kh += ph(hh[Oh], bh, Bh), kh += Qh(hh[Oh], hh[Oh + 1]), Vh.push({
          x: xh,
          width: kh - xh
        })
      }
      return {
        width: kh,
        height: xh + th.VERTICAL_PADDING,
        sizes: Vh
      }
    }

    function Ih(hh, bh, Bh, xh, Vh, kh, Oh) {
      bh += Qh(void 0, hh[0]);
      for (let vh = 0; vh < hh.length; vh++) {
        const Zh = Jh(hh[vh], bh, Bh, xh, Vh, kh, Oh);
        bh += 0 === Zh ? 0 : Zh + Qh(hh[vh], hh[vh + 1])
      }
    }

    function Jh(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
      var Zh;
      if ("icon" === hh.kind) {
        var Rh;
        const xh = Bh + th.VERTICAL_PADDING / 2,
          vh = null !== (Rh = hh.opacity) && void 0 !== Rh ? Rh : 1,
          Zh = (0, Hh.d)(hh.icon);
        var oh;
        if (Zh) return gh(Zh, bh, xh, hh.size, null !== (oh = hh.colour) && void 0 !== oh ? oh : "white", vh, Vh), hh.size;
        if ((0, Hh.j)(hh.icon, kh.isItemName)) {
          const Bh = kh.rankIcon(hh.icon);
          var Kh;
          if (Bh) gh(Bh, bh, xh, hh.size, null !== (Kh = hh.colour) && void 0 !== Kh ? Kh : "white", vh, Vh);
          return hh.size
        }
        const nh = kh.iconImage(hh.icon);
        return nh && Oh.push({
          image: nh,
          x: bh,
          y: xh,
          size: hh.size,
          opacity: vh
        }), hh.size
      }
      if ("bar" === hh.kind) return (0, Wh.l)(Vh, hh.bar, {
        x: bh,
        y: Bh + (xh - hh.height) / 2,
        width: hh.width,
        height: hh.height
      }), hh.width;
      if ("rank" === hh.kind) {
        const Oh = null !== vh && void 0 !== vh ? vh : ph(hh, Vh, kh);
        return function(hh, bh, Bh, xh, Vh, kh, Oh) {
          var vh, Zh;
          const {
            rank: Rh
          } = hh;
          if (Rh.icon === nh.j) return void(0, Th.f)(kh, bh, Bh, xh, Vh, ((hh, bh, Bh, xh, Vh, Oh) => {
            Fh(kh, hh, bh, Bh, xh, Vh, Oh)
          }));
          kh.fillStyle = Rh.mainRGB, kh.fillRect(bh, Bh, xh, Vh);
          const oh = Oh.rankIcon(Rh.icon);
          if (!oh) return;
          const Wh = fh / oh.height,
            Hh = bh + (xh - oh.width * Wh) / 2,
            th = Bh + (Vh - fh) / 2;
          Fh(kh, new Path2D(oh.path), Hh, th, Wh, (null === (vh = Rh.nameTag) || void 0 === vh ? void 0 : vh.iconRGB) || "white", (null === (Zh = Rh.nameTag) || void 0 === Zh ? void 0 : Zh.iconShadowRGB) || "black")
        }(hh, bh, Bh, Oh, xh, Vh, kh), Oh
      }
      if (0 === hh.text.length) return 0;
      const mh = Xh(hh);
      Vh.font = mh;
      const wh = null !== vh && void 0 !== vh ? vh : Vh.measureText(hh.text).width;
      return (0, Wh.u)(Vh, null !== (Zh = hh.opacity) && void 0 !== Zh ? Zh : 1, (() => {
        var kh;
        ! function(hh, bh, Bh, xh, Vh, kh) {
          const Oh = th.TEXT_SHADOW_WIDTH;
          kh.font = xh, kh.fillStyle = "black";
          for (const vh of [-1, 1])
            for (const xh of [-1, 1]) kh.fillText(hh, bh + Oh * vh, Bh + Oh * xh);
          kh.fillStyle = Vh, kh.fillText(hh, bh, Bh)
        }(hh.text, bh, Sh(Bh, xh), mh, null !== (kh = hh.colour) && void 0 !== kh ? kh : "white", Vh)
      })), wh
    }

    function Sh(hh, bh) {
      return hh + bh - th.VERTICAL_PADDING + 5
    }

    function ah(hh, bh, Bh, xh) {
      const Vh = Sh(bh, Bh);
      let kh = bh + Bh;
      for (const Oh of hh) "text" === Oh.kind && Oh.text.length > 0 && (xh.font = Xh(Oh), kh = Math.max(kh, Vh + Math.ceil(xh.measureText(Oh.text).actualBoundingBoxDescent) + th.TEXT_SHADOW_WIDTH + 1));
      return kh
    }

    function Nh(hh, bh) {
      for (const {
          image: Bh,
          x: xh,
          y: Vh,
          size: kh,
          opacity: Oh
        }
        of hh) bh.imageSmoothingEnabled = !1, (0, Wh.u)(bh, Oh, (() => {
        bh.drawImage(Bh, xh, Vh, kh, kh)
      }))
    }

    function gh(hh, bh, Bh, xh, Vh, kh, Oh) {
      const vh = xh / Math.max(hh.width, hh.height);
      (0, Wh.u)(Oh, kh, (() => {
        Fh(Oh, new Path2D(hh.path), bh + (xh - hh.width * vh) / 2, Bh + (xh - hh.height * vh) / 2, vh, Vh, "black")
      }))
    }

    function Fh(hh, bh, Bh, xh, Vh, kh, Oh) {
      const vh = th.TEXT_SHADOW_WIDTH;
      for (const Zh of [-1, 1])
        for (const kh of [-1, 1]) sh(hh, bh, Bh + vh * Zh, xh + vh * kh, Vh, Oh);
      sh(hh, bh, Bh, xh, Vh, kh)
    }

    function sh(hh, bh, Bh, xh, Vh, kh) {
      hh.save(), hh.translate(Bh, xh), hh.scale(Vh, Vh), hh.fillStyle = kh, hh.fill(bh), hh.restore()
    }

    function qh(hh, bh, Bh) {
      const xh = "object" === typeof hh && null !== hh ? hh : {},
        Vh = function(hh, bh, Bh) {
          if (!Array.isArray(hh) || 0 === hh.length) return [];
          const xh = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const kh of ih(hh, th.DEFAULT_FONT_SIZE, Bh)) {
            if ("text" !== kh.kind) {
              xh[xh.length - 1].items.push({
                content: kh,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === kh.text.length) continue;
            const hh = xh[xh.length - 1].items.reduce(((hh, bh) => hh + ("text" === bh.content.kind ? Zh(bh.content.text) : bh.chars)), 0);
            Rh(kh.text, hh).forEach(((hh, bh) => {
              bh > 0 && xh.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), hh.length > 0 && xh[xh.length - 1].items.push({
                content: {
                  ...kh,
                  text: hh
                },
                chars: hh.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Vh = th.VERTICAL_PADDING / 2;
          for (const kh of xh) {
            if (0 === kh.items.length) continue;
            const {
              width: hh,
              height: xh,
              sizes: Oh
            } = dh(kh.items.map((hh => hh.content)), bh, Bh);
            kh.items.forEach(((hh, bh) => {
              hh.size = Oh[bh]
            })), kh.width = hh, kh.height = xh, kh.y = Vh, Vh += xh + th.LINE_SPACING
          }
          return xh
        }(xh.content, bh, Bh);
      let kh = 0,
        Oh = th.VERTICAL_PADDING,
        vh = 0;
      for (const Zh of Vh) {
        kh = Math.max(kh, Zh.width + 2 * th.HORIZONTAL_PADDING), Oh += Zh.height + th.LINE_SPACING;
        for (const hh of Zh.items) vh += hh.chars
      }
      const nh = "string" === typeof xh.backgroundColor ? xh.backgroundColor : "#22283b";
      return {
        width: kh,
        height: Oh,
        chars: vh,
        draw: (hh, bh) => {
          const xh = [];
          if (hh.fillStyle = nh, hh.fillRect(0, 0, kh, Oh), null === bh)
            for (const kh of Vh) kh.items.length > 0 && Ih(kh.items.map((hh => hh.content)), 0, kh.y, kh.height, hh, Bh, xh);
          else {
            let kh = 0;
            for (const Oh of Vh)
              for (const Vh of Oh.items) {
                if (kh >= bh) break;
                Jh("text" === Vh.content.kind ? {
                  ...Vh.content,
                  text: Vh.content.text.substring(0, bh - kh)
                } : Vh.content, Vh.size.x, Oh.y, Oh.height, hh, Bh, xh, Vh.size.width), kh += Vh.chars
              }
          }
          Nh(xh, hh)
        }
      }
    }
    const zh = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function ch(hh, bh) {
      const Bh = null === hh || void 0 === hh ? void 0 : hh.foregroundColour;
      if ("string" === typeof Bh) return Bh;
      const xh = [...Array.isArray(Bh) && Bh.length > 0 ? Bh : zh].sort(((hh, bh) => hh.healthFraction - bh.healthFraction)),
        Vh = xh.find((hh => bh <= hh.healthFraction));
      return (null !== Vh && void 0 !== Vh ? Vh : xh[xh.length - 1]).colour
    }

    function Dh(hh, bh) {
      const Bh = ["#000000", "#ffffff"].map((Bh => (bh.fillStyle = Bh, bh.fillStyle = hh, bh.fillStyle)));
      return Bh[0] === Bh[1] && /^#[0-9a-f]{6}$/.test(Bh[0]) ? parseInt(`${Bh[0].slice(1)}ff`, 16) : null
    }

    function jh(hh) {
      return "number" === typeof hh ? Math.max(0, Math.min(1, hh)) : null
    }
    const eh = '],"health":';
    var Gh = Bh(8430),
      yh = Bh(1535),
      Ph = Bh(2852);
    const rh = "#22283b",
      Uh = "#1a1e2d",
      Ah = 10,
      Mh = 3,
      Eh = 3;
    var uh = Bh(2721),
      hb = Bh(42092);
    const bb = 64,
      Bb = 69;

    function xb(hh) {
      return "object" !== typeof hh || null === hh || Array.isArray(hh) ? void 0 : hh
    }
    const Vb = new Set(Gh.e);

    function kb(hh, bh) {
      return "string" === typeof hh ? mh(hh, bh) : bh
    }

    function Ob(hh) {
      return kb(hh.width, Mh)
    }

    function vb(hh, bh) {
      var Bh;
      const xh = null !== (Bh = hh.applyTo) && void 0 !== Bh ? Bh : "both";
      return "both" === xh || xh === bh
    }

    function Zb(hh) {
      const bh = Ob(hh);
      return "glow" === hh.style ? bh * Eh : Math.ceil(bh / 2) + 1
    }

    function Rb(hh, bh, Bh) {
      var xh, Vh;
      const kh = null !== (xh = xb(hh.info)) && void 0 !== xh ? xh : {},
        Oh = "string" === typeof hh.name ? hh.name : "",
        vh = kh.subtitle;
      if (Array.isArray(kh.content) && 0 === kh.content.length && !(Array.isArray(vh) && vh.length > 0)) return null;
      const Zh = "number" === typeof hh.hideNameSeed ? hh.hideNameSeed : null,
        Rh = "" === Oh || !0 === hh.mesh ? Oh : (0, yh.c)(Oh, !Bh.canSeeRealPlayerNames, Zh);
      if (!Rh && !kh.content) return null;
      const oh = "string" === typeof hh.colour ? hh.colour : "default",
        Th = Object.hasOwn(nh.r, oh) ? nh.r[oh] : void 0,
        Hh = kh.content ? ih(kh.content, th.DEFAULT_FONT_SIZE, Bh, Th) : [{
          kind: "text",
          text: Rh,
          size: th.DEFAULT_FONT_SIZE,
          colour: Th
        }],
        fh = [],
        Xh = "boolean" === typeof hh.player ? hh.player : Array.isArray(hh.ranks),
        Kh = Xh ? (0, hb.g)(kh.backgroundColor) : null;
      Kh && fh.push({
        kind: "rank",
        rank: Kh
      });
      for (const nh of Array.isArray(hh.ranks) ? hh.ranks : []) {
        const hh = lh(nh);
        null !== hh && void 0 !== hh && hh.nameTag && hh.visible && fh.push({
          kind: "rank",
          rank: hh
        })
      }
      fh.push(...Hh);
      const mh = Xh && "" !== Oh ? Bh.socialBadge(Oh) : null;
      null !== mh && fh.push({
        kind: "rank",
        rank: uh.j[mh]
      }), "number" === typeof hh.cv && fh.push({
        kind: "text",
        text: ` ${hh.cv}m`,
        size: th.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const wh = vh ? ih(vh, th.DEFAULT_SUBTITLE_FONT_SIZE, Bh) : null,
        Ch = xb(kh.healthbar),
        Yh = xb(kh.border),
        Qh = Array.isArray(hh.effects) ? hh.effects.filter((hh => "string" === typeof hh && Vb.has(hh))) : [],
        Lh = dh(fh, bh, Bh),
        ph = dh(null !== wh && void 0 !== wh ? wh : [], bh, Bh),
        Jh = {
          width: th.EFFECT_ICON_SIZE * Qh.length,
          height: Qh.length > 0 ? th.EFFECT_ICON_SIZE : 0
        },
        Sh = Yh && vb(Yh, "nametag") ? Zb(Yh) : 0,
        gh = kb(null === Ch || void 0 === Ch ? void 0 : Ch.height, Ah),
        Fh = Yh && vb(Yh, "healthbar") ? Zb(Yh) : 0,
        sh = "never" === (null !== (Vh = null === Ch || void 0 === Ch ? void 0 : Ch.display) && void 0 !== Vh ? Vh : "onDamage") ? 0 : gh + Fh,
        qh = Math.max(Jh.height, Sh),
        zh = Math.max(th.VERTICAL_PADDING, sh, Sh);
      let jh = Math.max(Lh.width, ph.width, Jh.width);
      if (Yh) {
        const hh = Zb(Yh) + th.HORIZONTAL_PADDING / 2;
        jh = Math.max(jh, Math.max(Lh.width, ph.width) + th.HORIZONTAL_PADDING + 2 * hh)
      }
      const eh = Lh.height + ph.height + qh + zh,
        Gh = Lh.width + th.HORIZONTAL_PADDING,
        Mh = ph.width + th.HORIZONTAL_PADDING,
        Rb = Math.max(Gh, Mh),
        nb = (jh - Rb) / 2,
        ob = Math.max(Jh.height, Sh),
        Wb = {
          y: eh - gh - Fh,
          height: gh
        },
        Tb = hh => ({
          filled: Math.round(Rb * hh),
          fill: ch(Ch, hh),
          back: null === Ch || void 0 === Ch ? void 0 : Ch.backgroundColour
        });
      let Hb = !1;
      const tb = hh => (Hb &&= null !== hh, hh),
        fb = {
          ...Bh,
          iconImage: hh => tb(Bh.iconImage(hh)),
          effectImage: hh => tb(Bh.effectImage(hh))
        };
      let Xb = null;
      return {
        width: jh,
        height: eh,
        draw: (hh, bh) => {
          Hb = !0;
          const Bh = [],
            xh = {
              x: nb,
              y: ob,
              width: Rb,
              height: Lh.height
            };
          if ((0, Wh.o)(hh, kh.backgroundColor, xh, rh), Ih(fh, (jh - Gh) / 2 + th.HORIZONTAL_PADDING / 2, ob, Lh.height, hh, fb, Bh), wh) {
            const bh = ob + Lh.height,
              xh = {
                x: nb,
                y: bh,
                width: Rb,
                height: ph.height
              };
            (0, Wh.o)(hh, kh.subtitleBackgroundColor, xh, Uh), Ih(wh, (jh - Mh) / 2 + th.HORIZONTAL_PADDING / 2, bh, ph.height, hh, fb, Bh)
          }
          let Vh = null;
          if (null !== bh) {
            const {
              filled: Bh,
              fill: xh,
              back: kh
            } = Tb(bh);
            kh && (hh.fillStyle = kh, hh.fillRect(nb, Wb.y, Rb, Wb.height)), hh.fillStyle = xh, hh.fillRect(nb, Wb.y, Bh, Wb.height), Vh = {
              x: nb,
              y: Wb.y,
              width: Rb,
              height: Wb.height
            }
          }
          if (Yh) {
            const bh = [];
            vb(Yh, "nametag") && bh.push({
              x: nb,
              y: ob,
              width: Rb,
              height: Lh.height + (wh ? ph.height : 0)
            }), Vh && vb(Yh, "healthbar") && bh.push(Vh), bh.length > 0 && function(hh, bh, Bh) {
              const xh = Ob(bh),
                Vh = xh / 2,
                kh = hh => hh.width > 0 && hh.height > 0,
                Oh = Bh.map((hh => ({
                  x: hh.x + Vh,
                  y: hh.y + Vh,
                  width: hh.width - xh,
                  height: hh.height - xh
                }))).filter(kh);
              if (0 === Oh.length) return;
              const vh = bh => {
                const Bh = bh.filter(kh);
                if (0 !== Bh.length) {
                  hh.beginPath();
                  for (const bh of Bh) hh.rect(bh.x, bh.y, bh.width, bh.height);
                  hh.stroke()
                }
              };
              if (hh.save(), (0, Wh.r)(hh, "strokeStyle", (0, Wh.h)(hh, bh.colour, (0, Wh.e)(Oh), "black"), "black"), hh.lineWidth = xh, hh.lineJoin = "round", "glow" === bh.style) {
                var Zh;
                (0, Wh.r)(hh, "shadowColor", null !== (Zh = (0, Ph.e)(bh.colour)) && void 0 !== Zh ? Zh : "black", "black"), hh.shadowBlur = xh * Eh, vh(Oh), vh(Oh)
              } else if ("double" === bh.style) {
                vh(Oh);
                const hh = xh + 2;
                vh(Oh.map((bh => ({
                  x: bh.x + hh,
                  y: bh.y + hh,
                  width: bh.width - 2 * hh,
                  height: bh.height - 2 * hh
                }))))
              } else vh(Oh);
              hh.restore()
            }(hh, Yh, bh)
          }
          Nh(Bh, hh);
          for (let kh = 0; kh < Qh.length; kh++) {
            const bh = fb.effectImage(Qh[kh]);
            bh && (hh.imageSmoothingEnabled = !1, hh.drawImage(bh, 5 + Bb * kh, 5, bb, bb))
          }
        },
        bar: (hh, bh) => {
          const {
            y: Bh
          } = Wb, xh = Math.round(nb);
          if (!Hb || Yh || "never" === (null === Ch || void 0 === Ch ? void 0 : Ch.display) || Math.abs(xh - nb) > 1e-6 || !Number.isInteger(Bh) || !Number.isInteger(eh)) return null;
          if (gh <= 0 || xh > 0 || xh + Rb < Math.ceil(jh)) return null;
          if (Xb ??= Math.max(ah(fh, ob, Lh.height, bh), ah(null !== wh && void 0 !== wh ? wh : [], ob + Lh.height, ph.height, bh)), !(Xb <= Bh)) return null;
          const Vh = {
            top: Bh,
            rows: gh
          };
          if (null === hh) return {
            ...Vh,
            split: 0,
            fill: 0,
            back: 0
          };
          const kh = Tb(hh),
            Oh = Dh(kh.fill, bh),
            vh = kh.back ? Dh(kh.back, bh) : 0;
          return null === Oh || null === vh ? null : {
            ...Vh,
            split: Math.max(0, xh + kh.filled),
            fill: Oh,
            back: vh
          }
        }
      }
    }
    var nb = Bh(734);

    function ob(hh) {
      const bh = /(\d*\.?\d+)px/.exec(hh);
      return bh ? Number(bh[1]) : null
    }

    function Wb(hh) {
      return hh.split(/[\s,]+/).pop()
    }
    let Tb = !1;
    const Hb = {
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
        drawText: function(hh, bh, Bh, xh, Vh, kh) {
          if (Vh <= 0 || kh <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: Oh,
            scale: vh
          } = this.setFont(hh);
          if (1 !== vh) {
            hh.save();
            try {
              return hh.scale(vh, vh), {
                height: this.drawLines(hh, bh, Bh / vh, xh / vh, Vh / vh, kh / vh, Oh).height * vh
              }
            } finally {
              hh.restore()
            }
          }
          return this.drawLines(hh, bh, Bh, xh, Vh, kh, Oh)
        },
        setFont: function(hh) {
          const {
            fontStyle: bh,
            fontVariant: xh,
            fontWeight: Vh,
            fontSize: kh,
            font: Oh
          } = this, vh = [bh, xh, Vh, `${kh}px`, Oh].filter(Boolean).join(" "), Zh = [
            [Vh, `${kh}px`, Wb(Oh)].filter(Boolean).join(" "), `${kh}px sans-serif`
          ], Rh = hh.font, nh = function(hh, bh, Bh) {
            for (const xh of bh) {
              hh.font = xh;
              const bh = ob(hh.font),
                Vh = Wb(xh);
              if (null !== bh && Math.abs(bh - Bh) <= .5 && hh.font.toLowerCase().includes(Vh.toLowerCase())) return xh
            }
            return null
          }(hh, [vh, ...Zh], kh);
          nh !== vh && function(hh, bh, xh) {
            Tb || (Tb = !0, Promise.resolve().then((() => Bh(1600))).then((Bh => {
              let {
                hC: Vh
              } = Bh;
              Vh(new Error("A canvas didn't take canvasTxt's font"), {
                font: hh,
                ZW: bh,
                drawnWith: null !== xh && void 0 !== xh ? xh : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(vh, Rh, nh);
          const oh = ob(hh.font);
          return null === nh && null !== oh && oh > 0 ? {
            contextPx: oh,
            scale: kh / oh
          } : {
            contextPx: kh,
            scale: 1
          }
        },
        shrinkToFit: function(hh, bh, Bh, xh) {
          const {
            scale: Vh
          } = this.setFont(hh), kh = bh => bh.split("\n").reduce(((bh, Bh) => Math.max(bh, hh.measureText(Bh).width * Vh)), 0);
          if (kh((0, nb.E)(bh)) <= Bh) return 1;
          const {
            text: Oh,
            rows: vh,
            rowHeight: Zh
          } = this.wrapLines(hh, bh, Bh / Vh), Rh = Oh.split("\n"), nh = hh => (hh + 1) * Zh * Vh, oh = hh => "" !== hh.trim(), Wh = vh.findIndex(oh), Th = [...vh].reverse().findIndex(oh), Hh = nh(vh.length - 2 * Wh) > xh + .8 * this.fontSize, th = nh(vh.length - 2 * Th - 2) > xh - .2 * this.fontSize;
          if (vh.length === Rh.length || !Hh && !th) return 1;
          const fh = Rh.map((hh => hh.trim()));
          return 1 === new Set(fh.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * Bh / kh(Oh), xh / nh(Rh.length)))
        },
        drawLines: function(hh, bh, Bh, xh, Vh, kh, Oh) {
          const vh = Bh + Vh,
            Zh = xh + kh;
          let Rh, nh = xh + kh / 2 + Oh / 2;
          "right" === this.align ? (Rh = vh, hh.textAlign = "right") : "left" === this.align ? (Rh = Bh, hh.textAlign = "left") : (Rh = Bh + Vh / 2, hh.textAlign = "center");
          const {
            rows: oh,
            rowHeight: Wh
          } = this.wrapLines(hh, bh, Vh), Th = Wh * (oh.length - 1), Hh = Th / 2;
          let th = xh;
          "top" === this.vAlign ? nh = xh + Oh : "bottom" === this.vAlign ? (nh = Zh - Th, th = Zh) : (th = xh + kh / 2, nh -= Hh), oh.forEach((bh => {
            bh = bh.trim(), hh.fillText(bh, Rh, nh), nh += Wh
          })), this.debug && (hh.lineWidth = 3, hh.strokeStyle = "#00909e", hh.strokeRect(Bh, xh, Vh, kh), hh.lineWidth = 2, hh.strokeStyle = "#f6d743", hh.beginPath(), hh.moveTo(Rh, xh), hh.lineTo(Rh, Zh), hh.stroke(), hh.strokeStyle = "#ff6363", hh.beginPath(), hh.moveTo(Bh, th), hh.lineTo(vh, th), hh.stroke());
          return {
            height: Th + Wh
          }
        },
        wrapLines: function(hh, bh, Bh) {
          for (const Oh of bh) {
            hh.measureText(Oh).width >= Bh && (bh = bh.replace(Oh, ""))
          }
          bh = (0, nb.E)(bh);
          const xh = [],
            Vh = bh.split("\n"),
            kh = this.justify ? hh.measureText("\u200a").width : 0;
          return Vh.forEach((bh => {
            let Vh = hh.measureText(bh).width;
            if (Vh <= Bh) xh.push(bh);
            else {
              let Oh = bh;
              const vh = Bh;
              let Zh, Rh, nh;
              for (Vh = hh.measureText(Oh).width; Vh > vh;) {
                for (Zh = 0, Rh = 0, nh = ""; Rh < vh;) Zh++, nh = Oh.substr(0, Zh), Rh = hh.measureText(nh).width;
                Zh--, nh = nh.substr(0, Zh);
                const bh = Zh;
                if (" " !== Oh.substr(Zh, 1)) {
                  for (;
                    " " !== Oh.substr(Zh, 1) && 0 !== Zh;) Zh--;
                  0 === Zh && (Zh = bh), nh = Oh.substr(0, Zh)
                }
                nh = this.justify ? this.justifyLine(hh, nh, kh, "\u200a", Bh) : nh, Oh = Oh.substr(Zh), Vh = hh.measureText(Oh).width, xh.push(nh)
              }
              Vh > 0 && xh.push(Oh)
            }
          })), {
            text: bh,
            rows: xh,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(hh, bh)
          }
        },
        getTextHeight: function(hh, bh) {
          const Bh = hh.textBaseline;
          hh.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: xh
          } = hh.measureText(bh);
          return hh.textBaseline = Bh, xh
        },
        justifyLine: function(hh, bh, Bh, xh, Vh) {
          const kh = bh.trim(),
            Oh = hh.measureText(kh).width,
            vh = kh.split(/\s+/).length - 1,
            Zh = Math.floor((Vh - Oh) / Bh);
          if (vh <= 0 || Zh <= 0) return kh;
          const Rh = Math.floor(Zh / vh);
          let nh = Zh - vh * Rh,
            oh = [];
          for (let Wh = 0; Wh < Rh; Wh++) oh.push(xh);
          oh = oh.join("");
          return kh.replace(/\s+/g, (hh => {
            const bh = nh > 0 ? oh + xh : oh;
            return nh--, hh + bh
          }))
        }
      },
      tb = 256,
      fb = 1024,
      Xb = {
        width: 1,
        height: 7 / 8
      };
    var Kb = Bh(8281);
    const mb = {
      leaderboard: ""
    };
    var wb = Bh(42162),
      lb = Bh(42065);
    const Cb = 2048,
      ib = 256,
      Yb = 10,
      Qb = 4,
      Lb = 65536,
      pb = new TextDecoder;
    let db = wb.r,
      Ib = -1;
    const Jb = new Map,
      Sb = new Map;
    let ab = 0;
    const Nb = new TextEncoder;

    function gb(hh, bh) {
      const Bh = Nb.encode(JSON.stringify(bh)),
        xh = new Uint8Array(Bh.length + 1);
      return xh[0] = hh, xh.set(Bh, 1), xh
    }
    const Fb = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        cv: null,
        hideNameSeed: null
      },
      sb = [gb(lb.c.Nametag, Fb), gb(lb.c.Nametag, {
        ...Fb,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), gb(lb.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...xh.d.map(((hh, bh) => gb(lb.c.Board, {
        shared: {
          text: "Ag",
          textSize: bh
        },
        w: 0,
        h: 0
      })))];

    function qb(hh) {
      wb.k.load().then((() => {
        if (hh()) return;
        const bh = "undefined" === typeof document ? (0, Oh.f)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        bh && function(hh) {
          const bh = sb.map((bh => rb(bh, hh)));
          Mb(sb[0], Ub())
        }(bh.canvas)
      }))
    }
    let zb = wb.w;

    function cb() {
      Jb.clear(), Sb.clear()
    }

    function Db(hh, bh) {
      const Bh = hh.get(bh);
      return void 0 !== Bh && (hh.delete(bh), hh.set(bh, Bh)), Bh
    }

    function jb(hh, bh, Bh) {
      hh.set(bh, Bh), hh.size > ib && hh.delete(hh.keys().next().value)
    }

    function eb(hh, bh) {
      const {
        rest: Bh,
        health: xh
      } = function(hh) {
        const bh = hh.lastIndexOf(eh) + eh.length,
          Bh = hh.indexOf(",", bh),
          xh = hh.slice(bh, Bh),
          Vh = "null" === xh ? null : Number(xh);
        return bh < eh.length || Bh < 0 || Number.isNaN(Vh) ? {
          rest: hh,
          health: jh(JSON.parse(hh).health)
        } : {
          rest: hh.slice(0, bh) + hh.slice(Bh),
          health: jh(Vh)
        }
      }(hh);
      let Vh = Db(Jb, Bh);
      return void 0 === Vh && (Vh = Rb(JSON.parse(hh), bh, db), jb(Jb, Bh, Vh)), {
        layout: Vh,
        health: xh
      }
    }

    function Gb(hh, bh, Bh) {
      if (hh === lb.c.Nametag) {
        const {
          layout: hh,
          health: xh
        } = eb(bh, Bh);
        return hh && {
          width: hh.width,
          height: hh.height,
          draw: bh => {
            hh.draw(bh, xh)
          }
        }
      }
      if (hh === lb.c.MultilineText) {
        var Vh;
        const hh = JSON.parse(bh),
          xh = JSON.stringify(null !== (Vh = hh.box) && void 0 !== Vh ? Vh : null),
          kh = "number" === typeof hh.shown ? hh.shown : null;
        let Oh = Db(Sb, xh);
        void 0 === Oh && (Oh = qh(hh.box, Bh, db), jb(Sb, xh, Oh));
        const vh = null === kh ? null : Math.min(Math.max(0, Math.floor(kh)), Oh.chars),
          Zh = Oh;
        return {
          width: Zh.width,
          height: Zh.height,
          draw: hh => {
            Zh.draw(hh, vh)
          }
        }
      }
      if (hh === lb.c.Board) return function(hh, bh) {
        var Bh;
        if (!bh.canSeePlayerWrittenText) return null;
        const {
          shared: Vh,
          w: kh = 0,
          h: Oh = 0
        } = hh, vh = !kh;
        let Zh;
        if (vh) {
          var Rh, nh;
          Zh = null !== (Rh = null === Vh || void 0 === Vh || null === (nh = Vh.text) || void 0 === nh ? void 0 : nh.toString()) && void 0 !== Rh ? Rh : ""
        } else {
          if ("string" !== typeof(null === Vh || void 0 === Vh ? void 0 : Vh.text)) return null;
          Zh = Vh.text
        }
        if ("" === Zh.trim()) return null;
        const oh = null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.textSize) && void 0 !== Bh ? Bh : 0,
          Wh = xh.d[oh].ingameFontSize;
        let Th = Xb,
          Hh = tb;
        vh || (Zh = (0, xh.o)(Zh, oh, kh, Oh), Th = (0, xh.t)(kh, Oh), Hh = Math.min(tb, fb / Math.max(Th.width, Th.height)));
        const th = Math.round(Hh * Th.width),
          fh = Math.round(Hh * Th.height),
          Xh = Hh / tb;
        return {
          width: th,
          height: fh,
          draw: hh => {
            Hb.fontSize = Wh * Xh, Hb.fontWeight = "bold", Hb.font = "'Jetbrains Mono', monospace";
            const bh = vh ? 1 : Hb.shrinkToFit(hh, Zh, th, fh),
              Bh = Xh * bh;
            Hb.fontSize = Wh * Bh, Hb.drawText(hh, Zh, 0, (-10 - 7 * oh) * Bh, th, fh)
          }
        }
      }(JSON.parse(bh), db);
      if (hh === lb.c.Leaderboard) return function(hh, bh, Bh) {
        var xh;
        const Vh = (0, Kb.f)(hh.opts, mb),
          kh = (0, Kb.c)(Vh, Bh),
          Oh = {
            top: (0, Kb.e)(Vh, (0, Kb.h)(hh.top)),
            around: null !== (xh = hh.around) && void 0 !== xh ? xh : null,
            showPlayerText: bh.canSeePlayerWrittenText,
            localPlayerDbId: bh.localPlayerDbId
          };
        return {
          width: kh.pixelWidth,
          height: kh.pixelHeight,
          draw: hh => {
            const {
              a: bh,
              d: Bh
            } = hh.getTransform();
            (0, Kb.b)(hh, Math.round(kh.pixelWidth * bh), Math.round(kh.pixelHeight * Bh), kh, Vh, Oh)
          }
        }
      }(JSON.parse(bh), db, Cb);
      throw new Error(`unknown text plane kind ${hh}`)
    }

    function yb(hh, bh) {
      ab < Yb && (ab++, console.warn(`[bloxd-wasm-client] ${hh}`, bh))
    }
    const Pb = 2 ** Math.floor(Math.log2(Cb));

    function rb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (hh.length < 2) return [0, 0];
        const Zh = (0, Oh.e)(bh);
        if (!Zh) return [0, 0];
        const Rh = zb();
        Rh !== Ib && (Ib = Rh, cb());
        const [nh] = hh, oh = pb.decode(hh.subarray(1));
        nh !== lb.c.Board && nh !== lb.c.Leaderboard || (db.boardDrawn(oh, nh === lb.c.Leaderboard), db.canSeePlayerWrittenText && db.glyphsShown(oh));
        const Wh = nh === lb.c.Leaderboard && (0, kh.m)("boards") ? performance.now() : null;
        let Th;
        Zh.save();
        try {
          Th = Gb(nh, oh, Zh)
        } finally {
          Zh.restore()
        }
        if (null === Th || !(Th.width > 0 && Th.height > 0)) return [0, 0];
        const Hh = Math.min(1, Cb / Th.width, Cb / Th.height),
          th = hh => xh ? function(hh) {
            const bh = 2 ** Math.ceil(Math.log2(hh));
            return Math.min(Pb, bh - hh > hh - bh / 2 ? bh / 2 : bh)
          }(hh) : Math.min(Cb, Math.ceil(hh * Hh)),
          [fh, Xh] = [th(Th.width), th(Th.height)];
        ! function(hh, bh, Bh, xh, Vh) {
          const kh = Math.max(hh.width, Bh),
            Oh = Math.max(hh.height, xh),
            vh = Vh || kh * Oh > Math.max(Qb * Bh * xh, Lb),
            [Zh, Rh] = vh ? [Bh, xh] : [kh, Oh];
          Zh === hh.width && Rh === hh.height ? bh.clearRect(0, 0, Zh, Rh) : (hh.width = Zh, hh.height = Rh)
        }(bh, Zh, fh, Xh, Bh), Zh.save();
        try {
          const [hh, bh] = xh ? [fh / Th.width, Xh / Th.height] : [Hh, Hh];
          1 === hh && 1 === bh || Zh.scale(hh, bh), Th.draw(Zh)
        } finally {
          Zh.restore()
        }
        if (null !== Wh) try {
          (0, Vh.p)(oh, fh, Xh, performance.now() - Wh)
        } catch (vh) {
          yb("could not count a leaderboard raster", vh)
        }
        return [fh, Xh]
      } catch (vh) {
        yb("could not raster a text plane", vh);
        try {
          bh.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function Ub() {
      return zb() >>> 0
    }
    let Ab = null;

    function Mb(hh, bh) {
      try {
        if (bh !== Ub() || bh !== Ib >>> 0) return null;
        if (Ab ??= (0, Oh.f)(1, 1), !Ab) return null;
        const {
          layout: Bh,
          health: xh
        } = eb(pb.decode(hh.subarray(1)), Ab);
        if (!Bh || Bh.width > Cb || Bh.height > Cb) return null;
        const Vh = Bh.bar(xh, Ab);
        return Vh && Uint32Array.of(Vh.top, Vh.rows, Vh.split, Vh.fill, Vh.back)
      } catch (Bh) {
        return yb("could not work out a health bar", Bh), null
      }
    }
    rb.barRows = Mb, rb.textStamp = Ub
  },
  10281: (hh, bh, Bh) => {
    function xh(hh) {
      let bh = kh[hh];
      const Bh = hh.split(" ");
      if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
        const hh = Bh.join(" "),
          xh = Vh[hh];
        xh && (bh = xh)
      }
      return bh
    }
    Bh.d(bh, {
      e: () => kh,
      g: () => xh
    });
    const Vh = {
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
      kh = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42156: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => mh,
      B: () => Xh,
      E: () => Kh,
      I: () => lh,
      d: () => Vh,
      h: () => Hh,
      k: () => Oh,
      l: () => th,
      n: () => wh,
      o: () => Wh,
      q: () => Ch,
      s: () => kh,
      t: () => nh,
      w: () => oh
    });
    var xh = Bh(2598);
    const Vh = [{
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

    function kh(hh) {
      return (0, xh.l)(hh.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Oh(hh, bh) {
      const {
        numLines: Bh,
        charsPerLine: xh
      } = Vh[bh];
      return Yh(hh, Bh, xh, !1)
    }
    const vh = 7 / 8,
      Zh = .25,
      Rh = 8;

    function nh(hh, bh) {
      return {
        width: Math.min(hh, Rh) - 2 * Zh,
        height: Math.min(bh, Rh) - 2 * Zh
      }
    }

    function oh(hh, bh, Bh) {
      const xh = nh(hh, bh),
        {
          numLines: kh,
          charsPerLine: Oh
        } = Vh[Bh];
      return {
        numLines: Math.max(1, Math.floor(kh / vh * xh.height)),
        charsPerLine: Math.max(1, Math.floor(Oh * xh.width))
      }
    }

    function Wh(hh, bh, Bh, xh) {
      const {
        numLines: Vh,
        charsPerLine: kh
      } = oh(Bh, xh, bh);
      return Yh(hh, Vh, kh, !1)
    }
    const Th = Math.max(...Vh.map(((hh, bh) => {
        const {
          numLines: Bh,
          charsPerLine: xh
        } = oh(Rh, Rh, bh);
        return Bh * (3 * xh + 1)
      }))),
      Hh = (Math.max(17e3, Th + 1e3), 32e3);

    function th(hh) {
      return hh.slice(0, Hh)
    }
    const fh = 512e3,
      Xh = 64,
      Kh = fh;

    function mh(hh) {
      const bh = Math.max(0, Kh - hh);
      return Math.min(fh, bh)
    }

    function wh(hh, bh) {
      return hh.slice(0, mh(bh))
    }
    const lh = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Rv: {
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

    function Ch(hh, bh) {
      const {
        numLines: Bh,
        charsPerLine: xh
      } = lh[bh];
      return Yh(hh, Bh, xh, !1)
    }

    function ih(hh, bh) {
      var Bh;
      return (null !== (Bh = hh.codePointAt(bh)) && void 0 !== Bh ? Bh : 0) > 65535
    }

    function Yh(hh, bh, Bh, xh, Vh) {
      (Vh || xh) && (hh = hh.slice(0, null !== Vh && void 0 !== Vh ? Vh : bh * Bh));
      const kh = hh.split("\n");
      if (kh.length > bh && kh.splice(bh, kh.length - bh), !xh)
        for (let Oh = 0; Oh < kh.length; Oh++) {
          const hh = kh[Oh];
          if (hh.length > Bh) {
            const xh = Bh > 1 && ih(hh, Bh - 1) ? Bh - 1 : Bh;
            kh[Oh] = hh.substring(0, xh), kh.length < bh && kh.splice(Oh + 1, 0, hh.substring(xh))
          }
        }
      return kh.join("\n")
    }
  },
  42090: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => th,
      f: () => Hh,
      j: () => oh
    });
    var xh = Bh(39936);
    const Vh = !1,
      kh = 12e3,
      Oh = 101,
      vh = xh.c,
      Zh = (() => {
        const hh = (kh / 1e3) ** (1 / (Oh - 2)),
          bh = 1e3 / vh,
          Bh = [0, 0];
        for (let xh = 2; xh <= Oh; xh++) Bh.push(Bh[xh - 1] + Math.round(bh * hh ** (xh - 2)) * vh);
        return Bh
      })();

    function Rh(hh) {
      return hh < Oh ? Zh[hh + 1] - Zh[hh] : kh
    }

    function nh(hh) {
      return hh <= Oh ? Zh[Math.max(hh, 1)] : Zh[Oh] + (hh - Oh) * kh
    }

    function oh(hh) {
      let bh;
      if (hh >= Zh[Oh]) bh = Oh + Math.floor((hh - Zh[Oh]) / kh);
      else
        for (bh = 1; Zh[bh + 1] <= hh;) bh++;
      return {
        level: bh,
        xpIntoLevel: hh - nh(bh),
        xpForNextLevel: Rh(bh)
      }
    }
    const Wh = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Th = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Hh(hh) {
      return Th[function(hh) {
        var bh;
        return (null !== (bh = Wh.findLast((bh => {
          let [, Bh] = bh;
          return hh >= Bh
        }))) && void 0 !== bh ? bh : Wh[0])[0]
      }(hh)]
    }
    const th = "trophy"
  },
  10274: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      g: () => Vh
    });
    const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39936: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = 10
  },
  8430: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42179: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42181: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);