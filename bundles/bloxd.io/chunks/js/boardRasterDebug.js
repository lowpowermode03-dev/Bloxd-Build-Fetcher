export const id = 8;
export const ids = [8];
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
  8271: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      startBoardRasterDebug: () => th
    });
    var xh = Bh(8276);
    const Vh = 6e4,
      kh = 5,
      Oh = [...xh.e.values(), xh.f];
    var vh = Bh(2275);
    const Zh = 1e3,
      Rh = [];
    let nh = 0,
      oh = 0,
      Wh = 0,
      Th = 0,
      Hh = !1;

    function th() {
      (0, vh.o)() && (0, vh.y)((() => {
        Xh(), Kh()
      })), Th = Date.now(), document.addEventListener("visibilitychange", (() => {
        Hh ||= document.hidden
      })), setInterval(fh, Zh)
    }

    function fh() {
      const hh = Date.now(),
        bh = Math.max(0, hh - Th);
      Th = hh;
      const Bh = Hh || document.hidden;
      if (Hh = document.hidden, null === (0, xh.n)()) return Xh(), void(0, xh.j)();
      oh += bh, Bh && (Wh += bh), oh >= Vh && Xh()
    }

    function Xh() {
      const hh = (0, xh.r)();
      if (0 === hh.size && (0 === oh || Wh >= oh)) return oh = 0, void(Wh = 0);
      const bh = function(hh) {
        let {
          minute: bh,
          hubMs: Bh,
          hiddenMs: xh,
          counts: Vh
        } = hh;
        const kh = [`boards v1 min=${bh} hubS=${Math.round(Bh/1e3)} hidS=${Math.round(xh/1e3)}`];
        for (const vh of Oh) {
          const hh = Vh.get(vh);
          if (void 0 === hh || 0 === hh.rasters) continue;
          const bh = (hh.pixels / 1e6).toFixed(1);
          kh.push(`${vh}=${hh.rasters}/${hh.first}/${hh.same}/${hh.top}/${hh.around}/${hh.opts}/${bh}/${Math.round(hh.ms)}`)
        }
        return 1 === kh.length && kh.push("none"), kh.join(" ")
      }({
        minute: nh,
        hubMs: oh,
        hiddenMs: Wh,
        counts: hh
      });
      nh++, oh = 0, Wh = 0, (0, vh.o)() ? (Rh.push(bh), Rh.length >= kh && Kh()) : (0, vh.h)("boards", bh)
    }

    function Kh() {
      for (const hh of Rh.splice(0))(0, vh.h)("boards", hh)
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
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);