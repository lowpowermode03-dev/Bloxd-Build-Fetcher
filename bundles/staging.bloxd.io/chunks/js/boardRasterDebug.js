export const id = 8;
export const ids = [8];
export const modules = {
  8387: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => Ww,
      f: () => bw,
      h: () => vw,
      l: () => mw,
      o: () => Dw
    });
    var sw = xw(1847),
      Kw = xw(8394);
    const ow = "skyblock_hub";

    function vw() {
      var ww;
      const dw = (0, sw.e)();
      return dw.gameNameWithVariation !== ow || null === dw.websocketUrl ? null : `${dw.websocketUrl} ${null!==(ww=dw.lobbyName)&&void 0!==ww?ww:""}`
    }
    const Ow = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Ww = "other",
      Sw = new Map;
    let Cw = null,
      Hw = new Map;

    function bw() {
      Sw.clear(), Cw = null
    }

    function mw(ww, dw, xw, sw) {
      var ow, bw;
      const mw = vw();
      if (null === mw) return;
      mw !== Cw && (Sw.clear(), Cw = mw);
      const Dw = (0, Kw.h)(ww, {}),
        Yw = "string" === typeof Dw.opts ? Dw.opts : null,
        tw = "string" === typeof Dw.top ? Dw.top : null,
        Mw = JSON.stringify(null !== (ow = Dw.around) && void 0 !== ow ? ow : null),
        nw = function(ww) {
          var dw;
          const xw = null === (dw = (0, Kw.h)(ww, null)) || void 0 === dw ? void 0 : dw.leaderboard;
          return "string" === typeof xw ? xw : ""
        }(Yw),
        Vw = null !== (bw = Ow.get(nw)) && void 0 !== bw ? bw : Ww;
      let Iw = Hw.get(Vw);
      void 0 === Iw && (Iw = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Hw.set(Vw, Iw)), Iw.rasters++, Iw.pixels += dw * xw, Iw.ms += sw;
      const Nw = Sw.get(nw);
      void 0 === Nw ? Iw.first++ : Nw.text === ww ? Iw.same++ : Nw.top !== tw ? Iw.top++ : Nw.around !== Mw ? Iw.around++ : Iw.opts++, Sw.set(nw, {
        text: ww,
        top: tw,
        around: Mw
      })
    }

    function Dw() {
      const ww = Hw;
      return Hw = new Map, ww
    }
  },
  8383: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      startBoardRasterDebug: () => Yw
    });
    var sw = xw(8387);
    const Kw = 6e4,
      ow = 5,
      vw = [...sw.c.values(), sw.d];
    var Ow = xw(2482);
    const Ww = 1e3,
      Sw = [];
    let Cw = 0,
      Hw = 0,
      bw = 0,
      mw = 0,
      Dw = !1;

    function Yw() {
      (0, Ow.p)() && (0, Ow.z)((() => {
        Mw(), nw()
      })), mw = Date.now(), document.addEventListener("visibilitychange", (() => {
        Dw ||= document.hidden
      })), setInterval(tw, Ww)
    }

    function tw() {
      const ww = Date.now(),
        dw = Math.max(0, ww - mw);
      mw = ww;
      const xw = Dw || document.hidden;
      if (Dw = document.hidden, null === (0, sw.h)()) return Mw(), void(0, sw.f)();
      Hw += dw, xw && (bw += dw), Hw >= Kw && Mw()
    }

    function Mw() {
      const ww = (0, sw.o)();
      if (0 === ww.size && (0 === Hw || bw >= Hw)) return Hw = 0, void(bw = 0);
      const dw = function(ww) {
        let {
          minute: dw,
          hubMs: xw,
          hiddenMs: sw,
          counts: Kw
        } = ww;
        const ow = [`boards v1 min=${dw} hubS=${Math.round(xw/1e3)} hidS=${Math.round(sw/1e3)}`];
        for (const Ow of vw) {
          const ww = Kw.get(Ow);
          if (void 0 === ww || 0 === ww.rasters) continue;
          const dw = (ww.pixels / 1e6).toFixed(1);
          ow.push(`${Ow}=${ww.rasters}/${ww.first}/${ww.same}/${ww.top}/${ww.around}/${ww.opts}/${dw}/${Math.round(ww.ms)}`)
        }
        return 1 === ow.length && ow.push("none"), ow.join(" ")
      }({
        minute: Cw,
        hubMs: Hw,
        hiddenMs: bw,
        counts: ww
      });
      Cw++, Hw = 0, bw = 0, (0, Ow.p)() ? (Sw.push(dw), Sw.length >= ow && nw()) : (0, Ow.h)("boards", dw)
    }

    function nw() {
      for (const ww of Sw.splice(0))(0, Ow.h)("boards", ww)
    }
  },
  8394: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      c: () => Dw,
      g: () => bw,
      h: () => Cw,
      k: () => Hw
    });
    var sw = xw(4770),
      Kw = xw(161);
    const ow = 1024,
      vw = 1536,
      Ow = 2 * sw.f + 1,
      Ww = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Sw = 1.5;

    function Cw(ww, dw, xw) {
      if ("string" !== typeof ww) return dw;
      try {
        const xw = JSON.parse(ww);
        return xw && "object" === typeof xw ? xw : dw
      } catch (sw) {
        return void 0 !== xw && console.error(`Couldn't parse ${xw}`, sw), dw
      }
    }

    function Hw(ww) {
      return Cw(ww, null, "a leaderboard's rows")
    }

    function bw(ww, dw) {
      var xw, sw;
      return null !== dw && void 0 !== dw ? dw : {
        status: null !== (xw = ww.status) && void 0 !== xw ? xw : "loading",
        entries: null !== (sw = ww.entries) && void 0 !== sw ? sw : []
      }
    }

    function mw(ww, dw) {
      return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? ww : dw
    }

    function Dw(ww, dw) {
      const xw = mw(ww.size, 1);
      let sw = mw(ww.width, mw(2.5 * xw, 2.5)),
        Kw = mw(ww.height, mw(3.75 * xw, 3.75));
      Number.isFinite(ow * Kw / sw) && Number.isFinite(vw * sw / Kw) || (sw = 2.5, Kw = 3.75);
      const Ow = Kw / sw,
        Ww = Math.max(1, Math.min(ow, dw / Ow));
      return {
        width: sw,
        height: Kw,
        layoutWidth: Math.max(ow, vw / Ow),
        layoutHeight: Math.max(vw, ow * Ow),
        pixelWidth: Math.round(Ww),
        pixelHeight: Math.round(Math.max(1, Math.min(dw, Ww * Ow)))
      }
    }

    function Yw(ww, dw, xw, vw, Cw, Hw) {
      ww.setTransform(1, 0, 0, 1, 0, 0), ww.fillStyle = Kw.w.defaultNameTagBackground, ww.fillRect(0, 0, dw, xw), ww.scale(dw / vw.layoutWidth, xw / vw.layoutHeight), ww.translate((vw.layoutWidth - ow) / 2, 0),
        function(ww, dw, xw, ow) {
          var vw, Cw, Hw, bw;
          const {
            top: mw,
            around: Dw,
            showPlayerText: Yw,
            localPlayerDbId: nw
          } = xw, {
            whiteUiText: Vw,
            grayUiText: Iw,
            yellowUiText: Nw
          } = Kw.w;
          ww.textBaseline = "middle";
          const Pw = function(dw, xw, sw, Kw, ow, vw) {
              let Ow = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              ww.font = `bold ${Kw}px 'Jetbrains Mono', monospace`, ww.fillStyle = ow, ww.textAlign = Ow;
              let Ww = dw.replace(/[\r\n\t]/g, " ");
              if (ww.measureText(Ww).width > vw) {
                for (; Ww.length > 0 && ww.measureText(`${Ww}\u2026`).width > vw;) Ww = Ww.slice(0, -1);
                Ww += "\u2026"
              }
              ww.fillText(Ww, xw, sw)
            },
            yw = dw => {
              ww.fillStyle = Vw, ww.globalAlpha = .15, ww.fillRect(24, dw, 976, 2), ww.globalAlpha = 1
            },
            Ew = null === nw ? null : (0, Kw.Xb)(nw),
            fw = ww => null !== Ew && ww.playerHash === Ew,
            Jw = tw(mw.entries, sw.g),
            pw = "ready" === mw.status && Jw.length > 0,
            Tw = null === Dw ? [] : tw(Dw.entries, Ow),
            Uw = Jw.some(fw),
            iw = null === Dw ? null : function(ww) {
              const dw = ww;
              if (!dw || !Number.isFinite(dw.rank) || !Number.isFinite(dw.tied) || !Number.isFinite(dw.total)) return null;
              return dw
            }(Dw.standing),
            aw = Tw.find(fw),
            Aw = Jw.find(fw),
            jw = null === iw || void 0 === aw ? null : {
              value: aw.value,
              rank: iw.rank
            },
            hw = Mw(Jw, void 0 === Aw || Aw.value === (null === jw || void 0 === jw ? void 0 : jw.value) ? jw : null),
            qw = Mw(Tw, jw),
            uw = (ww, dw) => {
              const xw = ww.findIndex(fw);
              return xw >= 0 ? dw[xw] : null
            },
            rw = null !== (vw = null !== (Cw = null === iw || void 0 === iw ? void 0 : iw.rank) && void 0 !== Cw ? Cw : uw(Tw, qw)) && void 0 !== vw ? vw : uw(Jw, hw);
          ww.font = "bold 34px 'Jetbrains Mono', monospace";
          const lw = [...pw ? hw : [], ...Uw ? [] : qw],
            kw = Math.min(280, Math.max(0, ...lw.map((dw => ww.measureText(Ww.format(dw)).width)))),
            Qw = kw <= 80,
            Rw = Qw ? 80 : 32 + kw,
            zw = Qw ? 148 : Rw + 28,
            ew = 660 - zw;
          Pw(`TOP ${sw.g}  /  ALL TIME`, 24, 52, 28, Iw, 976), Pw(Yw ? String(null !== (Hw = dw.title) && void 0 !== Hw ? Hw : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Vw, 976), Pw("RANK", 32, 174, 28, Iw, zw - 40), Pw("PLAYER", zw, 174, 28, Iw, ew), Pw(Yw ? String(null !== (bw = dw.scoreLabel) && void 0 !== bw ? bw : "Score").slice(0, 24) : "Score", 992, 174, 28, Iw, 304, "right"), yw(202);
          const Gw = (ow - 232) / (sw.g + Sw + Ow),
            Fw = 208 + sw.g * Gw,
            Zw = Fw + Sw * Gw,
            Xw = (dw, xw, sw, Kw) => {
              const ow = fw(dw);
              ww.fillStyle = ow ? Nw : Vw, ww.globalAlpha = ow ? .15 : Kw ? .035 : 0, ww.fillRect(24, sw - Gw / 2 + 1, 976, Gw - 2), ww.globalAlpha = 1;
              const vw = ow ? Nw : Vw;
              Pw(Ww.format(xw), Rw, sw, 34, vw, Qw ? 80 : kw, Qw ? "center" : "right"), Pw(Yw ? String(dw.name).slice(0, 64) : "Player", zw, sw, 34, vw, ew);
              const Ow = Ww.format(dw.value);
              Pw(ww.measureText(Ow).width > 304 ? dw.value.toExponential(6) : Ow, 992, sw, 34, vw, 304, "right")
            };
          if (pw)
            for (const [sw, Kw] of Jw.entries()) Xw(Kw, hw[sw], 208 + (sw + .5) * Gw, sw % 2 === 0);
          else {
            const ww = "error" === mw.status,
              dw = ww ? "Couldn't load leaderboard" : "ready" === mw.status ? "No scores yet" : "Loading leaderboard\u2026",
              xw = ww ? "Trying again shortly" : "ready" === mw.status ? "Be the first on the board!" : "Fetching the top players",
              sw = (208 + Fw) / 2;
            Pw(dw, 512, sw - 28, 40, ww ? Kw.w.redUiText : Vw, 960, "center"), Pw(xw, 512, sw + 27, 30, Iw, 960, "center")
          }
          const Bw = Fw + Sw * Gw / 2;
          if (null === rw) yw(Bw);
          else {
            const dw = null === iw ? 0 : iw.tied - 1,
              xw = `YOUR RANK #${Ww.format(rw)}${null===iw?"":` of ${Ww.format(iw.total)}`}`;
            ww.font = "bold 36px 'Jetbrains Mono', monospace";
            const sw = Math.max(20, Math.min(36, Math.floor(34560 / ww.measureText(xw).width)));
            Pw(xw, 512, Bw - (dw > 0 ? 15 : 0), sw, Nw, 960, "center"), dw > 0 && Pw(`Tied with ${Ww.format(dw)} other${1===dw?"":"s"}`, 512, Bw + 24, 24, Iw, 960, "center")
          }
          if (null === Dw) return;
          const Lw = Zw + Ow * Gw / 2;
          if (Uw) Pw(`You're in the top ${sw.g}!`, 512, Lw, 40, Nw, 960, "center");
          else if (0 === Tw.length) Pw("You're not on this board yet", 512, Lw, 34, Iw, 960, "center");
          else
            for (const [sw, Kw] of Tw.entries()) Xw(Kw, qw[sw], Zw + (sw + .5) * Gw, sw % 2 === 0)
        }(ww, Cw, Hw, vw.layoutHeight)
    }

    function tw(ww, dw) {
      return Array.isArray(ww) ? ww.slice(0, dw).filter((ww => ww && Number.isFinite(ww.rank) && Number.isFinite(ww.value))) : []
    }

    function Mw(ww, dw) {
      const xw = [];
      let sw = !1;
      return ww.forEach(((Kw, ow) => {
        if (null !== dw && Kw.value === dw.value) return void xw.push(dw.rank);
        const vw = ow > 0 && Kw.value === ww[ow - 1].value;
        vw || (sw = 0 === ow && 1 !== Kw.rank), xw.push(vw && !sw ? xw[ow - 1] : Kw.rank)
      })), xw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);