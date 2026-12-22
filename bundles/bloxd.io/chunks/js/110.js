export const id = 110;
export const ids = [110, 293, 309];
export const modules = {
  7651: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk,
      e: () => Jk,
      g: () => Mk,
      i: () => xk,
      k: () => nk,
      n: () => ek
    });
    var Qk = Gk(1724),
      hk = Gk(7656);
    const ck = "skyblock_hub";

    function xk() {
      var kk;
      const mk = (0, Qk.c)();
      return mk.gameNameWithVariation !== ck || null === mk.websocketUrl ? null : `${mk.websocketUrl} ${null!==(kk=mk.lobbyName)&&void 0!==kk?kk:""}`
    }
    const Hk = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Jk = "other",
      dk = new Map;
    let Zk = null,
      jk = new Map;

    function Mk() {
      dk.clear(), Zk = null
    }

    function nk(kk, mk, Gk, Qk) {
      var ck, Mk;
      const nk = xk();
      if (null === nk) return;
      nk !== Zk && (dk.clear(), Zk = nk);
      const ek = (0, hk.i)(kk, {}),
        Xk = "string" === typeof ek.opts ? ek.opts : null,
        Uk = "string" === typeof ek.top ? ek.top : null,
        gk = JSON.stringify(null !== (ck = ek.around) && void 0 !== ck ? ck : null),
        lk = function(kk) {
          var mk;
          const Gk = null === (mk = (0, hk.i)(kk, null)) || void 0 === mk ? void 0 : mk.leaderboard;
          return "string" === typeof Gk ? Gk : ""
        }(Xk),
        pk = null !== (Mk = Hk.get(lk)) && void 0 !== Mk ? Mk : Jk;
      let qk = jk.get(pk);
      void 0 === qk && (qk = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, jk.set(pk, qk)), qk.rasters++, qk.pixels += mk * Gk, qk.ms += Qk;
      const Ck = dk.get(lk);
      void 0 === Ck ? qk.first++ : Ck.text === kk ? qk.same++ : Ck.top !== Uk ? qk.top++ : Ck.around !== gk ? qk.around++ : qk.opts++, dk.set(lk, {
        text: kk,
        top: Uk,
        around: gk
      })
    }

    function ek() {
      const kk = jk;
      return jk = new Map, kk
    }
  },
  41619: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      e: () => xk
    });
    var Qk = Gk(6294);
    let hk = null,
      ck = null;

    function xk() {
      return ck ??= Gk.e(304).then((() => Gk(41435))).then((kk => {
        let {
          ITEM_SPRITES: mk,
          ITEM_SPRITES_WITHOUT_FILE: Gk,
          ITEM_FILES_WITHOUT_SPRITE: ck
        } = kk;
        hk = function(kk, mk, Gk) {
          const hk = new Set,
            ck = (0, Qk.A)(mk);
          let xk = 0;
          for (const [Qk, Hk] of kk.entries()) Qk === ck[xk] ? xk++ : hk.add(Hk);
          if ("" !== Gk)
            for (const Hk of Gk.split(Qk.u)) hk.add(Hk);
          return hk
        }(mk.split(Qk.u), Gk, ck)
      }), (kk => {
        throw ck = null, kk
      })), ck
    }

    function Hk(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = hk) || void 0 === Gk ? void 0 : Gk.has(kk)) && void 0 !== mk && mk
    }
  },
  7656: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Xk,
      e: () => ek,
      h: () => Mk,
      i: () => Zk,
      k: () => jk
    });
    var Qk = Gk(3922),
      hk = Gk(450);
    const ck = 1024,
      xk = 1536,
      Hk = 2 * Qk.k + 1,
      Jk = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      dk = 1.5;

    function Zk(kk, mk, Gk) {
      if ("string" !== typeof kk) return mk;
      try {
        const Gk = JSON.parse(kk);
        return Gk && "object" === typeof Gk ? Gk : mk
      } catch (Qk) {
        return void 0 !== Gk && console.error(`Couldn't parse ${Gk}`, Qk), mk
      }
    }

    function jk(kk) {
      return Zk(kk, null, "a leaderboard's rows")
    }

    function Mk(kk, mk) {
      var Gk, Qk;
      return null !== mk && void 0 !== mk ? mk : {
        status: null !== (Gk = kk.status) && void 0 !== Gk ? Gk : "loading",
        entries: null !== (Qk = kk.entries) && void 0 !== Qk ? Qk : []
      }
    }

    function nk(kk, mk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? kk : mk
    }

    function ek(kk, mk) {
      const Gk = nk(kk.size, 1);
      let Qk = nk(kk.width, nk(2.5 * Gk, 2.5)),
        hk = nk(kk.height, nk(3.75 * Gk, 3.75));
      Number.isFinite(ck * hk / Qk) && Number.isFinite(xk * Qk / hk) || (Qk = 2.5, hk = 3.75);
      const Hk = hk / Qk,
        Jk = Math.max(1, Math.min(ck, mk / Hk));
      return {
        width: Qk,
        height: hk,
        layoutWidth: Math.max(ck, xk / Hk),
        layoutHeight: Math.max(xk, ck * Hk),
        pixelWidth: Math.round(Jk),
        pixelHeight: Math.round(Math.max(1, Math.min(mk, Jk * Hk)))
      }
    }

    function Xk(kk, mk, Gk, xk, Zk, jk) {
      kk.setTransform(1, 0, 0, 1, 0, 0), kk.fillStyle = hk.t.defaultNameTagBackground, kk.fillRect(0, 0, mk, Gk), kk.scale(mk / xk.layoutWidth, Gk / xk.layoutHeight), kk.translate((xk.layoutWidth - ck) / 2, 0),
        function(kk, mk, Gk, ck) {
          var xk, Zk, jk, Mk;
          const {
            top: nk,
            around: ek,
            showPlayerText: Xk,
            localPlayerDbId: lk
          } = Gk, {
            whiteUiText: pk,
            grayUiText: qk,
            yellowUiText: Ck
          } = hk.t;
          kk.textBaseline = "middle";
          const Rk = function(mk, Gk, Qk, hk, ck, xk) {
              let Hk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              kk.font = `bold ${hk}px 'Jetbrains Mono', monospace`, kk.fillStyle = ck, kk.textAlign = Hk;
              let Jk = mk.replace(/[\r\n\t]/g, " ");
              if (kk.measureText(Jk).width > xk) {
                for (; Jk.length > 0 && kk.measureText(`${Jk}\u2026`).width > xk;) Jk = Jk.slice(0, -1);
                Jk += "\u2026"
              }
              kk.fillText(Jk, Gk, Qk)
            },
            Pk = mk => {
              kk.fillStyle = pk, kk.globalAlpha = .15, kk.fillRect(24, mk, 976, 2), kk.globalAlpha = 1
            },
            Lk = null === lk ? null : (0, hk.ac)(lk),
            ik = kk => null !== Lk && kk.playerHash === Lk,
            Ik = Uk(nk.entries, Qk.l),
            Tk = "ready" === nk.status && Ik.length > 0,
            vk = null === ek ? [] : Uk(ek.entries, Hk),
            Sk = Ik.some(ik),
            uk = null === ek ? null : function(kk) {
              const mk = kk;
              if (!mk || !Number.isFinite(mk.rank) || !Number.isFinite(mk.tied) || !Number.isFinite(mk.total)) return null;
              return mk
            }(ek.standing),
            Dk = vk.find(ik),
            ak = Ik.find(ik),
            wk = null === uk || void 0 === Dk ? null : {
              value: Dk.value,
              rank: uk.rank
            },
            Ek = gk(Ik, void 0 === ak || ak.value === (null === wk || void 0 === wk ? void 0 : wk.value) ? wk : null),
            Yk = gk(vk, wk),
            Ok = (kk, mk) => {
              const Gk = kk.findIndex(ik);
              return Gk >= 0 ? mk[Gk] : null
            },
            Kk = null !== (xk = null !== (Zk = null === uk || void 0 === uk ? void 0 : uk.rank) && void 0 !== Zk ? Zk : Ok(vk, Yk)) && void 0 !== xk ? xk : Ok(Ik, Ek);
          kk.font = "bold 34px 'Jetbrains Mono', monospace";
          const bk = [...Tk ? Ek : [], ...Sk ? [] : Yk],
            tk = Math.min(280, Math.max(0, ...bk.map((mk => kk.measureText(Jk.format(mk)).width)))),
            Bk = tk <= 80,
            Nk = Bk ? 80 : 32 + tk,
            Wk = Bk ? 148 : Nk + 28,
            Vk = 660 - Wk;
          Rk(`TOP ${Qk.l}  /  ALL TIME`, 24, 52, 28, qk, 976), Rk(Xk ? String(null !== (jk = mk.title) && void 0 !== jk ? jk : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, pk, 976), Rk("RANK", 32, 174, 28, qk, Wk - 40), Rk("PLAYER", Wk, 174, 28, qk, Vk), Rk(Xk ? String(null !== (Mk = mk.scoreLabel) && void 0 !== Mk ? Mk : "Score").slice(0, 24) : "Score", 992, 174, 28, qk, 304, "right"), Pk(202);
          const zk = (ck - 232) / (Qk.l + dk + Hk),
            Ak = 208 + Qk.l * zk,
            yk = Ak + dk * zk,
            Fk = (mk, Gk, Qk, hk) => {
              const ck = ik(mk);
              kk.fillStyle = ck ? Ck : pk, kk.globalAlpha = ck ? .15 : hk ? .035 : 0, kk.fillRect(24, Qk - zk / 2 + 1, 976, zk - 2), kk.globalAlpha = 1;
              const xk = ck ? Ck : pk;
              Rk(Jk.format(Gk), Nk, Qk, 34, xk, Bk ? 80 : tk, Bk ? "center" : "right"), Rk(Xk ? String(mk.name).slice(0, 64) : "Player", Wk, Qk, 34, xk, Vk);
              const Hk = Jk.format(mk.value);
              Rk(kk.measureText(Hk).width > 304 ? mk.value.toExponential(6) : Hk, 992, Qk, 34, xk, 304, "right")
            };
          if (Tk)
            for (const [Qk, hk] of Ik.entries()) Fk(hk, Ek[Qk], 208 + (Qk + .5) * zk, Qk % 2 === 0);
          else {
            const kk = "error" === nk.status,
              mk = kk ? "Couldn't load leaderboard" : "ready" === nk.status ? "No scores yet" : "Loading leaderboard\u2026",
              Gk = kk ? "Trying again shortly" : "ready" === nk.status ? "Be the first on the board!" : "Fetching the top players",
              Qk = (208 + Ak) / 2;
            Rk(mk, 512, Qk - 28, 40, kk ? hk.t.redUiText : pk, 960, "center"), Rk(Gk, 512, Qk + 27, 30, qk, 960, "center")
          }
          const fk = Ak + dk * zk / 2;
          if (null === Kk) Pk(fk);
          else {
            const mk = null === uk ? 0 : uk.tied - 1,
              Gk = `YOUR RANK #${Jk.format(Kk)}${null===uk?"":` of ${Jk.format(uk.total)}`}`;
            kk.font = "bold 36px 'Jetbrains Mono', monospace";
            const Qk = Math.max(20, Math.min(36, Math.floor(34560 / kk.measureText(Gk).width)));
            Rk(Gk, 512, fk - (mk > 0 ? 15 : 0), Qk, Ck, 960, "center"), mk > 0 && Rk(`Tied with ${Jk.format(mk)} other${1===mk?"":"s"}`, 512, fk + 24, 24, qk, 960, "center")
          }
          if (null === ek) return;
          const rk = yk + Hk * zk / 2;
          if (Sk) Rk(`You're in the top ${Qk.l}!`, 512, rk, 40, Ck, 960, "center");
          else if (0 === vk.length) Rk("You're not on this board yet", 512, rk, 34, qk, 960, "center");
          else
            for (const [Qk, hk] of vk.entries()) Fk(hk, Yk[Qk], yk + (Qk + .5) * zk, Qk % 2 === 0)
        }(kk, Zk, jk, xk.layoutHeight)
    }

    function Uk(kk, mk) {
      return Array.isArray(kk) ? kk.slice(0, mk).filter((kk => kk && Number.isFinite(kk.rank) && Number.isFinite(kk.value))) : []
    }

    function gk(kk, mk) {
      const Gk = [];
      let Qk = !1;
      return kk.forEach(((hk, ck) => {
        if (null !== mk && hk.value === mk.value) return void Gk.push(mk.rank);
        const xk = ck > 0 && hk.value === kk[ck - 1].value;
        xk || (Qk = 0 === ck && 1 !== hk.rank), Gk.push(xk && !Qk ? Gk[ck - 1] : hk.rank)
      })), Gk
    }
  },
  41515: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Rk,
      f: () => Tk,
      i: () => vk,
      l: () => Sk
    });
    var Qk = Gk(41517),
      hk = Gk(10744),
      ck = Gk(10837),
      xk = Gk(41519),
      Hk = Gk(41525),
      Jk = Gk(41534),
      dk = Gk(11161),
      Zk = Gk(11304),
      jk = Gk(41543),
      Mk = Gk(11535),
      nk = Gk(10584),
      ek = Gk(11770),
      Xk = Gk(41546),
      Uk = Gk(41554),
      gk = Gk(11791),
      lk = Gk(41557),
      pk = Gk(41566),
      qk = Gk(450);
    const Ck = {
        redTeam: ck.i,
        blueTeam: Uk.f,
        greenTeam: pk.c,
        yellowTeam: gk.i,
        cyanTeam: Jk.d,
        whiteTeam: nk.faPlus,
        pinkTeam: Zk.f,
        grayTeam: jk.f,
        blackTeam: Xk.e,
        orangeTeam: lk.e,
        lilacTeam: xk.i,
        purpleTeam: Mk.e,
        magentaTeam: Hk.g,
        brownTeam: Qk.f,
        limeTeam: hk.faBolt,
        lightGrayTeam: dk.i,
        lightBlueTeam: ek.h
      },
      Rk = Object.fromEntries(Object.values(Ck).map((kk => [Pk(kk), kk])));

    function Pk(kk) {
      return `team-${kk.iconName}`
    }
    const Lk = new Map;
    for (const [uk, Dk] of Object.entries(Ck)) {
      const kk = Pk(Dk),
        mk = qk.t[uk];
      mk && Lk.set(mk.toLowerCase(), {
        icon: kk,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ik = !1;
    const Ik = new Set;

    function Tk(kk) {
      if (kk !== ik) {
        ik = kk;
        for (const kk of Ik) kk()
      }
    }

    function vk(kk) {
      var mk;
      return "string" === typeof kk && ik && null !== (mk = Lk.get(kk.toLowerCase())) && void 0 !== mk ? mk : null
    }

    function Sk(kk) {
      return Ik.add(kk), () => {
        Ik.delete(kk)
      }
    }
  },
  41507: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      f: () => dk,
      i: () => Mk,
      l: () => jk,
      m: () => nk
    });
    var Qk = Gk(11888),
      hk = Gk(9740),
      ck = Gk(41512),
      xk = Gk(1821);

    function Hk(kk) {
      const [mk, Gk, , , Qk] = kk.icon;
      return {
        width: mk,
        height: Gk,
        path: "string" === typeof Qk ? Qk : Qk.join(" ")
      }
    }
    const Jk = new Map([
      ["trophy", Hk(Qk.f)]
    ]);

    function dk(kk) {
      var mk;
      return null !== (mk = Jk.get(kk)) && void 0 !== mk ? mk : null
    }
    const Zk = new Set(hk.d.filter((kk => kk !== ck.d)));

    function jk(kk, mk) {
      return Zk.has(kk) && !mk(kk)
    }

    function Mk() {
      return void 0 !== (0, xk.f)("brands") && void 0 !== (0, xk.f)("solid")
    }

    function nk(kk) {
      const mk = (0, xk.c)(kk, (0, xk.h)(kk));
      return mk ? Hk(mk) : null
    }
  },
  41587: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      e: () => Jk,
      i: () => Hk,
      l: () => dk
    });
    var Qk = Gk(2586);
    let hk = null,
      ck = 0;
    const xk = new Set;

    function Hk() {
      return hk
    }

    function Jk() {
      return ck
    }

    function dk(kk) {
      hk = kk, ck++, (0, Qk.b)();
      for (const mk of xk) mk()
    }

    function Zk(kk) {
      xk.add(kk)
    }
  },
  41616: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      g: () => Hk
    });
    var Qk = Gk(41619);
    let hk = null,
      ck = null;

    function xk() {
      return hk ??= Gk.e(85).then((() => Gk(44575))).catch((kk => {
        throw hk = null, kk
      })), hk
    }

    function Hk() {
      return ck ??= Promise.all([xk(), (0, Qk.e)()]).then((kk => {
        let [mk] = kk;
        return mk
      }), (kk => {
        throw ck = null, kk
      })), ck
    }
  },
  41578: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Gm,
      h: () => Jm,
      i: () => fk,
      l: () => sk,
      m: () => km,
      p: () => mm,
      r: () => jm,
      v: () => rk,
      x: () => yk
    });
    var Qk = Gk(7827),
      hk = Gk(9745),
      ck = Gk(39146),
      xk = Gk(6291),
      Hk = Gk(6284),
      Jk = Gk(1821),
      dk = Gk(41499),
      Zk = Gk(110),
      jk = Gk(1486),
      Mk = Gk(41515),
      nk = Gk(41587),
      ek = Gk(450),
      Xk = Gk(41596);
    const Uk = "Jetbrains Mono",
      gk = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      lk = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function pk(kk) {
      return kk.split(",").map((kk => {
        const [mk, Gk = mk] = kk.slice(2).split("-");
        return [parseInt(mk, 16), parseInt(Gk, 16)]
      }))
    }
    const qk = {
        latin: pk(gk),
        rest: pk(lk)
      },
      Ck = new RegExp(`[${qk.rest.map((kk=>{let[mk,Gk]=kk;return`\\u{${mk.toString(16)}}-\\u{${Gk.toString(16)}}`})).join("")}]`, "u");

    function Rk(kk) {
      return mk => {
        console.warn(`[bloxd-wasm-client] the text font's ${kk} file did not load`, mk)
      }
    }
    const Pk = ["latin", "rest"];
    const Lk = new Set,
      ik = new Set;
    let Ik = !1;
    var Tk = Gk(41616),
      vk = Gk(12177),
      Sk = Gk(11613),
      uk = Gk(11776),
      Dk = Gk(11905),
      ak = Gk(12023),
      wk = Gk(12041),
      Ek = Gk(12055),
      Yk = Gk(41507);
    const Ok = {
        youtube: vk.f,
        "person-military-pointing": Sk.d,
        sparkle: uk.f,
        user: Dk.g,
        wifi: ak.faWifi,
        wrench: wk.e,
        zap: Ek.f,
        ...Mk.b
      },
      Kk = new Map(Object.entries(Ok).map((kk => {
        let [mk, Gk] = kk;
        return [mk, (0, Yk.e)(Gk)]
      })));
    let bk = !1;
    const tk = new Set;
    const Bk = 397,
      Nk = 1,
      Wk = {
        translate: kk => [kk],
        keyBindingText: kk => kk,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Vk = null,
      zk = 0,
      Ak = "none";

    function yk() {
      return zk
    }
    const Fk = new Set;

    function fk(kk) {
      return Fk.add(kk), () => {
        Fk.delete(kk)
      }
    }

    function rk() {
      zk++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Lk.clear(), ik.clear(), Ik = !1, Ak = "all") : "none" === Ak && (Ak = "notBoards");
      for (const kk of Fk) kk()
    }(0, Mk.l)((() => {
      rk(!1)
    })), (0, Jk.o)((() => {
      (function() {
        const kk = bk;
        return bk = !1, kk
      })() && rk(!1)
    }));
    const sk = new class {
      constructor(kk) {
        this.loaded = kk, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Uk, `url(${(0,Xk.i)()}) format("woff2")`, {
            unicodeRange: gk
          }).load().then((kk => {
            document.fonts.add(kk), this.land("latin")
          }), Rk("Latin"));
          const kk = new FontFace(Uk, `url(${(0,Xk.m)()}) format("woff2")`, {
            unicodeRange: lk,
            display: "swap"
          });
          document.fonts.add(kk), kk.loaded.then((() => {
            this.land("rest")
          }), Rk("rest")), this.rest = kk, this.restWanted && kk.load()
        }
        return this.latin
      }
      land(kk) {
        this.landed.add(kk), this.loaded(kk)
      }
      drawsWithout(kk, mk) {
        return !this.landed.has(kk) && ("latin" === kk || Ck.test(mk) || mk.includes("\\u"))
      }
      loadRest() {
        var kk;
        this.restWanted || (this.restWanted = !0, null === (kk = this.rest) || void 0 === kk || kk.load())
      }
      async untilLoadedFor(kk) {
        await this.load(), this.loadFor(kk), await document.fonts.load(`16px '${Uk}'`, kk).catch((mk => {
          console.warn("[bloxd-wasm-client] the text font did not load for", kk, mk)
        }))
      }
      loadFor(kk) {
        !this.restWanted && Ck.test(kk) && this.loadRest()
      }
    }((kk => {
      rk(function(kk) {
        return Lk.has(kk)
      }(kk))
    }));

    function km(kk) {
      Object.assign(Wk, kk), Wk.loadsFontRest && sk.loadRest(), rk(!1)
    }

    function mm(kk) {
      if (kk === Vk) return;
      const mk = Vk;
      Vk = kk,
        function(kk) {
          if (Ik) return !0;
          const mk = kk.flatMap((kk => null === kk ? [] : [(0, ek.ac)(kk)]));
          for (const Gk of ik)
            for (const kk of mk)
              if (Gk.includes(kk)) return !0;
          return !1
        }([mk, kk]) && rk()
    }

    function Gm(kk) {
      if ("none" === Ak || null === kk) return;
      kk(Bk, "all" === Ak ? 0 : Nk, new Uint8Array(0)) && (Ak = "none")
    }
    const Qm = new Map,
      hm = new Map;

    function cm(kk, mk, Gk) {
      var Qk;
      const hk = Gk ? `${kk}#${Gk.join(",")}` : kk,
        ck = Qm.get(hk);
      if (ck) return ck.image;
      const xk = {
        image: null !== (Qk = hm.get(hk)) && void 0 !== Qk ? Qk : null
      };
      return Qm.set(hk, xk), mk().then((async kk => {
        if (null === kk) return null;
        const mk = new Image;
        mk.crossOrigin = "anonymous", mk.src = kk, await mk.decode();
        const Qk = await createImageBitmap(mk);
        if (!Gk) return Qk;
        try {
          return function(kk, mk) {
            let [Gk, Qk, hk] = mk;
            const ck = (0, dk.i)(kk.width, kk.height),
              {
                canvas: xk
              } = ck;
            return ck.drawImage(kk, 0, 0), ck.globalCompositeOperation = "multiply", ck.fillStyle = `rgb(${Gk}, ${Qk}, ${hk})`, ck.fillRect(0, 0, xk.width, xk.height), ck.globalCompositeOperation = "destination-in", ck.drawImage(kk, 0, 0), xk
          }(Qk, Gk)
        } finally {
          Qk.close()
        }
      })).then((kk => {
        Qm.get(hk) === xk && hm.delete(hk), kk !== xk.image && (xk.image = kk, rk(!1))
      }), (mk => {
        console.warn(`[bloxd-wasm-client] text icon ${kk} did not load`, mk), Qm.get(hk) === xk && (Qm.delete(hk), hm.delete(hk), null !== xk.image && rk(!1))
      })), xk.image
    }(0, nk.b)((() => {
      hm.clear();
      for (const [kk, {
          image: mk
        }] of Qm) null !== mk && hm.set(kk, mk);
      Qm.clear(), rk(!1)
    }));
    const xm = new Set(Qk.d),
      Hm = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Jm() {
      (0, Tk.g)().catch((() => {}))
    }

    function dm(kk) {
      return xm.has(kk) ? cm(`icon:${kk}`, (async () => {
        var mk, Gk;
        return null !== (mk = null === (Gk = (0, nk.i)()) || void 0 === Gk ? void 0 : Gk.textureUrl(kk)) && void 0 !== mk ? mk : (await (0, Tk.e)()).ingameIconUrl(kk)
      })) : null
    }
    let Zm = "unasked";
    const jm = {
      get canSeeRealPlayerNames() {
        return Zk.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Zk.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Vk
      },
      shownPlayerName: kk => (0, jk.f)(kk, Wk.hiddenNames),
      translate: (kk, mk) => {
        const Gk = "object" === typeof mk && null !== mk ? mk : void 0;
        return Wk.translate(kk, (0, jk.g)(Gk, Wk.hiddenNames))
      },
      keyBindingText: kk => Wk.keyBindingText(kk),
      socialBadge: kk => Wk.socialBadge(kk, Wk.hiddenNames),
      iconImage: function(kk) {
        if (xm.has(kk)) return dm(kk);
        if ("unasked" === Zm && (Zm = "loading", (0, Hk.h)().then((() => {
            Zm = "in", rk(!1)
          }), (kk => {
            Zm = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", kk)
          }))), "in" !== Zm) return null;
        const mk = (0, xk.e)(kk),
          Gk = void 0 === mk ? void 0 : (0, ck.itemTypeNameOf)(mk);
        if ("Gun" === Gk) return null;
        const Qk = (0, Hk.e)(kk),
          Jk = void 0 !== Gk && Hm.has(Gk);
        if (Jk && void 0 === Qk) return null;
        const dk = void 0 !== mk && "GrayscaleArmour" === (0, ck.itemTypeOf)(mk) || Object.hasOwn(hk.b, kk),
          Zk = null !== Qk && void 0 !== Qk ? Qk : kk;
        return cm(Jk ? `block:${Zk}` : `item:${Zk}`, (async () => {
          var kk, mk;
          const Gk = (0, nk.i)(),
            Qk = await (0, Tk.g)();
          return null !== (kk = null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.textureUrl(Zk)) && void 0 !== mk ? mk : Qk.itemSpriteUrl(Zk)) && void 0 !== kk ? kk : Jk ? null : Qk.notFoundUrl()
        }), dk ? (0, hk.f)(kk) : void 0)
      },
      effectImage: dm,
      rankIcon: function(kk) {
        const mk = Kk.get(kk);
        if (mk) return mk;
        const Gk = (0, Yk.m)(kk);
        return Gk ? (Kk.set(kk, Gk), Gk) : ((0, Yk.i)() ? tk.has(kk) || (tk.add(kk), console.warn(`[bloxd-wasm-client] unknown rank icon "${kk}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : bk = !0, null)
      },
      isItemName: kk => void 0 !== (0, xk.e)(kk),
      glyphsShown: kk => {
        sk.loadFor(kk)
      },
      boardDrawn: (kk, mk) => {
        ! function(kk, mk, Gk) {
          for (const Qk of Pk) Gk.drawsWithout(Qk, kk) && Lk.add(Qk);
          !mk || Ik || ik.has(kk) || (ik.add(kk), ik.size > 64 && (ik.clear(), Ik = !0))
        }(kk, mk, sk)
      }
    }
  },
  41596: (kk, mk, Gk) => {
    function Qk() {
      return Gk(41605)
    }

    function hk() {
      return Gk(41611)
    }

    function ck(kk) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
    }
    Gk.d(mk, {
      e: () => ck,
      i: () => Qk,
      m: () => hk
    })
  },
  41488: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    const Qk = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41495: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Bm,
      d: () => Sm,
      h: () => am
    });
    var Qk = Gk(41571),
      hk = Gk(7651),
      ck = Gk(1612),
      xk = Gk(41499);
    const Hk = 32;

    function Jk(kk) {
      return Array.from(kk).length
    }

    function dk(kk) {
      const mk = [""];
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qk = "";
      const hk = () => {
        mk.push(""), Gk = 0, Qk = ""
      };
      for (const ck of kk.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(ck)) hk();
        else if (/^\s+$/.test(ck)) Qk += ck;
      else if (ck.length > 0) {
        const kk = Array.from(ck);
        Gk > 0 && Gk + Qk.length + kk.length > Hk && hk(), mk[mk.length - 1] += Qk, Gk += Qk.length, Qk = "";
        for (const Qk of kk) Gk >= Hk && hk(), mk[mk.length - 1] += Qk, Gk++
      }
      return mk[mk.length - 1] += Qk, mk
    }
    var Zk = Gk(722),
      jk = Gk(439),
      Mk = Gk(2800),
      nk = Gk(2795),
      ek = Gk(41507);
    const Xk = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Uk = 41;

    function gk(kk) {
      return (0, Mk.n)(kk.size, kk.face)
    }

    function lk(kk) {
      return "object" === typeof kk && null !== kk
    }

    function pk(kk, mk) {
      const Gk = "number" === typeof kk ? kk : "string" === typeof kk ? Number(kk.replace("px", "")) : NaN;
      return Number.isFinite(Gk) && Gk > 0 ? Gk : mk
    }

    function qk(kk) {
      return lk(kk) ? kk : void 0
    }

    function Ck(kk) {
      const mk = "number" === typeof kk ? Zk.u[kk] : kk;
      return "string" === typeof mk && Object.hasOwn(Zk.l, mk) ? Zk.l[mk] : void 0
    }

    function Rk(kk, mk) {
      return "string" === typeof kk ? kk : lk(kk) ? "string" === typeof kk.translationKey ? mk.translate(kk.translationKey, kk.params).map((kk => "string" === typeof kk ? kk : kk.icon)).join("") : "string" === typeof kk.entityName ? mk.shownPlayerName(kk.entityName) : "" : void 0 === kk || null === kk ? "" : String(kk)
    }

    function Pk(kk, mk, Gk, Qk) {
      if (!Array.isArray(kk)) return [];
      const hk = [];
      for (const Zk of kk) {
        var ck, xk, Hk, Jk, dk;
        if (lk(Zk) && "chatTag" in Zk) {
          hk.push({
            kind: "rank",
            rank: Zk
          });
          continue
        }
        if (lk(Zk) && "icon" in Zk && !("mainRGB" in Zk)) {
          const kk = qk(Zk.style);
          hk.push({
            kind: "icon",
            icon: String(Zk.icon),
            size: pk(null === kk || void 0 === kk ? void 0 : kk.fontSize, Xk.DEFAULT_FONT_SIZE),
            colour: (0, jk.tc)(kk),
            opacity: (0, Mk.h)(null === kk || void 0 === kk ? void 0 : kk.opacity)
          });
          continue
        }
        if (lk(Zk) && (0, jk.Qb)(Zk)) {
          const kk = Zk;
          hk.push({
            kind: "bar",
            bar: kk,
            ...(0, Mk.x)(kk, mk)
          });
          continue
        }
        let kk, nk;
        lk(Zk) && (0, jk.Ob)(Zk) ? (kk = Gk.keyBindingText(String(Zk.action)), nk = qk(Zk.style)) : lk(Zk) && "str" in Zk ? (kk = Zk.str, nk = qk(Zk.style)) : (kk = Zk, nk = lk(Zk) && "entityName" in Zk ? {
          color: (0, jk.tc)(qk(Zk.style))
        } : void 0);
        const ek = pk(null === (ck = nk) || void 0 === ck ? void 0 : ck.fontSize, mk),
          Uk = null !== (xk = (0, jk.tc)(nk)) && void 0 !== xk ? xk : Qk,
          gk = {
            fontWeight: null === (Hk = nk) || void 0 === Hk ? void 0 : Hk.fontWeight,
            fontStyle: null === (Jk = nk) || void 0 === Jk ? void 0 : Jk.fontStyle
          },
          Ck = (0, Mk.h)(null === (dk = nk) || void 0 === dk ? void 0 : dk.opacity);
        if (lk(kk) && "string" === typeof kk.translationKey) {
          const mk = Gk.translate(kk.translationKey, kk.params);
          if (mk.some((kk => "string" !== typeof kk))) {
            for (const kk of mk) hk.push("string" === typeof kk ? {
              kind: "text",
              text: kk,
              size: ek,
              colour: Uk,
              face: gk,
              opacity: Ck
            } : {
              kind: "icon",
              icon: kk.icon,
              size: ek,
              opacity: Ck
            });
            continue
          }
        }
        hk.push({
          kind: "text",
          text: Rk(kk, Gk),
          size: ek,
          colour: Uk,
          face: gk,
          opacity: Ck
        })
      }
      return hk
    }

    function Lk(kk) {
      return void 0 !== kk && "rank" !== kk.kind
    }

    function ik(kk, mk) {
      const Gk = Lk(kk),
        Qk = Lk(mk);
      return void 0 === kk && !Qk || !Gk && void 0 === mk ? 0 : Gk !== Qk ? .5 * Xk.HORIZONTAL_PADDING : 0
    }

    function Ik(kk) {
      return "bar" === kk.kind ? kk.height : "rank" === kk.kind ? Xk.DEFAULT_FONT_SIZE : kk.size
    }

    function Tk(kk, mk, Gk) {
      return "icon" === kk.kind ? kk.size : "bar" === kk.kind ? kk.width : "rank" === kk.kind ? kk.rank.icon === Zk.n ? nk.e + Xk.HORIZONTAL_PADDING : function(kk, mk) {
        const Gk = mk.rankIcon(kk.rank.icon);
        return Gk ? Uk * (Gk.width / Gk.height) : Uk
      }(kk, Gk) + Xk.HORIZONTAL_PADDING : (Gk.glyphsShown(kk.text), mk.font = gk(kk), mk.measureText(kk.text).width)
    }

    function vk(kk, mk, Gk) {
      if (0 === kk.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Qk = 0;
      for (const xk of kk) Qk = Math.max(Qk, Ik(xk));
      const hk = [];
      let ck = ik(void 0, kk[0]);
      for (let xk = 0; xk < kk.length; xk++) {
        const Qk = ck;
        ck += Tk(kk[xk], mk, Gk), ck += ik(kk[xk], kk[xk + 1]), hk.push({
          x: Qk,
          width: ck - Qk
        })
      }
      return {
        width: ck,
        height: Qk + Xk.VERTICAL_PADDING,
        sizes: hk
      }
    }

    function Sk(kk, mk, Gk, Qk, hk, ck, xk) {
      mk += ik(void 0, kk[0]);
      for (let Hk = 0; Hk < kk.length; Hk++) {
        const Jk = uk(kk[Hk], mk, Gk, Qk, hk, ck, xk);
        mk += 0 === Jk ? 0 : Jk + ik(kk[Hk], kk[Hk + 1])
      }
    }

    function uk(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
      var Jk;
      if ("icon" === kk.kind) {
        var dk;
        const Qk = Gk + Xk.VERTICAL_PADDING / 2,
          Hk = null !== (dk = kk.opacity) && void 0 !== dk ? dk : 1,
          Jk = (0, ek.f)(kk.icon);
        var jk;
        if (Jk) return ak(Jk, mk, Qk, kk.size, null !== (jk = kk.colour) && void 0 !== jk ? jk : "white", Hk, hk), kk.size;
        if ((0, ek.l)(kk.icon, ck.isItemName)) {
          const Gk = ck.rankIcon(kk.icon);
          var lk;
          if (Gk) ak(Gk, mk, Qk, kk.size, null !== (lk = kk.colour) && void 0 !== lk ? lk : "white", Hk, hk);
          return kk.size
        }
        const Zk = ck.iconImage(kk.icon);
        return Zk && xk.push({
          image: Zk,
          x: mk,
          y: Qk,
          size: kk.size,
          opacity: Hk
        }), kk.size
      }
      if ("bar" === kk.kind) return (0, Mk.r)(hk, kk.bar, {
        x: mk,
        y: Gk + (Qk - kk.height) / 2,
        width: kk.width,
        height: kk.height
      }), kk.width;
      if ("rank" === kk.kind) {
        const xk = null !== Hk && void 0 !== Hk ? Hk : Tk(kk, hk, ck);
        return function(kk, mk, Gk, Qk, hk, ck, xk) {
          var Hk, Jk;
          const {
            rank: dk
          } = kk;
          if (dk.icon === Zk.n) return void(0, nk.i)(ck, mk, Gk, Qk, hk, ((kk, mk, Gk, Qk, hk, xk) => {
            wk(ck, kk, mk, Gk, Qk, hk, xk)
          }));
          ck.fillStyle = dk.mainRGB, ck.fillRect(mk, Gk, Qk, hk);
          const jk = xk.rankIcon(dk.icon);
          if (!jk) return;
          const Mk = Uk / jk.height,
            ek = mk + (Qk - jk.width * Mk) / 2,
            Xk = Gk + (hk - Uk) / 2;
          wk(ck, new Path2D(jk.path), ek, Xk, Mk, (null === (Hk = dk.nameTag) || void 0 === Hk ? void 0 : Hk.iconRGB) || "white", (null === (Jk = dk.nameTag) || void 0 === Jk ? void 0 : Jk.iconShadowRGB) || "black")
        }(kk, mk, Gk, xk, Qk, hk, ck), xk
      }
      if (0 === kk.text.length) return 0;
      const pk = gk(kk);
      hk.font = pk;
      const qk = null !== Hk && void 0 !== Hk ? Hk : hk.measureText(kk.text).width;
      return (0, Mk.B)(hk, null !== (Jk = kk.opacity) && void 0 !== Jk ? Jk : 1, (() => {
        var ck;
        ! function(kk, mk, Gk, Qk, hk, ck) {
          const xk = Xk.TEXT_SHADOW_WIDTH;
          ck.font = Qk, ck.fillStyle = "black";
          for (const Hk of [-1, 1])
            for (const Qk of [-1, 1]) ck.fillText(kk, mk + xk * Hk, Gk + xk * Qk);
          ck.fillStyle = hk, ck.fillText(kk, mk, Gk)
        }(kk.text, mk, Gk + Qk - Xk.VERTICAL_PADDING + 5, pk, null !== (ck = kk.colour) && void 0 !== ck ? ck : "white", hk)
      })), qk
    }

    function Dk(kk, mk) {
      for (const {
          image: Gk,
          x: Qk,
          y: hk,
          size: ck,
          opacity: xk
        }
        of kk) mk.imageSmoothingEnabled = !1, (0, Mk.B)(mk, xk, (() => {
        mk.drawImage(Gk, Qk, hk, ck, ck)
      }))
    }

    function ak(kk, mk, Gk, Qk, hk, ck, xk) {
      const Hk = Qk / Math.max(kk.width, kk.height);
      (0, Mk.B)(xk, ck, (() => {
        wk(xk, new Path2D(kk.path), mk + (Qk - kk.width * Hk) / 2, Gk + (Qk - kk.height * Hk) / 2, Hk, hk, "black")
      }))
    }

    function wk(kk, mk, Gk, Qk, hk, ck, xk) {
      const Hk = Xk.TEXT_SHADOW_WIDTH;
      for (const Jk of [-1, 1])
        for (const ck of [-1, 1]) Ek(kk, mk, Gk + Hk * Jk, Qk + Hk * ck, hk, xk);
      Ek(kk, mk, Gk, Qk, hk, ck)
    }

    function Ek(kk, mk, Gk, Qk, hk, ck) {
      kk.save(), kk.translate(Gk, Qk), kk.scale(hk, hk), kk.fillStyle = ck, kk.fill(mk), kk.restore()
    }

    function Yk(kk, mk, Gk) {
      const Qk = "object" === typeof kk && null !== kk ? kk : {},
        hk = function(kk, mk, Gk) {
          if (!Array.isArray(kk) || 0 === kk.length) return [];
          const Qk = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const ck of Pk(kk, Xk.DEFAULT_FONT_SIZE, Gk)) {
            if ("text" !== ck.kind) {
              Qk[Qk.length - 1].items.push({
                content: ck,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === ck.text.length) continue;
            const kk = Qk[Qk.length - 1].items.reduce(((kk, mk) => kk + ("text" === mk.content.kind ? Jk(mk.content.text) : mk.chars)), 0);
            dk(ck.text, kk).forEach(((kk, mk) => {
              mk > 0 && Qk.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), kk.length > 0 && Qk[Qk.length - 1].items.push({
                content: {
                  ...ck,
                  text: kk
                },
                chars: kk.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let hk = Xk.VERTICAL_PADDING / 2;
          for (const ck of Qk) {
            if (0 === ck.items.length) continue;
            const {
              width: kk,
              height: Qk,
              sizes: xk
            } = vk(ck.items.map((kk => kk.content)), mk, Gk);
            ck.items.forEach(((kk, mk) => {
              kk.size = xk[mk]
            })), ck.width = kk, ck.height = Qk, ck.y = hk, hk += Qk + Xk.LINE_SPACING
          }
          return Qk
        }(Qk.content, mk, Gk);
      let ck = 0,
        xk = Xk.VERTICAL_PADDING,
        Hk = 0;
      for (const Jk of hk) {
        ck = Math.max(ck, Jk.width + 2 * Xk.HORIZONTAL_PADDING), xk += Jk.height + Xk.LINE_SPACING;
        for (const kk of Jk.items) Hk += kk.chars
      }
      const Zk = "string" === typeof Qk.backgroundColor ? Qk.backgroundColor : "#22283b";
      return {
        width: ck,
        height: xk,
        chars: Hk,
        draw: (kk, mk) => {
          const Qk = [];
          if (kk.fillStyle = Zk, kk.fillRect(0, 0, ck, xk), null === mk)
            for (const ck of hk) ck.items.length > 0 && Sk(ck.items.map((kk => kk.content)), 0, ck.y, ck.height, kk, Gk, Qk);
          else {
            let ck = 0;
            for (const xk of hk)
              for (const hk of xk.items) {
                if (ck >= mk) break;
                uk("text" === hk.content.kind ? {
                  ...hk.content,
                  text: hk.content.text.substring(0, mk - ck)
                } : hk.content, hk.size.x, xk.y, xk.height, kk, Gk, Qk, hk.size.width), ck += hk.chars
              }
          }
          Dk(Qk, kk)
        }
      }
    }
    var Ok = Gk(7827),
      Kk = Gk(1494),
      bk = Gk(2802);
    const tk = "#22283b",
      Bk = "#1a1e2d",
      Nk = 10,
      Wk = 3,
      Vk = 3;
    var zk = Gk(2645),
      Ak = Gk(41515);
    const yk = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Fk = 64,
      fk = 69;

    function rk(kk) {
      return "object" !== typeof kk || null === kk || Array.isArray(kk) ? void 0 : kk
    }
    const sk = new Set(Ok.d);

    function km(kk, mk) {
      return "string" === typeof kk ? pk(kk, mk) : mk
    }

    function mm(kk) {
      return km(kk.width, Wk)
    }

    function Gm(kk, mk) {
      var Gk;
      const Qk = null !== (Gk = kk.applyTo) && void 0 !== Gk ? Gk : "both";
      return "both" === Qk || Qk === mk
    }

    function Qm(kk) {
      const mk = mm(kk);
      return "glow" === kk.style ? mk * Vk : Math.ceil(mk / 2) + 1
    }

    function hm(kk, mk, Gk) {
      var Qk, hk;
      const ck = null !== (Qk = rk(kk.info)) && void 0 !== Qk ? Qk : {},
        xk = "string" === typeof kk.name ? kk.name : "",
        Hk = ck.subtitle;
      if (Array.isArray(ck.content) && 0 === ck.content.length && !(Array.isArray(Hk) && Hk.length > 0)) return null;
      const Jk = "number" === typeof kk.hideNameSeed ? kk.hideNameSeed : null,
        dk = "" === xk || !0 === kk.mesh ? xk : (0, Kk.c)(xk, !Gk.canSeeRealPlayerNames, Jk);
      if (!dk && !ck.content) return null;
      const jk = "string" === typeof kk.colour ? kk.colour : "default",
        nk = Object.hasOwn(Zk.s, jk) ? Zk.s[jk] : void 0,
        ek = ck.content ? Pk(ck.content, Xk.DEFAULT_FONT_SIZE, Gk, nk) : [{
          kind: "text",
          text: dk,
          size: Xk.DEFAULT_FONT_SIZE,
          colour: nk
        }],
        Uk = [],
        gk = "boolean" === typeof kk.player ? kk.player : Array.isArray(kk.ranks),
        lk = gk ? (0, Ak.i)(ck.backgroundColor) : null;
      lk && Uk.push({
        kind: "rank",
        rank: lk
      });
      for (const Zk of Array.isArray(kk.ranks) ? kk.ranks : []) {
        const kk = Ck(Zk);
        null !== kk && void 0 !== kk && kk.nameTag && kk.visible && Uk.push({
          kind: "rank",
          rank: kk
        })
      }
      Uk.push(...ek);
      const pk = gk && "" !== xk ? Gk.socialBadge(xk) : null;
      null !== pk && Uk.push({
        kind: "rank",
        rank: zk.d[pk]
      }), "number" === typeof kk.Jj && Uk.push({
        kind: "text",
        text: ` ${kk.Jj}m`,
        size: Xk.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const qk = Hk ? Pk(Hk, Xk.DEFAULT_SUBTITLE_FONT_SIZE, Gk) : null,
        Rk = rk(ck.healthbar),
        Lk = rk(ck.border),
        ik = Array.isArray(kk.effects) ? kk.effects.filter((kk => "string" === typeof kk && sk.has(kk))) : [],
        Ik = "number" === typeof kk.health ? Math.max(0, Math.min(1, kk.health)) : null,
        Tk = vk(Uk, mk, Gk),
        uk = vk(null !== qk && void 0 !== qk ? qk : [], mk, Gk),
        ak = {
          width: Xk.EFFECT_ICON_SIZE * ik.length,
          height: ik.length > 0 ? Xk.EFFECT_ICON_SIZE : 0
        },
        wk = Lk && Gm(Lk, "nametag") ? Qm(Lk) : 0,
        Ek = km(null === Rk || void 0 === Rk ? void 0 : Rk.height, Nk),
        Yk = Lk && Gm(Lk, "healthbar") ? Qm(Lk) : 0,
        Ok = "never" === (null !== (hk = null === Rk || void 0 === Rk ? void 0 : Rk.display) && void 0 !== hk ? hk : "onDamage") ? 0 : Ek + Yk,
        Wk = Math.max(ak.height, wk),
        hm = Math.max(Xk.VERTICAL_PADDING, Ok, wk);
      let cm = Math.max(Tk.width, uk.width, ak.width);
      if (Lk) {
        const kk = Qm(Lk) + Xk.HORIZONTAL_PADDING / 2;
        cm = Math.max(cm, Math.max(Tk.width, uk.width) + Xk.HORIZONTAL_PADDING + 2 * kk)
      }
      const xm = Tk.height + uk.height + Wk + hm,
        Hm = Tk.width + Xk.HORIZONTAL_PADDING,
        Jm = uk.width + Xk.HORIZONTAL_PADDING,
        dm = Math.max(Hm, Jm),
        Zm = (cm - dm) / 2,
        jm = Math.max(ak.height, wk);
      return {
        width: cm,
        height: xm,
        draw: kk => {
          const mk = [],
            Qk = {
              x: Zm,
              y: jm,
              width: dm,
              height: Tk.height
            };
          if ((0, Mk.t)(kk, ck.backgroundColor, Qk, tk), Sk(Uk, (cm - Hm) / 2 + Xk.HORIZONTAL_PADDING / 2, jm, Tk.height, kk, Gk, mk), qk) {
            const Qk = jm + Tk.height,
              hk = {
                x: Zm,
                y: Qk,
                width: dm,
                height: uk.height
              };
            (0, Mk.t)(kk, ck.subtitleBackgroundColor, hk, Bk), Sk(qk, (cm - Jm) / 2 + Xk.HORIZONTAL_PADDING / 2, Qk, uk.height, kk, Gk, mk)
          }
          let hk = null;
          if (null !== Ik) {
            const mk = xm - Ek - Yk;
            null !== Rk && void 0 !== Rk && Rk.backgroundColour && (kk.fillStyle = Rk.backgroundColour, kk.fillRect(Zm, mk, dm, Ek)), kk.fillStyle = function(kk, mk) {
              const Gk = null === kk || void 0 === kk ? void 0 : kk.foregroundColour;
              if ("string" === typeof Gk) return Gk;
              const Qk = [...Array.isArray(Gk) && Gk.length > 0 ? Gk : yk].sort(((kk, mk) => kk.healthFraction - mk.healthFraction)),
                hk = Qk.find((kk => mk <= kk.healthFraction));
              return (null !== hk && void 0 !== hk ? hk : Qk[Qk.length - 1]).colour
            }(Rk, Ik), kk.fillRect(Zm, mk, Math.round(dm * Ik), Ek), hk = {
              x: Zm,
              y: mk,
              width: dm,
              height: Ek
            }
          }
          if (Lk) {
            const mk = [];
            Gm(Lk, "nametag") && mk.push({
              x: Zm,
              y: jm,
              width: dm,
              height: Tk.height + (qk ? uk.height : 0)
            }), hk && Gm(Lk, "healthbar") && mk.push(hk), mk.length > 0 && function(kk, mk, Gk) {
              const Qk = mm(mk),
                hk = Qk / 2,
                ck = kk => kk.width > 0 && kk.height > 0,
                xk = Gk.map((kk => ({
                  x: kk.x + hk,
                  y: kk.y + hk,
                  width: kk.width - Qk,
                  height: kk.height - Qk
                }))).filter(ck);
              if (0 === xk.length) return;
              const Hk = mk => {
                const Gk = mk.filter(ck);
                if (0 !== Gk.length) {
                  kk.beginPath();
                  for (const mk of Gk) kk.rect(mk.x, mk.y, mk.width, mk.height);
                  kk.stroke()
                }
              };
              if (kk.save(), (0, Mk.z)(kk, "strokeStyle", (0, Mk.j)(kk, mk.colour, (0, Mk.d)(xk), "black"), "black"), kk.lineWidth = Qk, kk.lineJoin = "round", "glow" === mk.style) {
                var Jk;
                (0, Mk.z)(kk, "shadowColor", null !== (Jk = (0, bk.f)(mk.colour)) && void 0 !== Jk ? Jk : "black", "black"), kk.shadowBlur = Qk * Vk, Hk(xk), Hk(xk)
              } else if ("double" === mk.style) {
                Hk(xk);
                const kk = Qk + 2;
                Hk(xk.map((mk => ({
                  x: mk.x + kk,
                  y: mk.y + kk,
                  width: mk.width - 2 * kk,
                  height: mk.height - 2 * kk
                }))))
              } else Hk(xk);
              kk.restore()
            }(kk, Lk, mk)
          }
          Dk(mk, kk);
          for (let ck = 0; ck < ik.length; ck++) {
            const mk = Gk.effectImage(ik[ck]);
            mk && (kk.imageSmoothingEnabled = !1, kk.drawImage(mk, 5 + fk * ck, 5, Fk, Fk))
          }
        }
      }
    }
    var cm = Gk(434);

    function xm(kk) {
      const mk = /(\d*\.?\d+)px/.exec(kk);
      return mk ? Number(mk[1]) : null
    }

    function Hm(kk) {
      return kk.split(/[\s,]+/).pop()
    }
    let Jm = !1;
    const dm = {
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
        drawText: function(kk, mk, Qk, hk, ck, xk) {
          if (ck <= 0 || xk <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: Hk,
            fontVariant: Jk,
            fontWeight: dk,
            fontSize: Zk,
            font: jk
          } = this, Mk = [Hk, Jk, dk, `${Zk}px`, jk].filter(Boolean).join(" "), nk = [
            [dk, `${Zk}px`, Hm(jk)].filter(Boolean).join(" "), `${Zk}px sans-serif`
          ], ek = kk.font, Xk = function(kk, mk, Gk) {
            for (const Qk of mk) {
              kk.font = Qk;
              const mk = xm(kk.font),
                hk = Hm(Qk);
              if (null !== mk && Math.abs(mk - Gk) <= .5 && kk.font.toLowerCase().includes(hk.toLowerCase())) return Qk
            }
            return null
          }(kk, [Mk, ...nk], Zk);
          Xk !== Mk && function(kk, mk, Qk) {
            Jm || (Jm = !0, Promise.resolve().then((() => Gk(1561))).then((Gk => {
              let {
                nC: hk
              } = Gk;
              hk(new Error("A canvas didn't take canvasTxt's font"), {
                font: kk,
                Sj: mk,
                drawnWith: null !== Qk && void 0 !== Qk ? Qk : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(Mk, ek, Xk);
          const Uk = xm(kk.font);
          if (null === Xk && null !== Uk && Uk > 0) {
            const Gk = Zk / Uk;
            kk.save();
            try {
              return kk.scale(Gk, Gk), {
                height: this.drawLines(kk, mk, Qk / Gk, hk / Gk, ck / Gk, xk / Gk, Uk).height * Gk
              }
            } finally {
              kk.restore()
            }
          }
          return this.drawLines(kk, mk, Qk, hk, ck, xk, Zk)
        },
        drawLines: function(kk, mk, Gk, Qk, hk, ck, xk) {
          const Hk = Gk + hk,
            Jk = Qk + ck;
          let dk, Zk = Qk + ck / 2 + xk / 2;
          "right" === this.align ? (dk = Hk, kk.textAlign = "right") : "left" === this.align ? (dk = Gk, kk.textAlign = "left") : (dk = Gk + hk / 2, kk.textAlign = "center");
          for (const lk of mk) {
            kk.measureText(lk).width >= hk && (mk = mk.replace(lk, ""))
          }
          mk = (0, cm.y)(mk);
          const jk = [],
            Mk = mk.split("\n"),
            nk = this.justify ? kk.measureText("\u200a").width : 0;
          Mk.forEach((mk => {
            let Gk = kk.measureText(mk).width;
            if (Gk <= hk) jk.push(mk);
            else {
              let Qk = mk;
              const ck = hk;
              let xk, Hk, Jk;
              for (Gk = kk.measureText(Qk).width; Gk > ck;) {
                for (xk = 0, Hk = 0, Jk = ""; Hk < ck;) xk++, Jk = Qk.substr(0, xk), Hk = kk.measureText(Jk).width;
                xk--, Jk = Jk.substr(0, xk);
                const mk = xk;
                if (" " !== Qk.substr(xk, 1)) {
                  for (;
                    " " !== Qk.substr(xk, 1) && 0 !== xk;) xk--;
                  0 === xk && (xk = mk), Jk = Qk.substr(0, xk)
                }
                Jk = this.justify ? this.justifyLine(kk, Jk, nk, "\u200a", hk) : Jk, Qk = Qk.substr(xk), Gk = kk.measureText(Qk).width, jk.push(Jk)
              }
              Gk > 0 && jk.push(Qk)
            }
          }));
          const ek = this.lineHeight ? this.lineHeight : this.getTextHeight(kk, mk),
            Xk = ek * (jk.length - 1),
            Uk = Xk / 2;
          let gk = Qk;
          "top" === this.vAlign ? Zk = Qk + xk : "bottom" === this.vAlign ? (Zk = Jk - Xk, gk = Jk) : (gk = Qk + ck / 2, Zk -= Uk), jk.forEach((mk => {
            mk = mk.trim(), kk.fillText(mk, dk, Zk), Zk += ek
          })), this.debug && (kk.lineWidth = 3, kk.strokeStyle = "#00909e", kk.strokeRect(Gk, Qk, hk, ck), kk.lineWidth = 2, kk.strokeStyle = "#f6d743", kk.beginPath(), kk.moveTo(dk, Qk), kk.lineTo(dk, Jk), kk.stroke(), kk.strokeStyle = "#ff6363", kk.beginPath(), kk.moveTo(Gk, gk), kk.lineTo(Hk, gk), kk.stroke());
          return {
            height: Xk + ek
          }
        },
        getTextHeight: function(kk, mk) {
          const Gk = kk.textBaseline;
          kk.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: Qk
          } = kk.measureText(mk);
          return kk.textBaseline = Gk, Qk
        },
        justifyLine: function(kk, mk, Gk, Qk, hk) {
          const ck = mk.trim(),
            xk = kk.measureText(ck).width,
            Hk = ck.split(/\s+/).length - 1,
            Jk = Math.floor((hk - xk) / Gk);
          if (Hk <= 0 || Jk <= 0) return ck;
          const dk = Math.floor(Jk / Hk);
          let Zk = Jk - Hk * dk,
            jk = [];
          for (let Mk = 0; Mk < dk; Mk++) jk.push(Qk);
          jk = jk.join("");
          return ck.replace(/\s+/g, (kk => {
            const mk = Zk > 0 ? jk + Qk : jk;
            return Zk--, kk + mk
          }))
        }
      },
      Zm = 256,
      jm = 1024,
      Mm = {
        width: 1,
        height: 7 / 8
      };
    var nm = Gk(7656);
    const em = {
      leaderboard: ""
    };
    var Xm = Gk(41578),
      Um = Gk(41488);
    const gm = 2048,
      lm = 256,
      pm = 10,
      qm = 4,
      Cm = 65536,
      om = new TextDecoder;
    let Rm = Xm.r,
      Pm = -1;
    const Lm = new Map,
      im = new Map;
    let Im = 0;
    const Tm = new TextEncoder;

    function Sm(kk, mk) {
      const Gk = Tm.encode(JSON.stringify(mk)),
        Qk = new Uint8Array(Gk.length + 1);
      return Qk[0] = kk, Qk.set(Gk, 1), Qk
    }
    const um = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Jj: null,
        hideNameSeed: null
      },
      Dm = [Sm(Um.e.Nametag, um), Sm(Um.e.Nametag, {
        ...um,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Sm(Um.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Qk.c.map(((kk, mk) => Sm(Um.e.Board, {
        shared: {
          text: "Ag",
          textSize: mk
        },
        w: 0,
        h: 0
      })))];

    function am(kk) {
      Xm.l.load().then((() => {
        if (kk()) return;
        const mk = "undefined" === typeof document ? (0, xk.i)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var Gk;
        mk && (Gk = mk.canvas, Dm.map((kk => Bm(kk, Gk))))
      }))
    }
    let wm = Xm.x;

    function Em() {
      Lm.clear(), im.clear()
    }

    function Ym(kk, mk) {
      const Gk = kk.get(mk);
      return void 0 !== Gk && (kk.delete(mk), kk.set(mk, Gk)), Gk
    }

    function Om(kk, mk, Gk) {
      kk.set(mk, Gk), kk.size > lm && kk.delete(kk.keys().next().value)
    }

    function Km(kk, mk, Gk) {
      if (kk === Um.e.Nametag) {
        let kk = Ym(Lm, mk);
        return void 0 === kk && (kk = hm(JSON.parse(mk), Gk, Rm), Om(Lm, mk, kk)), kk
      }
      if (kk === Um.e.MultilineText) {
        var hk;
        const kk = JSON.parse(mk),
          Qk = JSON.stringify(null !== (hk = kk.box) && void 0 !== hk ? hk : null),
          ck = "number" === typeof kk.shown ? kk.shown : null;
        let xk = Ym(im, Qk);
        void 0 === xk && (xk = Yk(kk.box, Gk, Rm), Om(im, Qk, xk));
        const Hk = null === ck ? null : Math.min(Math.max(0, Math.floor(ck)), xk.chars),
          Jk = xk;
        return {
          width: Jk.width,
          height: Jk.height,
          draw: kk => {
            Jk.draw(kk, Hk)
          }
        }
      }
      if (kk === Um.e.Board) return function(kk, mk) {
        var Gk;
        if (!mk.canSeePlayerWrittenText) return null;
        const {
          shared: hk,
          w: ck = 0,
          h: xk = 0
        } = kk, Hk = !ck;
        let Jk;
        if (Hk) {
          var dk, Zk;
          Jk = null !== (dk = null === hk || void 0 === hk || null === (Zk = hk.text) || void 0 === Zk ? void 0 : Zk.toString()) && void 0 !== dk ? dk : ""
        } else {
          if ("string" !== typeof(null === hk || void 0 === hk ? void 0 : hk.text)) return null;
          Jk = hk.text
        }
        if ("" === Jk.trim()) return null;
        const jk = null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.textSize) && void 0 !== Gk ? Gk : 0,
          Mk = Qk.c[jk].ingameFontSize;
        let nk = Mm,
          ek = Zm;
        Hk || (Jk = (0, Qk.n)(Jk, jk, ck, xk), nk = (0, Qk.y)(ck, xk), ek = Math.min(Zm, jm / Math.max(nk.width, nk.height)));
        const Xk = Math.round(ek * nk.width),
          Uk = Math.round(ek * nk.height),
          gk = ek / Zm;
        return {
          width: Xk,
          height: Uk,
          draw: kk => {
            dm.fontSize = Mk * gk, dm.fontWeight = "bold", dm.font = "'Jetbrains Mono', monospace", dm.drawText(kk, Jk, 0, (-10 - 7 * jk) * gk, Xk, Uk)
          }
        }
      }(JSON.parse(mk), Rm);
      if (kk === Um.e.Leaderboard) return function(kk, mk, Gk) {
        var Qk;
        const hk = (0, nm.i)(kk.opts, em),
          ck = (0, nm.e)(hk, Gk),
          xk = {
            top: (0, nm.h)(hk, (0, nm.k)(kk.top)),
            around: null !== (Qk = kk.around) && void 0 !== Qk ? Qk : null,
            showPlayerText: mk.canSeePlayerWrittenText,
            localPlayerDbId: mk.localPlayerDbId
          };
        return {
          width: ck.pixelWidth,
          height: ck.pixelHeight,
          draw: kk => {
            const {
              a: mk,
              d: Gk
            } = kk.getTransform();
            (0, nm.c)(kk, Math.round(ck.pixelWidth * mk), Math.round(ck.pixelHeight * Gk), ck, hk, xk)
          }
        }
      }(JSON.parse(mk), Rm, gm);
      throw new Error(`unknown text plane kind ${kk}`)
    }

    function bm(kk, mk) {
      Im < pm && (Im++, console.warn(`[bloxd-wasm-client] ${kk}`, mk))
    }
    const tm = 2 ** Math.floor(Math.log2(gm));

    function Bm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (kk.length < 2) return [0, 0];
        const Jk = (0, xk.e)(mk);
        if (!Jk) return [0, 0];
        const dk = wm();
        dk !== Pm && (Pm = dk, Em());
        const [Zk] = kk, jk = om.decode(kk.subarray(1));
        Zk !== Um.e.Board && Zk !== Um.e.Leaderboard || (Rm.boardDrawn(jk, Zk === Um.e.Leaderboard), Rm.canSeePlayerWrittenText && Rm.glyphsShown(jk));
        const Mk = Zk === Um.e.Leaderboard && (0, ck.u)("boards") ? performance.now() : null;
        let nk;
        Jk.save();
        try {
          nk = Km(Zk, jk, Jk)
        } finally {
          Jk.restore()
        }
        if (null === nk || !(nk.width > 0 && nk.height > 0)) return [0, 0];
        const ek = Math.min(1, gm / nk.width, gm / nk.height),
          Xk = kk => Qk ? function(kk) {
            const mk = 2 ** Math.ceil(Math.log2(kk));
            return Math.min(tm, mk - kk > kk - mk / 2 ? mk / 2 : mk)
          }(kk) : Math.min(gm, Math.ceil(kk * ek)),
          [Uk, gk] = [Xk(nk.width), Xk(nk.height)];
        ! function(kk, mk, Gk, Qk, hk) {
          const ck = Math.max(kk.width, Gk),
            xk = Math.max(kk.height, Qk),
            Hk = hk || ck * xk > Math.max(qm * Gk * Qk, Cm),
            [Jk, dk] = Hk ? [Gk, Qk] : [ck, xk];
          Jk === kk.width && dk === kk.height ? mk.clearRect(0, 0, Jk, dk) : (kk.width = Jk, kk.height = dk)
        }(mk, Jk, Uk, gk, Gk), Jk.save();
        try {
          const [kk, mk] = Qk ? [Uk / nk.width, gk / nk.height] : [ek, ek];
          1 === kk && 1 === mk || Jk.scale(kk, mk), nk.draw(Jk)
        } finally {
          Jk.restore()
        }
        if (null !== Mk) try {
          (0, hk.k)(jk, Uk, gk, performance.now() - Mk)
        } catch (Hk) {
          bm("could not count a leaderboard raster", Hk)
        }
        return [Uk, gk]
      } catch (Hk) {
        bm("could not raster a text plane", Hk);
        try {
          mk.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  9745: (kk, mk, Gk) => {
    function Qk(kk) {
      let mk = ck[kk];
      const Gk = kk.split(" ");
      if (Gk.splice(Gk.length - 2, 2), Gk.length > 0) {
        const kk = Gk.join(" "),
          Qk = hk[kk];
        Qk && (mk = Qk)
      }
      return mk
    }
    Gk.d(mk, {
      b: () => ck,
      f: () => Qk
    });
    const hk = {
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
      ck = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41571: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => jk,
      D: () => pk,
      H: () => gk,
      L: () => lk,
      P: () => Ck,
      c: () => hk,
      g: () => ek,
      h: () => xk,
      i: () => Xk,
      l: () => qk,
      n: () => Mk,
      q: () => Rk,
      u: () => ck,
      y: () => Zk
    });
    var Qk = Gk(2542);
    const hk = [{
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

    function ck(kk) {
      return (0, Qk.o)(kk.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function xk(kk, mk) {
      const {
        numLines: Gk,
        charsPerLine: Qk
      } = hk[mk];
      return Pk(kk, Gk, Qk, !1)
    }
    const Hk = 7 / 8,
      Jk = .25,
      dk = 8;

    function Zk(kk, mk) {
      return {
        width: Math.min(kk, dk) - 2 * Jk,
        height: Math.min(mk, dk) - 2 * Jk
      }
    }

    function jk(kk, mk, Gk) {
      const Qk = Zk(kk, mk),
        {
          numLines: ck,
          charsPerLine: xk
        } = hk[Gk];
      return {
        numLines: Math.max(1, Math.floor(ck / Hk * Qk.height)),
        charsPerLine: Math.max(1, Math.floor(xk * Qk.width))
      }
    }

    function Mk(kk, mk, Gk, Qk) {
      const {
        numLines: hk,
        charsPerLine: ck
      } = jk(Gk, Qk, mk);
      return Pk(kk, hk, ck, !1)
    }
    const nk = Math.max(...hk.map(((kk, mk) => {
        const {
          numLines: Gk,
          charsPerLine: Qk
        } = jk(dk, dk, mk);
        return Gk * (3 * Qk + 1)
      }))),
      ek = (Math.max(17e3, nk + 1e3), 32e3);

    function Xk(kk) {
      return kk.slice(0, ek)
    }
    const Uk = 512e3,
      gk = 64,
      lk = Uk;

    function pk(kk) {
      const mk = Math.max(0, lk - kk);
      return Math.min(Uk, mk)
    }

    function qk(kk, mk) {
      return kk.slice(0, pk(mk))
    }
    const Ck = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      jj: {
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

    function Rk(kk, mk) {
      const {
        numLines: Gk,
        charsPerLine: Qk
      } = Ck[mk];
      return Pk(kk, Gk, Qk, !1)
    }

    function Pk(kk, mk, Gk, Qk, hk) {
      (hk || Qk) && (kk = kk.slice(0, null !== hk && void 0 !== hk ? hk : mk * Gk));
      const ck = kk.split("\n");
      if (ck.length > mk && ck.splice(mk, ck.length - mk), !Qk)
        for (let xk = 0; xk < ck.length; xk++) {
          const kk = ck[xk];
          kk.length > Gk && (ck[xk] = kk.substring(0, Gk), ck.length < mk && ck.splice(xk + 1, 0, kk.substring(Gk)))
        }
      return ck.join("\n")
    }
  },
  41512: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      d: () => Xk,
      f: () => ek,
      g: () => jk
    });
    var Qk = Gk(39283);
    const hk = !1,
      ck = 12e3,
      xk = 101,
      Hk = Qk.b,
      Jk = (() => {
        const kk = (ck / 1e3) ** (1 / (xk - 2)),
          mk = 1e3 / Hk,
          Gk = [0, 0];
        for (let Qk = 2; Qk <= xk; Qk++) Gk.push(Gk[Qk - 1] + Math.round(mk * kk ** (Qk - 2)) * Hk);
        return Gk
      })();

    function dk(kk) {
      return kk < xk ? Jk[kk + 1] - Jk[kk] : ck
    }

    function Zk(kk) {
      return kk <= xk ? Jk[Math.max(kk, 1)] : Jk[xk] + (kk - xk) * ck
    }

    function jk(kk) {
      let mk;
      if (kk >= Jk[xk]) mk = xk + Math.floor((kk - Jk[xk]) / ck);
      else
        for (mk = 1; Jk[mk + 1] <= kk;) mk++;
      return {
        level: mk,
        xpIntoLevel: kk - Zk(mk),
        xpForNextLevel: dk(mk)
      }
    }
    const Mk = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      nk = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function ek(kk) {
      return nk[function(kk) {
        var mk;
        return (null !== (mk = Mk.findLast((mk => {
          let [, Gk] = mk;
          return kk >= Gk
        }))) && void 0 !== mk ? mk : Mk[0])[0]
      }(kk)]
    }
    const Xk = "trophy"
  },
  9740: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      e: () => hk
    });
    const Qk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      hk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  39283: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = 10
  },
  7827: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41605: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41611: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);