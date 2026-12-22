export const id = 8;
export const ids = [8];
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
  7642: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      startBoardRasterDebug: () => Xk
    });
    var Qk = Gk(7651);
    const hk = 6e4,
      ck = 5,
      xk = [...Qk.d.values(), Qk.e];
    var Hk = Gk(1612);
    const Jk = 1e3,
      dk = [];
    let Zk = 0,
      jk = 0,
      Mk = 0,
      nk = 0,
      ek = !1;

    function Xk() {
      (0, Hk.v)() && (0, Hk.D)((() => {
        gk(), lk()
      })), nk = Date.now(), document.addEventListener("visibilitychange", (() => {
        ek ||= document.hidden
      })), setInterval(Uk, Jk)
    }

    function Uk() {
      const kk = Date.now(),
        mk = Math.max(0, kk - nk);
      nk = kk;
      const Gk = ek || document.hidden;
      if (ek = document.hidden, null === (0, Qk.i)()) return gk(), void(0, Qk.g)();
      jk += mk, Gk && (Mk += mk), jk >= hk && gk()
    }

    function gk() {
      const kk = (0, Qk.n)();
      if (0 === kk.size && (0 === jk || Mk >= jk)) return jk = 0, void(Mk = 0);
      const mk = function(kk) {
        let {
          minute: mk,
          hubMs: Gk,
          hiddenMs: Qk,
          counts: hk
        } = kk;
        const ck = [`boards v1 min=${mk} hubS=${Math.round(Gk/1e3)} hidS=${Math.round(Qk/1e3)}`];
        for (const Hk of xk) {
          const kk = hk.get(Hk);
          if (void 0 === kk || 0 === kk.rasters) continue;
          const mk = (kk.pixels / 1e6).toFixed(1);
          ck.push(`${Hk}=${kk.rasters}/${kk.first}/${kk.same}/${kk.top}/${kk.around}/${kk.opts}/${mk}/${Math.round(kk.ms)}`)
        }
        return 1 === ck.length && ck.push("none"), ck.join(" ")
      }({
        minute: Zk,
        hubMs: jk,
        hiddenMs: Mk,
        counts: kk
      });
      Zk++, jk = 0, Mk = 0, (0, Hk.v)() ? (dk.push(mk), dk.length >= ck && lk()) : (0, Hk.m)("boards", mk)
    }

    function lk() {
      for (const kk of dk.splice(0))(0, Hk.m)("boards", kk)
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);